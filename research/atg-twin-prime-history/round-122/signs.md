# Exact signs for up to four factors

Use [the correction](correction.md) on squarefree $m$ with all prime factors above $x^\delta$. Put $D=x^u$, $u=.48$. Work on both slabs for sufficiently large $x$ so $m\ge x/2>D^2$. Call a prime large when it exceeds $D$, a pair short when its product is at most $D$. The signs below are pointwise.

For $q\mid m$ prime write $\ell(q)=1_{q>x^v}\log q$. In $U$ the coefficient multiplying $\ell(q)$ is the alternating sum on subsets of the other prime slots with product above $D$. In $Z_q$ the subset product **times** $q$ must be at most $D$, and the mark does not affect the Möbius sign. [Marked.lean](Marked.lean) gives finite identities with integer cutoffs. [Signs.lean](Signs.lean) checks the resulting finite comparisons.

## 1. Support

There are at most two large primes. A prime $m$ has neither correction. For semiprime $m$ every eligible mark gives one unit, since only the empty subset qualifies. Here $B=0$ and $W\le0$.

At degree at least three put $p=P^+(m)$. If $h=m/p\le D$ then $p>D$. Marking $p$ itself gives zero in $U$ and is ineligible for the corrections. For $q\mid h$ the high subsets in $U$ must contain $p$ and the low subsets in $Z_q$ must omit $p$. Either way the sum over all divisors of $h/q>1$ vanishes. Conversely $h>D$ implies $p<x^{1-u}$ and $B=U$.

If $m=prh$ with $p,r>D$ and at least four factors, $h<x^{.04}$ has at least two factors. Marking either large prime gives zero in $U$ by the full divisor sum on $h$. For $q\mid h$ the high test uses nonempty subsets of $\{p,r\}$ and the low test uses neither. Again the sum over $h/q$ vanishes. Thus $B$ and both corrections vanish.

## 2. Three factors

Take $m=abc$, $a<b<c$ primes. By §1 we can assume $ab>D$. Every eligible mark then has $Z_q=1$. Since $a\le x^{1/3}$, $Z_A\ge L$. A marked slot has one long complementary pair and loses one unit per large complementary singleton. Hence

| Number of large primes | $U(m)$ |
| ---: | --- |
| 0 | $\ell(a)+\ell(b)+\ell(c)$ |
| 1 | $\ell(c)$ |
| 2 | $-\ell(a)$ |

Always $B\le L\le Z_A$. In the first two cases $B+Z_P\ge0$. In the last case $bc>D^2$, so $a$ is marked on the prime-partner side if $\ell(a)>0$. Then $Z_P=\ell(a)$. This gives on every triple
$$
        (B-Z_A)A(y)\le0,\qquad (-B-Z_P)P(y)\le0 .               \tag{5}
$$
In particular the two actual $+\log3$ examples of [R121](../round-121/finite.md) now contribute zero.

## 3. Four factors as a graph of short pairs

Let $m=abcd$ with $a<b<c<d$, $abc>D$ and at most one large prime. Join two slots if their pair is short. Let $e$ be the number of edges, $d_i$ the degree of vertex $i$ and $l_i$ the number of large primes among the other three. All triples have product greater than $D$. Thus
$$
 U=\sum_i\ell(p_i)[2-l_i-(e-d_i)],\qquad
 Z_{p_i}=1-d_i\quad\text{on eligible marks}.                    \tag{6}
$$
The high test counts three complementary pairs except for $e-d_i$ short ones, subtracts $l_i$ singletons and the complementary triple. The low test keeps the empty set and the short incident pairs. With no edges $U\le2L$ while at least two primes are at most $x^{1/3}$ since three above it would have product above $x$. Thus when $ab>D$ the semiprime-partner term can be dropped.

No two short pairs are disjoint since $m>D^2$. If $bc>D$, all edges meet $a$ and form a star, allowing the empty case. Otherwise the three smallest primes form a triangle and no further edge is possible.

### Star, prime partner

Let $\theta_i$ indicate the prime-partner mark in (1). The coefficient of $\ell(p_i)$ in $B+Z_P$ is
$$
          2-l_i-(e-d_i)+\theta_i(1-d_i).
$$
With no large prime $e-d_i\le2$ and $e\le3$. The unmarked coefficient is nonnegative and the marked coefficient is $3-e$. With one large prime, it is isolated and $e\le2$. Its own coefficient is $2-e$. Removing a small vertex leaves at most one short pair, so the other unmarked coefficients are nonnegative. The marked small coefficient is $2-e$. Hence the prime-partner term in $W$ is nonpositive.

### Triangle, prime partner

If $d\le D$, the product of the three factors complementary to any one slot is at most $D^2$. No prime-partner mark fires and every prime is at least $m/D^2\ge x^{.04}/2>x^v$ for sufficiently large $x$. Thus $U=\log(abc)-\log d>0$ by $m>D^2\ge d^2$. This uses the exact cofactor test on the mark.

The only remaining prime-partner case is therefore
$$
             bc\le D,\qquad d>D,\qquad abc>D .                  \tag{7}
$$
Here $U=-\log d$, the three small vertices have degree 2, and $Z_P$ is minus the sum of logs of its eligible marks. Thus $-B-Z_P$ is strictly positive. Also $Z_A=-kL$ with $k\ge2$ primes at most $x^{1/3}$. The other coefficient $B-Z_A=kL-\log d$ is strictly positive too. Both partner types are adverse on (7). [Finite examples](finite.md) realize both types.

## 4. The restricted sum

For $J\ge4$ retain only squarefree $m$ with all factors above $x^\delta$, at most one large prime, $m/P^+(m)>D$ and $4\le\Omega(m)\le J$. At degree four keep the semiprime-partner part only when $ab\le D$ and the prime-partner part only on (7). At degrees five through $J$ keep both parts. Let $C_J$ be the sum of these corrected entries (2).

Within the rough squarefree rows up to degree $J$ the discarded entries have total $-G_J$ with $G_J\ge0$. The [ledger](ledger.md) retains this term in the exact comparison before optionally dropping it.
