# Summing the changed high-degree coefficients

Use [the same two orientations](correction.md). Absolute values are taken after grouping Möbius terms for a marked factor. Replacing $L$ in $Z_A$ by $3650\log q$ in the old Fourier bound would miss the budget at 34. Instead distribute it over all prime slots.

## 1. Partner sieve

On the rough squarefree support $\mathcal D$ the degree $j$ is at most 3650. For a nonnegative ordinary parent coefficient $g$ on any fixed number of polynomially large prime factors with finitely many product comparisons and log weights, [R121 (7)](../round-121/fourier-tail.md) gives in one orientation
$$
     \sum g(m)|F(y)|\le (6+o(1))\frac{2\Pi_2}{L}\sum g(m)
                              +O_N(xL^{-N}),\qquad F=A-P.     \tag{8}
$$
Here $|F|=A+P$ by disjointness. R121 uses an odd square sieve on the shifted integer to exponent $.235$, plus a specified smaller prime and an odd square sieve to exponent $.13$, with maximum modulus exponent $.495$. This applies to absolute values of the finite subset sums below, constant on finitely many product sectors. The count of sectors can depend on $j$.

For a mark of weight $(\log r)/L$ times a bounded function of the other slots, sum the prime $r$ over the containing half-dyad. For product $d$ of the other slots the ordinary upper is $(1+o(1))x/(2dL)$ by the prime number theorem uniformly for $x/d\ge x^\delta$. The endpoint shifts are harmless. Reciprocal prime sums tend to integrals of $dt/t$ for $t=\log p/L$ by partial summation of [Mertens (1)](https://terrytao.wordpress.com/2013/12/11/mertens-theorems/). Box approximation on the fixed compact power range suffices for the finitely many sector boundaries. Restore $L$ from the normalization, apply (8) and count both orientations. The multiplier is $12$ in units $H$ before dividing by the factorial of the undistinguished slots.

## 2. Changing the distinguished prime

For coordinates $t=(t_1,\ldots,t_n)$ define
$$
 S_t(w)=\sum_{E\subseteq[1,n]}(-1)^{|E|}1_{\sum_{i\in E}t_i>w}.
$$
Write $j=k+1$ and $\sigma=\log m/L=1+O(1/L)$.

* In $U$ each marked prime $r>x^v$ has weight $\log r$ times $S_t(u)$ on the other $k$ slots. Use the triangle inequality over the marks.
* Both $|Z_A|$ and $|Z_P|$ are bounded by $L\sum_q |Z_q|$ over $x^\delta<q\le x^{1/3}$. Thus $|Z(m,y)|$ costs at most that bound times $|F(y)|$. Use $L=\sigma^{-1}\sum_{r\mid m}\log r$ with $r$ prime. If $r=q$, complementation in the other $k$ slots changes $qd\le x^u$ to a high test at $\sigma-u$ up to overall sign.
* For $r\ne q$ let $\tau=\log q/L$ and let $t$ consist of the $k-1$ other slots. In $Z_q$, subsets omitting $r$ give a low sum at $u-\tau$. For subsets containing $r$ complement the remaining subset in the $k-1$ slots. The condition becomes a high test at $\sigma-u$. The alternating sum of a constant vanishes for $k-1>0$, so the total modulus in the limiting integral is at most
$$
                       |S_t(u-\tau)|+|S_t(1-u)|.
$$

[Pivot.lean](Pivot.lean) checks the finite identities with exact weak inequalities. Replacing $\sigma$ by 1 at a threshold before summing $r$ costs a strip of width $O(1/L)$ around $1-u$ for a nonempty subset of other slots. Its limiting reciprocal measure is zero by enclosing it first in a fixed strip and then shrinking that strip. This also handles equality boundaries. The multiplier $\sigma^{-1}$ tends uniformly to one.

In the first two cases divide by $k!$ for the permutations of the remaining slots. In the last divide by $(k-1)!$ since $q,r$ have different roles. Integrate $\tau$ over $[\delta,1/3]$. All displayed thresholds are at least $w_0=.14$ because $u-1/3>.14$. The other slots have total at most one, including $\tau$ when present.

## 3. An upper for the subset sums

Use $d\nu(t)=1_{t\ge\delta}e^{-5t}\,dt/t$, $h=6.018$, $\eta=1/110000000$. The [R121 check](../round-121/fourier.json) gives $\nu(\mathbb R)<h$. Passing to $\nu$ on total mass at most one costs $e^5<149$. Extend the positive integral to the product measure.

Set $z=\delta|\xi|$ and $B_0(z)=\int |1-e^{i\xi t}|\,d\nu(t)$. For $\pi_0=3.14$ we use
$$
 B_0(z)\le \min\left(\frac{3650z}{5},\frac4{\pi_0}(h+1/2),
                         \frac4{\pi_0}h+\frac1z\right) \quad(z>0).    \tag{9}
$$
The first two bounds follow from [R121 §3](../round-121/fourier-tail.md). For the third use
$$
 |1-e^{is}|=\frac4\pi-\frac8\pi\sum_{\ell\ge1}\frac{\cos(\ell s)}{4\ell^2-1}.
$$
With $\lambda=5/|\xi|>0$, the complex integral from $z$ to infinity of $e^{(-\lambda+i\ell)s}/s$ equals
$$
          \int_\lambda^\infty \frac{e^{(-r+i\ell)z}}{r-i\ell}\,dr
$$
by the Laplace representation of $1/s$ and absolute integrability. Its modulus is at most $1/(\ell z)$. The coefficient of $1/z$ is bounded by
$$
 \frac8{\pi_0}\left(\sum_{\ell=1}^5\frac1{\ell(4\ell^2-1)}+\frac1{150}\right)<1
$$
using the tail integral of $1/(3t^3)$ starting at 5.

For $0<a\le z\le b\le1$ split the rescaled integral at 1. Use $|1-e^{is}|\le s$ below 1 and the R121 cosine lower $-1/2$ on each harmonic starting at 1. The mass removed is at least
$$
 \int_z^1(1-\lambda s)\frac{ds}s\ge\log(1/b)-5\delta(1/a-1).
$$
Thus an additional upper on this bin is
$$
     1-a+\frac4{\pi_0}\big(h+1/2-\log(1/b)+5\delta(1/a-1)\big). \tag{10}
$$

For $w\ge w_0$ smooth $S_t(w)$ by averaging over $[w,w+\eta]$. Its derivative before averaging is a signed sum of point masses at subset sums. As in R121 the Fourier transform has modulus $\prod_i |1-e^{i\xi t_i}|/|\xi|$ away from zero. Fourier inversion after averaging and Tonelli bound the integrated modulus by
$$
             \frac1\pi\int_0^\infty B_0(z)^n
                   \min(1,2\delta/(\eta z))\,\frac{dz}z .
$$
The smoothing makes inversion absolutely convergent. The sharp cutoff costs at most $\eta n(2h)^{n-1}/w_0$. Indeed a differing nonempty subset has sum in $(w,w+\eta]$. Insert $\sum_{i\in E}t_i/w_0\ge1$, integrate each selected coordinate over length at most $\eta$ using $t_i\,d\nu\le dt_i$, and sum the subset cardinalities.

Below $z=.01$ the first bound integrates to $7.3^n/n$. On each bin $[a,b]$ from $.01$ to $1000$ use the minimum $b_i$ of the last two bounds of (9) with $1/a$ and, where applicable, (10). The width is $w_i=\log(b/a)$. The final bin uses $b_i=4h/\pi_0+.001$ and integrated weight $w_i=1+\log(2\delta/(1000\eta))$. [budget.py](budget.py) gives the exact rational endpoints and rounds each $w_i,b_i$ upwards at six decimal places. Lower logarithms in (10) use a positive series truncated from below.

## 4. Total costs

Put
$$
 D_n=\frac{12\cdot149}{n!}
 \left(\frac{7.3^n/n+\sum_i w_i b_i^n}{\pi_0}
                 +\frac{\eta n}{w_0}(2h)^{n-1}\right).
$$
At degree $k+1$ the original cost is at most $D_k$, the correction at most $D_k+2hD_{k-1}$. The last factor uses the mass of the extra $\tau$ slot and the two complementary terms in §2.

Write $T(n)=\sum_{i\ge n}D_i$. Since $b_i<2h$, $D_{i+1}/D_i\le 2h/i$. Compute through 49 and bound the rest by $D_{50}/(1-2h/50)$. Only numerical majorants are extended to infinity. Each limiting argument concerns at most 3650 degrees. For degrees above $J$ on $\mathcal D$, the resulting bounds on limsups of absolute costs in units $H$ are

| Last degree | Original $T(J)$ | Correction $T(J)+2hT(J-1)$ |
| --- | ---: | ---: |
| 34 | 0.000120992452 | 0.006160246494 |
| 35 | 0.000028753111 | 0.001485018260 |

Either nonnegative partner test separately costs at most the combined bound. The correction tail must be added when changing coefficients. See [the ledger](ledger.md) and [exact calculations](budget.json).
