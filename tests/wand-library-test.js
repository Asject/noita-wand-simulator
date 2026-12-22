/* Validation smoke test for the wand library. Run: node tests/wand-library-test.js */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');
const appDir = path.resolve(__dirname, '..');

const app = appDir;
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(app, 'data', 'spells-data.js'), 'utf8'), sandbox);
vm.runInNewContext(fs.readFileSync(path.join(app, 'data', 'wand-library.js'), 'utf8'), sandbox);
const Sim = require(path.join(app, 'simulator.js'));
Sim.init(sandbox.window.NOITA_SPELL_DATA);
const builds = sandbox.window.NOITA_WAND_LIBRARY || [];

assert.strictEqual(builds.length, 10, 'expected 10 wand library entries');
const ids = new Set();
const categories = new Set();
for (const b of builds) {
  assert.ok(b.id && !ids.has(b.id), 'unique id: ' + b.id);
  ids.add(b.id);
  categories.add(b.category);
  assert.ok(b.name && b.subtitle && b.category, 'basic fields: ' + b.id);
  assert.ok(b.notes && b.notes.length > 500, 'detailed notes: ' + b.id);
  assert.ok(b.source && b.source.page, 'wiki source: ' + b.id);
  assert.ok(Array.isArray(b.deck) && b.deck.length > 0, 'deck: ' + b.id);
  assert.ok(Array.isArray(b.tags) && b.tags.length > 0, 'tags: ' + b.id);
  const missing = (b.deck || []).concat((b.alwaysCast || []).filter(Boolean)).filter(id => !Sim.getSpell(id));
  assert.strictEqual(missing.length, 0, 'all spell IDs exist: ' + b.id + ' -> ' + missing.join(','));
  const wand = Object.assign({ shuffle: false, spellsPerCast: 1, spread: 0, name: 'test' }, b.wand);
  const res = Sim.simulateRound({ wand, deck: b.deck, alwaysCast: (b.alwaysCast || []).filter(Boolean), seed: b.seed == null ? 1 : b.seed });
  assert.ok(res.ok && res.summary.castCount > 0, 'simulation runs: ' + b.id);
  assert.ok(res.summary.nodeCount > 0, 'tree nodes produced: ' + b.id);
  // Recipes built around RESET refill the deck every shot.  Held-fire casting
  // therefore loops without recharging; the simulator stops at its documented
  // cast/node limits.  Every other library recipe must finish normally.
  const knownLoop = ['recoil-travel', 'growth-teleport-gamma', 'warp-phase-larpa-deer'].includes(b.id);
  if (knownLoop) {
    assert.ok(res.summary.truncated && /上限/.test(res.summary.truncated),
      'known refresh-loop recipe stops only at a documented limit: ' + b.id + ' -> ' + res.summary.truncated);
  } else {
    assert.ok(!res.summary.truncated, 'candidate library recipes should not truncate: ' + b.id + ' -> ' + res.summary.truncated);
  }
  console.log(b.category.padEnd(3) + ' | ' + b.id.padEnd(24) + ' | ' + b.deck.length + ' slots | ' + res.summary.castCount + ' casts | ' + res.summary.nodeCount + ' nodes');
}
assert.ok(categories.has('输出') && categories.has('机动') && categories.has('传送') && categories.has('跃迁'), 'all categories present');

// The recoil build relies on "no projectile -> cast delay is not applied".
const recoil = builds.find(b => b.id === 'recoil-travel');
const recoilRes = Sim.simulateRound({ wand: recoil.wand, deck: recoil.deck, alwaysCast: [], seed: recoil.seed });
assert.strictEqual(recoilRes.casts[0].noProjectileDelay, true, 'recoil build should be marked as no-projectile cast');
assert.strictEqual(recoilRes.effective.castDelayFrames, 1, 'no-projectile cast should use only the 1-frame minimum delay');
assert.strictEqual(recoilRes.summary.refreshUsed, true, 'recoil build relies on RESET refilling the deck');
assert.ok(recoilRes.summary.refreshCount > 1, 'RESET refills the deck each shot, so held fire loops instead of recharging');
assert.strictEqual(recoilRes.effective.rechargeSkipped, false, 'refresh is not treated as an end-of-round skipped recharge');

// Kantele: temporary +30 blue pays 10 (red table) + 20 (short teleport), net 0.
const kantele = builds.find(b => b.id === 'kantele-teleport');
const kRes = Sim.simulateRound({ wand: kantele.wand, deck: kantele.deck, alwaysCast: [], seed: kantele.seed });
assert.strictEqual(kRes.summary.totalManaCost, 0, 'Kantele recipe should net zero mana');

const requiredFiles = ['wand0821.png', 'wand_kantele.png'];
for (const f of requiredFiles) {
  assert.ok(fs.existsSync(path.join(app, 'assets', 'wands', f)), 'wand sprite exists: ' + f);
}
console.log('\nOK:', builds.length, 'library entries,', categories.size, 'categories, all spell IDs and sprites present.');
