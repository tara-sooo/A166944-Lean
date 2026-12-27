# Counting distinct reduced ratios at two finite places and infinity

Paper argument, 2026-12-28. We use the [Round 05 common-factor identity](../round-05/close-pair.md#1-exactly-what-cancels) and Maynard's cluster theorem. The [upper estimate](area.md) uses two explicit integer generators. The equivalent [tensor formulation](comparison.md) computes local values in the sense of Eto. No estimate on a growing tuple of prime forms is needed.

## 1. Observable

Let $\mathcal U$ be the primes $u\ge7$ for which $u-2$ is prime. The pair $(3,5)$ is omitted. In the eligible-neighbour genealogy, $D(p)=p-2e(p)$ with $e(p)=\pm1$ representing $p\bmod 6$. A prime with $D(p)$ prime is a terminal of colour $\max(p,D(p))$. Otherwise descend to the prime factors of $D(p)$ with multiplicity. Use the leaf count $d$, the product $M$ of the colours with multiplicity, and $F_j=\operatorname{tr} H^j$ from [the normalized pencil](../round-03/seven-traces.md). Extend $d,F_j$ completely additively and $M$ completely multiplicatively on the positive integers coprime to 6.

Take $X<p<q\le2X$, both prime, both $5\bmod 6$, with $p+2,q+2$ composite. Define
$$
a=\gcd(p+2,q+2),\qquad b=(p+2)/a,\qquad c=(q+2)/a .
$$
Keep $a>1$, $d(p)=d(q)=d$ and matching $F_j$ for $1\le j\le d-d(a)$. Equivalently the traces match all the way through $d-1$ in this setting.

For each integer $n\ge1$ let
$$
Q=6^n,\qquad h=Q^2,\qquad B=2^h,\qquad \delta=\log(1+1/Q).
$$
Count **distinct** reduced fractions $c/b$ from kept pairs subject to
$$
c\le B,\qquad Q\mid(c-b),\qquad 0<Q(c-b)\le b. \tag{1}
$$
Call the resulting set $\mathcal R_n(X)$ and its size $N_n(X)$. The congruence is on the reduced difference. A factor of $a$ in $q-p$ earns no credit. The real condition is $0<\log(c/b)\le\delta$. It compares the shifted neighbours and so does not depend on $a$. The upper bounds hold without a size assumption on $X$. For the asymptotic lower bounds take $B\le\log X$, which leaves room for the prime theorem used below.

By the common-factor identity, the possible reduced products have only factors in $\mathcal U$, with $\Omega(b)=\Omega(c)$, the number of prime factors with multiplicity. To recall why, the common trace contribution cancels up to $m=d(b)=d(c)$, below the root closure. Newton's recursion then identifies the two degree-at-most-$m$ polynomials $G_b,G_c$, whose values at 1 are $b/M(b),c/M(c)$. Hence $b\mid M(b)$ and $c\mid M(c)$. Conversely products of upper terminals have $G=1$, giving all the required equalities when the degrees agree.

## 2. Counting law

Write $R=\#\mathcal U$. There is an explicit infinite set of indices $\mathcal G$ defined by [two inequalities and a congruence on 7, 13, 19](area.md#2-why-there-are-arbitrarily-large-certified-scales). Its definition is independent of the remaining colours.

* Given **any fixed** $r\ge4$ distinct colours, for every sufficiently large $n$ and every $X$ with $2^h\le\log X$,
  $$N_n(X)\gg_{u_0,\ldots,u_{r-1}} h^{r-3}.\tag{2}$$
* If $R<\infty$, then for **every** $n\in\mathcal G$ and every $X$,
  $$N_n(X)\le2305^2(2h+1)^{R-3}.\tag{3}$$
  There is a much smaller computable constant for particular $n$ in [the finite test](area.md#4-a-finite-test-against-a-given-list).
* Consequently, for **any** $X_n$ with $2^h\le\log X_n$,
  $$
  \liminf_{n\to\infty}\frac{\log(1+N_n(X_n))}{\log h}
  =\begin{cases}R-3 & R<\infty,\\ +\infty & R=\infty.\end{cases} \tag{4}
  $$
  On $\mathcal G$ one may replace liminf by the limit. In (4), $h=36^n$. The finite case uses at least the four known colours 7, 13, 19, 31. In the infinite case first fix an arbitrary target $r$, then increase $n$.

One can also run this with a single moving $X$. Use the largest certified $n$ with $2^{36^n}\le\log X$ once such indices exist. It tends to infinity. In that version there is a limit over all $X$ by (2)–(3). No density assertion about $\mathcal G$ is needed.

Compared with an estimate for a **single** exceptionally close pair, (4) uses one fixed simultaneous contact regime and measures how many different ratios occur. It requires neither a lower bound for a linear form in logarithms with an unknown support nor a varying closeness exponent. Unboundedness of this quotient is still unproved. Its lower bound here uses supplied colours.

## 3. Producing many formal ratios

Use [Maynard, *Dense clusters of primes in subsets*, published Theorem 3.4](https://compositio.nl/Content/prize2018_maynard.pdf#page=5), with $m=2$, $\epsilon=1/100$. Let $k=k_2$ be its fixed number of forms and $K=k-1\ge1$.

Choose $r=s+1$ existing colours $u_0,\ldots,u_s$, and $J=\lfloor\gamma h\rfloor$ with $0<\gamma$ fixed so small that $Ks\gamma\log(\max_j u_j)<\log 2$. Form the $(J+1)^s$ distinct products
$$
V(t)=u_0^{sJ-\sum_{i=1}^s t_i}\prod_{i=1}^s u_i^{t_i},
\qquad t\in\{0,\ldots,J\}^s .
$$
Every product has degree $sJ$, is $1\bmod6$ and satisfies $V(t)^K\le B$. Assign to it its residue modulo $Q$ and the interval of length $\delta/K$ containing its logarithm, using a fixed half-open partition. Their logarithms occupy an interval of length $O(h)$. There are $O(h Q^2)=O(h^2)$ cells, since $\delta\ge1/(2Q)$. Some cell contains $\gg h^{s-2}$ products.

Divide each product in this cell except the smallest by that same smallest one. The resulting ratios are distinct. Write each as $C/D>1$ in lowest terms. The cancelled gcd is a unit modulo $Q$, so
$$
C\equiv D\bmod Q,\qquad (C/D)^K\le1+1/Q,\qquad
C^K\le B,\qquad \Omega(C)=\Omega(D)>0.
$$
Since $s\ge3$, removing one product does not affect the order of the lower bound.

## 4. Transferring one ratio to actual primes

Use the $k$ distinct multipliers $M_i=D^{K-i}C^i$ for $0\le i\le K$. For each ratio consider the forms
$$
p_i(t)=M_i(6t+1)-2,\qquad
1.1X/M_0\le6t+1\le1.3X/M_0 .
$$
Every output is between $X$ and $2X$ for large $X$, since $Q\ge6$. The parameter interval $[x,x+y]$ has $x\asymp y\asymp X/M_0$, $y\le x$ and $y\ge x^{7/12+1/100}$ eventually. Its slopes are at most $6B\le6\log X\ll(\log x)^{100}$ and intercepts are positive and $\ll x$. At 2 and 3 all outputs are units. At any other prime choose $6t+1\equiv0$ to avoid all roots. These are the hypotheses of the cited uniform theorem. It gives $\gg X/(M_0(\log X)^k)$ parameters with at least two prime outputs, uniformly here.

Choose any two successful indices $i<i+j$. The common factor in the two shifted numbers is exactly
$$
(6t+1)D^{K-i-j}C^i,
$$
because the remaining factors $D^j$ and $C^j$ are coprime. Each root is nonterminal and of lower sign. The two residual products have equal degree and only upper factors. They meet (1). The fraction actually obtained is $(C/D)^j$, **not necessarily** $C/D$. This finite algebra is also treated in [PowerPairs.lean](PowerPairs.lean).

Each output fraction has at most $K$ possible input fractions, one positive rational $j$-th root for each possible $j$. Thus no prescribed pair of forms is required and the passage from formal to realized ratios costs at most a constant factor. This proves (2). Even if we require $\gg X/(\log X)^{k+1}$ distinct witnessing prime pairs per counted ratio, the same exponent follows by choosing a most frequent pair of indices for each input. Distinct parameters for fixed indices give distinct prime pairs.

## 5. A transfer without fixed colours

For the same $K$, let $A(B,\delta,Q)$ count all coprime products $C>D$ of upper primes of equal degree with $C\le B$, $\log(C/D)\le\delta$, $Q\mid C-D$. At the scales above, for large $X$,
$$
K^{-1} A(B^{1/K},\delta/K,Q)\ \le\ N_n(X)\ \le\ A(B,\delta,Q).
$$
The lower bound in §4 applies one ratio at a time, so there is no common finite set of colours in this inequality. This identifies a possible next target in elementary terms. To beat all fixed powers of $h$ one must establish enough such rational points without assuming fresh upper primes. The pigeonhole estimate of §3 for a fixed list supplies a fixed power only.
