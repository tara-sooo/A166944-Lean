# Two specified primes and the signs on small degrees

## 1. Fixed objects and the changed summand

Use [R120](../round-120/asymmetric-semiprime-matching-and-largest-factor-removal.md) and [R122 (1)–(2)](../round-122/correction.md). In particular $x/2\le n\le x-2$, and the two orientations are $(m,y)=(n,n+2),(n+2,n)$. Write $L=\log x$, $H=\Pi_2 x/L$, $M=H/L$, $u=.48$, $v=.01$, $\delta=1/3650$, $D=x^u$. The partner is either a prime ($P$) or a weighted squarefree semiprime ($A$). At $y=rs$, $r<s$ primes, the weight $A$ is zero up to $r=x^v$, then $\log r/\log y$ up to $r=D$, then 1. These are the original partners.

The raw expanding coefficient is
$$
 B(m)=1_{\Omega(m)\ge3,\ P^+(m)\le x^{.52}}U(m),\qquad
 U(m)=\sum_{\substack{d\ell k=m\\d>D,\ \ell>x^v}}\mu(d)\Lambda(\ell).
$$
For each prime $q\mid m$, $x^\delta<q\le x^{1/3}$, write $Z_q=\sum_{d\mid m/q,\,qd\le D}\mu(d)$. As in R122, $Z_A=L\sum_q Z_q$ and $Z_P=\sum_{q>x^v,\,m/q>D^2}(\log q)Z_q$ over these slots. Thus the old corrected entry is
$$
 W=(B-Z_A)A(y)+(-B-Z_P)P(y).
$$

Now select **unordered** pairs of distinct primes $p<q$ of $m$, both above $x^\delta$. Put $Q=pq$. For each row of the table use the indicated cutoff and weights. All other pairs have zero weight.

| Range | $\rho$ | $\lambda_A$ | $\lambda_P$ |
| --- | ---: | ---: | ---: |
| $Q\le x^{.20}$ | .48 | 5/2 | 1 |
| $x^{.20}<Q\le x^{.46}$ | .48 | 4 | 1 |
| $x^{.46}<Q\le D$ | .49 | 1 | 0 |

The first two rows form the lower range. The third is the upper range. Including small $p$ there matters for the [lower bound on what was discarded](credit.md). For each listed pair define
$$
  V_Q=\sum_{\substack{d\mid m/Q\\Qd\le x^\rho}}\mu(d),\qquad
  Y_i=L\sum_Q\lambda_i V_Q\quad(i=A,P),
  \qquad Y=Y_A A(y)+Y_P P(y),\qquad W'=W-Y .                   \tag{1}
$$
Only $d$ carries the Möbius sign. The two thresholds leave room to handle short divisibilities in [the analytic estimates](bounds.md). The partner coefficients in $W'$ differ from those of $W$ also above degree four.

Work for the remainder of this note on $\mathcal D$, the squarefree $m$ with $P^-(m)>x^\delta$. Take $x$ sufficiently large that $m>x^{.96}=D^2$. Call a prime large if it exceeds $D$. Call a product short if it is at most $D$. An adverse entry means a positive term in the upper we seek.

## 2. Vanishing and signs through degree three

The [R122 support calculation](../round-122/signs.md) gives $W\le0$ through degree three. At degree one or two no pair is eligible. On a triple a selected pair contributes $V_Q=1$ since $m>x^\rho$. Thus $W'\le0$ here too.

For degree at least four let $p_*=P^+(m)$ and $h=m/p_*$. If $h\le D$, then $p_*>D$ cannot belong to a selected pair. The product $Qp_*$ exceeds the relevant cutoff, including in the upper range because there $Q>x^{.46}$. Every divisor of $h/Q$ is eligible, giving the complete Möbius sum zero since $h/Q>1$. Hence $Y=W=0$.

If there are two large primes, their complementary product is below $x^{.04}$. A selected pair lies in that product, and the sum again ranges over all divisors of the complement after removing the pair and both large primes. This gives 1 at degree four and 0 in higher degrees. Here $W=0$ and $Y\ge0$. There cannot be three large primes.

## 3. Every four-factor entry

Write $m=abcd$, $a<b<c<d$. Assume $abc>D$ and at most one large factor. All triples exceed $D$. Form the short-pair graph of [R122 (6)](../round-122/signs.md). Its $e$ edges either make a star centered at $a$ (possibly empty) or the triangle on $a,b,c$. Each lower-range mark gives $V_Q=1$. In the upper range at most one complementary singleton can enter, since two would imply $m\le x^{.98}/Q<x^{.52}$. Thus $V_Q\ge0$ throughout. See [Pairs.lean](Pairs.lean).

### Prime partner

By R122 the only possible positive entry is the triangle $bc\le D<d$. There $-B-Z_P$ equals $\log d$ plus the logs of some of $a,b,c$, at most $L$. In this case $ab\le(abc)^{2/3}<x^{.52\cdot 2/3}<x^{.46}$, so one lower-range mark suffices with weight 1. Consequently $-B-Z_P-Y_P\le0$ everywhere.

### Semiprime partner, at least one lower-range pair

In the following bounds $Z_A$ may be negative. Its subtraction must be included. Each lower-range pair pays at least $2.5L$.

