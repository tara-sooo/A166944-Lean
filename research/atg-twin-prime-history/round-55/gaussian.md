# Joint Gaussian limits on actual prime dyads

This is the paper consequence for the finite-terminal alternative. We also get a family of projected limits without assuming that alternative. We use [the moment estimates for marked factors](transfer.md), [the second-moment identity](covariance.md) and [the covariance lower bound](positive.md).

## 1. Statement and two applications

Suppose scalar $F$ satisfies the hypotheses of the covariance note. Write $c=c_F$, $G=F-c\log$ and assume

$$
                    \sup_{p\in E}|G(p)|<\infty .                \tag{1}
$$

Thus either $E$ is finite or $c=0$, given bounded $F$ on terminals. Let $\sigma^2$ be the limit of $B(u)/u$ there. For every fixed integer $m\ge1$,

$$
 E_{\pi_u}\left(\frac{G(p)}{\sqrt u}\right)^m
        \longrightarrow g_m,\qquad
 g_{2j}=(2j-1)!!\,\sigma^{2j},\quad g_{2j+1}=0.                \tag{2}
$$

These are the moments of a centered Gaussian, allowing variance zero. Here $g_0=1$. Convergence in law follows by the method of moments since the Gaussian is moment determinate. The law on roots is the normalized **reciprocal** law. The [uniform prime law](variance-gap.md) is handled separately in §2 of that note by partial summation at the root. Bounded density ratios alone would not identify the same limit for every reweighting. A lower for the probability of an event under this law does transfer up to a factor of two to counting measure in the dyad.

* Under finite $E$, take **all** genuine terminal pair counts $\Phi=(\Phi_t)_{t\in U}$, where $U$ lists the upper endpoints, and append the charge $Q$. Every linear combination satisfies (1). By (2) and Cramér–Wold the centered vector divided by $\sqrt u$ has a joint Gaussian limit, positive definite by the [lower bound](positive.md). In particular the limiting charge still has strictly positive conditional variance given the limiting vector of pair counts. This statement concerns the limiting Gaussian. It gives no local limit at a specified exact integer vector.
* Without the finiteness hypothesis, take any finite list $F_1,\ldots,F_d$ of **distinct prime occurrence counts** and put $Y_i=F_i-(c_i/c_Q)Q$. Here $c_Q>0$ by [R54](../round-54/charge.md), $c_i=c_{F_i}$. All linear combinations have slope zero and are bounded on terminals. Therefore $Y/\sqrt u$ has a positive definite Gaussian limit by the same argument. One may instead use distinct terminal pair counts. The number of coordinates must be fixed before $u$ grows.

The second assertion applies to internal labels too. It explains why a demonstration of arbitrarily many independent fluctuating history observables alone would not settle the number of terminal labels.

## 2. Uniform bounds for all fixed moments

Write $M_j(u)=E_{\pi_u}|G|^j$. By (1) and the covariance identity $M_2(u)\ll u$. We show $M_m(u)\ll_m u^{m/2}$ for every even $m\ge4$. Fix such $m$, use $k=m$ in [transfer](transfer.md), and suppose inductively on log-height that $M_m(v)\le M v^{m/2}$ at all $\log 4\le v\le u-\log 2$, $M\ge1$. Use successive strips of width $\log 2$. Constants below are independent of $M$. By interpolation for $1\le j\le m$,

$$
 M_j(v)\ll_m M^{(j-2)_+/(m-2)} v^{j/2}.
$$

Summing reciprocal dyads gives the same bound with $u$ instead of $v$ for $\sum_{q\le R}|G(q)|^j/q$. For $j=m$ the leading coefficient in this last estimate is at most $2/m+o(1)$ times $M u^{m/2}$, by $Z_v\sim(\log 2)/v$ and the mesh $\log2$.

Expand $T^m$ for $T=\sum_{q\le R,\ q\mid D(p)} G(q)$ with distinct divisors. Classify terms by a partition of the $m$ positions into blocks for equal primes. With block sizes $j_1,\ldots,j_l$, assign distinct ordered primes to the blocks in order of their first positions. On product at most $R$, formula (1) of the transfer note applies to these tags by summing over at most $l!$ orders. The one-block diagonal contributes at most

$$
                   (2/m+o(1)) M u^{m/2}+O_m(1).
$$

Changing $1/q$ to $1/(q-1)$ on the diagonal costs $O_m(1)$ by the pointwise log bound. Every partition with at least two blocks contributes in absolute value at most

$$
            O_m\big(M^{(m-3)/(m-2)}u^{m/2}\big)
$$

on this product range, since $\sum_i(j_i-2)_+\le m-3$ and $1/(q-1)\ll1/q$. For products exceeding $R$, (3) of the transfer note costs $o(Mu^{m/2})$. There the relevant sum only runs over $q\le R$, so the inductive dyad bound suffices. Equivalently cover the last partial dyad below $X$ by $(X/2,X]$.

