/* ============================================================
   Noita 法杖模拟器 - UI / interaction
   ============================================================ */
(function () {
  "use strict";

  var Sim = window.NoitaSimulator;
  if (!Sim || !window.NOITA_SPELL_DATA) {
    document.body.innerHTML = '<div style="padding:40px;color:#ffb0b0;font-family:sans-serif">法术数据加载失败，请确认 data/spells-data.js 与 simulator.js 位于应用目录中。</div>';
    return;
  }
  Sim.init(window.NOITA_SPELL_DATA);

  var SPELLS = Sim.getSpells();
  var SPELL_BY_ID = {};
  SPELLS.forEach(function (s) { SPELL_BY_ID[s.id] = s; });

  var TYPE_ORDER = ["投射物", "静态投射物", "投射修正", "多重释放", "材料", "其他", "实用", "被动"];
  var TYPE_CLASS = {
    "投射物": "t-projectile",
    "静态投射物": "t-static",
    "投射修正": "t-modifier",
    "多重释放": "t-multicast",
    "材料": "t-material",
    "其他": "t-other",
    "实用": "t-utility",
    "被动": "t-passive"
  };
  var TRIGGER_LABEL = {
    hit: "触发",
    timer: "定时",
    expiration: "失效",
    delayed: "延迟",
    stored: "储存"
  };
  var COPY_LABEL = {
    alpha: "阿尔法", gamma: "伽马", tau: "陶", mu: "缪", phi: "斐",
    sigma: "西格玛", omega: "欧米伽", zeta: "泽塔", duplicate: "法术复制",
    draw_random: "复制随机法术", draw_3_random: "复制三个随机法术", draw_random_x3: "复制随机法术三次"
  };
  var WAND_PRESETS = Array.isArray(window.NOITA_WAND_PRESETS) ? window.NOITA_WAND_PRESETS : [];
  var WAND_PRESET_BY_ID = {};
  WAND_PRESETS.forEach(function (p) { WAND_PRESET_BY_ID[p.id] = p; });
  var WAND_SKINS = ["wand1.png", "wand0821.png", "wand_kantele.png", "wand2.png", "wand3.png", "wand4.png", "wand7.png", "wand9.png"];
  WAND_PRESETS.forEach(function (p) {
    if (p.skin && WAND_SKINS.indexOf(p.skin) < 0) WAND_SKINS.push(p.skin);
  });
  var WAND_CURATED = Array.isArray(window.NOITA_WAND_LIBRARY) ? window.NOITA_WAND_LIBRARY : [];
  var WAND_FORMULAS = Array.isArray(window.NOITA_WAND_FORMULAS) ? window.NOITA_WAND_FORMULAS : [];
  var WAND_BUILDS = WAND_CURATED.concat(WAND_FORMULAS);
  var WAND_BUILD_BY_ID = {};
  WAND_BUILDS.forEach(function (b) { WAND_BUILD_BY_ID[b.id] = b; });
  var WAND_CATEGORY_CLASS = {
    "输出": "cat-output",
    "高伤": "cat-highdamage",
    "机动": "cat-mobility",
    "传送": "cat-teleport",
    "跃迁": "cat-warp",
    "生存": "cat-survival",
    "功能": "cat-utility",
    "机制": "cat-mechanism",
    "终局": "cat-endgame"
  };
  var WAND_CATEGORY_ORDER = ["输出", "高伤", "机动", "传送", "跃迁", "生存", "功能", "机制", "终局"];

  var DEMO = {
    name: "示例法杖",
    shuffle: false,
    spellsPerCast: 1,
    castDelay: 0.17,
    rechargeTime: 0.33,
    manaMax: 80,
    manaCharge: 25,
    spread: 0,
    deck: ["LIGHT_BULLET_TRIGGER", "DAMAGE", "BURST_2", "LIGHT_BULLET", "LIGHT_BULLET", "LIGHT_BULLET"],
    alwaysCast: ["MANA_REDUCE", null, null, null]
  };

  var state = {
    wand: {
      name: DEMO.name,
      shuffle: DEMO.shuffle,
      spellsPerCast: DEMO.spellsPerCast,
      castDelay: DEMO.castDelay,
      rechargeTime: DEMO.rechargeTime,
      manaMax: DEMO.manaMax,
      manaCharge: DEMO.manaCharge,
      spread: DEMO.spread
    },
    deck: [],
    alwaysCast: DEMO.alwaysCast.slice(),
    seed: 1337,
    simEnv: {
      enemyCount: 0,
      projectileCount: 0,
      hpPct: 100,
      ifHalfInitial: 0,
      otherWandsText: "",
      randomAllUnlocked: true
    },
    skinIndex: 0,
    wandPresetId: null,
    activeType: "全部",
    search: "",
    simulation: null,
    dps: null,
    view: { scale: 1, x: 0, y: 0 },
    autoFit: true,
    showNames: false,
    drag: null,
    modalSpellId: null,
    modalSource: null,
    deckModal: { items: [], selected: 0, open: false, query: "", always: [], nidToIndex: {}, treeView: null },
    flowBounds: null,
    nodeByNid: {},
    hoverNid: null,
    updateTimer: null,
    nextUid: 1,
    libraryCards: [],
    tabs: {},
    useOverrides: {},
    multiSelection: { source: null, ids: [] },
    spellClipboard: [],
    wandbook: {
      open: false,
      selectedId: null,
      category: "全部",
      sourcePage: "全部",
      query: "",
      loadedAny: false,
      undoStack: []
    }
  };

  var el = {};
  var toastTimer = null;

  function $(id) { return document.getElementById(id); }
  function typeClass(type) { return TYPE_CLASS[type] || "t-projectile"; }
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function clamp(v, min, max) { return Math.min(max, Math.max(min, v)); }
  function fmtNum(v, digits) {
    if (typeof v !== "number" || !isFinite(v)) return "—";
    var d = digits == null ? 1 : digits;
    var s = v.toFixed(d);
    s = s.replace(/\.0+$/, "").replace(/(\.\d*?)0+$/, "$1");
    return s;
  }
  function fmtDpsNumber(v) {
    if (typeof v !== "number" || !isFinite(v)) return "—";
    var a = Math.abs(v);
    if (a >= 1e12) return fmtNum(v / 1e12, 2) + "万亿";
    if (a >= 1e8) return fmtNum(v / 1e8, 2) + "亿";
    if (a >= 1e4) return fmtNum(v / 1e4, 2) + "万";
    if (a >= 100) return fmtNum(v, 1);
    return fmtNum(v, 2);
  }
  function fmtSecFromSeconds(sec, digits) {
    return fmtNum(sec, digits == null ? 2 : digits) + "s";
  }
  function fmtSecFromFrames(frames, digits) {
    if (frames == null) return "—";
    return fmtNum(frames / 60, digits == null ? 2 : digits) + "s";
  }
  function fmtDeg(v) {
    return fmtNum(v, 2) + "°";
  }
  function framesFromSeconds(sec) {
    return Math.round((Number(sec) || 0) * 60);
  }
  function allSpellCount() { return SPELLS.length; }
  function getSpell(id) { return SPELL_BY_ID[id] || null; }

  // Zeta reads the action ids present in the *other* wands.  This simulator
  // lets the other wands be described as a flat spell pool (all instances are
  // equally likely, just as Zeta scans every spell child of every other wand).
  // Tokens may be ids, Chinese names, or English names.
  function resolveEnvSpellToken(token) {
    var raw = String(token == null ? "" : token).trim();
    if (!raw) return null;
    if (SPELL_BY_ID[raw]) return SPELL_BY_ID[raw];
    var upper = raw.toUpperCase();
    if (SPELL_BY_ID[upper]) return SPELL_BY_ID[upper];
    var lower = raw.toLowerCase();
    for (var i = 0; i < SPELLS.length; i++) {
      var s = SPELLS[i];
      if (s.name === raw) return s;
      if (s.nameEn && String(s.nameEn).toLowerCase() === lower) return s;
    }
    return null;
  }

  function parseOtherWandSpells(text) {
    var raw = String(text == null ? "" : text).replace(/，/g, ",");
    var tokens = raw.split(/[\n,;]+/);
    var spells = [];
    var unknown = [];
    tokens.forEach(function (token) {
      var t = token.trim();
      if (!t) return;
      var s = resolveEnvSpellToken(t);
      if (s) spells.push(s.id);
      else unknown.push(t);
    });
    return { spells: spells, unknown: unknown };
  }
  function deckIds() { return state.deck.map(function (c) { return c.id; }); }
  function alwaysIds() { return state.alwaysCast.filter(Boolean); }
  function initDemoDeck() {
    state.deck = DEMO.deck.map(function (id) {
      return { uid: state.nextUid++, id: id };
    });
  }

  // ---------------- spell uses overrides ----------------
  function usesOverridden(id) {
    return Object.prototype.hasOwnProperty.call(state.useOverrides, id);
  }

  function cloneUseOverrides(src) {
    var out = {};
    Object.keys(src || {}).forEach(function (k) { out[k] = src[k]; });
    return out;
  }

  function effectiveUses(spell) {
    if (!spell) return null;
    if (usesOverridden(spell.id)) return state.useOverrides[spell.id];
    return (typeof spell.uses === "number") ? spell.uses : null;
  }

  function canInfiniteUses(spell) {
    return !!spell && typeof spell.uses === "number" && !spell.neverUnlimited;
  }

  function useBadgeInfo(spell) {
    if (!spell) return { show: false, text: "", title: "", overridden: false };
    var over = usesOverridden(spell.id);
    var eff = effectiveUses(spell);
    if (eff === null) {
      if (typeof spell.uses === "number") {
        return { show: true, text: "∞", title: "使用次数：∞（已修改，作用于所有同名法术）", overridden: true };
      }
      return { show: false, text: "", title: "", overridden: false };
    }
    return {
      show: true,
      text: "×" + eff,
      title: "使用次数：" + eff + (over ? "（已修改）" : "") + " / 上限 " + spell.uses,
      overridden: over
    };
  }

  function useCountText(spell) {
    var over = usesOverridden(spell.id);
    var eff = effectiveUses(spell);
    if (eff === null) return (typeof spell.uses === "number") ? "∞（已修改）" : "∞";
    return String(eff) + (over ? "（已修改）" : "");
  }

  function useHintsHtml(spell, source) {
    if (!spell || typeof spell.uses !== "number") {
      return "这个法术天生无限次使用，不需要设置次数。";
    }
    var eligible = canInfiniteUses(spell);
    var over = usesOverridden(spell.id);
    var eff = effectiveUses(spell);
    var inf = eff === null;
    var hints = [];
    hints.push(over
      ? ("当前：已修改为 " + (inf ? "∞" : eff) + "（作用于所有同名法术）")
      : ("当前：默认值 " + spell.uses));
    if (eligible) hints.push("∞ 表示模拟“无限法术”天赋生效：设为 ∞ 后，每次使用不再消耗次数。");
    else hints.push("该法术不受“无限法术”天赋影响，只能设置 0–" + spell.uses + "，不能设为 ∞。");
    if (eff === 0) hints.push("0 次：从牌库抽到时按无效抽取处理（跳过且不消耗抽取数）。");
    if (source && source.source === "always") hints.push("始终施放不消耗使用次数；此设置主要影响同名法术从牌库抽出时。");
    else hints.push("修改会立即重算本轮，并同步到填充槽、始终施放和法术库中的同名法术。");
    return hints.map(function (h) { return esc(h); }).join("<br>");
  }

  function useEditorHtml(spell, source) {
    var finite = typeof spell.uses === "number";
    var over = usesOverridden(spell.id);
    var eff = effectiveUses(spell);
    var inf = finite && eff === null;
    var eligible = canInfiniteUses(spell);
    var html = '<div class="use-editor">';
    html += '<div class="use-editor-head"><span>使用次数调整</span><span>' +
      (finite ? "上限 " + spell.uses : "天生无限") + ' · 作用于所有同名法术</span></div>';
    if (!finite) {
      html += '<div class="use-note">这个法术天生无限次使用，不需要设置次数。</div>';
    } else {
      var lastFinite = inf ? spell.uses : eff;
      html += '<div class="use-editor-row">' +
        '<span class="use-label">剩余次数</span>' +
        '<input type="text" class="use-input" id="spell-use-input" inputmode="numeric" maxlength="4" autocomplete="off" value="' +
        esc(inf ? "∞" : String(eff)) + '" data-last-finite="' + esc(String(lastFinite)) + '"' +
        (inf ? " disabled" : "") + ' aria-label="使用次数">' +
        '<span class="use-max">/ 上限 ' + spell.uses + '</span>' +
        (eligible
          ? '<label class="use-inf-toggle" title="只能对可被无限法术天赋影响的法术使用"><input type="checkbox" id="spell-use-infinite"' + (inf ? " checked" : "") + '><span>∞ 无限</span></label>'
          : '<span class="use-unlimited-note">不受无限法术影响</span>') +
        '<button type="button" class="btn tiny ghost" id="spell-use-reset"' + (over ? "" : " disabled") + '>恢复默认</button>' +
        '</div>';
      html += '<div class="use-note" id="spell-use-hint">' + useHintsHtml(spell, source) + '</div>';
    }
    html += '</div>';
    return html;
  }

  function applyUseOverride(spellId, value) {
    var spell = getSpell(spellId);
    if (!spell || typeof spell.uses !== "number") return false;
    if (value === null) {
      if (spell.neverUnlimited) return false;
      state.useOverrides[spellId] = null;
      return true;
    }
    var n = Math.round(Number(value));
    if (!isFinite(n)) return false;
    n = clamp(n, 0, spell.uses);
    if (n === spell.uses) delete state.useOverrides[spellId];
    else state.useOverrides[spellId] = n;
    return true;
  }

  function updateUseBadgeElement(badge, spell) {
    if (!badge || !spell) return;
    var info = useBadgeInfo(spell);
    badge.classList.toggle("hidden", !info.show);
    badge.classList.toggle("overridden", !!info.overridden);
    if (info.show) {
      badge.textContent = info.text;
      badge.title = info.title;
    } else {
      badge.textContent = "";
      badge.removeAttribute("title");
    }
  }

  function refreshLibraryUses(spellId) {
    (state.libraryCards || []).forEach(function (card) {
      if (spellId && card.dataset.id !== spellId) return;
      var spell = getSpell(card.dataset.id);
      if (!spell) return;
      updateUseBadgeElement(card.querySelector(".spell-card-uses"), spell);
    });
  }

  function updateUseModalUI(spell, opts) {
    opts = opts || {};
    if (!spell) return;
    var detail = document.getElementById("spell-detail-uses");
    if (detail) detail.textContent = useCountText(spell);
    if (typeof spell.uses !== "number") return;
    var input = document.getElementById("spell-use-input");
    if (!input) return;
    var eff = effectiveUses(spell);
    var inf = eff === null;
    var over = usesOverridden(spell.id);
    if (!opts.preserveInput) {
      input.disabled = inf;
      input.value = inf ? "∞" : String(eff);
      if (!inf) input.dataset.lastFinite = String(eff);
    } else {
      input.disabled = inf;
    }
    var cb = document.getElementById("spell-use-infinite");
    if (cb) cb.checked = inf;
    var reset = document.getElementById("spell-use-reset");
    if (reset) reset.disabled = !over;
    var hint = document.getElementById("spell-use-hint");
    if (hint) hint.innerHTML = useHintsHtml(spell, state.modalSource);
  }

  function syncUseDisplays(spellId, opts) {
    var spell = getSpell(spellId);
    if (!spell) return;
    renderDeckAndAlways();
    refreshLibraryUses(spellId);
    scheduleUpdate();
    if (el.modalBackdrop && !el.modalBackdrop.classList.contains("hidden") && state.modalSpellId === spellId) {
      updateUseModalUI(spell, opts || {});
    }
  }

  function handleUseNumericInput(input) {
    var spell = getSpell(state.modalSpellId);
    if (!spell || typeof spell.uses !== "number") return;
    var raw = String(input.value || "").trim();
    if (!/^\d+$/.test(raw)) return;
    var n = Number(raw);
    if (!isFinite(n)) return;
    if (n > spell.uses) {
      n = spell.uses;
      input.value = String(n);
    }
    input.dataset.lastFinite = String(n);
    if (applyUseOverride(spell.id, n)) syncUseDisplays(spell.id, { preserveInput: true });
  }

  function normalizeUseInput(input) {
    var spell = getSpell(state.modalSpellId);
    if (!spell || typeof spell.uses !== "number") return;
    var eff = effectiveUses(spell);
    if (eff === null) {
      input.value = "∞";
      input.disabled = true;
      return;
    }
    input.value = String(eff);
    input.disabled = false;
    input.dataset.lastFinite = String(eff);
  }

  function handleUseInfinityChange(checkbox) {
    var spell = getSpell(state.modalSpellId);
    if (!spell || typeof spell.uses !== "number") return;
    if (!canInfiniteUses(spell)) { checkbox.checked = false; return; }
    var input = document.getElementById("spell-use-input");
    if (checkbox.checked) {
      if (input) {
        var raw = String(input.value || "").trim();
        if (/^\d+$/.test(raw)) {
          input.dataset.lastFinite = String(clamp(Number(raw), 0, spell.uses));
        } else if (!input.dataset.lastFinite) {
          input.dataset.lastFinite = String(spell.uses);
        }
      }
      applyUseOverride(spell.id, null);
    } else {
      var v = input ? Number(input.dataset.lastFinite) : spell.uses;
      if (!isFinite(v)) v = spell.uses;
      v = clamp(Math.round(v), 0, spell.uses);
      if (input) input.dataset.lastFinite = String(v);
      applyUseOverride(spell.id, v);
    }
    syncUseDisplays(spell.id, {});
  }

  function bindUseEditor() {
    el.modalBody.addEventListener("input", function (e) {
      if (e.target && e.target.id === "spell-use-input") handleUseNumericInput(e.target);
    });
    el.modalBody.addEventListener("change", function (e) {
      if (!e.target) return;
      if (e.target.id === "spell-use-input") normalizeUseInput(e.target);
      else if (e.target.id === "spell-use-infinite") handleUseInfinityChange(e.target);
    });
    el.modalBody.addEventListener("click", function (e) {
      if (!e.target || e.target.id !== "spell-use-reset") return;
      var spell = getSpell(state.modalSpellId);
      if (!spell || typeof spell.uses !== "number") return;
      delete state.useOverrides[spell.id];
      syncUseDisplays(spell.id, {});
    });
    el.modalBody.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && e.target && e.target.id === "spell-use-input") {
        e.preventDefault();
        e.target.blur();
      }
    });
  }

  // ---------------- multi-selection & spell clipboard ----------------
  function clearMultiSelection() {
    var sel = state.multiSelection;
    if (!sel || (!sel.source && !sel.ids.length)) return;
    state.multiSelection = { source: null, ids: [] };
    updateMultiSelectionUI();
  }

  function pruneMultiSelection() {
    var sel = state.multiSelection;
    if (!sel || !sel.source) return;
    if (sel.source === "library") {
      var present = {};
      (state.libraryCards || []).forEach(function (card) { present[card.dataset.id] = true; });
      sel.ids = sel.ids.filter(function (id) { return !!present[id]; });
    } else if (sel.source === "deck") {
      var uids = {};
      state.deck.forEach(function (card) { uids[card.uid] = true; });
      sel.ids = sel.ids.filter(function (uid) { return !!uids[uid]; });
    } else {
      sel.source = null;
      sel.ids = [];
      return;
    }
    if (!sel.ids.length) sel.source = null;
  }

  function refreshSelectionPills() {
    var sel = state.multiSelection;
    if (el.libraryCountPill) {
      var libBase = el.libraryCountPill.dataset.baseText;
      if (libBase == null) libBase = el.libraryCountPill.textContent || "";
      el.libraryCountPill.textContent = libBase +
        (sel.source === "library" && sel.ids.length ? " · 已选 " + sel.ids.length : "");
    }
    if (el.deckCountPill) {
      var deckBase = el.deckCountPill.dataset.baseText;
      if (deckBase == null) deckBase = el.deckCountPill.textContent || "";
      el.deckCountPill.textContent = deckBase +
        (sel.source === "deck" && sel.ids.length ? " · 已选 " + sel.ids.length : "");
    }
  }

  function updateMultiSelectionUI() {
    pruneMultiSelection();
    var sel = state.multiSelection;
    var libSet = {};
    var deckSet = {};
    if (sel.source === "library") {
      sel.ids.forEach(function (id) { libSet[id] = true; });
    } else if (sel.source === "deck") {
      sel.ids.forEach(function (uid) { deckSet[uid] = true; });
    }
    (state.libraryCards || []).forEach(function (card) {
      card.classList.toggle("multi-selected", !!libSet[card.dataset.id]);
    });
    Array.prototype.forEach.call(document.querySelectorAll("#deck-slots .deck-slot"), function (slot) {
      var card = state.deck[Number(slot.dataset.index)];
      slot.classList.toggle("multi-selected", !!(card && deckSet[card.uid]));
    });
    refreshSelectionPills();
  }

  function selectSingleSpell(source, key) {
    state.multiSelection = { source: source, ids: [key] };
    updateMultiSelectionUI();
  }

  function toggleMultiSelection(source, key) {
    var sel = state.multiSelection;
    if (sel.source !== source) {
      state.multiSelection = { source: source, ids: [key] };
    } else {
      var i = sel.ids.indexOf(key);
      if (i >= 0) sel.ids.splice(i, 1);
      else sel.ids.push(key);
      if (!sel.ids.length) sel.source = null;
    }
    updateMultiSelectionUI();
  }

  function selectionSpellIds() {
    var sel = state.multiSelection;
    if (!sel || !sel.source || !sel.ids.length) return [];
    if (sel.source === "library") {
      var wanted = {};
      sel.ids.forEach(function (id) { wanted[id] = true; });
      return (state.libraryCards || []).filter(function (card) {
        return !!wanted[card.dataset.id];
      }).map(function (card) { return card.dataset.id; });
    }
    if (sel.source === "deck") {
      var wantedUids = {};
      sel.ids.forEach(function (uid) { wantedUids[uid] = true; });
      return state.deck.filter(function (card) {
        return !!wantedUids[card.uid];
      }).map(function (card) { return card.id; });
    }
    return [];
  }

  function copyMultiSelection() {
    var ids = selectionSpellIds();
    if (!ids.length) return false;
    state.spellClipboard = ids.slice();
    showToast("已复制 " + ids.length + " 个法术（Ctrl+V 粘贴到法杖）");
    return true;
  }

  function pasteSpellClipboard() {
    var ids = (state.spellClipboard || []).filter(function (id) { return !!getSpell(id); });
    if (!ids.length) return false;
    var newCards = ids.map(function (id) {
      return { uid: state.nextUid++, id: id };
    });
    Array.prototype.push.apply(state.deck, newCards);
    state.multiSelection = { source: "deck", ids: newCards.map(function (card) { return card.uid; }) };
    renderDeck();
    if (el.deckScroll) el.deckScroll.scrollLeft = el.deckScroll.scrollWidth;
    scheduleUpdate();
    showToast("已粘贴 " + newCards.length + " 个法术到法杖");
    return true;
  }

  function deleteSelectedSpells() {
    var sel = state.multiSelection;
    if (!sel || !sel.source || !sel.ids.length) return false;
    if (sel.source === "library") {
      showToast("法术库是资料库，不能删除（请选中填充槽中的法术）");
      return true;
    }
    if (sel.source !== "deck") return false;
    var wanted = {};
    sel.ids.forEach(function (uid) { wanted[uid] = true; });
    var before = state.deck.length;
    state.deck = state.deck.filter(function (card) { return !wanted[card.uid]; });
    var removed = before - state.deck.length;
    if (!removed) {
      clearMultiSelection();
      return false;
    }
    state.multiSelection = { source: null, ids: [] };
    renderDeck();
    scheduleUpdate();
    showToast("已删除 " + removed + " 个法术");
    return true;
  }

  function handleSpellDeleteShortcut(e) {
    if (e.key !== "Delete") return;
    if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
    if (isEditableTarget(e.target) || isEditableTarget(document.activeElement)) return;
    if (state.wandbook.open) return;
    if (el.modalBackdrop && !el.modalBackdrop.classList.contains("hidden")) return;
    if (!state.multiSelection.source) return;
    if (deleteSelectedSpells()) e.preventDefault();
  }

  function isEditableTarget(target) {
    if (!target) return false;
    var tag = String(target.tagName || "").toUpperCase();
    return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || !!target.isContentEditable;
  }

  function handleSpellClipboardShortcut(e) {
    if (!(e.ctrlKey || e.metaKey) || e.altKey || e.repeat) return;
    var key = (e.key || "").toLowerCase();
    if (key !== "c" && key !== "v") return;
    if (isEditableTarget(e.target) || isEditableTarget(document.activeElement)) return;
    if (state.wandbook.open) return;
    if (el.modalBackdrop && !el.modalBackdrop.classList.contains("hidden")) return;
    if (key === "c") {
      if (copyMultiSelection()) e.preventDefault();
    } else if (pasteSpellClipboard()) {
      e.preventDefault();
    }
  }

  function showToast(message) {
    if (!el.toast) return;
    el.toast.textContent = message;
    el.toast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.toast.classList.add("hidden"); }, 1900);
  }

  function scheduleUpdate() {
    if (state.updateTimer) return;
    state.updateTimer = setTimeout(function () {
      state.updateTimer = null;
      refreshSimulation();
    }, 28);
  }

  function updateNow() {
    if (state.updateTimer) { clearTimeout(state.updateTimer); state.updateTimer = null; }
    refreshSimulation();
  }

  // ---------------- base panel ----------------
  // ---------------- special wand presets ----------------
  function presetDisplayLabel(p) {
    if (!p) return "";
    return p.label + (p.variant ? " · " + p.variant : "");
  }

  function presetTooltip(p) {
    if (!p) return "选择特殊法杖预设：更新名称、初始数值与贴图，不改变填充槽和始终施放。";
    var parts = [];
    if (p.officialName) parts.push("官方中文：" + p.officialName);
    if (p.foreignName) parts.push(p.foreignName);
    if (p.levelLabel) parts.push(p.levelLabel);
    if (p.source) parts.push("来源：" + p.source);
    if (p.capacity != null) parts.push("Wiki 容量：" + p.capacity);
    if (typeof p.speed === "number" && p.speed !== 1) parts.push("速度加成 ×" + p.speed);
    if (p.note) parts.push(String(p.note).replace(/[。；;\s]+$/g, ""));
    parts.push("只应用名称、初始数值与贴图");
    parts.push("不改变填充槽、始终施放与使用次数");
    return presetDisplayLabel(p) + " · " + parts.join("；");
  }

  function buildPresetOptions() {
    if (!el.presetSelect) return;
    var groups = [
      { key: "unique", label: "独有属性" },
      { key: "random", label: "随机等级型（示例值）" }
    ];
    var html = '<option value="">特殊法杖预设…</option>';
    groups.forEach(function (g) {
      var list = WAND_PRESETS.filter(function (p) { return p.group === g.key; });
      if (!list.length) return;
      html += '<optgroup label="' + esc(g.label) + '">';
      list.forEach(function (p) {
        html += '<option value="' + esc(p.id) + '" title="' + esc(presetTooltip(p)) + '">' +
          esc(presetDisplayLabel(p)) + '</option>';
      });
      html += '</optgroup>';
    });
    el.presetSelect.innerHTML = html;
    el.presetSelect.disabled = !WAND_PRESETS.length;
    syncPresetSelect();
  }

  function syncPresetSelect() {
    if (!el.presetSelect) return;
    var p = WAND_PRESET_BY_ID[state.wandPresetId];
    el.presetSelect.value = p ? p.id : "";
    el.presetSelect.title = presetTooltip(p);
  }

  function clearWandPreset() {
    if (!state.wandPresetId) return;
    state.wandPresetId = null;
    syncPresetSelect();
  }

  function applyWandPreset(id) {
    var p = WAND_PRESET_BY_ID[id];
    if (!p) return false;
    var s = p.stats || {};
    state.wand.name = presetDisplayLabel(p).slice(0, 32) || "法杖";
    state.wand.shuffle = !!s.shuffle;
    state.wand.spellsPerCast = Math.max(1, Math.min(26, Math.round(Number(s.spellsPerCast) || 1)));
    state.wand.castDelay = Number(s.castDelay) || 0;
    state.wand.rechargeTime = Number(s.rechargeTime) || 0;
    state.wand.manaMax = Math.max(0, Math.round(Number(s.manaMax) || 0));
    state.wand.manaCharge = Math.max(0, Math.round(Number(s.manaCharge) || 0));
    state.wand.spread = Number(s.spread) || 0;
    var skinIdx = WAND_SKINS.indexOf(p.skin);
    if (skinIdx >= 0) state.skinIndex = skinIdx;
    state.wandPresetId = p.id;
    syncInputsFromState();
    updateNow();
    showToast("已应用预设：" + presetDisplayLabel(p) + "（名称 / 数值 / 贴图）");
    return true;
  }

  function syncInputsFromState() {
    el.wandName.value = state.wand.name;
    el.wandShuffle.checked = !!state.wand.shuffle;
    el.wandSpellsPerCast.value = state.wand.spellsPerCast;
    el.wandCastDelay.value = state.wand.castDelay;
    el.wandRecharge.value = state.wand.rechargeTime;
    el.wandManaMax.value = state.wand.manaMax;
    el.wandManaCharge.value = state.wand.manaCharge;
    el.wandSpread.value = state.wand.spread;
    el.wandImage.src = "assets/wands/" + WAND_SKINS[state.skinIndex];
    el.brandImage.src = "assets/wands/" + WAND_SKINS[state.skinIndex];
    updateDeckFooter();
    syncPresetSelect();
  }

  function bindBaseInputs() {
    el.wandName.addEventListener("input", function () {
      var name = el.wandName.value.trim().slice(0, 32) || "法杖";
      if (state.wand.name !== name) clearWandPreset();
      state.wand.name = name;
      scheduleUpdate();
    });
    el.wandShuffle.addEventListener("change", function () {
      if (!!state.wand.shuffle !== !!el.wandShuffle.checked) clearWandPreset();
      state.wand.shuffle = el.wandShuffle.checked;
      updateDeckFooter();
      scheduleUpdate();
    });
    if (el.presetSelect) {
      el.presetSelect.addEventListener("change", function () {
        var id = el.presetSelect.value;
        if (!id) {
          state.wandPresetId = null;
          syncPresetSelect();
          return;
        }
        applyWandPreset(id);
      });
    }
    bindNumber(el.wandSpellsPerCast, "spellsPerCast", { integer: true, min: 1, max: 26 });
    bindNumber(el.wandCastDelay, "castDelay", { min: -99, max: 99 });
    bindNumber(el.wandRecharge, "rechargeTime", { min: -99, max: 99 });
    bindNumber(el.wandManaMax, "manaMax", { integer: true, min: 0, max: 999999 });
    bindNumber(el.wandManaCharge, "manaCharge", { integer: true, min: 0, max: 999999 });
    bindNumber(el.wandSpread, "spread", { min: -180, max: 180 });
    el.btnSkin.addEventListener("click", function (event) {
      event.stopPropagation();
      cycleSkin();
    });
    el.wandSpriteWrap.addEventListener("click", cycleSkin);
  }

  function bindDpsPanel() {
    if (el.btnDpsDetail) el.btnDpsDetail.addEventListener("click", openDpsModal);
  }

  function syncEnvInputs() {
    var env = state.simEnv;
    if (el.envEnemyCount) el.envEnemyCount.value = env.enemyCount;
    if (el.envProjectileCount) el.envProjectileCount.value = env.projectileCount;
    if (el.envHpPct) el.envHpPct.value = env.hpPct;
    if (el.envIfHalf) el.envIfHalf.checked = !!env.ifHalfInitial;
    if (el.envOtherWands) el.envOtherWands.value = env.otherWandsText || "";
    if (el.envRandomUnlocked) el.envRandomUnlocked.checked = !!env.randomAllUnlocked;
    refreshEnvOtherValidation();
  }

  function refreshEnvOtherValidation() {
    if (!el.envOtherWands) return;
    var parsed = parseOtherWandSpells(state.simEnv.otherWandsText);
    var invalid = parsed.unknown.length > 0;
    el.envOtherWands.classList.toggle("invalid", invalid);
    el.envOtherWands.title = invalid
      ? "未识别：" + parsed.unknown.join("、")
      : "已识别 " + parsed.spells.length + " 个法术实例";
  }

  function bindEnvNumber(input, key, min, max) {
    if (!input) return;
    input.addEventListener("input", function () {
      var raw = input.value.trim();
      if (raw === "" || raw === "-") return;
      var v = Number(raw);
      if (!isFinite(v)) return;
      v = Math.round(v);
      if (min != null && v < min) v = min;
      if (max != null && v > max) v = max;
      if (state.simEnv[key] !== v) {
        state.simEnv[key] = v;
        scheduleUpdate();
      }
    });
    input.addEventListener("blur", function () {
      var v = Number(input.value);
      if (!isFinite(v)) v = state.simEnv[key];
      v = Math.round(v);
      if (min != null) v = Math.max(min, v);
      if (max != null) v = Math.min(max, v);
      state.simEnv[key] = v;
      input.value = v;
      scheduleUpdate();
    });
  }

  function bindEnvControls() {
    bindEnvNumber(el.envEnemyCount, "enemyCount", 0, 999999);
    bindEnvNumber(el.envProjectileCount, "projectileCount", 0, 999999);
    bindEnvNumber(el.envHpPct, "hpPct", 0, 200);
    if (el.envIfHalf) {
      el.envIfHalf.addEventListener("change", function () {
        state.simEnv.ifHalfInitial = el.envIfHalf.checked ? 1 : 0;
        scheduleUpdate();
      });
    }
    if (el.envRandomUnlocked) {
      el.envRandomUnlocked.addEventListener("change", function () {
        state.simEnv.randomAllUnlocked = el.envRandomUnlocked.checked;
        scheduleUpdate();
      });
    }
    if (el.envOtherWands) {
      el.envOtherWands.addEventListener("input", function () {
        state.simEnv.otherWandsText = el.envOtherWands.value;
        refreshEnvOtherValidation();
        scheduleUpdate();
      });
    }
    if (el.envReset) {
      el.envReset.addEventListener("click", function () {
        state.simEnv = {
          enemyCount: 0,
          projectileCount: 0,
          hpPct: 100,
          ifHalfInitial: 0,
          otherWandsText: "",
          randomAllUnlocked: true
        };
        syncEnvInputs();
        scheduleUpdate();
        showToast("已恢复模拟环境默认值");
      });
    }
  }

  function bindNumber(input, key, opts) {
    input.addEventListener("input", function () {
      var raw = input.value.trim();
      if (raw === "" || raw === "-" || raw === "." || raw === "-.") return;
      var v = Number(raw);
      if (!isFinite(v)) return;
      if (opts.integer) v = Math.round(v);
      if (opts.min != null && v < opts.min) v = opts.min;
      if (opts.max != null && v > opts.max) v = opts.max;
      if (state.wand[key] !== v) clearWandPreset();
      state.wand[key] = v;
      scheduleUpdate();
    });
    input.addEventListener("blur", function () {
      var v = Number(input.value);
      if (!isFinite(v)) v = state.wand[key];
      if (opts.integer) v = Math.round(v);
      if (opts.min != null) v = Math.max(opts.min, v);
      if (opts.max != null) v = Math.min(opts.max, v);
      if (state.wand[key] !== v) clearWandPreset();
      state.wand[key] = v;
      input.value = v;
      scheduleUpdate();
    });
  }

  function cycleSkin() {
    state.skinIndex = (state.skinIndex + 1) % WAND_SKINS.length;
    clearWandPreset();
    el.wandImage.src = "assets/wands/" + WAND_SKINS[state.skinIndex];
    el.brandImage.src = "assets/wands/" + WAND_SKINS[state.skinIndex];
    scheduleUpdate();
  }

  // ---------------- always cast / deck rendering ----------------
  function renderAlways() {
    var html = "";
    for (var i = 0; i < 4; i++) {
      var id = state.alwaysCast[i];
      var spell = id ? getSpell(id) : null;
      if (spell) {
        html += '<button type="button" class="always-slot filled ' + typeClass(spell.type) + '" data-index="' + i +
          '" draggable="true" title="' + esc(spell.name) + ' · 始终施放（右键查看详情）">' +
          '<img src="assets/icons/' + spell.id + '.png" alt="" draggable="false">' +
          '<span class="mini-remove" data-action="remove-always" title="移除">×</span>' +
          '</button>';
      } else {
        html += '<button type="button" class="always-slot" data-index="' + i + '" title="拖入法术成为始终施放">' +
          '<span class="plus">＋</span></button>';
      }
    }
    el.alwaysRow.innerHTML = html;
  }

  function renderDeck() {
    var html = "";
    state.deck.forEach(function (card, index) {
      var spell = getSpell(card.id);
      if (!spell) return;
      var useInfo = useBadgeInfo(spell);
      var uses = useInfo.show
        ? '<span class="slot-uses' + (useInfo.overridden ? " overridden" : "") + '" title="' + esc(useInfo.title) + '">' + useInfo.text + '</span>'
        : "";
      html += '<div class="deck-slot ' + typeClass(spell.type) + '" draggable="true" data-index="' + index +
        '" data-uid="' + card.uid + '" title="' + esc(spell.name) + ' · ' + esc(spell.type) + '（右键查看详情）">' +
        '<img src="assets/icons/' + spell.id + '.png" alt="" draggable="false">' +
        '<span class="slot-index">' + (index + 1) + '</span>' + uses +
        '<button type="button" class="slot-remove" data-action="remove-deck" title="移除">×</button>' +
        '</div>';
    });
    el.deckSlots.innerHTML = html;
    var empty = state.deck.length === 0;
    el.deckPanel.classList.toggle("is-empty", empty);
    var deckBase = "容量 ∞ · " + state.deck.length + " 个法术";
    el.deckCountPill.dataset.baseText = deckBase;
    el.deckCountPill.textContent = deckBase;
    updateDeckFooter();
    updateMultiSelectionUI();
  }

  function updateDeckFooter() {
    if (!el.deckFooterOrder) return;
    if (state.wand.shuffle) {
      el.deckFooterOrder.textContent = "乱序法杖：每轮开始时打乱牌库顺序";
      el.deckFooterShuffle.classList.remove("hidden");
    } else {
      el.deckFooterOrder.textContent = "非乱序：按槽位顺序从左到右施放";
      el.deckFooterShuffle.classList.add("hidden");
    }
  }

  function renderDeckAndAlways() {
    renderDeck();
    renderAlways();
  }

  function addCardToDeck(id, index) {
    var spell = getSpell(id);
    if (!spell) return;
    var card = { uid: state.nextUid++, id: id };
    if (typeof index !== "number" || index < 0 || index > state.deck.length) index = state.deck.length;
    state.deck.splice(index, 0, card);
    renderDeck();
    scheduleUpdate();
  }

  function removeDeckAt(index) {
    if (index == null || index < 0 || index >= state.deck.length) return;
    state.deck.splice(index, 1);
    renderDeck();
    scheduleUpdate();
  }

  function addAlwaysCast(id, slotIndex) {
    var spell = getSpell(id);
    if (!spell) return false;
    var idx = slotIndex;
    if (idx == null || idx < 0 || idx >= 4) {
      idx = state.alwaysCast.indexOf(null);
      if (idx < 0) idx = state.alwaysCast.indexOf(undefined);
      if (idx < 0) { showToast("始终施放槽已满（最多 4 个）"); return false; }
    }
    state.alwaysCast[idx] = id;
    renderAlways();
    scheduleUpdate();
    return true;
  }

  function removeAlwaysAt(index) {
    if (index == null || index < 0 || index >= 4) return;
    state.alwaysCast[index] = null;
    renderAlways();
    scheduleUpdate();
  }

  // ---------------- library ----------------
  function sortedSpells() {
    var order = {};
    TYPE_ORDER.forEach(function (t, i) { order[t] = i; });
    return SPELLS.slice().sort(function (a, b) {
      var ta = order[a.type] == null ? 99 : order[a.type];
      var tb = order[b.type] == null ? 99 : order[b.type];
      if (ta !== tb) return ta - tb;
      return (a.sortID || 0) - (b.sortID || 0);
    });
  }

  function buildLibrary() {
    var counts = {};
    SPELLS.forEach(function (s) { counts[s.type] = (counts[s.type] || 0) + 1; });

    el.typeTabs.innerHTML = "";
    var tabs = [{ type: "全部", count: SPELLS.length }];
    TYPE_ORDER.forEach(function (t) {
      if (counts[t]) tabs.push({ type: t, count: counts[t] });
    });

    var tabEls = {};
    tabs.forEach(function (tab) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "type-tab" + (tab.type === state.activeType ? " active" : "");
      b.dataset.type = tab.type;
      b.innerHTML = esc(tab.type) + '<span class="tab-count">' + tab.count + "</span>";
      b.addEventListener("click", function () {
        state.activeType = tab.type;
        Object.keys(tabEls).forEach(function (k) {
          tabEls[k].classList.toggle("active", k === state.activeType);
        });
        applyLibraryFilter();
        el.spellGrid.scrollTop = 0;
      });
      tabEls[tab.type] = b;
      el.typeTabs.appendChild(b);
    });
    state.tabs = tabEls;

    var emptyEl = el.spellGrid.querySelector(".spell-grid-empty");
    if (emptyEl) emptyEl.remove();
    el.spellGrid.innerHTML = "";
    var frag = document.createDocumentFragment();
    var cards = [];
    sortedSpells().forEach(function (spell) {
      var card = document.createElement("div");
      card.className = "spell-card " + typeClass(spell.type);
      card.draggable = true;
      card.tabIndex = 0;
      card.dataset.id = spell.id;
      card.dataset.type = spell.type;
      card.dataset.search = (
        spell.name + " " + spell.nameEn + " " + spell.nameOcn + " " + spell.id + " " +
        spell.pageName + " " + spell.type
      ).toLowerCase();
      card.title = spell.name + " · " + spell.type;
      card.innerHTML =
        '<span class="spell-card-icon"><img src="assets/icons/' + spell.id + '.png" alt="" loading="lazy" draggable="false"></span>' +
        '<span class="spell-card-type-dot"></span><span class="spell-card-uses"></span>' +
        '<span class="spell-card-name">' + esc(spell.name) + "</span>";
      frag.appendChild(card);
      cards.push(card);
    });
    el.spellGrid.appendChild(frag);
    if (!emptyEl) {
      emptyEl = document.createElement("div");
      emptyEl.className = "spell-grid-empty hidden";
      emptyEl.id = "spell-grid-empty";
      emptyEl.textContent = "没有匹配的法术";
    }
    el.spellGrid.appendChild(emptyEl);
    state.libraryCards = cards;
    state.libraryEmpty = emptyEl;
    refreshLibraryUses();
    // If a user searches while the image is missing, hide it gracefully.
    el.spellGrid.querySelectorAll(".spell-card img").forEach(function (img) {
      img.addEventListener("error", function () { img.style.visibility = "hidden"; });
    });
    applyLibraryFilter();
  }

  function applyLibraryFilter() {
    if (state.multiSelection.source === "library") clearMultiSelection();
    var q = state.search.trim().toLowerCase();
    var shown = 0;
    state.libraryCards.forEach(function (card) {
      var okType = state.activeType === "全部" || card.dataset.type === state.activeType;
      var okSearch = !q || card.dataset.search.indexOf(q) >= 0;
      var ok = okType && okSearch;
      card.classList.toggle("hidden", !ok);
      if (ok) shown++;
    });
    if (state.libraryEmpty) state.libraryEmpty.classList.toggle("hidden", shown > 0);
    var baseText = (q || state.activeType !== "全部")
      ? ("显示 " + shown + " / " + allSpellCount())
      : (allSpellCount() + " 个法术");
    el.libraryCountPill.dataset.baseText = baseText;
    updateMultiSelectionUI();
  }

  // ---------------- drag & drop ----------------
  function setDragState(e, source, spellId, index, node) {
    state.drag = { source: source, spellId: spellId, index: index };
    try {
      e.dataTransfer.effectAllowed = source === "library" ? "copy" : "move";
      e.dataTransfer.setData("text/plain", spellId);
    } catch (err) { /* noop */ }
    if (node) {
      node.classList.add("dragging");
    }
  }

  function clearDragState() {
    state.drag = null;
    document.querySelectorAll(".dragging").forEach(function (n) { n.classList.remove("dragging"); });
    clearDropHints();
  }

  function clearDropHints() {
    document.querySelectorAll(".drop-left,.drop-right,.drag-over").forEach(function (n) {
      n.classList.remove("drop-left", "drop-right", "drag-over");
    });
  }

  function deckDropIndex(e) {
    var target = e.target;
    var slot = target && target.closest ? target.closest(".deck-slot") : null;
    if (!slot) {
      var tail = target && target.closest ? target.closest(".deck-drop-tail") : null;
      if (!tail) return state.deck.length;
      return state.deck.length;
    }
    var idx = Number(slot.dataset.index);
    if (!isFinite(idx)) return state.deck.length;
    var rect = slot.getBoundingClientRect();
    return e.clientX < rect.left + rect.width / 2 ? idx : idx + 1;
  }

  function updateDeckDropHints(e) {
    clearDropHints();
    if (!state.drag) return;
    var target = e.target;
    var slot = target && target.closest ? target.closest(".deck-slot") : null;
    if (slot) {
      var idx = Number(slot.dataset.index);
      var rect = slot.getBoundingClientRect();
      slot.classList.add(e.clientX < rect.left + rect.width / 2 ? "drop-left" : "drop-right");
      return;
    }
    if (el.deckDropTail) el.deckDropTail.classList.add("drag-over");
  }

  function handleDeckDrop(e) {
    if (!state.drag) return;
    var drag = state.drag;
    var idx = deckDropIndex(e);
    clearDropHints();
    if (drag.source === "library") {
      addCardToDeck(drag.spellId, idx);
      showToast("已加入法杖");
    } else if (drag.source === "deck") {
      var from = drag.index;
      var to = idx;
      if (from === to || from === to - 1) {
        // No-op: dropping next to itself.
      } else {
        if (to > from) to--;
        var card = state.deck.splice(from, 1)[0];
        state.deck.splice(clamp(to, 0, state.deck.length), 0, card);
        renderDeck();
        scheduleUpdate();
      }
    } else if (drag.source === "always") {
      var c = { uid: state.nextUid++, id: drag.spellId };
      state.alwaysCast[drag.index] = null;
      renderAlways();
      state.deck.splice(clamp(idx, 0, state.deck.length), 0, c);
      renderDeck();
      scheduleUpdate();
      showToast("已移出始终施放并加入法杖");
    }
    clearDragState();
  }

  function alwaysSlotFromEvent(e) {
    var target = e.target;
    var slot = target && target.closest ? target.closest(".always-slot") : null;
    if (slot) return Number(slot.dataset.index);
    return -1;
  }

  function handleAlwaysDrop(e, forcedSlot) {
    if (!state.drag) return;
    var drag = state.drag;
    var slot = forcedSlot != null ? forcedSlot : alwaysSlotFromEvent(e);
    if (slot < 0) {
      slot = state.alwaysCast.indexOf(null);
      if (slot < 0) { showToast("始终施放槽已满（最多 4 个）"); return; }
    }
    if (drag.source === "library") {
      state.alwaysCast[slot] = drag.spellId;
      showToast("设为始终施放");
    } else if (drag.source === "always") {
      if (drag.index === slot) { clearDragState(); return; }
      var tmp = state.alwaysCast[slot];
      state.alwaysCast[slot] = state.alwaysCast[drag.index];
      state.alwaysCast[drag.index] = tmp;
      showToast("已交换始终施放槽");
    } else if (drag.source === "deck") {
      var card = state.deck.splice(drag.index, 1)[0];
      if (!card) { clearDragState(); return; }
      state.alwaysCast[slot] = card.id;
      renderDeck();
      showToast("设为始终施放");
    }
    renderAlways();
    scheduleUpdate();
    clearDragState();
  }

  // ---------------- simulation / result panel ----------------
  function refreshSimulation() {
    var result;
    var env = state.simEnv || {};
    var otherPool = parseOtherWandSpells(env.otherWandsText);
    try {
      result = Sim.simulateRound({
        wand: {
          name: state.wand.name,
          shuffle: state.wand.shuffle,
          spellsPerCast: state.wand.spellsPerCast,
          castDelay: state.wand.castDelay,
          rechargeTime: state.wand.rechargeTime,
          manaMax: state.wand.manaMax,
          manaCharge: state.wand.manaCharge,
          spread: state.wand.spread
        },
        deck: deckIds(),
        alwaysCast: alwaysIds(),
        useOverrides: state.useOverrides,
        seed: state.seed,
        conditions: {
          enemyCount: env.enemyCount,
          projectileCount: env.projectileCount,
          hpPct: env.hpPct,
          ifHalfInitial: env.ifHalfInitial
        },
        otherWands: otherPool.spells.length ? [{ spells: otherPool.spells }] : [],
        unlockedFlags: env.randomAllUnlocked ? null : {}
      });
    } catch (err) {
      console.error(err);
      state.dps = null;
      if (typeof updateDpsPanel === "function") updateDpsPanel();
      showToast("模拟出错：" + (err && err.message ? err.message : err));
      return;
    }
    state.simulation = result;
    try {
      state.dps = window.NoitaDps ? window.NoitaDps.calculate(result, { getSpell: Sim.getSpell, simulator: Sim }) : null;
    } catch (dpsErr) {
      console.error(dpsErr);
      state.dps = null;
    }
    updateResultPanel(result);
    updateDpsPanel();
    renderFlow(result);
  }

  function setVal(el, text) {
    if (!el) return;
    el.textContent = text;
  }
  function setRowTitle(el, text) {
    if (!el || !el.closest) return;
    var row = el.closest(".compare-row");
    if (row && text) row.title = text;
  }

  function markChange(node, baseFrames, effFrames, lowerBetter) {
    if (!node) return;
    node.classList.remove("down", "up", "same");
    if (effFrames == null || baseFrames == null) return;
    if (effFrames === baseFrames) node.classList.add("same");
    else if (effFrames < baseFrames) node.classList.add(lowerBetter === false ? "up" : "down");
    else node.classList.add(lowerBetter === false ? "down" : "up");
  }

  function updateResultPanel(result) {
    var w = state.wand;
    var eff = result.effective;
    var sum = result.summary;
    var hasCasts = result.casts.length > 0;
    var baseCastFrames = framesFromSeconds(w.castDelay);
    var baseRechargeFrames = framesFromSeconds(w.rechargeTime);

    setVal(el.resCastBase, fmtSecFromSeconds(w.castDelay));
    setVal(el.resRechargeBase, fmtSecFromSeconds(w.rechargeTime));
    setVal(el.resSpreadBase, fmtDeg(w.spread));
    setVal(el.resManaBase, fmtNum(w.manaMax, 0));
    setVal(el.resManaChargeBase, fmtNum(w.manaCharge, 0) + "/s");
    setVal(el.resSpellsBase, String(w.spellsPerCast));
    setVal(el.resShuffleBase, w.shuffle ? "是" : "否");
    setVal(el.resCapacitySub, "已用 " + state.deck.length + " 格");

    if (el.resCastEff) {
      if (hasCasts) setVal(el.resCastEff, fmtSecFromFrames(eff.castDelayFrames));
      else setVal(el.resCastEff, "—");
      markChange(el.resCastEff, baseCastFrames, eff.castDelayFrames, true);
    }
    if (el.resCastSub) {
      if (!hasCasts) el.resCastSub.textContent = "首块 · 未施法";
      else if (eff.castDelays.length > 1) {
        el.resCastSub.textContent = "首块 · 各次 " + eff.castDelays.map(function (f) { return fmtSecFromFrames(f); }).join(" / ");
      } else {
        el.resCastSub.textContent = "首块 · 仅 1 次施法";
      }
    }

    if (el.resRechargeEff) {
      if (hasCasts) {
        setVal(el.resRechargeEff, eff.rechargeSkipped ? "0.00s" : fmtSecFromFrames(eff.rechargeFrames));
      } else {
        setVal(el.resRechargeEff, "—");
      }
      markChange(el.resRechargeEff, baseRechargeFrames, hasCasts ? eff.rechargeFrames : null, true);
    }
    if (el.resRechargeSub) {
      if (!hasCasts) el.resRechargeSub.textContent = "本轮合计 · 未施法";
      else if (sum.refreshUsed) el.resRechargeSub.textContent = "本轮合计 · 含 " + sum.refreshCount + " 次刷新重装，最终仍按牌库耗尽/回绕充能";
      else el.resRechargeSub.textContent = "本轮合计 · 实际最短 1 帧";
    }

    if (el.resSpreadEff) {
      if (hasCasts) setVal(el.resSpreadEff, fmtDeg(eff.spreadFirst));
      else setVal(el.resSpreadEff, "—");
      markChange(el.resSpreadEff, w.spread, hasCasts ? eff.spreadFirst : null, true);
    }
    if (el.resSpreadSub) {
      if (!hasCasts) el.resSpreadSub.textContent = "首块 · 未施法";
      else if (eff.spreads.length > 1) {
        el.resSpreadSub.textContent = "首块 · 各次 " + eff.spreads.map(function (v) { return fmtDeg(v); }).join(" / ");
      } else {
        el.resSpreadSub.textContent = "首块（不含弹体自身散射）";
      }
    }
    // 这些说明已经折叠为行标题提示，面板里保留更紧凑的一行数值。
    setRowTitle(el.resCastEff, el.resCastSub && el.resCastSub.textContent);
    setRowTitle(el.resRechargeEff, el.resRechargeSub && el.resRechargeSub.textContent);
    setRowTitle(el.resSpreadEff, el.resSpreadSub && el.resSpreadSub.textContent);

    setVal(el.sumCasts, String(sum.castCount));
    el.sumTime.innerHTML = fmtNum(sum.totalTimeSeconds, 2) + '<span class="summary-unit">s</span>';
    setVal(el.sumManaCost, fmtNum(sum.totalManaCost, 1));
    setVal(el.sumMinMana, fmtNum(sum.minMana, 1));
    setVal(el.sumSkipped, String(sum.skipped));
    setVal(el.sumNodes, String(sum.nodeCount));

    if (el.resultAlert) {
      var alertText = "";
      var alertClass = "";
      if (sum.truncated) {
        alertText = "模拟已截断：" + sum.truncated + "。统计与树只反映截断前的结果。";
      } else if (!sum.roundComplete) {
        alertText = "这一轮未能完整结束（可能无法抽取法术）。统计为当前模拟进度。";
      } else if (sum.refreshUsed) {
        alertText = "检测到魔杖刷新：刷新会按槽位/洗牌规则重装牌库，连续施法会从新牌库继续；直到后续某次牌库耗尽或回绕，本轮才进入充能。";
        alertClass = "info";
      } else if (sum.wrapped) {
        alertText = "本轮发生回绕：回绕后本次施法结束，法杖进入充能。";
        alertClass = "info";
      }
      if (alertText) {
        el.resultAlert.textContent = alertText;
        el.resultAlert.classList.remove("hidden", "info");
        if (alertClass) el.resultAlert.classList.add(alertClass);
      } else {
        el.resultAlert.classList.add("hidden");
      }
    }

    if (el.flowCastPill) el.flowCastPill.textContent = sum.castCount + " 次施法";
    if (el.flowNodePill) el.flowNodePill.textContent = sum.nodeCount + " 节点";
    if (el.flowTimePill) el.flowTimePill.textContent = fmtSecFromSeconds(sum.totalTimeSeconds, 2);
  }

  function updateDpsPanel() {
    if (!el.dpsValue) return;
    var d = state.dps;
    var has = !!(d && d.hasCasts && d.expectedDps != null && isFinite(d.expectedDps));
    if (el.dpsPanel) el.dpsPanel.classList.toggle("is-empty", !has);
    setVal(el.dpsValue, has ? fmtDpsNumber(d.expectedDps) : "—");
    setVal(el.dpsBase, has ? fmtDpsNumber(d.baseDps) : "—");
    setVal(el.dpsRoundDamage, has ? fmtDpsNumber(d.totalExpectedDamage) : "—");
    setVal(el.dpsRoundTime, has ? fmtSecFromSeconds(d.timeSeconds, 2) : "—");
    setVal(el.dpsCritFactor, has && d.totalBaseDamage > 0 ? "×" + fmtNum(d.critFactor, 2) : "—");
    if (el.dpsValue) {
      el.dpsValue.title = has ? "期望 DPS（精确值 " + fmtNum(d.expectedDps, 3) + "）" : "";
    }
    if (el.dpsBadge) {
      var badge = "";
      if (d && d.truncated) badge = "截断";
      else if (d && d.incomplete) badge = "未完整";
      if (badge) {
        el.dpsBadge.textContent = badge;
        el.dpsBadge.title = d && d.truncated ? d.truncated : "本轮未完整结束";
        el.dpsBadge.classList.remove("hidden");
      } else {
        el.dpsBadge.classList.add("hidden");
      }
    }
    if (el.btnDpsDetail) el.btnDpsDetail.disabled = !(d && d.hasCasts);
  }

  // ---------------- flow layout / rendering ----------------
  function nodeMetrics(node) {
    var names = state.showNames;
    if (node.kind === "root") return { w: 96, h: names ? 104 : 92, cw: 86, ch: 86 };
    if (node.kind === "cast") return { w: 56, h: names ? 58 : 46, cw: 42, ch: 42 };
    if (node.kind === "skip") return { w: 80, h: names ? 88 : 64, cw: 60, ch: 60 };
    return { w: 80, h: names ? 90 : 64, cw: 60, ch: 60 };
  }

  function collectNodes(node, out) {
    out.push(node);
    (node.children || []).forEach(function (c) { collectNodes(c, out); });
  }

  function layoutFlow(root) {
    var SLOT_W = 96;
    var GAP_X = 48;
    var GAP_Y = state.showNames ? 12 : 9;

    var order = [];
    collectNodes(root, order);
    var map = {};
    order.forEach(function (n) {
      var m = nodeMetrics(n);
      n._w = m.w; n._h = m.h; n._cw = m.cw; n._ch = m.ch;
      n.children = n.children || [];
      map[n.nid] = n;
    });

    function measure(node) {
      if (!node.children.length) { node._subH = node._h; return; }
      var total = 0;
      node.children.forEach(function (c, i) {
        measure(c);
        total += c._subH + (i > 0 ? GAP_Y : 0);
      });
      node._childTotal = total;
      node._subH = Math.max(node._h, total);
    }
    function placeY(node, top) {
      node._y = top + (node._subH - node._h) / 2;
      if (node.children.length) {
        var childTop = top + (node._subH - node._childTotal) / 2;
        node.children.forEach(function (c) {
          placeY(c, childTop);
          childTop += c._subH + GAP_Y;
        });
      }
    }
    measure(root);
    placeY(root, 10);
    order.forEach(function (n) {
      n._x = n.depth * (SLOT_W + GAP_X) + (SLOT_W - n._w) / 2 + 22;
    });

    var maxX = 0, maxY = 0;
    order.forEach(function (n) {
      maxX = Math.max(maxX, n._x + n._w);
      maxY = Math.max(maxY, n._y + n._h);
    });
    var bounds = { w: maxX + 24, h: maxY + 18, minX: 0, minY: 0 };
    return { nodes: order, map: map, bounds: bounds, order: order };
  }

  function cardPorts(node) {
    return {
      outX: node._x + node._w / 2 + node._cw / 2,
      inX: node._x + node._w / 2 - node._cw / 2,
      y: node._y + node._ch / 2
    };
  }

  function edgeColor(type) {
    switch (type) {
      case "cast": return "#f0c75e";
      case "always": return "#f0c75e";
      case "draw": return "#78b7ff";
      case "multicast": return "#7ee08f";
      case "trigger": return "#ff6f87";
      case "store": return "#ffb35c";
      case "copy": return "#c29cff";
      case "divide": return "#b78bff";
      case "skip": return "#ff6f87";
      default: return "#78b7ff";
    }
  }

  function nodeBadgeHtml(node) {
    var badgesLeft = [];
    var badgesRight = [];
    var cls = node.cls || (node.spell && node.spell._cls);
    if (node.kind === "skip") {
      badgesLeft.push('<span class="node-badge badge-skip">跳过</span>');
    } else if (node.kind === "spell" && cls) {
      if (node.isAlways) badgesLeft.push('<span class="node-badge badge-always">始终</span>');
      if (node.isCarrier) badgesLeft.push('<span class="node-badge badge-trigger">载体</span>');
      if (cls.triggerKind && !node.isCarrier) badgesLeft.push('<span class="node-badge badge-trigger">' + esc(TRIGGER_LABEL[cls.triggerKind] || "触发") + '</span>');
      if (cls.addTrigger) badgesLeft.push('<span class="node-badge badge-trigger">追加</span>');
      if (cls.divide) badgesLeft.push('<span class="node-badge badge-copy">÷' + cls.divide + '</span>');
      if (cls.isReset) badgesLeft.push('<span class="node-badge badge-simple">刷新</span>');
      if (cls.isBurstX) badgesLeft.push('<span class="node-badge badge-multi">穷尽</span>');
      else if (node.spell.type === "多重释放" && cls.effectiveDraw > 1 && !node.isCopy) {
        badgesLeft.push('<span class="node-badge badge-multi">×' + cls.effectiveDraw + '</span>');
      } else if (node.spell.type === "多重释放" && node.isCopy && cls.effectiveDraw > 1) {
        badgesLeft.push('<span class="node-badge badge-multi">×' + cls.effectiveDraw + '</span>');
      }
      if (cls.isCondition) badgesLeft.push('<span class="node-badge badge-cond">条件</span>');
      if (node.isCopy && !node.isCarrier) badgesRight.push('<span class="node-badge badge-copy">复制</span>');
      if (node.isRandom || node.isRandomExternal) badgesRight.push('<span class="node-badge badge-random">随机</span>');
      if (node.isSimplified) badgesRight.push('<span class="node-badge badge-simple">≈</span>');
    }
    var html = "";
    if (badgesLeft.length) html += '<span class="node-badges left">' + badgesLeft.join("") + "</span>";
    if (badgesRight.length) html += '<span class="node-badges right">' + badgesRight.join("") + "</span>";
    return html;
  }

  function nodeUsesHtml(node) {
    if (node.kind !== "spell") return "";
    if (typeof node.spell.uses !== "number") return "";
    if (node.isCopy) return "";
    if (node.usesAfter === null && usesOverridden(node.spell.id) && state.useOverrides[node.spell.id] === null) {
      return '<span class="node-uses overridden">∞</span>';
    }
    var n = (node.usesAfter == null) ? node.spell.uses : node.usesAfter;
    if (typeof n !== "number") return "";
    return '<span class="node-uses' + (usesOverridden(node.spell.id) ? " overridden" : "") + '">×' + n + "</span>";
  }

  function renderFlow(result) {
    var world = el.flowWorld;
    var svg = el.flowEdges;
    var nodesHost = el.flowNodes;
    var casts = result.casts || [];
    el.flowPanel.classList.toggle("hide-node-names", !state.showNames);

    if (!casts.length) {
      el.flowEmpty.classList.remove("hidden");
      el.flowWarning.classList.add("hidden");
      el.flowRoundTag.textContent = "";
      nodesHost.innerHTML = "";
      svg.innerHTML = "";
      svg.setAttribute("width", 0);
      svg.setAttribute("height", 0);
      state.flowBounds = null;
      state.nodeByNid = {};
      state.view = { scale: 1, x: 0, y: 0 };
      applyView();
      return;
    }
    el.flowEmpty.classList.add("hidden");

    var layout = layoutFlow(result.root);
    state.flowBounds = layout.bounds;
    state.nodeByNid = layout.map;
    state.flowLayout = layout;

    var W = Math.max(1, layout.bounds.w);
    var H = Math.max(1, layout.bounds.h);
    world.style.width = W + "px";
    world.style.height = H + "px";
    svg.setAttribute("width", W);
    svg.setAttribute("height", H);
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);

    // edges
    svg.innerHTML = "";
    var edgeFrag = document.createDocumentFragment();
    layout.nodes.forEach(function (node) {
      if (!node.parent) return;
      var p = node.parent;
      var parentPorts = cardPorts(p);
      var childPorts = cardPorts(node);
      var type = node.edgeType || "draw";
      var color = edgeColor(type);
      var trunkX = parentPorts.outX + 24;
      var d = "M " + parentPorts.outX.toFixed(1) + " " + parentPorts.y.toFixed(1) +
        " H " + trunkX.toFixed(1) + " V " + childPorts.y.toFixed(1) +
        " H " + childPorts.inX.toFixed(1);
      var path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", d);
      path.setAttribute("fill", "none");
      path.setAttribute("stroke", color);
      path.setAttribute("stroke-width", type === "cast" ? "2.3" : "1.85");
      path.setAttribute("stroke-linecap", "round");
      path.setAttribute("stroke-linejoin", "round");
      path.setAttribute("opacity", type === "skip" ? "0.65" : "0.88");
      if (type === "copy" || type === "divide") path.setAttribute("stroke-dasharray", "5 4");
      if (type === "skip") path.setAttribute("stroke-dasharray", "3 3");
      if (node.edgeType === "always") path.setAttribute("stroke-dasharray", "2 4");
      edgeFrag.appendChild(path);
      if (node.edgeLabel) {
        var label = document.createElementNS("http://www.w3.org/2000/svg", "text");
        label.setAttribute("x", (childPorts.inX - 6).toFixed(1));
        label.setAttribute("y", (childPorts.y - 6).toFixed(1));
        label.setAttribute("text-anchor", "end");
        label.setAttribute("fill", color);
        label.setAttribute("font-size", "13.5");
        label.setAttribute("font-family", "'Cascadia Mono', Consolas, 'Microsoft YaHei UI', sans-serif");
        label.setAttribute("font-weight", "700");
        label.setAttribute("paint-order", "stroke");
        label.setAttribute("stroke", "#050b0d");
        label.setAttribute("stroke-width", "4");
        label.setAttribute("stroke-linejoin", "round");
        label.setAttribute("opacity", "0.95");
        label.textContent = node.edgeLabel;
        edgeFrag.appendChild(label);
      }
    });
    svg.appendChild(edgeFrag);

    // nodes
    var html = "";
    layout.nodes.forEach(function (node) {
      if (node.kind === "root") {
        html += '<button type="button" class="tree-node root-node" data-nid="' + node.nid +
          '" style="left:' + node._x.toFixed(1) + 'px;top:' + node._y.toFixed(1) + 'px;width:' + node._w + 'px;height:' + node._h + 'px">' +
          '<span class="node-card"><img src="assets/wands/' + WAND_SKINS[state.skinIndex] + '" alt="" draggable="false"></span>' +
          '<span class="node-name">' + esc(state.wand.name || "法杖") + '</span></button>';
        return;
      }
      if (node.kind === "cast") {
        html += '<button type="button" class="tree-node cast-node" data-nid="' + node.nid +
          '" style="left:' + node._x.toFixed(1) + 'px;top:' + node._y.toFixed(1) + 'px;width:' + node._w + 'px;height:' + node._h + 'px">' +
          '<span class="node-card">' + node.index + '</span>' +
          '<span class="cast-label">施法</span></button>';
        return;
      }
      var spell = node.spell;
      var cls = typeClass(spell ? spell.type : "其他");
      var classes = "tree-node spell-node " + cls;
      if (node.isCopy) classes += " is-copy";
      if (node.isAlways) classes += " is-always";
      if (node.isRandom || node.isRandomExternal) classes += " is-random";
      if (node.isSimplified) classes += " is-simplified";
      if (node.kind === "skip") classes += " is-skip";
      var img = spell ? '<img src="assets/icons/' + spell.id + '.png" alt="" draggable="false">' : "";
      var name = node.name || (spell ? spell.name : "未知");
      html += '<button type="button" class="' + classes + '" data-nid="' + node.nid +
        '" style="left:' + node._x.toFixed(1) + 'px;top:' + node._y.toFixed(1) + 'px;width:' + node._w + 'px;height:' + node._h + 'px" title="' + esc(name) + '">' +
        '<span class="node-card">' + img + nodeBadgeHtml(node) + nodeUsesHtml(node) + '</span>' +
        '<span class="node-name">' + esc(name) + '</span></button>';
    });
    nodesHost.innerHTML = html;

    var warning = "";
    if (result.summary.truncated) warning = "模拟已截断：" + result.summary.truncated;
    else if (!result.summary.roundComplete) warning = "本轮未完整结束，树只显示已生成的预载部分";
    if (warning) {
      el.flowWarning.textContent = warning;
      el.flowWarning.classList.remove("hidden");
    } else {
      el.flowWarning.classList.add("hidden");
    }

    var tag = "种子 " + result.seed + " · " + (state.wand.shuffle ? "乱序" : "非乱序") + " · 满蓝起手";
    if (result.summary.refreshUsed) tag += " · 刷新环 ×" + result.summary.refreshCount;
    else if (result.summary.wrapped) tag += " · 回绕";
    if (result.summary.truncated) tag += " · 已截断";
    el.flowRoundTag.textContent = tag;

    if (state.autoFit) {
      // Defer fit until after layout/styles are applied.
      requestAnimationFrame(fitView);
    } else {
      applyView();
    }
  }

  function applyView() {
    var v = state.view;
    el.flowWorld.style.transform = "translate(" + v.x + "px," + v.y + "px) scale(" + v.scale + ")";
    el.zoomReadout.textContent = Math.round(v.scale * 100) + "%";
  }

  function fitView() {
    var bounds = state.flowBounds;
    if (!bounds) {
      state.view = { scale: 1, x: 0, y: 0 };
      applyView();
      return;
    }
    var rect = el.flowViewport.getBoundingClientRect();
    if (rect.width < 20 || rect.height < 20) return;
    var paddingX = 46, paddingY = 42;
    var scale = Math.min((rect.width - paddingX) / bounds.w, (rect.height - paddingY) / bounds.h, 1.15);
    if (!isFinite(scale) || scale <= 0) scale = 1;
    scale = clamp(scale, 0.06, 1.15);
    var x = (rect.width - bounds.w * scale) / 2;
    var y = (rect.height - bounds.h * scale) / 2;
    state.view = { scale: scale, x: x, y: y };
    applyView();
  }

  function zoomAt(factor, clientX, clientY) {
    var rect = el.flowViewport.getBoundingClientRect();
    var mx = (clientX == null) ? rect.width / 2 : clientX - rect.left;
    var my = (clientY == null) ? rect.height / 2 : clientY - rect.top;
    var old = state.view.scale;
    var next = clamp(old * factor, 0.08, 2.6);
    if (next === old) return;
    state.view.x = mx - (mx - state.view.x) * (next / old);
    state.view.y = my - (my - state.view.y) * (next / old);
    state.view.scale = next;
    state.autoFit = false;
    if (el.toggleAutoFit) el.toggleAutoFit.checked = false;
    applyView();
  }

  function bindFlowInteractions() {
    var viewport = el.flowViewport;
    var draggingPan = false;
    var panStart = null;

    viewport.addEventListener("wheel", function (e) {
      if (!state.flowBounds) return;
      e.preventDefault();
      var factor = Math.pow(1.0015, -e.deltaY);
      zoomAt(factor, e.clientX, e.clientY);
    }, { passive: false });

    viewport.addEventListener("pointerdown", function (e) {
      if (e.button !== 0) return;
      if (e.target && e.target.closest && e.target.closest(".tree-node")) return;
      if (!state.flowBounds) return;
      draggingPan = true;
      panStart = { x: e.clientX, y: e.clientY, vx: state.view.x, vy: state.view.y };
      viewport.classList.add("panning");
      try { viewport.setPointerCapture(e.pointerId); } catch (err) { /* noop */ }
      hideTooltip();
    });
    viewport.addEventListener("pointermove", function (e) {
      if (!draggingPan) return;
      var dx = e.clientX - panStart.x;
      var dy = e.clientY - panStart.y;
      state.view.x = panStart.vx + dx;
      state.view.y = panStart.vy + dy;
      state.autoFit = false;
      if (el.toggleAutoFit) el.toggleAutoFit.checked = false;
      applyView();
    });
    function endPan(e) {
      if (!draggingPan) return;
      draggingPan = false;
      viewport.classList.remove("panning");
      try { viewport.releasePointerCapture(e.pointerId); } catch (err) { /* noop */ }
    }
    viewport.addEventListener("pointerup", endPan);
    viewport.addEventListener("pointercancel", endPan);

    el.btnZoomIn.addEventListener("click", function () { if (state.flowBounds) zoomAt(1.2); });
    el.btnZoomOut.addEventListener("click", function () { if (state.flowBounds) zoomAt(1 / 1.2); });
    el.btnFit.addEventListener("click", function () { if (state.flowBounds) fitView(); });
    el.toggleAutoFit.addEventListener("change", function () {
      state.autoFit = el.toggleAutoFit.checked;
      if (state.autoFit) fitView();
    });
    el.toggleNames.addEventListener("change", function () {
      state.showNames = el.toggleNames.checked;
      el.flowPanel.classList.toggle("hide-node-names", !state.showNames);
      if (state.simulation) renderFlow(state.simulation);
    });

    el.flowNodes.addEventListener("click", function (e) {
      var nodeEl = e.target.closest ? e.target.closest(".tree-node") : null;
      if (!nodeEl) return;
      var node = state.nodeByNid[nodeEl.dataset.nid];
      if (!node) return;
      if (node.kind === "root") {
        showToast("法杖：" + (state.wand.name || "法杖") + " · 本轮 " + (state.simulation ? state.simulation.summary.castCount : 0) + " 次施法");
      } else if (node.kind === "cast") {
        showToast("施法 #" + node.index + " · 延迟 " + fmtSecFromFrames(node.delayFrames) + " · 本轮该块净蓝耗 " + fmtNum(node.cost, 1));
      } else if (node.kind === "skip") {
        if (node.spellId) openSpellModal(node.spellId, { source: "tree", node: node });
        else showToast(node.reason || "被跳过的法术");
      } else if (node.spellId) {
        openSpellModal(node.spellId, { source: "tree", node: node });
      }
    });
    el.flowNodes.addEventListener("contextmenu", function (e) {
      var nodeEl = e.target.closest ? e.target.closest(".tree-node") : null;
      if (!nodeEl) return;
      e.preventDefault();
      var node = state.nodeByNid[nodeEl.dataset.nid];
      if (node && node.spellId) openSpellModal(node.spellId, { source: "tree", node: node });
    });

    el.flowNodes.addEventListener("mouseover", function (e) {
      var nodeEl = e.target.closest ? e.target.closest(".tree-node") : null;
      if (!nodeEl) return;
      var nid = nodeEl.dataset.nid;
      if (state.hoverNid === nid) return;
      state.hoverNid = nid;
      var node = state.nodeByNid[nid];
      if (node) showTooltip(tooltipForNode(node), e);
    });
    el.flowNodes.addEventListener("mouseout", function (e) {
      var nodeEl = e.target.closest ? e.target.closest(".tree-node") : null;
      if (!nodeEl) return;
      var to = e.relatedTarget;
      if (to && nodeEl.contains(to)) return;
      state.hoverNid = null;
      hideTooltip();
    });
    viewport.addEventListener("mousemove", function (e) {
      if (!el.tooltip.classList.contains("hidden")) positionTooltip(e.clientX, e.clientY);
    });
  }

  // ---------------- tooltip ----------------
  function tooltipForNode(node) {
    if (!node) return "";
    if (node.kind === "root") {
      return '<div class="tt-title">' + esc(state.wand.name || "法杖") + '</div>' +
        '<div class="tt-sub">根节点 · 本轮施法预载</div>' +
        '<div class="tt-line"><span>施放延迟（基础）</span><b>' + esc(fmtSecFromSeconds(state.wand.castDelay)) + '</b></div>' +
        '<div class="tt-line"><span>充能时间（基础）</span><b>' + esc(fmtSecFromSeconds(state.wand.rechargeTime)) + '</b></div>' +
        '<div class="tt-line"><span>法术数/施放</span><b>' + esc(String(state.wand.spellsPerCast)) + '</b></div>' +
        '<div class="tt-line"><span>已填充</span><b>' + state.deck.length + ' / ∞</b></div>';
    }
    if (node.kind === "cast") {
      return '<div class="tt-title">第 ' + node.index + ' 次施法</div>' +
        '<div class="tt-sub">施法块 · 施放延迟 ' + esc(fmtSecFromFrames(node.delayFrames)) + '</div>' +
        '<div class="tt-line"><span>该块净蓝耗</span><b>' + esc(fmtNum(node.cost, 1)) + '</b></div>' +
        '<div class="tt-line"><span>该块散射</span><b>' + esc(fmtDeg(node.spread)) + '</b></div>' +
        '<div class="tt-line"><span>预载结束法力</span><b>' + esc(fmtNum(node.manaAfter, 1)) + '</b></div>' +
        (node.noProjectileDelay ? '<div class="tt-note">本次施法没有生成投射物：按规则不应用施放延迟，只应用充能时间。</div>' : '') +
        (node.resetSeen ? '<div class="tt-note">该块含刷新环：牌库已重装；连续施法会从新牌库继续，直到牌库耗尽或回绕才开始充能。</div>' : '') +
        (node.wrapped ? '<div class="tt-note">该块发生回绕：本轮结束后进入充能。</div>' : '');
    }
    if (node.kind === "skip") {
      return '<div class="tt-title">跳过：' + esc(node.name || "无效法术") + '</div>' +
        '<div class="tt-sub">' + esc(node.type || "") + ' · 未进入手牌</div>' +
        '<div class="tt-desc">原因：' + esc(node.reason || "无效抽取") + '</div>';
    }
    var spell = node.spell;
    if (!spell) return "";
    var cls = node.cls || spell._cls || {};
    var lines = "";
    lines += '<div class="tt-line"><span>蓝耗</span><b>' + esc(fmtNum(spell.mana, 1)) + '</b></div>';
    lines += '<div class="tt-line"><span>抽取数</span><b>' + esc(String(spell.draw || 0)) + '</b></div>';
    lines += '<div class="tt-line"><span>施放延迟</span><b>' + esc(spellDelayText(spell.castDelay)) + '</b></div>';
    lines += '<div class="tt-line"><span>充能延迟</span><b>' + esc(spellDelayText(spell.rechargeDelay)) + '</b></div>';
    lines += '<div class="tt-line"><span>使用次数</span><b>' + esc(useCountText(spell)) + '</b></div>';
    if (node.recursionLevel != null) {
      lines += '<div class="tt-line"><span>递归等级</span><b>' + esc(String(node.recursionLevel)) + '</b></div>';
    }
    var extra = "";
    if (node.randomAttempts) {
      extra += '<div class="tt-note">随机动作选择：' + node.randomAttempts + ' 次尝试' +
        (node.randomFallback ? '（达到 101 次上限后按源码兜底调用最后一次结果）' : '') + '。</div>';
    }
    if (node.isCarrier) extra += '<div class="tt-note">追加触发载体：只生成目标的基础投射体；目标自身的 action、时序和自带触发不会执行。</div>';
    else if (node.isCopy) extra += '<div class="tt-note">复制体：不消耗蓝耗与使用次数；目标的 action 效果、抽取与时序会执行（Mu/Phi/Sigma 等按源码恢复时序与法力）。</div>';
    if (node.isAlways) extra += '<div class="tt-note">始终施放：每次施法前预载；正蓝耗不扣。</div>';
    if (node.note) extra += '<div class="tt-note">' + esc(node.note) + '</div>';
    var desc = (spell.description || "").split("\n")[0];
    if (desc.length > 110) desc = desc.slice(0, 110) + "…";
    return '<div class="tt-title">' + esc(spell.name) + (node.isSimplified ? ' <span style="color:#9fb2b4">≈</span>' : '') + '</div>' +
      '<div class="tt-sub">' + esc(spell.type) + ' · ' + esc(spell.id) + (node.isCopy ? ' · 复制' : '') + '</div>' +
      lines +
      (desc ? '<div class="tt-desc">' + esc(desc) + '</div>' : '') + extra;
  }

  function showTooltip(html, event) {
    el.tooltip.innerHTML = html;
    el.tooltip.classList.remove("hidden");
    if (event) positionTooltip(event.clientX, event.clientY);
  }
  function hideTooltip() {
    if (el.tooltip) el.tooltip.classList.add("hidden");
  }
  function positionTooltip(x, y) {
    var rect = el.tooltip.getBoundingClientRect();
    var px = x + 16;
    var py = y + 16;
    if (px + rect.width > window.innerWidth - 8) px = x - rect.width - 14;
    if (py + rect.height > window.innerHeight - 8) py = y - rect.height - 14;
    el.tooltip.style.left = Math.max(6, px) + "px";
    el.tooltip.style.top = Math.max(6, py) + "px";
  }

  function spellDelayText(d) {
    if (!d || !d.raw) return "—";
    if (d.set) return "设为 " + fmtNum(d.seconds, 2) + "s";
    return (d.seconds > 0 ? "+" : "") + fmtNum(d.seconds, 2) + "s";
  }

  // ---------------- deck model modal ----------------
  function buildDeckNodeMap(root) {
    var map = {};
    (function walk(node) {
      if (!node) return;
      map[node.nid] = node;
      (node.children || []).forEach(walk);
    })(root);
    return map;
  }

  function buildDeckModalItems(result) {
    var dm = result && result.deckModel;
    if (!dm || !Array.isArray(dm.events)) return [];
    var nodeMap = buildDeckNodeMap(result.root);
    var items = [];
    dm.events.forEach(function (ev) {
      if (!ev || !ev.snapshot) return;
      if (ev.type === "phase") {
        var pre = ev.phase === "preload-end";
        items.push({
          event: ev,
          node: null,
          label: "施法 " + ev.castIndex + (pre ? " · 预载完成（弃牌前）" : " · 弃牌后"),
          kindLabel: "阶段快照",
          kindClass: "phase",
          typeClass: "",
          depth: ev.depth || 0,
          tag: "阶段",
          simplified: false,
          note: "",
          sub: pre
            ? "本次施法预载结束、尚未进行常规弃牌。手牌中仍是本次施法抽到的法术。"
            : "常规弃牌与使用次数结算完成后的牌区状态。",
          searchText: "施法 " + ev.castIndex + (pre ? " 预载完成 弃牌前 阶段" : " 弃牌后 阶段")
        });
        return;
      }
      var node = nodeMap[ev.nid];
      if (!node) return;
      var label = "";
      var kindLabel = "法术节点";
      var kindClass = "";
      var typeCls = "";
      var tag = "";
      var sub = "该节点刚进入预载树时的牌区状态；它产生的子节点尚未展开。";
      var simplified = !!node.isSimplified;
      var note = node.note || "";
      if (node.kind === "root") {
        label = "初始状态";
        kindLabel = "初始节点";
        kindClass = "kind-root";
        tag = "初始";
        simplified = false;
        note = "";
        sub = "初始节点：所有常规法术都在牌库中，手牌和弃牌堆为空。始终施放法术单独列出。";
      } else if (node.kind === "cast") {
        label = "施法 " + node.index + " · 开始";
        kindLabel = "施法节点";
        kindClass = "kind-cast";
        tag = "施法";
        simplified = false;
        note = "";
        sub = "本次施法开始时的牌区状态；始终施放与本次施法的首次抽取尚未展开。";
      } else if (node.kind === "skip") {
        label = "跳过 · " + (node.name || "无效法术");
        kindLabel = "无效抽取";
        kindClass = "kind-skip";
        tag = "跳过";
        simplified = false;
        note = "";
        sub = "无效抽取（" + (node.reason || "无法抽取") + "）：该牌直接进入弃牌堆，不进入手牌，也不消耗抽取数。";
      } else {
        var spell = node.spell || (node.spellId ? getSpell(node.spellId) : null);
        typeCls = spell ? typeClass(spell.type) : "";
        label = node.name || (spell ? spell.name : "法术");
        if (node.isAlways) {
          label = "始终 · " + label;
          kindLabel = "始终施放节点";
          tag = "始终";
        } else if (node.isCopy) {
          label = "复制 · " + label;
          kindLabel = "复制节点";
          tag = "复制";
        }
        if (node.cls && node.cls.isReset && !node.isCopy) {
          kindLabel = "魔杖刷新节点";
          tag = "刷新";
          sub = "该节点执行后的牌区状态：手牌与牌库按刷新规则重装；仍有剩余抽取时会继续从新牌库抽取，后续施法也会继续使用新牌库，直到牌库耗尽/回绕才充能。";
        }
      }
      var searchText = label + " " + kindLabel + " " + (node.spellId || "") + " " +
        (node.spell && node.spell.nameEn ? node.spell.nameEn : "") + " " + (node.note || "");
      items.push({
        event: ev,
        node: node,
        label: label,
        kindLabel: kindLabel,
        kindClass: kindClass,
        typeClass: typeCls,
        depth: ev.depth == null ? (node.depth || 0) : ev.depth,
        tag: tag,
        simplified: simplified,
        note: note,
        searchText: searchText,
        sub: sub
      });
    });
    return items;
  }

  function deckNodeItemHtml(item, idx) {
    var cls = "dm-node";
    if (item.kindClass) cls += " " + item.kindClass;
    if (item.typeClass) cls += " " + item.typeClass;
    if (idx === state.deckModal.selected) cls += " active";
    var indent = 6 + Math.min(item.depth || 0, 12) * 10;
    var tag = item.tag ? '<span class="dm-node-tag">' + esc(item.tag) + '</span>' : '';
    return '<button type="button" class="' + cls + '" data-deck-idx="' + idx + '" style="padding-left:' + indent + 'px" title="' +
      esc(item.label + " · " + item.kindLabel) + '">' +
      '<span class="dm-dot"></span><span class="dm-node-text">' + esc(item.label) + '</span>' + tag + '</button>';
  }

  function renderDeckModalNodeList() {
    var host = document.getElementById("dm-node-list");
    if (!host) return;
    var q = String(state.deckModal.query || "").trim().toLowerCase();
    var html = "";
    state.deckModal.items.forEach(function (item, idx) {
      if (q) {
        var hay = String(item.searchText || (item.label + " " + item.kindLabel + " " + (item.note || ""))).toLowerCase();
        if (hay.indexOf(q) < 0) return;
      }
      html += deckNodeItemHtml(item, idx);
    });
    host.innerHTML = html || '<div class="dm-node-empty">没有匹配的节点</div>';
  }

  function deckUseHtml(card) {
    if (card.uses === null) {
      if (card.originalUses === null || card.originalUses === undefined) return "";
      return '<span class="dm-card-uses infinite" title="使用次数：∞（无限法术）">∞</span>';
    }
    if (typeof card.uses !== "number") return "";
    var zero = card.uses <= 0;
    return '<span class="dm-card-uses' + (zero ? " zero" : "") + '" title="当前剩余使用次数：' + card.uses + '">×' +
      esc(String(card.uses)) + '</span>';
  }

  function deckCardHtml(card, opts) {
    opts = opts || {};
    var spell = getSpell(card.id);
    if (!spell) {
      return '<div class="dm-card"><span class="dm-card-name">' + esc(card.id || "未知法术") + '</span></div>';
    }
    var cls = "dm-card " + typeClass(spell.type);
    if (card.alwaysCopy) cls += " always-copy";
    if (opts.source) cls += " source";
    var tag = card.alwaysCopy ? '<span class="dm-card-tag">始终副本</span>' : "";
    var title = spell.name + " · " + spell.id + " · " + spell.type;
    if (typeof card.uses === "number") title += " · 剩余使用次数 " + card.uses;
    else if (card.uses === null) title += " · 无限使用次数";
    return '<div class="' + cls + '" title="' + esc(title) + '">' +
      '<img src="assets/icons/' + esc(spell.id) + '.png" alt="">' +
      '<span class="dm-card-main"><span class="dm-card-name">' + esc(spell.name) + '</span>' + tag + '</span>' +
      deckUseHtml(card) + '</div>';
  }

  function deckZoneHtml(zone, title, order, cards) {
    cards = cards || [];
    var rows = cards.length
      ? cards.map(function (card) { return deckCardHtml(card); }).join("")
      : '<div class="dm-empty">空</div>';
    return '<div class="dm-zone ' + zone + '">' +
      '<div class="dm-zone-head"><span class="dm-zone-title">' + title + '</span>' +
      '<span class="dm-zone-count">' + cards.length + ' 张</span></div>' +
      '<div class="dm-zone-order">' + order + '</div>' +
      '<div class="dm-cards">' + rows + '</div></div>';
  }

  function renderDeckModalMain() {
    var selectedHost = document.getElementById("dm-selected");
    var detailsHost = document.getElementById("dm-details");
    if (!selectedHost || !detailsHost) return;
    var item = state.deckModal.items[state.deckModal.selected];
    if (!item) {
      selectedHost.innerHTML = "";
      detailsHost.innerHTML = '<div class="dm-empty">当前没有可用的牌区快照</div>';
      return;
    }
    var snap = item.event.snapshot || { deck: [], hand: [], discard: [] };
    var always = state.deckModal.always || [];
    var alwaysHtml = always.length
      ? always.map(function (card) { return deckCardHtml(card, { source: true }); }).join("")
      : '<div class="dm-always-empty">无始终施放法术</div>';
    var badges = [];
    if (item.tag) badges.push('<span class="dm-node-tag">' + esc(item.tag) + '</span>');
    if (item.simplified) badges.push('<span class="dm-node-tag">≈ 简化</span>');
    var noteHtml = item.note
      ? '<div class="dm-selected-sub dm-note">模拟说明：' + esc(item.note) + '</div>'
      : "";
    selectedHost.innerHTML =
      '<div class="dm-selected-kicker">' + esc(item.kindLabel) + '</div>' +
      '<div class="dm-selected-title">' + esc(item.label) + badges.join("") + '</div>' +
      '<div class="dm-selected-sub">' + esc(item.sub) + '</div>' + noteHtml;
    detailsHost.innerHTML =
      '<div class="dm-always">' +
        '<div class="dm-always-head"><strong>始终施放来源</strong><span>不占牌库 · 每轮复制入手牌，弃牌时销毁</span></div>' +
        '<div class="dm-always-list">' + alwaysHtml + '</div>' +
      '</div>' +
      '<div class="dm-zones">' +
        deckZoneHtml("deck", "牌库", "下一张在最上", snap.deck) +
        deckZoneHtml("hand", "手牌", "按抽取 / 执行顺序", snap.hand) +
        deckZoneHtml("discard", "弃牌堆", "按弃牌顺序", snap.discard) +
      '</div>' +
      '<div class="dm-foot"><b>节点</b>：刚进入预载树时（子节点尚未展开）。<b>阶段</b>：该次施法预载完成（弃牌前）和常规弃牌结算后。始终施放不占牌库；使用次数在弃牌阶段结算，耗尽次数的手牌会从牌区中抹去。</div>';
  }

  // ---------------- deck model embedded preload tree ----------------
  function dmTreeState() {
    return state.deckModal && state.deckModal.treeView;
  }

  function dmTreeApplyView() {
    var t = dmTreeState();
    if (!t || !t.world) return;
    t.world.style.transform = "translate(" + t.x + "px," + t.y + "px) scale(" + t.scale + ")";
  }

  function dmTreeFit() {
    var t = dmTreeState();
    if (!t || !t.viewport || !t.bounds) return;
    var vw = t.viewport.clientWidth;
    var vh = t.viewport.clientHeight;
    if (vw < 20 || vh < 20) return;
    var padX = 20;
    var padY = 12;
    var scale = Math.min((vw - padX * 2) / t.bounds.w, (vh - padY * 2) / t.bounds.h, 1);
    if (!isFinite(scale) || scale <= 0) scale = 1;
    t.scale = clamp(scale, 0.06, 1);
    t.x = (vw - t.bounds.w * t.scale) / 2;
    t.y = (vh - t.bounds.h * t.scale) / 2;
    dmTreeApplyView();
  }

  function dmTreeZoomAt(factor, clientX, clientY) {
    var t = dmTreeState();
    if (!t || !t.viewport) return;
    var rect = t.viewport.getBoundingClientRect();
    var mx = (clientX == null) ? t.viewport.clientWidth / 2 : clientX - rect.left;
    var my = (clientY == null) ? t.viewport.clientHeight / 2 : clientY - rect.top;
    var old = t.scale;
    var next = clamp(old * factor, 0.06, 2.6);
    if (next === old) return;
    t.x = mx - (mx - t.x) * (next / old);
    t.y = my - (my - t.y) * (next / old);
    t.scale = next;
    dmTreeApplyView();
  }

  function dmTreeRevealNode(node) {
    var t = dmTreeState();
    if (!t || !t.viewport || !t.bounds || !node) return;
    if (typeof node._x !== "number" || typeof node._y !== "number") return;
    var nw = typeof node._w === "number" ? node._w : 0;
    var nh = typeof node._h === "number" ? node._h : 0;
    var vw = t.viewport.clientWidth;
    var vh = t.viewport.clientHeight;
    var margin = 12;
    var left = t.x + node._x * t.scale;
    var top = t.y + node._y * t.scale;
    var right = left + nw * t.scale;
    var bottom = top + nh * t.scale;
    if (left < margin || top < margin || right > vw - margin || bottom > vh - margin) {
      t.x = vw / 2 - (node._x + nw / 2) * t.scale;
      t.y = vh / 2 - (node._y + nh / 2) * t.scale;
      dmTreeApplyView();
    }
  }

  function dmTreeFocusSelected(minScale) {
    var t = dmTreeState();
    if (!t || !t.bounds || !t.viewport) return;
    var item = state.deckModal.items[state.deckModal.selected];
    if (!item || !item.node || typeof item.node._x !== "number") {
      if (minScale == null) showToast("当前选择是阶段快照，不对应树节点");
      return;
    }
    var node = item.node;
    var nw = typeof node._w === "number" ? node._w : 0;
    var nh = typeof node._h === "number" ? node._h : 0;
    var target = Math.max(t.scale, minScale == null ? 0.55 : minScale);
    t.scale = clamp(target, 0.06, 2.6);
    t.x = t.viewport.clientWidth / 2 - (node._x + nw / 2) * t.scale;
    t.y = t.viewport.clientHeight / 2 - (node._y + nh / 2) * t.scale;
    dmTreeApplyView();
  }

  function dmTreeHighlightSelected() {
    var viewport = document.getElementById("dm-tree-viewport");
    if (!viewport) return;
    var item = state.deckModal.items[state.deckModal.selected];
    var nid = item && item.node ? String(item.node.nid) : null;
    var nodes = viewport.querySelectorAll(".tree-node");
    for (var i = 0; i < nodes.length; i++) {
      nodes[i].classList.toggle("dm-tree-selected", !!nid && nodes[i].dataset.nid === nid);
    }
    if (nid && item.node) dmTreeRevealNode(item.node);
  }

  function bindDeckTreeViewport(viewport) {
    var dragging = false;
    var panStart = null;
    viewport.addEventListener("wheel", function (e) {
      var t = dmTreeState();
      if (!t || !t.bounds) return;
      e.preventDefault();
      dmTreeZoomAt(Math.pow(1.0015, -e.deltaY), e.clientX, e.clientY);
    }, { passive: false });
    viewport.addEventListener("pointerdown", function (e) {
      var t = dmTreeState();
      if (e.button !== 0 || !t || !t.bounds) return;
      if (e.target && e.target.closest && e.target.closest(".tree-node")) return;
      dragging = true;
      panStart = { x: e.clientX, y: e.clientY, vx: t.x, vy: t.y };
      viewport.classList.add("panning");
      try { viewport.setPointerCapture(e.pointerId); } catch (err) { /* noop */ }
      hideTooltip();
    });
    viewport.addEventListener("pointermove", function (e) {
      var t = dmTreeState();
      if (!dragging || !t) return;
      t.x = panStart.vx + (e.clientX - panStart.x);
      t.y = panStart.vy + (e.clientY - panStart.y);
      dmTreeApplyView();
    });
    function endPan(e) {
      if (!dragging) return;
      dragging = false;
      viewport.classList.remove("panning");
      try { viewport.releasePointerCapture(e.pointerId); } catch (err) { /* noop */ }
    }
    viewport.addEventListener("pointerup", endPan);
    viewport.addEventListener("pointercancel", endPan);
  }

  function renderDeckModalTree() {
    var viewport = document.getElementById("dm-tree-viewport");
    if (!viewport) return;
    var oldWorld = viewport.querySelector(".dm-tree-world");
    if (oldWorld) oldWorld.remove();
    var empty = document.getElementById("dm-tree-empty");
    if (!state.flowBounds || !el.flowNodes || !el.flowNodes.children.length) {
      state.deckModal.treeView = null;
      if (empty) empty.classList.remove("hidden");
      return;
    }
    if (empty) empty.classList.add("hidden");
    viewport.classList.toggle("hide-node-names", !state.showNames);
    var world = document.createElement("div");
    world.className = "dm-tree-world";
    world.style.width = state.flowBounds.w + "px";
    world.style.height = state.flowBounds.h + "px";
    var edges = el.flowEdges.cloneNode(true);
    edges.removeAttribute("id");
    edges.classList.add("dm-tree-edges");
    var nodes = document.createElement("div");
    nodes.className = "dm-tree-nodes";
    nodes.innerHTML = el.flowNodes.innerHTML;
    world.appendChild(edges);
    world.appendChild(nodes);
    viewport.appendChild(world);
    state.deckModal.treeView = {
      viewport: viewport,
      world: world,
      edges: edges,
      nodes: nodes,
      bounds: state.flowBounds,
      scale: 1,
      x: 0,
      y: 0
    };
    bindDeckTreeViewport(viewport);
  }

  function selectDeckModalEvent(idx, opts) {
    if (!state.deckModal.items[idx]) return;
    state.deckModal.selected = idx;
    var nodes = el.modalBody.querySelectorAll(".dm-node");
    for (var i = 0; i < nodes.length; i++) {
      nodes[i].classList.toggle("active", Number(nodes[i].dataset.deckIdx) === idx);
    }
    renderDeckModalMain();
    dmTreeHighlightSelected();
    var current = state.deckModal.items[idx];
    var tree = dmTreeState();
    if ((!opts || !opts.fromTree) && current && current.node && tree && tree.bounds && tree.scale < 0.28) {
      dmTreeFocusSelected(0.55);
    }
    if (opts && opts.fromTree) {
      var active = el.modalBody.querySelector(".dm-node.active");
      if (active && active.scrollIntoView) active.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  }

  function openDeckModelModal() {
    // 确保打开时使用的是当前输入的模拟结果，同时清掉可能尚未执行的节流更新。
    if (typeof updateNow === "function") updateNow();
    var result = state.simulation;
    if (!result || !result.deckModel) {
      showToast("当前还没有可用的牌区快照");
      return;
    }
    var items = buildDeckModalItems(result);
    var nidToIndex = {};
    items.forEach(function (item, idx) {
      if (item.node) nidToIndex[String(item.node.nid)] = idx;
    });
    state.modalSpellId = null;
    state.modalSource = null;
    state.deckModal = {
      items: items,
      selected: 0,
      open: true,
      query: "",
      always: (result.deckModel.always || []).slice(),
      nidToIndex: nidToIndex,
      treeView: null
    };
    var nodeCount = items.filter(function (x) { return x.kindClass !== "phase"; }).length;
    var phaseCount = items.length - nodeCount;
    var listHtml = "";
    items.forEach(function (item, idx) { listHtml += deckNodeItemHtml(item, idx); });
    if (!listHtml) listHtml = '<div class="dm-node-empty">没有可用节点</div>';

    el.modalHead.innerHTML =
      '<div class="modal-icon" style="--type-color:#f0c75e"><img src="assets/wands/wand1.png" alt=""></div>' +
      '<div class="modal-title"><h3 id="modal-title">牌库模型</h3>' +
      '<div class="modal-sub">Deck / Hand / Discard · 逐节点牌区状态与预载逻辑图</div></div>';
    el.modalBody.innerHTML =
      '<div class="deck-model">' +
        '<aside class="dm-side">' +
          '<div class="dm-side-head"><strong>预载节点</strong><span>' + nodeCount + ' 节点 · ' + phaseCount + ' 阶段</span></div>' +
          '<div class="dm-side-sub">按发生顺序排列；点选节点或阶段查看对应的牌区状态。</div>' +
          '<div class="dm-side-search"><input id="dm-node-search" type="search" placeholder="筛选节点 / 法术名 / 英文 ID..." autocomplete="off"></div>' +
          '<div class="dm-node-list" id="dm-node-list">' + listHtml + '</div>' +
        '</aside>' +
        '<section class="dm-main" id="dm-main">' +
          '<div class="dm-selected" id="dm-selected"></div>' +
          '<div class="dm-tree" id="dm-tree">' +
            '<div class="dm-tree-head">' +
              '<div class="dm-tree-title">预载逻辑图</div>' +
              '<div class="dm-tree-sub">滚轮缩放 · 拖动平移 · 点击节点同步选择</div>' +
              '<button type="button" class="btn tiny ghost" id="dm-tree-fit" title="将整棵预载树适配到当前区域">适应</button>' +
              '<button type="button" class="btn tiny ghost" id="dm-tree-focus" title="缩放并居中到当前选中的节点">定位</button>' +
            '</div>' +
            '<div class="dm-tree-viewport" id="dm-tree-viewport" aria-label="预载逻辑图">' +
              '<div class="dm-tree-empty" id="dm-tree-empty">当前没有可显示的预载节点</div>' +
            '</div>' +
          '</div>' +
          '<div class="dm-details" id="dm-details"></div>' +
        '</section>' +
      '</div>';
    el.modalFoot.innerHTML = '<button class="btn ghost" data-modal-close="1">关闭</button>';
    el.modal.classList.add("deck-model-modal");
    el.modalBackdrop.classList.remove("hidden");
    renderDeckModalMain();
    renderDeckModalTree();
    dmTreeFit();
    dmTreeHighlightSelected();
    requestAnimationFrame(function () {
      if (!state.deckModal.open) return;
      dmTreeFit();
      dmTreeHighlightSelected();
    });
    hideTooltip();
    var search = document.getElementById("dm-node-search");
    if (search) setTimeout(function () { try { search.focus(); } catch (err) { /* noop */ } }, 0);
  }

  function handleDeckModalInput(e) {
    if (!e.target || e.target.id !== "dm-node-search" || !state.deckModal.open) return;
    state.deckModal.query = e.target.value || "";
    renderDeckModalNodeList();
  }

  // ---------------- modal ----------------
  function openSpellModal(spellId, source) {
    var spell = getSpell(spellId);
    if (!spell) return;
    el.modal.classList.remove("deck-model-modal");
    state.deckModal.open = false;
    state.modalSpellId = spellId;
    state.modalSource = source || null;
    var cls = spell._cls || {};
    var tc = typeClass(spell.type);

    var tags = [];
    tags.push('<span class="modal-tag gold">' + esc(spell.type) + '</span>');
    if (cls.triggerKind) tags.push('<span class="modal-tag red">' + esc(TRIGGER_LABEL[cls.triggerKind] || "触发") + '</span>');
    if (cls.copyKind) tags.push('<span class="modal-tag purple">' + esc(COPY_LABEL[cls.copyKind] || "复制") + '</span>');
    if (spell.type === "多重释放" && cls.effectiveDraw > 0) tags.push('<span class="modal-tag">多重施放 ×' + cls.effectiveDraw + '</span>');
    if (cls.addTrigger) tags.push('<span class="modal-tag red">追加触发</span>');
    if (cls.divide) tags.push('<span class="modal-tag purple">一分为' + cls.divide + '</span>');
    if (cls.isReset) tags.push('<span class="modal-tag">魔杖刷新</span>');
    if (cls.isBurstX) tags.push('<span class="modal-tag">穷尽施法</span>');
    if (cls.isCondition) tags.push('<span class="modal-tag purple">条件</span>');
    if (cls.isRandom) tags.push('<span class="modal-tag">随机</span>');
    if (cls.simplified) tags.push('<span class="modal-tag">≈ 模拟简化</span>');

    el.modalHead.innerHTML =
      '<div class="modal-icon ' + tc + '"><img src="assets/icons/' + spell.id + '.png" alt=""></div>' +
      '<div class="modal-title"><h3 id="modal-title">' + esc(spell.name) + '</h3>' +
      '<div class="modal-sub">' + esc(spell.nameEn || "") + ' · ' + esc(spell.id) + ' · ' +
      '<span class="type-label">' + esc(spell.type) + '</span></div></div>';

    var dmg = damageSummary(spell);
    var body = "";
    body += '<div class="modal-tags">' + tags.join("") + "</div>";
    body += useEditorHtml(spell, source);
    body += '<div class="detail-grid">' +
      detailItem("蓝耗", fmtNum(spell.mana, 1)) +
      detailItem("使用次数", useCountText(spell), "spell-detail-uses") +
      detailItem("抽取数", String(spell.draw || 0)) +
      detailItem("基础价格", fmtNum(spell.price, 0)) +
      detailItem("施放延迟", spellDelayText(spell.castDelay)) +
      detailItem("充能延迟", spellDelayText(spell.rechargeDelay)) +
      detailItem("散射修正", (spell.spreadMod ? (spell.spreadMod > 0 ? "+" : "") + fmtNum(spell.spreadMod, 2) + "°" : "—")) +
      detailItem("投射物散射", (spell.spread ? fmtNum(spell.spread, 2) + "°" : "—")) +
      detailItem("速度修正", (spell.speedMod == null ? "—" : "×" + fmtNum(spell.speedMod, 2))) +
      detailItem("存在时间", (spell.lifetime == null ? "—" : spell.lifetime + " 帧")) +
      detailItem("最大时限", (spell.lifetimelimit == null ? "—" : spell.lifetimelimit + " 帧")) +
      detailItem("伤害", dmg || "无直接伤害") +
      "</div>";
    body += '<div class="modal-desc">' + (spell.description ? esc(spell.description) : "（暂无描述）") + "</div>";
    if (spell.effect) body += '<div class="modal-desc" style="border-left-color:#78b7ff;color:#9db9bb">内部效果数据：' + esc(spell.effect) + "</div>";
    body += '<div class="rules" style="font-size:11px;color:#7f9a9c">数据来源：中文 Noita Wiki 法术数据模块（2026-12-21 快照）。该法术在模拟器中的分支规则见「模拟规则」。</div>';
    el.modalBody.innerHTML = body;

    var foot = '<button class="btn ghost" data-modal-close="1">关闭</button>';
    if (source && source.source === "deck") {
      foot += '<button class="btn" data-modal-action="remove-deck">从法杖移除</button>';
    } else if (source && source.source === "always") {
      foot += '<button class="btn" data-modal-action="remove-always">从始终施放移除</button>';
    } else {
      if (state.alwaysCast.indexOf(null) >= 0) {
        foot += '<button class="btn" data-modal-action="add-always">加入始终施放</button>';
      }
      foot += '<button class="btn primary" data-modal-action="add-deck">加入法杖</button>';
    }
    el.modalFoot.innerHTML = foot;
    el.modalBackdrop.classList.remove("hidden");
    hideTooltip();
  }

  function detailItem(label, value, id) {
    return '<div class="detail-item"><span class="detail-label">' + esc(label) + '</span><span class="detail-value"' +
      (id ? ' id="' + esc(id) + '"' : "") + '>' + esc(value) + '</span></div>';
  }

  function damageSummary(spell) {
    var labels = {
      impact: "投射物", explosion: "爆炸", fire: "火焰", ice: "冰冻", electric: "雷电",
      drill: "穿凿", slice: "切割", melee: "近战", healing: "治疗", holy: "神圣"
    };
    var parts = [];
    Object.keys(spell.damage || {}).forEach(function (k) {
      var v = spell.damage[k];
      if (v) parts.push((labels[k] || k) + " " + fmtNum(v, 2));
    });
    return parts.join(" / ");
  }

  function aggregateDpsSources(dps) {
    var map = {};
    (dps.sources || []).forEach(function (s) {
      if (!(s.expectedDamage > 0)) return;
      var key = [s.spellId, s.isPayload ? "payload" : "direct", String(s.critChancePercent)].join("|");
      if (!map[key]) {
        map[key] = {
          name: s.name,
          spellId: s.spellId,
          isPayload: !!s.isPayload,
          critChancePercent: s.critChancePercent,
          statusCritApplied: !!s.statusCritApplied,
          sourceCount: 0,
          projectiles: 0,
          expectedDamage: 0
        };
      }
      var rec = map[key];
      rec.sourceCount++;
      rec.projectiles += s.projectiles || 1;
      rec.expectedDamage += s.expectedDamage;
      if (s.statusCritApplied) rec.statusCritApplied = true;
    });
    return Object.keys(map).map(function (k) { return map[k]; }).sort(function (a, b) {
      return b.expectedDamage - a.expectedDamage;
    });
  }

  function openDpsModal() {
    var d = state.dps;
    el.modal.classList.remove("deck-model-modal");
    state.deckModal.open = false;
    state.modalSpellId = null;
    state.modalSource = null;
    el.modalHead.innerHTML =
      '<div class="modal-icon" style="--type-color:#f0c75e"><img src="assets/wands/wand1.png" alt=""></div>' +
      '<div class="modal-title"><h3 id="modal-title">DPS 估算明细</h3>' +
      '<div class="modal-sub">Damage per second · 当前一轮模拟 · 含暴击期望</div></div>';
    if (!d || !d.hasCasts) {
      el.modalBody.innerHTML = '<div class="rules"><p>当前还没有可用的施法结果，无法计算 DPS。先向法杖中填入法术。</p></div>';
      el.modalFoot.innerHTML = '<button class="btn ghost" data-modal-close="1">关闭</button>';
      el.modalBackdrop.classList.remove("hidden");
      hideTooltip();
      return;
    }

    var typeLabels = (window.NoitaDps && window.NoitaDps.DAMAGE_TYPE_LABEL) || {};
    var heroItem = function (label, value) {
      return '<span class="dps-hero-item"><span>' + esc(label) + '</span><strong>' + esc(value) + '</strong></span>';
    };
    var card = function (value, label) {
      return '<div class="summary-card"><span class="summary-num">' + value + '</span><span class="summary-label">' + esc(label) + '</span></div>';
    };
    var tags = '<span class="modal-tag gold">Damage per second</span>' +
      '<span class="modal-tag">单目标</span>' +
      '<span class="modal-tag">含暴击期望</span>' +
      (d.statusCritApplied ? '<span class="modal-tag red">包含状态暴击</span>' : '') +
      '<span class="modal-tag">种子 ' + esc(String(state.seed)) + '</span>';
    var body = '<div class="modal-tags">' + tags + '</div>';
    body += '<div class="dps-detail-hero">' +
      heroItem("期望 DPS", fmtDpsNumber(d.expectedDps)) +
      heroItem("无暴击 DPS", fmtDpsNumber(d.baseDps)) +
      heroItem("暴击期望", d.totalBaseDamage > 0 ? "×" + fmtNum(d.critFactor, 2) : "—") +
      '</div>';
    body += '<div class="summary-grid dps-detail-summary">' +
      card(esc(fmtDpsNumber(d.totalExpectedDamage)), "本轮期望伤害") +
      card(esc(fmtDpsNumber(d.totalBaseDamage)), "无暴击伤害") +
      card(esc(fmtDpsNumber(d.totalExpectedDamage - d.totalBaseDamage)), "暴击贡献") +
      card(fmtNum(d.timeSeconds, 2) + '<span class="summary-unit">s</span>', "本轮耗时") +
      card(String(d.castCount), "施法次数") +
      card(esc(fmtDpsNumber(d.perCastExpectedDamage)), "每次施法期望") +
      '</div>';

    var typeKeys = Object.keys(d.byTypeExpected || {}).filter(function (k) {
      return d.byTypeExpected[k] > 0;
    }).sort(function (a, b) { return d.byTypeExpected[b] - d.byTypeExpected[a]; });
    var typeRows = typeKeys.length ? typeKeys.map(function (key) {
      return '<div class="dps-type-row"><span>' + esc(typeLabels[key] || key) + '</span><b>' +
        esc(fmtDpsNumber(d.byTypeExpected[key])) + '</b></div>';
    }).join("") : '<div class="dps-type-row"><span>没有可计伤害的投射物</span><b>0</b></div>';
    body += '<h4 class="dps-section-title">伤害类型（期望）</h4><div class="dps-detail-list">' + typeRows + '</div>';

    var sourceRows = aggregateDpsSources(d);
    var shown = sourceRows.slice(0, 12);
    var sourceHtml = shown.map(function (s) {
      var small = [];
      small.push(s.isPayload ? "触发载荷" : "直接");
      small.push(s.projectiles + " 投射物");
      small.push("暴击 " + fmtNum(s.critChancePercent, 1) + "%");
      if (s.statusCritApplied) small.push("含状态暴击");
      return '<div class="dps-source-row"><span>' + esc(s.name) +
        (s.sourceCount > 1 ? " ×" + s.sourceCount : "") +
        ' <small>' + esc(small.join(" · ")) + '</small></span><b>' +
        esc(fmtDpsNumber(s.expectedDamage)) + '</b></div>';
    }).join("");
    if (sourceRows.length > shown.length) {
      var rest = sourceRows.slice(shown.length);
      var restDamage = rest.reduce(function (sum, s) { return sum + s.expectedDamage; }, 0);
      sourceHtml += '<div class="dps-source-row"><span>另有 ' + rest.length + ' 类伤害来源</span><b>' +
        esc(fmtDpsNumber(restDamage)) + '</b></div>';
    }
    if (!sourceHtml) sourceHtml = '<div class="dps-source-row"><span>当前没有可计伤害的投射物</span><b>0</b></div>';
    body += '<h4 class="dps-section-title">伤害来源</h4><div class="dps-detail-list">' + sourceHtml + '</div>';
    if (d.payloadExpectedDamage > 0) {
      body += '<p class="dps-detail-note">直接伤害 ' + esc(fmtDpsNumber(d.directExpectedDamage)) +
        ' · 触发载荷 ' + esc(fmtDpsNumber(d.payloadExpectedDamage)) +
        '（触发载荷按成功触发计入；储存载荷不计）</p>';
    }

    body += '<div class="rules">' +
      '<h4>口径与限制</h4><ul>' +
      '<li><b>DPS = 本轮期望伤害 ÷ 本轮耗时。</b>本轮耗时取当前模拟的「至下次可施放」时间；含施放延迟与充能。</li>' +
      '<li>伤害来自当前模拟树中实际执行的投射物、静态投射物和有伤害的实用法术；投射修正/一分为多的伤害按同一施法块内的每颗投射物累加，始终施放也计入。储存载荷（空心蛋）不是自动触发的，不计入即时 DPS。</li>' +
      '<li>暴击率来自法术自身的 crit、同施法块内的暴击增强，以及同块内带对应材料/轨迹时的状态暴击。暴击期望按 Wiki 规则：≤100% 时为 1+4×暴击率，>100% 时为 5×暴击率；100% 暴击为 5 倍。</li>' +
      '<li>不计算：目标抗性、暴击抗性、爆炸范围与衰减、穿透/反弹/多段命中、持续每帧伤害、角色染血、天赋、额外修正、目标已有状态等。默认单目标、全部投射物命中。</li>' +
      '<li>每轮从满蓝开始；不判断连续多轮时蓝量或使用次数是否可持续。模拟树被截断/近似时，结果同样只能作为估算。</li>' +
      '</ul></div>';
    if (d.notes && d.notes.length) {
      body += '<div class="rules"><h4>本次提示</h4><ul>' + d.notes.map(function (n) {
        return '<li>' + esc(n) + '</li>';
      }).join("") + '</ul></div>';
    }

    el.modalBody.innerHTML = body;
    el.modalFoot.innerHTML = '<button class="btn ghost" data-modal-close="1">关闭</button>';
    el.modalBackdrop.classList.remove("hidden");
    hideTooltip();
  }

  function openRulesModal() {
    el.modal.classList.remove("deck-model-modal");
    state.deckModal.open = false;
    state.modalSpellId = null;
    state.modalSource = null;
    el.modalHead.innerHTML =
      '<div class="modal-icon" style="--type-color:#f0c75e"><img src="assets/wands/wand1.png" alt=""></div>' +
      '<div class="modal-title"><h3 id="modal-title">模拟规则与模拟口径</h3>' +
      '<div class="modal-sub">Noita Wand Preload Lab · 一轮施法 · 基于中文 Noita Wiki</div></div>';
    el.modalBody.innerHTML =
      '<div class="rules">' +
      '<h4>1. 这里的“一轮施法”</h4>' +
      '<p>从当前牌库开始（乱序杖会先用种子洗牌），按“按住施法”的连续射击过程模拟：每次施法按预载规则抽取，牌库空而仍需抽牌且弃牌堆有牌时会回绕，本轮随后进入充能。第一次魔杖刷新会把牌区按槽位顺序（乱序杖按洗牌规则）重装回牌库，本次施法若还有剩余抽取会继续从新牌库抽；刷新后后续施法也会继续使用新牌库，直到某次牌库耗尽或回绕，本轮才进入充能。同一次施法第二次刷新会清空牌库/手牌并让后续抽牌失败。刷新每次还会把当前充能时间 −25 帧。施法块之间会按施放延迟等待并恢复法力；最后一块的施放延迟与整轮充能同时倒计时。模拟默认从<b>满蓝</b>开始；无限刷新循环会在达到施法或节点上限时截断。</p>' +
      '<h4>2. 图怎么读</h4>' +
      '<ul>' +
      '<li><span class="k">根节点</span>是法杖；金色圆点节点是<b>施法块</b>（每次点击施放一次）。</li>' +
      '<li><span class="k">法术节点</span>的边框颜色代表类型：蓝=投射物，青=静态投射物，橙=投射修正，粉=多重释放，棕=材料，紫=其他，淡蓝=实用，绿=被动。</li>' +
      '<li><span class="k">连线颜色</span>：金=施法/始终施放，蓝=普通抽取，绿=多重施放，红=触发/定时/失效载荷，橙=储存载荷（空心蛋），紫=复制/分裂。</li>' +
      '<li>边上的数字是<b>该父节点下的抽取顺序</b>；“始终”“复制”“随机”“目标”等是特殊关系。</li>' +
      '<li>高级法术节点不再用 ≈ 标记；若结果被施法/节点/深度上限截断，会在结果面板和牌库模型中明确提示。</li>' +
      '<li>右下工具栏的「牌库模型」按钮会打开逐节点牌区快照界面，详见第 11 条。</li>' +
      '</ul>' +
      '<h4>3. 数值口径</h4>' +
      '<ul>' +
      '<li><span class="k">施放延迟（首块）</span> = 法杖基础施放延迟 + 根施法块内直接法术的施放延迟修正；触发载荷块不参与施放延迟。</li>' +
      '<li><span class="k">充能时间（本轮合计）</span> = 法杖基础充能时间 + 本轮所有实际执行法术的充能修正（触发载荷、始终施放也累计；刷新环每次 −25 帧）；刷新环只重装牌库并让连续施法继续，本轮的最终充能发生在牌库耗尽或回绕时。</li>' +
      '<li><span class="k">散射</span> = 法杖基础散射 + 对应施法块内法术的散射修正；不包含投射物自身的散布角。</li>' +
      '<li>实际施放间隔最低按 1 帧（1/60 秒）计算；链锯的“把施放延迟设为 0”按顺序生效。</li>' +
      '<li>若一次施法没有生成任何投射物/静态投射物/材料，则该次施法不应用施放延迟，只应用充能时间。本模拟器按施法块中出现的法术类型判断，可能有少量近似。</li>' +
      '<li>法力：预载时按顺序扣蓝；蓝不足或使用次数为 0 时按“无效抽取”跳过（不消耗抽取数）；蓝耗为负的法术可回蓝；预载结束削去超出上限的部分。</li>' +
      '<li><span class="k">使用次数结算</span>：抽到时不立即扣次数，而是在本次施法的正常弃牌阶段结算。实用/其他类别总会尝试扣 1 次；其他类别只有在本次手牌中出现过投射物、静态投射物或材料法术时才会扣。始终施放副本直接抹消、不扣次数、不进入弃牌堆；刚耗尽次数（变为 0）的手牌也直接抹消，不进入弃牌堆。刷新环会绕过这套正常弃牌结算。</li>' +
      '<li><span class="k">使用次数修改</span>：右键任意法术打开详情，在“使用次数调整”里可将有限次数法术的起始剩余次数设为 0–上限；若该法术可被无限法术天赋影响，还可设为 ∞。修改按法术 ID 作用于当前法杖里的所有同名法术（填充槽与始终施放），不是只改当前这一张牌；0 次会按无效抽取跳过，∞ 表示模拟无限法术天赋生效且不消耗次数。加载法杖库/示例或清空法杖会恢复默认次数，撤销载入会恢复载入前的次数设置。</li>' +
      '</ul>' +
      '<h4>4. 高级法术与实现口径</h4>' +
      '<ul>' +
      '<li><b>已按游戏动作源码实现：</b>阿尔法/伽马/陶/缪/斐/西格玛/欧米伽/泽塔、法术复制、复制随机法术（含三次与三个随机）、随机法术/投射物/修正/静态投射物、追加触发/定时/失效触发、一分为多、穷尽施法、条件法术、刷新环，以及 25 个原生触发载荷（含远程施放、传送施放等实用类触发）与混沌魔法。</li>' +
      '<li><b>复制的调用口径：</b>目标是通过 action(rec) 直接执行，不进入手牌、不扣目标蓝耗、不直接扣目标使用次数；目标 action 自己的抽牌、触发载荷、牌区位移、时序与散射修改会真实发生。递归等级按 check_recursion（极限 2）；Mu/Phi/Sigma 保存并恢复施法延迟、充能与法力，Mu/Sigma 在有目标时会清除父级禁抽，Zeta 始终执行自身的一抽。Omega 在弃牌堆/牌库只跳过 RESET，在手牌跳过所有递归法术；复制随机法术只从牌库+弃牌堆选择，并在选中后直接扣除有限使用次数。</li>' +
      '<li><b>触发器与分裂：</b>追加触发会先调用扫到的修正，再按“目标 + 后续载荷”规则处理；目标有效时按目标 related_projectiles 的数量逐个生成触发投影体并各抽 1 张载荷，无载荷时则禁抽调用目标自身；两条分支都会扣除目标 1 次使用。一分为多按 D10/D3/D4/D2 的迭代极限与顶层时序回滚、顶层弃牌实现。穷尽施法只按它执行瞬间的牌库张数追加抽取。条件法术按 IF_ELSE/IF_END 扫描规则直接丢弃后续牌，再抽 1 张；周围敌人/投射物/生命比例和 IF_HALF 初值在“模拟环境”中设置。</li>' +
      '<li><b>刷新与随机：</b>刷新环重装牌库，连续施法会从新牌库继续；最终充能仍发生在牌库耗尽或回绕时，模拟器不再把刷新当作“跳过充能”。无限刷新循环会在施法/节点上限处截断。随机类法术按游戏源码做 1 次初选 + 最多 100 次重选，并在 101 次仍不可用时兜底调用最后一次选中的动作；随机数是模拟器种子流，不保证与游戏内按帧/牌区重新播种的具体选中序列一致。</li>' +
      '<li><b>仍由近似/战斗模型处理：</b>投射物实体行为（伤害、暴击、爆炸、材料、穿透、命中效果、状态、飞行时间、敌人/地形等）不在这棵预载树内精确模拟；部分动作内的附加副作用（如弹药形状类逐次扣蓝、除“法力转伤害”外的法力/生命变更、一分为多每次调用对伤害/爆炸半径/阵型度数的战场副作用、ALL_SPELLS 的全法术加载实体、NUKE_GIGA 与混沌魔法的爆炸实体）仍按数据或 DPS 近似。高级法术的调用、抽取、递归、禁抽、时序、使用次数与牌区变化按上述源码口径处理。</li>' +
      '</ul>' +
      '<h4>5. 未模拟</h4>' +
      '<ul>' +
      '<li>粒子碰撞、命中判定、暴击、伤害类型/抗性、材料反应、爆炸范围、投射物飞行时间、敌人与地形等战斗结果。</li>' +
      '<li>法杖等级/生成、法术商店、天赋、圣山等游戏进程内容；这些由“Noita 机制笔记”另行记录。次数设为 ∞ 只是直接模拟“无限法术”天赋对可受影响法术的结果，不检查天赋是否已获取。</li>' +
      '</ul>' +
      '<h4>6. 限制</h4>' +
      '<ul>' +
      '<li>节点上限 ' + Sim.CONFIG.maxNodes + '、施法上限 ' + Sim.CONFIG.maxCasts + '、嵌套深度上限 ' + Sim.CONFIG.maxDepth + '、每次施法回绕上限 ' + Sim.CONFIG.maxWrapsPerCast + '；超出会截断并提示。</li>' +
      '<li>随机/洗牌使用确定性种子（右侧“洗牌种子”），同种子结果可复现。</li>' +
      '</ul>' +
      '<h4>7. 法杖库</h4>' +
      '<p>顶栏「法杖库」打开的是一个独立注释界面，当前共 <b>' + WAND_BUILDS.length + '</b> 套：<b>' + WAND_CURATED.length + '</b> 套带精讲注释的成熟配方，以及 <b>' + WAND_FORMULAS.length + '</b> 条从中文 Wiki 页面 Wand / Wand2 模板自动整理的公式，覆盖输出、高伤、机动、传送、跃迁、机制与终局。左侧可按分类和「Wiki 来源」筛选，搜索支持页面名、法术名与关键词。点击条目会把配方与法杖数值<b>自动装填</b>到主界面，右侧显示来源、配方与 Wiki 说明；可关闭后查看装填结果，也可用「撤销载入」逐步恢复。自动整理条目附页面模板说明摘要；复杂公式可能触及施法/节点上限而被截断。装填会把所有法术的次数恢复默认，并在发生覆盖时提示；撤销载入会连同次数设置一起恢复。多数演示杖沿用 Wiki 的 5000 蓝 / 2500 回蓝数值，真实法杖请按自己的数值编辑。</p>' +
      '<h4>8. 数据与来源</h4>' +
      '<p>法术名称、描述、蓝耗、抽取数、施放延迟、充能延迟、图标等来自中文 Noita Wiki 的 <code>Module:DataQuery/Spells</code> 与汉化数据模块，快照日期 2026-12-21。高级法术的调用、递归、禁抽、触发载荷、追加触发、一分为多、条件与刷新口径直接依据本机 Noita 的 <code>data.wak</code> 解包脚本（<code>gun.lua</code> / <code>gun_actions.lua</code>）核对，而非仅依赖 Wiki 摘要；随机数序列仍由本模拟器的确定性种子驱动。特殊法杖预设的名称、数值和贴图来自中文 Wiki《法杖》《法杖生成》页面；随机等级型使用代表性示例值。法杖库的精讲配方与自动整理的 Wiki 公式来自本地 Wiki 页面快照，覆盖 40 余个攻略、法术、机制与结局页面；自动整理会过滤数值范围、施放数“任意”、空牌库和与精讲重复的模板，合并重复公式的来源。Wiki 内容遵循 CC BY-NC-SA 3.0；本项目仅用于个人学习与离线查阅。</p>' +
      '<h4>9. 多选、复制粘贴与删除</h4>' +
      '<ul>' +
      '<li>单击法术库或填充槽里的法术可选中一张；按住 Ctrl（Mac 为 ⌘）点击可加入或移除多选。点击其他法术只选中它，点击空白处、切换搜索/分类或按 Esc 取消选择。</li>' +
      '<li>Ctrl+C 复制所选法术；Ctrl+V 把复制内容追加到填充槽末尾并选中新卡。</li>' +
      '<li>选中填充槽中的法术后按 Delete 可批量删除；法术库是固定资料库，不能删除其中的选择，按 Delete 会提示。</li>' +
      '<li>从法术库复制时按法术库当前显示顺序粘贴；从填充槽复制时按槽位顺序粘贴。填充槽里的重复法术按实例分别复制。</li>' +
      '<li>剪贴板是当前页面内部状态：加载示例、法杖库配方或撤销载入会清空选择，但剪贴板保留；刷新页面后剪贴板清空。</li>' +
      '<li>输入框聚焦，或详情/规则弹窗、顶栏「法杖库」打开时，不拦截浏览器自带的 Ctrl+C/V 和 Delete；始终施放槽和预载树节点不参与多选。</li>' +
      '<li>填充槽面板的「清空槽」会同时清空填充槽与始终施放槽中的全部法术；顶栏「清空法杖」还会恢复使用次数默认值。</li>' +
      '</ul>' +
      '<h4>10. DPS 估算</h4>' +
      '<ul>' +
      '<li>法杖初始数值面板底部显示 DPS 估算。DPS = 本轮期望伤害 ÷ 本轮耗时；本轮耗时取右侧的「总耗时（至下次可施放）」，包含施放延迟与充能。点击「明细」可查看伤害类型与来源。</li>' +
      '<li>只统计当前模拟树中实际执行的投射物、静态投射物和有伤害的实用法术；投射修正与一分为多的伤害按同一施法块内的每颗投射物累加，始终施放也计入，复制体和随机法术按模拟树中的实际展开计入。储存载荷（如召唤空心蛋）不是自动触发的，不计入即时 DPS。</li>' +
      '<li>暴击按期望值计算：总暴击率≤100% 时为 1+4×暴击率，>100% 时为 5×暴击率（100% 暴击为 5 倍）。总暴击率来自该投射物自身的暴击率、同施法块内的暴击率修正，以及同块内有对应材料/轨迹时的状态暴击（潮湿/油污/染血/燃烧）。</li>' +
      '<li>不计算目标抗性、暴击抗性、爆炸范围与衰减、穿透/反弹/多段命中、持续每帧伤害、角色染血、天赋、额外修正和目标已有状态；默认单目标、全部投射物命中。穿透、链锯、光束等多段法术按数据中的单次伤害估算。</li>' +
      '<li>模拟每轮从满蓝开始；DPS 不判断连续多轮时蓝量或使用次数是否可持续，也不判断储存载荷被主动触发后的输出。模拟树被截断时，DPS 只能作为估算。</li>' +
      '</ul>' +
      '<h4>11. 牌库模型</h4>' +
      '<ul>' +
      '<li>右下工具栏「牌库模型」打开逐节点牌区快照。初始节点显示所有常规法术在牌库中的状态；始终施放来源单独列出。左侧按发生顺序列出预载树节点和阶段，并可用关键字、法术名或英文 ID 筛选；点选任意项会在右侧刷新牌库、手牌、弃牌堆三栏，保留卡牌顺序与当前剩余次数。</li>' +
      '<li>牌库模型标题下方同时展示当前一轮的预载逻辑图（与主界面同一批节点与连线）。点选左侧节点时，图中对应节点会以金色高亮；直接点击图中的节点也会反向选中左侧条目。内嵌图支持滚轮缩放、拖动平移、「适应」和「定位」；树很大且当前缩放极小时，从左侧选中节点会自动放大定位。阶段快照不对应树节点，选中阶段时会清除节点高亮，此时点击「定位」会提示不对应。</li>' +
      '<li>节点快照取该节点刚进入预载树时的状态（子节点尚未展开）；魔杖刷新节点显示其执行后的牌区状态。每次施法另有两个阶段快照：预载完成（弃牌前）与弃牌后。节点/阶段快照由模拟引擎直接记录，不是界面反推。</li>' +
      '<li>始终施放不占牌库；每次施法以副本进入手牌，正常弃牌时销毁且不消耗次数。第一次刷新环会把手牌、牌库与弃牌堆的牌按法术槽位顺序重装回牌库（乱序杖会再次洗牌）；刷新前的牌因此不会进入正常弃牌次数结算。</li>' +
      '</ul>' +
      '<h4>12. 特殊法杖预设</h4>' +
      '<ul>' +
      '<li>左上「法杖 · 初始数值」标题栏中的金色下拉框是特殊法杖预设，数据来自中文 Wiki《法杖》和《法杖生成》。选择后会更新法杖名称、可编辑初始数值与贴图；不会改动当前填充槽、始终施放、使用次数或种子。</li>' +
      '<li>具有独有属性的法杖，区间数值取区间中值；标注「随机等级型」的法杖在 Wiki 中只给出等级/生成方案，预设使用按等级整理的示例值，可应用后手动微调。维基容量和速度加成会显示在悬停说明中，但不参与当前模拟器（容量固定为 ∞，速度不参与伤害/抽取模拟）。</li>' +
      '<li>固定始终施放与固定法术顺序记录在预设数据中，并出现在下拉项说明里，但不会自动写入填充槽或始终施放槽。</li>' +
      '</ul>' +
      '</div>';
    el.modalFoot.innerHTML = '<button class="btn ghost" data-modal-close="1">知道了</button>';
    el.modalBackdrop.classList.remove("hidden");
    hideTooltip();
  }

  function closeModal() {
    el.modalBackdrop.classList.add("hidden");
    el.modal.classList.remove("deck-model-modal");
    state.deckModal.open = false;
    state.modalSpellId = null;
    state.modalSource = null;
    hideTooltip();
  }

  function bindModal() {
    el.modalBackdrop.addEventListener("click", function (e) {
      if (e.target === el.modalBackdrop) closeModal();
    });
    el.modalClose.addEventListener("click", closeModal);
    el.modalBody.addEventListener("click", function (e) {
      var treeNode = e.target.closest ? e.target.closest(".dm-tree-viewport .tree-node") : null;
      if (treeNode) {
        var idx = state.deckModal.nidToIndex[treeNode.dataset.nid];
        if (idx != null) selectDeckModalEvent(idx, { fromTree: true });
        return;
      }
      if (e.target.closest && e.target.closest("#dm-tree-fit")) {
        dmTreeFit();
        return;
      }
      if (e.target.closest && e.target.closest("#dm-tree-focus")) {
        dmTreeFocusSelected();
        return;
      }
      var btn = e.target.closest ? e.target.closest(".dm-node") : null;
      if (!btn) return;
      selectDeckModalEvent(Number(btn.dataset.deckIdx));
    });
    el.modalBody.addEventListener("input", handleDeckModalInput);
    el.modalFoot.addEventListener("click", function (e) {
      var action = e.target.closest ? e.target.closest("[data-modal-action]") : null;
      if (action) {
        var name = action.dataset.modalAction;
        var id = state.modalSpellId;
        var src = state.modalSource;
        if (name === "add-deck" && id) {
          addCardToDeck(id);
          closeModal();
          showToast("已加入法杖");
        } else if (name === "add-always" && id) {
          var ok = addAlwaysCast(id);
          closeModal();
          if (ok) showToast("已加入始终施放");
        } else if (name === "remove-deck" && src && src.source === "deck") {
          removeDeckAt(src.index);
          closeModal();
          showToast("已从法杖移除");
        } else if (name === "remove-always" && src && src.source === "always") {
          removeAlwaysAt(src.index);
          closeModal();
          showToast("已从始终施放移除");
        }
        return;
      }
      if (e.target.closest && e.target.closest("[data-modal-close]")) closeModal();
    });
  }

  // ---------------- wand library ----------------
  function wandCategories() {
    var out = ["全部"];
    WAND_CATEGORY_ORDER.forEach(function (cat) {
      if (WAND_BUILDS.some(function (b) { return b.category === cat; })) out.push(cat);
    });
    WAND_BUILDS.forEach(function (b) {
      if (out.indexOf(b.category) < 0) out.push(b.category);
    });
    return out;
  }

  function wandSourcePages() {
    var pages = [];
    var counts = {};
    WAND_BUILDS.forEach(function (b) {
      var touched = {};
      if (b.source && b.source.page) touched[b.source.page] = true;
      (b.refs || []).forEach(function (r) { if (r && r.page) touched[r.page] = true; });
      Object.keys(touched).forEach(function (p) {
        if (pages.indexOf(p) < 0) pages.push(p);
        counts[p] = (counts[p] || 0) + 1;
      });
    });
    pages.sort(function (a, b) { return a.localeCompare(b, "zh-CN"); });
    return { pages: pages, counts: counts };
  }

  function buildTouchesSource(build, page) {
    if (!page || page === "全部") return true;
    if (build.source && build.source.page === page) return true;
    return (build.refs || []).some(function (ref) { return ref && ref.page === page; });
  }

  function renderWandbookSources() {
    if (!el.wandbookSource) return;
    var info = wandSourcePages();
    var html = '<option value="全部">全部来源（' + WAND_BUILDS.length + '）</option>';
    info.pages.forEach(function (page) {
      html += '<option value="' + esc(page) + '">' + esc(page) + '（' + (info.counts[page] || 0) + '）</option>';
    });
    el.wandbookSource.innerHTML = html;
    el.wandbookSource.value = state.wandbook.sourcePage || "全部";
  }

  function difficultyDots(n) {
    n = clamp(Math.round(Number(n) || 1), 1, 5);
    var s = "";
    for (var i = 0; i < 5; i++) s += i < n ? "●" : "○";
    return s;
  }

  function wikiUrl(page) {
    return "https://noita.wiki.gg/zh/wiki/" + String(page || "").split("/").map(encodeURIComponent).join("/");
  }

  function wandBuildSearchText(build) {
    var parts = [build.id, build.name, build.subtitle, build.category, build.difficultyLabel, build.skin];
    (build.tags || []).forEach(function (t) { parts.push(t); });
    (build.keywords || []).forEach(function (t) { parts.push(t); });
    (build.deck || []).concat(build.alwaysCast || []).forEach(function (id) {
      var s = getSpell(id);
      if (s) parts.push(s.name, s.nameEn, s.id);
      else parts.push(id);
    });
    if (build.source) parts.push(build.source.page, build.source.section);
    (build.refs || []).forEach(function (r) { parts.push(r.page, r.section); });
    return parts.filter(Boolean).join(" ").toLowerCase();
  }

  function snapWandState() {
    return {
      wand: JSON.parse(JSON.stringify(state.wand)),
      deck: deckIds(),
      alwaysCast: state.alwaysCast.slice(),
      useOverrides: cloneUseOverrides(state.useOverrides),
      seed: state.seed,
      skinIndex: state.skinIndex,
      presetId: state.wandPresetId || null,
      autoFit: !!state.autoFit,
      view: { scale: state.view.scale, x: state.view.x, y: state.view.y }
    };
  }

  function restoreWandSnapshot(snap) {
    if (!snap) return;
    clearMultiSelection();
    state.wand = JSON.parse(JSON.stringify(snap.wand || state.wand));
    state.deck = (snap.deck || []).filter(function (id) { return !!getSpell(id); }).map(function (id) {
      return { uid: state.nextUid++, id: id };
    });
    state.alwaysCast = [null, null, null, null];
    (snap.alwaysCast || []).forEach(function (id, i) {
      if (i < 4 && id) state.alwaysCast[i] = id;
    });
    state.useOverrides = cloneUseOverrides(snap.useOverrides);
    state.seed = snap.seed == null ? 1337 : snap.seed;
    state.skinIndex = (typeof snap.skinIndex === "number" && WAND_SKINS[snap.skinIndex]) ? snap.skinIndex : 0;
    state.wandPresetId = (snap.presetId && WAND_PRESET_BY_ID[snap.presetId]) ? snap.presetId : null;
    state.autoFit = snap.autoFit !== false;
    state.view = (snap.view && typeof snap.view.scale === "number")
      ? { scale: snap.view.scale, x: snap.view.x, y: snap.view.y }
      : { scale: 1, x: 0, y: 0 };
    if (el.toggleAutoFit) el.toggleAutoFit.checked = state.autoFit;
    if (el.seedInput) el.seedInput.value = state.seed;
    syncInputsFromState();
    refreshLibraryUses();
    renderDeckAndAlways();
    updateNow();
  }

  function updateUndoButton() {
    if (!el.btnUndoLoad) return;
    var n = state.wandbook.undoStack.length;
    el.btnUndoLoad.classList.toggle("hidden", n === 0);
    el.btnUndoLoad.title = n > 0
      ? "撤销上一次从法杖库载入的法杖（可撤销 " + n + " 步）"
      : "撤销上一次从法杖库载入的法杖";
  }

  function pushUndoSnapshot() {
    state.wandbook.undoStack.push(snapWandState());
    if (state.wandbook.undoStack.length > 12) state.wandbook.undoStack.shift();
    updateUndoButton();
  }

  function clearUndoStack() {
    state.wandbook.undoStack = [];
    updateUndoButton();
  }

  function undoLastBuildLoad(closeLibrary) {
    if (!state.wandbook.undoStack.length) return;
    var snap = state.wandbook.undoStack.pop();
    restoreWandSnapshot(snap);
    updateUndoButton();
    if (closeLibrary && state.wandbook.open) closeWandbook();
    showToast("已撤销上一次载入");
  }

  function renderWandbookCats() {
    var cats = wandCategories();
    var counts = {};
    counts["全部"] = WAND_BUILDS.length;
    WAND_BUILDS.forEach(function (b) { counts[b.category] = (counts[b.category] || 0) + 1; });
    var html = "";
    cats.forEach(function (cat) {
      var active = state.wandbook.category === cat;
      html += '<button type="button" class="book-cat' + (active ? " active" : "") +
        '" data-category="' + esc(cat) + '" aria-pressed="' + (active ? "true" : "false") + '">' +
        esc(cat) + '<span>' + (counts[cat] || 0) + "</span></button>";
    });
    el.wandbookCats.innerHTML = html;
  }

  function renderWandbookList() {
    if (!el.wandbookList) return;
    var q = state.wandbook.query.trim().toLowerCase();
    var cat = state.wandbook.category;
    var page = state.wandbook.sourcePage || "全部";
    var hits = WAND_BUILDS.filter(function (b) {
      if (cat !== "全部" && b.category !== cat) return false;
      if (!buildTouchesSource(b, page)) return false;
      if (q && wandBuildSearchText(b).indexOf(q) < 0) return false;
      return true;
    });
    if (el.wandbookListCount) el.wandbookListCount.textContent = hits.length + " 套";
    if (!hits.length) {
      el.wandbookList.innerHTML = '<div class="book-list-empty">没有匹配的法杖。<br>试试清空搜索、切换分类或来源。</div>';
      return;
    }
    var html = "";
    hits.forEach(function (build) {
      var selected = state.wandbook.selectedId === build.id;
      var loaded = selected && state.wandbook.loadedAny;
      var catClass = WAND_CATEGORY_CLASS[build.category] || "";
      html += '<button type="button" class="book-item' + (selected ? " selected" : "") +
        '" data-build-id="' + esc(build.id) + '" title="' + esc(build.name + " · " + (build.source ? build.source.page : "")) + '">' +
        '<span class="book-item-thumb"><img src="assets/wands/' + esc(build.skin || "wand1.png") + '" alt=""></span>' +
        '<span class="book-item-main">' +
          '<span class="book-item-top"><span class="book-item-name">' + esc(build.name) + '</span>' +
          '<span class="book-item-cat ' + catClass + '">' + esc(build.category) + '</span></span>' +
          '<span class="book-item-sub">' + esc(build.subtitle || "") + '</span>' +
          '<span class="book-item-meta"><span class="difficulty">' + difficultyDots(build.difficulty) + '</span>' +
          '<span>' + esc(build.difficultyLabel || "") + '</span><span>' + build.deck.length + ' 法术</span>' +
          (loaded ? '<span class="loaded-dot">● 已装填</span>' : '') + '</span>' +
        '</span></button>';
    });
    el.wandbookList.innerHTML = html;
  }

  function buildFormulaChips(ids) {
    return (ids || []).map(function (id, index) {
      var spell = getSpell(id);
      if (!spell) {
        return '<span class="formula-chip"><span class="chip-name">' + esc(id) + '</span></span>';
      }
      var title = spell.name + " · " + spell.type + " · " + spell.mana + " 蓝" +
        (spell.uses == null ? "" : " · 使用次数 " + useCountText(spell));
      return '<span class="formula-chip ' + typeClass(spell.type) + '" title="' + esc(title) + '">' +
        '<span class="chip-index">' + (index + 1) + '</span>' +
        '<img src="assets/icons/' + spell.id + '.png" alt="">' +
        '<span class="chip-name">' + esc(spell.name) + '</span></span>';
    }).join("");
  }

  function renderWandbookSource(build) {
    var rows = [];
    function addSource(src) {
      if (!src || !src.page) return;
      var link = '<a href="' + esc(wikiUrl(src.page)) + '" target="_blank" rel="noreferrer noopener">' + esc(src.page) + '</a>';
      if (src.section) link += '<span class="source-sep">·</span>' + esc(src.section);
      rows.push(link);
    }
    addSource(build.source);
    (build.refs || []).forEach(addSource);
    if (!rows.length) return "";
    return '<div class="book-source"><span class="source-label">Wiki 来源 · 离线注释 · 2026-12-21 快照</span>' +
      rows.map(function (row) { return '<div>' + row + '</div>'; }).join("") +
      '<div>点击链接可打开中文 Noita Wiki（需要联网）；注释已内置在本程序中。</div></div>';
  }

  function renderWandbookEmpty() {
    el.wandbookNote.innerHTML =
      '<div class="book-empty">' +
        '<div class="book-empty-kicker">WAND FOUNDRY · WIKI FORMULAS</div>' +
        '<h2>从一套 Wiki 编杖公式开始</h2>' +
        '<p>这里收录了中文 Noita Wiki 的 <b>' + WAND_BUILDS.length + '</b> 套配方：<b>' + WAND_CURATED.length + '</b> 套带精讲注释的成熟配方，以及 <b>' + WAND_FORMULAS.length + '</b> 条从 Wiki 页面的 Wand / Wand2 模板自动整理的公式，覆盖输出、高伤、机动、传送、跃迁、机制与终局等页面。点击左侧任意一根法杖，它会被<b>立即装填到主界面</b>，右侧同时展开来源、配方和 Wiki 说明。</p>' +
        '<div class="book-empty-grid">' +
          '<div class="book-empty-card"><b>点击即装填</b><span>左侧条目就是载入按钮；不用先点“应用”。关闭本页即可在主界面看到对应的法杖与预载树。</span></div>' +
          '<div class="book-empty-card"><b>可继续编辑</b><span>载入只是把数值和法术写入当前法杖；之后仍可拖拽、增删、改数值，继续做自己的变体。</span></div>' +
          '<div class="book-empty-card"><b>撤销载入</b><span>每次载入都会压入撤销栈；顶栏出现“撤销载入”，可连续恢复到载入前的状态。</span></div>' +
          '<div class="book-empty-card"><b>可按来源筛选</b><span>左侧搜索支持法术名、关键词和 Wiki 页面名；“Wiki 来源”下拉框可按攻略/法术页面筛选；模板说明和模拟器提示会显示在右侧。</span></div>' +
        '</div>' +
        '<p>大多数示例沿用 Wiki 的 <b>5000 蓝 / 2500 回蓝</b>演示数值，方便完整展示配方；真实法杖请按自己的数值编辑。精讲配方有完整编杖思路；自动整理公式附页面说明摘要。高级配方需要稀有的高阶法术；“跃迁”配方中的相位跳动、世界坐标、CBC 与换位都不会被本模拟器物理模拟。</p>' +
        '<p>配方与结论按 2026-12-21 的中文 Wiki 页面快照整理。自动整理来源覆盖 40 余个攻略、法术、机制与结局页面；重复公式会合并来源，已有精讲配方优先，数值范围或施放数“任意”等不确定模板会被过滤。</p>' +
        '<p><b>术语速查：</b>蓝球 = 额外法力；红表 = 缩减存在时间；小传/大传 = 小传送弹/传送魔弹；零时 = 归零；交换者 = 移形换位；复制轨迹 = 轨迹拉帕；相位 = 相位弧度；Dn = 一分为多；CBC = 相机绑定组件（离相机太远的生物会被暂时删除）。</p>' +
      '</div>';
    el.wandbookNote.scrollTop = 0;
  }

  function renderWandbookNote() {
    var build = WAND_BUILD_BY_ID[state.wandbook.selectedId];
    if (!build) {
      renderWandbookEmpty();
      return;
    }
    var sim = state.simulation;
    var summaryLine = "已自动装填";
    if (sim && sim.summary) {
      summaryLine = sim.summary.castCount + " 次施法 · " + sim.summary.nodeCount + " 节点 · " +
        fmtSecFromSeconds(sim.summary.totalTimeSeconds, 2) +
        (sim.summary.truncated ? " · 已截断" : "");
    }
    var tags = (build.tags || []).map(function (t) {
      return '<span class="book-tag">' + esc(t) + '</span>';
    }).join("");
    var alwaysIds = (build.alwaysCast || []).filter(Boolean);
    var formula =
      '<div class="book-formula">' +
        '<div class="book-formula-head"><span>配方 · 从左到右</span><span>' + build.deck.length + ' 个法术</span></div>' +
        '<div class="formula-row">' + buildFormulaChips(build.deck) + '</div>' +
        (alwaysIds.length
          ? '<div class="book-formula-head" style="margin-top:9px;margin-bottom:6px"><span>始终施放</span><span>' + alwaysIds.length + ' 个</span></div>' +
            '<div class="formula-row">' + buildFormulaChips(alwaysIds) + '</div>'
          : "") +
        '<div class="formula-note">从左至右为牌库顺序；本程序容量为 ∞，原配方容量 ' + build.capacity + '。载入后可在主界面继续编辑全部数值与顺序。</div>' +
      '</div>';
    var hero =
      '<div class="book-hero">' +
        '<div class="book-hero-wand"><img src="assets/wands/' + esc(build.skin || "wand1.png") + '" alt=""></div>' +
        '<div class="book-hero-main">' +
          '<div class="book-hero-kicker">WAND FOUNDRY · ' + esc(build.category) + ' · ' + esc(build.difficultyLabel) + ' · 原容量 ' + build.capacity + '</div>' +
          '<h3>' + esc(build.name) + '</h3>' +
          '<p>' + esc(build.subtitle || "") + '</p>' +
          '<div class="book-tags">' + tags + '</div>' +
        '</div>' +
        '<div class="book-load"><b>● 已自动装填</b><small>' + esc(summaryLine) + '</small></div>' +
      '</div>';
    var notes = '<div class="book-notes">' + (build.notes || "") + '</div>';
    var source = renderWandbookSource(build);
    el.wandbookNote.innerHTML = hero + formula + notes + source;
    el.wandbookNote.scrollTop = 0;
  }

  function applyWandBuild(build) {
    if (!build) return false;
    var ids = (build.deck || []).concat((build.alwaysCast || []).filter(Boolean));
    var missing = ids.filter(function (id) { return !getSpell(id); });
    if (missing.length) {
      showToast("这个配方含有未收录的法术：" + missing.join("、"));
      return false;
    }
    var hadUseOverrides = Object.keys(state.useOverrides).length > 0;
    pushUndoSnapshot();
    var w = build.wand || {};
    state.wand = {
      name: w.name || build.name,
      shuffle: !!w.shuffle,
      spellsPerCast: Number(w.spellsPerCast) || 1,
      castDelay: Number(w.castDelay) || 0,
      rechargeTime: Number(w.rechargeTime) || 0,
      manaMax: Number(w.manaMax) || 0,
      manaCharge: Number(w.manaCharge) || 0,
      spread: Number(w.spread) || 0
    };
    state.wandPresetId = null;
    state.deck = (build.deck || []).map(function (id) {
      return { uid: state.nextUid++, id: id };
    });
    state.alwaysCast = [null, null, null, null];
    (build.alwaysCast || []).forEach(function (id, i) {
      if (i < 4 && id) state.alwaysCast[i] = id;
    });
    state.useOverrides = {};
    clearMultiSelection();
    state.seed = build.seed == null ? 1337 : build.seed;
    var skinIdx = WAND_SKINS.indexOf(build.skin || "");
    state.skinIndex = skinIdx >= 0 ? skinIdx : 0;
    state.autoFit = true;
    state.view = { scale: 1, x: 0, y: 0 };
    if (el.toggleAutoFit) el.toggleAutoFit.checked = true;
    if (el.seedInput) el.seedInput.value = state.seed;
    syncInputsFromState();
    refreshLibraryUses();
    renderDeckAndAlways();
    state.wandbook.selectedId = build.id;
    state.wandbook.loadedAny = true;
    updateNow();
    if (el.wandbookUndo) el.wandbookUndo.disabled = state.wandbook.undoStack.length === 0;
    if (el.wandbookCloseView) el.wandbookCloseView.textContent = "查看装填结果";
    renderWandbookList();
    renderWandbookNote();
    showToast("已装填：" + build.name + (hadUseOverrides ? "（法术次数已恢复默认）" : ""));
    return true;
  }

  function selectWandBuild(id) {
    var build = WAND_BUILD_BY_ID[id];
    if (!build) return;
    if (state.wandbook.selectedId === id && state.wandbook.loadedAny) {
      renderWandbookNote();
      return;
    }
    applyWandBuild(build);
  }

  function openWandbook() {
    if (state.wandbook.open) return;
    if (!WAND_BUILDS.length) {
      showToast("法杖库数据未加载");
      return;
    }
    if (!el.modalBackdrop.classList.contains("hidden")) closeModal();
    hideTooltip();
    clearDragState();
    state.wandbook.open = true;
    state.wandbook.selectedId = null;
    state.wandbook.category = "全部";
    state.wandbook.sourcePage = "全部";
    state.wandbook.query = "";
    state.wandbook.loadedAny = false;
    el.wandbookSearch.value = "";
    el.wandbookUndo.disabled = true;
    el.wandbookCloseView.textContent = "返回主界面";
    el.wandbookTotal.textContent = WAND_BUILDS.length + " 套";
    renderWandbookSources();
    renderWandbookCats();
    renderWandbookList();
    renderWandbookNote();
    el.wandbookBackdrop.classList.remove("hidden");
    var appRoot = document.getElementById("app");
    if (appRoot) appRoot.inert = true;
    setTimeout(function () {
      if (state.wandbook.open && el.wandbookSearch) el.wandbookSearch.focus();
    }, 40);
  }

  function closeWandbook() {
    if (!state.wandbook.open) return;
    el.wandbookBackdrop.classList.add("hidden");
    state.wandbook.open = false;
    state.wandbook.selectedId = null;
    state.wandbook.loadedAny = false;
    state.wandbook.query = "";
    state.wandbook.category = "全部";
    state.wandbook.sourcePage = "全部";
    el.wandbookSearch.value = "";
    if (el.wandbookSource) el.wandbookSource.value = "全部";
    el.wandbookUndo.disabled = true;
    el.wandbookCloseView.textContent = "返回主界面";
    hideTooltip();
    var appRoot = document.getElementById("app");
    if (appRoot) appRoot.inert = false;
    if (el.btnWandbook) el.btnWandbook.focus();
  }

  function bindWandbook() {
    el.wandbookBackdrop.addEventListener("click", function (e) {
      if (e.target === el.wandbookBackdrop) closeWandbook();
    });
    el.wandbookX.addEventListener("click", closeWandbook);
    el.wandbookCloseView.addEventListener("click", closeWandbook);
    el.wandbookUndo.addEventListener("click", function () {
      undoLastBuildLoad(true);
    });
    el.wandbookSearch.addEventListener("input", function () {
      state.wandbook.query = el.wandbookSearch.value || "";
      renderWandbookList();
      if (el.wandbookList) el.wandbookList.scrollTop = 0;
    });
    if (el.wandbookSource) {
      el.wandbookSource.addEventListener("change", function () {
        state.wandbook.sourcePage = el.wandbookSource.value || "全部";
        renderWandbookList();
        if (el.wandbookList) el.wandbookList.scrollTop = 0;
      });
    }
    el.wandbookCats.addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest(".book-cat") : null;
      if (!btn) return;
      state.wandbook.category = btn.dataset.category || "全部";
      renderWandbookCats();
      renderWandbookList();
      if (el.wandbookList) el.wandbookList.scrollTop = 0;
    });
    el.wandbookList.addEventListener("click", function (e) {
      var item = e.target.closest ? e.target.closest(".book-item") : null;
      if (!item) return;
      selectWandBuild(item.dataset.buildId);
    });
  }

  // ---------------- event wiring ----------------
  function bindTopbar() {
    el.btnHelp.addEventListener("click", openRulesModal);
    el.btnDemo.addEventListener("click", loadDemo);
    el.btnWandbook.addEventListener("click", openWandbook);
    el.btnUndoLoad.addEventListener("click", function () { undoLastBuildLoad(false); });
    el.btnClear.addEventListener("click", function () {
      if ((state.deck.length || state.alwaysCast.some(Boolean) || Object.keys(state.useOverrides).length) && !window.confirm("清空当前法杖的填充槽与始终施放，并恢复法术次数默认值？")) return;
      state.deck = [];
      state.alwaysCast = [null, null, null, null];
      state.useOverrides = {};
      clearMultiSelection();
      clearUndoStack();
      refreshLibraryUses();
      renderDeckAndAlways();
      updateNow();
      showToast("已清空法杖");
    });
    el.btnClearDeck.addEventListener("click", function () {
      if (!state.deck.length && !state.alwaysCast.some(Boolean)) return;
      state.deck = [];
      state.alwaysCast = [null, null, null, null];
      clearMultiSelection();
      renderDeck();
      renderAlways();
      updateNow();
      showToast("已清空填充槽与始终施放");
    });
  }

  function loadDemo() {
    var hasContent = state.deck.length || state.alwaysCast.some(Boolean) || Object.keys(state.useOverrides).length;
    if (hasContent && !window.confirm("加载示例法杖会替换当前填充槽、始终施放与基础数值，并恢复法术次数默认值，继续？")) return;
    clearUndoStack();
    state.useOverrides = {};
    clearMultiSelection();
    state.wand = {
      name: DEMO.name, shuffle: DEMO.shuffle, spellsPerCast: DEMO.spellsPerCast,
      castDelay: DEMO.castDelay, rechargeTime: DEMO.rechargeTime,
      manaMax: DEMO.manaMax, manaCharge: DEMO.manaCharge, spread: DEMO.spread
    };
    state.wandPresetId = null;
    state.alwaysCast = DEMO.alwaysCast.slice();
    state.seed = 1337;
    state.skinIndex = 0;
    state.view = { scale: 1, x: 0, y: 0 };
    state.autoFit = true;
    if (el.toggleAutoFit) el.toggleAutoFit.checked = true;
    if (el.seedInput) el.seedInput.value = 1337;
    state.deck = [];
    initDemoDeck();
    syncInputsFromState();
    refreshLibraryUses();
    renderDeckAndAlways();
    if (el.deckPanel) el.deckPanel.classList.remove("is-empty");
    scheduleUpdate();
    showToast("已加载示例法杖");
  }

  function bindLibrary() {
    el.spellSearch.addEventListener("input", function () {
      state.search = el.spellSearch.value || "";
      applyLibraryFilter();
    });
    el.spellGrid.addEventListener("dragstart", function (e) {
      var card = e.target.closest ? e.target.closest(".spell-card") : null;
      if (!card) return;
      setDragState(e, "library", card.dataset.id, null, card);
    });
    el.spellGrid.addEventListener("dragend", clearDragState);
    el.spellGrid.addEventListener("click", function (e) {
      var card = e.target.closest ? e.target.closest(".spell-card") : null;
      if (!card) return;
      if (e.ctrlKey || e.metaKey) {
        toggleMultiSelection("library", card.dataset.id);
      } else {
        selectSingleSpell("library", card.dataset.id);
      }
    });
    el.spellGrid.addEventListener("dblclick", function (e) {
      var card = e.target.closest ? e.target.closest(".spell-card") : null;
      if (!card) return;
      addCardToDeck(card.dataset.id);
      showToast("已加入法杖");
    });
    el.spellGrid.addEventListener("contextmenu", function (e) {
      var card = e.target.closest ? e.target.closest(".spell-card") : null;
      if (!card) return;
      e.preventDefault();
      openSpellModal(card.dataset.id, { source: "library" });
    });
  }

  function bindDeckEvents() {
    el.deckPanel.addEventListener("dragstart", function (e) {
      var slot = e.target.closest ? e.target.closest(".deck-slot") : null;
      if (slot) {
        var index = Number(slot.dataset.index);
        var card = state.deck[index];
        var id = card ? card.id : null;
        setDragState(e, "deck", id, index, slot);
      }
    });
    el.alwaysRow.addEventListener("dragstart", function (e) {
      var slot = e.target.closest ? e.target.closest(".always-slot.filled") : null;
      if (!slot) return;
      var i = Number(slot.dataset.index);
      setDragState(e, "always", state.alwaysCast[i], i, slot);
    });
    el.alwaysRow.addEventListener("dragend", clearDragState);
    el.deckPanel.addEventListener("dragend", clearDragState);

    el.deckPanel.addEventListener("dragover", function (e) {
      if (!state.drag) return;
      e.preventDefault();
      try { e.dataTransfer.dropEffect = state.drag.source === "library" ? "copy" : "move"; } catch (err) { /* noop */ }
      updateDeckDropHints(e);
    });
    el.deckPanel.addEventListener("drop", function (e) {
      if (!state.drag) return;
      e.preventDefault();
      e.stopPropagation();
      handleDeckDrop(e);
    });
    el.deckPanel.addEventListener("dragleave", function (e) {
      if (!el.deckPanel.contains(e.relatedTarget)) clearDropHints();
    });

    el.alwaysRow.addEventListener("dragover", function (e) {
      if (!state.drag) return;
      e.preventDefault();
      e.stopPropagation();
      var slot = e.target.closest ? e.target.closest(".always-slot") : null;
      clearDropHints();
      if (slot) slot.classList.add("drag-over");
    });
    el.alwaysRow.addEventListener("drop", function (e) {
      if (!state.drag) return;
      e.preventDefault();
      e.stopPropagation();
      handleAlwaysDrop(e);
    });
    el.alwaysRow.addEventListener("contextmenu", function (e) {
      var slot = e.target.closest ? e.target.closest(".always-slot") : null;
      if (!slot) return;
      e.preventDefault();
      var i = Number(slot.dataset.index);
      if (state.alwaysCast[i]) openSpellModal(state.alwaysCast[i], { source: "always", index: i });
    });
    el.alwaysRow.addEventListener("click", function (e) {
      var rm = e.target.closest ? e.target.closest(".mini-remove") : null;
      if (rm) {
        e.stopPropagation();
        var slot = rm.closest(".always-slot");
        if (slot) removeAlwaysAt(Number(slot.dataset.index));
        return;
      }
      var slotEl = e.target.closest ? e.target.closest(".always-slot") : null;
      if (!slotEl) return;
      var i = Number(slotEl.dataset.index);
      if (state.alwaysCast[i]) openSpellModal(state.alwaysCast[i], { source: "always", index: i });
    });

    el.deckPanel.addEventListener("click", function (e) {
      var rm = e.target.closest ? e.target.closest(".slot-remove") : null;
      if (rm) {
        e.stopPropagation();
        var slot = rm.closest(".deck-slot");
        if (slot) removeDeckAt(Number(slot.dataset.index));
        return;
      }
      var cardSlot = e.target.closest ? e.target.closest(".deck-slot") : null;
      if (!cardSlot) return;
      var idx = Number(cardSlot.dataset.index);
      var card = state.deck[idx];
      if (!card) return;
      if (e.ctrlKey || e.metaKey) {
        toggleMultiSelection("deck", card.uid);
      } else {
        selectSingleSpell("deck", card.uid);
      }
    });
    el.deckPanel.addEventListener("contextmenu", function (e) {
      var slot = e.target.closest ? e.target.closest(".deck-slot") : null;
      if (!slot) return;
      e.preventDefault();
      var idx = Number(slot.dataset.index);
      var card = state.deck[idx];
      if (card) openSpellModal(card.id, { source: "deck", index: idx });
    });
  }

  function bindFlowToolbar() {
    el.seedInput.addEventListener("change", function () {
      var v = Math.round(Number(el.seedInput.value));
      if (!isFinite(v)) v = 0;
      state.seed = Math.abs(v) % 2147483647;
      el.seedInput.value = state.seed;
      scheduleUpdate();
    });
    el.btnReroll.addEventListener("click", function () {
      state.seed = Math.floor(Math.random() * 2147483646) + 1;
      el.seedInput.value = state.seed;
      state.view = { scale: state.view.scale, x: state.view.x, y: state.view.y };
      scheduleUpdate();
      showToast("已重掷种子：" + state.seed);
    });
    if (el.btnDeckModel) el.btnDeckModel.addEventListener("click", openDeckModelModal);
  }

  function bindGlobal() {
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        if (state.wandbook.open) closeWandbook();
        else if (!el.modalBackdrop.classList.contains("hidden")) closeModal();
        else {
          clearDragState();
          clearMultiSelection();
        }
      }
    });
    document.addEventListener("keydown", handleSpellClipboardShortcut);
    document.addEventListener("keydown", handleSpellDeleteShortcut);
    document.addEventListener("click", function (e) {
      if (!isEditableTarget(e.target) && document.activeElement && isEditableTarget(document.activeElement)) {
        document.activeElement.blur();
      }
      if (!state.multiSelection.source) return;
      if (state.wandbook.open) return;
      if (el.modalBackdrop && !el.modalBackdrop.classList.contains("hidden")) return;
      var target = e.target;
      if (target && target.closest &&
          (target.closest(".spell-card") || target.closest(".deck-slot") || target.closest(".slot-remove"))) {
        return;
      }
      clearMultiSelection();
    });
    var resizeTimer = null;
    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        if (state.autoFit && state.flowBounds) fitView();
        if (state.deckModal.open) dmTreeFit();
      }, 120);
    });
    // Prevent accidental browser file-open when dropping outside the app zones.
    window.addEventListener("dragover", function (e) {
      if (state.drag) e.preventDefault();
    });
    window.addEventListener("drop", function (e) {
      if (state.drag) {
        e.preventDefault();
        clearDragState();
      }
    });
  }

  // ---------------- init ----------------
  function init() {
    el = {
      wandName: $("wand-name"),
      presetSelect: $("wand-preset-select"),
      wandShuffle: $("wand-shuffle"),
      wandSpellsPerCast: $("wand-spells-per-cast"),
      wandCastDelay: $("wand-cast-delay"),
      wandRecharge: $("wand-recharge"),
      wandManaMax: $("wand-mana-max"),
      wandManaCharge: $("wand-mana-charge"),
      wandSpread: $("wand-spread"),
      dpsPanel: $("dps-panel"),
      dpsValue: $("dps-value"),
      dpsBase: $("dps-base"),
      dpsRoundDamage: $("dps-round-damage"),
      dpsRoundTime: $("dps-round-time"),
      dpsCritFactor: $("dps-crit-factor"),
      dpsBadge: $("dps-badge"),
      btnDpsDetail: $("btn-dps-detail"),
      wandImage: $("wand-image"),
      wandSpriteWrap: $("wand-sprite-wrap"),
      btnSkin: $("btn-skin"),
      brandImage: document.querySelector(".brand-mark img"),
      alwaysRow: $("always-row"),
      deckPanel: $("deck-panel"),
      deckSlots: $("deck-slots"),
      deckCountPill: $("deck-count-pill"),
      deckDropTail: $("deck-drop-tail"),
      deckEmpty: $("deck-empty"),
      deckFooterOrder: $("deck-footer-order"),
      deckFooterShuffle: $("deck-footer-shuffle"),
      btnClearDeck: $("btn-clear-deck"),
      btnHelp: $("btn-help"),
      btnDemo: $("btn-demo"),
      btnClear: $("btn-clear"),
      btnWandbook: $("btn-wandbook"),
      btnUndoLoad: $("btn-undo-load"),
      resCastBase: $("res-cast-base"),
      resCastEff: $("res-cast-eff"),
      resCastSub: $("res-cast-sub"),
      resRechargeBase: $("res-recharge-base"),
      resRechargeEff: $("res-recharge-eff"),
      resRechargeSub: $("res-recharge-sub"),
      resSpreadBase: $("res-spread-base"),
      resSpreadEff: $("res-spread-eff"),
      resSpreadSub: $("res-spread-sub"),
      resManaBase: $("res-mana-base"),
      resManaChargeBase: $("res-manacharge-base"),
      resSpellsBase: $("res-spells-base"),
      resShuffleBase: $("res-shuffle-base"),
      resCapacitySub: $("res-capacity-sub"),
      envEnemyCount: $("env-enemy-count"),
      envProjectileCount: $("env-projectile-count"),
      envHpPct: $("env-hp-pct"),
      envIfHalf: $("env-if-half"),
      envOtherWands: $("env-other-wands"),
      envRandomUnlocked: $("env-random-unlocked"),
      envReset: $("env-reset"),
      resultAlert: $("result-alert"),
      sumCasts: $("sum-casts"),
      sumTime: $("sum-time"),
      sumManaCost: $("sum-mana-cost"),
      sumMinMana: $("sum-min-mana"),
      sumSkipped: $("sum-skipped"),
      sumNodes: $("sum-nodes"),
      spellSearch: $("spell-search"),
      typeTabs: $("type-tabs"),
      spellGrid: $("spell-grid"),
      libraryCountPill: $("library-count-pill"),
      flowPanel: $("flow-panel"),
      flowViewport: $("flow-viewport"),
      flowWorld: $("flow-world"),
      flowEdges: $("flow-edges"),
      flowNodes: $("flow-nodes"),
      flowEmpty: $("flow-empty"),
      flowWarning: $("flow-warning"),
      flowRoundTag: $("flow-round-tag"),
      flowCastPill: $("flow-cast-pill"),
      flowNodePill: $("flow-node-pill"),
      flowTimePill: $("flow-time-pill"),
      flowEmpty: $("flow-empty"),
      btnZoomIn: $("btn-zoom-in"),
      btnZoomOut: $("btn-zoom-out"),
      btnFit: $("btn-fit"),
      zoomReadout: $("zoom-readout"),
      toggleAutoFit: $("toggle-autofit"),
      toggleNames: $("toggle-names"),
      seedInput: $("seed-input"),
      btnReroll: $("btn-reroll"),
      btnDeckModel: $("btn-deck-model"),
      flowLegend: document.querySelector(".flow-legend"),
      tooltip: $("tooltip"),
      toast: $("toast"),
      modalBackdrop: $("modal-backdrop"),
      modalClose: $("modal-close"),
      modalHead: $("modal-head"),
      modalBody: $("modal-body"),
      modalFoot: $("modal-foot"),
      modal: document.querySelector(".modal"),
      wandbookBackdrop: $("wandbook-backdrop"),
      wandbookTotal: $("wandbook-total"),
      wandbookUndo: $("wandbook-undo"),
      wandbookCloseView: $("wandbook-close-view"),
      wandbookX: $("wandbook-x"),
      wandbookSearch: $("wandbook-search"),
      wandbookSource: $("wandbook-source"),
      wandbookCats: $("wandbook-cats"),
      wandbookList: $("wandbook-list"),
      wandbookListCount: $("wandbook-list-count"),
      wandbookNote: $("wandbook-note")
    };

    buildPresetOptions();
    state.deck = [];
    initDemoDeck();
    syncInputsFromState();
    buildLibrary();
    renderDeckAndAlways();
    bindBaseInputs();
    bindDpsPanel();
    bindEnvControls();
    syncEnvInputs();
    bindTopbar();
    bindLibrary();
    bindDeckEvents();
    bindFlowToolbar();
    bindFlowInteractions();
    bindModal();
    bindUseEditor();
    bindWandbook();
    bindGlobal();
    if (el.toggleAutoFit) el.toggleAutoFit.checked = state.autoFit;
    if (el.toggleNames) el.toggleNames.checked = state.showNames;
    if (el.seedInput) el.seedInput.value = state.seed;
    updateUndoButton();
    updateNow();
    window.__NOITA_APP__ = {
      state: state,
      refreshSimulation: refreshSimulation,
      renderFlow: renderFlow,
      fitView: fitView,
      openWandbook: openWandbook,
      closeWandbook: closeWandbook,
      selectWandBuild: selectWandBuild,
      undoLastBuildLoad: undoLastBuildLoad,
      openDpsModal: openDpsModal,
      openDeckModelModal: openDeckModelModal
    };
    window.addEventListener("load", function () {
      setTimeout(function () { if (state.autoFit) fitView(); }, 250);
    });
    // Layout can settle after fonts/images or after the browser finishes its first
    // grid pass. Keep the initial view adapted until the user takes control.
    if (window.ResizeObserver) {
      try {
        var ro = new ResizeObserver(function () {
          if (state.autoFit && state.flowBounds) requestAnimationFrame(function () { fitView(); });
        });
        ro.observe(el.flowViewport);
      } catch (err) { /* noop */ }
    }
    setTimeout(function () { if (state.autoFit) fitView(); }, 700);
    setTimeout(function () { if (state.autoFit) fitView(); }, 1600);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
