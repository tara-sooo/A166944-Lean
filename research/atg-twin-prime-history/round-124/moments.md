# A net lower bound, uniform under selection of the pinned primes

Use the [same family, weights and maxima](pinned-signs.md). We prove on paper
$$
 \liminf K/H\ge8.963483769079,\quad
 \limsup C_5/H\le3.798866370876,\quad
 \limsup C_6/H\le.017608749684.
$$
Evaluating the difference before outward decimal rounding gives
$$
             \liminf (K-C_5-C_6)/H\ge5.147008648520.           \tag{6}
$$
Section 5 gives a stronger form for subsets. No lower bound for a simultaneous pair of primes or a simultaneous pair of semiprimes is used.

## 1. Ordinary mass and positive shifted estimates

Use the 319 fixed strips $l<t\le h$ of [R123 §3](../round-123/credit.md), splitting each table interval in steps of $1/4000$ and clipping the last step. In **one orientation** per unit of $H/(r-1)$, the lower coefficient for the mass $L A(y)$ of all survivors is
$$
        F(l,h,z)=\frac{2(.72391)}{.5-l}\log\left(\frac{.5-h}{z}-1\right).
$$
This is [R123 (7)](../round-123/credit.md) before summing reciprocals. The linear sieve uses level $x^{.5-h-\epsilon}$ on the cofactor, the density $1/r$ at $r$ and $1/(p-1)$ at other odd primes. The total error is small **after summation**. The loss for repeated primes is $o(H)$.

For nonnegative weights on $k$ ordered cofactor primes take the ordinary integral on
$$
 z\le a_1\le\cdots\le a_k,\qquad \sum a_i=1-t,\qquad
            d\mu_k=\frac{da_1\cdots da_{k-1}}{\prod_i a_i}.
$$
In the same units multiply its upper by $s_*=4.094$ for the shifted $L(A(y)+P(y))$ sum. This follows from [R123 (5)](../round-123/response.md) with $c=0$, $b=1/16$, $k$ there equal to 4, giving $4.0936<4.094$. It also bounds $L A(y)$ alone. In particular both choices of partner in a maximum use this multiplier **once**. The ordinary integral comes from the last prime on its slab and the reciprocal measures on the others. Replacing $\sigma$ by 1 in the integral is justified by first enlarging the regions by fixed narrow strips and then shrinking them. All coordinates have fixed positive lower bounds. The coordinate hyperplanes at the cutoffs have zero projected measure in the integrals below.

## 2. Losses from the lower for $K$

Use [R123 §2](../round-123/credit.md). On one cofactor prime the $A$ contribution to $K$ already equals $L A(y)$. With two primes $a\le b$ the first possible loss is at most $b$ on $.48-t<a\le\min(.48,.52-t)$ in the limit. The second costs at most one on $.52-t\le a\le(1-t)/2$ if $t>.04$. On this last interval $ab\ge(.52-t).48$ since $a(1-t-a)$ is increasing. In the first integral the $b$ cancels, so the chord for $1/a$ with $w=\min(t,.04)$ gives the combined upper
$$
 E_2(t)=\frac w2\left(\frac1{.48-t}+\frac1{.48-t+w}\right)
                +\frac{(t-.04)_+}{2(.52-t).48}.
$$
Use $t=h$ for this increasing bound. On three cofactor slots the only loss needed is one on $a_1+a_2\le.48-t$. In fact off this region the two lower pairs containing $r$ and one of the two least slots give at least 5 units against at most 3.5 before payment. For four and five cofactor slots we lose the whole unit since these terms are outside $K$. This loss of a reference mass is distinct from the actual positive terms charged in §3.

For $k=3,4,5$ put
$$
 u_i=a_i-z,\quad U_k=1-t-kz,\quad C=.48-t-2z,\quad
 D_k=\prod a_i,\quad D_0=z^{k-1}(1-t-(k-1)z).
