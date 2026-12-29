# Removing all parents with a small factor, with an explicit loss

Use [the R120 notation and the signed divisor estimate](short-divisors.md). Let $\delta=1/3650$, $z=x^\delta$. The assertion here is

$$
 \limsup_{x\to\infty}\frac1H
 \sum_{\rm two\ orientations}
 \left|\sum_{P^-(m)\le z} B(m)F(y)\right|
 \ \le\ 0.000482467594 \ <\ 0.0005.                          \tag{3}
$$

This is a signed comparison on the true summands. We keep the original $U$ inside $B$ and retain every representation of a parent. The same bound holds separately with the prime or weighted semiprime test in place of $F$, without needing to add those two upper bounds for (3).

## 1. A positive estimate for the remainders

Write $b_0=1/200,\ R=x^{.013}$. Fix $0<\theta\le\delta$. For an odd $D\le x^{.92}$ with all prime factors $>x^\theta$, count, in one orientation, the rows
$$
             D\mid m,\qquad P^-(m)>x^\theta,\qquad P^-(y)>x^{b_0}.
$$
For fixed $\theta$ a uniform upper for this count is
$$
           (.6+o(1))\,\frac{\Pi_2 x}{D\,\theta b_0 L^2}.         \tag{4}
$$
For varying $\theta$ down to zero one may replace $.6+o(1)$ by $C D/\varphi(D)$ for an absolute $C$. Even $D$ supplies no rows. The threshold $b_0$ is deliberately below the minimum partner exponent $v$.

Here is the square sieve calculation, following [R04 §1](../round-04/sieve-moments.md). In $m=Dt$ the interval length is at most $x/(2D)$ up to integer rounding. Impose both nonzero residue tests up to $x^\theta$ and just the shifted one from there to $x^{b_0}$. Ignore primes with zero forbidden classes. The number $\nu_p$ of forbidden residues is two in the common range at odd primes, one at 2 and one in the second range unless $p\mid D$. Use $g(p)=\nu_p/p$ and $h(p)=g(p)/(1-g(p))$ on squarefree products. The upper sieve main multiplier is $1/J$ with $J=\sum_{d\le R}h(d)$ on the sieve support. Indeed square weights $\lambda$ of support $d\le R$ defined by
$$
       \sum_{r\mid d}\lambda_d g(d)=\mu(r)h(r)/J
$$
(sum over multiples $d$ of $r$) have $\lambda_1=1$ by inversion. Expanding the square gives the main multiplier from the lcm form, since $1/g((d,e))=\sum_{r\mid(d,e)}1/h(r)$. The crude bound $|\lambda_d|\le1/g(d)\le d$ by inversion gives error $O(R^6)$ including rounding. This is negligible uniformly since $.92+6(.013)=.998$.

