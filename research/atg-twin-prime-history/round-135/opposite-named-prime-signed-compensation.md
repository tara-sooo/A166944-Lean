# Actual signed compensation with the large prime on the other side still named

This is a fixed-shift estimate, not a construction of synthetic support. Even replacing the entire protected population of a parity countermeasure by its genuine pairs can fail: the remaining physical rows must supply a signed balance *with the same names on opposite sides*. We prove the balance in aggregate absolute variation over the individual tuples of names. It is not a relative asymptotic for each tuple.

Keep both original orientations $y=m+\varepsilon$, $\varepsilon=\pm2$, and $L=\log x$, $H=\Pi_2x/L$. Use the **original** [R124](../round-124/pinned-signs.md) squarefree $x^\delta$-rough parent set $\mathcal D$, $\delta=1/3650$, not the raised rough cutoff which would delete our pins. Require that the partner is an actual semiprime $y=qs$, $x^{.01}<q<s$ prime, with its original weight $A(y)$. In particular $s=P^+(y)\gg\sqrt x$. Write $W_A=(B-Z_A-Y_A-X_A)A(y)$ for the $A$ part of exactly [the triple-corrected $W''$](../round-124/transfer.md), with $Y_A,X_A$ denoting the respective coefficients on $A(y)$. No prime-partner contribution is included. Put $E=1_{\{s\mid m+\varepsilon\}}$. This high-label incidence is identically one on the real rows; it is highly restrictive when the additive equality is absent. No prime-prime predicate occurs.

**Single parent pin.** For primes $x^\delta<r\le x^{.001}$, let $T_{r,s}$ be the sum of $W_A E$ on $\mathcal D$, $r\mid m$, with the indicated actual $s$. Keep the orientations as separate cells. Then
$$
 \limsup H^{-1}\sum_{\varepsilon,r,s}|T_{r,s}|<.000075. \tag{1}
$$
Let $I_{r,s}$ be **minus** the signed sum on the [protected family $\mathcal P$](../round-124/pinned-signs.md) inside this cell, and $O_{r,s}$ the signed sum in the cell outside $\mathcal P$. We have, on the same physical pairs,
$$
 \liminf H^{-1}\sum I_{r,s}>1.36240,\quad
 \limsup H^{-1}\sum|O_{r,s}-I_{r,s}|<.000075,\quad
 \liminf H^{-1}\sum O_{r,s}>1.36232 . \tag{2}
$$
Thus the adverse signed balance is required outside, even if which pairs of prime labels to keep is decided *after* inspecting the cells. Merely matching the favorable protected mass is not enough. When the outside has several eligible small primes, these are incidence sums, not disjoint parent counts.

**Two parent pins and the opposite high prime.** For unordered $x^\delta<r_1<r_2\le x^{.00064}$ put $b=r_1r_2$. Define $T_{b,s}$ in the same way with $b\mid m$. Then
$$
 \limsup H^{-1}\sum_{\varepsilon,b,s}|T_{b,s}|<.002266.
 \tag{3}
$$
In these cells let $I^{\rm low}_{b,s}$ be the negative of the signed total through degree five. Then the actual degree-six-and-above signed total has difference from $I^{\rm low}_{b,s}$ of aggregate absolute value below $.002266H+o(H)$. In particular its normalized lower limit is **greater than $.50339$**. The small pins, the genuine opposite semiprime, and its specific largest prime are retained together; additional small parent factors are allowed. This second assertion is a degree localization and is not added to (2).

## 1. Distribution with arbitrary opposite-name arrays

This step is what is needed to get *variation over both sides*, rather than over one side with the other forgotten. An arbitrary bounded function of two labels cannot be silently inserted in standard one-source Bombieri–Vinogradov. We justify the parameter loss which insertion costs here.

Let $\mathcal B$ consist of single primes or products of two distinct primes in a fixed power band above $x^\delta$, with $b\le x^\gamma$. We use $(\gamma,\theta)=(.001,.0011)$ and $(.00128,.0014)$, respectively. For each $b$ independently choose $g_b(s)$ with $|g_b(s)|\le1$. Let $G_b(y)=A(y)g_b(P^+(y))$. If $\nu+\gamma<1/2$, $\gamma<\theta<.005$, then for either orientation, all fixed divisor weights $k$ and any $J>0$ the following weighted aggregate discrepancy is $\ll_{J,k} xL^{-J}$:
$$
 \sum_{b\in\mathcal B}\;
 \sum_{\substack{n\le x^\nu,\ n\ {\rm odd}\\ b\mid n}}
 \tau(n)^k\max_{(c,n)=1}\max_{\mathcal I}
 \left|\sum_{\substack{y\in\mathcal I\\y\equiv c\bmod n}}G_b(y)
  -\frac1{\varphi(n)}\sum_{y\in\mathcal I}G_b(y)\right| .
 \tag{4}
