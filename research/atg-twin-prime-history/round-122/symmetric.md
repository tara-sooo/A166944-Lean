# An upper on the unchanged R121 signed sum

This separate calculation concerns $R$ and $R_{34}$, before the [marked correction](correction.md). It improves the upper $9.25$ of [R121](../round-121/ledger.md) to $5.23$ in units $H$. The target $.54$ remains open.

## 1. Split the two weights symmetrically

Fix $b=43/200=.215$. On $y=rs$ in the support of $A$ with $r<s$ put
$$
    w(y)=\begin{cases}
          2A(y),&r\le x^b,\\
          1,&r>x^b ,
         \end{cases}\qquad
    g(y)=A(y)^2/w(y).
$$
Set both weights to zero off that support. Then
$$
     2A(m)A(y)\le g(m)w(y)+g(y)w(m).
$$
For nonzero weights the difference equals $w(m)w(y)$ times the square of the difference of the two ratios $A/w$. If one weight vanishes both sides vanish. [Ledger.symmetric](Ledger.lean) checks the rational inequality.

Let $Q_{AA}$ be the single-count sum of $A(n)A(n+2)(\log n+\log(n+2))$. On each slab the ordinary $g$-sum is $(g_*+o(1))x/(2L)$ with
$$
 \begin{aligned}
 g_*&=\tfrac12\int_v^b\frac{dt}{1-t}
       +\int_b^u\frac{t\,dt}{1-t}+\int_u^{1/2}\frac{dt}{t(1-t)}\\
    &=\tfrac12\log\frac{1-v}{1-b}+\log\frac{1-b}{u}-(u-b).
 \end{aligned}
$$
Indeed $g$ is respectively $A/2$, $A^2$ and 1. Sum over the smaller prime by the reciprocal-prime law and use the prime number theorem on the other slot as in [R120](../round-120/asymmetric-semiprime-matching-and-largest-factor-removal.md). The ordering transition at $1/2$ can be covered first by a fixed strip and then by shrinking it after passage to the limit.

## 2. Vary the sieve length with the specified prime

In each orientation we claim
$$
 \limsup_{x\to\infty}\frac{\sum_{(m,y)}g(m)w(y)}
           {(2\Pi_2/L)\sum_m g(m)}
 \le s_*=\frac1b+4\log\frac{1/2-v}{1/2-b}.                     \tag{13}
$$
For the part of $w$ above $x^b$ use $P^-(y)>x^b$. As in [R121 (7)](../round-121/fourier-tail.md), odd square sieve weights to $x^b$ use moduli up to $x^{2b}$ and give multiplier $1/b$.

Partition $(v,b]$ into a fixed finite number of intervals $(a_i,b_i]$. Fix the smaller prime $r$ in $x^{a_i}<r\le x^{b_i}$. Require $r\mid y$ and apply the upper sieve on all other odd primes up to $x^{c_i}$ with $c_i=(1/2-b_i)/2-\epsilon>0$. The complementary prime on the true support is at least $x^{1-b}/2$, well above this cutoff. Majorize the weight by $2\log r/\log(x/2)$. The shifted test gives density $1/(r-1)$. Omit $r$ from the square weights, changing the denominator relatively by $O(1/(r-2))=o(1)$ uniformly. All moduli have exponent at most $b_i+2c_i=1/2-2\epsilon$. The divisor-weighted discrepancy argument of [R121 short-divisors §3](../round-121/short-divisors.md) applies to $g$, using two log factors on the middle sector. Lcm multiplicities including $r$ are bounded by a fixed divisor power.

In units of (13) the $i$-th term costs at most $2(b_i-a_i)/c_i$ in limsup since $\sum_r(\log r)/(r-1)=(b_i-a_i)L+O(1)$ on the fixed range. Take the limsup for each fixed partition and $\epsilon$, then let $\epsilon$ decrease to zero and the mesh tend to zero. The contribution is at most $4\int_v^b dt/(1/2-t)$. This proves (13) without distribution at the endpoint.

## 3. Return to the old signed sum

Counting once in $Q_{AA}$ and both orientations on the right gives
$$
 Q_{AA}\le L\sum_{\rm two\ orientations}g(m)w(y),\qquad
 \limsup Q_{AA}/H\le 2s_*g_*\le4.676464182328.
$$
The R120 identity and $Q_{PP}\ge0$ yield
$$
 \limsup R/H\le2(1-\log(33/16))+2s_*g_*\le5.228626503875 .
$$
Add the R121 small-factor bound and the [sharper original tail](tail.md) before rounding to obtain
$$
                    \limsup R_{34}/H\le5.229229963920<5.23 .
$$
The logarithm of $33/16$ is rounded down for this upper and up for the [sufficient tests](ledger.md). See [budget.py](budget.py) and [budget.json](budget.json).

Ignoring $Q_{PP}$ this way cannot beat the bare term even with perfect control of the nonnegative $Q_{AA}$. No upper of $5.23$ is asserted for the new $C_{34}$ after discarding favorable terms.
