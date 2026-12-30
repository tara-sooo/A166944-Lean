# Two small prime factors in the actual, triple-corrected sum

Keep exactly the half-slab, both orientations, $L,H,M$, the two true partner weights $P,A$, the coefficient $W''=W'-X$ and $\mathcal D,\mathcal P$ in [R124](../round-124/ledger.md). There is **no new zero-sum correction** and no new signed-transfer hypothesis in the estimates below. Set $\delta=1/3650,\ \gamma=1/200,\ z_0=.245,\ z=.238$. For $a=z_0$ or $z$, define $\mathcal T_a$ by
$$
 m=rs\,p_1\cdots p_k\in\mathcal D,\quad
 x^\delta<r<s\le x^\gamma,\qquad x^a<p_1<\cdots<p_k .
$$
The two pins are unique; this set is disjoint from $\mathcal P$. Write $t=(\log r+\log s)/L\le.01$. Both $k=1$ and $k=4$ are allowed, so the possible total degrees are three to six. Define $I_a=-\sum_{\mathcal T_a}W''$ (over the actual orientations). Our paper-level bounds, using classical distribution results specified below, are
$$
 \liminf I_{z_0}/H>9.98,\qquad \liminf I_z/H>3.45.                 \tag{1}
$$
These bounds are **alternatives for nested regions**, not additive. The second estimate includes an explicit upper for adverse six-factor entries on the same pins. The large numerical credits do not bound the original full signed sum.

## 1. Divisor accounting on the inner region

Write macro prime coordinates in units $L$, and take $x$ large enough that $\sigma=\log m/L>.99$. $G=P+(5/2)A$. For all $\mathcal T_{z_0}$,
$$
 W''\le0,\qquad -W''\ge L G(y)
$$
except that the second inequality is not required for $k=2$ with smaller macro $h\in(.46-t,.48]$.

For $k=1$, $B=Z_A=Z_P=X=0$; the pin pair alone has $V_Q=1$. For $k=2$ the [R123 pointwise sign](../round-123/pair-signs.md) is $W'\le0$ and $X\ge0$. If $t+h\le.46$, the $r,s,p_1$ triple has $V_T=1$ and coefficient $(30,6)$: the middle slot is tiny and so the omission rule does not apply. If $h>.48$, the two macro primes are both too large, $B=Z_A=Z_P=0$, and the pin pair again gives $G$.

For $k=3,4$ every macro pair exceeds $.49$. For an arbitrary collection of macros of total height $h$, summing over the four choices of the two tiny divisors with their Möbius signs is a second difference of a cutoff. It has absolute value at most one and is zero unless $D-t<h\le D$ for a cutoff of height $D$. For $D=.48$ only one macro singleton at most can be in this interval, and the empty set and every pair are outside it. Thus $|B|\le L$ on summing first at each eligible logarithmic prime slot (the two tiny slots are below $.01$). The upper gate on $B$ cannot invalidate this bound. At a tiny singleton mark only the possible boundary singleton can survive cancellation by the other tiny divisor. At a marked macro ($h\le1/3$) the two tiny divisors cancel, since no relevant boundary subtotal exists containing that macro. Hence $Z_A\ge-2L$, $Z_P=0$. For a mixed pair of a tiny pin and a macro, the other tiny prime fits if the pair is in either active range ($.46+.005<.48$, $.48+.005<.49$); no further macro extension fits. Such a pair has zero weight after taking $V_Q$. The pin pair gives
$$
 Y=L(1-f)G,\qquad f=\#\{i:t+\log p_i/L\le.48\}\le4.
$$
No other pair is active. Each active triple consists of the two tiny pins and a macro of height $\le.46-t$; because the middle slot is tiny, the upper triple range does not apply. Its $V_T=1$. At least two such macros exist: the second smallest is at most $(1-.245)/2$ for $k\ge3$. Consequently $X\ge L(60A+12P)$, larger than all adverse terms plus $LG$.

## 2. Actual survivor lower and the loss at two macro primes

In one orientation and per unit $H/\varphi(rs)$, after summing over pins, the lower coefficient for the **whole surviving true** $L G(y)$ is at least
$$
 c_0(1+2.5a_*),\qquad c_0={2\over.56}\log(.56/.245-1)
 ={25\over7}\log(9/7),\qquad a_*=\log(33/16).                 \tag{2}
$$
Here $a_*$ is the [R120 bare mass coefficient](../round-120/asymmetric-semiprime-matching-and-largest-factor-removal.md) of the weighted pair of distinct genuine primes. We do not assume that $m$ is prime, that its cofactor is prime, or that its distribution is a product model.

