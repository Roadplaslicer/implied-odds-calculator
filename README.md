# Implied Odds Calculator

Implied odds are your pot odds after you add the money you expect to win on later streets when your draw comes in. This small tool computes the equity you need, your chance to hit and the future winnings that make a call break even: open `index.html` or use `calc.js` from Node.

![Implied odds calculator: pot odds, outs and required future winnings for poker draws](assets/banner.webp)

```text
$ npm run examples
Flush draw on the turn ($100 pot, $40 call, $100 more if it hits)
  hit chance        19.1%
  pot odds need     28.6%
  with implied need 16.7%
  future needed     $68.89
  EV pot only       -$13.19
  EV with future    $5.96
```

Updated 15.12.2026. Poker is gambling and this is a study tool for players aged 18 or over. The numbers describe the cards, not your results; decide how much you can afford to lose before you play.

## Pot odds formula

Pot odds tell you what share of the final pot you pay for a call. Put `P` for the pot including the bet you face and `C` for the call:

```text
required equity = C / (P + C)
```

Calling $40 into a $100 pot needs 40 / 140 = 28.6% equity. A flush draw with one card to come hits 19.1% of the time, so the pot odds alone say fold.

## Implied odds formula

Implied odds add the expected extra winnings `X` to the pot:

```text
required equity = C / (P + C + X)
X needed        = C * (1 - p) / p - P
```

Here `p` is your chance to hit. The second line comes from setting the expected value of the call to zero, `p * (P + X) - (1 - p) * C = 0`. Both formulas assume you fold when you miss and win `X` extra when you hit. The full derivation and the caveats are in [docs/formulas.md](docs/formulas.md).

## Outs table

The table is exact, counted from 47 unseen cards after the flop and 46 after the turn. The last column is the rule of 4 for comparison.

| Outs | Turn (1 of 47) | River (1 of 46) | Flop to river | Rule of 4 |
|---:|---:|---:|---:|---:|
| 1 | 2.1% | 2.2% | 4.3% | 4% |
| 2 | 4.3% | 4.3% | 8.4% | 8% |
| 3 | 6.4% | 6.5% | 12.5% | 12% |
| 4 | 8.5% | 8.7% | 16.5% | 16% |
| 5 | 10.6% | 10.9% | 20.4% | 20% |
| 6 | 12.8% | 13.0% | 24.1% | 24% |
| 7 | 14.9% | 15.2% | 27.8% | 28% |
| 8 | 17.0% | 17.4% | 31.5% | 32% |
| 9 | 19.1% | 19.6% | 35.0% | 36% |
| 10 | 21.3% | 21.7% | 38.4% | 40% |
| 11 | 23.4% | 23.9% | 41.7% | 44% |
| 12 | 25.5% | 26.1% | 45.0% | 48% |
| 13 | 27.7% | 28.3% | 48.1% | 52% |
| 14 | 29.8% | 30.4% | 51.2% | 56% |
| 15 | 31.9% | 32.6% | 54.1% | 60% |
| 16 | 34.0% | 34.8% | 57.0% | 64% |
| 17 | 36.2% | 37.0% | 59.8% | 68% |
| 18 | 38.3% | 39.1% | 62.4% | 72% |
| 19 | 40.4% | 41.3% | 65.0% | 76% |
| 20 | 42.6% | 43.5% | 67.5% | 80% |

The rule of 4 is close up to about 8 outs. At 15 outs it says 60% and the exact figure is 54.1%, because the second card cannot be counted twice. The rule of 2 for a single card is a little low instead: 9 outs give 18% by the rule and 19.1% exactly.

## Worked examples

All three come from `examples/worked.js`, so the figures below are what the code prints.

| Spot | Hit chance | Pot odds need | Future winnings needed | EV with the future you entered |
|---|---:|---:|---:|---:|
| 4 outs on the turn, $10 pot, $1 call | 8.5% | 9.1% | $0.75 | +$0.02 (future $1) |
| 9 outs on the turn, $100 pot, $40 call | 19.1% | 28.6% | $68.89 | +$5.96 (future $100) |
| 8 outs on the flop, two cards, $60 pot, $20 call | 31.5% | 25.0% | none, pot odds pay | +$5.16 (future $0) |

The first row is the textbook case from the [pot odds article on Wikipedia](https://en.wikipedia.org/wiki/Pot_odds): four outs, a $1 call into $10, and one more $1 bet expected on the river after a hit. The third row only holds if you can see both cards for one call. If the opponent bets again on the turn, enter the turn and the river as two separate spots.

## Using the web tool

Open `index.html` in a browser. There is no build step and no network request.

1. Enter the pot including the bet you face, then the amount to call.
2. Enter your outs and choose how many cards are still to come.
3. Enter the extra winnings you realistically expect after a hit. Leave it at 0 to see pot odds only.

The results update as you type. A negative number for "future winnings needed" means the pot odds already pay.

To use the maths in code:

```js
const C = require('./calc.js');
C.analyse({ outs: 9, street: 'turn', pot: 100, call: 40, future: 100 });
// { hitProbability: 0.1915, potOddsEquity: 0.2857, requiredFuture: 68.89, evWithFuture: 5.96, profitable: true, ... }
```

Run the tests with `npm test`. They cover the Wikipedia example, the exact two-card probabilities and the invalid inputs.

## What to enter as future winnings

This is the number that decides everything and the one nobody can calculate for you. A short stack or a tight opponent who folds to a third bet pushes it toward zero, and so does a board where your hit is obvious to everyone. Be careful with draws that can make the second best hand, such as the low end of a flush: when you hit and still lose, the future money works against you. That is reverse implied odds, and the honest fix is to enter a smaller number. For hand-against-hand equity rather than draw counting, see the [poker odds calculator](https://roadplaslicer.github.io/slot-rtp-data/poker-odds-calculator/?utm_source=github&utm_medium=readme&utm_campaign=Roadplaslicer), and for the betting rounds themselves see the [poker rules and hand rankings](https://roadplaslicer.github.io/slot-rtp-data/poker-rules/?utm_source=github&utm_medium=readme&utm_campaign=Roadplaslicer).

## FAQ

### What are implied odds in poker?

Implied odds are pot odds that include the money you expect to win on later betting rounds if your draw hits. They are always at least as good as the plain pot odds.

### How do you calculate implied odds?

Divide the call by the pot plus the call plus the future winnings you expect: `C / (P + C + X)`. Compare the result with your chance to hit.

### What is the difference between pot odds and implied odds?

Pot odds use only the chips already in the middle. Implied odds add a guess about chips that are not there yet, which is why they carry more uncertainty.

### How many outs do I need to call?

It depends on the price. Convert the call into required equity, then pick the row of the outs table that matches or beats it, using the column for the cards still to come.

### What are reverse implied odds?

They describe spots where hitting your hand can still lose you more money later, for example a weak flush against a bigger one. Lower your future winnings when that risk is real.

## License

MIT, see [LICENSE](LICENSE). Pot odds background: [Wikipedia, Pot odds](https://en.wikipedia.org/wiki/Pot_odds).
