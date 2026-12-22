/* Special wand preset data validation. Run: node tests/wand-presets-test.js */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');
const appDir = path.resolve(__dirname, '..');
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(appDir, 'data', 'spells-data.js'), 'utf8'), sandbox);
vm.runInNewContext(fs.readFileSync(path.join(appDir, 'data', 'wand-presets.js'), 'utf8'), sandbox);
const Sim = require(path.join(appDir, 'simulator.js'));
Sim.init(sandbox.window.NOITA_SPELL_DATA);
const presets = sandbox.window.NOITA_WAND_PRESETS || [];

assert.ok(Array.isArray(presets), 'NOITA_WAND_PRESETS must be an array');
assert.strictEqual(presets.length, 18, 'expected 18 special wand presets');

const ids = new Set();
const labels = new Set();
const groups = { unique: 0, random: 0 };
presets.forEach(function (p) {
  assert.ok(p.id && !ids.has(p.id), 'unique id: ' + p.id);
  ids.add(p.id);
  const label = p.label + (p.variant ? ' · ' + p.variant : '');
  assert.ok(label && !labels.has(label), 'unique label: ' + label);
  labels.add(label);
  assert.ok(p.name, 'name: ' + p.id);
  assert.ok(p.group === 'unique' || p.group === 'random', 'group: ' + p.id);
  groups[p.group]++;
  assert.ok(p.label, 'label: ' + p.id);
  assert.ok(p.skin, 'skin: ' + p.id);
  assert.ok(fs.existsSync(path.join(appDir, 'assets', 'wands', p.skin)), 'skin file: ' + p.skin);
  const stats = p.stats || {};
  assert.strictEqual(typeof stats.shuffle, 'boolean', 'shuffle: ' + p.id);
  assert.ok(Number.isInteger(stats.spellsPerCast) && stats.spellsPerCast >= 1 && stats.spellsPerCast <= 26,
    'spellsPerCast: ' + p.id);
  ['castDelay', 'rechargeTime', 'manaMax', 'manaCharge', 'spread'].forEach(function (key) {
    assert.ok(Number.isFinite(stats[key]), key + ': ' + p.id);
  });
  assert.ok(stats.manaMax >= 0 && stats.manaCharge >= 0, 'mana: ' + p.id);
  assert.ok(p.levelLabel && p.source, 'level/source: ' + p.id);
  (p.alwaysCasts || []).forEach(function (id) {
    assert.ok(Sim.getSpell(id), 'always cast spell exists: ' + p.id + ' -> ' + id);
  });
  (p.fixedDeck || []).forEach(function (id) {
    assert.ok(Sim.getSpell(id), 'fixed deck spell exists: ' + p.id + ' -> ' + id);
  });
  if (p.capacity !== null && p.capacity !== undefined) {
    assert.ok(Number.isInteger(p.capacity) && p.capacity >= 0, 'capacity: ' + p.id);
  }
  if (p.speed !== undefined) assert.ok(Number.isFinite(p.speed) && p.speed > 0, 'speed: ' + p.id);
});

assert.strictEqual(groups.unique, 10, 'expected 10 unique-attribute wands');
assert.strictEqual(groups.random, 8, 'expected 8 random-attribute wands');
const byId = {};
presets.forEach(function (p) { byId[p.id] = p; });
assert.strictEqual(byId.flute.stats.manaMax, 2);
assert.strictEqual(byId.destruction.stats.rechargeTime, -38);
assert.strictEqual(byId.destruction.alwaysCasts[0], 'NUKE');
assert.strictEqual(byId.leukaluukantele.fixedDeck[0], 'SEA_SWAMP');
assert.strictEqual(byId.flute.skin, 'wand_flute.png');

console.log('OK: 18 special wand presets, 10 unique-attribute / 8 random-attribute, all sprites and spell references valid.');
