# What the Selberg square already counts at a semiprime

Use [R121 (7)](../round-121/fourier-tail.md) and the same [fixed-product distribution estimate](../round-121/short-divisors.md). Let $g(m)$ be a nonnegative bounded weight on such a product of primes, of ordinary mass $W_g=O(x/L)$ on the slab. A multiplier $s$ for a positive partner $w$ means, in each orientation,
$$
 \sum g(m)w(y) \le (s+o(1))\frac{2\Pi_2}{L} W_g+o(x/L^2).
$$
We can take limiting bounds by fixing the distribution slack, passing to limsup in units $x/L^2$, then sending the slack to zero. The same conclusions hold for bounded piecewise smooth functions of the log coordinates used below. Approximate on fixed product sectors by constants from above, use the estimate and refine. Everything here is on a fixed compact range away from zero.

## 1. Response and cross term

For $0<a<1/4$ take the optimal R121 Selberg coefficients $\lambda^{(a)}$ on odd squarefree divisors up to $Z=x^a$ with divisor densities $g_0(p)=1/(p-1)$ at odd primes. Set
$$
 T_a(y)=\sum_{d\mid y}\lambda^{(a)}_d,\quad
 h(d)=\prod_{p\mid d}(p-2)^{-1},\qquad
 J(Z)=\sum_{d\le Z,\ d\ {\rm odd\ squarefree}}h(d).
$$
Thus $T_a=1$ on slab primes. On $y=rs$ in the support of $A$, $r<s$ primes, put $t=\log r/L$. The larger factor is above $Z$. For $r\le Z$, inversion of the optimal coefficients gives
$$
 \lambda_r^{(a)}
 =-\frac{r-1}{r-2}\frac{\sum_{d\le Z/r,\ (d,r)=1} h(d)}{J(Z)}
 =-\left(1-\frac{t}{a}\right)+o(1).
$$
All sums with $h$ are on the same odd squarefree support. Indeed $J(T)\sim\log T/(2\Pi_2)$ as in R121, uniformly with additive error $o(L)$ for $1\le T\le Z$ by splitting at a fixed large $T$. Omitting multiples of $r>x^v$ costs at most $J(Z)/(r-2)$. Thus uniformly on those semiprimes
$$
                  T_a(y)=\min(1,t/a)+o(1).                     \tag{4}
$$
Endpoint equalities are harmless.

The main quadratic form on two coefficient vectors of lengths $x^a,x^d$ with $d\le a$ satisfies
$$
 \sum_{i,j} \lambda_i^{(a)}\lambda_j^{(d)} g_0([i,j])
 =\sum_{\ell\le x^d}\frac{1}{h(\ell)}
    \frac{\mu(\ell)h(\ell)}{J(x^a)}
    \frac{\mu(\ell)h(\ell)}{J(x^d)}
 =\frac{1}{J(x^a)}.
$$
Use $1/g_0((i,j))=\sum_{\ell\mid(i,j)}1/h(\ell)$ and the defining sums over multiples of $\ell$ as in [R121 bands §1](../round-121/bands.md). All lcm multiplicities and weights are divisor bounded and the modulus exponent is at most $2a<1/2$. Hence the square of $(1-c)T_a+c T_d$ has limiting multiplier
$$
        s_0=4+c^2(1/d-4) \qquad(a\uparrow1/4).
$$
The response at the limiting exponent is $h_c(t)=(1-c)\min(1,4t)+c\min(1,t/d)$ for $0\le c\le1$. The response before the limit is at least this up to uniform $o(1)$. We use $d$ as a length exponent only in this and the following formulas.

## 2. Completing the weight for the small factors

Suppose $h_c(t)=kt$ on $[v,b]$. On the support of $A$ define
$$
 w(y)=\begin{cases} k^2bt,&v<t\le b,\\ h_c(t)^2,&t>b,\end{cases}
$$
and put $w=0$ off it. The square above already pays for $P$ and $h_c^2$. The response on $A$ is bounded away from zero, so a relative factor $1+o(1)$ handles the uniform error. For the excess $k^2 t(b-t)$ specify the small prime $r$ and sieve the other factor as in [R122 (13)](../round-122/symmetric.md). On a fixed subinterval $(a_i,b_i]$ of $(v,b]$ the modulus exponent is bounded by $b_i+2((.5-b_i)/2-\epsilon)<.5$. The pinned density is $1/(r-1)$, the other factor is prime on the required support, and the main multiplier on this subinterval is bounded using the reciprocal prime measure $dt/t$. Refine the partition after taking the limits. A multiplier for $P+w$ is
$$
 s_0+2k^2\int_v^b\frac{b-t}{.5-t}\,dt
 \ \le\ s_0+\frac{k^2(b-v)^2}{3}
                \left(\frac{2}{.5-v}+\frac{1}{.5-b}\right).   \tag{5}
$$
The last step uses the chord upper on $1/(.5-t)$. No main terms from disjoint ranges of the **same** square have been counted twice.

For $c=0$, $k=4$, $b=1/16$, this $w$ dominates $A$ up to $1+o(1)$ since $\log y/L=1+O(1/L)$, $16t^2\ge t$ when $t\ge1/16$, and the response saturates at 1 for $t\ge1/4$. We get **4.0936** for $P+A$. We round this up to **4.11** in the [tail](bounds.md) and [discarded terms](credit.md). Using just the single square for $P$ gives **4**.

## 3. The original R121 upper

For $Q_{AA}$ use $d=.08$, $c=.13$, $b=.07$. Write $\ell=4(1-c)$ and $k=\ell+c/d$. Thus $h_c$ equals $kt$, $\ell t+c$, then 1 on the ranges ending at $d,1/4,1/2$. Put $g=A^2/w$ where $A>0$, zero elsewhere. The symmetry inequality in [R122](../round-122/symmetric.md) gives
$$
 Q_{AA}\le L\sum_{(m,y)}g(m)w(y).
$$
The ordinary mass of $g$ is $(g_*+o(1))x/(2L)$. Integrate $A^2/w$ against $dt/(t(1-t))$, with $A=t$ in the limit up to $u=.48$, then $A=1$. With $h_d=kd$,
$$
 \begin{aligned}
 g_*={}&\frac{\log((1-v)/(1-b))}{k^2b}
   +\frac{\log(d(1-b)/((1-d)b))}{k^2}\\
 &+\frac{\log((1-d)/(.75 h_d))}{(\ell+c)^2}
      +\frac{c(1-1/h_d)}{\ell(\ell+c)}
      +\log(.75/u)-(u-.25).
 \end{aligned}
$$
The middle two terms integrate $t/((1-t)(\ell t+c)^2)$ from $d$ to $1/4$. The last two terms include the balanced range above $u$. Both orientations are included, while the two-log $Q$ counts once. By (5) and [credit.py](credit.py),
$$
   s\le4.344024278596,\quad g_*\le.325499496680,\qquad
   \limsup Q_{AA}/H\le 2s g_*\le 2.827955432497 .
$$
The positive prime term in $P+w$ was discarded. The [R120 identity](../round-121/ledger.md) gives $\limsup R/H\le3.380117754044$. Adding the [original small-factor and above-34 costs](bounds.md) of at most $.000152781405$ and $.000088208436$ respectively, rounding the joint rational estimate upwards, gives
$$
               \limsup R_{34}/H\le3.380358743885 .
$$
This improves the $5.229229963920$ bound of R122. This upper only concerns the **unchanged** $R_{34}$, before either correction.
