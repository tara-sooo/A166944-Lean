# Three-leg direct comparisons: a real local gap, an orbit-wide cancellation theorem, and an open non-orbit case

Pure finite additive prime-pair arithmetic. Fix an actual finite set P of m distinct primes >3 in an interval of length H, and suppose it contains no pair at distance two for the Cauchy constructions. All indices, coefficients, and placements below are shared across places. The absence of twins supplies nonzero denominators, not a claim about their unknown prime factors. No infinitude theorem is proved.

Use the common local laws of the [December 14 simultaneous comparison](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/Simultaneous-adelic-comparison-and-arithmetic-tensor-geometry-December-14-2026/build/main.tex) (thm:A3, def:A-price, thm:A5) and the rational-tensor version [December 19, B:gp](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-Riemann-hypothesis-for-elliptic-curves-over-Q-and-their-symmetric-powers-December-19-2026/build/main.tex). For a scalar the local price is −λ log p·v_p; local maps integral over the valuation ring cannot increase price. A rational tensor comparison must include all its nonintegral places. We use natural logarithms; W is the half-perimeter width.

## 1. General integral extraction and a determinant obstruction beyond two legs

Let O be a discrete valuation ring, and let E_i (i=1,…,k, k≥2) be integral idempotent matrices on a shared M-element alphabet, of ranks M−b_i. There is an **integral** restriction
  (⊗_i E_i) D_M  →  D_R,      R ≥ M−Σ_i b_i−min_i b_i,
when the right-hand side is positive. Here D_M is the shared diagonal label, with one copy at every leg.

Proof: the images of E_i are direct summands. Choose subsets B_i of M−b_i original columns forming an integral basis of each image (a basis modulo the uniformizer lifts, since E_i is idempotent). Put J=∩B_i. Integral maps at each leg send the J-columns to their common coordinate basis, and all B_i\J columns to zero. Extend using the projection onto the image. Every summand indexed by J is now diagonal; every other summand in ∪B_i is killed in a leg. There are at most min b_i surviving other summands, each rank one. In the first leg quotient by the saturation of the span of their first vectors; this submodule is a direct summand of a finite free module over O. All unwanted summands vanish. The remaining |J| coordinate columns have rank at least |J|−min b_i also modulo the uniformizer. Choose a basis subset of them, restrict every other leg to that subset, and invert the first-leg basis using a unit pivot. This extracts the stated actual diagonal with integral maps. No archimedean approximation or independent choice of the original shared label has been used.

**All-place theorem for an invertible diagonal orbit.** Let A_i∈GL_m(Q), and T=(⊗_i A_i)D_m at any fixed physical placement S. Then H(T)=W(S)log m, and for every local realization, prime p and λ>0,
  H(T)−P_(p,λ)(T) ≤ (λ log p)/m · Σ_i v_p(det A_i).
In particular the sum of signed losses over finite places is at most λ/m · log|∏_i det A_i|. This is not restricted to two legs.

Proof: at p, use the Smith expression A_i=U_i diag(d_(ij)) V_i, with unit U_i,V_i and μ_i=(1/m)Σ_j v_p(d_(ij)). For N copies take the set W_i of words whose sum valuation of their Smith products is ≤N(μ_i+ε). Under uniform words its cardinality is M−o(M), M=m^N, by the law of large numbers. Let α_i=p^ceil(N(μ_i+ε)). Apply at leg i the integral map
  α_i (V_i^(-1))^(⊗N) · diag(1_(word∈W_i)/∏d_(ij)) · (U_i^(-1))^(⊗N).
Its composition with A_i^(⊗N) is α_i E_i, where E_i is the integral idempotent conjugate of the typical coordinate projection. The preceding lemma extracts an actual diagonal of size M−o(M) after scaling by ∏α_i. Apply local monotonicity, additivity, and the diagonal width law, divide by N, and let N→∞ then ε↓0. The determinant sum is the rational product formula. This proof makes no claim for arbitrary tensors merely of low rank, sums of diagonal orbits, or tensors admitting only a border orbit.

## 2. A genuine logarithmic non-flattening local gain that nevertheless cancels

Under no twins put C_ij=2/(p_i−p_j+2), and the three-leg path tensor
  T_ijk=C_ij C_jk .
Since C is invertible by the Cauchy determinant, T is (C,I,C^transpose)D_m. At a unit equilateral triangle H(T)=(3/2)log m exactly. Its Frobenius norm squared is O(m): each row and column of C has bounded sum of squares, since its diagonal is 1, all other gaps are even of absolute value at least 4, and each gap occurs at most once in a given direction in a row/column.