$$
Intervals $\mathcal I$ are subintervals of the original dyadic partner range. We assume $\gamma<.005$ and fixed strict margins throughout, not equality at a boundary.

**Product boxes.** Use [R121 §3](../round-121/short-divisors.md) to subdivide by the sizes of $q,s$ and the product into boxes of ratio $1+L^{-K}$, taking $K$ sufficiently large. On a full box the free prime $q$ has size $U\gg x^{.01}$, the prime $s$ has size $V\gg x^{1/2}$ and $UV\asymp x$. Smooth log weights cost ordinary partial summation or arbitrarily accurate box approximation. Boundary boxes have an unrestricted positive majorant. Their progression errors may be estimated by the ordinary unweighted product theorem; each modulus $n$ has only $O_\delta(1)$ eligible $b\mid n$. The principal mass of a boundary has the usual $O(xL^{-K+O(1)}+x^{1-c+o(1)})$ bound for fixed $c>0$. For varying interval endpoints one may take the maximum boundary thickness at each endpoint, summing full-box progression errors over the common grid before taking that maximum; at most $O(L^{K+O(1)})$ free-factor boxes meet a specified product boundary, and their total ordinary area is $O(xL^{-K+O(1)})$. This is the rectangle/endpoint argument of R121; no summation over all $b$ without $b\mid n$ is used in the principal boundary cost. The sum of *nonprincipal* discrepancies for full boxes can pay any fixed number of grid boxes by using initial precision $J+O(K)$. Removing the coprimality restriction in the principal term costs $O(x^{1-.01+o(1)})$ up to fixed log powers as in R121: both prime factors exceed $x^{.01}$, $|G_b|\le A$, and the number of $b\mid n$ is bounded. The property $b\mid n$ is essential.

