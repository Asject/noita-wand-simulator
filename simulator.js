/*
 * Noita 法杖模拟器 - 施法/预载模拟引擎
 *
 * 目标：根据中文 Noita Wiki 的施法理论，模拟“一轮施法”（从当前牌库开始，
 * 到牌库耗尽 / 回绕 / 刷新环 / 无法继续为止）中的预载树、法杖延迟、充能、
 * 蓝耗、最低法力与触发载荷。
 *
 * 这是一个尽力而为的模拟器，不是游戏源码的逐行复刻。高级法术
 * （字母复制、一分为多、追加触发、随机法术、刷新环、Omega 等）做了
 * 可解释的简化，并在对应节点上标记 “≈”。详见 app 内“模拟规则”。
 */
(function (root, factory) {
  var api = factory(root);
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.NoitaSimulator = api;
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  var CONFIG = {
    maxNodes: 2600,
    maxCasts: 500,
    maxWrapsPerCast: 2,
    maxSkipAttempts: 450,
    maxDepth: 90,
    maxCopyDepth: 2,
    maxBulkCopies: 36
  };

  var SPELL_DATA = null;
  var SPELLS = [];
  var SPELL_BY_ID = Object.create(null);
  var TYPE_ORDER = [];

  var RECURSIVE_COPY_IDS = {
    ALPHA: 1, GAMMA: 1, TAU: 1, MU: 1, PHI: 1, SIGMA: 1, OMEGA: 1, ZETA: 1,
    DUPLICATE: 1, DRAW_RANDOM: 1, DRAW_3_RANDOM: 1, DRAW_RANDOM_X3: 1,
    RANDOM_SPELL: 1, RANDOM_PROJECTILE: 1, RANDOM_STATIC_PROJECTILE: 1,
    ADD_TRIGGER: 1, ADD_TIMER: 1, ADD_DEATH_TRIGGER: 1,
    DIVIDE_2: 1, DIVIDE_3: 1, DIVIDE_4: 1, DIVIDE_10: 1,
    RESET: 1, BURST_X: 1
  };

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
      payloadEdgeType: null,
      addTrigger: null,
      divide: 0,
      copyKind: null,
      randomLib: null,
      isRandom: false,
      isCondition: false,
      isReset: false,
      isBurstX: false,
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
    else if (id === "RANDOM_MODIFIER" || id === "RANDOM_EXPLOSION") c.isRandom = true;

    if (!c.addTrigger && !c.copyKind && !c.randomLib) {
      if (id === "DELAYED_SPELL") c.triggerKind = "delayed";
      else if (id === "SUMMON_HOLLOW_EGG") c.triggerKind = "stored";
      else if (id === "LASER_LUMINOUS_DRILL") c.triggerKind = "timer";
      else if (id.indexOf("_DEATH_TRIGGER") >= 0) c.triggerKind = "expiration";
      else if (id.indexOf("_TIMER") >= 0) c.triggerKind = "timer";
      else if (id.indexOf("_TRIGGER") >= 0) c.triggerKind = "hit";
    }
    if (c.triggerKind) {
      c.effectiveDraw = s.draw || 1;
      c.payloadEdgeType = c.triggerKind === "stored" ? "store" : "trigger";
    }

    // 这些法术的 draw 字段在 Wiki 数据里表示“特殊效果”的目标/附带抽取，
    // 而不是从牌库抽一张普通牌。由对应的特殊逻辑处理。
    if (c.randomLib) c.effectiveDraw = 0;
    if (c.copyKind === "alpha" || c.copyKind === "gamma" || c.copyKind === "tau" ||
        c.copyKind === "phi" || c.copyKind === "omega" || c.copyKind === "zeta" ||
        c.copyKind === "draw_random" || c.copyKind === "draw_3_random" ||
        c.copyKind === "draw_random_x3") {
      c.effectiveDraw = 0;
    }
    if (c.addTrigger || c.divide || c.isReset || c.isBurstX) c.effectiveDraw = 0;

    c.edgeType = s.type === "多重释放" ? "multicast" : "draw";
    return c;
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
      originalUses: (typeof s.uses === "number") ? s.uses : null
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
        wrapThisCast: false,
        wrapsThisCast: 0,
        wrapped: false,
        truncated: null,
        stop: false,
        initialOrder: [],
        castBlocks: [],
        alwaysCastNodes: [],
        root: null
      };
    }

    state = makeState();
    var initialCards = deckIds.map(function (id) {
      var c = makeCard(SPELL_BY_ID[id], nextCardUid++, useOverrides);
      return c;
    });
    if (shuffle) shuffleInPlace(initialCards, rng);
    state.deck = initialCards;
    state.initialOrder = initialCards.map(function (c) { return c.id; });
    state.alwaysCards = alwaysIds.map(function (id) {
      return makeCard(SPELL_BY_ID[id], nextCardUid++, useOverrides);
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

    function createSpellNode(card, parent, block, edgeType, edgeLabel, opts) {
      opts = opts || {};
      if (!canAddNode()) return null;
      var spell = cardSpell(card);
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
        copyDepth: opts.copyDepth || 0,
        usesBefore: card.usesRemaining,
        usesAfter: card.usesRemaining,
        manaCharged: 0,
        suppressOwnDraw: !!opts.suppressOwnDraw,
        skipTiming: !!opts.skipTiming,
        freeMana: !!opts.freeMana,
        isRandom: false,
        isRandomExternal: false,
        isSimplified: false,
        note: ""
      };
      if (parent) parent.children.push(node);
      state.nodeCount++;
      // A cast that produces no projectile/static projectile/material ignores cast delay
      // in Noita (it still counts recharge). Track it for the root cast timing below.
      if (block && (spell.type === "投射物" || spell.type === "静态投射物" || spell.type === "材料")) {
        block.hasProjectile = true;
      }
      if (!opts.isCopy && !opts.freeMana && !opts.isAlways) {
        state.castCost += (Number(spell.mana) || 0);
        node.manaCharged = Number(spell.mana) || 0;
      }
      if (!opts.isCopy && !opts.skipTiming) {
        applyTiming(block, spell);
        block.cards.push(node);
      }
      if (state.castCost === 0) state.castCost = 0;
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
        isSimplified: true,
        note: reason || ""
      };
      if (parent) parent.children.push(node);
      state.nodeCount++;
      return node;
    }

    function ensureDeck() {
      if (state.deck.length > 0) return true;
      if (state.discard.length === 0) return false;
      if (state.wrapsThisCast >= CONFIG.maxWrapsPerCast) {
        markTruncated("回绕次数超过模拟上限（" + CONFIG.maxWrapsPerCast + "）");
        return false;
      }
      var refill = state.discard;
      state.discard = [];
      if (shuffle) shuffleInPlace(refill, rng);
      state.deck = refill;
      state.wrapsThisCast++;
      state.wrapThisCast = true;
      state.wrapped = true;
      return true;
    }

    function takeTopCard() {
      if (state.deck.length === 0) return null;
      var c = state.deck.shift();
      state.castCardsRemoved++;
      state.cardsRemovedTotal++;
      return c;
    }

    function attemptDrawCard(parent, block, edgeType, edgeLabel, opts) {
      opts = opts || {};
      if (state.stop) return null;
      if (!canAddNode()) return null;
      if (!ensureDeck()) return null;
      if (state.deck.length === 0) return null;

      var card = takeTopCard();
      if (!card) return null;
      var spell = card.spell;

      // 使用次数为 0：无效抽取，不进手牌、不消耗抽取数。
      if (card.usesRemaining !== null && card.usesRemaining <= 0) {
        state.discard.push(card);
        createSkipNode(card, parent, block, "使用次数耗尽");
        state.skipped++;
        state.skipAttemptsCast++;
        if (state.skipAttemptsCast > CONFIG.maxSkipAttempts) markTruncated("无效抽取次数过多");
        return { status: "skip" };
      }

      // 蓝耗不足：无效抽取。复制/追加触发的免费目标不受此限。
      if (!opts.freeMana && (Number(spell.mana) || 0) > 0 && (Number(spell.mana) || 0) > state.mana + 1e-9) {
        state.discard.push(card);
        createSkipNode(card, parent, block, "法力不足");
        state.skipped++;
        state.skipAttemptsCast++;
        if (state.skipAttemptsCast > CONFIG.maxSkipAttempts) markTruncated("无效抽取次数过多");
        return { status: "skip" };
      }

      var usesBefore = card.usesRemaining;
      if (card.usesRemaining !== null) card.usesRemaining--;
      if (!opts.freeMana) {
        state.mana -= (Number(spell.mana) || 0);
        state.minMana = Math.min(state.minMana, state.mana);
      }
      state.hand.push(card);

      var node = createSpellNode(card, parent, block, edgeType, edgeLabel, {
        isCopy: false,
        isAlways: false,
        suppressOwnDraw: !!opts.suppressOwnDraw,
        skipTiming: !!opts.skipTiming,
        freeMana: !!opts.freeMana
      });
      if (!node) return null;
      node.usesBefore = usesBefore;
      node.usesAfter = card.usesRemaining;
      if (!node.suppressOwnDraw) populateNode(node, block, { isCopy: false });
      return { status: "ok", node: node, card: card };
    }

    function drawChildren(parent, block, budget, edgeType, opts) {
      opts = opts || {};
      var label = 1;
      var guard = 0;
      while (budget > 0 && !state.stop && !state.resetSeen) {
        if (state.nodeCount >= CONFIG.maxNodes) {
          markTruncated("节点数量达到上限（" + CONFIG.maxNodes + "）");
          break;
        }
        var res = attemptDrawCard(parent, block, edgeType, label, opts);
        if (!res) break;
        if (res.status === "skip") {
          guard++;
          if (guard > CONFIG.maxSkipAttempts) {
            markTruncated("无效抽取次数过多");
            break;
          }
          continue;
        }
        budget--;
        label++;
      }
      return label - 1;
    }

    function visibleBudget(node, budget) {
      if (!node || !node.isAlways) return budget;
      // 始终施放阶段：恰好 1 抽的抽取被禁用；多于 1 抽的仍可继续。
      if (budget === 1) return 0;
      return budget;
    }

    function allLiveCards() {
      return state.discard.concat(state.hand, state.deck);
    }

    function cardByIdOrSelf(node) {
      return node && node.card;
    }

    function chooseRandom(arr) {
      if (!arr || arr.length === 0) return null;
      return arr[Math.floor(rng() * arr.length)];
    }

    function targetFromLibrary(typeFilter) {
      var pool = SPELLS.filter(function (s) {
        return !typeFilter || s.type === typeFilter;
      });
      return chooseRandom(pool);
    }

    function copyEdgeLabel(index, total, simpleLabel) {
      if (total > 1) return String(index);
      return simpleLabel || "复制";
    }

    function addCopyTargets(parent, block, targets, opts) {
      opts = opts || {};
      targets = targets || [];
      var made = [];
      var total = targets.length;
      var offset = opts.labelOffset || 0;
      for (var i = 0; i < targets.length; i++) {
        if (state.stop) break;
        if (!canAddNode()) break;
        var t = targets[i];
        if (!t) continue;
        var card = t.card;
        var spell = card ? card.spell : t.spell;
        if (!spell) continue;
        var copyDepth = (opts.copyDepth || 0) + 1;
        var suppress = !!opts.suppressOwnDraw;
        if (copyDepth > CONFIG.maxCopyDepth) {
          suppress = true;
        }
        var node = createSpellNode(card || { spell: spell, usesRemaining: null }, parent, block,
          opts.edgeType || "copy", copyEdgeLabel(i + 1 + offset, total + offset, opts.simpleLabel), {
            isCopy: true,
            copyDepth: copyDepth,
            suppressOwnDraw: suppress
          });
        if (!node) break;
        node.isRandom = !!t.random || !!opts.random;
        node.isRandomExternal = !!t.randomExternal;
        node.isSimplified = !!opts.simplified;
        node.note = t.note || opts.note || "";
        if (!suppress && !opts.doNotPopulate) populateNode(node, block, { isCopy: true });
        made.push(node);
      }
      return made;
    }

    function collectTargetsByKind(kind, node) {
      var excludeUid = node && node.card ? node.card.uid : null;
      var all = [];
      function pushCard(c, arr) {
        if (!c) return;
        if (excludeUid !== null && c.uid === excludeUid) return;
        arr.push({ card: c });
      }
      if (kind === "alpha") {
        var d = state.discard.filter(function (c) { return !excludeUid || c.uid !== excludeUid; });
        if (d.length) return [{ card: d[0] }];
        var h = state.hand.filter(function (c) { return !excludeUid || c.uid !== excludeUid; });
        if (h.length) return [{ card: h[0] }];
        return [];
      }
      if (kind === "gamma") {
        var dk = state.deck.filter(function (c) { return !excludeUid || c.uid !== excludeUid; });
        if (dk.length) return [{ card: dk[dk.length - 1] }];
        var hh = state.hand.filter(function (c) { return !excludeUid || c.uid !== excludeUid; });
        if (hh.length) return [{ card: hh[hh.length - 1] }];
        return [];
      }
      if (kind === "tau") {
        var deck2 = state.deck.filter(function (c) { return !excludeUid || c.uid !== excludeUid; });
        return deck2.slice(0, 2).map(function (c) { return { card: c }; });
      }
      if (kind === "mu" || kind === "phi" || kind === "sigma") {
        var type = kind === "mu" ? "投射修正" : (kind === "phi" ? "投射物" : "静态投射物");
        state.discard.forEach(function (c) { if (c.spell.type === type) pushCard(c, all); });
        state.hand.forEach(function (c) { if (c.spell.type === type) pushCard(c, all); });
        state.deck.forEach(function (c) { if (c.spell.type === type) pushCard(c, all); });
        return all;
      }
      if (kind === "omega") {
        var zones = state.discard.concat(state.hand, state.deck);
        zones.forEach(function (c) {
          if (c.uid === excludeUid) return;
          if (RECURSIVE_COPY_IDS[c.id]) return;
          all.push({ card: c });
        });
        return all;
      }
      if (kind === "duplicate") {
        state.hand.forEach(function (c) {
          if (c.uid === excludeUid) return;
          if (c.id === "DUPLICATE") return;
          all.push({ card: c });
        });
        return all;
      }
      return [];
    }

    function eligibleRandomCards(node) {
      var excludeUid = node && node.card ? node.card.uid : null;
      return state.discard.concat(state.hand, state.deck).filter(function (c) {
        if (excludeUid !== null && c.uid === excludeUid) return false;
        return c.usesRemaining === null || c.usesRemaining > 0;
      });
    }

    function handleCopySpell(node, block) {
      var kind = node.cls.copyKind;
      if (!kind) return;
      var targets = [];
      var suppress = false;
      var simpleLabel = "复制";
      var edgeType = "copy";
      var doNotPopulate = false;
      var copiedCount = 0;

      if (kind === "alpha" || kind === "gamma" || kind === "tau" || kind === "draw_random" ||
          kind === "draw_3_random" || kind === "draw_random_x3") {
        if (kind === "draw_random" || kind === "draw_3_random" || kind === "draw_random_x3") {
          var times = kind === "draw_3_random" ? 3 : 1;
          var picks = [];
          for (var i = 0; i < times; i++) {
            var pool = eligibleRandomCards(node);
            var pick = chooseRandom(pool);
            if (!pick) break;
            if (pick.usesRemaining !== null) pick.usesRemaining--;
            picks.push({ card: pick, note: "随机复制" });
          }
          if (kind === "draw_random_x3" && picks.length) {
            var one = picks[0].card;
            targets = [{ card: one, note: "随机复制 ×3" }, { card: one, note: "随机复制 ×3" }, { card: one, note: "随机复制 ×3" }];
            suppress = true;
          } else {
            targets = picks.map(function (p, idx) {
              return { card: p.card, note: "随机复制" };
            });
            if (kind === "draw_3_random") {
              targets = targets.map(function (t, idx) { t.note = "随机复制 " + (idx + 1); return t; });
            }
          }
          simpleLabel = "随机";
          edgeType = "copy";
        } else {
          targets = collectTargetsByKind(kind, node);
          simpleLabel = kind === "tau" ? "复制" : "复制";
        }
      } else if (kind === "mu" || kind === "phi" || kind === "sigma" || kind === "omega" || kind === "duplicate") {
        targets = collectTargetsByKind(kind, node);
        suppress = true;
        doNotPopulate = true;
        simpleLabel = "复制";
        if (targets.length > CONFIG.maxBulkCopies) {
          targets = targets.slice(0, CONFIG.maxBulkCopies);
          node.isSimplified = true;
          node.note = "复制数量较多，仅展开前 " + CONFIG.maxBulkCopies + " 个（简化）";
        }
      } else if (kind === "zeta") {
        var s = targetFromLibrary(null);
        if (s) targets = [{ spell: s, randomExternal: true, note: "另一根法杖的随机法术（简化）" }];
        suppress = true;
        doNotPopulate = true;
        simpleLabel = "随机外杖";
        node.isRandom = true;
        node.isRandomExternal = true;
        node.isSimplified = true;
        node.note = "泽塔：跨法杖随机复制（本模拟器只看当前法杖，简化）";
      }

      if (targets.length) {
        var made = addCopyTargets(node, block, targets, {
          edgeType: edgeType,
          simpleLabel: simpleLabel,
          suppressOwnDraw: suppress,
          doNotPopulate: doNotPopulate,
          simplified: (kind === "omega" || kind === "zeta"),
          note: kind === "zeta" ? "跨法杖随机复制（简化）" : ""
        });
        copiedCount = made.length;
      }

      // Mu / Sigma / Duplicate 在复制之后还有一次普通的 1 抽。
      if (kind === "mu" || kind === "sigma" || kind === "duplicate") {
        var extra = visibleBudget(node, 1);
        if (extra > 0) {
          drawChildren(node, block, extra, "draw", {});
        }
      }
      if (!targets.length) {
        node.isSimplified = true;
        if (!node.note) node.note = "没有可复制的目标";
      }
      return copiedCount;
    }

    function handleRandomLib(node, block) {
      var type = node.cls.randomLib;
      var filter = type === "任何" ? null : type;
      var s = targetFromLibrary(filter);
      if (s) {
        addCopyTargets(node, block, [{ spell: s, note: "随机法术" }], {
          edgeType: "copy",
          simpleLabel: "随机",
          suppressOwnDraw: true,
          doNotPopulate: true,
          random: true,
          simplified: true
        });
        node.isRandom = true;
        node.isSimplified = true;
        node.note = "随机施放：" + s.name + "（简化，不再展开该法术）";
      }
    }

    function handleTriggerPayload(node, block) {
      if (!node.cls.triggerKind) return;
      var payloadBlock = makeBlock(true, node);
      node.payloadBlock = payloadBlock;
      var budget = visibleBudget(node, node.cls.effectiveDraw || node.spell.draw || 1);
      if (budget > 0) {
        drawChildren(node, payloadBlock, budget, node.cls.payloadEdgeType || "trigger", {});
      }
    }

    function handleAddTrigger(node, block) {
      // 追加触发：先找目标，再给目标挂 1 抽载荷。
      var kind = node.cls.addTrigger;
      var budget = visibleBudget(node, 1);
      if (budget <= 0) {
        node.isSimplified = true;
        node.note = "始终施放中的追加触发：1 抽被禁用（简化）";
        return;
      }
      var res = attemptDrawCard(node, block, "draw", "目标", {
        suppressOwnDraw: true,
        freeMana: true,
        skipTiming: true
      });
      if (!res || res.status !== "ok") {
        node.isSimplified = true;
        if (!node.note) node.note = "没有找到追加触发的目标";
        return;
      }
      var target = res.node;
      target.isSimplified = true;
      target.note = "追加触发目标：自身延迟/充能/抽取/蓝耗按简化处理";
      if (target.type === "投射物" || target.type === "静态投射物") {
        var payloadBlock = makeBlock(true, node);
        node.payloadBlock = payloadBlock;
        target.addedTriggerKind = kind;
        // 追加触发的载荷固定在目标下面，使用 1 抽。
        drawChildren(target, payloadBlock, 1, kind === "expiration" ? "trigger" : "trigger", {});
      }
      node.isSimplified = true;
      if (!node.note) node.note = "追加触发（近似展开）";
    }

    function handleDivide(node, block) {
      var n = node.cls.divide || 2;
      var budget = visibleBudget(node, 1);
      if (budget <= 0) {
        node.isSimplified = true;
        node.note = "始终施放中的一分为多：1 抽被禁用（简化）";
        return;
      }
      var res = attemptDrawCard(node, block, "divide", "1", {
        suppressOwnDraw: true,
        skipTiming: false,
        freeMana: false
      });
      if (!res || res.status !== "ok") {
        node.isSimplified = true;
        if (!node.note) node.note = "没有找到一分为多的目标";
        return;
      }
      var target = res.node;
      target.isSimplified = true;
      target.note = "一分为多目标：复制体按简化处理（忽略时序/蓝耗）";
      // 目标本身已经作为第 1 个孩子，补出 n-1 个复制体。
      var copies = [];
      for (var i = 1; i < n; i++) copies.push({ card: res.card, note: "一分为多复制体" });
      addCopyTargets(node, block, copies, {
        edgeType: "divide",
        simpleLabel: "分裂",
        suppressOwnDraw: true,
        doNotPopulate: true,
        simplified: true,
        copyDepth: 1,
        labelOffset: 1
      });
      node.isSimplified = true;
      if (!node.note) node.note = "一分为" + n + "：目标 + 复制体（简化）";
    }

    function handleBurstX(node, block) {
      // 穷尽施法：施放牌库中剩余的所有法术。
      var label = 1;
      var safety = 0;
      while (state.deck.length > 0 && !state.stop && !state.resetSeen) {
        if (state.nodeCount >= CONFIG.maxNodes) {
          markTruncated("节点数量达到上限（" + CONFIG.maxNodes + "）");
          break;
        }
        var res = attemptDrawCard(node, block, "multicast", label, {});
        if (!res) break;
        if (res.status === "skip") {
          safety++;
          if (safety > CONFIG.maxSkipAttempts) {
            markTruncated("无效抽取次数过多");
            break;
          }
          continue;
        }
        label++;
      }
      node.isSimplified = true;
      node.note = "穷尽施法：同时施放牌库中剩余的全部法术";
    }

    function populateCopyNode(node, block) {
      if (!node || node.kind !== "spell") return;
      if (node.suppressOwnDraw) return;
      if (node.copyDepth > CONFIG.maxCopyDepth) {
        node.isSimplified = true;
        if (!node.note) node.note = "复制递归过深，停止展开（简化）";
        return;
      }
      var cls = node.cls;
      if (cls.triggerKind) {
        handleTriggerPayload(node, block);
        return;
      }
      if (cls.addTrigger || cls.divide || cls.copyKind || cls.randomLib ||
          cls.isReset || cls.isBurstX) {
        node.isSimplified = true;
        if (!node.note) node.note = "复制的特殊法术不继续展开（简化）";
        return;
      }
      if (cls.effectiveDraw > 0) {
        var budget = cls.effectiveDraw;
        if (node.spell.type === "多重释放") {
          drawChildren(node, block, budget, "multicast", {});
        } else {
          drawChildren(node, block, budget, "draw", {});
        }
      }
    }

    function populateNode(node, block, opts) {
      if (!node || node.kind !== "spell") return;
      if (state.stop) return;
      if (node.suppressOwnDraw) return;
      if (node.isCopy) {
        populateCopyNode(node, block);
        return;
      }
      var cls = node.cls;
      if (cls.isReset) {
        state.resetSeen = true;
        node.isSimplified = true;
        node.note = "魔杖刷新：本轮提前结束并跳过充能（简化）";
        return;
      }
      if (cls.isBurstX) {
        handleBurstX(node, block);
        return;
      }
      if (cls.addTrigger) {
        handleAddTrigger(node, block);
        return;
      }
      if (cls.divide) {
        handleDivide(node, block);
        return;
      }
      if (cls.copyKind) {
        handleCopySpell(node, block);
        return;
      }
      if (cls.randomLib) {
        handleRandomLib(node, block);
        return;
      }
      if (cls.triggerKind) {
        handleTriggerPayload(node, block);
        return;
      }
      if (cls.isCondition) {
        node.isSimplified = true;
        node.note = "条件法术：默认按可执行处理（简化）";
      }
      if (cls.isRandom) {
        node.isRandom = true;
      }
      var budget = cls.effectiveDraw || 0;
      if (budget > 0) {
        var visible = visibleBudget(node, budget);
        if (visible > 0) {
          if (node.spell.type === "多重释放") drawChildren(node, block, visible, "multicast", {});
          else drawChildren(node, block, visible, "draw", {});
        }
      }
    }

    function executeAlwaysCard(card, castNode, block) {
      if (state.stop) return null;
      if (!canAddNode()) return null;
      var spell = card.spell;
      var node = createSpellNode(card, castNode, block, "always", "始终", {
        isCopy: false,
        isAlways: true,
        suppressOwnDraw: false
      });
      if (!node) return null;
      node.isAlways = true;
      // 始终施放：正蓝耗不扣，负蓝耗仍回蓝。
      if ((Number(spell.mana) || 0) < 0) {
        state.mana -= (Number(spell.mana) || 0);
        node.manaCharged = Number(spell.mana) || 0;
        state.castCost += (Number(spell.mana) || 0);
        state.minMana = Math.min(state.minMana, state.mana);
      } else {
        node.manaCharged = 0;
      }
      populateNode(node, block, { isAlways: true });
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
      state.skipAttemptsCast = 0;

      // 始终施放阶段：每根法杖最多 4 个，按槽位顺序从左到右。
      for (var i = 0; i < state.alwaysCards.length; i++) {
        if (state.stop || state.resetSeen) break;
        executeAlwaysCard(state.alwaysCards[i], castNode, block);
      }

      // 法杖自身的“法术数/施放”相当于隐藏多重施放。
      if (!state.stop && !state.resetSeen) {
        drawChildren(castNode, block, spellsPerCast, "draw", {});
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

      // 手牌进入弃牌堆。
      if (state.hand.length) {
        Array.prototype.push.apply(state.discard, state.hand);
        state.hand = [];
      }
      casts.push(castNode);
      state.castCount = casts.length;
      return castNode;
    }

    // --- run ---
    makeRoot();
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
        if (state.resetSeen) {
          break;
        }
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
    var resetSkipped = state.resetSeen;
    var effectiveRechargeFrames = resetSkipped ? 0 : Math.max(1, rechargeRawFrames);
    var finalWaitFrames = 0;
    if (casts.length) {
      if (resetSkipped) finalWaitFrames = lastDelayFrames;
      else finalWaitFrames = Math.max(lastDelayFrames, effectiveRechargeFrames);
    }
    var totalTimeSec = state.time + finalWaitFrames / 60;
    var finalMana = Math.min(manaMax, state.mana + manaCharge * (finalWaitFrames / 60));
    var roundComplete = !state.truncated && (resetSkipped || state.wrapped || state.deck.length === 0);
    var endReason = state.truncated ? "truncated" : (resetSkipped ? "reset" : (state.wrapped ? "wrap" : (state.deck.length === 0 ? "deck_empty" : "stopped")));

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
