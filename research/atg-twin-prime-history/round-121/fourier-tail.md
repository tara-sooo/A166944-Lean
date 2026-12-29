# Paying for 35 and more factors by retaining the Möbius sum inside each row

Use [the original asymmetric coefficient](short-divisors.md) on the remainder after [removing the small factors](bands.md). Our claim is
$$
 \limsup_{x\to\infty}\frac1H\sum_{\rm two\ orientations}
 \sum_{\substack{P^-(m)>x^\delta,\ \Omega(m)\ge35}}
                        |B(m)F(y)|\le 0.001047742505.           \tag{6}
$$
The absolute value is outside the full Vaughan coefficient. Taking it on each divisor representation would lose the gain in §3. The argument below is a paper estimate, with [a rational certificate](fourier.py). Its only distribution inputs have strictly sub-half level.

Throughout $\delta=1/3650$, $u=.48$, $v=.01$. On this rough part $\Omega(m)\le3650$ and all constants can depend on this fixed number. A repeated prime factor costs $O(x^{1-\delta+o(1)})$ in the sums, by summing $x/p^2$ over $p>x^\delta$ and using $|U|\le L\tau(m)$. We henceforth take squarefree $m$.

## 1. An upper sieve on the actual partner

For any nonnegative parent coefficient $g$ of the fixed-product form of [short-divisors §3](short-divisors.md), with ordinary total $W=\sum g(m)$, one has, in a single orientation,
$$
       \sum g(m)|F(y)|\le (6+o(1))\frac{2\Pi_2}{L}W
                                 +O_A(x/L^A).                  \tag{7}
$$
Here the error is at arbitrary fixed precision. This upper does not approximate a signed average. The absolute partner $A+1_{\mathbb P}$ is at most
$$
  1_{P^-(y)>x^a}+
  \sum_{\substack{x^v<r\le x^a,\ r\ {\rm prime}\\r\mid y}}
   \frac{\log r}{\log(x/2)}
     1_{\ell\nmid y\ \text{for all primes }\ell\le x^c,\ \ell\ne r}
 \qquad (a=.235,\ c=.13).
$$
Both slabs satisfy $y\ge x/2$. In the second term $r$ is the smaller factor on the semiprimes that require this majorant. Larger weights of one for balanced semiprimes are covered by the first term.

For the first test take odd squarefree Selberg divisors up to $x^a$, and for the second take them up to $x^c$, avoiding $r$. All moduli, including a prescribed $r$, have exponents at most $\max(2a,a+2c)=.495$. Testing only odd divisors is sufficient for the upper bound. Each odd prime $\ell$ has local density $1/(\ell-1)$ for a shifted divisibility, since the residue is $+2$ or $-2$. In the second test take out $1/(r-1)$. The main multiplier after square weighting as in [bands §1](bands.md) is the inverse of
$$
 J(Z)=\sum_{\substack{d\le Z,\ d\ {\rm odd}}}\mu(d)^2
                         \prod_{\ell\mid d}\frac1{\ell-2}
        \sim \frac{\log Z}{2\Pi_2}.
$$
Indeed the series of the summand divided by $\zeta(1+s)$ has absolutely summable coefficients with a small positive moment, from the local factors $(1+\ell^{-s}/(\ell-2))(1-\ell^{-1-s})$ at odd primes. At zero these give the reciprocal twin product, with an extra $1/2$ at 2. Convolution with the harmonic sequence gives the estimate. Omitting $r>x^v$ costs at most $J(Z)/(r-2)$ in this sum. The weights from inversion have size at most $\prod_{\ell\mid d}(\ell-1)/(\ell-2)\le\tau(d)$, by summing the squarefree multiples in the numerator of the inversion. Thus the lcm multiplicities including $r$ are divisor bounded and the distribution precision is valid after summation. Partial summation gives $\sum_{x^v<r\le x^a}\log r/((r-1)L)=a-v+o(1)$. The resulting multiplier in (7) is at most $1/a+(a-v)/c<6$.

## 2. From an actual parent to a real simplex

For degree $j=k+1$ let $\ell$ be any of its factors above $x^v$, and put $t_i=\log p_i/L$ for the $k$ other factors. Define
$$
   S_t(w)=\sum_{E\subseteq\{1,\ldots,k\}}(-1)^{|E|}
                   1_{\sum_{i\in E}t_i>w}.
$$
On squarefree rows the exact formula is $U(m)=\sum_{\ell\mid m,\ \ell>x^v}(\log\ell)S_t(u)$ with only prime $\ell$. In (7) majorize $|B|/L$ by summing $(\log\ell/L)|S_t(u)|$ with the factor cutoffs retained. This is a nonnegative finite-sector coefficient. Every condition is on a fixed prime slot or on a product of slots. Values on equality boundaries can be included with the original inequalities.

For each $k$ the two orientations together have absolute cost in units $H$ at most, in limsup,
$$
 \frac{12}{k!}
    \int_{\substack{\delta\le t_i\le1-u\\ \sum_i t_i\le1-v}}
               |S_t(u)|\prod_i\frac{dt_i}{t_i}.                 \tag{8}
$$
To see the normalization, fix the other factors of product $d$. The ordinary sum over the marked prime of weight $\log\ell/L$ is at most $(1+o(1))x/(2dL)$ by the prime number theorem on a dyad, uniformly since $x/d\ge x^v$. The slab endpoints differ from the exact half-dyad by $O(1)$ before division by $d$. Ordering the other factors introduces $1/k!$, with no division by $j$ since $\ell$ was marked. The remaining reciprocal prime sums tend to the indicated integrals by Mertens and box approximation on a compact region with null boundary. Thus the ordinary $W$ in (7) is at most $x/(2L)$ times the integral divided by $k!$, up to $o(x/L)$. Restore $L$ and count both orientations. In particular (8) does not use a prime-pair or semiprime-pair asymptotic.

