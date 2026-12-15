# Formulas behind the implied odds calculator

Symbols: `P` is the pot including the bet you face, `C` is the amount you must call, `p` is the chance that your draw arrives, `X` is the money you expect to win on later streets when it does.

## Pot odds

Break-even equity for a call is the share of the final pot you are paying for:

```
required equity = C / (P + C)
```

A $40 call into a $100 pot needs 40 / 140 = 28.6%.

## Hit chance

With `o` outs and `u` unseen cards (47 after the flop, 46 after the turn, from your own point of view):

```
one card to come:   p = o / u
two cards to come:  p = 1 - ((u - o) / u) * ((u - o - 1) / (u - 1))
```

Nine outs on the flop give 9/47 = 19.1% for the turn, 9/46 = 19.6% for the river after a miss and 35.0% to hit by the river.

## Implied odds

Add the expected future winnings to the pot you are playing for:

```
required equity with implied odds = C / (P + C + X)
```

Setting the expected value of the call to zero, `p * (P + X) - (1 - p) * C = 0`, and solving for `X` gives the number the tool reports as "future winnings needed":

```
X = C * (1 - p) / p - P
```

A negative `X` means the pot odds alone already pay for the call.

## What the formula assumes

- A miss costs only the call. You fold to any later bet.
- A hit wins the pot plus `X` and nothing more. If you can also lose a share of the time when you hit (a flush against a bigger flush), shrink `X` before you enter it. That effect is called reverse implied odds.
- With two cards to come, the tool treats the call as covering both cards. If you will face another bet on the turn, run the turn and the river as two separate spots.

## Rule of 2 and 4

A common shortcut multiplies outs by 4 on the flop and by 2 on the turn. The table in the README shows where it holds (up to about 8 outs) and where it drifts upward.
