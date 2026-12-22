/* Deck / hand / discard snapshot tests. Run: node tests/deck-model-test.js */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');
const appDir = path.resolve(__dirname, '..');
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(appDir, 'data', 'spells-data.js'), 'utf8'), sandbox);
const Sim = require(path.join(appDir, 'simulator.js'));
Sim.init(sandbox.window.NOITA_SPELL_DATA);

function wand(over = {}) {
  return Object.assign({
    name: 'deck-model-test', shuffle: false, spellsPerCast: 1,
    castDelay: 0.17, rechargeTime: 0.33, manaMax: 1000, manaCharge: 100, spread: 0
  }, over);
}
function run(cfg) {
  return Sim.simulateRound(Object.assign({ wand: wand(), seed: 1 }, cfg));
}
function walk(node, out = []) {
  if (!node) return out;
  out.push(node);
  (node.children || []).forEach(function (c) { walk(c, out); });
  return out;
}
function nodeEvent(res, node) {
  return res.deckModel.events.find(function (ev) {
    return ev.type === 'node' && ev.nid === node.nid;
  });
}
function spellNodes(res, id) {
  return walk(res.root).filter(function (n) { return n.kind === 'spell' && n.spellId === id; });
}
function phase(res, phaseName, castIndex) {
  return res.deckModel.events.find(function (ev) {
    return ev.type === 'phase' && ev.phase === phaseName && ev.castIndex === castIndex;
  });
}
function ids(cards) { return cards.map(function (c) { return c.id; }); }
function uses(cards, id) {
  const card = cards.find(function (c) { return c.id === id; });
  return card ? card.uses : undefined;
}

// 1. Initial state, node snapshots, and the two cast phase checkpoints.
let res = run({ deck: ['BOMB', 'LIGHT_BULLET'] });
assert.ok(res.deckModel && Array.isArray(res.deckModel.events), 'deckModel.events exists');
assert.ok(res.deckModel.initial, 'deckModel.initial exists');
assert.deepStrictEqual(ids(res.deckModel.initial.deck), ['BOMB', 'LIGHT_BULLET']);
assert.strictEqual(res.deckModel.initial.hand.length, 0);
assert.strictEqual(res.deckModel.initial.discard.length, 0);
assert.deepStrictEqual(ids(res.deckModel.events[0].snapshot.deck), ['BOMB', 'LIGHT_BULLET'], 'root event is the initial state');
assert.strictEqual(res.deckModel.events[0].type, 'node');
assert.strictEqual(res.deckModel.events[0].kind, 'root');

let bombNode = spellNodes(res, 'BOMB')[0];
let bombEvent = nodeEvent(res, bombNode);
assert.ok(bombEvent, 'BOMB draw node has a snapshot');
assert.deepStrictEqual(ids(bombEvent.snapshot.deck), ['LIGHT_BULLET']);
assert.strictEqual(bombEvent.snapshot.hand.length, 1);
assert.strictEqual(bombEvent.snapshot.hand[0].id, 'BOMB');
assert.strictEqual(bombEvent.snapshot.hand[0].uses, 3, 'uses are not deducted at draw time');
assert.strictEqual(bombNode.usesBefore, 3);
assert.strictEqual(bombNode.usesAfter, 2, 'uses settle at the discard phase');

let pre1 = phase(res, 'preload-end', 1);
let post1 = phase(res, 'discard-end', 1);
assert.ok(pre1 && post1, 'cast 1 has pre-discard and post-discard phases');
assert.strictEqual(uses(pre1.snapshot.hand, 'BOMB'), 3, 'pre-discard hand still has the pre-settlement count');
assert.strictEqual(pre1.snapshot.discard.length, 0);
assert.strictEqual(uses(post1.snapshot.discard, 'BOMB'), 2, 'discard phase has the settled count');
assert.strictEqual(post1.snapshot.hand.length, 0);

let cast2Start = res.deckModel.events.find(function (ev) {
  return ev.type === 'node' && ev.kind === 'cast' && res.root.children[1] && ev.nid === res.root.children[1].nid;
});
assert.ok(cast2Start, 'cast 2 start event exists');
assert.deepStrictEqual(ids(cast2Start.snapshot.deck), ['LIGHT_BULLET']);
assert.deepStrictEqual(ids(cast2Start.snapshot.discard), ['BOMB']);

let nodeEvents = res.deckModel.events.filter(function (ev) { return ev.type === 'node'; });
assert.strictEqual(nodeEvents.length, res.summary.nodeCount, 'every tree node has one snapshot event');
assert.strictEqual(res.deckModel.events.filter(function (ev) { return ev.type === 'phase'; }).length, res.summary.castCount * 2,
  'each cast has exactly two phase snapshots');
assert.ok(walk(res.root).every(function (n) { return !!n.zoneState; }), 'every tree node carries a zoneState snapshot');

// 2. Deferred use settlement: finite modifiers/multicasts do not consume when no
// projectile/static/material entered the hand; they do when one did.
res = run({ deck: ['DAMAGE_FOREVER', 'BURST_X'] });
let damageNode = spellNodes(res, 'DAMAGE_FOREVER')[0];
let burstNode = spellNodes(res, 'BURST_X')[0];
assert.strictEqual(damageNode.usesAfter, 20, 'modifier keeps its uses without a core spell');
assert.strictEqual(burstNode.usesAfter, 30, 'multicast keeps its uses without a core spell');
let noCoreEnd = phase(res, 'discard-end', 1);
assert.strictEqual(uses(noCoreEnd.snapshot.discard, 'DAMAGE_FOREVER'), 20);
assert.strictEqual(uses(noCoreEnd.snapshot.discard, 'BURST_X'), 30);