Under the full normalized weights $h$ the expected $\log d$ is $\sum g(p)\log p\le(\theta+b_0)L+O(1)$ by [Mertens' theorems (1)–(3)](https://terrytao.wordpress.com/2013/12/11/mertens-theorems/). Markov bounds $1/J$ above by
$$
     \frac{\prod_p(1-g(p))}
          {1-(\theta+b_0)/.013+o(1)} .
$$
For fixed $\theta$ the numerator is asymptotic to
$2\Pi_2 e^{-2\gamma}/(\theta b_0 L^2)$. Indeed common odd primes give the correction $1-1/(p-1)^2$ to the two one-dimensional products, 2 gives a factor 2, and the omitted single tests at prime divisors of $D$ cost $1+o(1)$ since $D$ is rough with boundedly many factors. The factor 2 cancels the half-slab length. The certificate uses $e^{-2\gamma}<.32$ and $.32/(1-(\delta+b_0)/.013)<.6$. The varying-$\theta$ bound follows from the ordinary Mertens upper products even for $x^\theta<2$, keeping the possible factor $D/\varphi(D)$. This proves both claims.

## 2. A signed removal with an exact untouched suffix

For odd primes use disjoint bands
$$
     \theta_i=\delta 3^{-i-1},\qquad
     {\cal P}_i=(x^{\theta_i},x^{3\theta_i}],\qquad i\ge0.
$$
Terminate once no odd prime is possible. The intervals partition all relevant primes. Write $n_i=\#\{q\in{\cal P}_i:q\mid m\}$, $S_i=1_{n_i=0}$, and
$$
         K_i=22+2i,\qquad T_i=\sum_{r=0}^{K_i}(-1)^r\binom{n_i}r.
$$
Empty products have value one. The estimate $|S_i-T_i|\le\binom{n_i}{K_i+1}$ follows from the alternating binomial identity. Put $V_i=\sum_{r=0}^{K_i}\binom{n_i}r$. With $|T_i|\le V_i$ the ordered telescoping identity gives
$$
 \left|\prod_i S_i-\prod_i T_i\right|
 \le\sum_j \binom{n_j}{K_j+1}
             \prod_{i<j}V_i\prod_{i>j}S_i.                 \tag{5}
$$
The smaller-prime suffix is still tested **exactly**. This supplies the lower factor cutoff in (4). See [Bands.lean](Bands.lean).

In $\prod T_i$ the coefficient of $b=1$ is one. All other terms are squarefree divisibilities with coefficients $\mu(b)$ by disjointness of the bands. In this product and also on the right of (5), the total upper exponent is at most
$$
               \delta\sum_{i\ge0}(23+2i)3^{-i}=36\delta .
$$
In particular (1) evaluates the **whole signed polynomial** on the unrestricted $B(m)F(y)$ rows with the same value as the unmarked sum to arbitrary logarithmic precision.

Using $2^{n_i}$ in place of $V_i$ before applying the sieve would lose the modulus bound. Expand these positive factors and the first omitted binomial at $j$. Each marked product $a$ is odd, squarefree, at most $x^{36\delta}$, and has no prime factor $\le x^{\theta_j}$. In summing the resulting **upper bounds** over $a$, we may then extend the earlier reciprocal sums to all subsets.

## 3. Cost including all divisor representations

Pointwise $|B(m)|\le L\tau(m)$ since $\sum_{\ell\mid n}\Lambda(\ell)=\log n$. Also $|F(y)|\le1$ and its support requires $P^-(y)>x^{b_0}$. For a fixed marked product $a$ put $m=at$. The suffix in (5) forces $P^-(m)>x^{\theta_j}$ since all relevant integers are odd. Use
$$
       \tau(m)\le 2^{\omega(a)}\tau(t)
           \le 2^{\omega(a)+1}\sum_{d\mid t,\ d\le\sqrt{x/a}}1 .
$$
Apply (4) with $D=ad$, including possible common primes. Its exponent is below $.92$, even by the crude bound $.5+36\delta$. For fixed $j$, summing over $d$ costs
$$
       \sum_{\substack{d\le x\\P^-(d)>x^{\theta_j}}}1/d
       \le\prod_{x^{\theta_j}<p\le x}(1-1/p)^{-1}
       \le (1+o(1))/\theta_j .
$$
The unit $1$ is always allowed here. For the uniform version with the extra $d/\varphi(d)$ the same sum is $O(1/\theta_j)$ by the convergent correction factors $1+O(1/p^2)$.

For fixed $j$, each band has limiting reciprocal-prime mass $\log 3$. In units of $H$ the two orientations thus cost at most, in limsup at this $j$,
$$
  \frac{4(.6)}{b_0\theta_j^2}
      \prod_{i<j}\exp(2\log 3)
      \frac{(2\log 3)^{23+2j}}{(23+2j)!}.
$$
The factor 4 counts orientations and the two divisor halves. The factor 2 inside the exponential and factorial powers comes from $\tau(a)$. For passage to the full sum the varying-$\theta$ version of (4) gives a summable majorant $C_1 C_2^j/(23+2j)!$. In detail $D/\varphi(D)\le(a/\varphi(a))(d/\varphi(d))$, and each band's sum $\sum1/(p-1)$ is bounded uniformly by Mertens or the bounded endpoint estimate. The integer rounding error is already absorbed in (4). No exchange with a nonuniform prime-counting asymptotic is needed.

With $\log 3<1.1$ this series is bounded by its first majorant term divided by $1-81(2.2)^2/(24\cdot25)$. The result in [certify.json](certify.json) gives (3). In particular the deletion applies to the union of the actual marked sets, including parents with many very small factors. It bounds the absolute value of the **signed** small-factor sum in each orientation. It does not bound the sum of absolute values on those rows.
