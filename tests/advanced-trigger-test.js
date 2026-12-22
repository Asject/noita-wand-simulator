/* Node tests for advanced trigger, split, burst, condition, reset and
 * permanent-cast behavior.  Run: node tests/advanced-trigger-test.js
 *
 * Expected values come from gun_actions.lua:
 *  - 25 native payload triggers and their action_draw_count
 *  - ADD_TRIGGER scanning modifiers, removing the target, decrementing its use
 *    in both payload and no-payload branches, and otherwise disabling draws
 *  - DIVIDE_* iteration limits, timing rollback and top-level discard count
 *  - BURST_X drawing the number of cards left in the deck at that moment
 *  - IF_* scanning/discard rules and global IF_HALF parity
 *  - RESET refilling the deck and held-fire casting continuing without recharge
 *  - playing_permanent_card suppressing only draw_actions(1)
 */
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const appDir = path.resolve(__dirname, '..');
const dataCode = fs.readFileSync(path.join(appDir, 'data', 'spells-data.js'), 'utf8');
const sandbox = { window: {} };
vm.runInNewContext(dataCode, sandbox);
const meta = sandbox.window.NOITA_ACTION_META;
const Sim = require(path.join(appDir, 'simulator.js'));
Sim.init(sandbox.window.NOITA_SPELL_DATA);

function wand(over = {}) {
  return Object.assign({
    name: 'test', shuffle: false, spellsPerCast: 1,
    castDelay: 0.17, rechargeTime: 0.33, manaMax: 100000, manaCharge: 0, spread: 0
  }, over);
}
function simulate(deck, cfg = {}) {
  return Sim.simulateRound({
    wand: wand(cfg.wand),
    deck,
    alwaysCast: cfg.alwaysCast || [],
    seed: cfg.seed == null ? 1 : cfg.seed,
    conditions: cfg.conditions,
    otherWands: cfg.otherWands,
    unlockedFlags: cfg.unlockedFlags,
    useOverrides: cfg.useOverrides
  });
}
function walk(node, out = []) {
  out.push(node);
  for (const c of node.children || []) walk(c, out);
  return out;
}
function cast(res, n) {
  assert.ok(res.casts[n - 1], 'cast ' + n + ' exists');
  return res.casts[n - 1];
}
function spells(castNode) {
  return walk(castNode).filter(n => n.kind === 'spell');
}
function ids(cards) { return cards.map(c => c.id); }
function uses(cards, id) {
  const c = cards.find(x => x.id === id);
  return c ? c.uses : undefined;
}
function directChildIds(node) {
  return (node.children || []).filter(n => n.kind === 'spell').map(n => n.spellId);
}
function directChildren(node) {
  return (node.children || []).filter(n => n.kind === 'spell');
}
function countId(nodes, id) {
  return nodes.filter(n => n.spellId === id).length;
}

// --- Every native trigger payload count ------------------------------------
{
  const triggerIds = Object.keys(meta.triggers);
  assert.strictEqual(triggerIds.length, 25, '25 native payload triggers are classified from the game source');
  for (const id of triggerIds) {
    const expected = meta.triggers[id].count;
    const res = simulate([id].concat(Array(20).fill('LIGHT_BULLET')));
    const c1 = cast(res, 1);
    const triggerNode = spells(c1).find(n => n.spellId === id);
    assert.ok(triggerNode, 'trigger node exists: ' + id);
    assert.strictEqual(directChildren(triggerNode).length, expected,
      id + ' must draw exactly ' + expected + ' payload card(s)');
    assert.ok(directChildIds(triggerNode).every(x => x === 'LIGHT_BULLET'),
      id + ' payload draws the following cards');
  }
}

