# An optional triple correction away from the counted family

This is a separate choice of summand for the outside sum in [the ledger](ledger.md). It leaves the [lower bound (6)](moments.md) intact. At degree five it prevents any increase over the R122 value outside $\mathcal P$. At six factors new positive values really occur. The last section bounds the cost of using this correction in the full identity.

## 1. Definition

Run over unordered triples of **distinct** prime factors above $x^\delta$. For a triple with product $T$ and ordered log coordinates $i<j<k$ in units $L$, omit it if $i\le.08$ and $j\ge z(i)$ from the [pin table](pinned-signs.md). Use the following weights, zero elsewhere.

| Range | Extra condition | $\rho$ | $w_A$ | $w_P$ |
| --- | --- | ---: | ---: | ---: |
| $T\le x^{.46}$ | none | .48 | 30 | 6 |
| $x^{.46}<T\le D$ | $j>.095$ | .49 | 6 | 3/2 |

Put
$$
 X=L\sum_T (w_A A(y)+w_P P(y)) V_T,\qquad
 V_T=\sum_{d\mid m/T,\ Td\le x^\rho}\mu(d),\qquad W''=W'-X .
$$
All restrictions on $T$ can be evaluated on the triple alone. On the family $\mathcal P$, triples containing the pin are omitted and the others are too large since $3z>.48$. Thus $X=0$ there.

On $\mathcal D$ assume $\sigma=\log m/L>.99$. For $\Omega(m)\le4$ the correction is nonnegative, since at most one complementary prime exists and $m>x^\rho$. At degree five no two different complementary singleton extensions can be admitted. Otherwise the product of both extensions would give $Tm\le x^{.98}$. Hence $V_T$ is either 0 or 1 there. We prove the stronger
$$
   W''\le W\qquad (m\in\mathcal D\setminus\mathcal P,\ \Omega(m)=5). \tag{10}
$$
This compares to the entry **before the pair correction**. If $W>0$ it need not decide the sign.

## 2. What can make the pair correction negative?

Order the five slots by their log coordinates $a<b<c<d<e$. If $m/P^+(m)\le D$ then $Y=0$ by [R123 §2](../round-123/pair-signs.md). Otherwise every four-slot product exceeds $D$. Call a triple short when its sum is at most $.48$. Let $n$ count such triples. Any two of them share two slots, since their union cannot contain all five. Their complementary pairs intersect pairwise. Such an edge family is a star or contained in a triangle, so $n\le4$. If $n=4$ the short triples are all four triples on the first four slots by ordering.

For each lower-range pair $Q$ let $h_Q$ count short triples containing it. Then $V_Q=1-h_Q$. The total negative part in these units is bounded by
$$
  \sum_Q(h_Q-1)_+\le\sum_Q\binom{h_Q}{2}\le\binom n2.
$$
Indeed any two distinct short triples have only one common pair. Thus the lower-range adverse contribution to $-Y/L$ costs at most $(4,1)\binom n2$ on the two coefficients $(A,P)$.

In the upper pair range a negative $V_Q$ requires two complementary coordinates below $.03$ since the cutoff is $.49$ and the pair exceeds $.46$. The smaller endpoint of $Q$ is at most $.24$, hence the least triple has sum at most $.30$. There are at most three slots below $.03$ because all four-slot products exceed $D$. With exactly two, only the three pairs on the other slots can be negative. With three, the two remaining slots together exceed $.90$ and a pair on two tiny slots is too small. Only the six pairs joining the two groups are possible. In either case at most two complementary singletons can enter such a sum, so $V_Q\ge-1$ even if some two-slot extensions enter. The total extra cost is at most $(6,0)$.

## 3. Which triples pay?

If $a+b+c\le.46$, the first triple is active since $m$ is outside $\mathcal P$. Its $V_T=1$ because all four-slot products exceed $D$. The weights $(30,6)$ cover $(4,1)\binom42+(6,0)$.

