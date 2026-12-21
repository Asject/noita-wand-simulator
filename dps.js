/*
 * Noita 法杖模拟器 - DPS 估算
 *
 * 按当前一轮模拟树估算 damage per second：
 *   DPS = 本轮期望伤害 / 本轮耗时
 *
 * 约定：
 * - 只统计模拟树中实际出现的施法节点（含多重施放、触发载荷、复制、始终施放）；
 *   储存载荷（空心蛋）不是自动触发的，不计入即时 DPS。
 * - 投射修正/一分为多的伤害和暴击率按同一施法块内的每颗投射物生效。
 * - 暴击按 Wiki 规则做期望值：<=100% 时 1 + 4×暴击率，
 *   >100% 时 5×暴击率（100% 暴击为 5 倍）。
 * - 状态暴击只在本施法块内存在对应材料/轨迹时计入。
 * - 不计算目标抗性、暴击抗性、爆炸范围/衰减、穿透/反弹多段命中、
 *   持续每帧伤害、天赋/角色状态与储存载荷。
 */
(function (root, factory) {
  var api = factory(root);
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.NoitaDps = api;
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  // 状态暴击修正：每个这样的修正在对应状态存在时给同块每颗投射物 +100% 暴击率。
  var STATUS_CRIT = {
    HITFX_CRITICAL_WATER: "water",
    HITFX_CRITICAL_OIL: "oil",
    HITFX_CRITICAL_BLOOD: "blood",
    HITFX_BURNING_CRITICAL_HIT: "burning"
  };

  var DAMAGE_TYPE_LABEL = {
    impact: "投射物",
    explosion: "爆炸",
    fire: "火焰",
    ice: "冰冻",
    electric: "雷电",
    drill: "穿凿",
    slice: "切割",
    melee: "近战",
    holy: "神圣"
  };

  function num(v) {
    var n = Number(v);
    return isFinite(n) ? n : 0;
  }

  function isStoredBlock(block) {
    return !!(block && block.isPayload && block.triggerNode &&
      block.triggerNode.cls && block.triggerNode.cls.triggerKind === "stored");
  }

  // 读取法术的伤害向量。治疗不是 DPS 伤害，直接排除。
  function spellDamage(spell) {
    var out = {};
    if (!spell || !spell.damage || typeof spell.damage !== "object") return out;
    Object.keys(spell.damage).forEach(function (key) {
      if (key === "healing") return;
      var v = Number(spell.damage[key]);
      if (isFinite(v) && v !== 0) out[key] = v;
    });
    return out;
  }

  function cloneDamage(src) {
    var out = {};
    Object.keys(src || {}).forEach(function (k) { out[k] = src[k]; });
    return out;
  }

  function addDamage(target, src, factor) {
    var f = factor == null ? 1 : factor;
    Object.keys(src || {}).forEach(function (k) {
      target[k] = (target[k] || 0) + (Number(src[k]) || 0) * f;
    });
  }

  // 投射物 / 静态投射物，以及有实际伤害的实用法术（例如 X 射线）。
  function isSourceSpell(spell) {
    if (!spell) return false;
    if (spell.type === "投射物" || spell.type === "静态投射物") return true;
    if (spell.type === "实用" && num(spell.projectileCount) > 0) {
      return Object.keys(spellDamage(spell)).length > 0;
    }
    return false;
  }

  // 投射修正，以及一分为多（其数据带每颗投射物的负伤害修正）。
  function isModifierSpell(spell) {
    if (!spell) return false;
    return spell.type === "投射修正" || /^DIVIDE_/.test(spell.id || "");
  }

  function projectileCount(spell) {
    return Math.max(1, Math.round(num(spell && spell.projectileCount) || 1));
  }

  function addStatusFromSpell(spell, statuses) {
    if (!spell) return;
    var id = spell.id || "";
    var type = spell.type || "";
    if (type !== "材料" && type !== "静态投射物" && !/(?:^|_)TRAIL$/.test(id)) return;
    if (/WATER/.test(id)) statuses.water = true;
    if (/OIL/.test(id)) statuses.oil = true;
    if (/BLOOD/.test(id)) statuses.blood = true;
    if (/FIRE|BURN/.test(id)) statuses.burning = true;
  }

  // 暴击期望倍率。Wiki：基础暴击伤害 5 倍；超过 100% 后每 1% 再多 5%。
  function critMultiplierFromPercent(percent) {
    var p = Math.max(0, num(percent)) / 100;
    if (p <= 0) return 1;
    if (p <= 1) return 1 + 4 * p;
    return 5 * p;
  }

  function damageSum(vec) {
    var sum = 0;
    Object.keys(vec || {}).forEach(function (k) {
      sum += Math.max(0, num(vec[k]));
    });
    return sum;
  }

  function clampedDamage(vec) {
    var out = {};
    Object.keys(vec || {}).forEach(function (k) {
      var v = Math.max(0, num(vec[k]));
      if (v !== 0) out[k] = v;
    });
    return out;
  }

  /**
   * @param {object} result  simulateRound() 的返回值
   * @param {object} [options] { getSpell: function(id) }
   */
  function calculate(result, options) {
    options = options || {};
    var getSpell = options.getSpell;
    if (!getSpell) {
      var sim = options.simulator || root.NoitaSimulator;
      if (sim && sim.getSpell) getSpell = function (id) { return sim.getSpell(id); };
    }

    var summary = (result && result.summary) || {};
    var casts = result && Array.isArray(result.casts) ? result.casts : [];
    var castCount = casts.length || num(summary.castCount);
    var timeSeconds = num(summary.totalTimeSeconds);

    var groups = new Map();
    var storedPayloadSkipped = false;

    function groupFor(node) {
      if (!node || !node.block) return null;
      var key = node.block;
      if (!groups.has(key)) {
        groups.set(key, {
          block: key,
          nodes: []
        });
      }
      return groups.get(key);
    }

    function walk(node, storedAncestor, castNode) {
      if (!node) return;
      var stored = storedAncestor || isStoredBlock(node.block);
      if (stored) {
        storedPayloadSkipped = true;
        return;
      }
      if (node.kind === "cast") castNode = node;
      if (node.kind === "spell") {
        var spell = node.spell;
        if (!spell && getSpell && node.spellId) spell = getSpell(node.spellId);
        if (spell) {
          var group = groupFor(node);
          if (group) group.nodes.push({ node: node, spell: spell, castIndex: castNode ? castNode.index : null });
        }
      }
      var children = node.children || [];
      for (var i = 0; i < children.length; i++) walk(children[i], false, castNode);
    }

    if (result && result.root) walk(result.root, false, null);

    var totalBase = 0;
    var totalExpected = 0;
    var directBase = 0;
    var directExpected = 0;
    var payloadBase = 0;
    var payloadExpected = 0;
    var byTypeBase = {};
    var byTypeExpected = {};
    var sources = [];
    var statusCritApplied = false;

    groups.forEach(function (group) {
      var block = group.block;
      var blockSources = [];
      var blockModifiers = [];
      var blockNodes = [];
      var statuses = {};

      group.nodes.forEach(function (entry) {
        var spell = entry.spell;
        addStatusFromSpell(spell, statuses);
        blockNodes.push(entry);
        if (isSourceSpell(spell)) blockSources.push(entry);
        if (isModifierSpell(spell)) blockModifiers.push(entry);
      });

      if (!blockSources.length) return;

      var modifierDamage = {};
      var modifierCrit = 0;
      var statusCritBonus = 0;
      var statusCritHits = 0;
      blockModifiers.forEach(function (entry) {
        var spell = entry.spell;
        addDamage(modifierDamage, spellDamage(spell), 1);
        modifierCrit += num(spell.crit);
        var status = STATUS_CRIT[spell.id];
        if (status && statuses[status]) {
          statusCritBonus += 100;
          statusCritHits++;
        }
      });
      if (statusCritHits > 0) statusCritApplied = true;

      var blockIsPayload = !!block.isPayload;
      blockSources.forEach(function (entry) {
        var spell = entry.spell;
        var sourceDamage = spellDamage(spell);
        var perProjectile = cloneDamage(sourceDamage);
        addDamage(perProjectile, modifierDamage, 1);
        perProjectile = clampedDamage(perProjectile);
        var projectiles = projectileCount(spell);

        var critChancePercent = Math.max(0, num(spell.crit) + modifierCrit + statusCritBonus);
        var critFactor = critMultiplierFromPercent(critChancePercent);
        var basePerProjectile = damageSum(perProjectile);
        var expectedPerProjectile = basePerProjectile * critFactor;
        var baseTotal = basePerProjectile * projectiles;
        var expectedTotal = expectedPerProjectile * projectiles;

        totalBase += baseTotal;
        totalExpected += expectedTotal;
        if (blockIsPayload) {
          payloadBase += baseTotal;
          payloadExpected += expectedTotal;
        } else {
          directBase += baseTotal;
          directExpected += expectedTotal;
        }
        Object.keys(perProjectile).forEach(function (type) {
          byTypeBase[type] = (byTypeBase[type] || 0) + perProjectile[type] * projectiles;
          byTypeExpected[type] = (byTypeExpected[type] || 0) + perProjectile[type] * projectiles * critFactor;
        });

        sources.push({
          name: spell.name || spell.nameEn || spell.id,
          spellId: spell.id,
          type: spell.type,
          blockId: block.id,
          isPayload: blockIsPayload,
          triggerKind: block.triggerNode && block.triggerNode.cls ? (block.triggerNode.cls.triggerKind || null) : null,
          castIndex: entry.castIndex,
          projectiles: projectiles,
          baseDamagePerProjectile: basePerProjectile,
          baseDamage: baseTotal,
          expectedDamage: expectedTotal,
          critChancePercent: critChancePercent,
          critFactor: critFactor,
          statusCritBonus: statusCritBonus,
          statusCritApplied: statusCritHits > 0,
          statuses: Object.keys(statuses)
        });
      });
    });

    var critFactor = totalBase > 0 ? totalExpected / totalBase : 1;
    var baseDps = timeSeconds > 0 && castCount > 0 ? totalBase / timeSeconds : null;
    var expectedDps = timeSeconds > 0 && castCount > 0 ? totalExpected / timeSeconds : null;
    var notes = [];
    if (!castCount) notes.push("当前没有可用施法。");
    if (summary.truncated) notes.push("本轮模拟树已截断，DPS 只按已展开的节点计算。");
    else if (summary.roundComplete === false) notes.push("本轮未能完整结束，DPS 按当前模拟进度估算。");
    if (storedPayloadSkipped) notes.push("储存载荷（如空心蛋）不是自动触发的，未计入即时 DPS。");
    if (statusCritApplied) notes.push("已按同施法块内的材料/轨迹计入状态暴击。");

    return {
      ok: true,
      castCount: castCount,
      timeSeconds: timeSeconds,
      totalBaseDamage: totalBase,
      totalExpectedDamage: totalExpected,
      baseDps: baseDps,
      expectedDps: expectedDps,
      critFactor: critFactor,
      directBaseDamage: directBase,
      directExpectedDamage: directExpected,
      payloadBaseDamage: payloadBase,
      payloadExpectedDamage: payloadExpected,
      byTypeBase: byTypeBase,
      byTypeExpected: byTypeExpected,
      sources: sources,
      storedPayloadSkipped: storedPayloadSkipped,
      statusCritApplied: statusCritApplied,
      truncated: summary.truncated || null,
      incomplete: summary.roundComplete === false,
      hasCasts: castCount > 0,
      hasDamage: totalExpected > 0,
      perCastBaseDamage: castCount > 0 ? totalBase / castCount : null,
      perCastExpectedDamage: castCount > 0 ? totalExpected / castCount : null,
      notes: notes
    };
  }

  return {
    calculate: calculate,
    critMultiplierFromPercent: critMultiplierFromPercent,
    STATUS_CRIT: STATUS_CRIT,
    DAMAGE_TYPE_LABEL: DAMAGE_TYPE_LABEL
  };
});