// The utility triggers are real payload triggers; old name heuristics missed them.
{
  const res = simulate(['LONG_DISTANCE_CAST', 'LIGHT_BULLET', 'SPITTER']);
  const c1 = cast(res, 1);
  const longCast = spells(c1).find(n => n.spellId === 'LONG_DISTANCE_CAST');
  assert.strictEqual(longCast.cls.triggerKind, 'expiration');
  assert.strictEqual(longCast.cls.triggerDraw, 1);
  assert.deepStrictEqual(directChildIds(longCast), ['LIGHT_BULLET']);
}

// --- Always cast: 1-draw suppression ---------------------------------------
{
  const res = simulate(['SPEED', 'SPITTER', 'SLOW_BULLET'],
    { alwaysCast: ['LIGHT_BULLET_TRIGGER_2'], wand: { manaMax: 1000 } });
  const c1 = cast(res, 1);
  const nodes = spells(c1);
  const trigger = nodes.find(n => n.spellId === 'LIGHT_BULLET_TRIGGER_2');
  assert.strictEqual(trigger.isAlways, true);
  assert.deepStrictEqual(directChildIds(trigger), ['SPEED', 'SPITTER'],
    'the always-cast trigger draws its 2-card payload');
  const speed = nodes.find(n => n.spellId === 'SPEED');
  assert.deepStrictEqual(directChildIds(speed), [],
    'during the always-cast phase playing_permanent_card suppresses a 1-card draw inside the payload');
  const baseSlow = nodes.find(n => n.spellId === 'SLOW_BULLET');
  assert.ok(baseSlow && baseSlow.isCopy === false, 'the base wand draw happens after the always-cast phase');
  assert.strictEqual(c1.cost, 38, 'always-copy trigger is free; Speed 3 + Spitter 5 + Slow 30');
  assert.deepStrictEqual(ids(c1.zoneAfterPreload.deck), []);
}

// Add Trigger ----------------------------------------------------------------
{
  const res = simulate(['ADD_TRIGGER', 'LIGHT_BULLET', 'LIGHT_BULLET']);
  const c1 = cast(res, 1);
  const nodes = spells(c1);
  const add = nodes.find(n => n.spellId === 'ADD_TRIGGER');
  const carriers = nodes.filter(n => n.isCarrier);
  assert.strictEqual(carriers.length, 1);
  assert.strictEqual(carriers[0].spellId, 'LIGHT_BULLET');
  assert.strictEqual(carriers[0].isCopy, true);
  assert.strictEqual(carriers[0].skipTiming, true);
  assert.deepStrictEqual(directChildIds(carriers[0]), ['LIGHT_BULLET']);
  assert.strictEqual(countId(nodes, 'LIGHT_BULLET'), 2, 'one carrier node plus one payload draw');
  assert.strictEqual(c1.cost, 15, 'Add Trigger 10 + payload Light Bullet 5; carrier is free');
  assert.deepStrictEqual(ids(c1.zoneAfterPreload.discard), ['LIGHT_BULLET']);
  assert.deepStrictEqual(ids(c1.zoneAfterPreload.hand), ['ADD_TRIGGER', 'LIGHT_BULLET']);
}

{
  const res = simulate(['ADD_TRIGGER', 'DAMAGE', 'LIGHT_BULLET', 'LIGHT_BULLET']);
  const c1 = cast(res, 1);
  const nodes = spells(c1);
  const add = nodes.find(n => n.spellId === 'ADD_TRIGGER');
  assert.deepStrictEqual(directChildIds(add).slice(0, 1), ['DAMAGE'],
    'a modifier scanned before the target is called once with draws disabled');
  const damage = directChildren(add).find(n => n.spellId === 'DAMAGE');
  assert.ok(damage && damage.isCopy);
  const carrier = nodes.find(n => n.isCarrier);
  assert.ok(carrier && carrier.spellId === 'LIGHT_BULLET');
  assert.deepStrictEqual(directChildIds(carrier), ['LIGHT_BULLET']);
  assert.deepStrictEqual(ids(c1.zoneAfterPreload.discard), ['DAMAGE', 'LIGHT_BULLET'],
    'the scanned modifier and the target are removed together');
  assert.strictEqual(c1.cost, 15);
}

