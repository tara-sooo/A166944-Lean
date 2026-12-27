# Common Chen cube: a rank-two signal-blindness theorem and a genuine nonintersection Newton height saving

Pure additive prime-pair distribution; paper deductions from a supplied finite arithmetic input, not a twin-prime proof. Let U and S be finite sets of distinct integers of cardinalities n,k≥2, respectively, all offsets from chosen reference values bounded by D, and suppose the actual tables

    A^(±)_(uv) = u+s_v±1 = J_± + x_u+y_v,       J_± = J_0±1 > 2D > 0,

have all A^- entries distinct primes and all A^+ entries distinct products of two distinct private primes, as hypothesized in the lead's Chen/Hilbert-cube input. A private prime is assumed bigger than the full diameter of each set and divides exactly one entry of the union of the two tables. Only when estimating large-X scales below do we use J_± asymptotic to X, D=X^δ and the size of the tables. In particular the linear algebra does not assume, or establish, that such configurations exist arbitrarily far out. Any existence result must come from the separate arithmetic argument. The entries are positive; the prime/semiprime assertions below concern only the input's identified prime distribution. All indices and placements are fixed at all places.

Use [OpenAI, December 14 simultaneous comparison, Definition A-price, Theorem A3, Lemma A-convex, Proposition A4 and Theorem A5](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/Simultaneous-adelic-comparison-and-arithmetic-tensor-geometry-December-14-2026/build/main.tex), at the cited fixed source. Theorem A5 permits a separate polynomial presentation at infinity, with ordinary integer tensor T and a finite chain of Gauss weights. For our single deformation place infinity the bound is for the sum over ALL finite places, under its single common law. No p-specific selection of the table's rows or columns enters this height argument.

## 1. Exact signal blindness of affine compression

Consider the tensor with every row symbol u occurring at only one point and the column symbol copied at an arbitrary collection of points. More generally, replace the column by its independent cube bits, each copied as desired, and let every coefficient depend affinely on all the underlying labels as above. Put f=(1,...,1) and x=(x_u)_u. Choose any two distinct row labels u0,u1 and set

    phi=(e^*_(u1)-e^*_(u0))/(x_(u1)-x_(u0)),    L=I+2 f phi.

Then phi(f)=0, phi(x)=1, so Lf=f, Lx=x+2f and L^(-1)=I−2 f phi. At a prime ℓ>D (where D bounds the diameter), L and its inverse are integral. On the one exposed row leg this maps the whole minus tensor to the whole plus tensor, leaving every other leg untouched. Consequently every permitted local functional satisfies

    P_(ℓ,λ)(T_-)=P_(ℓ,λ)(T_+)

exactly, for all λ, not merely after reduction. The analogous assertion holds whenever any independent cube digit is exposed only once: apply the same shear to its two distinct affine values. Thus an affine rank-two compression that drops even a single independent input's other copies erases the ± distinction at the very primes of interest. The statement does not assert that arbitrary nonlinear hidden contractions are blind.

For precision, a similar calculation covers **all** grouped two-point observations of the multi-copy version. The coefficients of the row and the d independent bits are additive; within each variable the actual values are distinct modulo ℓ. Partition the points into two groups. Call a variable split if it has a copy on each side. The flattening is block-diagonal over the common tuple of split labels (discard unused coordinates from repeated copies). In each block:

* if both sides have at least one unsplit varying variable, the block is rank two, with a unit 2×2 minor obtained by varying one label on either side; hence its two nonzero Smith factors are units;
* if only one side has at least one unsplit varying variable, the block is a vector with a unit entry, since two entries differ by a unit; its unique nonzero Smith factor is a unit;
* if neither side has an unsplit variable, the block is the scalar given by the actual full assignment, with its actual valuation.

These alternatives are exact because every affine matrix has rank ≤2. They apply at the same private ℓ to both A±. In the first two cases each block's two-leg price is independent of the private mark (regardless of its multiplicity across rows of an intermediate product). A nontrivial private marked scalar is visible only in a cut separating copies of **every** independent input. For a cut splitting all variables, the grouped matrix is an actual diagonal across the full table. This proves the footprint required from a future genuinely multi-point comparison; it does not combine prices at distinct cuts by treating them as independent places.