At the actual prime p=3 there is a true **joint two-edge constraint**. If the middle prime p_j is 1 mod 3, its right C_jk is 3-integral with unit denominator for every k; if p_j is 2 mod 3, the left C_ij is instead integral with unit denominator. Thus the two poles cannot occur simultaneously at any shared middle label. Set V=max(0,−min v_3(C_ij))≤log_3(H+2). For each of the two middle-residue blocks, approximate its nonpole matrix by a rank≤2D integral matrix modulo 3^D: split the other index into its two residue classes r, expand 2/(p_j−r+2−(p_k−r)) as the first D terms of the finite geometric series in (p_k−r), with unit denominators. The precise remainder is divisible by 3^D. The left-edge case is identical after reversing the variable sign.

Multiply the full tensor by 3^V. Each truncated block then comes from an m-letter wire across its possibly-pole edge, a 2D-letter wire on the other edge, and integral local operations at all three points (factor the truncated nonpole matrix and use the common middle label). Therefore its price is at most log m+log(2D). The tail has entry valuation at least D, so by the entry bound its price is at most 3W log m−λ D log 3. Use two blocks plus their tails and the ordinary sum bound, then undo the scalar 3^V. Choosing D=ceil(10 log(m+1)/(λ log 3)) gives the rigorous bound
  P_(3,λ)(T) ≤ log m+log(2D)+O(1)+λ V log 3.
For λ=1/log X, H≤X and m of prime-population order X/log X, this is a positive local loss at least (1/2)log m−O(log log X), despite the tiny archimedean cost λ h_∞(T)=O(1). It is not just a lower bound obtained from either one of the individual two-leg matrices.

Nevertheless §1 applies to this very tensor. Write R=∏_(p_i<p_j)(1−4/(p_i−p_j)^2), so |det C|=R^(-1). Each positive gap 2s≥4 occurs at most once to the right of each i, and ∏_(s≥2)(1−1/s²)=1/2, giving −log R≤m log 2. Consequently, for every λ, across ALL places,
  Σ_p(H(T)−E P_(p,λ)(T)) ≤ 2λ log|det C|/m ≤ 2λ log 2.
Thus the genuine logarithmic local gain is rigorously compensated elsewhere. Discarding the rational denominator places is not permitted. The affirmative local estimate and the cancellation theorem fit the *same* shared input and placement.

## 3. A genuine cycle outside that class; a natural correction that collapses geometry

For the oriented triangle tensor Z_ijk=C_ij C_jk C_ki, all slices are invertible in any of the three modes, giving H(Z)≥log m on the unit equilateral triangle. Its Frobenius norm squared is O(m). At any ℓ≥5 all three poles are impossible, since the sum of their actual three shifted denominators is 6; at ℓ=3 the missing zero residue permits at most one pole. For a longer cycle of k edges, and odd ℓ not belonging to P, full pole traversal is impossible: if ℓ∤k use the sum; if ℓ|k, step 2 cycles through every residue including zero. These are non-flattening constraints.

Z is not invariably in the diagonal orbit of §1. On the actual prime set P={5,11,17} (no twins within this set),
  C = [[1,−1/2,−1/5],[1/4,1,−1/2],[1/7,1/4,1]].
Let S_i=diag(C_(i,:)) C diag(C_(:,i)), using indices 0,1,2. On an invertible diagonal orbit the normalized slices S_i S_0^{-1} commute, by simultaneous diagonalization. Here the (0,0) entry of their commutator for i=1,2 equals −45/56 (and the commutator has rank 3, by exact rational elimination). This is a finite algebraic counterexample to reducing this candidate to the previous orbit theorem, not a claim about its large-scale value.

A natural low-degree attempt to pay fewer poles can be ruled out exactly. In the path let u=p_i−p_j+2, v=p_j−p_k+2. Multiplying by the long difference g=u+v=p_i−p_k+4 removes one denominator whenever both are locally poles, but also gives
  g·T_ijk=2(C_ij+C_jk).
It is now a sum of just two single-wire tensors and has H≤log m+W log 2 on the unit triangle. More generally a fixed polynomial Q(g) with Q(0)=0 makes Q(u+v)/(uv) a sum of terms with at most one denominator, the remaining polynomial factors having bounded separated rank. Its geometric upper bound is log m+O_Q(1) in that placement; the previous logarithmic non-flattening advantage is lost. For Z itself, the separate exact identity
  Z_ijk=(C_ij C_jk+C_jk C_ki+C_ki C_ij)/3