{
  const res = simulate(['ADD_TRIGGER', 'BOMB', 'LIGHT_BULLET']);
  const c1 = cast(res, 1);
  const nodes = spells(c1);
  const carrier = nodes.find(n => n.isCarrier);
  assert.ok(carrier && carrier.spellId === 'BOMB');
  assert.strictEqual(countId(nodes, 'BOMB'), 1, 'the target action itself is not executed when a payload exists');
  assert.deepStrictEqual(directChildIds(carrier), ['LIGHT_BULLET']);
  assert.strictEqual(uses(c1.zoneAfterPreload.discard, 'BOMB'), 2,
    'a successful Add Trigger removes one target use');
  assert.strictEqual(countId(nodes, 'LIGHT_BULLET'), 1,
    'the appended trigger payload draws one card; no other Light Bullet was drawn');
}

{
  const res = simulate(['ADD_TRIGGER', 'BOMB']);
  const c1 = cast(res, 1);
  const nodes = spells(c1);
  const add = nodes.find(n => n.spellId === 'ADD_TRIGGER');
  const targetCopy = directChildren(add).find(n => n.spellId === 'BOMB');
  assert.ok(targetCopy && targetCopy.isCopy && !targetCopy.isCarrier,
    'without a later payload the target action is called with draws disabled');
  assert.strictEqual(targetCopy.note && targetCopy.note.includes('禁抽'), true);
  assert.strictEqual(uses(c1.zoneAfterPreload.discard, 'BOMB'), 2,
    'the source decrements the target use in the no-payload branch too');
  assert.strictEqual(c1.cost, 10, 'the disabled target action is not charged mana');
}

{
  const res = simulate(['ADD_TRIGGER', 'LIGHT_BULLET_TRIGGER']);
  const c1 = cast(res, 1);
  const nodes = spells(c1);
  const add = nodes.find(n => n.spellId === 'ADD_TRIGGER');
  const targetCopy = directChildren(add).find(n => n.spellId === 'LIGHT_BULLET_TRIGGER');
  assert.ok(targetCopy);
  assert.deepStrictEqual(directChildIds(targetCopy), [],
    'draws of the no-payload target are disabled, so its own trigger has no payload');
}

{
  const res = simulate(['ADD_TRIGGER', 'BUCKSHOT', 'LIGHT_BULLET', 'LIGHT_BULLET',
    'LIGHT_BULLET', 'LIGHT_BULLET']);
  const c1 = cast(res, 1);
  const nodes = spells(c1);
  const carrier = nodes.find(n => n.isCarrier);
  assert.ok(carrier && carrier.spellId === 'BUCKSHOT');
  assert.strictEqual(carrier.relatedCount, 3);
  assert.strictEqual(directChildren(carrier).length, 3,
    'Buckshot has three related projectiles, each with its own one-card trigger');
  assert.deepStrictEqual(directChildIds(carrier), ['LIGHT_BULLET', 'LIGHT_BULLET', 'LIGHT_BULLET']);
  assert.deepStrictEqual(ids(c1.zoneAfterPreload.deck), ['LIGHT_BULLET'],
    'three of the four remaining cards are drawn as payloads');
}

{
  const res = simulate(['ADD_TRIGGER', 'DAMAGE']);
  const c1 = cast(res, 1);
  const nodes = spells(c1);
  const add = nodes.find(n => n.spellId === 'ADD_TRIGGER');
  assert.deepStrictEqual(directChildIds(add), ['DAMAGE'],
    'scanned modifiers are still executed even when no target is found');
  assert.deepStrictEqual(ids(c1.zoneAfterPreload.deck), ['DAMAGE'],
    'no target found means nothing is removed from the deck');
}