## 2. New exact A5 archimedean saving in a shared nonintersection geometry

Fix either table A=A± and put J=J_±. Here we keep the whole column index (the cube vertex) on each of its two copies, without collapsing the row labels or reselecting a cube per prime. At four fixed sites use the single tensor

    T_A = sum_(u,v) A_(uv) e_u(0,0)⊗e_u(1,0)⊗e_v(0,h)⊗e_v(1,h),       h>0.

Put B=log(nk), w_S=h+1. The width is indeed w_S, half the perimeter of the rectangle. At the two horizontal segments the product of the independent row and column diagonals has price B. Their positive-distance separation is essential: the common-intersection copying inequality is intentionally inapplicable.

Write C=H(T_A). Perform the simultaneous permutation exchanging the two identical row-copy legs and the two identical column-copy legs. The array is unchanged. Convexity in the positions of the legs puts the row at (1/2,0) and the column at (1/2,h) with no larger price. There its rank is exactly two: every actual 2×2 minor equals (x_u−x_u')(y_v'−y_v), a nonzero integer for distinct indices. Therefore C≥h log2. The same argument for a local P gives P_(ℓ,λ)(T_A)≥h log2 whenever ℓ>D: all entries are integral and that minor is a unit, so the two Smith factors of the merged rank-two matrix are units. Conversely prepare the tensor with an n-wire and a k-wire on the two horizontal segments, and a rank-two wire vertically at x=0, read out the affine coefficient at those endpoints. Consequently

    h log2 ≤ C ≤ B+h log2.

There is a substantial **archimedean improvement for this very tensor**. Let T0 have all C_(uv)=1 in this same support and let T1 have coefficients x_u+y_v. The integer deformation S(Z)=J T0+Z T1 has S(1)=T_A. Give Z positive additive Gauss valuation w, so H_w(Z)=−w. Over the Gauss field with trivial valuation on the nonzero rational coefficients, the exact affine matrix identity is

    J+Z(x_u+y_v) = J(1+Z x_u/J)(1+Z y_v/J) − (Z²/J)x_u y_v.

Construct S(Z) from the two horizontal wires and a vertical diagonal wire of dimension two with entries J and −Z²/J. The endpoint readout vectors (1+Z x_u/J, x_u) and (1+Z y_v/J, y_v) are integral for the Gauss valuation; thus this construction applies to the extension of H under Proposition A4. Its price is bounded by

    C_i=H_w(S(Z)) ≤ B+h log(1+exp(−2w/h)).

In particular

    (C−C_i)/w ≥ [h log2−B−h log(1+exp(−2w/h))]/w
               = 1−B/w−(h/w)log cosh(w/h)
               ≥ 1−B/w−w/(2h),

where log cosh t ≤t²/2 for t≥0 (differentiate twice). This exact factorization of the Gauss rank-two matrix is stronger than treating its summands by the four-site soft sum bound. It measures its true shared vertical degree-two determinant: the second Smith factor has Gauss valuation 2w, although the individual affine terms look height J.

Apply Theorem A5 with the only deformation place infinity, one formal variable Z, specialization d=1, one state of mass m=λρ/w, and radius logρ_exp=ρ=log(J/(2D))>0, so the required inequality for the log radius is equality. On the prescribed complex circle the Frobenius norm is at most 2J√(nk), because |x_u+y_v|≤2D. Its hypotheses hold with M=log(2J)+B/2. Thus the ALL-finite-place inequality is

    Σ_ℓ E[C−P_(ℓ,λ)(T_A)]
        ≤ λ [ log(2J)+B/2 − ρ (C−C_i)/w ]
        ≤ λ [ log(4D)+B/2 + ρ (B/w + w/(2h)) ].              (∗)

