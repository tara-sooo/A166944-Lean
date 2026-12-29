# What the reduction buys on the two actual orientations

This ledger uses only the [R120 asymmetric partner](../round-120/asymmetric-semiprime-matching-and-largest-factor-removal.md), at $u=.48,\ v=.01$. The other R120 weights and the [R117 Chen minorant](../round-117/signed-chen-scorecard.md) have separate accounts. No favorable terms have been imported from them.

## Fixed quantities

Use $L=\log x$, $H=\Pi_2 x/L$, $M=H/L$, $\delta=1/3650$. All sums over $(m,y)$ include $(n,n+2)$ and $(n+2,n)$ for every integer $x/2\le n\le x-2$. See [the full definitions](short-divisors.md). With $F=A-1_{\mathbb P}$ put
$$
  R=\sum_{(m,y)} B(m)F(y),\qquad
  R_J=\sum_{\substack{(m,y)\\ m\ {\rm squarefree},\ P^-(m)>x^\delta\\
                             3\le\Omega(m)\le J}} B(m)F(y).
$$
Here $B$ includes $P^+(m)\le x^{.52}$. On the same physical pairs write
$$
 Q_{GG}=\sum_n G(n)G(n+2)\big(\log n+\log(n+2)\big)
                 \qquad(G=P=1_{\mathbb P}\ \text{or}\ G=A).
$$
Both $Q$ sums count each physical pair once, with both logarithms. If $N_2$ counts twin pairs in this interval then $Q_{PP}\le 2LN_2$. R120 gives, for $a_*=\log(33/16)$,
$$
     2N_2/M\ \ge\ Q_{PP}/H
       =2(1-a_*)+Q_{AA}/H-R/H+o(1),\qquad Q_{AA}\ge0 .          \tag{12}
$$
The bare term $2(1-a_*)$ exceeds $.552162321546$. A positive $R$ is adverse. A positive $Q_{AA}$ is favorable.

## Estimates obtained on paper here

Every charge below is an upper bound on a limsup in units $H$. None is an effective finite-$x$ threshold.

| Part of the actual sum | Quantity bounded | Upper |
| --- | --- | ---: |
| [At least one factor of $m$ at most $x^\delta$](bands.md) | sum over orientations of absolute values of signed sums | 0.000482467594 |
| Repeated prime on the remaining support | sum of absolute values, by the reciprocal-square tail | 0 |
| [At least 35 prime factors on the remaining support](fourier-tail.md) | sum of absolute grouped coefficients times absolute partners | 0.001047742505 |
| Combined $\lvert R-R_{34}\rvert$ | two-sided, rounded once | 0.001530210098 |
| [Extra deletion $R_{34}-T_{34}$](triples.md) | upper only | 0.0078125 |
| Combined $R-T_{34}$ | upper only, rounded once | 0.009342710098 |

The [generator](fourier.py) uses exact fractions before rounding the [joint figures](fourier.json) outwards. The sum of two already rounded displays can be larger by one unit in the last place. The separate [degree-47 route](degree-47.md) gives $\limsup |R-R_{46}|/H\le .001737011233$ with no Fourier step. Its tail overlaps the first route.

## Conditional tests, each still open

For any entry below, suppose its **own** sum divided by $H$ is at most the stated target along an unbounded sequence of slabs. Subtract its error allowance and its target from the bare term in (12), discard the nonnegative $Q_{AA}$, and divide by two. The strict slack absorbs $o(1)$. The indicated twin-pair lower then holds on all sufficiently large members of that sequence.

| Sum | Allowance for deletion | Sufficient upper target | Consequent lower on $N_2/M$ |
| --- | ---: | ---: | ---: |
| $R_{30}$ | 0.250810483529 | 0.290 | 0.005 |
| $R_{31}$ | 0.066642725633 | 0.475 | 0.005 |
| $R_{32}$ | 0.017501333772 | 0.524 | 0.005 |
| $R_{33}$ | 0.004752500201 | 0.537 | 0.005 |
| $R_{34}$ | 0.001530210098 | 0.540 | 0.005 |
| $R_{46}$ (alternative) | 0.001737011233 | 0.540 | 0.005 |
| $T_{34}$ | 0.009342710098 | 0.540 | 0.0014 |
| $T_{34}$ | 0.009342710098 | 0.532 | 0.0054 |

In $T_{34}$ retain at most one prime factor above $x^{.48}$, and at degree three only the weighted semiprime partner. The true prime partner can still occur at degrees 4–34. Different rows of this table are alternatives. Discarding a signed region does not impose a monotone ordering on the sums.

If there were only finitely many twins, $Q_{PP}$ would eventually vanish, so (12) would imply
$$
 \liminf R_{34}/H>.5505,\qquad \liminf T_{34}/H>.5428 .
$$
These are consequences of that hypothesis. They give no unconditional contradiction.

## How far away is an actual upper?

There is a coarse **signed** upper for $R_{34}$. The ordinary one-variable sum of $A$ is $(a_*+o(1))x/(2L)$ by R120. Use (7) in [the partner estimate](fourier-tail.md) with parent $g=A$, and $A(y)\le|F(y)|$. Bounding the log pair by $2L$ gives $\limsup Q_{AA}/H\le 12a_*$. Thus (12) with $Q_{PP}\ge0$ only yields
$$
       \limsup R_{34}/H\le 2+10a_*+.001531 <9.25 .
$$
This argument cannot even move below the bare term by improving a nonnegative upper on $Q_{AA}$ alone. The direct bound from (8) on the sum of absolute row contributions for degrees 3–34 is below $3{,}250{,}462$ in the same units, and also covers any subset of those rows. Neither estimate approaches the required sign control.

The remaining comparison is between actual prime and weighted semiprime partners against the **same signed** $U(m)$. For a concrete next test, (11) isolates the adverse three-factor/weighted-semiprime sum with at most one large prime. Its weight is explicitly nonnegative by the three-factor formula. It must be accounted for together with both signs from degrees 4–34 or offset against an actual favorable term of (12). Any comparison must retain the original slab and both orientations. No frequency for the sign examples in [the finite checks](finite.md) is assumed.