Now take $a+b+c>.46$. The upper pair range has no adverse cost. If $n\le1$ there is nothing to pay. For $n\ge2$, $d+e<.54$ implies $c<.27$ and hence $b>.095$. Since $d\ge c>.46/3$, all four-slot products exceed $x^{.49}$. The first two triples $abc,abd$ in slot notation are short, their two least slots coincide with those of $m$, and both are active with $V_T=1$. They pay $(12,3)$, sufficient for $n\le3$. For $n=4$ one has $b+c+d\le.48$, so $b+c\le.32$ and $a>.14$. All four triples are active and pay $(24,6)$. This proves (10). [Transfer.lean](Transfer.lean) and [geometry.py](geometry.py) check the finite inequalities and incidence counts.

## 4. Cost of the comparison

We bound the absolute value of the **signed sum** of $X$ through degree $J$ on $\mathcal D$. An absolute sum of every retained term would not give these costs. Use the [R123 proof for pair marks](../round-123/bounds.md) with the following changes.

### Short moduli

On unrestricted $m$ take the lower and upper ranges separately. For squarefree $b\le x^\alpha$ use $\alpha=72\delta,36\delta$ respectively. The two exponents $\rho+\alpha$ are below $.5$ and the gaps $\rho-\max(\log T/L)-\alpha$ are at least $1/3650,1/7300$. For either piece $X_i$ in one orientation and every fixed $N$,
$$
        \sum_b\left|\sum_{b\mid m} X_i(m,y)\right|\ll_N xL^{-N}.
$$
In the proof of [R123 (2)](../round-123/bounds.md) the modulus is $[b,Td]$ and the representation count is bounded by its divisor count to the fifth power. Each of $b$, the three primes and $d$ divides it. Omit even moduli. The fixed weight, exclusion and middle-slot test on $T$ do not change the inner Möbius sum. For $d=ef$ with $e\mid\operatorname{rad}(bT)$ and $(f,bT)=1$, the reciprocal factor is
$$
 \frac{\prod_{\ell\mid(e,T)}\ell^{-1}}{\varphi([b,T])\varphi(f)}.
$$
For $e\mid b$ the lower gap gives the arbitrary logarithmic saving of [R122 §2](../round-122/correction.md). Otherwise the numerator saves $x^{-\delta}$. The absolute remaining divisor sums cost fixed powers of $L$ as in R123. This includes the constant term $b=1$ and treats overlaps before any squarefree restriction on $m$.

### Small prime factors

Apply [the product cutoff (12)](product-cut.md) with $C=30\binom{3650}3$ and restrict the preceding estimates to $b\le x^{36\delta}$. Both partner supports have least prime above $x^{.01}$, and each triple uses at most $\tau(m)$ divisors. This bounds the signed small-factor cost by $1.991\cdot10^{-17}$ in units $H$. Repeated primes on the remaining rough set cost $o(H)$ by the reciprocal-square bound with a fixed divisor power. Since $b=1$ was included in the short-modulus estimate, the unrestricted sum of $X$ is $o(H)$.

### Degrees above $J$

Use $h=6.018$ and the series denoted by $T(s)$ in [R123 (3)](../round-123/bounds.md), written $\mathcal T(s)$ here to distinguish it from the triple product. Distribute $L$ by $\sigma^{-1}\sum_{r\mid m}\log r$ over prime slots on $\mathcal D$. At degree $k+1$ there are two possibilities.

* If $r$ belongs to the triple, the other two tagged slots are unordered, with tilted mass at most $h^2/2$. Complementation leaves one high test at $\sigma-\rho$ on $k-2$ remaining slots.
* If $r$ is outside, the three tagged slots have mass at most $h^3/6$. The two tests on $k-3$ remaining slots use $\rho-\log T/L$ and $\sigma-\rho$. The first is at least $.01$ on the retained range. Use that fact before dropping the range restriction.

The factorials for permuting the remaining slots are in $\mathcal T$. The same tilt, smoothing width and shifted majorant $4.11$ as in R123 apply. Taking the two range maxima $30+6$ gives the additional absolute tail bound in units $H$
$$
 36\left(\frac{h^2}{2}\mathcal T(J-2)+\frac{h^3}{3}\mathcal T(J-3)\right).
$$
For $J=40$ this is at most $.003159815374$. Including the other costs with the new product cutoff gives a total at most $.003211064266$ before rounding the components separately. See [pin_budget.json](pin_budget.json). The finite degree-six increase is included in the outside sum itself, never in the tail.
