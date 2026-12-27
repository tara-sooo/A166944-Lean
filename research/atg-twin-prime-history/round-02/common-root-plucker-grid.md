# Shared four-leg Plücker line: exact crossing prices, genuine local gains, and their full costs

Paper proof and finite matrix computations, not Lean formalization. Uses [Simultaneous adelic comparison and arithmetic tensor geometry, 14 Dec., fixed source, A3/A5](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/Simultaneous-adelic-comparison-and-arithmetic-tensor-geometry-December-14-2026/build/main.tex) and the crossing-grid method of [Eto, arXiv:2612.39031v1, Appendix D](https://arxiv.org/html/2612.39031v1). The comparison is always for a common tensor and place system, not independently optimized arithmetic labels. The results below do not prove twin infinitude.

## 1. The common arithmetic input

Use every prime polynomial V_p from common-prime-both-local-lines.md, with the following minor adjustment to its single affine line. All terminal coordinates have X_k=A_k Z+B_k, where 7A_k+B_k=6k, A_k positive odd and **7-unit**, B_k odd, and |B_k|+3<=4A_k. Keep (A,B)=(1,-1),(3,-9) for k=1,2. For k>=3 take the nearest positive odd A to 6k/7, except replace it by A+2 if divisible by 7. In this exceptional case A+2>=9, |B|<=21, hence the desired inequality. This preserves the root radius <4, primitive irreducibility, nonterminal 2-Eisenstein property, and the bound m_p<=17 ceil(log_3(d_p+1)) for the exact high-private-p cluster at Z=7.

For every root alpha of every retained nonterminal V_p of degree d>=2, set x=alpha/7, y=1-x. Retain all these roots in one finite splitting field. Then

* |x|<4/7, |y|<11/7 at every complex embedding;
* v_2(x)=1/d, v_2(y)=0 at every 2-place;
* at the fixed prime 7 and every place above it, alpha is a unit (the leading and constant coefficients of V_p are units, the latter since V_p(0)=V_p(7) mod 7, and p!=7), so v_7(x)=v_7(y)=-1;
* at the private high prime p, exactly m_p roots in its own block have v_p(y)=1/m_p, other roots in every block have v_p(y)=0. Exclude the fixed leading-support set S, and p=7. All private marks then have x unit. No field extension or root choice depends on which other mark is read.

Use the alternating two-dimensional form epsilon with epsilon(0,1)=1 and epsilon(1,0)=-1, and define the four-leg tensors

    A_ijkl=epsilon_ij epsilon_kl, B_ijkl=epsilon_ik epsilon_jl,
    C_ijkl=epsilon_il epsilon_jk, A-B+C=0, T(x)=A+x C.

The three specializations 0,1,infinity are A,B,C, respectively, all products of two 2-dimensional copies (up to integral local basis changes and signs). The generic support consists of exactly six binary tuples of weight 2. Put the four legs on the vertices of a square of circumradius 1, oriented so C uses its two diagonals. Write u=log2. The star bound for any coefficient tensor is H<=4u; the prices of A,B are 2 sqrt(2) u and of C are 4u. The latter equality, and the generic equality below, do not follow from a separation cut or from two independently chosen diagonal extractions.

## 2. Exact maximal crossing price by a local leading term

The original Appendix D crossing-grid argument extends from 2 to any one finite place of positive mass (error valuation enters its bound linearly, while A3 compares O(g^2) local loss to O(g) boundary log norm). The independent auditor gave the following sharper **grid-free** proof using the A3 local laws directly. It proves the exact local price as well as H, without a claim about two independent extraction rates.

Let X be the tensor of the two crossing copies of dimension 2 on the square. The two-copy formula gives P_(v,lambda)(X)=H(X)=4u. Suppose S is locally integral at a fixed finite place v and, after fixed integral unit basis changes at its four sites, X=S+a Z, where Z is locally integral, -log|a|_v=c>0. Fix lambda>0 and a single coherent local comparison functional obeying local domination, scalar and product laws, and the soft sum laws. Suppose P_v(S)<=4u-delta for delta>0. In the expansion of X^(tensor n) let Sym_m(S,Z) denote the sum of all binomial(n,m) ordered tensor words of type m. It is locally integral and lies in the **same** four-endpoint format, dimension 2^n at every endpoint. Hence

    P_v(Sym_m)<=H(Sym_m)<=4nu.

This is the universal star bound, independent of its coefficients or its word count. It is important to use it on this common format before any grid contraction. Local domination remains valid on a v-integral algebraic tensor, even if denominators at other places must be cleared by a v-unit scalar.

For m>=epsilon n, scalar homogeneity then gives P_v(a^m Sym_m)<=4nu-lambda c epsilon n. For m<epsilon n, use instead the soft sum over the binomial number of words, with W the fixed single-square sum weight:

    P_v(a^m Sym_m)<=4nu-delta(n-m)+ W log binom(n,m)-lambda c m.

Taking fixed epsilon>0 sufficiently small leaves a loss >=delta n/2. The outer soft sum of n+1 types costs only O(log n). Division by n and the product law therefore contradict P_v(X)=4u. This proves P_v(S)=4u under these laws (including almost surely for the A3 probability space); local domination and the same star bound then force H(S)=4u. Only ONE place with positive error valuation is needed; no assumption of integrality at any other place. This proof uses the exact copy-tensor price, not just a two-leg cut.

For the actual T(x), x is small at 2, y small at at least one place above p for each retained root (true norm identity and private cluster); x^-1 T(x) is locally congruent to C at each 7-place and at all other poles. Apply the proven equality after orienting the appropriate crossing, using H's trivial scalar invariance. Hence **H(T(x))=4u in all three square orientations**. At the place of a long-crossing leading specialization, the corresponding unit-normalized P also equals 4u for every fixed lambda in the comparison system. There is no use of a two-diagonal SLOCC extraction rate of one, or a Crofton equality. A separate elementary lower bound by unequal binary adder unique-sum restrictions, found by the lead, also gives a strict generic gain on a suitable rhombus without using this arithmetic argument.

## 3. Local upper constructions with genuine gains at both positive marks

In the A,B,C two-pair flattenings, the determinants of T are, exactly,

    det M_A=-x^3(x-2),  det M_B=-(x-1)^3(x+1),  det M_C=1-2x.

For example M_A (row ij, column kl, lexicographic) is

    [0 0 0 x; 0 1-x -1 0; 0 -1 1-x 0; x 0 0 0].

M_B is the same form with x replaced by y. M_C is [0 0 0 -1; 0 x y 0; 0 y x 0; -1 0 0 0], up to the irrelevant determinant sign convention. Their Smith scaled valuations at the actual positive marks are (0,s,s,s) in the corresponding A or B grouping at odd places, where s=-lambda log|x| or -lambda log|y|>0. At the 2-mark the A grouping has (0,s,s,2s), since v_2(x-2)=v_2(x)=1/d. The unit entries and two isolated corner entries give these directly.

Orient C crossing so A and B are short pairings. For either small coordinate, split the central node along the adjacent-pair bisector into two group nodes at opposite distance t from the center. Each of four endpoint wires has length d(t)=sqrt(1-sqrt(2)t+t^2); the connecting grouped Smith wire has length 2t. Apply its integral Smith basis changes at the corresponding group nodes. This is an exact four-endpoint preparation, not an identification of P with the price of just one collapsed cut. At odd places it gives

    P(T)<=4d(t)u+2t log(1+3 exp(-s/(2t))).

At 2 the last logarithm is 2 log(1+exp(-s/(2t))). In either case compare against the established H(T)=4u. With t=s/(2k), at s→0 the lower loss coefficient at odd places tends to

    [sqrt(2)u-log(1+3 exp(-k))]/k.

For example k=7/4 gives >0.3203. At the actual 2-place k=3/2 gives [sqrt(2)u-2log(1+exp(-k))]/k>0.3849. Thus for fixed finite family and lambda→0 there are simultaneous strict local losses on both actual marks on a single four-leg geometry, with coefficients c=.32 and c2=.384 as certified lower bounds (not purported optimal values). The trigonometric/star-splitting bound also shows directly that a strictly positive loss exists at any s>0 by taking t sufficiently small. Nothing here transfers this arithmetic gain to twin infinitude.

## 4. Fixed-support poles and archimedean comparison

At a pole of x, y has the same pole. Write a=lambda log|x|>0. The star with normalized scalar coefficient max gives P(T)<=H+a, and this statement extends to the corresponding Gauss family S(V)=A+VC with V of negative weight. The leading tensor is the crossing C. Section 2 applies to x^-1 T(x)=C+x^-1 A at every actual pole, so in fact **P(T)=H+a** exactly (under the coherent comparison laws), by scalar homogeneity. Thus placing C long fixes the full pole cost; it cannot be saved by optimizing this local preparation. A5 charges all poles, not only the high private marks. To be explicit let D clear algebraic denominators in the one common input. Apply A5 to D T(x) at V=x. At a finite pole use weight -w, mass a/w and log radius zero. The Gauss norm bound is log|D| and the star price upper is H+w, giving charge <=lambda log|D|+a. At an infinite embedding use positive weight w and mass -lambda log|x|/w, radius one, valid since |x|<4/7. The same Smith preparation applies to this weighted Gauss field (residue characteristic zero); its derivative lower credit tends to at least c w. The sup on the unit circle of the Frobenius norm of S(V) is <=sqrt(12), since norm^2=2(1+|V|^2+|1-V|^2). The infinite budget is thus at most lambda(log|D|+.5log12+c log|x|). All scalar D charges cancel by the global product formula with actual local weights.

For one whole degree-d root block let D_p denote the common-conjugate mean finite pole mass measured in -log norms, and P_x,P_y the corresponding mean finite positive valuation masses, without lambda. The leading coefficients are integers, and V_p is primitive. The local polynomial Gauss formula gives exactly

    D_p=log7+(log|lc V_p|)/d,
    P_x=(log|V_p(0)|)/d,      P_y=(log p)/d.

Indeed at q!=7, the sum of negative root valuations is v_q(lc), and at 7 all roots are units while x and y each have a simple pole. The product formula gives mean arch log|x|=P_x-D_p and mean arch log|y|=P_y-D_p. Hence the above A5 comparison bounds normalized mean defect at nonpole finite places by

    limsup_(lambda→0) (mean finite nonpole E[H-P])/lambda
       <= .5log12+(1-c) D_p+c P_x.

The explicit local constructions only certify lower charge c(P_x+P_y)+(c2-c)log2/d. They do not beat the upper; P_y<=D_p+log(11/7), and 1-2c=.36>0, with the remaining bounded arch constant positive even after the 2 correction. This compares complete charges for the actual input, not simply omitting the fixed-S poles. It is not a theorem that the optimal local loss is no larger than the given constructive lower loss. Higher shared comparisons or another geometry could differ; the single square construction gives no global strict excess.

A large-alphabet replacement is not immediate: the lead's two-short-pair star bound 2 sqrt(2)(log Q+log2) already prevents generic maximum 4 log Q for Q>=6, and the simple-fold >1/2 coefficient condition log2 + .5log(Q^2-1)<sqrt(2)log Q fails for all Q=2,...,5. This concerns that explicit preparation, not arbitrary higher-dimensional comparisons.

## 5. Why the published P^1 comparison is a different budget

[Absolute spectral height inequalities on the projective line, same fixed source](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/Absolute-spectral-height-inequalities-on-the-projective-line-December-14-2026/build/main.tex) has an additional derivative/different layer. It cannot be identified with this geometrically placed Plücker functional. In the notation of its multiplicative lift and first-order thickening, for a local uniformizer t with monic Eisenstein minimal polynomial f of degree e, write f(<t>)=xi C for xi=p-<p>. Reduction in the tilt shows C is a unit: only the leading term <t>^e survives mod p on the left, and its rational p-normalized valuation is exactly one, as is that of <p>. The correction t-tilde=<t>+xi Z then satisfies theta(Z)=-theta(C)/f'(t), so the logarithmic derivative valuation is exactly minus the local different exponent (normalized in log p units). In particular the extra layer d_v=min(c_v,nu_v(partial t)) is nonpositive at these two actual marks, rather than giving another positive credit. For a private high p>m_p the actual root displacement has degree exactly e=m_p locally: its valuation is 1/m_p and only m_p conjugate roots have that valuation, so the field is totally ramified, tame. Its normalized different cost is (m_p-1)log p/m_p, or (m_p-1)log p/d averaged over the whole conjugate block. At 2 the displacement has e=d and the mean cost is at least (d-1)log2/d (possibly wild). Other places need not have zero different. This is a concrete impediment to substituting the P^1 derivative layer for the original geometric price; it is not a general no-go theorem.

## 6. One finite rational R-matrix test

Let R(u)=u I+swap on two 2-dimensional factors and L=R_13(u)R_23(u+1) on three factors. With P^-=(I-P_12)/2, exact matrix multiplication gives P^- L P^-=u(u+2)P^-, P^- L P^+=0, while P^+ L P^- has rank 2 independent of u. The symmetric auxiliary block splits into the spin-3/2 four-dimensional subspace with eigenvalue (u+1)(u+2) and the spin-1/2 two-dimensional subspace with eigenvalue (u-1)(u+1). Thus

    det L=u^2 (u-1)^2 (u+1)^6 (u+2)^6.

At p>3, the individual shifts have Smith exponent multiplicity 2,2,6,6 respectively (one at a time), by unit equivalence to the one nonunit R factor. The scalar quantum determinant is genuinely the gap-2 product, but the retained symmetric channel includes both other shifts and compensating determinant charges. The grouped comparison is still a common Smith/Jensen budget; dispersed auxiliary legs instead need an additional geometric connection estimate. No such independent strict gain follows merely from the fusion identity or the Yang-Baxter relation. This was an exact symbolic calculation, not a proof of a new local/global R-matrix comparison.

## 7. The complete-prime genealogy on the very same gate

The lead's gate is G(z)=Pi_- -(z/2)Pi_+ for Pi_±=(I±swap)/2. Here G(0)=Pi_- is the within-side singlet pairing, G(2)=-swap, G(-2)=I. It simultaneously obeys

    G(z)+G(2-z)=2G(1),
    G(st)=G(s)G(1)^(-1)G(t).

Thus the actual relations for all signed prime inputs z=e(p)p and their signed neighbors 2-z, including 2-z=st at a genuine semiprime branch, are represented without changing the gate or its parameter field. The same identities hold for the entire common polynomials U_p, not just true integer evaluation. This is a real shared algebraic genealogy. It does not itself give a comparison inequality for each new contraction geometry.

Normalize once by K(z)=G(1)^(-1)G(z)=Pi_-+zPi_+. Then K(s)K(t)=K(st) and K(z)+K(2-z)=2I. The same fixed basis (e00,e11,e01+e10,e01-e10) diagonalizes every K to diag(z,z,z,1). At every odd finite place the basis change is unimodular. Therefore on one grouped common two-wire channel the exact local Smith data of the product are (0,v(s)+v(t),v(s)+v(t),v(s)+v(t)), up to ordering and units. For genuine odd rational z, K(z) has integral entries and is unimodular at 2. In the original gate, G(z)=((2-z)I-(2+z)swap)/4, for each odd z the 2-adic Smith exponents are (-2,-1,-1,1), exactly independent of primality; the 2-by-2 mixed block has min valuation -2 and determinant valuation -1, the other two diagonal entries each valuation -1. Thus the fixed normalization/pole cannot be charged only on semiprime branches. The product's odd-place determinant is exactly multiplicative, and its grouped normalized Smith soft-loss first-order coefficient is 3/4 times sum of the factor valuations. For z odd the real Frobenius norm of G(z) is sqrt(1+3z^2/4). Grouped determinant/Jensen comparisons include the identical factor log-size whether the size comes from one prime or two. These facts concern the grouped connection and do not identify a four-site price with that grouped price.

For actual signed z≡1 mod6 the specialization G(-2)=I is common mod3. Orient I along the two square diagonals, giving H(G(z))=4u by section 2. The local marks z=0 and z=2 are then short pairings. The arch leading tensor at |z|→infinity is instead -Pi_+/2, not a crossing copy, and the normalized pencil has rank-three specialization in the within-side grouping. In the same star-splitting geometry of section 3 its possible first-order credit using that grouping is [sqrt(2)u-log(3+exp(-k))]/k, which is negative for every k>0 since log3>sqrt(2)u. Thus that particular fold does not save the full leading scalar charge as part of a proof. It does not compute the exact nonflattening price of the rank-three leading tensor. The other two groupings are full rank at this leading parameter, not independently useful marked projections. For a rectangular orientation this preparation substitutes 2u a/r and 2u b/r for sqrt(2)u (r=sqrt(a^2+b^2)); no better-than-unit combined coefficient was found in the one-variable numerical check. No analytic claim over all rectangle geometries is needed or made here.

The physical connection K(s)K(t) is meaningful if the internal two sites coincide gate-to-gate. If they remain two distinct physical sites, their simultaneous eigenbasis change is a two-wire transformation, **not** a free point map. For two consecutive rectangles of common seam separation h>0, longitudinal lengths L1,L2>0, and crossed-copy long orientation, the sum of their universal long prices exceeds the direct outer crossing by exactly

    2u [sqrt(L1^2+h^2)+sqrt(L2^2+h^2)-sqrt((L1+L2)^2+h^2)] > 0.

This is the real geometric thickness cost of the naive additive preparation; it does not assert the optimal contraction price has such an overhead. More general deformed seams can make path lengths add without this cost, or all seam wires can be collapsed into a single grouped site, but that does not establish a new strict arithmetic defect. At a high prime of one genuine factor of a squarefree semiprime neighbor, only one of the two constituent factors has the known zero-mark, the other is a unit. At that same place the composite gate already has precisely the zero-mark. Additional cheaply oriented specializations of the other constituent require extra cross relations (e.g. r=±1 mod q for the K gates), not consequences of the exact product identity or of primality of the signed companion. The shared four-leg genealogy is therefore genuine; an independent arithmetic lower bound for a simultaneous nonflattening gain upon gluing, with these actual costs, remains unproved. No universal impossibility of a different genealogy tensor is claimed.
