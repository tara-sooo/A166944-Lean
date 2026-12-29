# The full three-factor contribution opposite a prime

Use the two orientations, $U$, $B$, $A$, $F$ and $H$ in [short-divisors](short-divisors.md). Restrict to the rows of $R_{34}$ in [the ledger](ledger.md). Call a prime factor of the expanding integer **large** here if it exceeds $x^u$, with $u=.48$, $v=.01$. This use of “large” is local to this argument. The cutoff $x^{.52}$ on the greatest prime stays in force.

Let $T_{34}$ be obtained from $R_{34}$ by deleting the union of

* every row with at least two large primes in $m$, and
* every row with $\Omega(m)=3$ and $y$ prime.

The second deletion includes all actual prime partners of the three-factor parents. The remaining degree-three rows have $F(y)=A(y)$ and nonnegative $U(m)$. For degrees 4 through 34 the partner is unchanged. The estimate is **one-sided**:
$$
          \limsup_{x\to\infty}\frac{R_{34}-T_{34}}H
                    \le \frac1{128}=.0078125 .                  \tag{11}
$$

## 1. A sign calculation on each integer

For a squarefree $m$ and a marked prime $\ell\mid m$ above $x^v$, the coefficient of $\log\ell$ in $U$ is the alternating sum on subsets of the other prime factors with product above $x^u$.

If $m$ has degree three and at most one large prime, write $r,s$ for the complementary pair. This coefficient is
$$
            1_{rs>x^u}-1_{r>x^u}-1_{s>x^u}\ \ge0.
$$
Each such prime-partner row has $U(m)F(y)=-U(m)\le0$. Deleting them only raises an upper bound. In particular no positive supply of those rows needs to be assumed.

If two primes $p,q$ are large then $m=pqh$ with $1<h<x^{1-2u}=x^{.04}<x^u$. A third large prime is impossible. Marking $p$ leaves a divisor which must contain $q$ to pass the cutoff. The sum over all divisors of $h$ vanishes. The same holds for marking $q$. When $\ell\mid h$ is marked the large-prime subset must be nonempty, giving total sign $-1-1+1=-1$. The remaining sum is over every divisor of $h/\ell$. Hence
$$
             U(pqh)=-1_{h\ {\rm prime},\,h>x^v}\log h
                   \qquad(m\text{ squarefree}).
$$
This is exact. At degree at least four these rows vanish for **every** partner. At degree three the weighted semiprime partner is favorable and the prime partner contributes $+\log h$ if $h>x^v$. The two deletions overlap here. Count this cost just once. [Triples.lean](Triples.lean) checks the complementary divisor sums, including the empty small list. [Actual integers](finite.md) show why the positive case cannot be discarded by a pointwise sign argument.

## 2. Cost of the positive rows

A prime-only version of [the partner sieve (7)](fourier-tail.md) gives multiplier $1/a$ in place of $6$ for every fixed $a<1/4$ sufficiently close to $1/4$. Use only the first square sieve in that argument. Every prime on this slab exceeds $x^a$, and the required moduli have exponent $2a<1/2$. Take limsup first, then let $a$ approach $1/4$ from below. This gives $4$ in the limiting inequality without any distribution assertion at the endpoint.

Apply this upper to the nonnegative weight $\log h/L$ on the triples $pqh$ just identified. As in (8), after summing the marked prime $h$ by the ordinary prime number theorem, the other two variables $s=\log p/L,\ t=\log q/L$ have measure $ds\,dt/(st)$. Ordering $p,q$ contributes $1/2!$. The condition $h>x^v$ leaves $s+t\le1-v$. Dropping any additional upper cutoffs in this nonnegative bound gives
$$
 \limsup\frac{1}{H}\sum_{\rm two\ orientations}
     \sum_{\substack{m=pqh,\ x^u<p<q,\ h>x^v\\
              p,q,h,y\ {\rm prime}}}\log h
 \le \frac{2\cdot 4}{2!}
       \int_{\substack{s,t>u\\s+t\le1-v}}\frac{ds\,dt}{st}
 \le 4\frac{(1-v-2u)^2}{2u^2}=\frac1{128}.
$$
The two counts use the same $x$ as the original pair. The triangle has side $.03$. Bounding $1/(st)$ by $1/u^2$ is sufficient. This proves the claimed paper estimate (11), using no conditional prime-pair density. The new constant and both conditional margins are checked in [fourier.py](fourier.py).

Only the positive part of the deleted sum was bounded above. For example a large negative three-factor prime-partner contribution to $R_{34}$ is compatible with (11). In particular (11) does **not** give an absolute error estimate or imply that an upper on $R_{34}$ also holds for $T_{34}$.
