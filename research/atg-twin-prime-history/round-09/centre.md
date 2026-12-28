# The central incidence pattern at the original five sites

Paper argument. Keep the centre at $0$ and the four outer legs at $(1,0),(-1,0),(0,1),(0,-1)$. All maps below act at the stated sites. We use [Eto, Definition 5.12 and Lemma 5.14](https://arxiv.org/pdf/2612.39031#page=31) and the [collinear width rule](https://arxiv.org/pdf/2612.39031#page=66). Write $P$ for a tensor functional over the trivial valuation or at a finite prime $\ell$ with parameter $\lambda>0$. Put $\nu(c)=0$ or $\nu(c)=\lambda v_\ell(c)\log\ell$, respectively. We require the direct-sum rule. We make no assertion for more general preflats. The global step in §4 uses [Theorem 5.15](https://arxiv.org/pdf/2612.39031#page=33) in the form used in [Round 08, (21)](../round-08/forbidden-pairs.md#3-the-budget-for-a-band-of-denominators).

## 1. What the central tags retain

For a nonempty pattern $E\subseteq I\times J$ and nonzero rational coefficients on its entries put
$$
 Z_E(c)=\sum_{(i,j)\in E} c_{ij}\ e_{ij}\otimes e_i\otimes e_i\otimes e_j\otimes e_j .
$$
Allowing several separate central tags over one pair with nonzero **integer** coefficients is integrally equivalent to one tag weighted by their positive gcd. A Bézout row produces the gcd, and the column of integer quotients restores every tag. This works also with arbitrary fixed outer vectors for that pair. Thus unweighted multiplicities disappear entirely, even at finite places. The admissible pairs and their gcds remain.

Two patterns illustrate different kinds of simultaneous data.

* In a cluster let each of $M$ labels have at least three mutually disjoint representatives. Keep every ordered pair of disjoint rows with different labels, as in [the square](../round-08/square.md). Given one row, at most two members of a disjoint family meet it. Thus after compression $E=\{(i,j):i\ne j\}$. This applies to the popular labels in [the fixed-list result](repetitions.md#2-statement-at-the-logarithmic-scale). It applies also to $s$-shapes with at least $s+1$ mutually disjoint representatives, if one uses the shape as each coordinate.
* For a genuine shared prime keep the two labels $(p_2+2)/(p_1+2)$ and $(p_3+2)/(p_1+2)$ of an increasing triple on the two axes. Use the triple as central tag and a coordinate vector for each label. The pairs are precisely the occurring three-term shapes. To require many disjoint realisations, restrict to those shapes **before** compression. For $r\ge6$ and $s=3$ the construction in (2) of the linked argument gives $\gg K^2$ retained pairs each with $\gg K\rho^3$ disjoint occurrences, on axes of length at most $K$. This tests concurrence at the same starting prime, a different condition from disjointness between the two rows.

## 2. Loss from deleting pairs

For arbitrary coefficients one has
$$
 P(Z_E(c))\ \ge\ 2\log\sum_{ij\in E}\exp(-\nu(c_{ij})/2). \tag{12}
$$
Here and below $ij\in E$ means $(i,j)\in E$. For separable $c_{ij}=a_i b_j$ let $\mu$ be the mass of $E$ under the product distribution proportional to $\exp(-\nu(a_i)/2)\exp(-\nu(b_j)/2)$. If $P_0$ denotes the full-grid value, then
$$
 P_0+2\log\mu\le P(Z_E(c))\le P_0,\qquad
 P_0=2\log\sum_i e^{-\nu(a_i)/2}+2\log\sum_j e^{-\nu(b_j)/2}. \tag{13}
$$
Indeed the full grid factors into two direct sums of scalars on collinear triples of width 2. Central projection gives the upper bound, and (12) gives the other. In particular for unit weights and the off-diagonal pattern the interval is
$$
 [\,4\log M+2\log(1-1/M),\ 4\log M\,].
$$
For the unweighted shared-prime pattern above the value is $4\log K+O(1)$, even after the multiplicity test. These are pointwise bounds. A constant or $O(1/M)$ error per place cannot simply be summed over all places.

**Proof of (12).** First suppose the unweighted pattern has $m$ rows, $n'$ columns and exactly $d>0$ entries per row. For $L=\lceil(n'/d)\log(2mn')\rceil$ independent uniform permutations of columns the expected number of uncovered cells of the full rectangle is at most $mn'e^{-Ld/n'}<1$. Fix a cover.

Tensor the pattern with a unit tensor of size $L$ only at the centre and the two vertical sites. Its value is $2\log L$. At those endpoints apply the permutation selected by the common auxiliary index and forget that index. At the centre keep exactly one preimage of every target pair, relabel it by the target and kill the others. The horizontal legs do nothing. This gives the unweighted full grid by integral point maps, so
$$
 P(Z_E(1))\ge 2\log(mn')-2\log L .
$$
[Cover.lean](Cover.lean) checks the selection, including the uniqueness of each kept preimage given a plan. Paying for the auxiliary at just three collinear sites gives the factor 2.

For a rational probability vector $\pi$ on $E$, take tensor powers of order $N$ divisible by its denominator. Retain only centre words with entry counts $N\pi_{ij}$, called the type $\pi$. All weights here are the same product. The horizontal and vertical alphabets reduce to the corresponding marginal word classes. Every horizontal word has the same positive number $d$ of vertical neighbours, by permutations of positions. The number of allowed pairs $md$ is the multinomial coefficient with counts $N\pi_{ij}$. Since $\log(mn')=O_E(N)$, the covering bound costs only $O_E(\log(N+1))$ beyond $2\log(md)$ in the lower bound. Divide by $N$ and take limits using Stirling to get
$$
 P(Z_E(c))\ge 2\mathcal H(\pi)-\sum_{ij}\pi_{ij}\nu(c_{ij}),
 \qquad\mathcal H(\pi)=-\sum_{ij}\pi_{ij}\log\pi_{ij}.
$$
Approximate the distribution proportional to $\exp(-\nu(c_{ij})/2)$ by rational ones. This proves (12). Equality is not asserted for general patterns.

## 3. A relative comparison without an error per prime

Suppose the group of row and column permutations preserving $E$ acts transitively on $E$. The permutations may be coupled. Simultaneous permutations of the two axes suffice for the off-diagonal pattern. For any weights, without separability,
$$
 P(Z_E(c))\ \ge\ P(Z_E(1))-\frac1{|E|}\sum_{ij\in E}\nu(c_{ij}). \tag{14}
$$

To prove this, first take the unweighted $N$th power and separate the central words into types as in §2. There are at most $(N+1)^{|E|}$ types. The whole power is obtained from the direct sum of the type tensors by addition maps at the five sites. The soft maximum rule of width $w$ at these sites shows that some type $\pi$ has unweighted value at least
$$
 NP(Z_E(1))-w|E|\log(N+1).
$$
Its entire orbit has this value, since tag and basis permutations are reversible integral maps. The average vector over the orbit is uniform on $E$ by transitivity. Choose a member $\pi'$ with average valuation at most the uniform average. In the **weighted** power project the centre to that type. Every surviving word has scalar of valuation $N\sum\pi'_{ij}\nu(c_{ij})$, in fact the scalar itself is constant. Apply monotonicity and divide by $N$, then let $N\to\infty$. This proves (14) at the same functional. The selected type can depend on the place.

Now take nonzero integer $c_{ij}$. Write $H$ for the geometric functional of the cited adelic comparison and $B_{\ell,\lambda}$ for its local supremum, with the same admissible class throughout. For an integral tensor $Z$ put
$$
 \mathcal A_\lambda(Z)=\frac1\lambda\sum_\ell(H(Z)-B_{\ell,\lambda}(Z)).
$$
The rational central rescaling gives $H(Z_E(c))=H(Z_E(1))$. Taking the supremum in (14), summing the valuation terms by integer factorisation, and applying the comparison to the **unweighted** tensor gives
$$
 \mathcal A_\lambda(Z_E(c))
 \le \mathcal A_\lambda(Z_E(1))+\frac1{|E|}\sum_{ij\in E}\log |c_{ij}|
 \le \tfrac12\log |E|+\frac1{|E|}\sum_{ij\in E}\log |c_{ij}|. \tag{15}
$$
This uses the same parameter $\lambda>0$ at every place. In contrast to a sum of pointwise density errors, the added valuations have finite support. The budget contains a geometric mean of the absolute weights.

## 4. Application to the monomial square without denominator bands

Select $M\ge2$ distinct labels $z_i=v_i/u_i$ on both axes of a cluster. Suppose every two distinct labels admit disjoint representatives. Retain the actual ordered disjoint witnesses on these labels, omitting equal labels. The central pattern is the full off-diagonal set $E$. We may restrict the set of witnesses further provided every such pair survives. Let $D\ge M-1$ be the monomial degree, and assume $|z_i-z_j|\le\Delta$ for all $i,j$. One may take $\Delta=1/Q$. Use the primitive vectors
$$
 V_i=(u_i^{D-k}v_i^k)_{k=0}^D,\qquad
 R_i=\prod_{k\ne i}|u_i v_k-v_i u_k|.
$$
A row $a=(p,q)$ of label $i$ has $(p+2,q+2)=g_a(u_i,v_i)$. For edge $ij$ let $d_{ij}$ be the gcd of $g_a g_{a'}$ over its retained witnesses. The original [tensor (11)](../round-08/square.md#1-definition-using-one-cluster) on these witnesses is integrally equivalent by §1 to
$$
 T_*=\sum_{ij\in E}d_{ij}^{2D}e_{ij}\otimes V_i\otimes V_i\otimes V_j\otimes V_j .
$$
The [opposite triangular maps (20)](../round-08/forbidden-pairs.md#2-triangular-polynomial-maps) give
$$
 \mathcal A_\lambda(T_*)\le\mathcal A_\lambda(Z_E(c)),
 \qquad c_{ij}=d_{ij}^{2D}R_i R_j .
$$
Indeed the same central compression applies to the coordinate tensor of (20). Its coefficient over each pair is the gcd of $(g_a g_{a'})^{2D}R_iR_j$. Equivalently apply the triangular proof directly on primitive vectors with the central scalars unchanged. Here the geometric values agree and all finite-place inequalities point in the indicated direction.

Set $X_{ij}=d_{ij}^{2D}u_i^{2D}u_j^{2D}$. These are actual coordinates of $T_*$, so by the quadratic mean bound
$$
 \log\|T_*\|_2\ge\tfrac12\log|E|+\operatorname{avg}_{ij\in E}\log X_{ij}.
$$
Both marginals of the uniform distribution on $E$ are uniform. Thus
$$
 \operatorname{avg}_{ij\in E}\log(c_{ij}/X_{ij})
 =2\operatorname{avg}_i(\log R_i-2D\log u_i)
 =4(M-1-D)\operatorname{avg}_i\log u_i
   +\frac2M\sum_i\sum_{k\ne i}\log|z_i-z_k| .
$$
The large and small denominators cancel in the average at $D=M-1$. For larger degree the first term is nonpositive. Combining with (15) yields, at every $\lambda>0$,
$$
 \boxed{\displaystyle
 \mathcal A_\lambda(T_*)\le
 \log\|T_*\|_2 - 2(M-1)\log(1/\Delta)
 -4(D-M+1)\operatorname{avg}_i\log u_i .} \tag{16}
$$
The original uncompressed tensor has the same adelic deficit and at least this norm, since the square of a gcd is bounded by the sum of the squares. In particular the slack is at least $2(M-1)\log Q$ for the repeated-label family of [§2 of the arithmetic argument](repetitions.md#2-statement-at-the-logarithmic-scale) when $r\ge5$ and $n$ is sufficiently large. No dyadic restrictions on the denominators are used. This result and [Round 08, (22)](../round-08/forbidden-pairs.md#3-the-budget-for-a-band-of-denominators) have different hypotheses on the pattern.

The conclusion concerns this particular use of the comparison. Adelic comparison was applied to the unweighted pattern to prove (15). Consequently it already leaves room in the budget of this weighted square, even with every actual witness retained. A constraint tying the two ratios to one pivot can break transitivity. The density estimate in §2 still applies there, but (14) does not follow from density.
