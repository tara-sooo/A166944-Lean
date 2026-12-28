# Repeated configurations in one prime cluster

Paper argument, 2026-12-28. [Round 08](../round-08/label-growth.md) tested frequency in the full window and needed one occurrence per label inside the cluster. Here all required copies occur in the same cluster. No independence hypothesis on prime values is used.

## 1. Observable and double count

Use $n\ge1,\ Q=6^n,\ h=Q^2,\ B=2^h$, and fix $0<\tau<5/12$. All logs are natural. A cluster $C$ consists of primes in $(B/2,B]$ congruent to $23\bmod30$. Every increasing pair $p,q$ in it satisfies

* $Q\mid q-p$ and $Q(q-p)\le p$,
* equal leaf counts $d$ and equal history traces through $d-1$,
* $(q+2)/(p+2)=v/u$ in lowest terms with $v\le Y=B^\tau$.

The second condition is equivalent to $u,v$ being products of equal numbers of members of $\mathcal U=\{t\ge7:t,t-2\text{ prime}\}$, counting repetitions. See the [exact cancellation argument](../round-08/cross-gap.md#1-what-is-measured). The observable uses no input list.

For $s\ge2$ the shape of $p_1<\cdots<p_s$ is the primitive positive integer tuple proportional to $(p_i+2)_{i\le s}$. Equivalently record the $s-1$ shifted ratios from the minimum. Denote the total number of occurrences of shape $\sigma$ in $C$ by $r_\sigma$, and the largest number of pairwise root-disjoint occurrences by $d_\sigma$. Set
$$
 D_{n,s}(T)=\max_C\#\{\sigma:d_\sigma\ge T\}\qquad(T\ge1).
$$
Disjointness is within each shape. Distinct shapes may use the same primes. Any copy meets at most $s^2$ copies including itself, since the two positions of a common element determine the other scale. Thus $r_\sigma/s^2\le d_\sigma\le r_\sigma$.

For each rational $z>1$, put an edge $p\to q$ on $C$ if $q+2=z(p+2)$. Let $m_z$ count edges and $M_s(z)$ count matchings of size $s$. There are two identities
$$
 \sum_\sigma \binom{r_\sigma}{2}=\sum_{z>1}\binom{m_z}{s},
 \qquad
 \sum_\sigma \#\{\text{unordered disjoint pairs of copies of }\sigma\}
 =\sum_{z>1}M_s(z). \tag{1}
$$
Put the copy with smaller minimum first. In each column the second entry plus two is the same multiple $z$ of the first plus two. Conversely, for fixed $z$ the left endpoints of different edges are distinct and sorting by them sorts the right endpoints too. Transposition is inverse in both directions. The matching test excludes overlap. [Transpose.lean](Transpose.lean) checks the two-way maps, including order and disjointness. In particular the longest shape with two disjoint copies has length equal to the maximum matching number at a single label whenever that number is at least two. A large window frequency alone gives no such conclusion about a cluster.

## 2. Statement at the logarithmic scale

Fix a list $S\subset\mathcal U$ of $r\ge4$ distinct primes. Let $K=K_S^{=}(1)$ in the [balanced lattice count](../round-07/scale.md). Explicitly count $a\in\mathbb Z^S$ satisfying
$$
 \sum a_p=0,\quad \prod p^{a_p}=1\bmod Q,\quad
 \left|\sum a_p\log p\right|\le\delta=\log(1+1/Q),\quad
 \sum (\pm a_p)_+\log p\le h\log 2
$$
for both signs. Negative powers modulo $Q$ use units. Define
$$
 \rho=\frac{\log h}{h},\qquad
 L_s=\min(K^{s-1},(K\rho)^s),\qquad
 T_s=\max(1,K\rho^s).
$$

**Claim.** For every fixed $s_0\ge2$ and all sufficiently large $n$, one cluster of size $\asymp K\rho$ has, simultaneously for $2\le s\le s_0$, at least $cL_s$ different shapes, each with
$$
 cT_s\le d_\sigma\le r_\sigma\le C_0 T_s . \tag{2}
$$
All pair labels in it are supported on $S$. Constants can depend on $S,s_0,\tau$. Every one of those pair labels can also be required to occur at least $B^{1-\tau}/h^3$ times in the full window.

The packing argument in [Round 07](../round-07/scale.md) gives $K\gg_S h^{r-3}$. For $2\le s\le r-3$ this makes $K\rho^s\to\infty$. In this range the number of shapes in (2) has the largest possible order for labels supported on $S$, since there are at most $K^{s-1}$ choices of ratios from the minimum. In particular the [102 checked primes](../round-07/Colours.lean) give in one cluster
$$
 \gg h^{99(s-1)}\ \text{shapes, each with}\quad
 \gg h^{99-s}(\log h)^s\ \text{disjoint copies}\qquad (2\le s\le99).
 \tag{3}
$$
The endpoint $s=99$ uses the log gain below. At $s=2$ this also improves the lower bound for Round 08's $F_n$ to $\gg h^{99}$.

## 3. Common factor and prime-form moments

This estimate also works for [growing lists](spectrum.md). Choose $\tau<\sigma<5/12$ and a fixed $D\ge2$. Take the exception $e=e(B)$ from [Round 08, individual progression estimate (1)](../round-08/progressions.md). It is 1 or a prime tending to infinity along exceptional indices. Analytic inputs there include [Klurman–Mangerel–Teräväinen, Lemma 12.3](https://arxiv.org/pdf/1909.12280#page=58) and [Thorner–Zaman, Theorem 2.1 (2.1)](https://arxiv.org/pdf/2108.10878#page=4). Only the individual estimate is needed here.

Take distinct products $w_i\le B^\tau$ of upper primes with the same number of factors, congruent modulo $Q$, avoiding $e$, with prime factors $\le(\log B)^D$ and log spread at most $1/(4Q)$. For large $n$ put
$$
 y=h/(\log h)^2,\quad
 A=25\left(\prod_{5\le p\le y,\ p\ne e}p\right)^2,\quad
 x=\left\lfloor\frac B{60A\min_i w_i}\right\rfloor,\quad
 P_i(t)=A(6(t+5x)+1)w_i-2,\quad x\le t<2x
$$
with the product over primes. Here $A\equiv25\bmod30$, $\log A=O(y)=o(h)$ and $\log x\asymp h$. For each integer $t$ the prime outputs are a cluster. Indeed all values are between $(0.6-o(1))B$ and $(0.7+o(1))B$, are $23\bmod30$, and have the required congruence. For $p<q$ among them, $Q(q-p)\le Q(e^{1/(4Q)}-1)(p+2)< p$ for large $n$. Their common multiplier and the equal factor counts give the history test. Cancellation only reduces the numerator.

For uniform $t$ in this interval,
$$
 \Pr(P_i(t)\text{ prime})\asymp\rho,\qquad
 \Pr(P_{i_1}(t),\ldots,P_{i_j}(t)\text{ all prime})\ll_j\rho^j \tag{4}
$$
for distinct indices and each fixed $j$. The slopes $a_i=6Aw_i$ satisfy $a_i\le B^\sigma$, the required smoothness and $(a_i,e)=1$. For the intercept $b_i$ one has $(a_i,b_i)=1$ by reduction modulo $Aw_i$, 2 and 3. The image interval of length $a_i x\asymp B$ is contained in $[B/2,B]$. Thus the progression estimate gives the first probability up to constants as $a_i/(\varphi(a_i) h)$.

For clarity, $\prod_{p\le H}(1-1/p)^{-1}\asymp\log H$ for $H\ge3$. Expansion gives the harmonic-sum lower bound. For the upper bound replace $1/p$ by $p^{-1-1/\log H}$. The log changes by $O(\sum_{p\le H}(\log p)/(p\log H))=O(1)$ by Chebyshev and partial summation. The new product is bounded by $\zeta(1+1/\log H)\le1+\log H$. For any integer $d$ with $\log d=O_j(h)$ the primes dividing $d$ above $h$ add $O_j(1/\log h)$ to the log of $d/\varphi(d)$. Consequently $d/\varphi(d)\ll_j\log h$, and for $a_i$ we have the matching lower bound from the primes through $y$ except for at most one omission.

To prove the other half of (4), perform the [elementary large sieve of Round 08](../round-08/four-sieve.md) with $j$ in place of four. For the selected indices put
$$
 d_0=j!\prod_i a_i\prod_{i<k}|a_i b_k-a_k b_i|.
$$
Each cross difference is $12A(w_k-w_i)$, hence nonzero, and $\log d_0=O_j(h)$. Every prime $p\nmid d_0$ through $Z=x^{1/4}$ excludes $j$ distinct classes. The mean-zero normalised local test in that proof now has mean square $g(p)=j/(p-j)$. Orthogonality on squarefree products and the spacing $Z^{-2}$ bound the number of successes by $O(x/\sum_{d\le Z}g(d))$, using multiplicative weights on those squarefree products. For $z=Z^{c_j}$, sampling with these weights over all products of allowed primes through $z$ includes each prime with probability $j/p$. Choose $c_j>0$ small so the mean log product is at most $(\log Z)/2$. Thus
$$
 \sum_{d\le Z}g(d)\ge\tfrac12\prod_{p\le z,\ p\nmid d_0}(1-j/p)^{-1}
 \gg_j \left(\log z\,\frac{\varphi(d_0)}{d_0}\right)^j
 \gg_j (h/\log h)^j .
$$
This proves (4). Putting small primes into $A$ makes the worst-case loss in this upper bound available in the single-form lower bound as well.

## 4. One cluster for all the moments

Choose $0<\eta<1/16$ so that $\tau_0=(r+1)\eta<\tau$. Restrict the lattice vectors defining $K$ by multiplying the bounds on the log sizes and on the log ratio by $\eta$. There are $N\asymp K$ vectors. Indeed, in the original region split each coordinate into intervals of size $\eta h\log 2/(r\log p)$ and the signed log ratio into intervals of size $\eta\delta$. Subtracting a reference vector in each occupied box injects that box into the smaller region. The number of boxes depends only on the fixed parameters.

Add $\lfloor\eta h\log 2/\log p\rfloor$ to each coordinate at $p$, turning the vectors into exponents of positive integers $w_i$. This gives distinct products $\le B^{\tau_0}$ satisfying §3, with log spread at most $2\eta\delta$. The fixed list eventually avoids $e$. All their ratios are counted by $K$. Also $K=O_S((1+h)^r)$.

Let $k(t)$ be the number of prime outputs and $E_s(t)=\sum_\sigma r_\sigma(t)^2$. Equation (4) gives $\mathbb E k\asymp N\rho$ and $\mathbb E k^2\ll (N\rho)^2$, since $N\rho\to\infty$. Cauchy applied above half the mean gives positive probability that $k\gg N\rho$. For any fixed $s$,
$$
 \mathbb E E_s\ll_s N^{s+1}\rho^{2s}+N^s\rho^s\ll_s L_s T_s^2 . \tag{5}
$$
In fact the shape depends only on the products. There are at most $N^{s+1}$ pairs of tuples of equal shape since the first tuple and the first entry of the other determine both. For overlapping tuples there are at most $s^2 N^s$ choices by the specified-position argument. They require at least $s$ successes, while the disjoint tuples require $2s$. This is the overlap split in (1) with identical copies included in the second moment.

Markov's inequality now retains a positive proportion of $t$ with $k\asymp N\rho$ and $E_s\ll L_s T_s^2$ for every $2\le s\le s_0$. There are at most $\min(K^{s-1},\binom{k}{s})\ll_s L_s$ shapes, with total multiplicity $\binom{k}{s}\asymp_s L_s T_s$. Those with $r_\sigma<c_1T_s$ contribute at most $O_s(c_1 L_s T_s)$ and those with $r_\sigma>C_1T_s$ at most $E_s/(C_1T_s)$. Take $c_1$ small and $C_1$ large. At least a constant times $L_s$ shapes remain, and greedy disjoint selection proves (2).

Finally a fixed pair of indices yields distinct rows as $t$ varies, always of the same label. A label rare in the full window therefore excludes at most $B^{1-\tau}/h^3$ choices of $t$ for that index pair. Even summing over $N^2$ pairs removes $o(x)$ since $x\ge B^{1-\tau_0-o(1)}$. This proves the last assertion of §2.

## 5. Two consequences

Let $R=\#\mathcal U$. For each fixed $2\le s\le99$,
$$
 \liminf_n\frac{\log(1+D_{n,s}(\lceil(\log h)^{s-1}\rceil))}{\log h}
 =\begin{cases}(s-1)(R-3)&R<\infty,\\+\infty&R=\infty.\end{cases} \tag{6}
$$
For finite $R$ apply (2) to the entire list, and use $K^{s-1}$ along the [certified indices](../round-06/area.md) where $K\ll h^{R-3}$. For any label the congruence on the reduced factors follows since the gcd is coprime to 6. In the infinite case use arbitrarily large fixed lists. Divergence to infinity of the normalised log count at one such $s$ would suffice. Growth just on an uncontrolled subsequence requires separate analysis.

With $r=102$, there are also $\gg K^3\rho^4\gg h^{293}(\log h)^4$ different unordered pairs of disjoint rows $(b,c),(p,q)$ in one cluster with distinct labels and
$$
 0<|bq-cp|\ll B^2/(QK)\ll B^2/h^{199/2}. \tag{7}
$$
Indeed sort the $\gg K$ popular labels of §2 by log. A positive fraction of adjacent gaps are $O(1/(QK))$ by their total span. Each side has $\gg K\rho^2$ disjoint representatives. Each row rules out at most two representatives of the other label. Apply the [slope comparison](../round-08/square.md#1-definition-using-one-cluster), absorbing $O(B/Q)$ since $K$ is polynomial in $h$. Coprimality of distinct primes excludes equality. This multiplies the witnesses at the old exponent. The exponent still depends on the input list.