$$
Empty regions contribute zero. If $D_*\ge D_k$, expansion in nonnegative $u_i$ gives
$$
 D_k\ge D_0+z^{k-2}e_2(u),\quad e_2(u)=\sum_{i<j}u_i u_j,\qquad
 \frac1{D_k}\le\frac{1-z^{k-2}e_2(u)/D_*}{D_0}.               \tag{7}
$$
For the last inequality use $D_0/D_k\le1-z^{k-2}e_2(u)/D_k$ first. The integral on each region is bounded by its projected volume divided by $D_0$, times $1-z^{k-2}\overline e_2/D_*$ where the bar is the mean for projected Lebesgue measure.

| Region | Projected volume | $\overline e_2$ | $D_*$ |
| --- | --- | --- | --- |
| Three slots, $u_1+u_2\le C$, ordered | $C^2/4$ | $C(2U_3/3-5C/12)$ | $(.48-t)^2(.52)/4$ |
| $k=4,5$ full ordered region | $(U_k)_+^{k-1}/(k!(k-1)!)$ | $(k-1)U_k^2/(2(k+1))$ | $((1-t)/k)^k$ |

For the first row, the last coordinate is at least $.52$ and $s^2(1-t-s)/4$ is increasing up to $s=.48-t$ for our $t$. Integrating the two free slots over the triangle gives means $2C/3$ for their sum and $5C^2/12$ for $u_1^2+u_1u_2+u_2^2$. For the second row use the simplex mean $U_k^2/(k(k+1))$ of $u_i u_j$ for distinct slots. Exchanging a free coordinate with the dependent one has absolute Jacobian one. Write $E_3,E_4,E_5$ for the resulting bounds. The multiplier $s_*$ applies to all four losses $E_2$ through $E_5$.

## 3. Cost of the two maxima

Equation [(5)](pinned-signs.md) gives the upper $60 E_5$ for the six-factor integral before multiplying by $s_*$. For five factors use [the edge bound (2)](pinned-signs.md) on the labelled four-slot simplex and divide by $4!$. Write $U=U_4$. We have $U>2C>0$. In the excess coordinates $u_i$ an edge in $F$ means $u_i+u_j\le C$.

* There are twelve choices of two incident edges. With common coordinate $s$ and the two others $b,c$ their region has $0\le s\le C$ and $0\le b,c\le C-s$. The fourth coordinate is automatically nonnegative. Its projected volume is $C^3/3$. The mean of $s+b+c$ is $C$ and that of $s^2+b^2+c^2+sb+sc+bc$ is $4C^2/5$. Hence the mean of $e_2$ is $C(U-4C/5)$. These averages also follow by integrating $s^i b^j c^k$ at $C=1$, giving $i!(2+j+k)!/((j+1)(k+1)(3+i+j+k)!)$.
* Three edges must form a triangle or a star. Each of four triangles has volume $3\int_0^C\min(s,C-s)^2 ds=C^3/4$, splitting by the largest of its three coordinates. For a star with center $s$ the deficits of the other coordinates from $C-s$ are nonnegative and sum to $3C-U-2s$. This sum is at most $C-s$, so the individual upper cutoffs on deficits are automatic. Integration gives $(3C-U)_+^3/12$ for each of four centers.
* In the exceptional case $t+d>.46$ the other three coordinates sum to less than $.54$. For each of the four choices of largest slot, the volume is at most $(.54-3z)_+^3/6$.

Use (7) on the two-edge intersections and $1/D_0$ on the two remaining contributions. Counting the three two-edge intersections in a three-edge graph is exactly the multiplicity $\binom32$ in (2). This gives the following upper for the five-factor integral, with $D_*=((1-t)/4)^4$ and $D_0=z^3(1-t-3z)$.
$$
 \frac{24b_0 C^3(1-z^2 C(U-4C/5)/D_*)
       +(8-3b_0)(6C^3+2(3C-U)_+^3)
       +16(.54-3z)_+^3}{144D_0}.                              \tag{8}
$$

## 4. Outward strip estimates

