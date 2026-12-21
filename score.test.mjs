import {test} from 'node:test';
import assert from 'node:assert/strict';
import {score, csv} from './score.js';

const sales = {name:'Sales', direction:'up', target:100, actual:80, weight:60};
const time = {name:'Wait time', direction:'down', target:5, actual:10, weight:40};
const run = (a={}, b={}) => score([{...sales,...a},{...time,...b}]);

test('weighted total', () => assert.equal(run().total,68));
test('biggest gap by points', () => assert.equal(run().priority.name,'Wait time'));
test('overachievement cannot hide a miss', () => assert.equal(run({actual:150}).total,80));
test('zero wait is full credit', () => assert.equal(run({},{actual:0}).total,88));
test('zero sales earns no points', () => assert.equal(run({actual:0}).total,20));
test('no gap at full credit', () => assert.equal(run({actual:100},{actual:4}).priority,null));
test('ignore zero weight', () => assert.equal(run({weight:0},{weight:100}).total,50));
test('require exactly 100', () => assert.throws(()=>run({weight:59}),/total/));
test('reject fractions', () => assert.throws(()=>run({weight:1.5}),/whole/));
test('missing or negative actual', () => {
  for(const actual of [null, NaN, -1, Infinity, '']) assert.throws(()=>run({actual}),/actual/);
});
test('positive targets only', () => assert.throws(()=>run({target:0}),/target/));
test('invalid direction', () => assert.throws(()=>run({direction:'sideways'}),/direction/));
test('CSV escapes quotes and includes total', () => {
  const data=csv(run({name:'Revenue, "net"'}));
  assert.ok(data.includes('"Revenue, ""net"""'));
  assert.ok(data.endsWith('Total,,100,,,,68.00,'));
});
