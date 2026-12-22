/* Node tests for Noita's advanced copy / Greek / random-copy actions.
 * Run: node tests/advanced-copy-test.js
 *
 * These assertions follow the action implementations in the game's
 * data/scripts/gun/gun_actions.lua and gun.lua (in particular ALPHA, GAMMA,
 * TAU, MU, PHI, SIGMA, OMEGA, ZETA, DUPLICATE, DRAW_RANDOM*,
 * RANDOM_SPELL/PROJECTILE/MODIFIER/STATIC_PROJECTILE and RANDOM_EXPLOSION).
 */
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const appDir = path.resolve(__dirname, '..');
const dataCode = fs.readFileSync(path.join(appDir, 'data', 'spells-data.js'), 'utf8');
const sandbox = { window: {} };
vm.runInNewContext(dataCode, sandbox);
const Sim = require(path.join(appDir, 'simulator.js'));
Sim.init(sandbox.window.NOITA_SPELL_DATA);

function wand(over = {}) {
  return Object.assign({
    name: 'test', shuffle: false, spellsPerCast: 1,
    castDelay: 0.17, rechargeTime: 0.33, manaMax: 100000, manaCharge: 0, spread: 0
  }, over);
}

function simulate(deck, cfg = {}) {
  return Sim.simulateRound(Object.assign({
    wand: wand(cfg.wand),
    deck,
    alwaysCast: cfg.alwaysCast || [],
    seed: cfg.seed == null ? 1 : cfg.seed,
    conditions: cfg.conditions,
    otherWands: cfg.otherWands,
    unlockedFlags: cfg.unlockedFlags
  }, {}));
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
function countId(nodes, id) {
  return nodes.filter(n => n.spellId === id).length;
}
function childrenOfId(nodes, id) {
  const node = nodes.find(n => n.spellId === id);
  assert.ok(node, 'node ' + id + ' exists');
  return (node.children || []).filter(n => n.kind === 'spell');
}
function directChildIds(node) {
  return (node.children || []).filter(n => n.kind === 'spell').map(n => n.spellId);
}
function levels(nodes, id) {
  return nodes.filter(n => n.spellId === id).map(n => n.recursionLevel);
}

// --- Alpha / Gamma / Tau -------------------------------------------------
{
  const res = simulate(['GAMMA', 'LIGHT_BULLET']);
  const c1 = cast(res, 1);
  const nodes = spells(c1);
  assert.deepStrictEqual(directChildIds(nodes.find(n => n.spellId === 'GAMMA')), ['LIGHT_BULLET'],
    'Gamma copies the last card in the deck');
  assert.strictEqual(c1.cost, 40, 'Gamma copy does not pay the copied spell cost');
  assert.strictEqual(c1.delayFrames, 10 + 15 + 3, 'Gamma and copied Light Bullet delays both apply');
  assert.ok(ids(c1.zoneAfterPreload.deck).includes('LIGHT_BULLET'), 'Gamma does not remove the copied card');
}

{
  const res = simulate(['BOMB', 'ALPHA']);
  const c1 = cast(res, 1);
  const c2 = cast(res, 2);
  assert.strictEqual(uses(c1.zoneAfterDiscard.discard, 'BOMB'), 2,
    'normal discard settlement reduces Bomb from 3 to 2 after cast 1');
  const alpha = spells(c2).find(n => n.spellId === 'ALPHA');
  assert.deepStrictEqual(directChildIds(alpha), ['BOMB'], 'Alpha copies the first card in the discard pile');
  assert.strictEqual(c2.cost, 40, 'Alpha copy does not pay Bomb mana');
  assert.strictEqual(uses(c2.zoneAfterPreload.discard, 'BOMB'), 2,
    'copying from the discard pile does not consume the target use');
  assert.strictEqual(uses(c2.zoneAfterDiscard.discard, 'BOMB'), 2,
    'the copied Bomb is not settled again as a hand card');
}

{
  const res = simulate(['ALPHA']);
  const c1 = cast(res, 1);
  const nodes = spells(c1);
  const alphas = nodes.filter(n => n.spellId === 'ALPHA');
  assert.strictEqual(alphas.length, 3, 'Alpha copies itself from hand until the recursion limit');
  assert.deepStrictEqual(alphas.map(n => n.recursionLevel), [0, 1, 2]);
  assert.strictEqual(c1.cost, 40, 'self-copying Alpha only pays its own mana');
}

{
  const res = simulate(['TAU', 'TAU', 'LIGHT_BULLET']);
  const c1 = cast(res, 1);
  const nodes = spells(c1);
  assert.strictEqual(nodes.filter(n => n.spellId === 'TAU').length, 3,
    'Tau recursion produces three Tau actions before recursion limit');
  assert.deepStrictEqual(levels(nodes, 'TAU'), [0, 1, 2]);
  assert.strictEqual(nodes.filter(n => n.spellId === 'LIGHT_BULLET').length, 3,
    'the Tau recursion example produces three Light Bullets');
  assert.ok(nodes.some(n => n.spellId === 'TAU' && n.note && n.note.includes('递归')),
    'the failed recursive branch is annotated');
}

// --- Omega ----------------------------------------------------------------
{
  const res = simulate(['OMEGA', 'SCATTER_3', 'SPITTER', 'SPITTER_TIER_2', 'SPITTER_TIER_3']);
  const c1 = cast(res, 1);
  const nodes = spells(c1);
  const omega = nodes.find(n => n.spellId === 'OMEGA');
  assert.deepStrictEqual(directChildIds(omega),
    ['SCATTER_3', 'SPITTER', 'SPITTER_TIER_2', 'SPITTER_TIER_3'],
    'Omega scans the deck, skipping the Omega card in hand');
  assert.strictEqual(c1.cost, 320, 'Omega copies are free');
  assert.ok(ids(c1.zoneAfterPreload.deck).includes('SPITTER'), 'Omega does not remove copied cards');
}

{
  const res = simulate(['OMEGA', 'RESET', 'LIGHT_BULLET']);
  const c1 = cast(res, 1);
  const omega = spells(c1).find(n => n.spellId === 'OMEGA');
  assert.deepStrictEqual(directChildIds(omega), ['LIGHT_BULLET'],
    'Omega always skips RESET in the deck');
  assert.ok(ids(c1.zoneAfterPreload.deck).includes('RESET'), 'the skipped RESET stays in the deck');
}

{
  const res = simulate(['GAMMA', 'RESET', 'SPITTER', 'SPITTER_TIER_2', 'SPITTER_TIER_3', 'OMEGA']);
  const c1 = cast(res, 1);
  const nodes = spells(c1);
  assert.strictEqual(countId(nodes, 'SPITTER'), 2,
    'Gamma -> Omega(rec1) -> Omega(rec2) copies each Spitter-tier card twice');
  assert.strictEqual(countId(nodes, 'SPITTER_TIER_2'), 2);
  assert.strictEqual(countId(nodes, 'SPITTER_TIER_3'), 2);
  const omegaLevels = levels(nodes, 'OMEGA');
  assert.deepStrictEqual(omegaLevels, [1, 2], 'Omega is recursive when copied from the deck');
  assert.ok(nodes.some(n => n.spellId === 'OMEGA' && n.note && n.note.includes('递归')),
    'the rec3 Omega attempt is refused and annotated');
  assert.strictEqual(c1.cost, 40, 'Gamma -> Omega copy chain only pays Gamma');
}

{
  const res = simulate(['OMEGA', 'LIGHT_BULLET', 'MU', 'DAMAGE']);
  const c1 = cast(res, 1);
  const nodes = spells(c1);
  assert.strictEqual(nodes.filter(n => n.spellId === 'LIGHT_BULLET').length, 2,
    'Mu clears the draw lock after copying Damage, so its own draw still fires');
  const mu = nodes.find(n => n.spellId === 'MU');
  assert.deepStrictEqual(directChildIds(mu), ['DAMAGE', 'LIGHT_BULLET'],
    'Mu copies Damage (draw suppressed) and then draws a Light Bullet');
  assert.deepStrictEqual(ids(c1.zoneAfterPreload.hand), ['OMEGA', 'LIGHT_BULLET']);
  assert.deepStrictEqual(ids(c1.zoneAfterPreload.deck), ['MU', 'DAMAGE'],
    'the draw shifts the deck by one, which also makes Omega skip the shifted Damage');
}

// --- Duplicate ------------------------------------------------------------
{
  const res = simulate(['DAMAGE', 'LIGHT_BULLET', 'DUPLICATE', 'BUBBLESHOT', 'CHAINSAW'],
    { wand: { spellsPerCast: 2 } });
  const c1 = cast(res, 1);
  const nodes = spells(c1);
  assert.strictEqual(countId(nodes, 'DAMAGE'), 2, 'Duplicate copies the hand Damage');
  assert.strictEqual(countId(nodes, 'LIGHT_BULLET'), 2, 'Duplicate copies the hand Light Bullet');
  assert.strictEqual(countId(nodes, 'BUBBLESHOT'), 1, 'Damage drawn after the snapshot is not copied again');
  assert.strictEqual(countId(nodes, 'CHAINSAW'), 1, 'Duplicate\'s own final draw is not copied');
  assert.deepStrictEqual(ids(c1.zoneAfterPreload.hand),
    ['DAMAGE', 'LIGHT_BULLET', 'DUPLICATE', 'BUBBLESHOT', 'CHAINSAW'],
    'all hand cards drawn during the cast are present at preload end');
}

{
  const res = simulate(['BOMB', 'DUPLICATE'], { wand: { spellsPerCast: 2 } });
  const c1 = cast(res, 1);
  assert.strictEqual(countId(spells(c1), 'BOMB'), 2, 'Duplicate invokes Bomb without adding it to hand');
  assert.strictEqual(uses(c1.zoneAfterPreload.hand, 'BOMB'), 3,
    'the copied Bomb does not consume a use immediately');
  assert.strictEqual(uses(c1.zoneAfterDiscard.discard, 'BOMB'), 2,
    'the real Bomb is settled once at the end of the cast');
}

// --- Copy Random series ---------------------------------------------------
{
  const res = simulate(['BURST_3', 'LIGHT_BULLET', 'SPITTER', 'DRAW_RANDOM', 'CHAIN_BOLT']);
  const c1 = cast(res, 1);
  const nodes = spells(c1);
  const drawRandom = nodes.find(n => n.spellId === 'DRAW_RANDOM');
  assert.deepStrictEqual(directChildIds(drawRandom), ['CHAIN_BOLT'],
    'Draw Random cannot select cards already in hand; only Chain Bolt remains');
}

{
  const res = simulate(['BURST_2', 'LIGHT_BULLET', 'DRAW_RANDOM', 'DAMAGE']);
  const c1 = cast(res, 1);
  const nodes = spells(c1);
  assert.strictEqual(countId(nodes, 'DAMAGE'), 2,
    'copying a modifier also executes its draw, redrawing the original Damage');
  assert.ok(ids(c1.zoneAfterPreload.hand).includes('DAMAGE'));
}

{
  const res = simulate(['BURST_2', 'LIGHT_BULLET', 'DRAW_RANDOM_X3', 'DAMAGE']);
  const c1 = cast(res, 1);
  const nodes = spells(c1);
  assert.strictEqual(countId(nodes, 'DAMAGE'), 4,
    'Draw Random x3 invokes Damage three times and the first draw redraws Damage');
  assert.ok(ids(c1.zoneAfterPreload.hand).includes('DAMAGE'));
}

{
  const res = simulate(['BURST_2', 'LIGHT_BULLET', 'DRAW_3_RANDOM', 'DAMAGE']);
  const c1 = cast(res, 1);
  const nodes = spells(c1);
  assert.strictEqual(countId(nodes, 'DAMAGE'), 2,
    'Draw 3 Random keeps its initial datasize of one after the first card is drawn');
}

{
  const res = simulate(['BURST_2', 'LIGHT_BULLET', 'DRAW_RANDOM', 'BLACK_HOLE']);
  const c1 = cast(res, 1);
  assert.strictEqual(countId(spells(c1), 'BLACK_HOLE'), 1, 'Draw Random invokes Black Hole once');
  assert.strictEqual(uses(c1.zoneAfterPreload.deck, 'BLACK_HOLE'), 2,
    'the selected finite spell loses one use immediately and stays in the deck');
  assert.strictEqual(uses(c1.zoneAfterPreload.hand, 'BLACK_HOLE'), undefined,
    'the selected card does not enter the hand');
}

{
  const res = simulate(['BURST_2', 'LIGHT_BULLET', 'DRAW_3_RANDOM', 'BLACK_HOLE']);
  const c1 = cast(res, 1);
  assert.strictEqual(countId(spells(c1), 'BLACK_HOLE'), 3,
    'Draw 3 Random can select the same card three times');
  assert.strictEqual(uses(c1.zoneAfterPreload.deck, 'BLACK_HOLE'), 0,
    'each successful Draw 3 Random selection consumes one use');
}

{
  const res = simulate(['BURST_2', 'LIGHT_BULLET', 'DRAW_RANDOM_X3', 'BLACK_HOLE']);
  const c1 = cast(res, 1);
  assert.strictEqual(countId(spells(c1), 'BLACK_HOLE'), 3, 'Draw Random x3 invokes Black Hole 3 times');
  assert.strictEqual(uses(c1.zoneAfterPreload.deck, 'BLACK_HOLE'), 2,
    'Draw Random x3 consumes only one use for the three invocations');
}

// --- Mu timing / mana save and restore ------------------------------------
{
  const res = simulate(['MU', 'LIGHT_BULLET', 'DAMAGE_FOREVER'], { wand: { manaMax: 1000 } });
  const c1 = cast(res, 1);
  const nodes = spells(c1);
  const mu = nodes.find(n => n.spellId === 'MU');
  assert.deepStrictEqual(directChildIds(mu), ['DAMAGE_FOREVER', 'LIGHT_BULLET'],
    'Mu copies the modifier with draws disabled and then performs its own one draw');
  assert.strictEqual(c1.cost, 125, 'only Mu and the normally drawn Light Bullet cost mana');
  assert.strictEqual(c1.manaAfter, 875,
    'Damage Forever\'s mana-to-50 mutation is rolled back by Mu');
  assert.strictEqual(c1.delayFrames, 10 + 50 + 3,
    'Mu restores the copied modifier\'s cast delay (+15) but keeps its own +50');
  assert.strictEqual(uses(c1.zoneAfterPreload.deck, 'DAMAGE_FOREVER'), 20,
    'copying Damage Forever does not consume its uses');
}

{
  const res = simulate(['DAMAGE_FOREVER', 'LIGHT_BULLET'], { wand: { manaMax: 1000 } });
  const c1 = cast(res, 1);
  assert.strictEqual(c1.cost, 955,
    'Damage Forever converts 950 mana into the current damage pool; its normal draw costs 5 more');
  assert.strictEqual(c1.manaAfter, 45);
}

// --- Zeta -----------------------------------------------------------------
{
  const res = simulate(['ZETA', 'LIGHT_BULLET']);
  const c1 = cast(res, 1);
  const nodes = spells(c1);
  const zeta = nodes.find(n => n.spellId === 'ZETA');
  assert.deepStrictEqual(directChildIds(zeta), ['LIGHT_BULLET'],
    'Zeta always performs its own one-card draw even with no other wand');
  assert.strictEqual(c1.cost, 15, 'Zeta 10 + drawn Light Bullet 5');
}

{
  const res = simulate(['ZETA', 'LIGHT_BULLET'], { otherWands: [{ spells: ['BLACK_HOLE'] }] });
  const c1 = cast(res, 1);
  const nodes = spells(c1);
  const zeta = nodes.find(n => n.spellId === 'ZETA');
  assert.deepStrictEqual(directChildIds(zeta), ['BLACK_HOLE', 'LIGHT_BULLET'],
    'Zeta copies an action from another wand and then draws one card itself');
  assert.strictEqual(c1.cost, 15, 'the copied Black Hole costs no mana');
}

{
  const res = simulate(['ZETA', 'LIGHT_BULLET'], { otherWands: [{ alwaysCast: ['DAMAGE'] }] });
  const c1 = cast(res, 1);
  const nodes = spells(c1);
  const zeta = nodes.find(n => n.spellId === 'ZETA');
  assert.deepStrictEqual(directChildIds(zeta), ['DAMAGE', 'LIGHT_BULLET'],
    'Zeta scans always-cast children of other wands as well');
}

// --- Random action global table selection --------------------------------
{
  const all = Sim.getSpells();
  const saved = all.slice();
  function setPool(idsWanted) {
    all.length = 0;
    for (const id of idsWanted) {
      const s = Sim.getSpell(id);
      assert.ok(s, 'spell exists: ' + id);
      all.push(s);
    }
  }
  try {
    setPool(['LIGHT_BULLET']);
    let res = simulate(['RANDOM_SPELL', 'LIGHT_BULLET', 'SPITTER']);
    let c1 = cast(res, 1);
    let nodes = spells(c1);
    let random = nodes.find(n => n.spellId === 'RANDOM_SPELL');
    assert.deepStrictEqual(directChildIds(random), ['LIGHT_BULLET']);
    assert.strictEqual(random.randomAttempts, 1, 'a valid first pick is used immediately');
    assert.strictEqual(random.randomFallback, false);
    assert.deepStrictEqual(ids(c1.zoneAfterPreload.hand), ['RANDOM_SPELL'],
      'RANDOM_SPELL has no fixed own draw; the selected projectile does not draw one');
    assert.deepStrictEqual(ids(c1.zoneAfterPreload.deck), ['LIGHT_BULLET', 'SPITTER']);

    setPool(['DAMAGE']);
    res = simulate(['RANDOM_PROJECTILE', 'LIGHT_BULLET', 'SPITTER']);
    c1 = cast(res, 1);
    nodes = spells(c1);
    random = nodes.find(n => n.spellId === 'RANDOM_PROJECTILE');
    assert.deepStrictEqual(directChildIds(random), ['DAMAGE'],
      'after 101 type-mismatched picks the game still invokes the last picked action');
    assert.strictEqual(random.randomAttempts, 101, 'one initial pick plus 100 retries');
    assert.strictEqual(random.randomFallback, true);
    assert.strictEqual(countId(nodes, 'LIGHT_BULLET'), 1,
      'the fallback Damage action still performs its normal draw');
    assert.ok(ids(c1.zoneAfterPreload.hand).includes('RANDOM_PROJECTILE'));

    const flagged = Sim.getSpell('TENTACLE_TIMER');
    assert.ok(flagged && flagged._cls && flagged._cls.unlockFlag, 'Tentacle Timer has a spawn lock');
    setPool(['TENTACLE_TIMER']);
    res = simulate(['RANDOM_SPELL', 'LIGHT_BULLET', 'SPITTER'], { unlockedFlags: {} });
    c1 = cast(res, 1);
    nodes = spells(c1);
    random = nodes.find(n => n.spellId === 'RANDOM_SPELL');
    assert.deepStrictEqual(directChildIds(random), ['TENTACLE_TIMER'],
      'a locked action is still called by the 101-pick fallback');
    assert.strictEqual(random.randomAttempts, 101);
    assert.strictEqual(random.randomFallback, true);
  } finally {
    all.length = 0;
    for (const s of saved) all.push(s);
  }
}

// --- Random Explosion is Chaos Magic, not a copy spell ---------------------
{
  const res = simulate(['RANDOM_EXPLOSION', 'LIGHT_BULLET']);
  const c1 = cast(res, 1);
  const nodes = spells(c1);
  const boom = nodes.find(n => n.spellId === 'RANDOM_EXPLOSION');
  assert.strictEqual(boom.spell.type, '投射修正');
  assert.strictEqual(boom.isCopy, false);
  assert.deepStrictEqual(directChildIds(boom), ['LIGHT_BULLET'],
    'Random Explosion is a modifier that draws one card, not a deck scan');
  assert.strictEqual(nodes.filter(n => n.spellId === 'LIGHT_BULLET').length, 1);
  assert.strictEqual(uses(c1.zoneAfterDiscard.discard, 'RANDOM_EXPLOSION'), 29,
    'the modifier is settled once after a projectile was drawn');
}

console.log('OK: advanced copy / Greek / random / Duplicate / Zeta mechanics match the game action source.');