{
  const res = simulate(['ADD_TRIGGER', 'BOMB', 'LIGHT_BULLET'], { useOverrides: { BOMB: 0 } });
  const c1 = cast(res, 1);
  const nodes = spells(c1);
  const add = nodes.find(n => n.spellId === 'ADD_TRIGGER');
  assert.deepStrictEqual(directChildIds(add), [],
    'a target at zero uses is not called and no trigger is created');
  assert.deepStrictEqual(ids(c1.zoneAfterPreload.deck), ['BOMB', 'LIGHT_BULLET'],
    'the zero-use target is not removed from the deck');
}

// Divide me ---------------------------------------------------------------
{
  const res = simulate(['DIVIDE_2', 'LIGHT_BULLET']);
  const c1 = cast(res, 1);
  const nodes = spells(c1);
  const div = nodes.find(n => n.spellId === 'DIVIDE_2');
  assert.deepStrictEqual(directChildIds(div), ['LIGHT_BULLET', 'LIGHT_BULLET']);
  assert.strictEqual(c1.cost, 35);
  assert.strictEqual(c1.delayFrames, 10 + 20, 'the copied target delays are rolled back at the top-level Divide');
  assert.deepStrictEqual(ids(c1.zoneAfterPreload.discard), ['LIGHT_BULLET'],
    'top-level Divide discards target cards in its chain');
  assert.deepStrictEqual(ids(c1.zoneAfterPreload.deck), []);
}

{
  const res = simulate(['DIVIDE_2', 'BOMB']);
  const c1 = cast(res, 1);
  assert.strictEqual(countId(spells(c1), 'BOMB'), 2);
  assert.strictEqual(uses(c1.zoneAfterPreload.discard, 'BOMB'), 2,
    'the original Bomb loses one use even though its action was only copied');
  assert.deepStrictEqual(ids(c1.zoneAfterPreload.hand), ['DIVIDE_2']);
}

{
  const res = simulate(['DIVIDE_2', 'DIVIDE_2', 'LIGHT_BULLET']);
  const c1 = cast(res, 1);
  const nodes = spells(c1);
  assert.strictEqual(countId(nodes, 'LIGHT_BULLET'), 4,
    'two nested Divide 2 copies each produce two Light Bullets');
  assert.strictEqual(countId(nodes, 'DIVIDE_2'), 3, 'the second Divide is invoked twice');
  assert.deepStrictEqual(ids(c1.zoneAfterPreload.discard), ['DIVIDE_2', 'LIGHT_BULLET']);
  assert.strictEqual(c1.delayFrames, 10 + 20, 'nested Divide timings are rolled back by the top-level Divide');
}

{
  const res = simulate(['DIVIDE_10', 'DIVIDE_4', 'LIGHT_BULLET']);
  const c1 = cast(res, 1);
  const nodes = spells(c1);
  assert.strictEqual(countId(nodes, 'LIGHT_BULLET'), 40,
    'D10 calls D4 ten times, each producing four Light Bullets');
  assert.strictEqual(countId(nodes, 'DIVIDE_4'), 10);
  assert.strictEqual(c1.cost, 200);
  assert.strictEqual(c1.delayFrames, 10 + 80, 'D10 keeps its own +80 delay and rolls back the D4 delays');
  assert.deepStrictEqual(ids(c1.zoneAfterPreload.discard), ['DIVIDE_4', 'LIGHT_BULLET']);
}

// Burst X -------------------------------------------------------------------
{
  const res = simulate(['BURST_X', 'LIGHT_BULLET', 'SPITTER', 'RUBBER_BALL']);
  const c1 = cast(res, 1);
  const burst = spells(c1).find(n => n.spellId === 'BURST_X');
  assert.deepStrictEqual(directChildIds(burst), ['LIGHT_BULLET', 'SPITTER', 'RUBBER_BALL'],
    'Burst X draws all cards remaining in the deck at the moment it runs');
  assert.deepStrictEqual(ids(c1.zoneAfterPreload.deck), []);
}