This is a genuine A5 saving of the large constant part of the real affine entries. There are no omitted denominator places: the tensor being compared is integral, and the rational J inverses used to factor the **auxiliary Gauss** matrix have trivial coefficient valuation there; these are not denominators of T_A at finite places. No loss is subtracted by comparing two unrelated A3 upper bounds.

For fixed finite arithmetic data, take h arbitrarily large and choose w=√(2Bh), obtaining error √(2B/h). In a family with J asymptotic to X, D=X^δ, h/B→∞, λ=t/logX, this gives

    Σ_ℓ E[C−P_(ℓ,λ)(T_A)]
        ≤ t[ δ + log(nk)/(2 logX) + o(1) ].

The ordinary Frobenius A3 bound would have t[1+log(nk)/(2logX)+o(1)]. The saving uses the nonintersection geometry and the hidden **unit-minor rank-two communication**; after merging row and column at a common point it is not a consequence of a two-leg determinant bound. At the vertical merged two-leg matrix by itself all private primes give precisely zero loss. Both plus and minus qualify for the SAME geometry and the SAME A5 method, not a different choice of row or column at each place. Neither bound on its own measures the difference between one prime and two prime factors.

## 3. What is still needed; the local physical footprint is not optional

At the separated geometry of §2 the proved upper arch budget can be much smaller than t. To infer twins via the supplied many-base Chen input, a new local estimate on THIS four-leg tensor could suffice. For example, if one could prove a per-private-factor lower loss comparable to the horizontal diagonal reading

    log(nk) − log(nk−1+exp(−λ logℓ)),

uniformly with a sufficiently good coefficient in the same h/B regime, its sum over private factors could exceed (∗) for the plus table. The stated single-factor expression is exact in a different placement: put both left legs at one point and both right legs a unit away. At that horizontal grouping the table becomes diagonal, and at one private factor the value is the exact scalar soft sum. But it is NOT a local upper bound for T_A in the rectangle; carrying it to h≫B would use an unproved comparison of distinct placements. Nor can one infer this by taking the difference of separate inequalities for A±. The private-factor contribution to the diagonal soft price is concave as a function of λ logℓ; this gives the observed factor-splitting difference in the collapsed layout. The central vertical wire, which makes (∗) cheap, has two unit Smith factors at every private ℓ>D and detects none of this difference. Section 1 proves the same blindness for every cut not splitting all independent inputs.

Thus we have genuinely removed nearly the entire large affine constant from the allowed archimedean cost, within a tensor whose physical row and column are both present at distinct sites. The missing theorem is an actual nonflattening local loss estimate that simultaneously retains the private scalar exposure in that separated geometry, or a new arrangement that yields it. In particular no conclusion about absence of true twins is drawn solely from the raw affine table's rank, Frobenius norm, grouped diagonal price, or unit-minor transport.

### Why merely adjoining the horizontal observation by a direct sum does not repair this gap

If T_R is the rectangle and T_D the horizontal diagonal observation, take their direct sum on the common union of sites (arbitrary multiplicities may be included in the summands). With π_j=exp(H(T_j)/W)/Σ_j exp(H(T_j)/W), the exact common-width soft law and Jensen imply, at every prime,

    H(T_R⊕T_D)−P(T_R⊕T_D) ≤ Σ_j π_j[H(T_j)−P(T_j)].

For a common Gauss weight state the same computation bounds the Newton credit C−C_i above by the weighted average of the separate credits. It cannot transfer the rectangle's entire negative Newton credit to the horizontal diagonal's deficit. For these affine presentations one may choose the reference minima of the two input sets, so J,x_u,y_v are nonnegative; then all branch norms attain their complex-circle maxima simultaneously at positive radius, and the direct-sum Frobenius log norm is at least the weighted average of those separate log norms (indeed the extra entropy term is nonnegative). The straightforward direct-sum construction with that common deformation therefore cannot obtain more height saving and more local deficit than their corresponding weighted averages. This argument is only for adjoining observations by direct sums and the stated common deformation, not a hidden contraction or a new joint tensor.