gives H(Z)≤W(log m+log 3), but does not prove a lower bound W log m. Full slice ranks do not determine H on a nondegenerate triangle. The missing quantitative comparison is between this genuine cycle's global H and its local joint pole-support prices **with all negative-place contributions paid**, not another bound on one matrix minor.

## 4. A differently marked, tight support: exact cancellation on a line

Use instead the actual prime difference as its own third index:
  K=Σ_{p,q∈P} [2/(p−q+2)] e_p ⊗ e_(p−q) ⊗ e_q .
Under the no-twin hypothesis its support is the full actual pair relation with injective affine weights (p,−(p−q),−q); this is a tight three-tensor. By the classical Strassen tight-support asymptotic *monomial* subrank theorem (as stated in Christandl–Vrana–Zuiddam, [Graph tensors, Theorem 1.37](https://arxiv.org/abs/1609.07476)), the uniform distribution on pairs has minimum marginal entropy ≥log m, since each difference has at most m representations. Thus asymptotic subrank is at least m. Here the monomial restriction lower bound is important, not merely general linear subrank.

Place the p and q legs a distance 2 apart and the difference leg anywhere on their closed segment. The tight restriction gives H(K)≥2log m. Conversely two independent alphabet-m wires from the difference site to p and q prepare K by local evaluation of the actual difference and its coefficient, giving H(K)≤2log m. Thus equality follows without using any generic assertion about collinear flattening values.

At a prime ℓ, for N divisible by m² restrict each prime-word to the type uniform on P and the difference-word to its type induced by the uniform pair table. The product of coefficients of every retained term is now one *identical rational scalar*
  γ=∏_d [2/(d+2)]^(Nν(d)),
where ν(d)=#{(p,q):p−q=d}/m². Factor γ; remaining entries are 0 or 1. The restricted support is still tight (injective integer digit weights for words, using a sufficiently large base). Put a uniform distribution on its edges of exactly uniform joint pair type. By simultaneous coordinate permutations, each of its three marginals is uniform on the corresponding type class, of entropy at least N log m−O(log N), with constants for this fixed finite P. Apply the tight-support monomial subrank theorem to this finite restricted tensor. Since its coefficients are 0/1, the induced diagonals in its further tensor powers use integral local projections. Taking prices, dividing by N, and letting N→∞ gives
  H(K)−P_(ℓ,λ)(K) ≤ λ logℓ · (1/m²) Σ_{p,q} v_ℓ(2/(p−q+2)).
The sum over all places is at most λ/m² Σ_{p,q} log|2/(p−q+2)|≤0 under the no-twin assumption. Thus this genuinely three-index tight construction on the natural segment placement is also limited by a product formula, despite lying outside the invertible-diagonal class in general. No such equality of H is asserted off the segment.

Off that segment there is a concrete A5 opportunity but not a proved positive comparison. If the denominator support at depth a at ℓ occupies s_(ℓ,a) distinct difference labels, its subtensor can be prepared by a shared difference label and a p-to-q wire (given the difference and p, q is determined). Its H is ≤W log s_(ℓ,a)+dist(p,q)log m. Whenever this gives a gap δ>0 below H(K), an A5 deformation with prefix variable for that pole layer, negative weight −W there, and mass λ logℓ/W, pays at most an additional e·λ logℓ·exp(−δ/W) above the common denominator scalar contribution. This follows from the soft sum bound on the split into the high-pole subtensor and the rest; the earlier formal variables are just invertible diagonal scalars on the marked difference leg at weight zero. The analogous prefix radius/denominator construction is in direct-prime-correlation.md §4. This is a valid potential denominator improvement, but a matching positive local H−P contribution at the same off-segment geometry has not been proved. In the grouped/segment limit the exact comparison just established precludes a gain.

A related recent primary paper, [Three-Point Counting Tensors for Quadratic Polynomial Values, Sieve Parity, and Arithmetic Tensor Geometry, Theorem 1.6 and Remark 7.2](https://hexagonmath.org/pdf/2612.02382v1), obtains candidate-count lower bounds from a *marked* zero-hit coordinate, pairwise tables, and an upper bound of the positive-label tensor. Its application to natural intervals explicitly needs further bounds; it studies n²+1, not twin primes. Our marked difference leg direction does not by itself supply those missing global estimates.

**Status.** The path gives an actual non-flattening positive local loss and an exact global compensation theorem. The triangle escapes that particular orbit obstruction even in the explicit finite prime control, but no net adelic excess is established. The separate tight difference-labelled tensor on the segment also has a proved total compensation. These are meaningful structural limits on specified natural constructions, not a claim about all higher-leg tensors or a proof that arithmetic tensor geometry cannot resolve the additive prime correlation.