## 3. An absolute Fourier estimate with a sharp cutoff error

For $k\ge2$ write $d\nu(t)=1_{t\ge\delta}e^{-5t}\,dt/t$. Put $h=6.03$, $b=8.32$, $\eta=2\cdot10^{-7}$. On the region of (8) passage to $\nu^{\otimes k}$ costs at most $e^{5(1-v)}<142$. We first bound
$$
 \nu(\mathbb R)<h,\qquad
 B(\xi)=\int |1-e^{i\xi t}|\,d\nu(t)
                       \le\min(|\xi|/5,b).                     \tag{9}
$$
The first estimate follows by integrating the degree-28 even Taylor upper of $e^{-5t}$ to 1 and adding $e^{-5}/5$. The small-frequency estimate uses $|1-e^{is}|\le|s|$. To prove the other bound, for $a>0$ rescale the cosine integral to
$$
  \int_\delta^\infty e^{-5t}\cos(at)\frac{dt}{t}
        =\int_{a\delta}^\infty e^{-\lambda y}\cos y\,\frac{dy}{y},
              \qquad \lambda=5/a .
$$
For fixed $\lambda>0$ its minimum over the lower endpoint is at the first positive zero $\pi/2$ of cosine. Indeed the local minima are at $\pi/2+2j\pi$ and increase to zero, by pairing each negative half-wave with the following smaller positive one. At $\pi/2$ write $e^{-\lambda y}/y=\int_\lambda^\infty e^{-ry}dr$ and integrate in $y$. This gives
$$
        -\int_\lambda^\infty \frac{e^{-\pi r/2}}{1+r^2}\,dr
        \ge -\int_0^\infty \frac{e^{-\pi r/2}}{1+r^2}\,dr>-1/2 .
$$
The last integral is bounded by left rectangles of width $1/32$ to 6 and a geometric tail, as certified below. The absolutely convergent cosine series
$$
 |1-e^{is}|=\frac4\pi-\frac8\pi
                 \sum_{l\ge1}\frac{\cos(ls)}{4l^2-1}
$$
follows by integrating $2\sin(s/2)$ on $[0,2\pi]$. Since $\sum_{l\ge1}(4l^2-1)^{-1}=1/2$, this proves $B(\xi)\le4(h+1/2)/\pi<b$. The cutoff $\delta$ is retained in the cosine estimate.

Average $S_t(w)$ over $[u,u+\eta]$, calling the result $\overline S_t$. For fixed $t$ the step function is compactly supported since $\sum_E(-1)^{|E|}=0$. Its distributional derivative is the negative signed sum of point masses at subset sums. Thus away from zero the modulus of its Fourier transform is
$$
                \frac{\prod_i |1-e^{i\xi t_i}|}{|\xi|}.
$$
The same frequency occurs in every factor. The averaging kernel contributes at most $\min(1,2/(\eta|\xi|))$, making inversion absolutely convergent. Integrate the resulting absolute upper against $\nu^{\otimes k}$. The product is now exactly $B(\xi)^k$ by Tonelli. Splitting positive frequencies at $1$ and $2/\eta$ gives
$$
       \int|\overline S_t|\,d\nu^{\otimes k}
        \le \frac{1}{\pi}\left(\frac{1}{k}
                          +(1+\log(2/\eta))b^k\right).
$$
This product integration takes place on the ordinary upper measure obtained **after** (7). It assumes no independence of true prime factors in the shifted problem.

For the sharp cutoff, the difference costs at most one per nonempty subset whose sum lies in $(u,u+\eta]$. On that event $1\le\sum_{i\in E}t_i/u$. For each summand integrate that coordinate first, using $t_i\,d\nu(t_i)\le dt_i$ on a length at most $\eta$. Summing the subset cardinalities gives
$$
         \int|S_t(u)-\overline S_t|\,d\nu^{\otimes k}
                     \le \frac{\eta k}{u}(2h)^{k-1}.
$$
In particular no unbounded-frequency remainder has been dropped.

## 4. Explicit budget and the remaining problem

Combining the bounds, degree $k+1$ costs at most
$$
 D_k=\frac{12\cdot142}{k!}
        \left\{\frac{k^{-1}+18(8.32)^k}{3.14}
                       +\frac{\eta k}{.48}(12.06)^{k-1}\right\} .
$$
Here $1+\log(2/\eta)<18$. For every $k\ge K\ge30$, $D_{k+1}/D_k\le12.06/K$. There are at most 3650 degrees for the fixed roughness, so all distribution and limiting estimates were taken for a fixed finite list. Only the numerical majorants are summed to infinity. At $K=34$ this gives (6). Further cutoffs and the separate upper on the absolute mass at degrees 3–34 appear in [fourier.json](fourier.json). For the latter one takes the smaller of $D_k$ and
$$
          \frac{12}{k!}\binom{k-1}{\lfloor(k-1)/2\rfloor}
                        \big[\log((1-u)/\delta)\big]^k
$$
where the power acts on the logarithm. The second bound uses the antichain argument in [degree-47.md](degree-47.md) directly in (8).

The rational checks bound $\pi$ below by $3.14$ using the alternating arctangent series and Machin's identity. For the cosine bound the left endpoint exponentials are bounded by $(1+1.57/32)^{-i}$ at $i/32$. Both estimates are deliberately rounded outwards. All constants bound limiting ratios. None specifies an effective onset. The absolute upper for the surviving sum is much larger than the required one-sided allowance. The gain here concerns the part removed, not the sign of the part retained.
