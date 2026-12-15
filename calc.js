// Pot odds, implied odds and outs math for Texas Hold'em draws.
// Dependency-free; works in the browser (window.ImpliedOdds) and in Node (require).
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.ImpliedOdds = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function check(name, v, min) {
    if (typeof v !== 'number' || !isFinite(v) || v < min) {
      throw new RangeError(name + ' must be a number >= ' + min);
    }
  }

  // Share of the final pot you must win for a call to break even.
  // pot = chips in the middle including the bet you face, call = the amount to call.
  function requiredEquity(pot, call, future) {
    check('pot', pot, 0); check('call', call, 0.000001);
    future = future === undefined ? 0 : future;
    check('future', future, 0);
    return call / (pot + call + future);
  }

  // Odds of hitting at least one out with one card to come.
  function hitOneCard(outs, unseen) {
    check('outs', outs, 0); check('unseen', unseen, 1);
    if (outs > unseen) throw new RangeError('outs cannot exceed unseen cards');
    return outs / unseen;
  }

  // Odds of hitting at least one out with two cards to come (flop to river).
  function hitTwoCards(outs, unseen) {
    check('outs', outs, 0); check('unseen', unseen, 2);
    if (outs > unseen) throw new RangeError('outs cannot exceed unseen cards');
    var miss = ((unseen - outs) / unseen) * ((unseen - outs - 1) / (unseen - 1));
    return 1 - Math.max(miss, 0);
  }

  // Extra winnings (beyond the current pot) needed on later streets for a call to break even.
  // Negative means the pot odds alone already pay.
  function requiredFuture(pot, call, hitProbability) {
    check('pot', pot, 0); check('call', call, 0.000001);
    if (!(hitProbability > 0 && hitProbability <= 1)) throw new RangeError('hitProbability must be in (0, 1]');
    return call * (1 - hitProbability) / hitProbability - pot;
  }

  // Expected value of calling, assuming you win pot + future on a hit and lose only the call on a miss.
  function callEV(pot, call, hitProbability, future) {
    check('pot', pot, 0); check('call', call, 0); check('future', future || 0, 0);
    return hitProbability * (pot + (future || 0)) - (1 - hitProbability) * call;
  }

  // Everything for one spot. street: 'turn' (flop to turn, 47 unseen), 'river' (turn to river, 46 unseen),
  // 'both' (flop to river, two cards, 47 unseen). Unseen can be overridden with opts.unseen.
  function analyse(opts) {
    var street = opts.street || 'turn';
    var unseen = opts.unseen || (street === 'river' ? 46 : 47);
    var p = street === 'both' ? hitTwoCards(opts.outs, unseen) : hitOneCard(opts.outs, unseen);
    var future = opts.future || 0;
    var potOnly = requiredEquity(opts.pot, opts.call, 0);
    return {
      hitProbability: p,
      potOddsEquity: potOnly,
      impliedEquity: requiredEquity(opts.pot, opts.call, future),
      requiredFuture: p > 0 ? requiredFuture(opts.pot, opts.call, p) : Infinity,
      evPotOnly: callEV(opts.pot, opts.call, p, 0),
      evWithFuture: callEV(opts.pot, opts.call, p, future),
      profitable: callEV(opts.pot, opts.call, p, future) > 0
    };
  }

  // Outs table: 1..20 outs for the turn card, the river card and both cards.
  function outsTable(maxOuts) {
    var rows = [];
    for (var o = 1; o <= (maxOuts || 20); o++) {
      rows.push({
        outs: o,
        turn: hitOneCard(o, 47),
        river: hitOneCard(o, 46),
        both: hitTwoCards(o, 47),
        rule4: Math.min(o * 4, 100) / 100,
        rule2: o * 2 / 100
      });
    }
    return rows;
  }

  return { requiredEquity: requiredEquity, hitOneCard: hitOneCard, hitTwoCards: hitTwoCards,
           requiredFuture: requiredFuture, callEV: callEV, analyse: analyse, outsTable: outsTable };
});
