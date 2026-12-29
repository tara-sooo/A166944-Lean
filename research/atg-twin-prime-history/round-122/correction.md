# A short divisor sum with zero main term on the actual partners

Use [R120's asymmetric identity](../round-120/asymmetric-semiprime-matching-and-largest-factor-removal.md) and [R121's distribution estimates](../round-121/short-divisors.md). Sum over $(m,y)=(n,n+2),(n+2,n)$ with the same $x$ and $x/2\le n\le x-2$. Put
$$
 L=\log x,\quad H=\Pi_2 x/L,\quad M=H/L,\quad
 \Pi_2=\prod_{p>2}(1-(p-1)^{-2}),\quad
 u=.48,\quad v=.01,\quad\delta=1/3650.
$$
Let $P=1_{\mathbb P}$ and $A(y)=0$ except for $y=rs$ with $r<s$ distinct primes and $r>x^v$. There $A(y)=\log r/\log y$ if $r\le x^u$, and $A(y)=1$ otherwise. Write
$$
 U(m)=\sum_{\substack{d\ell k=m\\ d>x^u,\ \ell>x^v}}\mu(d)\Lambda(\ell),
 \quad B(m)=1_{\Omega(m)\ge3,\ P^+(m)\le x^{1-u}}U(m),
 \quad R=\sum_{(m,y)}B(m)(A(y)-P(y)).
$$
Here $\Omega$ counts factors with multiplicity and $P^+,P^-$ denote greatest and least prime factors.

## 1. The correction

For prime divisors $q$ of $m$ with $x^\delta<q\le x^{1/3}$ define
$$
 Z_q(m)=\sum_{\substack{d\mid m/q\\qd\le x^u}}\mu(d),\qquad
 Z_A(m)=L\sum_q Z_q(m),\qquad
 Z_P(m)=\sum_{\substack{q>x^v\\m/q>x^{2u}}}(\log q) Z_q(m).       \tag{1}
$$
Both outer sums use only the indicated prime divisors, once per distinct prime. The prime-partner mark forces $q<x^{.04}$. Its cofactor condition is important for the four-factor sign. Put
$$
 Z(m,y)=Z_A(m)A(y)+Z_P(m)P(y),\qquad
 W(m,y)=(B(m)-Z_A(m))A(y)+(-B(m)-Z_P(m))P(y).                 \tag{2}
$$
Thus $W=B(A-P)-Z$. Both marks are subtracted. The actual adjacent integers and partner weights are preserved. The higher-degree coefficients have changed.

## 2. Uniform short divisibilities, including the constant

In each orientation put $\alpha=72\delta$. For every fixed $J_0>0$,
$$
 \sum_{\substack{1\le b\le x^\alpha\\ b\ {\rm squarefree}}}
       \left|\sum_{(m,y),\ b\mid m} Z(m,y)\right|
       \ll_{J_0} x L^{-J_0}.                                   \tag{3}
$$
The same holds for either summand of $Z$ separately. This includes $b=1$, an essential difference from R121 (1) for $B$.

Expand (1). For fixed $q$ the prime-partner condition further cuts the $m$-interval at $qx^{2u}$, independently of $d$. The simultaneous condition is $[b,qd]\mid m$ with brackets denoting lcm. Even moduli supply no rows for large $x$. For an odd modulus $D$ the residue of $y$ is $2$ or $-2$, reduced, and
$$
     D\le x^{u+\alpha},\qquad u+\alpha=.48+72/3650<1/2.
$$
All of $b,q,d$ divide $D$, so there are at most $\tau(D)^3$ representations. Apply [R121 short-divisors §3](../round-121/short-divisors.md) with divisor weights and subintervals. The total discrepancy is negligible to arbitrary log precision even after selecting signs separately for $b$. For clarity, one can pass from fixed endpoints to variable subintervals by a mesh of width $xL^{-K}$. Sum the discrepancies at all mesh points with higher initial precision. For intervening residue classes count at most $O(xL^{-K}/D+1)$ integers and charge $O((xL^{-K}+1)/\varphi(D))$ for the ordinary term. Take $K$ large relative to the desired precision and divisor weights. The same mesh works with the fixed-product estimate for the bounded semiprime weights.

For odd $b,q$ split $d=ef$ with $e\mid\operatorname{rad}(bq)$ and $(f,bq)=1$ on the support of $\mu$. The exact principal factor is
$$
 \frac{1}{\varphi([b,qd])}
   =\frac{q^{-1_{q\mid e}}}{\varphi([b,q])\,\varphi(f)} .
