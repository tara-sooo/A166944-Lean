# Prime-form estimates for the two lifts

This note supplies the growing-moment estimates used in [the moving-weight argument](moving-weight.md). It is a paper calculation. The determinant identities and the exclusion of cross-level coincidences are also checked in [LiftForms.lean](LiftForms.lean). In particular the required uniformity in the number of forms is derived here.

Use $L=\log X$, $H=\log L$, $h=\lfloor H\rfloor$, $X$ sufficiently large. Write $C$ for absolute constants that can increase between occurrences. All coefficients below have size at most $X^{O(1)}$ with absolute exponents.

## 1. Upper sieve with explicit dependence on the number of forms

Take $k\le2h+1$ integer affine forms with positive slopes and distinct rational roots, including the variable $t$. In an interval of length at most $Q$ count simultaneous primes with every tested prime larger than $z=Q^{1/(200k)}$. Write $\nu_\ell$ for the number of occupied roots mod $\ell$ and

$$
\mathfrak S_z=\prod_{\ell\le z}
\frac{1-\nu_\ell/\ell}{(1-1/\ell)^k}.
$$

If any $\nu_\ell=\ell$, the count is zero. Otherwise an upper bound is

$$
2Q(C k/\log Q)^k\mathfrak S_z+O(Q^{3/5}).
\tag{A}
$$

Here and below the sieve primes are rational primes. For completeness, set $R=Q^{1/10}$, $g(\ell)=\nu_\ell/\ell$, $u(\ell)=g(\ell)/(1-g(\ell))$, extended multiplicatively on squarefree products of sieve primes. Since the variable is included, $g(\ell)>0$. Put $J=\sum_{d\le R}u(d)$ on that support. Under the probability weights proportional to $u(d)$ without the cutoff, the expectation of $\log d$ is at most $k\sum_{\ell\le z}(\log\ell)/\ell\le2k\log z$ for large $z$. Markov gives $J\ge\frac12\prod_{\ell\le z}(1-g(\ell))^{-1}$.

Use square weights with $\lambda_1=1$ and $\sum_{d:\,r\mid d}\lambda_d g(d)=\mu(r)u(r)/J$ for $r\le R$ on that support. Möbius inversion gives the asserted normalization and $|\lambda_d|\le1/g(d)\le d$. The main quadratic form $\sum_{d,e}\lambda_d\lambda_e g([d,e])$ equals
$\sum_r u(r)^{-1}(\sum_{r\mid d}\lambda_d g(d))^2=1/J$ by the divisor expansion of $1/g((d,e))$. The elementary counting error per pair is at most $[d,e]\le R^2$ before applying the coefficients. Hence total error $O(R^6)$. This proves (A) by Mertens. All applications have $\log Q\gg L/H^4$ and hence $z\to\infty$.

Outside the primes dividing the product $\Delta$ of the slopes and pair determinants, $\nu_\ell=k$. Since $\log|\Delta|\ll k^2L$, Mertens up to $O(1+\log|\Delta|)$ and the trivial tail over the remaining prime divisors give $\mathfrak S_z\le(CH)^k$. We use this rough bound at the second lift. At the first lift an extra $H$ per form would break the desired estimate.

## 2. Averaging the first lift

Fix the sign $s=\pm1$. For $j$ distinct integers $b_i\in[B,2B)$ consider $t$ and $b_i t+2s$, so $k=j+1$. Suppose $1\le j\le h$ and $B\ge L^{100}$ is an integer. Then

$$
B^{-j}\sum_{b_1,\dots,b_j\ {\rm distinct}}\mathfrak S_z\le C^k .
\tag{B}
$$

* Up to $2k$, average first over a full residue box modulo $P=\prod_{\ell\le2k}\ell$. For a uniformly random $t\bmod\ell$ the chance of $t\ne0$ and every $b_i t+2s\ne0$ is $(1-1/\ell)^k$ under independent uniform $b_i$. This includes $\ell=2$. The normalized product therefore has mean 1. In the actual box we can drop distinctness for this nonnegative part. Its mean is at most $(1+P/B)^j\le2$ by Chebyshev's bound on $P$ and its maximum is $\le(C\log(2k))^k$.
* From $2k$ to $(2k)^5$, the trivial normalized product is at most $C^k$ by Mertens.
* For larger primes the loss $k-\nu_\ell$ is at most the number of multiples of $\ell$ among the $b_i$ and the differences $b_i-b_j$ with $i<j$. Since $\ell>2k$, the normalized factor is at most $(1+2/\ell)^{k-\nu_\ell}$. Thus the large-prime part on the distinct tuples is bounded by the product of $g_*(n)=\prod_{\ell\mid n,\ \ell>(2k)^5}(1+2/\ell)$ on these nonzero integers.