res = run({ deck: ['DAMAGE_FOREVER', 'LIGHT_BULLET'] });
damageNode = spellNodes(res, 'DAMAGE_FOREVER')[0];
assert.strictEqual(damageNode.usesAfter, 19, 'modifier consumes a use when a projectile is in the same hand');
let coreEnd = phase(res, 'discard-end', 1);
assert.strictEqual(uses(coreEnd.snapshot.discard, 'DAMAGE_FOREVER'), 19);

// A card that reaches 0 at discard is erased from the hand and does not enter discard.
res = run({ deck: ['BOMB', 'LIGHT_BULLET'], useOverrides: { BOMB: 1 } });
bombNode = spellNodes(res, 'BOMB')[0];
assert.strictEqual(bombNode.usesAfter, 0);
let depletedEnd = phase(res, 'discard-end', 1);
assert.deepStrictEqual(ids(depletedEnd.snapshot.discard), [], 'depleted BOMB is erased, not discarded');
assert.deepStrictEqual(ids(depletedEnd.snapshot.deck), ['LIGHT_BULLET']);
const afterDepleted = res.deckModel.events.slice(res.deckModel.events.indexOf(depletedEnd) + 1);
assert.ok(afterDepleted.every(function (ev) {
  return !ev.snapshot || ['deck', 'hand', 'discard'].every(function (zone) {
    return !ids(ev.snapshot[zone] || []).includes('BOMB');
  });
}), 'depleted BOMB does not reappear in later cast states');

// 3. Always-cast spells are copied into the hand before the first draw; those
// copies are removed at discard and never consume uses.
res = run({ deck: ['LIGHT_BULLET'], alwaysCast: ['DAMAGE_FOREVER'] });
assert.strictEqual(res.deckModel.always.length, 1);
assert.strictEqual(res.deckModel.always[0].id, 'DAMAGE_FOREVER');
assert.strictEqual(res.deckModel.always[0].uses, 20);
let alwaysNode = spellNodes(res, 'DAMAGE_FOREVER').find(function (n) { return n.isAlways; });
let alwaysEvent = nodeEvent(res, alwaysNode);
assert.ok(alwaysEvent, 'always node has a snapshot');
assert.strictEqual(alwaysEvent.snapshot.hand.length, 1, 'always copy is already in hand before the initial draw');
assert.strictEqual(alwaysEvent.snapshot.hand[0].id, 'DAMAGE_FOREVER');
assert.strictEqual(alwaysEvent.snapshot.hand[0].alwaysCopy, true);
assert.strictEqual(alwaysEvent.snapshot.hand[0].uses, 20);
assert.deepStrictEqual(ids(alwaysEvent.snapshot.deck), ['LIGHT_BULLET']);
assert.strictEqual(alwaysNode.usesAfter, 20, 'always copy never consumes uses');
let alwaysEnd = phase(res, 'discard-end', 1);
assert.deepStrictEqual(ids(alwaysEnd.snapshot.discard), ['LIGHT_BULLET']);
assert.ok(!ids(alwaysEnd.snapshot.hand).includes('DAMAGE_FOREVER'));
assert.strictEqual(uses(alwaysEnd.snapshot.discard, 'DAMAGE_FOREVER'), undefined);

// 4. Snapshots are historical copies, not live card references.
res = run({ deck: ['BOMB', 'LIGHT_BULLET'] });
assert.strictEqual(uses(res.deckModel.events[0].snapshot.deck, 'BOMB'), 3);
assert.strictEqual(uses(phase(res, 'discard-end', 1).snapshot.discard, 'BOMB'), 2);

// 5. Wand Refresh (刷新环): the first refresh reloads the deck and held-fire
// casting continues from that refilled deck without a recharge in between.  A
// second refresh in the same cast clears deck/hand and stops further draws.
res = run({ deck: ['BURST_2', 'SPITTER', 'RESET'] });
let resetNodes = spellNodes(res, 'RESET');
assert.ok(resetNodes.length > 1, 'held-fire casting continues from the refreshed deck');
let firstResetEvent = nodeEvent(res, resetNodes[0]);
assert.deepStrictEqual(ids(firstResetEvent.snapshot.deck), ['BURST_2', 'SPITTER', 'RESET'], 'refresh restores the slot order');
assert.strictEqual(firstResetEvent.snapshot.hand.length, 0);
assert.strictEqual(firstResetEvent.snapshot.discard.length, 0);
assert.strictEqual(res.summary.refreshUsed, true);
assert.strictEqual(res.summary.resetSkippedRecharge, false, 'refresh refills the deck but the round still recharges when it finally empties');

res = run({ deck: ['BURST_3', 'SPITTER', 'RESET'] });
resetNodes = spellNodes(res, 'RESET');
assert.strictEqual(resetNodes.length, 2, 'remaining draws after the first refresh can draw the reset again');
firstResetEvent = nodeEvent(res, resetNodes[0]);
let secondResetEvent = nodeEvent(res, resetNodes[1]);
assert.deepStrictEqual(ids(firstResetEvent.snapshot.deck), ['BURST_3', 'SPITTER', 'RESET']);
assert.deepStrictEqual(ids(secondResetEvent.snapshot.deck), [], 'second refresh does not reload the deck');
assert.strictEqual(secondResetEvent.snapshot.hand.length, 0);
assert.deepStrictEqual(ids(secondResetEvent.snapshot.discard), ['BURST_3', 'SPITTER', 'RESET']);
assert.ok(secondResetEvent.snapshot.deck.length === 0, 'second refresh stops further draws');
assert.strictEqual(res.summary.refreshCount, 2);
assert.strictEqual(res.summary.refreshUsed, true);

console.log('OK: deck model snapshots cover initial/node/phase states, delayed use settlement, always-cast copies, cast removal, and Wand Refresh reloads.');
