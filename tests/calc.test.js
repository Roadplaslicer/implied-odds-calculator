const test = require('node:test');
const assert = require('node:assert');
const C = require('../calc.js');
const near = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) < e, a + ' vs ' + b);

test('pot odds: $1 call into a $10 pot needs 1/11', () => near(C.requiredEquity(10, 1), 1 / 11));
test('implied pot of $11 needs 1/12 (Wikipedia example)', () => near(C.requiredEquity(10, 1, 1), 1 / 12));
test('4 outs on the turn hit 4/47', () => near(C.hitOneCard(4, 47), 4 / 47));
test('9 outs on the flop hit 34.97% by the river', () => near(C.hitTwoCards(9, 47), 0.3496763, 1e-6));
test('8 outs on the flop hit 31.45% by the river', () => near(C.hitTwoCards(8, 47), 0.3145, 1e-4));
test('zero outs never hit', () => { near(C.hitOneCard(0, 47), 0); near(C.hitTwoCards(0, 47), 0); });
test('required future winnings for 4 outs, $10 pot, $1 call is $0.75', () => {
  near(C.requiredFuture(10, 1, 4 / 47), 0.75);
});
test('EV is zero exactly at the required future winnings', () => {
  const p = C.hitOneCard(9, 46), f = C.requiredFuture(100, 40, p);
  near(C.callEV(100, 40, p, f), 0);
});
test('required future is negative when pot odds already pay', () => {
  assert.ok(C.requiredFuture(100, 10, C.hitOneCard(9, 47)) < 0);
});
test('analyse flags a profitable call only with enough future money', () => {
  const base = { outs: 9, street: 'river', pot: 100, call: 40 };
  assert.strictEqual(C.analyse({ ...base, future: 0 }).profitable, false);
  assert.strictEqual(C.analyse({ ...base, future: 100 }).profitable, true);
});
test('outs table has 20 rows and both >= turn', () => {
  const t = C.outsTable();
  assert.strictEqual(t.length, 20);
  t.forEach(r => assert.ok(r.both >= r.turn));
});
test('bad input throws', () => {
  assert.throws(() => C.requiredEquity(-1, 5));
  assert.throws(() => C.requiredEquity(10, 0));
  assert.throws(() => C.hitOneCard(50, 47));
  assert.throws(() => C.requiredFuture(10, 1, 0));
});
