/* Validation for the DPS estimator. Run: node tests/dps-test.js */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');
const appDir = path.resolve(__dirname, '..');

const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(appDir, 'data', 'spells-data.js'), 'utf8'), sandbox);
const Sim = require(path.join(appDir, 'simulator.js'));
Sim.init(sandbox.window.NOITA_SPELL_DATA);
const Dps = require(path.join(appDir, 'dps.js'));

function near(actual, expected, message, eps) {
  const tolerance = eps == null ? 1e-7 : eps;
  assert.ok(actual != null && Math.abs(actual - expected) <= tolerance,
    (message || 'value') + ': expected ' + expected + ', got ' + actual);
}
function run(name, wandOverrides, deck, alwaysCast, useOverrides, seed) {
  const wand = Object.assign({
    name: 'test', shuffle: false, castDelay: 0.17, rechargeTime: 0.33,
    manaMax: 5000, manaCharge: 2500, spread: 0
  }, wandOverrides || {});
  const result = Sim.simulateRound({
    wand,
    deck: deck || [],
    alwaysCast: alwaysCast || [],
    useOverrides: useOverrides || {},
    seed: seed == null ? 1337 : seed
  });
  const dps = Dps.calculate(result, { getSpell: Sim.getSpell });
  return { result, dps, name };
}

// Crit formula: 5x crit damage, overflow adds 5x per 100% above 100%.
near(Dps.critMultiplierFromPercent(0), 1, 'crit 0%');
near(Dps.critMultiplierFromPercent(5), 1.2, 'crit 5%');
near(Dps.critMultiplierFromPercent(100), 5, 'crit 100%');
near(Dps.critMultiplierFromPercent(110), 5.5, 'crit 110%');
near(Dps.critMultiplierFromPercent(300), 15, 'crit 300%');

// Single Spark Bolt: 3 impact, 5% crit, time 0.3333s (recharge).
{
  const { dps } = run('single spark', { castDelay: 0.16666666666667, rechargeTime: 0.33333333333333 }, ['LIGHT_BULLET']);
  near(dps.totalBaseDamage, 3, 'spark base damage');
  near(dps.totalExpectedDamage, 3.6, 'spark expected damage');
  near(dps.baseDps, 9, 'spark base DPS');
  near(dps.expectedDps, 10.8, 'spark expected DPS');
  near(dps.critFactor, 1.2, 'spark crit factor');
  assert.strictEqual(dps.sources.length, 1);
  assert.strictEqual(dps.sources[0].projectiles, 1);
  assert.ok(!dps.truncated && !dps.incomplete);
}

// Damage Plus applies to each projectile in the cast block.
{
  const { dps } = run('burst four', { castDelay: 0.16666666666667, rechargeTime: 0.33333333333333 },
    ['BURST_4', 'DAMAGE', 'LIGHT_BULLET', 'LIGHT_BULLET', 'LIGHT_BULLET', 'LIGHT_BULLET']);
  near(dps.totalBaseDamage, 52, 'four sparks with damage plus: base');
  near(dps.totalExpectedDamage, 62.4, 'four sparks with damage plus: expected');
  near(dps.expectedDps, 62.4 / 0.45, 'four sparks with damage plus: DPS');
  assert.strictEqual(dps.sources.length, 4);
  dps.sources.forEach(s => near(s.baseDamagePerProjectile, 13, 'each spark gets +10'));
  near(dps.critFactor, 1.2, 'four sparks crit factor');
}

