/* Validation smoke test for the bulk Wiki formulas. Run: node tests/wand-formula-test.js */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');
const appDir = path.resolve(__dirname, '..');

const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(appDir, 'data', 'spells-data.js'), 'utf8'), sandbox);
vm.runInNewContext(fs.readFileSync(path.join(appDir, 'data', 'wand-library.js'), 'utf8'), sandbox);
vm.runInNewContext(fs.readFileSync(path.join(appDir, 'data', 'wand-wiki-formulas.js'), 'utf8'), sandbox);
const Sim = require(path.join(appDir, 'simulator.js'));
Sim.init(sandbox.window.NOITA_SPELL_DATA);
const Dps = require(path.join(appDir, 'dps.js'));

const curated = sandbox.window.NOITA_WAND_LIBRARY || [];
const formulas = sandbox.window.NOITA_WAND_FORMULAS || [];
assert.strictEqual(formulas.length, 417, 'expected 417 auto-imported Wiki formulas');
assert.ok(curated.length === 10, 'curated library should still have 10 entries');

const curatedKeys = new Set(curated.map(b => (b.deck || []).join(',') + '|' + (b.alwaysCast || []).filter(Boolean).join(',')));
const allIds = new Set();
const names = new Set();
const combinedNames = new Set(curated.map(b => b.name));
const pages = new Set();
let truncated = 0;
let resetLoopTruncated = 0;
// These nine pre-existing giant formulas exceed the node limit even without a
// Wand Refresh loop.  All other truncating formulas must contain RESET, since
// held-fire refresh loops now continue until the cast/node cap.
const knownGiant = new Set([
  'wiki-formula-057', 'wiki-formula-070', 'wiki-formula-071',
  'wiki-formula-318', 'wiki-formula-321', 'wiki-formula-352',
  'wiki-formula-353', 'wiki-formula-369', 'wiki-formula-370'
]);
for (const b of formulas) {
  assert.strictEqual(b.origin, 'wiki-formula', 'origin: ' + b.id);
  assert.ok(b.id && !allIds.has(b.id), 'unique id: ' + b.id);
  allIds.add(b.id);
  assert.ok(b.name && !names.has(b.name), 'unique name: ' + b.name);
  names.add(b.name);
  assert.ok(!combinedNames.has(b.name), 'name should not collide with a curated entry: ' + b.name);
  combinedNames.add(b.name);
  assert.ok(b.name.length <= 60, 'sane name length: ' + b.id);
  assert.ok(b.subtitle && b.category && b.difficultyLabel, 'basic fields: ' + b.id);
  assert.ok(b.notes && b.notes.length >= 250, 'notes generated: ' + b.id);
  assert.ok(b.notes.indexOf('Wiki 公式自动整理') >= 0, 'auto note marker: ' + b.id);
  assert.ok(b.source && b.source.page && b.source.section, 'source page/section: ' + b.id);
  assert.ok(!/示例 \d+：$/.test(b.source.section), 'empty example titles should be cleaned: ' + b.id);
  assert.ok(Array.isArray(b.deck) && b.deck.length > 0, 'deck: ' + b.id);
  assert.ok(Array.isArray(b.alwaysCast), 'alwaysCast array: ' + b.id);
  assert.ok(Array.isArray(b.tags) && b.tags.length > 0, 'tags: ' + b.id);
  assert.ok(Array.isArray(b.keywords) && b.keywords.length > 0, 'keywords: ' + b.id);
  assert.ok(Number.isFinite(b.capacity) && b.capacity >= b.deck.length, 'capacity: ' + b.id);
  pages.add(b.source.page);
  for (const ref of b.refs || []) {
    assert.ok(ref.page && ref.section, 'ref fields: ' + b.id);
    pages.add(ref.page);
  }
  const key = b.deck.join(',') + '|' + b.alwaysCast.filter(Boolean).join(',');
  assert.ok(!curatedKeys.has(key), 'should not duplicate a curated recipe: ' + b.id);
  const missing = b.deck.concat(b.alwaysCast.filter(Boolean)).filter(id => !Sim.getSpell(id));
  assert.strictEqual(missing.length, 0, 'all spell IDs exist: ' + b.id + ' -> ' + missing.join(','));
  assert.ok(Number.isFinite(b.wand.castDelay) && Number.isFinite(b.wand.rechargeTime), 'finite timing: ' + b.id);
  assert.ok(Number.isFinite(b.wand.manaMax) && Number.isFinite(b.wand.manaCharge), 'finite mana: ' + b.id);
  assert.ok(Number.isFinite(b.wand.spread) && Number.isFinite(b.wand.spellsPerCast), 'finite wand fields: ' + b.id);
  assert.ok(b.wand.spellsPerCast >= 1 && b.wand.spellsPerCast <= 26, 'spellsPerCast range: ' + b.id);
  const res = Sim.simulateRound({
    wand: Object.assign({ shuffle: false, spellsPerCast: 1, spread: 0, name: 'test' }, b.wand),
    deck: b.deck,
    alwaysCast: b.alwaysCast.filter(Boolean),
    seed: b.seed == null ? 1337 : b.seed
  });
  assert.ok(res && res.ok, 'simulation runs: ' + b.id);
  assert.ok(res.summary.castCount > 0, 'at least one cast: ' + b.id);
  assert.ok(res.summary.nodeCount > 0, 'tree nodes produced: ' + b.id);
  const dps = Dps.calculate(res, { getSpell: Sim.getSpell });
  assert.ok(dps.ok, 'DPS calculation runs: ' + b.id);
  if (dps.hasCasts) {
    assert.ok(Number.isFinite(dps.expectedDps), 'finite expected DPS: ' + b.id);
    assert.ok(Number.isFinite(dps.baseDps), 'finite base DPS: ' + b.id);
    assert.ok(Number.isFinite(dps.critFactor), 'finite crit factor: ' + b.id);
  }
  if (res.summary.truncated) {
    const hasReset = b.deck.concat(b.alwaysCast || []).includes('RESET');
    assert.ok(hasReset || knownGiant.has(b.id),
      'only RESET loops or known giant formulas may truncate: ' + b.id + ' -> ' + res.summary.truncated);
    assert.ok(/上限/.test(res.summary.truncated), 'truncation should be caused by a documented cap: ' + b.id);
    truncated++;
    if (hasReset) resetLoopTruncated++;
  }
}
assert.strictEqual(pages.size, 42, 'formula sources should cover 42 Wiki pages, got ' + pages.size);
const cats = new Set(formulas.map(b => b.category));
for (const cat of ['输出', '高伤', '机动', '传送', '跃迁', '生存', '功能', '机制', '终局']) {
  assert.ok(cats.has(cat), 'formula category present: ' + cat);
}
assert.ok(truncated <= 90, 'only known giant formulas and RESET loops may truncate, got ' + truncated);
assert.ok(resetLoopTruncated <= 80, 'RESET-loop truncations should stay bounded, got ' + resetLoopTruncated);

// The merged library must not contain duplicate IDs or display names.
assert.strictEqual(combinedNames.size, curated.length + formulas.length, 'combined library names should be unique');
for (const b of curated) {
  assert.ok(!allIds.has(b.id), 'curated/formula ID collision: ' + b.id);
}

console.log('Wiki formulas:', formulas.length, '| sources:', pages.size, '| categories:', [...cats].join('/'), '| truncated simulations:', truncated);
console.log('OK: all auto-imported formulas validate and simulate.');