[pin_budget.py](pin_budget.py) uses rational endpoints. Use $l$ for maximum $C,U_k,3C-U_4,D_*$ and $h$ for minimum $D_0$. For the subtracted mean in (7) take $U_k$ at $h$ with positive part for full regions. In the triangle and two-edge means take the exterior $C$ at $h$, interior subtracted $C$ at $l$ and $U_k$ at $h$. All factors have the required signs on the nonempty regions. The switch of $b_0$ is a strip boundary. Logarithms use the positive series and the tail upper in R121 and R122. For both orientations together multiply each strip bound by $2\log(h/l)$, rounding down for the lower and up for the costs.

| Component | Bound in units $H$ |
| --- | ---: |
| Sifted $L A$ lower | 14.787767215621 |
| Two-slot loss upper | 1.450620367985 |
| Three-slot loss upper | 3.275219527236 |
| Four-slot loss upper | 1.098150072161 |
| Five-slot loss upper | .000293479162 |
| $K$ lower | 8.963483769079 |
| $C_5$ upper | 3.798866370876 |
| $C_6$ upper | .017608749684 |
| Net lower | 5.147008648520 |

See [the exact replay output](pin_budget.json) and [finite checks](finite.md). As another comparison, $C_5+C_6\le.426 K$ for all sufficiently large slabs by strict slack in the displayed bounds.

## 5. Arbitrary subsets of the pinned primes

Fix an orientation. Put a subscript $r$ on $K,C_5,C_6$ for terms with this smallest prime. Let $d_r$ be the strip lower $F$ minus all six strip costs including $s_*$, **before** multiplying by $2\log(h/l)$. Use the rational lower denoted by `net` inside the strip loop in [pin_budget.py](pin_budget.py). In particular $\min d_r\ge.010685425143$. Then
$$
 \sum_{x^\delta<r\le x^{.08}\ {\rm prime}}
 \left(d_r\frac{H}{r-1}+C_{5,r}+C_{6,r}-K_r\right)_+=o(H).     \tag{9}
$$

To see this, retain any set of these primes in each strip, possibly depending on $x$. Keep its exact sum of $1/(r-1)$ in place of $\log(h/l)$. For the lower sieve [R123 §1](../round-123/credit.md) bounds the **sum of absolute** progression errors over all $r,d$. Restriction only decreases that bound. For the positive shifted uppers insert the indicator of the retained primes in the $r$ slot of [R121 §3](../round-121/short-divisors.md). All loss and maximum integrals have a free cofactor prime. In each product box use that free prime as the Siegel–Walfisz slot at small conductors. At large conductors the other block's divisor majorant and square norm bound are unchanged. Boundary boxes are bounded by the unrestricted positive majorant. This proves the same total distribution estimate uniformly in the selection. The response argument of R123 therefore applies with this restriction as well.

For the ordinary main terms fix $r$ first, use the prime number theorem on a free slot, and the reciprocal prime measure on the other cofactor slots. These integral uppers are uniform on the strip. One may partition the free coordinates into fixed small boxes, enlarge boundary boxes and then refine. Hyperplane boundary sections in these coordinates have volume $O(\epsilon)$ for width $\epsilon$ uniformly in $t$, since every moving face used here has a nonzero fixed normal. Cutoffs on $t$ alone have already been split. The exterior sum of $1/r$ can be replaced by the sum of $1/(r-1)$ with $o(1)$ cost even for arbitrary subsets. It is bounded independently of $x$. Let the sieve slack and the approximation widths tend to zero after the normalized limsup. There are only 319 strips.

Consequently the sum of the expression inside the positive part over any selected primes is at most $o(H)$ uniformly. Select exactly those with positive expression to obtain (9). For instance, in each orientation the primes with $K_r-C_{5,r}-C_{6,r}\le .005H/(r-1)$ have $\sum 1/(r-1)=o(1)$. This permits exceptional primes. It gives no distribution theorem conditional on an individual prime.