// Magic arrow (10 damage, 5% crit) + seven Critical Plus = 110% crit = 5.5x.
{
  const { dps } = run('crit overflow', { spellsPerCast: 8, castDelay: 0.16666666666667, rechargeTime: 0.33333333333333 },
    ['BULLET', 'CRITICAL_HIT', 'CRITICAL_HIT', 'CRITICAL_HIT', 'CRITICAL_HIT', 'CRITICAL_HIT', 'CRITICAL_HIT', 'CRITICAL_HIT']);
  near(dps.totalBaseDamage, 10, 'crit overflow: base');
  near(dps.totalExpectedDamage, 55, 'crit overflow: expected');
  near(dps.critFactor, 5.5, 'crit overflow: factor');
  assert.strictEqual(dps.sources.length, 1);
  near(dps.sources[0].critChancePercent, 110, 'crit overflow: crit chance');
  near(dps.expectedDps, 165, 'crit overflow: DPS');
}

// Conditional status crit: only counts when the same block has the matching status source.
{
  const { dps } = run('wet crit', { spellsPerCast: 3, castDelay: 0.16666666666667, rechargeTime: 0.33333333333333 },
    ['BULLET', 'HITFX_CRITICAL_WATER', 'MATERIAL_WATER']);
  near(dps.totalExpectedDamage, 52.5, 'water status crit: expected');
  near(dps.critFactor, 5.25, 'water status crit: factor');
  near(dps.sources[0].critChancePercent, 105, 'water status crit: 5 + 100');
  assert.strictEqual(dps.statusCritApplied, true);
  assert.ok(dps.notes.some(n => n.indexOf('状态暴击') >= 0));

  const noWater = run('without water', { spellsPerCast: 2, castDelay: 0.16666666666667, rechargeTime: 0.33333333333333 },
    ['BULLET', 'HITFX_CRITICAL_WATER']);
  near(noWater.dps.totalExpectedDamage, 12, 'status crit needs status source');
  near(noWater.dps.critFactor, 1.2, 'status crit absent: base crit only');
  assert.strictEqual(noWater.dps.statusCritApplied, false);
}

// Modifiers in always-cast participate in the same cast block.
{
  const { dps } = run('always damage', { castDelay: 0.16666666666667, rechargeTime: 0.33333333333333 },
    ['BULLET'], ['DAMAGE']);
  near(dps.totalBaseDamage, 20, 'always Damage Plus: base');
  near(dps.totalExpectedDamage, 24, 'always Damage Plus: expected');
  near(dps.critFactor, 1.2, 'always Damage Plus: crit');
}

// A single spell with projectileCount > 1 contributes all of its projectiles.
{
  const { dps } = run('buckshot count', { castDelay: 0.16666666666667, rechargeTime: 0.33333333333333 }, ['BUCKSHOT']);
  near(dps.totalBaseDamage, 3 * 4.625, 'BUCKSHOT: 3 projectiles');
  near(dps.totalExpectedDamage, 3 * 4.625, 'BUCKSHOT: no crit');
  assert.strictEqual(dps.sources.length, 1);
  assert.strictEqual(dps.sources[0].projectiles, 3);
}

// Stored payload (Hollow Egg) is not part of immediate DPS.
{
  const { result, dps } = run('stored egg', {}, ['SUMMON_HOLLOW_EGG', 'BULLET']);
  near(dps.totalBaseDamage, 12.5, 'hollow egg direct damage only');
  near(dps.totalExpectedDamage, 12.5, 'stored bullet excluded');
  assert.strictEqual(dps.storedPayloadSkipped, true);
  assert.strictEqual(dps.sources.length, 1);
  assert.strictEqual(dps.sources[0].spellId, 'SUMMON_HOLLOW_EGG');
  assert.ok(result.summary.totalTimeSeconds > 0);
  assert.ok(dps.notes.some(n => n.indexOf('储存载荷') >= 0));
}

// No deck: placeholder state, not a zero-DPS cast.
{
  const { dps } = run('empty', {}, []);
  assert.strictEqual(dps.hasCasts, false);
  assert.strictEqual(dps.expectedDps, null);
  assert.strictEqual(dps.baseDps, null);
  assert.strictEqual(dps.totalExpectedDamage, 0);
}

console.log('OK: DPS estimator covers base damage, per-projectile modifiers, crit overflow, status crit, always-cast, projectile count, stored payloads, and empty wands.');