* One edge gives $Z_A\ge0$ and $B\le2L$.
* With two edges the center $a$ is the only vertex with a possible negative singleton mark, so $Z_A\ge-L$. R122 (6) gives $B\le2\log a+\log b+\log c\le L$ since $a\le d$. The presence of a large isolated prime only lowers the relevant slot coefficients.
* With a three-edge star, $Z_A\ge-2L$ and $B\le2\log a\le L/2$.
* In a triangle, $B\le L/2$. Indeed for $d>D$ it equals $-\log d$, and for $d\le D$ it is $\log m-2\log d\le(\log m)/2$. The latter uses the R122 observation that all four exceed $x^v$. Also $Z_A\ge-3L$. Two lower-range pairs, or just one paying $4L$, suffice. If the sole lower-range pair pays $2.5L$, then $ab\le x^{.20}$ and $ac>x^{.46}$. Hence $a\le x^{.10}$ and $c>x^{.36}$. At most two of the triangle vertices carry a singleton mark, giving $Z_A\ge-2L$.

Thus $B-Z_A-Y_A\le0$ in these cases.

### Semiprime partner, no lower-range pair

Now $ab>x^{.46}$. Since $b^2\le cd<x^{.54}$ one has $a>x^{.19}$. Also $c>x^{.23}$ and $d<x^{.31}$. All four singleton marks are active and all short pairs qualify in the upper range. Every triple is above $x^{.49}$, so each short pair gives $V_Q=1$. Put $\sigma=\log m/L\in(.96,1]$. The exact coefficients are
$$
     B/L=(2-e)\sigma+\sum_{Q\ \mathrm{short}}\frac{\log Q}{L},
     \qquad Z_A/L=4-2e,\qquad Y_A/L=e .
$$
For $0\le e\le3$ we have $(2-e)\sigma+.48e-4+2e\le e$. This includes the edge-free case. [Four.lean](Four.lean) checks the inequalities, and the [upper-range example](finite.md) shows why the last range matters.

## 4. When there is no short triple

Assume the degree is at least five and the product of the three least primes exceeds $D$. We show $W'\le0$ on this entire region.

### Five factors

Order the primes $a<b<c<d<f$. The hypothesis on $abc$ gives $c>x^{.16}$ and $df<x^{.52}$, so $d<x^{.26}$ and $f<x^{.36}$. Also $ab>x^{.22}$. Every lower-range pair pays $4L$ on $A$ and $L$ on $P$, since no triple is short. There are at least four such pairs. Indeed $a\le x^{.20}$ gives $ad\le x^{.46}$, accounting for $ab,ac,ad$. If $af>x^{.46}$ then $bc\le x/(afd)<x^{.38}$ supplies the fourth.

Upper-range marks are nonnegative. If two complementary singletons entered, each would be at most $x^{.03}$. Together with the smaller tagged prime, at most $x^{.24}$, this would give a short triple. With at most one singleton the empty subset pays for it and the full three-slot subset cannot enter.

Let $e$ count short pairs, $d_i$ be the vertex degrees and $\ell_i=1_{p_i>x^v}\log p_i$. No individual prime is large. With all triples long, expansion gives
$$
   B=\sum_i\ell_i\,[3-(e-d_i)],\qquad
   Z_{p_i}=1-d_i \quad\text{on eligible singleton marks}.
$$
Indeed the high test on the other four slots includes $6-(e-d_i)$ pairs, four triples with negative sign and one positive quadruple. There are at least four singleton marks on $A$ since $d<x^{.26}$. Therefore
$$
 (B-Z_A)/L\le\max(0,7-e)+2e-4\le16 \qquad(0\le e\le10).
$$
Here $d_i\le4$ and the sum of incidences on marked slots is at most $2e$. Also $B\ge-3L$. For $Z_P$ each eligible slot has $p_i<x^{.04}$ and multiplier at least $-3$. Hence $(-B-Z_P)/L\le3+5\cdot3\cdot.04=3.6$. The four pairs cover both upper bounds.

### Six or more factors

At six factors $a<b<c<d<f<g$, one has $c>x^{.16}$ and $fg<x^{.36}$. Also $abc>D$ and $bc\le(x/a)^{2/5}$ imply $a>x^{.13}$. Since $fg<x^{.36}$ and $f>x^{.16}$, $g<x^{.20}$. All 15 pairs are in the second row of the table and each has $V_Q=1$. No prime singleton mark on $P$ fires. Each long subset sum on five complementary slots is $-10+5-1=-6$, so $B=-6\log m$. All six $A$ singleton marks have value $-4$. Thus $B-Z_A\le24L$ and $-B-Z_P\le6L$, covered by $60L$ and $15L$ respectively.

At degree at least seven the three least factors have product at most $x^{3/7}<D$. See [ShortTriple.lean](ShortTriple.lean) for the finite inequalities.

## 5. Restricted sum

Let $S_J$ be the sum of $W'$ on $\mathcal D$ with
$$
 5\le\Omega(m)\le J,\qquad m/P^+(m)>D,\qquad
 \#\{p\mid m:p>D\}\le1,\qquad p_1p_2p_3\le D
$$
where $p_1<p_2<p_3$ are the three least prime factors. Keep both partner types. All dropped entries on $\mathcal D$ through degree $J$ are nonpositive. In fact $Y\ge0$ on degrees through four and $Y=0$ outside the old common support at degrees above four. These facts permit the [direct comparison with R122](ledger.md).
