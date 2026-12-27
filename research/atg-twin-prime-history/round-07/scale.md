# The original counts on smaller windows and on every index

This is a separate paper consequence of [the larger slope range](multiplicity.md#5-uniform-transfer-into-the-short-list-of-slopes). It concerns the original [Round 06 ratios](../round-06/ratio-count.md) and [envelope quotients](../round-06/envelopes.md). Their definitions are unchanged. For the original counts we can reduce the sufficient window size from $\log X\ge2^h$ to **$\log X\ge h^2$**. This claim is for asymptotic orders with a fixed set of colours. It does not put every prescribed ratio at the endpoint of the height range into the window.

## An all-index comparison

Fix a finite set $S\subset\mathcal U$. Restrict each count to ratios supported on $S$, indicated by an extra subscript $S$. Use $Q=6^n$, $h=Q^2$, $\delta=\log(1+1/Q)$. For a vector $z\in\mathbb Z^S$ write

$$
 L(z)=\sum_{p\in S}z_p\log p,\qquad
 L_+(z)=\sum_{p\in S}\max(z_p,0)\log p,\qquad L_-(z)=L_+(-z).
$$

For $0<t\le1$ take the vectors satisfying

$$
 \prod_{p\in S}p^{z_p}\equiv1\bmod Q,\quad
 L_\pm(z)\le th\log 2,\quad |L(z)|\le t\delta .
$$

Let $K_S(t)$ count these vectors and $K_S^{=}(t)$ count the ones with $\sum z_p=0$. Both include zero. For every large $n$ and every $\log X\ge h^2$,

$$
 1+N_{n,S}(X)\asymp_S 1+E^{=}_{n,S}(X)\asymp_S K_S^{=}(1),
 \qquad 1+E_{n,S}(X)\asymp_S K_S(1). \tag{17}
$$

There is no condition on the independent vectors of Round 06 in (17). A possible large return count on an uncertified index appears on both sides. We do not assert a pure power estimate on every index.

**Changing size by a constant factor.** For any fixed $t>0$ in the stated range, split each coordinate $[-h,h]$ into intervals of length at most $th\log 2/(|S|\log p)$, and $[-\delta,\delta]$ into intervals of length at most $t\delta$. The empty support needs no argument. There are $O_{S,t}(1)$ boxes independent of $n$. Subtract one reference vector in each occupied box. The difference stays in the congruence subgroup, has log bounded by $t\delta$ in absolute value and total absolute weighted exponent at most $th\log 2$. This injection within each box gives $K_S(1)\ll_{S,t}K_S(t)$, and the same for the degree constraint. No regular shape assumption is made on the intersection with the integers.

**Transferring to actual primes.** The upper bounds follow from the definitions. For the reverse inequalities take $k$ as in the multiplicity note for two successes, $K=k-1$. Choose fixed $t$ with $Kt\le1$ and $Kt\log 2<c_0/4$. Each nonzero vector at size $t$ has one of two orientations, paired by negation, since $L(z)=0$ implies $z=0$. Take its positive orientation and write the fraction $v/u>1$ in lowest terms. Put $w_i=u^{K-i}v^i$ as before. Then $w_K\le 2^{Kth}$ and $w_K/w_0\le1+1/Q$. Choose

$$
 x=\left\lfloor X/(60w_0)\right\rfloor,\qquad
 P_i(y)=(6(y+10x)+1)w_i-2,\qquad x\le y<2x .
$$

Both $u,v>1$ since a fraction with denominator 1 cannot lie in $(1,1+1/Q]$. Outputs lie in $(X,2X]$ for large $n$. They have sign $-1$ and composite neighbours. The slopes $6w_i$ and intercepts divided by $x$ are $O(w_K)$, within the Radomskii bounds since $\log x\ge\log X-O(h)\ge h^2/2$. The exceptional prime eventually exceeds every element of $S\cup\{2,3\}$. The intercept is odd, nonzero modulo 3 and prime to $w_i$. Thus some two outputs are prime.

The corresponding envelope quotient is $(v/u)^j$ for some $1\le j\le K$, since the common factor cancels and all remaining factors are upper primes. It has the required height, residue and real contact. With the degree constraint it also passes the exact trace test in $N$. Each resulting fraction has at most $K$ input fractions by uniqueness of positive rational roots. Hence $K_S(t)\le1+2K E_{n,S}(X)$ and $K_S^{=}(t)\le1+2K N_{n,S}(X)$. This proves (17).

## Consequences for the exponents

The fixed-list pigeonhole construction from [Round 06, §3](../round-06/ratio-count.md#3-producing-many-formal-ratios) gives $K_S^{=}(1)\gg_S h^{|S|-3}$ for $|S|\ge4$. There are $\gg_S h^{|S|-1}$ products of common degree and $O_S(h^2)$ cells. Without the balancing coordinate there are $\gg_S h^{|S|}$ products with the same cell bound, giving $K_S(1)\gg_S h^{|S|-2}$. The [certified-index upper bounds](../round-06/area.md#3-counting-within-a-fixed-list-of-colours) need no condition on $X$. Consequently for finite $R=\#\mathcal U$ the original $N_n,E_n^{=},E_n$ on those indices have respective orders $h^{R-3},h^{R-3},h^{R-2}$ throughout $\log X\ge h^2$. Their all-index logarithmic lower limits have the same exponents. In the infinite case first fix any finite list. This gives growth faster than every fixed power of $h$ for the three unrestricted counts on all indices, conditional on that infinitude.
