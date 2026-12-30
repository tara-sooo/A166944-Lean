# A product cutoff for the signed small-prime comparison

The [R121 band argument](../round-121/bands.md) truncated the number of prime divisors in each band. Here we truncate their **product**. A boundary term then contains a subset of unusually large total log mass. This estimate uses no information about the sign of the coefficient once the polynomial has been evaluated.

## 1. The estimate

Retain $x/2\le n\le x-2$, $L=\log x$, $H=\Pi_2 x/L$, $\delta=1/3650$. Suppose a coefficient $F(m,y)$ on either orientation has the following properties.

* It is zero unless $P^-(y)>x^{.01}$, and $|F(m,y)|\le C L\tau(m)$ where $\tau$ is the divisor count.
* For every fixed $N$, in each orientation,
$$
  \sum_{\substack{1<b\le x^{36\delta}\\ b\ {\rm odd\ squarefree}}}
     \left|\sum_{b\mid m}F(m,y)\right|\ll_N xL^{-N}.             \tag{11}
$$

Then
$$
 \limsup_{x\to\infty}\frac1H
   \sum_{\text{orientations}}\left|
          \sum_{P^-(m)\le x^\delta} F(m,y)\right|
       \le 8.20\cdot10^{-29}\, C.                              \tag{12}
$$
The absolute value encloses each signed sum. The right side is a constant in this normalization. The estimate does not make the deletion $o(H)$.

## 2. Pair subsets across a product threshold

For $i\ge0$ set $\gamma_i=\delta 16^{-i}$, $\theta_i=\gamma_i/16$ and $B_i=33+4i$. Band $i$ consists of the odd primes $x^{\theta_i}<p\le x^{\gamma_i}$. Stop after the last possible odd prime. The integers under consideration are odd for large $x$. On squarefree products $a$ of band primes dividing $m$ use $\omega_i(a)=\log a/(\gamma_i L)$. Write
$$
 S_i=1_{\text{no such prime divides }m},\qquad
 T_i=\sum_{\omega_i(a)<B_i}\mu(a),\quad
 V_i=\sum_{\omega_i(a)<B_i}1,\quad
 E_i=\sum_{B_i\le\omega_i(a)<B_i+1}1 .
$$
The products in these three sums include the empty choice whenever eligible. We have
$$
              |T_i|\le V_i,\qquad |S_i-T_i|\le E_i .
$$
If there is no prime the second inequality is immediate. Otherwise fix one prime $p$ in the band dividing $m$. Pair each subset product $a$ omitting $p$ with $ap$. The only uncancelled pairs have $\omega_i(a)<B_i\le\omega_i(ap)$. The larger member has weight below $B_i+1$ and is counted once. This works even when a prime divides $m$ several times.

As in [R121 (5)](../round-121/bands.md),
$$
 \left|\prod_i S_i-\prod_i T_i\right|
 \le\sum_j E_j\prod_{i<j}V_i\prod_{i>j}S_i .                    \tag{13}
$$
The smaller-prime tests in the suffix are exact. [Product.lean](Product.lean) verifies the crossing and the telescope for arbitrary finite lists. Use the ceilings of $x^{\gamma_i B_i}$ and $x^{\gamma_i(B_i+1)}$ as the first excluded integers.

All polynomial divisibilities are odd squarefree and satisfy the exponent bound
$$
 \sum_{i\ge0} B_i\gamma_i
  =\delta\left(33\frac{16}{15}+4\frac{16}{225}\right)
  =\delta\frac{7984}{225}<36\delta .
$$
In a positive term of (13) the extra $\gamma_j$ allowance fits too, since the unused sum over $i>j$ exceeds $\gamma_j$. In particular (11) applies to the whole polynomial $\prod T_i$ without a bound on the number of its terms. A squarefree product determines every band component uniquely. The constant coefficient is one. We need only bound (13) against the absolute majorant for $F$.

## 3. Cost at a fixed band

Let $a$ be a product selected in $E_j\prod_{i<j}V_i$. Write $m=as$. The suffix implies $P^-(m)>x^{\theta_j}$. Use
$$
 \tau(m)\le2^{\omega(a)+1}
       \sum_{\substack{d\mid s\\d\le\sqrt{x/a}}}1 ,
