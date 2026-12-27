# Genuine lower populations and exact trace collisions

This paper argument uses [the normal-order estimate](normal-order.md) and the two external prime-distribution results identified below. The lower populations in §§1–2 have a nonzero limiting slope. The clusters in §3 have **equal** first seven traces. The size of these traces is a separate matter.

## 1. A prescribed fraction of the logarithmic size

Let $F$ satisfy (1) of the normal-order note, with limiting slope $c_F$. Choose a fixed finite nonempty set of primes $r\ge5$ and positive constants $\theta_r$ with $\theta=\sum\theta_r<5/12$. Define

$$
m=\prod_r r^{\lfloor\theta_r\log X/\log r\rfloor},\qquad Y=X/m.
$$

For either specified sign $s=\pm1$, consider the real primes $X<p\le2X$ with $p\equiv s\bmod6$ and $p\equiv2s\bmod m$. All these roots are nonterminal for large $X$. Their number is asymptotic to

$$
\frac{X}{2\varphi(m)\log X}\asymp\frac{X^{1-\theta}}{\log X}.
\tag{13}
$$

On a proportion tending to 1 of this population,

$$
\frac{F(p)}{\log p}=(1-\theta)c_F+
\sum_r\theta_r\frac{F(r)}{\log r}+o(1).
\tag{14}
$$

The estimate holds simultaneously for any fixed finite set of such functions.