**Large primitive conductors.** Expand by characters modulo $n$ on the full box; organize by primitive conductor $k'$ and a lift $v=n/k'$. For conductors $k'\asymp Q\ge x^\theta$ fix $b$, bound $\tau(n)^k\ll_\xi x^\xi$ with arbitrarily small fixed $\xi>0$, and drop $b\mid n$. Restrict both factors to units modulo $v$; the coefficient square sums are $\ll U L^{O(1)}, V L^{O(1)}$ uniformly in $v,b$. The multiplicative large sieve and Cauchy as in R121, using $1/\varphi(k'v)\le1/(\varphi(k')\varphi(v))$, give the full-box bound
$$
 x^\xi L^{O(1)}\bigl(Q\sqrt x+x/\sqrt U+x/\sqrt V+x/Q\bigr)
$$
for fixed $b$ after the harmonic sum in $v$. The same bound holds on truncated conductor ranges. There are at most $x^\gamma$ choices of $b$. Since $Q\le x^\nu,\ \nu+\gamma<1/2,\ \theta>\gamma,\ \gamma<.005$, this part saves a fixed power of $x$ upon choosing $\xi$ small. Thus arbitrary unrelated $g_b$ cost one copy of $x^\gamma$, not a hidden independence assumption about the labels.

**Small and middle primitive conductors.** It would be incorrect to lose $x^\gamma$ at all these conductors. Use the bound $O(V)$ for the $s$ slot. In the free prime sum for $q$ the imprimitive restriction deletes only $O_\delta(1)$ primes (with at most log weights) per lift. The cost of the lifts at fixed $k'$ and $b$ is at most
$$
 \sum_{\substack{n\le x^\nu\\[k',b]\mid n}}\frac{\tau(n)^k}{\varphi(n)}
 \ \ll_k\ L^{C_k}\frac{\tau(k')^{C_k}}
             {\varphi(k')\varphi(b/(b,k'))}.
$$
Indeed $b$ is squarefree with at most two prime factors. Divisibility by $[k',b]$ costs its reciprocal totient times divisor powers, and the remaining multiples have polylogarithmic total. Crucially $\sum_b1/\varphi(b/(b,k'))=O_\delta(1)$ uniformly: detected primes dividing $k'$ number $O_\delta(1)$, while the other available primes have bounded harmonic mass; take products for at most two slots. This permits summation of every such lift at once, irrespective of $g_b$.

For $1<k'\le L^B$ use Siegel–Walfisz on the free prime interval; there is no principal conductor in this discrepancy. For $L^B<k'\asymp Q\le 2x^\theta$ use the primitive character mean-value inequality, e.g. [Akbary–Hambrook, Theorem 1.2, (1.1)](https://www.cs.uleth.ca/~akbary/EBVT-Final.pdf#page=2). After the reciprocal conductor weight and partial summation in the free prime the resulting bound is at most
$$
 x L^{O(1)}Q^{\xi}
 \bigl(Q^{-1}+Q/\sqrt U+Q^{1/2}/U^{1/3}+U^{-1/6}\bigr).
$$
Here $\tau(k')^{C_k}\ll_\xi Q^\xi$. Prime-power deletion and discarded imprimitive primes cost at most the $Q/\sqrt U$ term with log factors. This is arbitrarily log-small after choosing tiny $\xi$ and then $B$ large. The result uses only an ordinary mean-value theorem for *one unmarked true prime* and (4) does not assert any distribution for prime-prime pairs.

## 2. Apply (4) to the actual signed weights and keep the names

First use unrestricted parent $m$. The [short Vaughan decomposition and principal-term cancellations](../round-121/short-divisors.md) on any nonempty marked divisor $b'$ give an arbitrary-log bound for $B(m)G_b(y)$; this applies when $b\mid b'$, $b$ is the specified pin or pin pair, and the other marked factors lie below $x^\delta$. In detail the two moduli are $[b',d]$ and $[b',d\ell]$, with $d\le x^{.48},\ell\le x^{.01}$. In the first main the derivative independent of $e\mid b'$ cancels by $\sum_{e\mid b'}\mu(e)=0$; the second has zero main already. The arbitrary partner weight merely multiplies its unconditioned sum. For either source orientation $|G_b|\le A$, so the principal errors summing reciprocals of $\varphi(b')$ are unchanged. Partial summation in $y=m+\varepsilon$ is available in (4). Where the expanding term is replaced by its short form, the exceptional prime powers and largest-factor complement powers cost $x^{1-c+o(1)}$ with the same bounded weights, as in R121.

Likewise each of the actual singleton, pair and triple terms on the $A$ source is a short divisor sum with zero principal by [R122](../round-122/correction.md), [R123](../round-123/bounds.md) and [R124 §4](../round-124/transfer.md). The upper-triple middle-slot exclusion is left intact. The largest combined modulus is at most $x^{.49+\alpha}$ for auxiliary $b'\le x^\alpha$, and the standard principal cancellation has strict positive residual cutoff when $\alpha<36\delta$. For fixed $b$ the number of representations of each modulus is bounded by a fixed divisor power, and it is always a multiple of $b$. Formula (4) therefore applies to all the aggregated short sums without forcing signs on individual prime progressions. This also holds with any bounded signs on the additional small-divisor coefficients.

For (1) use the [R130 product-cut proof](../round-130/r130-two-pin-six-plus-compensation-final.md) with ranks $26+4i$ in bands of heights $\delta16^{-i}$. Here $\alpha=.001+\delta(26\cdot16/15+64/225)$, so $\alpha<36\delta$, and $.49+\alpha+.001<.499677$. For (3) use ranks $25+4i$ and $\alpha=.00128+\delta(25\cdot16/15+64/225)$; then $.49+\alpha+.00128<.499944$, again with $\alpha<36\delta$. Thus there is actual slack for the extra sum over arbitrary opposite-name tests. Each additional small-band factor and the selected larger pins in $b'$ have distinct roles; no exponential multiplicity is being ignored.

For the positive cutoff error, discard $g_b$ by $|g_b|\le1$. Each actual $A$-partner has exactly one $s$. Thus there is **no extra number of opposite primes** multiplying the R130 fork bound. Its multiplier for the small parent identities is $2\log(.001/\delta)$ for one pin and $2\log^2(.00064/\delta)$ for two, from $\tau(b)$ times the reciprocal integral with the correct unordered multiplicity. With R130's conservative constants the normalized expense is at most
$$
 242962465351\;m_b\,
 \frac{4\cdot .38}{.01}(16/\delta)^2
 \frac{\exp(-4B_0+2\cdot20.174)}{1-.0074}
$$
where $m_b$ is the stated multiplier and $B_0=26,25$ respectively. Repeated prime losses on the remaining rough support are $o(H)$. Finally choose $g_b(s)$ separately in the two orientations as the sign of that cell's total. The fork bound was already for both orientations, and disjoint partner labels incurred no loss. This proves (1) and (3); no pointwise bound uniform *relative to one cell's tiny mass* follows.

## 3. Physical complementary mass forced by the signed identities

For single $r$, restrict the [original positive proof](../round-124/moments.md) to $\delta<\log r/L\le.001$, rerunning its three clipped strips. The protected net **on the semiprime partner alone** is at least the lower for $K$ (which uses only that partner), less the existing upper for $C_5+C_6$ on both partners. The favorable additional nonpositive terms and the prime partner need not be used. On $\mathcal P$ we have $W_A=W'_A$ and $r$ is unique. The [rational replay](named-cross-budget.py) gives gross reference $>3.33992H$, protected net $>1.36240227H$, and variation debit $<.000074633H$ in the limiting sense. These are directly computed on the strips; two independent lower estimates have not been subtracted. This proves (2).

For two pins use the [actual two-pin core](../round-126/two-pins-on-the-same-signed-sum.md) with cofactor exponent $.245$. Exactly as in R130, use **only the true $A$ part** of the lower reference: with $b_0=2(.00064)$, $a=\log(33/16)$, $u_0=(25/7)\log(9/7)$ and $l=\log(.00064/\delta)$, the negative core in units $H$ is at least
$$
 \left[\tfrac52 a u_0-
 \tfrac52(4.094)\frac{.02+b_0}{(.46-b_0)(.52-b_0)}\right]l^2 .
$$
The first term is the original lower sieve with Wu's distribution on the same prime-product source, restricted to these pins; the only adverse two-macro band is charged with the **joint** positive upper (thus conservatively also paying it on $A$ alone). The degree-six loss in this core is at most $4.094\cdot112.5\,l^2(1-4z)^3/[144z^3(1-b_0-3z)]$ with $z=.245$. Every degree at most five in the selected incidences is nonpositive on $A$: use R123/R124 through four and the [R129 outside five-slot theorem](../round-129/all-five-factor-outside-nonpositive.md) at five; the two small pins exclude $\mathcal P$. R130 states exactly this sign application. Subtract the degree-six loss from the negative core and pay (3) once. The resulting degree-six-plus **signed** lower exceeds $.50339H$. This is not a new global twin credit: the low degree negative amount and this opposite signed amount are bound to one another.

## 4. Why replacing just the protected rows is insufficient

Suppose one inserts all actual protected rows, and their transposes where the protected orientation has a nonzero $P$ or $A$ partner, then uses a bounded multiple of the independent matched-block positive density on the remaining rough pairs as a substitute. Even if arbitrary signs of bounded normalized size are restored there, this cannot satisfy the *physical* test (2) with $E$ included. Indeed, for fixed genuine $y=qs$ in a block of length $\ell\asymp x\exp(-L^{1/4})$ the simultaneous requirements $r\mid m,\ s\mid m+\varepsilon$ leave at most $O(\ell/(rs)+1)$ integers. On the fixed-power-rough population all underlying weights are bounded, $|W_A|\ll_\delta LA(y)$ and each pair has density at most $C/\ell$. Summing $r$ and then $y$ as in [R128 §1](../round-128/true-high-label-closure-and-shift-localization.md) bounds the absolute exterior by $O_\delta(\sqrt x+x^{.001}\exp(L^{1/4}))=o(H)$. A reverse protected insertion cannot pay these cells: its partner would have to be $m$ with $r\le x^{.001}$ dividing it, so both $P(m)$ and $A(m)$ are zero. But the protected insertion requires more than $1.36232H$ outside on the matching high-label incidences. This separates the full protected replacement from the physical joint constraint. Models putting new singular mass on the genuine exterior, or using a different comparison, are not ruled out.

The proved small signed total alone could be reproduced by a synthetic test whose protected and exterior high-label masses are *both* zero. It is the combination with the genuine protected net, not a parity hypothesis, that forces the outside balance. No estimate here controls the unpinned constant term of $R$, the full scaled $D-Q_{AA}$ at a favorable upper value, or the supply of prime-prime pairs. Neither conjecture nor an implication between them is obtained.
