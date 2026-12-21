/* Finite-use override tests. Run: node tests/use-count-test.js */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');
const appDir = path.resolve(__dirname, '..');
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(appDir, 'data', 'spells-data.js'), 'utf8'), sandbox);
const Sim = require(path.join(appDir, 'simulator.js'));
Sim.init(sandbox.window.NOITA_SPELL_DATA);

function spamWand(over = {}) {
  return Object.assign({
    name: 'uses-test', shuffle: false, spellsPerCast: 1,
    castDelay: 0.17, rechargeTime: 0.33, manaMax: 1000, manaCharge: 100, spread: 0
  }, over);
}

function walk(node, out = []) {
  if (!node) return out;
  out.push(node);
  (node.children || []).forEach(function (c) { walk(c, out); });
  return out;
}

function nodesFor(res, id) {
  return walk(res.root).filter(function (n) { return n.kind === 'spell' && n.spell && n.spell.id === id; });
}

const bomb = Sim.getSpell('BOMB');
const blackHole = Sim.getSpell('BLACK_HOLE');
const bullet = Sim.getSpell('LIGHT_BULLET');
assert.strictEqual(bomb.uses, 3);
assert.strictEqual(bomb.neverUnlimited, false, 'Bomb should be eligible for Unlimited Spells');
assert.strictEqual(blackHole.uses, 3);
assert.strictEqual(blackHole.neverUnlimited, true, 'Black Hole must not be eligible for ∞');
assert.strictEqual(bullet.uses, null, 'Light Bullet is naturally unlimited');

// Default starting uses.
let res = Sim.simulateRound({ wand: spamWand(), deck: ['BOMB', 'LIGHT_BULLET'], seed: 1 });
let bombNodes = nodesFor(res, 'BOMB');
assert.strictEqual(bombNodes.length, 1);
assert.strictEqual(bombNodes[0].usesBefore, 3);
assert.strictEqual(bombNodes[0].usesAfter, 2);

// 0 uses: invalid draw, skipped without consuming draw count.
res = Sim.simulateRound({ wand: spamWand(), deck: ['BOMB', 'LIGHT_BULLET'], useOverrides: { BOMB: 0 }, seed: 1 });
assert.strictEqual(res.summary.skipped, 1, 'Bomb with 0 uses should be skipped');
assert.ok(walk(res.root).some(function (n) { return n.kind === 'skip' && n.spellId === 'BOMB'; }), 'skip node for BOMB');
assert.ok(walk(res.root).some(function (n) { return n.kind === 'spell' && n.spell && n.spell.id === 'LIGHT_BULLET'; }), 'next spell should still be drawn');
assert.strictEqual(nodesFor(res, 'BOMB').length, 0, '0-use Bomb should not be cast');

// Finite custom value.
res = Sim.simulateRound({ wand: spamWand(), deck: ['BOMB'], useOverrides: { BOMB: 1 }, seed: 1 });
bombNodes = nodesFor(res, 'BOMB');
assert.strictEqual(bombNodes.length, 1);
assert.strictEqual(bombNodes[0].usesBefore, 1);
assert.strictEqual(bombNodes[0].usesAfter, 0);

// Infinity is allowed only for spells the Unlimited Spells perk can affect.
res = Sim.simulateRound({ wand: spamWand(), deck: ['BOMB'], useOverrides: { BOMB: null }, seed: 1 });
bombNodes = nodesFor(res, 'BOMB');
assert.strictEqual(bombNodes.length, 1);
assert.strictEqual(bombNodes[0].usesBefore, null, '∞ Bomb starts unlimited');
assert.strictEqual(bombNodes[0].usesAfter, null, '∞ Bomb does not consume uses');

res = Sim.simulateRound({ wand: spamWand(), deck: ['BLACK_HOLE'], useOverrides: { BLACK_HOLE: null }, seed: 1 });
let holeNodes = nodesFor(res, 'BLACK_HOLE');
assert.strictEqual(holeNodes.length, 1);
assert.strictEqual(holeNodes[0].usesBefore, 3, '∞ must be ignored for neverUnlimited spells');
assert.strictEqual(holeNodes[0].usesAfter, 2);

// 0 is still legal for neverUnlimited spells.
res = Sim.simulateRound({ wand: spamWand(), deck: ['BLACK_HOLE', 'LIGHT_BULLET'], useOverrides: { BLACK_HOLE: 0 }, seed: 1 });
assert.strictEqual(res.summary.skipped, 1);
assert.strictEqual(nodesFor(res, 'BLACK_HOLE').length, 0);

// Values above the original maximum are clamped; naturally unlimited spells ignore overrides.
res = Sim.simulateRound({ wand: spamWand(), deck: ['BOMB'], useOverrides: { BOMB: 99 }, seed: 1 });
assert.strictEqual(nodesFor(res, 'BOMB')[0].usesBefore, 3, 'override should clamp to the original maximum');
res = Sim.simulateRound({ wand: spamWand(), deck: ['LIGHT_BULLET'], useOverrides: { LIGHT_BULLET: 0 }, seed: 1 });
assert.strictEqual(res.casts[0].children[0].usesBefore, null, 'naturally unlimited spells keep unlimited uses');

console.log('OK: use-count overrides (0, finite, ∞, clamping, neverUnlimited protection).');
