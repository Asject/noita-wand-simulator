/*
 * Noita 法杖模拟器 - 施法/预载模拟引擎
 *
 * 目标：模拟“按住施法”的一轮过程（从当前牌库开始，直到牌库耗尽 / 回绕 /
 * 无法继续为止）中的预载树、法杖延迟、充能、蓝耗、最低法力与触发载荷。
 * RESET 只重装牌库并让连续施法继续，最终充能发生在牌库耗尽或回绕时。
 *
 * 高级法术的调用/递归/禁抽/触发载荷/追加触发/一分为多/条件/刷新口径依据
 * 本机 Noita 的 data/scripts/gun/gun.lua 与 gun_actions.lua 实现；随机数
 * 序列仍使用本引擎的确定性种子而非游戏帧/牌区播种。实体战斗效果（伤害、
 * 爆炸、材料、命中、敌人/地形等）不在本预载引擎中计算。详见 app 内“模拟规则”。
 */
(function (root, factory) {
  var api = factory(root);
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.NoitaSimulator = api;
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  var CONFIG = {
    maxNodes: 4000,
    maxCasts: 500,
    maxWrapsPerCast: 12,
    maxSkipAttempts: 450,
    maxDepth: 90,
    recursionLimit: 2
  };

  var SPELL_DATA = null;
  var SPELLS = [];
  var SPELL_BY_ID = Object.create(null);
  var TYPE_ORDER = [];
  var ACTION_META = null;
  var RECURSIVE_IDS = Object.create(null);
  var TRIGGER_ACTIONS = Object.create(null);
  var TARGET_RELATED = Object.create(null);
  var UNLOCK_FLAGS = Object.create(null);

  // Fallback used only if the optional action metadata block is unavailable.
  // The shipped spells-data.js carries the authoritative game-derived metadata.
  var FALLBACK_RECURSIVE = [
    "NUKE_GIGA", "DUPLICATE", "RANDOM_SPELL", "RANDOM_PROJECTILE", "RANDOM_MODIFIER",
    "RANDOM_STATIC_PROJECTILE", "DRAW_RANDOM", "DRAW_RANDOM_X3", "DRAW_3_RANDOM",
    "ALL_SPELLS", "ALPHA", "GAMMA", "TAU", "OMEGA", "MU", "PHI", "SIGMA", "ZETA", "RESET"
  ];

  var TRIGGER_NAME = {
    hit: "命中触发",
    timer: "定时触发",
    expiration: "失效触发",
    delayed: "延迟施放",
    stored: "储存载荷"
  };

  function init(data) {
    if (!data || !Array.isArray(data.spells)) throw new Error("法术数据未加载");
    SPELL_DATA = data;
    SPELLS = data.spells;
    SPELL_BY_ID = Object.create(null);
    TYPE_ORDER = [];
    ACTION_META = (data && data.actionMeta) || (root && root.NOITA_ACTION_META) || null;
    RECURSIVE_IDS = Object.create(null);
    TRIGGER_ACTIONS = Object.create(null);
    TARGET_RELATED = Object.create(null);
    UNLOCK_FLAGS = Object.create(null);
    (ACTION_META && ACTION_META.recursive || FALLBACK_RECURSIVE).forEach(function (id) {
      RECURSIVE_IDS[id] = true;
    });
    if (ACTION_META) {
      Object.keys(ACTION_META.triggers || {}).forEach(function (id) {
        TRIGGER_ACTIONS[id] = ACTION_META.triggers[id];
      });
      Object.keys(ACTION_META.triggerTargets || {}).forEach(function (id) {
        TARGET_RELATED[id] = ACTION_META.triggerTargets[id];
      });
      Object.keys(ACTION_META.unlockFlags || {}).forEach(function (id) {
        UNLOCK_FLAGS[id] = ACTION_META.unlockFlags[id];
      });
    }
    SPELLS.forEach(function (s) {
      s._cls = classifySpell(s);
      SPELL_BY_ID[s.id] = s;
      if (TYPE_ORDER.indexOf(s.type) < 0) TYPE_ORDER.push(s.type);
    });
    return api;
  }

  function classifySpell(s) {
    var id = s.id;
    var c = {
      triggerKind: null,
      triggerDraw: 0,
      payloadEdgeType: null,
      addTrigger: null,
      divide: 0,
      copyKind: null,
      randomLib: null,
      isRandom: false,
      isRandomExplosion: false,
      isCondition: false,
      isReset: false,
      isBurstX: false,
      recursive: !!RECURSIVE_IDS[id],
      relatedCount: TARGET_RELATED[id] || 0,
      unlockFlag: UNLOCK_FLAGS[id] || null,
      effectiveDraw: s.draw || 0,
      simplified: false
    };

    if (id === "ADD_TRIGGER") c.addTrigger = "hit";
    else if (id === "ADD_TIMER") c.addTrigger = "timer";
    else if (id === "ADD_DEATH_TRIGGER") c.addTrigger = "expiration";
    else if (/^DIVIDE_\d+$/.test(id)) c.divide = parseInt(id.slice(7), 10) || 2;
    else if (id === "RESET") c.isReset = true;
    else if (id === "BURST_X") c.isBurstX = true;
    else if (/^IF_/.test(id)) c.isCondition = true;

    if (id === "ALPHA") c.copyKind = "alpha";
    else if (id === "GAMMA") c.copyKind = "gamma";
    else if (id === "TAU") c.copyKind = "tau";
    else if (id === "MU") c.copyKind = "mu";
    else if (id === "PHI") c.copyKind = "phi";
    else if (id === "SIGMA") c.copyKind = "sigma";
    else if (id === "OMEGA") c.copyKind = "omega";
    else if (id === "ZETA") c.copyKind = "zeta";
    else if (id === "DUPLICATE") c.copyKind = "duplicate";
    else if (id === "DRAW_RANDOM") c.copyKind = "draw_random";
    else if (id === "DRAW_3_RANDOM") c.copyKind = "draw_3_random";
    else if (id === "DRAW_RANDOM_X3") c.copyKind = "draw_random_x3";
    else if (id === "RANDOM_SPELL") c.randomLib = "任何";
    else if (id === "RANDOM_PROJECTILE") c.randomLib = "投射物";
    else if (id === "RANDOM_STATIC_PROJECTILE") c.randomLib = "静态投射物";
    else if (id === "RANDOM_MODIFIER") c.randomLib = "投射修正";
    else if (id === "RANDOM_EXPLOSION") { c.isRandom = true; c.isRandomExplosion = true; }

    // Native payload triggers.  This is derived from the game action source,
    // not from a name heuristic, so utility spells such as Long-Distance Cast
    // are classified too.
    if (!c.addTrigger && !c.copyKind && !c.randomLib) {
      var trig = TRIGGER_ACTIONS[id];
      if (trig) {
        c.triggerKind = trig.kind;
        c.triggerDraw = trig.count;
      } else if (!ACTION_META) {
        // Compatibility fallback for data files without the metadata block.
        if (id === "DELAYED_SPELL") c.triggerKind = "delayed";
        else if (id === "SUMMON_HOLLOW_EGG") c.triggerKind = "stored";
        else if (id === "LASER_LUMINOUS_DRILL") c.triggerKind = "timer";
        else if (id.indexOf("_DEATH_TRIGGER") >= 0) c.triggerKind = "expiration";
        else if (id.indexOf("_TIMER") >= 0) c.triggerKind = "timer";
        else if (id.indexOf("_TRIGGER") >= 0) c.triggerKind = "hit";
      }
    }
    if (c.triggerKind) {
      if (!c.triggerDraw) c.triggerDraw = s.draw || 1;
      c.effectiveDraw = c.triggerDraw;
      c.payloadEdgeType = c.triggerKind === "stored" ? "store" : "trigger";
    }

    // Actions that own a non-standard draw mechanism are dispatched directly.
    if (c.randomLib) c.effectiveDraw = 0;
    if (c.copyKind) c.effectiveDraw = 0;
    if (c.addTrigger || c.divide || c.isReset || c.isBurstX || c.isCondition) c.effectiveDraw = 0;

    c.edgeType = s.type === "多重释放" ? "multicast" : "draw";
    return c;
  }

  function numOr(v, fallback) {
    var n = Number(v);
    return isFinite(n) ? n : fallback;
  }

  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffleInPlace(arr, rng) {
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(rng() * (i + 1));
      var tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function cloneSpellForRandom(s) {
    return s;
  }

  function makeCard(s, uid, useOverrides) {
    var uses = (typeof s.uses === "number") ? s.uses : null;
    if (useOverrides && Object.prototype.hasOwnProperty.call(useOverrides, s.id)) {
      uses = useOverrides[s.id];
    }
    return {
      uid: uid,
      id: s.id,
      spell: s,
      usesRemaining: uses,
      originalUses: (typeof s.uses === "number") ? s.uses : null,
      isAlwaysCopy: false
    };
  }

  // Only finite-use spells can be overridden. Infinity is only legal for spells
  // that the game's Unlimited Spells perk can affect (neverUnlimited = false).
  function normalizeUseOverrides(raw) {
    var out = Object.create(null);
    if (!raw || typeof raw !== "object") return out;
    Object.keys(raw).forEach(function (id) {
      var s = SPELL_BY_ID[id];
      if (!s || typeof s.uses !== "number") return;
      var v = raw[id];
      if (v === null) {
        if (!s.neverUnlimited) out[id] = null;
        return;
      }
      if (typeof v !== "number" || !isFinite(v)) return;
      var n = Math.max(0, Math.min(s.uses, Math.floor(v)));
      if (n !== s.uses) out[id] = n;
    });
    return out;
  }

  function toFrames(seconds) {
    var n = Number(seconds);
    if (!isFinite(n)) n = 0;
    return Math.round(n * 60);
  }

  function clampSpellsPerCast(n) {
    n = Math.round(Number(n) || 1);
    if (n < 1) n = 1;
    if (n > 26) n = 26;
    return n;
  }

  /**
   * Simulate one round.
   *
   * @param {Object} config
   * @param {Object} config.wand {name, shuffle, spellsPerCast, castDelay, rechargeTime, manaMax, manaCharge, spread}
   * @param {string[]} config.deck spell ids in slot order
   * @param {string[]} config.alwaysCast spell ids (max 4)
   * @param {Object} [config.useOverrides] optional per-spell starting uses:
   *        {SPELL_ID: integer 0..spell.uses} or {SPELL_ID: null} for infinity
   *        (infinity is ignored for spells marked neverUnlimited)
   * @param {number} config.seed PRNG seed
   * @returns {Object} result
   */
  function simulateRound(config) {
    if (!SPELL_DATA) throw new Error("NoitaSimulator.init(data) 尚未调用");
    config = config || {};
    var wand = config.wand || {};
    var deckIds = (config.deck || []).filter(function (id) { return !!SPELL_BY_ID[id]; });
    var alwaysIds = (config.alwaysCast || config.wand && config.wand.alwaysCast || [])
      .filter(function (id) { return !!SPELL_BY_ID[id]; }).slice(0, 4);
    var seed = (Number(config.seed) || 0) >>> 0;
    var rng = mulberry32(seed);
    var shuffle = !!wand.shuffle;
    var spellsPerCast = clampSpellsPerCast(wand.spellsPerCast);
    var baseDelayFrames = toFrames(wand.castDelay);
    var baseRechargeFrames = toFrames(wand.rechargeTime);
    var manaMax = Math.max(0, Number(wand.manaMax) || 0);
    var manaCharge = Math.max(0, Number(wand.manaCharge) || 0);
    var baseSpread = Number(wand.spread) || 0;
    var useOverrides = normalizeUseOverrides(config.useOverrides);
    var conditions = config.conditions || {};
    var conditionEnemies = conditions.enemyCount == null ? numOr(conditions.enemies, 0) : Number(conditions.enemyCount);
    var conditionProjectiles = conditions.projectileCount == null ? numOr(conditions.projectiles, 0) : Number(conditions.projectileCount);
    var conditionHp = conditions.hpPct == null ? numOr(conditions.hpFraction, 1) : Number(conditions.hpPct);
    if (!isFinite(conditionEnemies) || conditionEnemies < 0) conditionEnemies = 0;
    if (!isFinite(conditionProjectiles) || conditionProjectiles < 0) conditionProjectiles = 0;
    if (!isFinite(conditionHp)) conditionHp = 1;
    if (conditionHp > 1) conditionHp = conditionHp / 100;
    var ifHalfStatus = Number(conditions.ifHalfInitial);
    if (!isFinite(ifHalfStatus)) ifHalfStatus = 0;
    ifHalfStatus = ifHalfStatus ? 1 : 0;
    var randomUnlockedFlags = config.unlockedFlags || null;
    if (Array.isArray(randomUnlockedFlags)) {
      var flagMap = Object.create(null);
      randomUnlockedFlags.forEach(function (flag) { flagMap[flag] = true; });
      randomUnlockedFlags = flagMap;
    }
    var otherWandSpells = [];
    (config.otherWands || []).forEach(function (ow) {
      if (!ow) return;
      var ids = Array.isArray(ow) ? ow : (ow.spells || ow.deck || []);
      ids.forEach(function (id) {
        if (SPELL_BY_ID[id]) otherWandSpells.push(id);
      });
      if (ow && !Array.isArray(ow)) {
        (ow.alwaysCast || []).forEach(function (id) {
          if (SPELL_BY_ID[id]) otherWandSpells.push(id);
        });
      }
    });

    var rootNode = null;
    var state = null;
    var casts = [];
    var nextCardUid = 1;

    function makeState() {
      return {
        wand: wand,
        seed: seed,
        rng: rng,
        shuffle: shuffle,
        spellsPerCast: spellsPerCast,
        baseDelayFrames: baseDelayFrames,
        baseRechargeFrames: baseRechargeFrames,
        manaMax: manaMax,
        manaCharge: manaCharge,
        baseSpread: baseSpread,
        deck: [],
        hand: [],
        discard: [],
        alwaysCards: [],
        mana: manaMax,
        minMana: manaMax,
        rechargeAcc: baseRechargeFrames,
        time: 0,
        nodeCount: 0,
        nextNodeId: 1,
        nextBlockId: 1,
        castCount: 0,
        skipped: 0,
        skipAttemptsCast: 0,
        castCost: 0,
        castCardsRemoved: 0,
        cardsRemovedTotal: 0,
        resetSeen: false,
        resetCount: 0,
        castResetCount: 0,
        refreshCount: 0,
        anyReset: false,
        forceStopDraws: false,
        dontDrawActions: false,
        reloading: false,
        playingPermanentCard: false,
        gotProjectiles: false,
        startReload: false,
        ifHalfStatus: ifHalfStatus,
        wrapThisCast: false,
        wrapsThisCast: 0,
        wrapped: false,
        truncated: null,
        stop: false,
        initialOrder: [],
        castBlocks: [],
        alwaysCastNodes: [],
        zoneEvents: [],
        root: null
      };
    }

    state = makeState();

    function snapshotCard(card) {
      return {
        uid: card.uid,
        id: card.id,
        uses: card.usesRemaining,
        originalUses: card.originalUses,
        alwaysCopy: !!card.isAlwaysCopy
      };
    }

    function snapshotZones() {
      return {
        deck: state.deck.map(snapshotCard),
        hand: state.hand.map(snapshotCard),
        discard: state.discard.map(snapshotCard)
      };
    }

    function recordNodeSnapshot(node) {
      if (!node) return;
      var snap = snapshotZones();
      node.zoneState = snap;
      node.zoneEventIndex = state.zoneEvents.length;
      state.zoneEvents.push({
        type: "node",
        nid: node.nid,
        kind: node.kind,
        depth: node.depth,
        snapshot: snap
      });
    }

    function updateNodeSnapshot(node) {
      if (!node) return;
      var snap = snapshotZones();
      node.zoneState = snap;
      if (typeof node.zoneEventIndex === "number" && state.zoneEvents[node.zoneEventIndex]) {
        state.zoneEvents[node.zoneEventIndex].snapshot = snap;
      }
    }

    function recordPhaseSnapshot(castNode, phase, snap) {
      state.zoneEvents.push({
        type: "phase",
        phase: phase,
        castIndex: castNode.index,
        depth: (castNode.depth || 0) + 1,
        snapshot: snap
      });
    }

    var initialCards = deckIds.map(function (id, index) {
      var c = makeCard(SPELL_BY_ID[id], nextCardUid++, useOverrides);
      c.slotIndex = index;
      return c;
    });
    if (shuffle) shuffleInPlace(initialCards, rng);
    state.deck = initialCards;
    state.initialOrder = initialCards.map(function (c) { return c.id; });
    state.alwaysCards = alwaysIds.map(function (id) {
      var c = makeCard(SPELL_BY_ID[id], nextCardUid++, useOverrides);
      c.slotIndex = 0;
      return c;
    });

    function markTruncated(reason) {
      if (!state.truncated) state.truncated = reason;
      state.stop = true;
    }

    function canAddNode() {
      if (state.nodeCount >= CONFIG.maxNodes) {
        markTruncated("节点数量达到上限（" + CONFIG.maxNodes + "）");
        return false;
      }
      return true;
    }

    function createNode(kind, parent, edgeType, edgeLabel, data) {
      if (!canAddNode()) return null;
      var depth = parent ? (parent.depth + 1) : 0;
      if (depth > CONFIG.maxDepth) {
        markTruncated("嵌套层级过深（上限 " + CONFIG.maxDepth + "）");
        return null;
      }
      var node = data || {};
      node.kind = kind;
      node.nid = state.nextNodeId++;
      node.parent = parent || null;
      node.depth = depth;
      node.edgeType = edgeType || "";
      node.edgeLabel = edgeLabel == null ? "" : String(edgeLabel);
      node.children = [];
      if (parent) parent.children.push(node);
      state.nodeCount++;
      return node;
    }

    function makeRoot() {
      var node = {
        kind: "root",
        nid: state.nextNodeId++,
        parent: null,
        depth: 0,
        edgeType: "",
        edgeLabel: "",
        children: [],
        name: wand.name || "法杖",
        wand: wand,
        casts: casts
      };
      state.nodeCount++;
      state.root = node;
      rootNode = node;
      return node;
    }

    function makeBlock(isPayload, triggerNode) {
      return {
        id: state.nextBlockId++,
        isPayload: !!isPayload,
        triggerNode: triggerNode || null,
        delayRaw: isPayload ? 0 : baseDelayFrames,
        spread: isPayload ? 0 : baseSpread,
        cards: [],
        hasProjectile: false
      };
    }

    function applyCastDelay(block, d) {
      if (!d || !d.raw) return;
      if (d.set) block.delayRaw = d.frames;
      else block.delayRaw += d.frames;
    }

    function applyRecharge(spell) {
      var d = spell.rechargeDelay;
      if (!d || !d.raw) return;
      if (d.set) state.rechargeAcc = d.frames;
      else state.rechargeAcc += d.frames;
    }

    function applyTiming(block, spell) {
      applyCastDelay(block, spell.castDelay);
      block.spread += (Number(spell.spreadMod) || 0);
      applyRecharge(spell);
    }

    function cardSpell(card) { return card.spell; }

    function spellMana(spell) {
      if (!spell || spell.mana == null) return 10;
      return Number(spell.mana) || 0;
    }

    function createSpellNode(card, parent, block, edgeType, edgeLabel, opts) {
      opts = opts || {};
      if (!canAddNode()) return null;
      var spell = card ? cardSpell(card) : opts.spell;
      if (!spell) return null;
      var depth = parent ? (parent.depth + 1) : 0;
      if (depth > CONFIG.maxDepth) {
        markTruncated("嵌套层级过深（上限 " + CONFIG.maxDepth + "）");
        return null;
      }
      var node = {
        kind: "spell",
        nid: state.nextNodeId++,
        parent: parent || null,
        depth: depth,
        edgeType: edgeType || "",
        edgeLabel: edgeLabel == null ? "" : String(edgeLabel),
        children: [],
        spell: spell,
        spellId: spell.id,
        card: card,
        name: spell.name,
        type: spell.type,
        cls: spell._cls,
        block: block,
        isCopy: !!opts.isCopy,
        isAlways: !!opts.isAlways,
        recursionLevel: opts.recursionLevel == null ? 0 : opts.recursionLevel,
        copyDepth: opts.copyDepth || 0,
        usesBefore: card && card.usesRemaining != null ? card.usesRemaining : null,
        usesAfter: card && card.usesRemaining != null ? card.usesRemaining : null,
        manaCharged: 0,
        suppressOwnDraw: !!opts.suppressOwnDraw,
        skipTiming: !!opts.skipTiming,
        freeMana: !!opts.freeMana,
        isRandom: !!opts.isRandom,
        isRandomExternal: !!opts.isRandomExternal,
        randomAttempts: 0,
        randomFallback: false,
        isSimplified: false,
        note: opts.note || "",
        actionMode: opts.actionMode || (opts.isCopy ? "call" : (opts.isAlways ? "always" : "draw"))
      };
      if (parent) parent.children.push(node);
      state.nodeCount++;
      // A cast that produces no projectile/static projectile/material ignores cast delay
      // in Noita (it still counts recharge). Track it for the root cast timing below.
      if (block && (spell.type === "投射物" || spell.type === "静态投射物" || spell.type === "材料")) {
        block.hasProjectile = true;
      }
      if (!opts.isCopy && !opts.freeMana && !opts.isAlways) {
        var mana = spellMana(spell);
        state.castCost += mana;
        node.manaCharged = mana;
      }
      if (block && !opts.skipTiming) {
        applyTiming(block, spell);
        block.cards.push(node);
      }
      if (state.castCost === 0) state.castCost = 0;
      recordNodeSnapshot(node);
      return node;
    }

    function createSkipNode(card, parent, block, reason) {
      if (!canAddNode()) return null;
      var spell = card ? card.spell : null;
      var depth = parent ? (parent.depth + 1) : 0;
      if (depth > CONFIG.maxDepth) {
        markTruncated("嵌套层级过深（上限 " + CONFIG.maxDepth + "）");
        return null;
      }
      var node = {
        kind: "skip",
        nid: state.nextNodeId++,
        parent: parent || null,
        depth: depth,
        edgeType: "skip",
        edgeLabel: "",
        children: [],
        spell: spell,
        spellId: spell ? spell.id : "",
        card: card || null,
        name: spell ? spell.name : "无效法术",
        type: spell ? spell.type : "",
        cls: spell ? spell._cls : null,
        block: block || null,
        reason: reason || "",
        isCopy: false,
        isAlways: false,
        copyDepth: 0,
        usesBefore: card ? card.usesRemaining : null,
        usesAfter: card ? card.usesRemaining : null,
        manaCharged: 0,
        isRandom: false,
        isRandomExternal: false,
        isSimplified: false,
        note: reason || ""
      };
      if (parent) parent.children.push(node);
      state.nodeCount++;
      recordNodeSnapshot(node);
      return node;
    }

    // ---------------- game-faithful draw / action engine ----------------

    function orderDeckNow() {
      if (shuffle) {
        var arr = state.deck.slice();
        for (var i = arr.length - 1; i > 0; i--) {
          var j = Math.floor(rng() * (i + 1));
          var tmp = arr[i];
          arr[i] = arr[j];
          arr[j] = tmp;
        }
        state.deck = arr;
      } else {
        state.deck.sort(function (a, b) {
          var ai = (typeof a.slotIndex === "number") ? a.slotIndex : 0;
          var bi = (typeof b.slotIndex === "number") ? b.slotIndex : 0;
          return ai - bi;
        });
      }
    }

    function refillDeckFromDiscard() {
      if (state.discard.length) {
        for (var i = 0; i < state.discard.length; i++) state.deck.push(state.discard[i]);
        state.discard = [];
      }
      orderDeckNow();
    }

    function appendNote(node, text) {
      if (!node || !text) return;
      node.note = node.note ? (node.note + "；" + text) : text;
    }

    function spellIsUnlocked(spell) {
      if (!spell || !spell._cls || !spell._cls.unlockFlag) return true;
      if (!randomUnlockedFlags) return true;
      return !!randomUnlockedFlags[spell._cls.unlockFlag];
    }

    function recursionFor(spell, rec) {
      rec = rec == null ? 0 : rec;
      if (spell && spell._cls && spell._cls.recursive) {
        return rec >= CONFIG.recursionLimit ? -1 : rec + 1;
      }
      return rec;
    }

    function isCoreSpell(spell) {
      return !!spell && (spell.type === "投射物" || spell.type === "静态投射物" || spell.type === "材料");
    }

    function isPayloadCandidate(spell) {
      return !!spell && (spell.type === "投射物" || spell.type === "静态投射物" ||
        spell.type === "材料" || spell.type === "实用");
    }

    function spellById(id) {
      return SPELL_BY_ID[id] || null;
    }

    // Returns "ok", "skip", "empty" or "stop".  Base wand draws use
    // instantReload=false; every action-driven draw uses true, matching gun.lua.
    function drawAction(instantReload, parent, block, edgeType, edgeLabel, opts) {
      if (state.stop) return "stop";
      if (!canAddNode()) return "stop";
      if (state.deck.length === 0) {
        if (instantReload && !state.forceStopDraws) {
          if (state.discard.length > 0) {
            if (state.wrapsThisCast >= CONFIG.maxWrapsPerCast) {
              markTruncated("回绕次数超过模拟上限（" + CONFIG.maxWrapsPerCast + "）");
              return "stop";
            }
            refillDeckFromDiscard();
            state.wrapsThisCast++;
            state.wrapThisCast = true;
            state.wrapped = true;
            state.startReload = true;
          } else {
            state.startReload = true;
            return "empty";
          }
        } else {
          state.reloading = true;
          return "empty";
        }
      }
      if (state.deck.length === 0) {
        state.reloading = true;
        return "empty";
      }

      var card = state.deck.shift();
      state.castCardsRemoved++;
      state.cardsRemovedTotal++;
      var spell = card.spell;

      if (card.usesRemaining !== null && card.usesRemaining <= 0) {
        state.discard.push(card);
        createSkipNode(card, parent, block, "使用次数耗尽");
        state.skipped++;
        state.skipAttemptsCast++;
        if (state.skipAttemptsCast > CONFIG.maxSkipAttempts) markTruncated("无效抽取次数过多");
        return "skip";
      }

      var cost = spellMana(spell);
      if (cost > state.mana + 1e-9) {
        state.discard.push(card);
        createSkipNode(card, parent, block, "法力不足");
        state.skipped++;
        state.skipAttemptsCast++;
        if (state.skipAttemptsCast > CONFIG.maxSkipAttempts) markTruncated("无效抽取次数过多");
        return "skip";
      }

      state.mana -= cost;
      state.minMana = Math.min(state.minMana, state.mana);
      state.hand.push(card);
      if (isCoreSpell(spell)) state.gotProjectiles = true;

      var node = createSpellNode(card, parent, block, edgeType, edgeLabel, {
        actionMode: "draw",
        recursionLevel: 0
      });
      if (!node) return "stop";
      card._drawNode = node;
      node.usesBefore = card.usesRemaining;
      node.usesAfter = card.usesRemaining;
      executeAction(node, block, { mode: "draw" });
      return state.stop ? "stop" : "ok";
    }

    function drawActions(howMany, instantReload, parent, block, opts) {
      opts = opts || {};
      if (state.stop) return 0;
      if (state.dontDrawActions) return 0;
      if (state.playingPermanentCard && howMany === 1) return 0;
      if (!(howMany > 0)) return 0;

      var edgeType = opts.edgeType || (block && block.isPayload ? "trigger" : "draw");
      var drawn = 0;
      var label = 1;
      for (var i = 0; i < howMany; i++) {
        if (state.stop) break;
        if (state.nodeCount >= CONFIG.maxNodes) {
          markTruncated("节点数量达到上限（" + CONFIG.maxNodes + "）");
          break;
        }
        var res = drawAction(instantReload, parent, block, edgeType, label, opts);
        if (res === "skip") {
          var retrySafety = 0;
          while (state.deck.length > 0 && !state.stop) {
            res = drawAction(instantReload, parent, block, edgeType, label, opts);
            if (res === "ok") break;
            if (res !== "skip") break;
            retrySafety++;
            if (retrySafety > CONFIG.maxSkipAttempts) {
              markTruncated("无效抽取次数过多");
              break;
            }
          }
        }
        if (res === "ok") {
          drawn++;
          label++;
          if (state.reloading) return drawn;
        } else {
          break;
        }
      }
      return drawn;
    }

    function invokeSpell(spell, card, parent, block, opts) {
      opts = opts || {};
      if (!spell || state.stop) return null;
      var rec = opts.recursionLevel == null ? 0 : opts.recursionLevel;
      if (rec < 0 && !opts.allowNegativeRecursion) return null;
      var node = createSpellNode(card || null, parent, block,
        opts.edgeType || "copy", opts.edgeLabel,
        {
          isCopy: true,
          recursionLevel: rec,
          skipTiming: !!opts.skipTiming,
          isRandom: !!opts.isRandom,
          isRandomExternal: !!opts.isRandomExternal,
          note: opts.note || "",
          spell: spell,
          actionMode: "call"
        });
      if (!node) return null;
      executeAction(node, block, { mode: "call", iteration: opts.iteration });
      return node;
    }

    function invokeCard(card, parent, block, rec, opts) {
      if (!card || !card.spell) return null;
      opts = opts || {};
      opts.recursionLevel = rec;
      return invokeSpell(card.spell, card, parent, block, opts);
    }

    function executeAction(node, block, opts) {
      if (!node) return undefined;
      if (state.stop) return undefined;
      opts = opts || {};
      var cls = node.cls;
      var result;
      if (cls.isReset) result = handleReset(node, block);
      else if (cls.isBurstX) result = handleBurstX(node, block);
      else if (cls.addTrigger) result = handleAddTrigger(node, block);
      else if (cls.divide) result = handleDivide(node, block, opts);
      else if (cls.copyKind) result = handleCopy(node, block, cls.copyKind);
      else if (cls.randomLib) result = handleRandomAction(node, block, cls.randomLib);
      else if (cls.triggerKind) result = handleTrigger(node, block);
      else if (cls.isCondition) result = handleCondition(node, block);
      else {
        if (node.spellId === "DAMAGE_FOREVER" && state.mana > 50) {
          // 法力转伤害: the action converts the current mana above 50 into
          // projectile damage and leaves the pooled mana at 50.  Damage itself
          // is not part of this preload simulator, but the mana mutation is
          // observable and is saved/restored by Mu/Phi/Sigma as in gun.lua.
          var convertedMana = state.mana - 50;
          state.mana = 50;
          state.castCost += convertedMana;
          state.minMana = Math.min(state.minMana, state.mana);
        }
        if (cls.isRandomExplosion) {
          appendNote(node, "命中或失效时随机释放固定的 25 种法术之一（命中实体效果不在预载树内展开）");
        }
        if (node.spellId === "ALL_SPELLS") {
          appendNote(node, "施放全法术加载实体并追加 +100 帧施放/充能（实体效果不在预载树内展开；递归标记按源码生效）");
        }
        if (node.spellId === "NUKE_GIGA") {
          appendNote(node, "源码带递归标记，会被复制递归上限约束；巨型核弹的爆炸实体不在预载树内展开");
        }
        if (cls.effectiveDraw > 0) {
          var etype = node.type === "多重释放" ? "multicast" : "draw";
          drawActions(cls.effectiveDraw, true, node, block, { edgeType: etype });
        }
      }
      node.actionReturn = result;
      return result;
    }

    function handleAlpha(node, block) {
      var target = state.discard[0] || state.hand[0] || state.deck[0] || null;
      if (!target) { appendNote(node, "没有可复制的法术"); return; }
      var rec = recursionFor(target.spell, node.recursionLevel);
      if (rec < 0) { appendNote(node, "目标递归等级超限，未复制"); return; }
      invokeCard(target, node, block, rec, { edgeType: "copy", edgeLabel: "复制" });
    }

    function handleGamma(node, block) {
      var target = state.deck.length ? state.deck[state.deck.length - 1]
        : (state.hand.length ? state.hand[state.hand.length - 1] : null);
      if (!target) { appendNote(node, "牌库与手牌为空，未复制"); return; }
      var rec = recursionFor(target.spell, node.recursionLevel);
      if (rec < 0) { appendNote(node, "目标递归等级超限，未复制"); return; }
      invokeCard(target, node, block, rec, { edgeType: "copy", edgeLabel: "复制" });
    }

    function handleTau(node, block) {
      var d1 = state.deck.length > 0 ? state.deck[0] : null;
      var d2 = state.deck.length > 1 ? state.deck[1] : null;
      if (!d1) { appendNote(node, "牌库为空，未复制"); return; }
      var r1 = recursionFor(d1.spell, node.recursionLevel);
      if (r1 >= 0) invokeCard(d1, node, block, r1, { edgeType: "copy", edgeLabel: d2 ? "1" : "复制" });
      else appendNote(node, "第 1 个目标递归等级超限，未复制");
      if (d2) {
        var r2 = recursionFor(d2.spell, node.recursionLevel);
        if (r2 >= 0) invokeCard(d2, node, block, r2, { edgeType: "copy", edgeLabel: "2" });
        else appendNote(node, "第 2 个目标递归等级超限，未复制");
      }
    }

    function handleMuPhiSigma(node, block, kind) {
      var type = kind === "mu" ? "投射修正" : (kind === "phi" ? "投射物" : "静态投射物");
      var savedDelay = block.delayRaw;
      var savedRecharge = state.rechargeAcc;
      var savedMana = state.mana;
      var savedCastCost = state.castCost;
      ["discard", "hand", "deck"].forEach(function (zoneName) {
        var arr = state[zoneName];
        for (var i = 0; i < arr.length && !state.stop; i++) {
          var card = arr[i];
          if (!card || !card.spell || card.spell.type !== type) continue;
          var rec = recursionFor(card.spell, node.recursionLevel);
          if (rec < 0) continue;
          state.dontDrawActions = true;
          invokeCard(card, node, block, rec, { edgeType: "copy", edgeLabel: "复制" });
          state.dontDrawActions = false;
        }
      });
      block.delayRaw = savedDelay;
      state.rechargeAcc = savedRecharge;
      state.mana = savedMana;
      state.castCost = savedCastCost;
      if (kind === "mu" || kind === "sigma") {
        drawActions(1, true, node, block, { edgeType: "draw" });
      }
    }

    function handleOmega(node, block) {
      var recLevel = node.recursionLevel;
      var zones = ["discard", "hand", "deck"];
      var skippedRecursion = 0;
      for (var zi = 0; zi < zones.length && !state.stop; zi++) {
        var zoneName = zones[zi];
        var arr = state[zoneName];
        for (var i = 0; i < arr.length && !state.stop; i++) {
          var card = arr[i];
          if (!card || !card.spell) continue;
          if (zoneName === "hand" && card.spell._cls.recursive) continue;
          if ((zoneName === "discard" || zoneName === "deck") && card.id === "RESET") continue;
          var rec = recursionFor(card.spell, recLevel);
          if (rec < 0) { skippedRecursion++; continue; }
          state.dontDrawActions = true;
          invokeCard(card, node, block, rec, { edgeType: "copy", edgeLabel: "复制" });
          state.dontDrawActions = false;
        }
      }
      if (skippedRecursion > 0) {
        appendNote(node, "有 " + skippedRecursion + " 个目标因递归等级超限未被复制");
      }
    }

    function handleZeta(node, block) {
      node.isRandom = true;
      if (otherWandSpells.length > 0) {
        var id = otherWandSpells[Math.floor(rng() * otherWandSpells.length)];
        var spell = spellById(id);
        if (spell) {
          var rec = recursionFor(spell, node.recursionLevel);
          if (rec >= 0) {
            state.dontDrawActions = true;
            invokeSpell(spell, null, node, block, {
              edgeType: "copy",
              edgeLabel: "随机外杖",
              recursionLevel: rec,
              isRandom: true,
              isRandomExternal: true,
              note: "来自另一根法杖"
            });
            state.dontDrawActions = false;
          }
        }
      } else {
        appendNote(node, "没有其他法杖可供复制");
      }
      drawActions(1, true, node, block, { edgeType: "draw" });
    }

    function handleDuplicate(node, block) {
      var handRef = state.hand;
      var handCount = handRef.length;
      for (var i = 0; i < handRef.length && i < handCount && !state.stop; i++) {
        var card = handRef[i];
        if (!card || !card.spell) continue;
        if (card.id === "DUPLICATE") continue;
        var rec = recursionFor(card.spell, node.recursionLevel);
        if (rec < 0) continue;
        invokeCard(card, node, block, rec, { edgeType: "copy", edgeLabel: "复制" });
      }
      drawActions(1, true, node, block, { edgeType: "draw" });
    }

    function cardAtDeckOrDiscard(index, datasize) {
      if (!(datasize > 0) || index < 1) return null;
      var dlen = state.deck.length;
      if (index <= dlen) return state.deck[index - 1] || null;
      var di = index - dlen - 1;
      return state.discard[di] || null;
    }

    function pickRandomDeckCard(recLevel, datasize) {
      if (!(datasize > 0)) return null;
      var rnd = 1 + Math.floor(rng() * datasize);
      var data = cardAtDeckOrDiscard(rnd, datasize);
      var checks = 0;
      var rec = data ? recursionFor(data.spell, recLevel) : recLevel;
      while (data && (rec === -1 || (data.usesRemaining !== null && data.usesRemaining === 0)) && checks < datasize) {
        rnd = (rnd % datasize) + 1;
        checks++;
        data = cardAtDeckOrDiscard(rnd, datasize);
        rec = data ? recursionFor(data.spell, recLevel) : recLevel;
      }
      if (data && rec > -1 && (data.usesRemaining === null || data.usesRemaining !== 0)) {
        return { card: data, rec: rec };
      }
      return null;
    }

    function useUpOne(card) {
      if (!card) return;
      if (card.usesRemaining !== null && card.usesRemaining > 0) {
        card.usesRemaining -= 1;
      }
    }

    function handleDrawRandom(node, block, kind) {
      node.isRandom = true;
      var datasize = state.deck.length + state.discard.length;
      if (datasize <= 0) return;
      if (kind === "draw_3_random") {
        for (var i = 0; i < 3 && !state.stop; i++) {
          var pick = pickRandomDeckCard(node.recursionLevel, datasize);
          if (!pick) continue;
          node.isRandom = true;
          invokeCard(pick.card, node, block, pick.rec, {
            edgeType: "copy", edgeLabel: "随机", isRandom: true
          });
          useUpOne(pick.card);
        }
        return;
      }
      var one = pickRandomDeckCard(node.recursionLevel, datasize);
      if (!one) return;
      if (kind === "draw_random_x3") {
        for (var j = 0; j < 3 && !state.stop; j++) {
          invokeCard(one.card, node, block, one.rec, {
            edgeType: "copy", edgeLabel: "随机 ×3", isRandom: true
          });
        }
      } else {
        invokeCard(one.card, node, block, one.rec, {
          edgeType: "copy", edgeLabel: "随机", isRandom: true
        });
      }
      useUpOne(one.card);
    }

    function handleCopy(node, block, kind) {
      if (kind === "alpha") handleAlpha(node, block);
      else if (kind === "gamma") handleGamma(node, block);
      else if (kind === "tau") handleTau(node, block);
      else if (kind === "mu" || kind === "phi" || kind === "sigma") handleMuPhiSigma(node, block, kind);
      else if (kind === "omega") handleOmega(node, block);
      else if (kind === "zeta") handleZeta(node, block);
      else if (kind === "duplicate") handleDuplicate(node, block);
      else if (kind === "draw_random" || kind === "draw_3_random" || kind === "draw_random_x3") {
        handleDrawRandom(node, block, kind);
      }
    }

    function handleRandomAction(node, block, filterType) {
      node.isRandom = true;
      var count = SPELLS.length;
      if (count <= 0) return;
      var chosen = null;
      var chosenRec = 0;
      var usable = false;
      var typeOk = false;
      var safety = 0;

      // The game picks once, then retries up to 100 times while the picked
      // action is unusable (unlocked flag, recursion limit, or, for the typed
      // variants, action type).  If all picks fail it still invokes the last
      // picked action with its computed recursion value.
      chosen = SPELLS[Math.floor(rng() * count)] || null;
      if (chosen) {
        chosenRec = recursionFor(chosen, node.recursionLevel);
        usable = spellIsUnlocked(chosen);
        typeOk = !filterType || filterType === "任何" || chosen.type === filterType;
      }
      while (safety < 100 && chosen && (chosenRec === -1 || !usable || !typeOk)) {
        chosen = SPELLS[Math.floor(rng() * count)] || null;
        if (chosen) {
          chosenRec = recursionFor(chosen, node.recursionLevel);
          usable = spellIsUnlocked(chosen);
          typeOk = !filterType || filterType === "任何" || chosen.type === filterType;
        }
        safety++;
      }
      if (!chosen) { appendNote(node, "随机动作表为空"); return; }
      node.randomAttempts = safety + 1;
      node.randomFallback = !!(chosenRec === -1 || !usable || !typeOk);
      if (node.randomFallback) {
        appendNote(node, "随机重选达到上限，按游戏逻辑仍调用最后一次选中的动作");
      }
      invokeSpell(chosen, null, node, block, {
        edgeType: "copy",
        edgeLabel: "随机",
        recursionLevel: chosenRec,
        isRandom: true,
        allowNegativeRecursion: true
      });
    }

    function handleTrigger(node, block) {
      if (block) block.hasProjectile = true;
      var payloadBlock = makeBlock(true, node);
      node.payloadBlock = payloadBlock;
      var edgeType = node.cls && node.cls.triggerKind === "stored" ? "store" : "trigger";
      drawActions(node.cls.triggerDraw || 0, true, node, payloadBlock, { edgeType: edgeType });
    }

    function handleAddTrigger(node, block) {
      var howMany = 1;
      var dataCard = state.deck.length > 0 ? state.deck[0] : null;
      while (dataCard && state.deck.length >= howMany &&
        ["投射修正", "被动", "其他", "多重释放"].indexOf(dataCard.spell.type) >= 0) {
        if (dataCard.spell.type === "投射修正" &&
          (dataCard.usesRemaining === null || dataCard.usesRemaining !== 0) &&
          dataCard.id !== "ADD_TRIGGER" && dataCard.id !== "ADD_TIMER" && dataCard.id !== "ADD_DEATH_TRIGGER") {
          state.dontDrawActions = true;
          invokeCard(dataCard, node, block, 0, {
            edgeType: "copy", edgeLabel: "复制", note: "追加触发扫描到的修正：免费调用"
          });
          state.dontDrawActions = false;
        }
        howMany++;
        dataCard = state.deck[howMany - 1] || null;
      }
      if (!dataCard) {
        appendNote(node, "牌库中没有可追加触发的目标");
        return;
      }
      var targetSpell = dataCard.spell;
      var targetRelated = targetSpell._cls.relatedCount || 0;
      if (!targetRelated || (dataCard.usesRemaining !== null && dataCard.usesRemaining === 0)) {
        appendNote(node, targetRelated ? "目标使用次数为 0，未追加触发" : "目标没有相关投射体，未追加触发");
        return;
      }

      // From the top of the deck down to and including the target.
      for (var i = 0; i < howMany; i++) {
        if (state.deck.length) state.discard.push(state.deck.shift());
      }

      var valid = false;
      for (var j = 0; j < state.deck.length; j++) {
        var checkCard = state.deck[j];
        if (checkCard && isPayloadCandidate(checkCard.spell)) { valid = true; break; }
      }

      if (dataCard.usesRemaining !== null && dataCard.usesRemaining > 0) {
        dataCard.usesRemaining -= 1;
      }

      if (valid) {
        var carrier = createSpellNode(dataCard, node, block, "trigger", "", {
          isCopy: true,
          recursionLevel: 0,
          skipTiming: true,
          spell: targetSpell,
          actionMode: "carrier",
          note: "追加触发载体：只生成目标的基础投射体，目标自身效果、时序与自带触发均不应用"
        });
        if (carrier) {
          carrier.isCarrier = true;
          carrier.isCopy = true;
          carrier.relatedCount = targetRelated;
          block.hasProjectile = true;
          for (var c = 0; c < targetRelated && !state.stop; c++) {
            var payloadBlock = makeBlock(true, node);
            drawActions(1, true, carrier, payloadBlock, { edgeType: "trigger" });
          }
        }
        appendNote(node, "追加触发成功：目标 " + targetSpell.name + "，每个相关投射体各抽 1 次载荷");
      } else {
        state.dontDrawActions = true;
        invokeCard(dataCard, node, block, 0, {
          edgeType: "copy", edgeLabel: "复制", note: "追加触发：目标之后没有载荷，目标被禁抽调用"
        });
        state.dontDrawActions = false;
        appendNote(node, "追加触发：目标有效但之后没有载荷");
      }
    }

    function divideIterLimit(n) {
      if (n === 2) return 5;
      if (n === 3 || n === 4) return 4;
      return 3;
    }

    function handleDivide(node, block, opts) {
      var n = node.cls.divide || 2;
      var iteration = (opts && opts.iteration) || 1;
      var iterMax = iteration;
      var target = state.deck.length > 0 ? (state.deck[iteration - 1] || null) : null;
      var count = n;
      if (iteration >= divideIterLimit(n)) count = 1;
      var rec = target ? recursionFor(target.spell, node.recursionLevel) : -1;
      if (target && rec >= 0 && (target.usesRemaining === null || target.usesRemaining !== 0)) {
        var savedDelay = block.delayRaw;
        var savedRecharge = state.rechargeAcc;
        for (var i = 0; i < count && !state.stop; i++) {
          if (i === 0) state.dontDrawActions = true;
          var child = invokeCard(target, node, block, rec, {
            edgeType: "divide",
            edgeLabel: count > 1 ? String(i + 1) : "复制",
            recursionLevel: rec,
            iteration: iteration + 1,
            note: "一分为" + n
          });
          state.dontDrawActions = false;
          if (child && child.actionReturn != null) iterMax = child.actionReturn;
        }
        if (target.usesRemaining !== null && target.usesRemaining > 0) target.usesRemaining -= 1;
        if (iteration === 1) {
          block.delayRaw = savedDelay;
          state.rechargeAcc = savedRecharge;
          for (var d = 0; d < iterMax; d++) {
            if (state.deck.length) state.discard.push(state.deck.shift());
          }
        }
      }
      node.actionReturn = iterMax;
      return iterMax;
    }

    function handleBurstX(node, block) {
      var n = state.deck.length;
      if (n > 0) drawActions(n, true, node, block, { edgeType: "multicast" });
    }

    function handleCondition(node, block) {
      var id = node.spellId;
      if (id === "IF_END" || id === "IF_ELSE") {
        drawActions(1, true, node, block, { edgeType: "draw" });
        return;
      }
      var doskip = false;
      if (id === "IF_ENEMY") doskip = conditionEnemies < 15;
      else if (id === "IF_PROJECTILE") doskip = conditionProjectiles < 20;
      else if (id === "IF_HP") doskip = conditionHp > 0.25;
      else if (id === "IF_HALF") {
        doskip = state.ifHalfStatus === 1;
        state.ifHalfStatus = state.ifHalfStatus ? 0 : 1;
      }
      var discardedCount = 0;
      if (state.deck.length > 0) {
        var endpoint = -1;
        var elsepoint = -1;
        for (var i = 0; i < state.deck.length; i++) {
          var v = state.deck[i];
          if (!v) continue;
          var vid = v.id;
          if (vid && vid.indexOf("IF_") === 0 && vid !== "IF_END" && vid !== "IF_ELSE") {
            endpoint = -1;
            break;
          }
          if (vid === "IF_ELSE") {
            endpoint = i + 1;
            elsepoint = i + 1;
          }
          if (vid === "IF_END") {
            endpoint = i + 1;
            break;
          }
        }
        var envelopeMin = 1;
        var envelopeMax = 1;
        if (doskip) {
          if (elsepoint > 0) envelopeMax = elsepoint;
          else if (endpoint > 0) envelopeMax = endpoint;
          for (var k = 0; k < envelopeMax; k++) {
            if (state.deck.length) {
              state.discard.push(state.deck.shift());
              discardedCount++;
            }
          }
        } else if (elsepoint > 0) {
          envelopeMin = elsepoint;
          envelopeMax = endpoint > 0 ? endpoint : state.deck.length;
          var iterations = envelopeMax - envelopeMin + 1;
          for (var k2 = 0; k2 < iterations; k2++) {
            if (state.deck.length >= envelopeMin) {
              var removed = state.deck.splice(envelopeMin - 1, 1)[0];
              if (removed) {
                state.discard.push(removed);
                discardedCount++;
              }
            }
          }
        }
      }
      appendNote(node, (doskip ? "条件成立，跳过后续" : "条件不成立，不跳过") +
        (discardedCount ? "；直接丢弃 " + discardedCount + " 张牌" : ""));
      drawActions(1, true, node, block, { edgeType: "draw" });
    }

    function handleReset(node, block) {
      state.castResetCount++;
      state.resetCount++;
      state.refreshCount++;
      state.resetSeen = true;
      state.anyReset = true;
      for (var i = 0; i < state.hand.length; i++) state.discard.push(state.hand[i]);
      for (var j = 0; j < state.deck.length; j++) state.discard.push(state.deck[j]);
      state.hand = [];
      state.deck = [];
      for (var k = 0; k < state.discard.length; k++) {
        if (state.discard[k].isAlwaysCopy) state.discard[k].isAlwaysCopy = false;
      }
      var firstReset = !state.forceStopDraws;
      if (firstReset) {
        state.forceStopDraws = true;
        refillDeckFromDiscard();
      }
      updateNodeSnapshot(node);
    }

    function settleHandAtEndOfCast() {
      var kept = [];
      state.hand.forEach(function (card) {
        var spell = card.spell;
        if (card.isAlwaysCopy) return;
        if (card.usesRemaining !== null && card.usesRemaining > 0) {
          if (state.gotProjectiles || spell.type === "实用" || spell.type === "其他") {
            card.usesRemaining -= 1;
          }
        }
        if (card._drawNode) card._drawNode.usesAfter = card.usesRemaining;
        if (card.usesRemaining !== null && card.usesRemaining <= 0) return;
        kept.push(card);
      });
      if (kept.length) Array.prototype.push.apply(state.discard, kept);
      state.hand = [];
    }

    function executeAlwaysCard(card, castNode, block) {
      if (state.stop) return null;
      if (!canAddNode()) return null;
      var spell = card.spell;
      // 始终施放会复制一份法术、加入手牌，再执行这个副本；副本在弃牌时销毁，
      // 不会进入弃牌堆，也不会消耗使用次数。来源牌保持在始终施放槽中。
      var copyCard = makeCard(spell, nextCardUid++, useOverrides);
      copyCard.isAlwaysCopy = true;
      copyCard.originalUses = card.originalUses;
      copyCard.slotIndex = 0;
      state.hand.push(copyCard);
      var node = createSpellNode(copyCard, castNode, block, "always", "始终", {
        isCopy: false,
        isAlways: true,
        recursionLevel: 0,
        actionMode: "always"
      });
      if (!node) return null;
      node.isAlways = true;
      // 始终施放：正蓝耗不扣，负蓝耗仍回蓝。
      if (spellMana(spell) < 0) {
        var mana = spellMana(spell);
        state.mana -= mana;
        node.manaCharged = mana;
        state.castCost += mana;
        state.minMana = Math.min(state.minMana, state.mana);
      } else {
        node.manaCharged = 0;
      }
      if (isCoreSpell(spell)) state.gotProjectiles = true;
      state.playingPermanentCard = true;
      try {
        executeAction(node, block, { mode: "always" });
      } finally {
        state.playingPermanentCard = false;
      }
      return node;
    }

    function runCast(castIndex) {
      var castNode = createNode("cast", rootNode, "cast", castIndex, {
        index: castIndex,
        delayRaw: 0,
        delayFrames: 0,
        spread: baseSpread,
        manaBefore: state.mana,
        manaAfter: state.mana,
        cost: 0,
        resetSeen: false,
        wrapped: false,
        block: null
      });
      if (!castNode) return null;
      var block = makeBlock(false, null);
      castNode.block = block;
      castNode.manaBefore = state.mana;

      state.hand = [];
      state.castCost = 0;
      state.castCardsRemoved = 0;
      state.wrapThisCast = false;
      state.wrapsThisCast = 0;
      state.resetSeen = false;
      state.resetCount = 0;
      state.castResetCount = 0;
      state.forceStopDraws = false;
      state.dontDrawActions = false;
      state.reloading = false;
      state.playingPermanentCard = false;
      state.gotProjectiles = false;
      state.startReload = false;
      state.skipAttemptsCast = 0;
      recordNodeSnapshot(castNode);

      // 始终施放阶段：每根法杖最多 4 个，按槽位顺序从左到右。
      for (var i = 0; i < state.alwaysCards.length; i++) {
        if (state.stop) break;
        executeAlwaysCard(state.alwaysCards[i], castNode, block);
      }

      // 法杖自身的“法术数/施放”相当于隐藏多重施放。
      // Base wand draws never wrap (instant_reload_if_empty stays false).
      if (!state.stop) {
        drawActions(spellsPerCast, false, castNode, block, { edgeType: "draw" });
      }

      // 预载结束：overflow 被削去。
      state.mana = Math.min(state.mana, manaMax);
      state.minMana = Math.min(state.minMana, state.mana);

      var rawDelayBeforeNoProjectile = block.delayRaw;
      if (!block.hasProjectile) {
        // Wiki rule: if a cast generates no projectile, its cast delay is not applied.
        block.delayRaw = 0;
        castNode.delayRaw = 0;
        castNode.delayFrames = 1;
        castNode.noProjectileDelay = true;
      } else {
        castNode.delayRaw = block.delayRaw;
        castNode.delayFrames = Math.max(1, block.delayRaw);
        castNode.noProjectileDelay = false;
      }
      castNode.rawDelayBeforeNoProjectile = rawDelayBeforeNoProjectile;
      castNode.spread = block.spread;
      castNode.manaAfter = state.mana;
      castNode.cost = state.castCost;
      castNode.resetSeen = state.resetSeen;
      castNode.wrapped = state.wrapThisCast;

      // 预载完成（弃牌前）与弃牌结算后的两个阶段快照。
      var preDiscardSnap = snapshotZones();
      castNode.zoneAfterPreload = preDiscardSnap;
      recordPhaseSnapshot(castNode, "preload-end", preDiscardSnap);

      settleHandAtEndOfCast();
      var postDiscardSnap = snapshotZones();
      castNode.zoneAfterDiscard = postDiscardSnap;
      recordPhaseSnapshot(castNode, "discard-end", postDiscardSnap);

      casts.push(castNode);
      state.castCount = casts.length;
      return castNode;
    }

    // --- run ---
    makeRoot();
    recordNodeSnapshot(rootNode);
    if (state.deck.length === 0) {
      // 没有可施放的牌；仍然返回结果。
    } else {
      while (state.deck.length > 0 && !state.stop) {
        if (casts.length >= CONFIG.maxCasts) {
          markTruncated("施法次数达到上限（" + CONFIG.maxCasts + "）");
          break;
        }
        var cast = runCast(casts.length + 1);
        if (!cast) break;
        if (state.truncated) break;
        if (state.wrapThisCast) {
          // 回绕后本轮结束（充能）
          break;
        }
        if (state.deck.length === 0) break;
        if (state.castCardsRemoved === 0) {
          // 没有抽到/跳过任何牌，无法继续；避免空转。
          markTruncated("无法继续抽取法术（法力/次数/牌库状态）");
          break;
        }
        // 下一次施法前的施放延迟与蓝量恢复。
        var waitSec = Math.max(1, cast.delayFrames) / 60;
        state.time += waitSec;
        state.mana = Math.min(manaMax, state.mana + manaCharge * waitSec);
        state.minMana = Math.min(state.minMana, state.mana);
      }
    }

    // 收尾：最后一块施放延迟与充能同时倒计时。
    var lastDelayFrames = casts.length ? casts[casts.length - 1].delayFrames : 0;
    var rechargeRawFrames = state.rechargeAcc;
    // A refresh only refills the deck during the shot.  Held-fire casting
    // continues from that refilled deck; the actual recharge still happens
    // when the deck finally empties (or a wrap starts a reload).
    var resetSkipped = false;
    var effectiveRechargeFrames = Math.max(1, rechargeRawFrames);
    var finalWaitFrames = 0;
    if (casts.length) {
      if (resetSkipped) finalWaitFrames = lastDelayFrames;
      else finalWaitFrames = Math.max(lastDelayFrames, effectiveRechargeFrames);
    }
    var totalTimeSec = state.time + finalWaitFrames / 60;
    var finalMana = Math.min(manaMax, state.mana + manaCharge * (finalWaitFrames / 60));
    var roundComplete = !state.truncated && (state.wrapped || state.deck.length === 0);
    var endReason = state.truncated ? "truncated" : (state.wrapped ? "wrap" : (state.deck.length === 0 ? "deck_empty" : "stopped"));

    var firstCast = casts.length ? casts[0] : null;
    var result = {
      ok: true,
      seed: seed,
      root: rootNode,
      casts: casts,
      wand: {
        name: wand.name || "法杖",
        shuffle: shuffle,
        spellsPerCast: spellsPerCast,
        castDelay: Number(wand.castDelay) || 0,
        rechargeTime: Number(wand.rechargeTime) || 0,
        manaMax: manaMax,
        manaCharge: manaCharge,
        spread: baseSpread
      },
      initialOrder: state.initialOrder,
      deckModel: {
        initial: rootNode && rootNode.zoneState ? rootNode.zoneState : snapshotZones(),
        always: state.alwaysCards.map(snapshotCard),
        events: state.zoneEvents
      },
      effective: {
        castDelayFrames: firstCast ? firstCast.delayFrames : null,
        castDelaySeconds: firstCast ? firstCast.delayFrames / 60 : null,
        castDelays: casts.map(function (c) { return c.delayFrames; }),
        castDelayRawFrames: firstCast ? firstCast.block.delayRaw : null,
        rechargeRawFrames: rechargeRawFrames,
        rechargeFrames: effectiveRechargeFrames,
        rechargeSeconds: effectiveRechargeFrames / 60,
        rechargeSkipped: resetSkipped,
        spreadFirst: firstCast ? firstCast.spread : null,
        spreads: casts.map(function (c) { return c.spread; }),
        usedSlots: deckIds.length,
        filledCards: deckIds.length
      },
      summary: {
        castCount: casts.length,
        totalTimeSeconds: totalTimeSec,
        totalManaCost: casts.reduce(function (sum, c) { return sum + (Number(c.cost) || 0); }, 0),
        minMana: state.minMana,
        finalMana: finalMana,
        skipped: state.skipped,
        nodeCount: state.nodeCount,
        cardsDrawn: state.cardsRemovedTotal,
        wrapped: state.wrapped,
        resetSkippedRecharge: resetSkipped,
        refreshUsed: state.anyReset,
        refreshCount: state.refreshCount,
        roundComplete: roundComplete,
        endReason: endReason,
        truncated: state.truncated || null,
        incomplete: !roundComplete,
        alwaysCast: alwaysIds.slice()
      }
    };
    return result;
  }

  var api = {
    init: init,
    simulateRound: simulateRound,
    getSpell: function (id) { return SPELL_BY_ID[id] || null; },
    getSpells: function () { return SPELLS; },
    getTypes: function () { return TYPE_ORDER.slice(); },
    CONFIG: CONFIG
  };
  return api;
});