For the last product use its $k$th moment. Hölder over at most $k^2$ integers reduces this to individual exponents at most $k^3$. For a single coefficient or a nonzero difference, the fraction divisible by $d$ is $O(1/d)$ for $d\le2B$ and zero for larger $d$. The divisor expansion bounds its moment by an absolute constant times

$$
\prod_{\ell>(2k)^5}\left(1+\frac{(1+2/\ell)^{k^3}-1}{\ell}\right)=O(1)
$$

since $\sum_{\ell>(2k)^5} k^3/\ell^2\ll1$. Zero differences are excluded before this calculation. Finally apply Hölder with exponents $k$ and $k/(k-1)$ to the large-prime and small-prime products. The small-prime maximum enters only to power $1/k$. This proves (B).

## 3. Two moment estimates

Let $X^{1/10}\le Q\le X$ and $L^{100}\le B\le X$, with $B$ dyadic. Let $t$ range over primes in $[X^{1/10},Q]$. Write $f(t)$ for the number of $b\in[B,2B)$ for which $bt+2s$ is prime. Then

$$
\sum_t f(t)^h\le\frac{Q}{L}\left(\frac{Ch B}{L}\right)^h .
\tag{C}
$$

For a second variant fix odd $a$ with $5\le a\le L^{100}$ and a sign $u=\pm1$. Count only **odd** $b$ for which $bt+2s$ and $a(bt+2s)+2u$ are both prime, writing this count as $f_a(t)$. Then

$$
\sum_t f_a(t)^h\le\frac{Q}{L}\left(\frac{C H^C B}{L^2}\right)^h .
\tag{D}
$$

The extra prime condition saves one factor of $L$ up to powers of $H$. Within each level distinct coefficients give distinct roots, and $as+u\ne0$ excludes a coincidence with $t$. A cross-level coincidence would give $b(as+u)=c(as)$ for odd $b,c$. The left side is even and the right side odd. Allowing arbitrary even coefficients at this point fails, for example $a=b=7,c=8,s=u=1$.

For either estimate expand the moment over ordered $h$-tuples. With $j$ distinct multipliers the partitions of the positions number at most $h^{2(h-j)}$ by forming $h-j$ successive mergers. For (C), use (A) and (B) with $j+1$ forms. The main term for this $j$ is at most

$$
h^{2(h-j)} B^j Q(Ch/L)^{j+1}.
$$

The sum is bounded by (C), increasing the constant inside the $h$th power, since $h^2 L/B=o(1)$. For (D) use the rough singular bound and $2j+1$ forms instead, giving at most $h^{2(h-j)}B^j Q(CH^2/L)^{2j+1}$. Now $h^2 L^2/B=o(1)$. The total counting error in each expansion is $\ll B^h Q^{3/5}$ and is negligible even relative to $B^h Q L^{-2h-1}$. All tested prime values exceed the sieve limit.

## 4. Fixed triples

For fixed $a>1$, the forms $t,t\pm2,at+2s$ have distinct roots. Their singular factor is bounded by $W(a)W(a\mp s)$, with the sign chosen according to $t\pm2$, up to an absolute factor, where $W(n)=\prod_{\ell\mid n}(1-1/\ell)^{-3}$. Indeed the only relevant prime divisors divide $2a(a\mp s)$. Each of the products has bounded dyadic mean by Cauchy–Schwarz and the divisor expansion of $W^2$ (the Euler factors of its mean are $1+O(1/\ell^2)$). We can therefore count all three prime conditions for $A\le a<2A$, $t\le Q$, $t\ge X^{1/10}$ by $O(AQ/L^3)$ in the range of §3, without an extra power of $H$.