$$
An extra occurrence of $q$ in $d$ is charged even when $q\mid b$. The odd $f$-sum has coefficient $\mu(f)/\varphi(f)$ and endpoint $X=x^u/(qe)$. It is important to handle $q\mid e$ before using a lower bound on $X$.

* If $q\nmid e$ or $q\mid b$, then $e\mid b$ and $qe\le x^{1/3+\alpha}$.
* If $q\mid e$, $q\nmid b$, $q\le x^{.2}$, then $qe\le bq^2\le x^{.4+\alpha}$. This also leaves a polynomial endpoint.
* If $q\mid e$, $q\nmid b$, $q>x^{.2}$, bound the $f$-sum by $\sum_{f\le x}1/\varphi(f)\ll L^{O(1)}$ (zero for $X<1$) and use the factor $1/q<x^{-.2}$.

For the first two cases the sum coprime to $bq$ is $O_N(L^{-N})$ for every fixed $N$. To see the uniformity beyond the endpoints of R121 (2), start with the unrestricted odd Möbius harmonic estimate of [R119 (5)](../round-119/ordinary-vaughan-type-I-main-on-the-fixed-signed-score.md) from the prime number theorem for $\mu$. Removing the odd primes of $bq$ convolves by local weights $(p-1)^{-j}$ on their powers $p^j$. The total mass is $L^{O(1)}$. The moment of order $1/5$ is $\exp(o(L))$ uniformly since there are $O(L)$ distinct primes and $\sum_{3\le k\le O(L)} k^{-4/5}=O(L^{1/5})$. The first odd prime gives a finite factor. Split this convolution at $\sqrt X$ as in R121 §4. This proves the required assertion for all fixed polynomial lower bounds on $X$.

Grouping $b,q,e$ by $[b,q]$ costs a fixed divisor power against $1/\varphi([b,q])$, of log-power total. Partner masses are at most $x$ and the mark costs at most $L$. This proves (3), including overlaps.

## 3. Rough squarefree restriction

Let $\mathcal D$ require $m$ squarefree and $P^-(m)>x^\delta$. We obtain
$$
      \limsup_{x\to\infty} H^{-1}
       \sum_{\rm orientations}\left|\sum_{\mathcal D} Z(m,y)\right|
          <10^{-22}.                                          \tag{4}
$$
The estimate applies also with a single partner type. There are at most 3650 marks and the partner types are disjoint, so
$$
          |Z(m,y)|\le3650\,L\tau(m)1_{P^-(y)>x^{.005}}.
$$
Repeat [R121 bands §§1–3](../round-121/bands.md) with ratio 3 and ranks $K_i=46+2i$. In the signed product and every first omitted binomial with earlier truncated prefixes the marking exponent is at most
$$
       \delta\sum_{i\ge0}(47+2i)3^{-i}=72\delta.
$$
Thus (3) evaluates the entire polynomial including its constant. Keep the smaller-prime suffix exact for the positive error. The divisor split in R121 uses $D\le x^{.5+72\delta}<x^{.92}$ within the same counting estimate. With the extra 3650 the first majorant term and geometric ratio are
$$
 3650\frac{4(.6)}{.005}\,9\,(3650)^2\,\frac{2.2^{47}}{47!},
 \qquad \frac{81(2.2)^2}{48\cdot49}.
$$
The same factorial majorant handles the growing band count. The resulting bound is below $10^{-22}$ by [budget.py](budget.py). On the rough part repeated primes cost $O(x^{1-\delta+o(1)})$ by summing $x/p^2$ and the pointwise estimate. This yields (4).

The original $B(A-P)$ retains the shorter R121 ranks and a charge at most $.000482467594$ in units $H$. Those ranks matter. Using the longer ranks on $B$ would exceed the available level.

The classical inputs include [Kedlaya, Bombieri–Vinogradov, Theorem 1](https://kskedlaya.org/18.785/bombieri.pdf) and [Mertens' theorems, Theorem 1 (1) and (3)](https://terrytao.wordpress.com/2013/12/11/mertens-theorems/). For products of primes of fixed polynomial height use [R119 §1](../round-119/ordinary-vaughan-type-I-main-on-the-fixed-signed-score.md) and its R121 extension. No shifted prime-pair asymptotic enters.