$$
where $\omega(a)$ counts distinct prime factors. For the positive sieve in [R121 §1](../round-121/bands.md) the divisibility modulus $ad$ has exponent at most $.5+36\delta<.52$. Use the [R123 parameters](../round-123/bounds.md) with partner threshold $.01$ and length $x^{.07}$. Indeed $.52+6(.07)<1$ and $.32/(1-(\delta+.01)/.07)<.38$. For fixed $j$ the upper per orientation is
$$
          (.38+o(1))\frac{\Pi_2 x}{ad\,\theta_j(.01)L^2}.
$$
Summing reciprocals of the rough $d$ costs at most $(1+o(1))/\theta_j$. Thus in units $C H$ and summing both orientations the prefactor on the sum of $2^{\omega(a)}/a$ is at most $4(.38)/(.01\,\theta_j^2)$ in the limit.

We can now extend the earlier bands to all subsets. Each costs at most $\exp(2\log16)=16^2$ in the limit by the reciprocal prime sum. In band $j$ use the inequality $1_{\omega_j(b)\ge B_j}\le\exp(4(\omega_j(b)-B_j))$ on its subset products $b$. The resulting reciprocal sum has limsup bounded by
$$
 \limsup_x e^{-4B_j}\prod_{p\ \text{in band }j}
       \left(1+\frac{2e^{4\log p/(\gamma_j L)}}p\right)
 \le e^{-4B_j+2I},\qquad I=\int_{1/16}^1 e^{4u}\frac{du}{u}.
$$
Here the prime measure follows by partial summation on a fixed band. The argument extends the products only **after** applying the divisibility estimate.

For the passage from fixed $j$ to the sum over $j$, use the varying-band upper of R121 with the extra $ad/\varphi(ad)$. Its $d$ sum is $O(1/\theta_j)$, and each band's sum of $1/(p-1)$ is bounded by an absolute constant, also when the smaller endpoint is below 2. Every product in $E_j$ has at least $33+4j$ prime factors. The positive reciprocal sums over its subsets are therefore bounded by $\sum_{k\ge33+4j}C_0^k/k!$ for a fixed $C_0$. The remaining factors grow at most exponentially in $j$. This gives a summable majorant independently of $x$.

## 4. Total and applications

Since $\theta_j^{-2}=(16/\delta)^2 16^{2j}$, the sum in units $C H$ is bounded by
$$
 \frac{4(.38)}{.01}\left(\frac{16}{\delta}\right)^2
   \frac{\exp(-132+2I)}{1-16^4 e^{-16}}
       < 8.20\cdot10^{-29}.
$$
[product_cost.py](product_cost.py) uses the positive series
$I=\log16+\sum_{k\ge1}4^k(1-16^{-k})/(k\,k!)$, a geometric upper after term 48 and reciprocals of lower Taylor polynomials for the negative exponentials. It checks $I<20.174$ and $16^4 e^{-16}<.0074$. The [rational output](product_cost.json) gives the following rounded costs.

| Coefficient | Input for (11) | $C$ | Upper in units $H$ |
| --- | --- | ---: | ---: |
| $B(m)(A(y)-P(y))$ | [R121 (1)](../round-121/short-divisors.md) | 1 | $8.20\cdot10^{-29}$ |
| $Z_A A+Z_P P$ | [R122 (3)](../round-122/correction.md) | 3650 | $3.00\cdot10^{-25}$ |
| $Y$ | [R123 (2)](../round-123/bounds.md) | $4\binom{3650}2$ | $2.19\cdot10^{-21}$ |
| $X$ | [Triple comparison](transfer.md) | $30\binom{3650}3$ | $1.991\cdot10^{-17}$ |

All four use the same $36\delta$ bound, restricting the longer estimates if necessary. For $B$ use $\sum_{\ell\mid s}\Lambda(\ell)=\log s$. Each mark uses at most $\tau(m)$ subsets and at most 3650 distinct eligible primes occur. The two partners have disjoint support and weights at most one. The total of the four costs is below $2\cdot10^{-17}$. This replaces the small-factor component alone. The [degree tails and remaining signed terms](ledger.md) are separate.