The $L^m$ cost of replacing $T$ by $G$ is $o(M^{1/m}\sqrt u)$ by §§3–4 there and (1) here. The triangle inequality gives a strict margin since $(2/m)^{1/m}<1$. First fix a sufficiently large starting height for the terms independent of $M$ after normalization. Then take $M$ sufficiently large for the mixed terms and the bounded initial range. This closes the induction and proves all required absolute bounds, including odd orders by interpolation.

## 3. Identification of the moments

The cases $m=1,2$ follow from (4) and (5) of [the covariance note](covariance.md), since $J_E$ eventually vanishes or $c=0$. Assume (2) up to $m-1$ for a fixed $m\ge3$. By the absolute bounds just proved, §§2–4 of the transfer note and Hölder, the $m$th moment of $G$ equals the sum of the following expressions over set partitions, to $o(u^{m/2})$:

$$
 D_{\mathbf j}(u)=
       \sum_{\substack{q_1,\ldots,q_l\ \text{distinct}\\
                       \prod_i q_i\le R}}
                    \prod_{i=1}^l\frac{G(q_i)^{j_i}}{q_i}.      \tag{3}
$$

For odd $m$ use (5) of the transfer note at that order with $\lambda=m/2$, now that the absolute bounds are known. The relative errors in (1) there are harmless after summing absolute products. The denominator changes cost $O_m(u^{(m-1)/2})$ since at least one factor then has a convergent sum with $q^{-2}$. The same argument handles coincident labels when dropping the distinctness restriction.

For mixed blocks replace $G(q)^{j}$ in the separate factors of (3) by $g_j(\log q)^{j/2}$ at a total error $o(u^{m/2})$. Indeed for $j<m$ the induction and dyadic summation give

$$
 \sup_{w\le u}\left|
  \sum_{q\le e^w}
      \frac{G(q)^j-g_j(\log q)^{j/2}}{q}\right|
                  =o(u^{j/2}) .
$$

A partial last dyad costs $O(1+u^{\max(0,j/2-1)})$ by the absolute bounds. For a replacement hold all other primes fixed. The product condition is exactly an upper cutoff for this one sum. Use absolute bounds for the remaining factors. Reimpose distinctness after replacement.

To see the value of the comparison sum **including** the one-block comparison term, assign an independent auxiliary $N(0,\sigma^2)$ variable to each distinct prime factor $q\le R$ of $D(p)$, conditionally on $p$, and multiply it by $\sqrt{\log q}$. This is only an evaluation of the Gaussian polynomial. Actual divisors and their histories have not been sampled independently. The $m$th moment of this auxiliary sum is

$$
            g_m\,E_{\pi_u}\left(\sum_{q\le R,\ q\mid D(p)}
                                  \log q\right)^{m/2}
                    = g_m u^{m/2}+o(u^{m/2}).
$$

Indeed a prime factor above $R$ occurs with probability $o(1)$ by the two-form upper sieve, and repeated copies cost $O(1)$ in expected log-height by transfer §4. The inside sum is at most $u+O(1)$. Expanding the same polynomial before taking the prime average gives the comparison terms of (3), by the same product estimates with $|G(q)|$ replaced by $\sqrt{\log q}$. Odd moments vanish on the comparison side.

Subtract the one-block comparison term. If $e_m(u)=E_{\pi_u}G^m-g_m u^{m/2}$, we have proved

$$
 e_m(u)=\sum_{q\le R}\frac{G(q)^m-g_m(\log q)^{m/2}}q
                                      +o(u^{m/2}).
$$

Let $D_m=\limsup_{u\to\infty}|e_m(u)|/u^{m/2}$, finite by §2. Dyadic summation of the last relation gives $D_m\le(2/m)D_m$. The log-height variation within each dyad contributes $o(u^{m/2})$ in total. Since $m>2$, $D_m=0$. This proves (2).

## 4. How far this gets towards a lower tail

Under finite $E$, fix any bounded open box with nonempty interior for the centered normalized pair counts, and any fixed open interval below $-A$ for the centered normalized charge. The joint limit has a strictly positive density on that box times interval. Hence a positive proportion of actual primes satisfy both conditions for large $X$, including

$$
                       Q(p)<c_Q\log p-A\sqrt{\log X}.
$$

The proportion can depend on the box, interval and $A$. One may let $A$ increase sufficiently slowly by diagonal selection, with no uniform lower for a prescribed rate. This result controls a typical fluctuation scale in the finite-terminal alternative. Even the [R54 forced decrease](../round-54/prefixes.md) of order $u/\sqrt{\log u}$ on a thinner family is sublinear. Neither result provides the near-zero charge required for the R03 contradiction. Replacing a fixed number of standard deviations by order $\sqrt u$ standard deviations in a weak convergence theorem would not be valid.