Details of (2): apply the dimension-one lower sieve at cofactor level $x^{.56}$, roughness $x^{.245}$, so the dimension-one formula is in $2<s<3$. The aggregate sequence is $b=rs\mid m=y\pm2$ with $y$ genuinely prime or the weighted genuine two-prime product defining $A$. Odd primes away from the pins have local density $1/(p-1)$; at a pin the lifted density is $1/p$. Fixed positive pin exponents make the product correction $1+o(1)$. Equivalently remove cofactor divisibilities sharing a pin in the remainder and principal sums: such terms have a square of a prime $>x^\delta$ and cost $O(x^{1-\delta}L^C+x^{.57+o(1)})$ with ordinary fixed divisor moments. For the principal-term removal use $\sum_{r>x^\delta}r^{-2}\ll x^{-\delta}$. All squareful surviving $m$ may likewise be removed at power cost.

For $P$ use the BFI fixed-shift well-factorable prime distribution at $4/7-\epsilon$, e.g. [Lichtman, Thms. 2.2 and 2.10](https://arxiv.org/html/2109.02851v2). For $A$ use [J. Wu, Acta Arith. 55 (1990), Lemme 7](https://doi.org/10.4064/aa-55-4-365-394), for a product of a fixed number of genuine primes in disjoint short intervals of fixed polynomial heights, with the same well-factorable modulus. See [R118's use and source check](../round-118/fixed-lewulis-score-positive-signed-residual-threshold.md). Split the $A$ product into independent multiplicative boxes contained in the slab, the ordered region and the two weight regimes, with the lower endpoint weight on each. Ordinary bare PNT masses of the inner approximations converge to $a_*$, so only lower bounds are used here. For fixed ratio $1+\eta$ there are at most a fixed power of $L$ boxes; in Wu's statement take its height variable to be the product of the left endpoints and normalize the exponents accordingly. Both primes exceed $x^{.01}$ and both shifts are fixed. Usual strict slack and arbitrarily large logarithmic savings handle the boxes. Take $x\to\infty$ first, then let the box ratio approach one and the sieve accuracy approach its limit.

Here the entire marked modulus is $\le x^{.57}<x^{4/7-\epsilon}$ for a fixed $\epsilon>0$. For each well-factorable term of the lower-sieve remainder at level $x^{.56}$, adjoin the weight of the prime pairs $b=rs\le x^{.01}$, with one representation per $b$ by ordering. In any capacity split of $x^{.57}$ one side is at least $x^{.285}$; put the marked product on that side and split the remaining capacities (product $x^{.56}$) using the original factorization. Convolving with this marked weight stays bounded by a constant since the number of marked pairs dividing any such modulus is $\le{ \lceil .57/\delta\rceil \choose 2}$. The usual sieve terms with low prefactor and the fixed sieve-accuracy losses may instead reserve a little of the strict slack below $4/7$. Odd and prime-range restrictions are completely multiplicative; if the aggregated weight needs squarefree restriction use the existing [R108 squarefree-weight argument](../round-108/README.md): truncate $\mu^2$ by square divisors at $L^B$, represent each local exponent predicate at a retained prime by a finite cyclic Fourier expansion (or single valuation inequalities), and bound the tail by the square sum and the trivial progression bound. The first stage costs an arbitrarily fixed power of $L$, the latter $O_A(xL^{-A})$ after choosing $B$. This proves the *summed* main lower with the normalization in (2); no per-fixed-modulus asymptotic for prime pairs is invoked.

For the exceptional two-macro interval, use the [R123 positive response](../round-123/response.md) on the actual shifts, $G\le2.5(A+P)$; its multiplier in these units is $4.094$. Its bare integral in the limit is at most
$$
 \int_{.46-t}^{.48}{dh\over h(1-t-h)}
 \le {.03\over .45\cdot.51}={20\over153}.                      \tag{3}
$$
Narrow boundary strips are taken from the outside for positive uppers before passing to limits. All pins are genuine polynomial primes. In particular for these uppers their summation can alternatively be left **inside** the ordinary fixed-product query: partition by exponents to count the whole product with the two small slots and apply the positive response; the two small reciprocal integrals factor out. The reciprocal sum in the two orientations over ordered distinct pins tends to $(\log(\gamma/\delta))^2=(\log(73/4))^2$. Equations (2)–(3) give the first bound in (1), with lower constant
$$
 J_0=\left[c_0(1+2.5a_*)-2.5(4.094){20\over153}\right]\log^2(73/4)>9.9863 .
$$
This is a lower bound for an average over the actual marked rows. It does not give the displayed coefficient for every fixed pin pair.

## 3. A larger domain including genuine sixth-degree transfer costs

Write the shell as $\mathcal T_z\setminus\mathcal T_{z_0}$, so at least one macro lies in $(.238,.245]$. The four-factor-or-less sign of $W''$ is still nonpositive. Bound
$$
 C_j^{\rm out}=\sum_{\mathrm{shell},\,\Omega(m)=j}\max(0,W'',-X),\quad j=5,6.
$$
In particular we charge increases over negative old entries as well as a positive new entry, without adding these two costs. At degree five, [R124 (10)](../round-124/transfer.md) gives $X\ge0$ and $W''\le W$. Among three macros there is at most one subtotal, singleton or pair, in $(.48-t,.48]$. Indeed two short pairs force total macro height at most $.96-.238<.73$; one boundary pair forces the remaining macro above $.50$ for $\sigma$ sufficiently close to 1, and none of its own factors can be near $.47$. Two boundary singletons plus the third would exceed 1. The second-difference calculation gives $|B|\le L$. At most one boundary subtotal can contribute at each of two tiny singleton marks, and only the two endpoints of a boundary pair can contribute at eligible macro marks; the latter second differences have absolute value at most one. Hence $Z_A\ge-4L,\ Z_P=0$ and each row costs at most $5L(A+P)$.

At degree six all four macros lie in $(.238,.286)$, no macro triple near $.49$. Make an edge when $i+j\le.48$ on the four macro vertices (letters denote their log coordinates). Two disjoint edges would imply $\sigma-t\le.96$, impossible. The graph has at most three edges. At each logarithmic slot the two-pin difference can involve at most the three boundary pairs on the other macros; thus $|B|\le3L$. At either tiny singleton the boundary cost is at most three; at macros it is at most six incidences in total. Thus $Z_A\ge-12L,\ Z_P=0$.

For $Y$, the pin-pair contribution is at least $-3LG$ (any short two-macro extension enters with a plus). For $r,i$ the empty set and the other tiny extension cancel, and further possible negative singleton extensions are bounded by the degree of $i$ in the short-pair graph, with multiplier $(4,1)$. Over both pins and all vertices the adverse incidence count is at most 12. For selected macro pairs $i+j>.46$ the cutoff is $.49$; all four choices of the two tiny slots fit since $i+j+t\le.49$ and no third macro fits, so they cancel. Consequently $Y/L\ge-55.5A-15P$. A triple with one tiny pin and two macros is either omitted, out of range, or in the upper range, where its remaining tiny extension fits and cancels it. A triple with both pins and macro $i$ is retained, in the lower range, and $V_T=1-d_i$ for the degree in the subgraph $t+i+j\le.48$. Every pairwise intersecting four-vertex graph has $\sum(d_i-1)_+\le3$. Thus $-X/L\le90A+18P$ and the row maximum costs at most $161L(A+P)$. This is deliberately a conservative bound, not a vanishing claim.

For example, in the open exponent cell near $(.00050,.00060,.23850,.23880,.23920,.28240)$, the short edges are exactly a triangle and all its edges survive adding both pins. Direct substitution gives $(W'_A,W'_P)/L=(0,0)$ and $(W''_A,W''_P)/L=(60,12)$. This is a test of factor-coordinate geometry, **not** a lower count for simultaneous genuine partners in that cell.

For $k=3$ integrate over the smallest macro $a\in(z,z_0]$ first. The integral of the other ordered pair is $\log((1-t-2a)/a)/(1-t-a)$ in the limiting simplex. For $k=4$ the projected volume of the whole ordered simplex is $(1-t-4z)_+^3/144$; its product denominator is at least $z^3(1-t-3z)$ by expanding in the four nonnegative excesses over $z$. Bounds for the bare losses are therefore
$$
 E_3={ (z_0-z)\log((1-2z)/z)\over z(1-.01-z_0)},\qquad
 E_4={ (1-4z)^3\over144z^3(1-.01-3z)}.
$$
Apply the same actual positive response as in (3), once per row and partner sum. This proves
$$
 \limsup(C_5^{\rm out}+C_6^{\rm out})/H
 \le4.094 \log^2(73/4)(5E_3+161E_4)<6.527,\qquad
 J_0-4.094\log^2(73/4)(5E_3+161E_4)>3.4595.                 \tag{4}
$$
Since $I_z\ge I_{z_0}-C_5^{\rm out}-C_6^{\rm out}$, this proves the second bound in (1). Thus the sixth-degree transfer has been paid, not hidden by discarding rows of the wrong sign.

## 4. The exact remaining condition

Take $J=41$ and define
$$
 O^{(a)}=\sum_{\mathcal D\setminus(\mathcal P\cup\mathcal T_a),\,\Omega\le41}W''-Q_{AA}.
$$
Then exactly $O_{41}(W'')=O^{(a)}-I_a$. The [separate true-prime partner estimate](additional-true-prime-partner-credit.md) gives $I\ge5.198H$ on large slabs and uses only the old family $\mathcal P$. Consequently on an unbounded sequence either of the following would imply $N_2\ge.009M$ on its large members, by [R124 (16)](../round-124/ledger.md):
$$
             O^{(z_0)}\le15.70H\quad\text{or}\quad O^{(z)}\le9.18H.     \tag{5}
$$
**Neither upper has been proved.** $O^{(z)}$ and $O^{(z_0)}$ differ, and neither is the original $O_{41}$. In particular (1) does not improve an upper for $O_{41}$, $R$, or the twin-prime count by itself. It proves actual negative mass on one region and an affordable upper for the additional terms on its specified shell. If twins are finite, (16) simply requires the new signed complement to compensate for these terms. The Python replay verifies only the arithmetic constants/finite combinatorics. The local graph statements and the real prime distribution steps must not be conflated.