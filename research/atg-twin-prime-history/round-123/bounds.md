# Distribution and absolute tail costs of two marks

These are paper estimates using [R122](../round-122/correction.md), [R121's positive sieve](../round-121/bands.md) and [the R122 Fourier estimate](../round-122/tail.md). Use the [pair definitions](pair-signs.md). All costs include both orientations, in units $H$. No signed pair-density estimate is assumed.

## 1. Short divisibilities of a marked product

Consider the lower and upper ranges separately with the following exponents. In each range $Q=pq$ has upper exponent $t$, the short test is $Qd\le x^\rho$, and an auxiliary squarefree $b\le x^\alpha$ divides $m$.

| Range | $t$ | $\rho$ | $\alpha$ | $\rho+\alpha$ | $\rho-t-\alpha$ |
| --- | ---: | ---: | ---: | ---: | ---: |
| Lower | .46 | .48 | $72/3650$ | $912/1825$ | $1/3650$ |
| Upper | .48 | .49 | $36/3650$ | $3649/7300$ | $1/7300$ |

Both last-column gaps are positive and both modulus exponents are strictly below $1/2$. For the corresponding piece $Y^{(i)}$ of $Y$, in each orientation and for every fixed $N$,
$$
 \sum_{\substack{1\le b\le x^\alpha\\ b\ {\rm squarefree}}}
       \left|\sum_{b\mid m} Y^{(i)}(m,y)\right|\ll_N xL^{-N}.    \tag{2}
$$
The constant coefficient $b=1$ is included. Expand before applying distribution. Even moduli have zero contribution. On odd moduli use the reduced class $\pm2$ of $y$ modulo $[b,Qd]$, where brackets denote lcm. The number of representations is at most the fourth power of the divisor count since $b,p,q,d$ all divide this modulus. The mark weights are bounded by $4L$. [R121 short-divisors §3](../round-121/short-divisors.md) gives the total discrepancy at arbitrary log precision, even with separate signs chosen for each $b$.

For the principal part split $d=ef$ on the Möbius support with $e\mid\operatorname{rad}(bQ)$ and $(f,bQ)=1$. The exact reciprocal is
$$
  \frac{1}{\varphi([b,Qd])}
   =\frac{\prod_{\ell\mid(e,Q)}\ell^{-1}}{\varphi([b,Q])\varphi(f)} .
$$
If $e\mid b$, the odd $f$-sum ends at $x^\rho/(Qe)\ge x^{\rho-t-\alpha}$, so its $\mu(f)/\varphi(f)$ sum coprime to $bQ$ saves every log power by [R122 §2](../round-122/correction.md). Otherwise some prime of $Q$ divides $e$ without dividing $b$, and its reciprocal saves $x^{-\delta}$ even with the absolute $f$-sum. This includes all repeated-prime overlaps before any squarefree restriction on $m$. Grouping $b,p,q,e$ by $[b,Q]$ costs a fixed divisor power against the reciprocal totient, with total at most a fixed log power. This proves (2).

## 2. Small factors

In [R121 (4)](../round-121/bands.md) use the partner cutoff $b_0=.01$, sieve length $x^{.07}$ and divisibility modulus $D_0\le x^{.57}$. Both partner types require $P^-(y)>x^{.01}$. The square expansion's rounding loss is negligible since $.57+6(.07)<1$. The fixed-band coefficient $.6$ there can be replaced by $.38$, since
$$
        .32/(1-(\delta+.01)/.07)<.38.
$$
The varying-band upper with an absolute constant times $D_0/\varphi(D_0)$ follows from the same proof. Without an additional specified prime the divisor split uses exponent at most $.5+72\delta<.52$. The resulting error estimates scale by $(.38/.6)(.005/.01)=19/60$. This change applies to the original and singleton terms as well as the new pair terms.

For clarity, band $i$ is $(x^{\theta_i},x^{3\theta_i}]$ with $\theta_i=\delta 3^{-i-1}$. The earlier truncated binomial prefixes and the first omitted binomial at rank $K_i+1$ use divisibility exponent at most $36\delta$ for $K_i=22+2i$ or $72\delta$ for $K_i=46+2i$. The later, smaller primes remain tested exactly. For a pointwise upper $C L\tau(m)$ on the partner support (or the summed version below), put $k=K_0+1$. The contribution after summing the telescoping error is at most
$$
 C\,\frac{4(.38)}{.01}\,9(3650)^2
   \frac{2.2^k}{k!}\left(1-\frac{81(2.2)^2}{(k+1)(k+2)}\right)^{-1}.
$$
This uses the summable majorant of R121 §3. Equation (2) evaluates the complete polynomial for each new mark. For the singleton use R122 (3), and for the original sum use R121 (1) for its nonconstant part.

| Component | $k$ | $C$ | Upper on small-factor loss |
| --- | ---: | ---: | ---: |
| Original $B(A-P)$ | 23 | 1 | .000152781405 |
| R122 $Z$ | 47 | 3650 | $10^{-22}$ |
| Lower $Y$ | 47 | $4\binom{3650}2$ | $10^{-22}$ |
| Upper $Y$ | 23 | 10 (summed) | .001527814046 |

For the lower range there are at most 3650 eligible prime divisors and the partner types are disjoint. For the upper range first take pairs with $p>x^{.12}$. If any occur, at most six slots with multiplicity exceed $x^{.12}$ since $.46+5(.12)>1$. For a pair with multiplicities $i,j$,
$$
 \tau(m/Q)/\tau(m)=\frac{ij}{(i+1)(j+1)}\le ij/4 .
$$
Summing $ij$ over eligible distinct pairs uses at most $\binom62$ slot pairs. This costs $15/4$.

If $p\le x^{.12}$ then $q>x^{.34}$, with at most two such slots counted with multiplicity. For each $p$,
$$
 \sum_q \tau(m/(pq))\le\tau(m/p)\sum_q j/(j+1)\le \tau(m/p).
$$
In the positive remainder from [R121 (5)](../round-121/bands.md), the product $a$ of the band primes is coprime to $p>x^\delta$. Write $m=apt$ and bound $\tau(m/p)\le\tau(a)\tau(t)$. After splitting the divisor count of $t$ at its square root, the divisibility modulus $D_0=apd$ has exponent at most $(1+36\delta+.12)/2<.57$. The same smaller-prime suffix is intact. On summing over $p$, this costs at most an additional $\sum_{x^\delta<p\le x^{.12}}1/p=\log(438)+o(1)$ times the original positive bound. For variable bands the corresponding sum with $1/(p-1)$ stays bounded. Thus $15/4+\log(438)<10$ is a **summed** multiplier. No bound by ten times $\tau(m)$ on each integer is assumed. See [Pairs.lean](Pairs.lean). Repeated primes on the remaining rough part cost $O(x^{1-\delta+o(1)})$ by reciprocal squares and the pointwise bounds.

## 3. Pair tails

Use the [improved partner estimate](response.md) with cap $4.11$ in place of $6$ in [R122 (8)](../round-122/tail.md). The total degree is fixed at $j=k+1$ on $\mathcal D$. Write $t_p=\log p/L$, $\sigma=\log m/L$ and insert $L=\sigma^{-1}\sum_{r\mid m}\log r$ with $r$ prime into the absolute majorant for $Y$. Keep the alternating sum within each pair before taking its absolute value. All upper estimates apply to each physical orientation. The divisor subset tests are fixed finite product sectors. As in R122, thresholds involving $\sigma$ may be taken at its limit 1 in the ordinary integrals, since the differing nonempty subset sums lie in strips of vanishing reciprocal measure. If the range or a weight depends on $r$, first split the lower and upper ranges, replace the weights by their caps 4 and 1 and drop the range condition only after it has supplied any needed threshold bound.

There are two cases for each fixed range.

1. **$r$ belongs to the marked pair.** The other specified prime has a reciprocal integral of mass at most $h=6.018$ after tilting. Complementation on the remaining $k-1$ slots gives a single high test at $\sigma-\rho$, apart from sign. Divide by $(k-1)!$. The role of $r$ distinguishes it from the other member of the unordered pair. There is no extra factor 2.
2. **$r$ lies outside the pair.** On the $k-2$ remaining slots, subsets omitting $r$ use cutoff $\rho-t_p-t_q\ge.01$. For subsets containing $r$ take complements to obtain the cutoff $\sigma-\rho$. These are exactly the two tests in [Pairs.outside](Pairs.lean). Bound their absolute values separately. The pair has reciprocal mass at most $h^2$ and is unordered, so divide by $2(k-2)!$. The 2 from the two tests cancels this 2. The range condition on $p,q$ is retained until the uniform bound at threshold $.01$ is applied.

In both cases the sorted products of the remaining slots have total log mass at most one, so the factor $e^5<149$ applies just once to the entire reciprocal integral. Use R122's $D_n$ with threshold lower bound $w_0=.01$ and smoothing width $\eta=1/1540000000$. This preserves $\eta/w_0$ but changes the final log-frequency bin. [pair_budget.py](pair_budget.py) reevaluates the bins and all costs at the changed values. In detail the integrated bound is
$$
 D_n=\frac{2\cdot4.11\cdot149}{n!}
 \left(\frac{7.3^n/n+\sum_i w_i b_i^n}{3.14}
             +\frac{\eta n}{w_0}(2h)^{n-1}\right)
$$
with $w_i,b_i$ from [R122 (9)–(10)](../round-122/tail.md). The final weight is $1+\log(2\delta/(1000\eta))$. Writing $T(s)=\sum_{n\ge s}D_n$, we obtain for **degrees above $J$** the bounds
$$
 \begin{array}{ll}
   B(A-P) & T(J),\\
   Z & T(J)+2hT(J-1),\\
   Y & (4+1)\big(hT(J-1)+h^2T(J-2)\big).
 \end{array}                                                    \tag{3}
$$
Here the 5 in the last line adds two independent range majorants. Within a range the two partner tests are disjoint and the larger weight suffices against $A+P$. We retain $1/(k-1)!$ and $1/(k-2)!$ in their respective terms through the definition of $D_n$. The geometric remainder after index 49 follows from $D_{n+1}/D_n\le2h/n$. Only the numerical series runs to infinity, since the underlying number of prime factors is bounded by 3650. See [the ledger](ledger.md) for all three charges.