{
  const res = simulate(['SPITTER', 'BURST_X', 'LIGHT', 'LIGHT_BULLET', 'RUBBER_BALL']);
  const c2 = cast(res, 2);
  const burst = spells(c2).find(n => n.spellId === 'BURST_X');
  assert.deepStrictEqual(directChildIds(burst), ['LIGHT', 'RUBBER_BALL', 'SPITTER'],
    'a Burst X draw can wrap into the discard pile after the deck empties');
  const light = directChildren(burst).find(n => n.spellId === 'LIGHT');
  assert.deepStrictEqual(directChildIds(light), ['LIGHT_BULLET'],
    'the modifier drawn by Burst X still performs its own draw');
  assert.strictEqual(c2.wrapped, true);
  assert.strictEqual(res.summary.endReason, 'wrap');
}

// Conditions ---------------------------------------------------------------
{
  const trueRes = simulate(['IF_HP', 'LIGHT_BULLET', 'IF_ELSE', 'DAMAGE', 'LIGHT_BULLET', 'IF_END'],
    { conditions: { hpPct: 0.5 } });
  const tc = cast(trueRes, 1);
  const tNodes = spells(tc);
  assert.deepStrictEqual(ids(tc.zoneAfterPreload.discard), ['LIGHT_BULLET', 'IF_ELSE'],
    'true condition skips through the ELSE marker');
  assert.deepStrictEqual(ids(tc.zoneAfterPreload.hand), ['IF_HP', 'DAMAGE', 'LIGHT_BULLET'],
    'after discarding, the condition still draws one card (Damage, which then draws Light Bullet)');
  assert.deepStrictEqual(ids(tc.zoneAfterPreload.deck), ['IF_END']);

  const falseRes = simulate(['IF_HP', 'LIGHT_BULLET', 'IF_ELSE', 'DAMAGE', 'LIGHT_BULLET', 'IF_END'],
    { conditions: { hpPct: 0.2 } });
  const fc = cast(falseRes, 1);
  assert.deepStrictEqual(ids(fc.zoneAfterPreload.discard),
    ['IF_ELSE', 'DAMAGE', 'LIGHT_BULLET', 'IF_END'],
    'false condition removes the ELSE branch through IF_END');
  assert.deepStrictEqual(ids(fc.zoneAfterPreload.hand), ['IF_HP', 'LIGHT_BULLET']);
  assert.deepStrictEqual(ids(fc.zoneAfterPreload.deck), []);
}

{
  // At 14 enemies the condition is true (<15), so the following card is
  // discarded; at exactly 15 it is false and the following card is drawn.
  let res = simulate(['IF_ENEMY', 'LIGHT_BULLET', 'SPITTER'], { conditions: { enemyCount: 14 } });
  let c1 = cast(res, 1);
  assert.strictEqual(spells(c1).filter(n => n.spellId === 'LIGHT_BULLET').length, 0);
  assert.deepStrictEqual(ids(c1.zoneAfterPreload.hand), ['IF_ENEMY', 'SPITTER']);
  assert.deepStrictEqual(ids(c1.zoneAfterPreload.discard), ['LIGHT_BULLET']);
  res = simulate(['IF_ENEMY', 'LIGHT_BULLET', 'SPITTER'], { conditions: { enemyCount: 15 } });
  c1 = cast(res, 1);
  assert.strictEqual(spells(c1).filter(n => n.spellId === 'LIGHT_BULLET').length, 1);
  assert.deepStrictEqual(ids(c1.zoneAfterPreload.hand), ['IF_ENEMY', 'LIGHT_BULLET']);

  res = simulate(['IF_PROJECTILE', 'LIGHT_BULLET', 'SPITTER'], { conditions: { projectileCount: 19 } });
  c1 = cast(res, 1);
  assert.strictEqual(spells(c1).filter(n => n.spellId === 'LIGHT_BULLET').length, 0);
  assert.deepStrictEqual(ids(c1.zoneAfterPreload.hand), ['IF_PROJECTILE', 'SPITTER']);
  res = simulate(['IF_PROJECTILE', 'LIGHT_BULLET', 'SPITTER'], { conditions: { projectileCount: 20 } });
  c1 = cast(res, 1);
  assert.strictEqual(spells(c1).filter(n => n.spellId === 'LIGHT_BULLET').length, 1);
  assert.deepStrictEqual(ids(c1.zoneAfterPreload.hand), ['IF_PROJECTILE', 'LIGHT_BULLET']);
}

