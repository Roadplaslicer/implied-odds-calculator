// Three worked spots. Run: node examples/worked.js
const C = require('../calc.js');
const usd = x => (x < 0 ? '-$' : '$') + Math.abs(x).toFixed(2);
const pct = x => (x * 100).toFixed(1) + '%';
const spots = [
  { name: 'Textbook 4-out draw (turn, $10 pot, $1 call)', outs: 4, street: 'turn', pot: 10, call: 1, future: 1 },
  { name: 'Flush draw on the turn ($100 pot, $40 call, $100 more if it hits)', outs: 9, street: 'turn', pot: 100, call: 40, future: 100 },
  { name: 'Open-ended straight draw on the flop, two cards to come ($60 pot, $20 call)', outs: 8, street: 'both', pot: 60, call: 20, future: 0 }
];
for (const s of spots) {
  const a = C.analyse(s);
  console.log(s.name);
  console.log('  hit chance        ' + pct(a.hitProbability));
  console.log('  pot odds need     ' + pct(a.potOddsEquity));
  console.log('  with implied need ' + pct(a.impliedEquity));
  console.log('  future needed     ' + usd(a.requiredFuture));
  console.log('  EV pot only       ' + usd(a.evPotOnly));
  console.log('  EV with future    ' + usd(a.evWithFuture));
  console.log('');
}
