# A square that retains the four prime roots

Paper argument using [Eto, *The Integers We Thought We Knew*, §§7.2–7.3, in particular (T4) and Theorem 7.6](https://arxiv.org/pdf/2612.39031#page=43) for rational preflats, and [§5, Definition 5.12 and Lemma 5.14](https://arxiv.org/pdf/2612.39031#page=31) for local values. Sections 1–4 keep the **same placement** for the geometric and the finite-place calculations. The geometric functional uses the trivial valuation. The Euclidean size at infinity is a separate quantity. Section 5 checks a different placement. See also [the exact calculation for complete grids](grid-price.md).

## 1. Definition using one cluster

Take a [cluster](label-growth.md#1-three-counts-two-limits) $C$ at index $n$ with height cap $B^\tau$, $0<\tau<5/12$. Each increasing pair $a=(b,c)$ has label $z_a=(c+2)/(b+2)$. Fix a closed interval $I$ of length $\Delta>0$ and take the rows $a$ with $\log z_a\in I$. Write $M_n(\Delta)$ for the maximum number of distinct labels over $C,I$. There is no frequency condition here.

For a cluster with at least four vertices take $D=\binom{|C|}2-1$ and put
$$
 V_a=((b+2)^{D-j}(c+2)^j)_{0\le j\le D}.
$$
Use ordered pairs of rows $a=(b,c)$ and $a'=(p,q)$ from the interval with **four distinct primes** and $z_a\ne z_{a'}$. Form the integer tensor
$$
 T_{C,I}=\sum_{a,a'} e_{b,c,p,q}\otimes
 V_a\otimes V_a\otimes V_{a'}\otimes V_{a'} .
 \tag{11}
$$
The central leg is placed at the origin and the other legs at $(1,0),(-1,0),(0,1),(0,-1)$ in that order. The first leg distinguishes the actual witnesses even when their labels coincide with those of other witnesses. In every summand,
$$
 0<|bq-cp|\le 2B^2\Delta+8B/Q \tag{12}
$$
by the mean value theorem for the exponential on $[0,\log(1+1/Q)]$, [the slope error](cross-gap.md#2-conclusions) and coprimality of the primes. Close shifted labels are imposed before any rational change of basis.

Let $\mathcal S_n(\Delta)$ be the maximum of a given preflat value on the nonzero tensors (11), with zero also allowed as a diagnostic in the maximum. Empty families have diagnostic zero. We do not evaluate a functional on a zero tensor.

## 2. Two independent sets of labels with disjoint witnesses

Write $M=M_n(\Delta)$ and start with a maximising cluster and interval. If $M\ge128$, we can find in that cluster, possibly changing the interval to $[0,\Delta]$, two lists of $m=\lfloor M/64\rfloor$ rows each, such that all $2m$ labels are different and every row in the first list has both endpoints disjoint from every row in the second. There is no disjointness requirement within one list.

Choose one edge per distinct label and consider the resulting graph of $M$ edges.

* If the maximum vertex degree is at most $M/4$, each edge meets at most $M/2$ edges including itself. Colour vertices independently red or blue with equal probabilities. The expected product of the numbers of red-red and blue-blue edges is at least $M^2/32$. Indeed at least $M^2/2$ ordered edge pairs are disjoint and each such pair has probability $1/16$ of the prescribed colours. Some colouring gives at least $M/32$ edges of each kind. Keep $m$ on each side.
* Otherwise some vertex has more than $M/8$ neighbours on the same side in the increasing order of primes. Their coordinates $\log(b+2)$ lie in an interval of length $\Delta$, since the differences from the common vertex lie in $I$ up to a common sign. Every increasing pair of these neighbours is a row by the cluster condition. Its log label belongs to $[0,\Delta]$. Split the neighbours into two groups as evenly as possible. In each group the edges from the least vertex have distinct labels and number at least $2m$. Pick $m$ in the first group and avoid those labels when selecting $m$ in the second.

Completeness matters here. An arbitrary graph of rows could be a star, giving a zero tensor despite many labels.

## 3. Rational value and local bound at the same five sites

For every preflat, uniformly in $\Delta$,
$$
 \mathcal S_n(\Delta)=4\log(1+M_n(\Delta))+O(1). \tag{13}
$$
Indeed $V_a=(b+2)^D(1,z_a,\ldots,z_a^D)$. The span has dimension the number of labels by Vandermonde, since there are at most $D+1$ rows. Compress each outside leg to this span, using rational maps with inverse inclusions on the support. Moving the four legs from the origin gives an upper bound of $4\log M$ on every nonzero tensor by (T4).

For the lower bound use §2. Contract the central leg to 1 on exactly the chosen $m^2$ ordered pairs, zero elsewhere. On each horizontal leg send the first list of vectors to a basis, and on each vertical leg send the second list to a basis. The maps exist by independence. After removing the trivial central leg the restriction is
$$
 \sum_{i,j=1}^m e_i\otimes e_i\otimes e_j\otimes e_j .
$$
It has value $4\log m$ by Eto's Theorem 7.6. Monotonicity proves (13), with bounded $M$ handled by the upper bound. The maps here can have denominators.

At $\ell=2,3$, for every finite-place functional of parameter $\lambda>0$ and every nonzero tensor (11),
$$
 0\le P_{\ell,\lambda}(T_{C,I})\le
 4\log\sum_{i=0}^D\ell^{-\lambda ni}
 \le -4\log(1-\ell^{-\lambda n}). \tag{14}
$$
For the lower bound select one central tag and coordinate zero on all four legs. The resulting scalar is a unit. For the upper bound apply the integral unimodular binomial transform on each outside leg, taking the new coordinate $i$ of $V_a$ to $(b+2)^{D-i}(c-b)^i$. It is divisible by $\ell^{ni}$. Take four copies of the diagonal matrix with entries $\ell^{ni}$, one from the centre to each of the four outside sites. Its value for one copy is $\log\sum_i\ell^{-\lambda ni}$ by the direct-sum rule on two sites at distance 1. On their product use **one** point map at the centre. Its entry from $(i_1,i_2,i_3,i_4)$ to tag $(b,c,p,q)$ is the corresponding transformed coefficient of (11) divided by $\ell^{n(i_1+i_2+i_3+i_4)}$. These entries are integral. This proves (14) by monotonicity and additivity. All coefficients for forbidden pairs have simply been omitted.

Consequently, at one fixed place and parameter, maximising $H-P_{\ell,\lambda}$ instead of $H$ in (13) changes the maximum by $o(1)$ uniformly in the number of rows. Here $H$ can be any geometric tensor functional over the rationals. The bound holds also for the supremal local functional value of Eto's adelic comparison. The calculation uses no change of geometry.

## 4. Consequences for the conjecture

Let $L_0=\log(1+1/Q)$. At $\Delta=L_0$ we have $F_n\le M_n(\Delta)\le R_n$ in the notation of [the growth theorem](label-growth.md). Write $Y_n(\Delta)=\mathcal S_n(\Delta)/4$. Equations (7) and (13) give
$$
 \liminf_n\frac{Y_n(L_0)}{\log h}
 =\begin{cases} R-3 & R<\infty,\\ +\infty & R=\infty,\end{cases}
 \qquad \limsup_n\frac{Y_n(L_0)}{\log B}=2\tau\kappa .
$$
For a narrower interval, $M_n(\Delta)\ge F_n/\lceil L_0/\Delta\rceil$ by covering the log range. At $\Delta=h^{-a}$ for **any fixed** $a>0$ the second limit is unchanged. In the first limit the lower bound loses at most $\max(0,a-1/2)$. In particular 102 known colours already force divergence of $Y_n(h^{-a})$ for $0<a<199/2$.

If upper primes are finite the fixed-logarithm bound of [the four-prime argument](cross-gap.md#2-conclusions) gives $M_n(h^{-a})\le1$ for all sufficiently large $n$ once $a$ exceeds a constant depending on the entire terminal set. Hence infinitude is equivalent to the existence of a nonzero tensor (11) at arbitrarily large indices for every fixed $a>0$ with $\Delta=h^{-a}$. Under infinitude even $Y_n(h^{-a})/\log h\to\infty$ for each such $a$. We cannot yet obtain these lower bounds without the growing supply.

## 5. Independent calculation after grouping

Keep the central leg as one site and group all four outside legs at a second site at distance 1. Write $Z$ for this matrix. If $J$ different ordered pairs of labels occur, then
$$
 H(Z)=\log J,\qquad 0\le P_{\ell,\lambda}(Z)
 \le-2\log(1-\ell^{-\lambda n}),\qquad \ell=2,3. \tag{15}
$$
Indeed after dividing by $(b+2)^{2D}(p+2)^{2D}$ in each row, the columns up to repeated exponents are evaluations of $z^i w^j$ for $0\le i,j\le2D$ at the occurring pairs $(z,w)$. The full grid of distinct labels has independent rows by two ordinary Vandermonde matrices. Selecting a subset of rows preserves independence. Equal pairs give identical normalised rows.

For the local calculation the dividing scalars are units. Alternatively keep the scalars. Drop duplicate columns by integral operations and change the monomials to $(z-1)^i(w-1)^j$ by a triangular integral basis change. The actual entries before unit division are
$$
 (b+2)^{2D-i}(c-b)^i (p+2)^{2D-j}(q-p)^j .
$$
They are divisible by $6^{n(i+j)}$, the [TwoColumns.lean](TwoColumns.lean) calculation. The $(0,0)$ column consists of units locally.

The $J$ valuations of nonzero Smith factors, in increasing order, dominate term by term the first $J$ terms of the sorted multiset $\{n(i+j):0\le i,j\le2D\}$. Indeed modulo $\ell^k$ the image is generated by columns with $n(i+j)<k$. Its minimum number of generators is exactly the number of valuations below $k$, as seen by quotienting the image by $\ell$ times itself in Smith coordinates. Vary $k$. Thus the [two-site Smith calculation](../round-06/comparison.md#1-what-a-matrix-measures), with zero blocks removed by projection and restored by inclusion, bounds $\exp P$ by $\sum_{i,j\ge0}\ell^{-\lambda n(i+j)}$, as required.

By §2 some $J\ge m^2$ for large $M$ and always $J\le M^2$. Thus the maximum grouped defect equals $2\log(1+M_n(\Delta))+O_\lambda(1)$. The [finite tests](finite.md) include both a full cluster and a restricted edge set. Grouping changes the placement. Its price is never added to the original price.