{
  const res = simulate(['LIGHT_BULLET'], { alwaysCast: ['IF_HALF', 'IF_HALF'],
    conditions: { ifHalfInitial: 0 } });
  const c1 = cast(res, 1);
  const halves = spells(c1).filter(n => n.spellId === 'IF_HALF');
  assert.strictEqual(halves.length, 2);
  assert.ok(halves[0].note && halves[0].note.includes('条件不成立'), 'first IF_HALF does not skip');
  assert.ok(halves[1].note && halves[1].note.includes('条件成立'), 'second IF_HALF skips and toggles back');
  assert.strictEqual(spells(c1).filter(n => n.spellId === 'LIGHT_BULLET').length, 0,
    'the 1-card draws after always IF_HALF are suppressed by the permanent-card rule');
  assert.deepStrictEqual(ids(c1.zoneAfterPreload.discard), ['LIGHT_BULLET']);
}

{
  // Condition discards bypass the hand and use settlement; Bomb stays at 3.
  const res = simulate(['IF_HP', 'BOMB', 'LIGHT_BULLET'], { conditions: { hpPct: 0.5 } });
  const c1 = cast(res, 1);
  assert.strictEqual(uses(c1.zoneAfterPreload.discard, 'BOMB'), 3,
    'a direct discard does not decrement uses');
  assert.strictEqual(c1.cost, 5, 'the discarded Bomb is not charged mana; only the condition\'s draw is');
}

// Reset: held-fire casting continues after a refresh ------------------------
{
  const oldMax = Sim.CONFIG.maxCasts;
  Sim.CONFIG.maxCasts = 3;
  try {
    const res = simulate(['RESET', 'LIGHT_BULLET', 'LIGHT_BULLET']);
    assert.strictEqual(res.casts.length, 3,
      'after the first refresh refills the deck the wand fires again instead of recharging');
    assert.strictEqual(res.summary.refreshCount, 3);
    assert.strictEqual(res.summary.refreshUsed, true);
    assert.strictEqual(res.effective.rechargeSkipped, false,
      'the round eventually still charges normally; refresh is not a skipped recharge in held-fire simulation');
    assert.strictEqual(res.summary.roundComplete, false, 'the test cap stops the loop');
  } finally {
    Sim.CONFIG.maxCasts = oldMax;
  }
}

{
  const res = simulate(['BURST_3', 'SPITTER', 'RESET']);
  const c1 = cast(res, 1);
  const resets = spells(c1).filter(n => n.spellId === 'RESET');
  assert.strictEqual(resets.length, 2, 'the first refresh reloads, and the remaining draw can hit RESET again');
  assert.deepStrictEqual(ids(c1.zoneAfterPreload.deck), [], 'second refresh leaves the deck empty');
  assert.strictEqual(res.casts.length, 1, 'the empty deck ends the round');
  assert.strictEqual(res.summary.refreshCount, 2);
  const firstResetEvent = res.deckModel.events.find(e =>
    e.type === 'node' && e.kind === 'spell' && e.nid === resets[0].nid);
  assert.ok(firstResetEvent);
  assert.deepStrictEqual(ids(firstResetEvent.snapshot.deck), ['BURST_3', 'SPITTER', 'RESET'],
    'the first refresh restores slot order');
}

console.log('OK: trigger payloads, Add Trigger, Divide, Burst X, conditions and refresh-loop semantics pass.');
