# A second bound from a smallest factor and short subsets

This alternative uses [the elementary two-residue upper sieve (4)](bands.md) in place of the prime-product distribution and Fourier arguments of [the 35-factor bound](fourier-tail.md). Both estimates cover the same high-degree tail above their respective cutoffs. **Do not add them.** The signed presieve in either route still uses [the short-divisor theorem](short-divisors.md).

With the same $u=.48,\ v=.01,\ \delta=1/3650$ the assertion is
$$
 \limsup_{x\to\infty}\frac1H
 \sum_{\rm two\ orientations}
 \sum_{\substack{P^-(m)>x^\delta\\\Omega(m)\ge47}}
              |B(m)F(y)|\le .001254543639 < .0013.             \tag{10}
$$

## 1. A pointwise bound

After the power-saving square deletion take $j$ distinct prime factors in $m$. For fixed prime $\ell\mid m$ above $x^v$, put $p=P^-(m/\ell)$, and pair each divisor $d\mid m/(\ell p)$ with $dp$. Their signed high-cutoff contribution is zero unless
$$
                            d\le x^u<dp .
$$
The surviving $d$ form an antichain of subsets of the other $j-2$ primes. A proper extension would multiply the product by at least $p$. Along every maximal chain at most one rank survives. A uniformly permuted list of the $j-2$ primes includes each subset of size $i$ as a prefix with probability $1/\binom{j-2}{i}$. Summing these probabilities over the surviving subsets proves that their count is at most $C_j=\binom{j-2}{\lfloor(j-2)/2\rfloor}$. Thus $|U(m)|\le L C_j$ by summing the marked prime logs. [Divisors.lean](Divisors.lean) checks the pairing and chain exclusion. The averaging over permutations is on paper.

## 2. Counting the rows

For $47\le j\le3650$ let $k=\lfloor(17j+10)/20\rfloor$, $a=.92$. Among all $\binom jk$ subsets of $k$ factors the mean of the logarithm of the product is $(k/j)\log m$. At least the fraction $1-k/(aj)>0$ therefore have product $d\le x^a$. Apply (4) to every such $D=d$ at $\theta=\delta$ and sum reciprocals. Indeed the partner is rough to $x^{.005}$ on the support of $F$. For the required reciprocals,
$$
 \sum_{\substack{d\le x^a,\ P^-(d)>x^\delta\\
                 \mu^2(d)=1,\ \Omega(d)=k}}\frac1d
 \le\frac{e^{7a}}{k!}
     \left(\sum_{x^\delta<p\le x}\frac{\exp(-7\log p/L)}p\right)^k
 \le \frac{630}{k!}(5.69+o(1))^k.
$$
The first inequality uses $e^{7a}d^{-7/L}\ge1$. The limiting integral is $\int_\delta^1 e^{-7t}\,dt/t<5.69$ by integrating the even Taylor upper of degree 36. All uses of the prime harmonic law here are on a fixed power range. Every $k$ is bounded independently of $x$.

In the units of (10), using $b_0=.005$, the finite upper is thus
$$
 \sum_{j=47}^{3650}
  \frac{2\cdot .6\cdot C_j}{\delta b_0}
  \frac{630(5.69)^k}{(1-k/(aj))\binom jk k!}.
$$
The [exact certificate](certify.py) rounds each of the 3604 positive summands upwards to a multiple of $10^{-15}$ and obtains [the recorded total](certify.json). The endpoint 3650 is included even though $3650$ prime factors strictly above $x^{1/3650}$ already have product above $x$. This supplies (10). It gives a route to the same $.54$ sufficient test with degrees 3–46 alone and without the Fourier tail bound.
