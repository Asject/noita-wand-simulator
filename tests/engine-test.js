/* Node smoke tests for the wand engine. Run: node tests/engine-test.js */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const appDir = path.resolve(__dirname, '..');
const dataCode = fs.readFileSync(path.join(appDir, 'data', 'spells-data.js'), 'utf8');
const sandbox = { window: {} };
vm.runInNewContext(dataCode, sandbox);
const Sim = require(path.join(appDir, 'simulator.js'));
Sim.init(sandbox.window.NOITA_SPELL_DATA);

function treeLines(node, indent = '') {
  let line = '';
  if (node.kind === 'root') line = 'ROOT ' + node.name;
  else if (node.kind === 'cast') line = '#cast ' + node.index + ' delay=' + (node.delayFrames/60).toFixed(3) + 's cost=' + node.cost;
  else if (node.kind === 'skip') line = 'SKIP ' + node.name + ' (' + node.reason + ')';
  else line = (node.edgeLabel ? '[' + node.edgeLabel + '] ' : '') + (node.edgeType || '') + ' ' + node.name + (node.isCopy ? ' (copy)' : '') + (node.isAlways ? ' (always)' : '') + (node.isSimplified ? ' ~' : '');
  const lines = [indent + line];
  for (const c of node.children || []) lines.push(...treeLines(c, indent + '  '));
  return lines;
}
function wand(over = {}) {
  return Object.assign({ name: 'test', shuffle: false, spellsPerCast: 1, castDelay: 0.17, rechargeTime: 0.33, manaMax: 300, manaCharge: 100, spread: 0 }, over);
}
function run(label, cfg) {
  const res = Sim.simulateRound(cfg);
  console.log('\n=== ' + label + ' ===');
  console.log('casts', res.summary.castCount, 'time', res.summary.totalTimeSeconds.toFixed(3), 'mana', res.summary.minMana, '->', res.summary.finalMana, 'cost', res.summary.totalManaCost, 'skipped', res.summary.skipped, 'nodes', res.summary.nodeCount, 'complete', res.summary.roundComplete, 'reason', res.summary.endReason, 'trunc', res.summary.truncated);
  console.log('effective', JSON.stringify({
    castDelay: res.effective.castDelays.map(f=>f/60),
    recharge: res.effective.rechargeSeconds,
    spread: res.effective.spreads,
    rechargeSkipped: res.effective.rechargeSkipped
  }));
  console.log(treeLines(res.root).join('\n'));
  return res;
}

run('simple two sparks, splc1', { wand: wand({ manaMax: 100 }), deck: ['LIGHT_BULLET','LIGHT_BULLET'], seed: 1 });
run('multicast 3', { wand: wand(), deck: ['BURST_3','LIGHT_BULLET','LIGHT_BULLET','LIGHT_BULLET'], seed: 1 });
run('trigger payload', { wand: wand(), deck: ['BURST_2','LIGHT_BULLET','BURST_3','DAMAGE','DIGGER','DIGGER','DIGGER','LIGHT_BULLET'], seed: 1 });
run('always cast add mana', { wand: wand({castDelay: 0.17, manaMax: 80, manaCharge: 25}), deck: ['LIGHT_BULLET'], alwaysCast: ['MANA_REDUCE'], seed: 1 });
run('double trigger', { wand: wand(), deck: ['LIGHT_BULLET_TRIGGER_2','LIGHT_BULLET','LIGHT_BULLET','LIGHT_BULLET'], seed: 1 });
run('wrap case', { wand: wand({spellsPerCast: 1}), deck: ['LIGHT_BULLET','LIGHT_BULLET_TRIGGER'], seed: 1 });
run('mana skip', { wand: wand({manaMax: 10, manaCharge: 0}), deck: ['BLACK_HOLE','LIGHT_BULLET'], seed: 1 });
run('alpha copy', { wand: wand({manaMax: 100, rechargeTime: 0.33}), deck: ['LIGHT_BULLET','ALPHA','LIGHT_BULLET'], seed: 1 });
run('myriad all', { wand: wand({manaMax: 400}), deck: ['BURST_X','LIGHT_BULLET','LIGHT_BULLET','LIGHT_BULLET'], seed: 1 });
run('reset', { wand: wand(), deck: ['RESET','LIGHT_BULLET','LIGHT_BULLET'], seed: 1 });
run('add trigger', { wand: wand(), deck: ['ADD_TRIGGER','LIGHT_BULLET','LIGHT_BULLET'], seed: 1 });
run('divide 2', { wand: wand(), deck: ['DIVIDE_2','LIGHT_BULLET'], seed: 1 });
run('chainsaw set delay', { wand: wand({castDelay: 0.5, rechargeTime: 1.0, manaMax: 100}), deck: ['BURST_2','BURST_2','CHAINSAW','LIGHT_BULLET','LIGHT_BULLET','LIGHT_BULLET'], seed: 1 });
const a = Sim.simulateRound({ wand: wand({shuffle: true}), deck: ['LIGHT_BULLET','BURST_2','LIGHT_BULLET','LIGHT_BULLET'], seed: 42 });
const b = Sim.simulateRound({ wand: wand({shuffle: true}), deck: ['LIGHT_BULLET','BURST_2','LIGHT_BULLET','LIGHT_BULLET'], seed: 42 });
const c = Sim.simulateRound({ wand: wand({shuffle: true}), deck: ['LIGHT_BULLET','BURST_2','LIGHT_BULLET','LIGHT_BULLET'], seed: 43 });
console.log('\nshuffle deterministic 42==42', JSON.stringify(a.initialOrder) === JSON.stringify(b.initialOrder), '42==43', JSON.stringify(a.initialOrder) === JSON.stringify(c.initialOrder));
console.log('order 42', a.initialOrder, 'order 43', c.initialOrder);