For (13), CRT gives one reduced residue modulo $6m$. Apply [Thorner–Zaman, *Refinements to the prime number theorem for arithmetic progressions*, Corollary 3.1 and (3.2)](https://arxiv.org/pdf/2108.10878v2#page=7) with endpoint $2X$ and length $X$. The radical of the modulus is fixed, the modulus tends to infinity, and the main term before division by $\log X$ exceeds $(2X)^{7/12+\epsilon}$ for small enough fixed $\epsilon>0$. The factor 2 in (13) is $\varphi(6)$. The sign condition cannot simply be dropped.

Write $D(p)=ma$ with $a\asymp Y$. It remains to control $G(a)=F(a)-c_F\log a$ for **these** cofactors. The exceptional estimate for unrestricted integers alone would not justify this conditioning. By (2), Cauchy–Schwarz on dyadic intervals of primes and partial summation give, for example,

$$
\sum_{5\le q\le 3Y}\frac{|G(q)|}q\ll (\log Y)^{0.76}.
$$

Indeed each interval $(Q,2Q]$ contributes $O((\log Q)^{-1/4+\eta/2})$. Put $L=\log X$, $\rho=L^{-1/10}$. For a prime power $q^j\le Y^{1-\rho}$ with $q\ge5$, the number of roots with $q^j\mid a$ is

$$
\ll\frac{Y}{q^j\rho L}.
$$

One can use the ordinary one-form upper sieve on $p=m q^j b+2s$. The extra singular factor is bounded since the radical of $m$ is fixed and only one more prime occurs. The variable interval has length comparable to $Y/q^j$, whose log is $\gg\rho L$. Dividing by (13) and adding the powers, the mean absolute charge from these factors is $O(L^{0.86})$. Terms with $j\ge2$ in the harmonic sum are absolutely bounded. The number of $a$ divisible by some $q^j>Y^{1-\rho}$ with $j\ge2$ is negligible even on this prime scale, by summing $3Y/q^j$ over such powers up to $3Y$ (at most $O(\sqrt Y\log Y)$ powers).

Finally, if $q>Y^{1-\rho}$ divides $a$, write $a=b q$ with $b\le3Y^\rho$. Sieve the two forms $q,m b q+2s$ for each fixed $b$. Their joint count is

$$
\ll \frac{Y}{b L^2}\prod_{\ell\mid b}(1-1/\ell)^{-2}.
$$

The prime factors of $m$ cost a bounded factor. The displayed product has bounded mean by the divisor expansion, so summing gives $O(Y(1+\rho L)/L^2)=o(Y/L)$. Both sieve estimates follow from [the elementary upper sieve, (A)](sieve-moments.md) with fixed dimension, also valid at the smaller length here since $\log Q\gg L^{0.9}$. Drop these exceptional roots and apply Markov to the previous mean. This gives $G(a)=o(L)$ on a proportion tending to 1, proving (14) by complete additivity on $ma$ and the bounded shift error.

For $F=T_7$ take $m=7^{\lfloor\theta\log X/\log7\rfloor}$. This constructs $\gg X^{1-\theta}/\log X$ genuine **non-twin** roots with trace slope $(1-\theta)c_{T_7}+o(1)$. For example $\theta=2/5$ gives slope $3c_{T_7}/5$ and population exponent $3/5$. The fraction can approach $7/12$ from above with this input. No passage to slope zero follows.

## 2. Same low moments, different determinant slopes

Let $R=7^8=5764801$ and $r_*=R-2=5764799$. The [eight-leaf computation](../round-03/EightLeaves.lean) gives $G_{r_*}(t)=1-2t^8/R$ for the subtree determinant polynomial, whereas $G_7=1$. For clarity $G_{r_*}$ here denotes the polynomial of Round 03, not the centered additive charge of §1.

The progressions built separately from powers of 7 and powers of $r_*$ at the **same** $\theta$ have identical limiting slopes for all seven traces and for $T_7$. For the determinant defect the two limiting slopes differ by

$$
\theta\frac{\log(R/r_*)}{\log r_*}>0.
$$

For trace eight they differ by $16\theta/(R\log r_*)$. This uses (14) for finitely many actual observables. It does not condition one family on a prime event in the other.

## 3. Exact equality in arbitrarily large prime clusters

One can also force exact equality of seven traces on many roots sharing a cofactor. Fix a desired cluster size $m_0\ge2$. Choose the fixed integer $k\ge m_0$ from [Maynard, *Dense clusters of primes in subsets*, Theorem 3.4](https://arxiv.org/pdf/1405.2593v2#page=3), with $\epsilon=1/4$ and interval length $x$. For large $x$ put

$$
h=\left\lfloor\frac{\log\log x}{2k\log R}\right\rfloor,\qquad
N=(k-1)h,\qquad M_i=R^{N-ih}r_*^{ih}\quad(0\le i<k).
$$

Write $s_i=\pm1$ for the representative of $-M_i$ modulo 6. Use the $k$ linear forms

$$
p_i(n)=M_i(6n+1)+2s_i,\qquad x<n\le2x.
$$

The positive slopes are distinct and at most $6(\log x)^{1/2}$. The intercepts are positive and $\ll x$. At 2 and 3 all outputs are units. At any other prime take $6n+1\equiv0$ so every output is a unit. Thus the family is admissible and the theorem gives $\gg_{m_0} x/(\log x)^k$ parameters with at least $m_0$ prime values. Every such value is nonterminal with $D(p_i)=M_i(6n+1)$. The number of distinct parameters is on the same counting-exponent scale as the prime sizes, which are $x^{1+o(1)}$.

Set $a=6n+1$. All successful indices have the same upper-leaf multiset (that of $a$ plus $8N$ sevens), dimension $d(a)+8N$ and envelope $M(a)R^N$. Write $G_a$ for the product over its prime factors with multiplicity. The root closure affects only a degree greater than 8. Hence

$$
G_{p_i}(t)\equiv G_a(t)(1-2t^8/R)^{ih}\pmod{t^9}.
$$

Taking the logarithm through order 8, each of the first seven traces equals the trace of the common forest. For two successful indices the difference of their eighth traces is **exactly** $16(i-j)h/R$. The difference in determinant defects is $(i-j)h\log(R/r_*)+O(1/x)$, by the common envelope and the two actual prime values. Both separations are $\gg_{m_0}\log\log x$ in absolute value. The ordinary inverse-square price in [Round 03, §3](../round-03/seven-traces.md) is identical for the entire cluster by equality of dimensions.

This construction uses a fixed number of forms with growing coefficients, within the bound in Theorem 3.4. It never assumes a prescribed pair of the forms is simultaneously prime. In particular it gives no estimate on how often the common cofactor $a$ has small trace cost on the successful parameters.

### Explicit pair

Take $a=181$ and compare $R a-2=1043428979$ with $r_*a+2=1043428621$. Both are actual primes and $181$ is an upper terminal. Both have eight copies of 7 and one copy of 181 as upper leaves. Their polynomials are $1-2t^9/(181R)$ and $1-2t^8/R+2t^9/(181R)$. Thus their first seven traces are zero and the eighth separates them. [ActualPair.lean](ActualPair.lean) checks both primalities, composite neighbours and histories. [PairTraces.lean](PairTraces.lean) checks matrix multiplication and the traces through degree nine for the explicit integer matrices obtained by clearing 1267. [CyclicJets.lean](CyclicJets.lean) checks the coefficient implication under the explicit Newton recursion. [The finite replay](replay.py) compares coefficients and actual matrices separately.
