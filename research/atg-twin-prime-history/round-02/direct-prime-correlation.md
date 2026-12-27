# Direct additive prime correlation: normalized comparisons and the remaining non-flattening gap

Paper deductions on finite genuine sets of primes; no claim of twin infinitude. No history or boundary routing is assumed. Write P for m distinct odd primes >3 in an integer interval [A,A+H], H≥2. Let t count the unordered pairs at distance exactly two. For a modulus r write N_r(b)=#(P∩(b+rZ)), and ψ(y)=Σ_{ℓ^a≤y}log ℓ. All local spectra below refer to the same fixed tensor(s) on this actual P.

## 1. Direct target rank; why two-leg spectra alone do not finish

Set F(Z)=∏_{p∈P}(Z−(p−A)), G(Z)=F(Z+2). The integer Sylvester matrix S represents (u,v)↦uF+vG, for deg u,v<m. Over any field its rank is 2m−deg gcd(F,G), which follows by dividing by the gcd and solving uF+vG=0. Thus rank_Q S=2m−t, while rank_Fℓ S=2m−k_ℓ where k_ℓ=Σ_b min(N_ℓ(b),N_ℓ(b+2)). With its matrix legs a unit apart and the same simultaneous law as in the [December 14 Theorem 1.3 (thm:A3)](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/Simultaneous-adelic-comparison-and-arithmetic-tensor-geometry-December-14-2026/build/main.tex), Smith gives
  Σ_ℓ log[(2m−t)/(2m−k_ℓ+(k_ℓ−t)ℓ^(−λ))] ≤ λ h_∞(S).
Differentiating at zero on any fixed finite set L of places and putting D=Σ_(ℓ∈L) logℓ−h_∞(S), if D>0 then the genuine target obeys
  t ≥ [Σ_(ℓ∈L) k_ℓ logℓ−2m h_∞(S)]/D.
This is a direct rank route, but not currently a positive lower bound. The coefficient bound is h_∞(S)≤m log(H+3)+(1/2)log(2m).

More generally every rational matrix of rank r obeys a stronger entire two-leg bound: let Δ_r be the positive rational gcd of all maximal nonzero minors (clear denominators, then divide back). At each local Smith profile d_j,
  (H−P_{ℓ,λ})/λ ≤ (1/r)Σ_j v_ℓ(d_j) logℓ
by Jensen, also for negative valuations. Summing over all finite places and applying Hadamard to any nonzero maximal minor gives
  Σ_ℓ(H−P_{ℓ,λ})/λ ≤ (1/r)log Δ_r ≤ h_∞−(1/2)log r.
Thus the ordinary two-leg all-place comparison is already implied by determinant arithmetic, even with the exact joint local factors. Signed losses at denominator places are part of this formula. One cannot subtract two individual upper bounds to bound a relative loss.

For the unnormalized Sylvester matrix in the no-twin case, its resultant has |det S|≤(H+2)^(m²), so this first bound is at most (m/2)log(H+2). On dense polynomial-length prime intervals m≥H^(1/2+ε), even this upper bound is below the actual archimedean height for sufficiently large H: indeed ||F||_2≥|F(i)|/sqrt(m+1) and distinct integer roots imply log|F(i)|≥m log m−O(m) (there are at most two roots at each positive absolute distance). Consequently improving only the per-prime rank count for this S cannot beat the entire determinant budget in that regime. This does not rule out a different multi-tensor or deformation comparison.

A concrete finite *complete sieve* obstruction to using just joint local valuation spectra: six-lattice centers (36,42) give one twin (41,43); centers (156,162) give none. In both intervals all neighbors are >sqrt(200) and ≤200, so primes ≤14 are the complete compositeness screen. The only relevant ℓ are 5,7,11,13 (2 and 3 avoid the neighbors). At both 5 and 7 the multiset of pair valuations (v_ℓ(x−1),v_ℓ(x+1)) is exactly {(1,0),(0,0)} in each interval; at 11 and 13 it is all (0,0). The composite 35 uses both 5 and 7 in the first interval; the second uses 155=5·31 and 161=7·23 at *different* physical coordinates. Hence every local joint monomial Smith profile of these two neighbor-diagonal matrices agrees, while the true simultaneous survivor count differs. This is not a claim that their coordinate-aligned arbitrary pencils or all higher-leg tensors are equivalent.

## 2. Normalization and an exact physical correlation identity

A binomial Vandermonde on the 2m (possibly repeated) coordinates z in (P−A)∪(P−A+2), with columns binom(z,k), k=0,…,2m−1, is integral. Its real rank is the number of distinct coordinates =2m−t. At ℓ>2m its rank is the number of distinct residues, since factorial denominators are units there. Its height is at most
  2m log(e(H+2)/(2m))+O(log m)
when 2m≤H/2, by binom(z,k)≤(ez/k)^k. This saves a factor log H/log(H/m) compared with polynomial coefficients. Put E_n for the n-row binomial evaluation matrix. If no twins, determinant comparison with the same-set Vandermonde E_m on P−A is exactly
  det E_(2m)/(det E_m)^4
  = ±2^m R · (∏_{k<m}k!)^4/(∏_{k<2m}k!),
  R=∏_{p<q in P}(1−4/(p−q)²).
All factorial valuations can be subtracted exactly, but the relative determinant comparison is signed, not a new nonnegative loss.

In the no-twin case, R is positive and ≤1. For every ℓ^a its layer of valuation is
  Δ_(ℓ^a) = m 1_(ℓ^a∤2) − (1/2)Σ_b(N_(ℓ^a)(b)−N_(ℓ^a)(b+2))² .
Indeed cross ordered congruences count Σ_b N(b)N(b+2), with diagonal m when ℓ^a|2; same ordered congruences count Σ_b N(b)^2−m off the diagonal. Their difference is the formula. No layer above H+2 is nonzero when t=0.

For general t, exclude the t exact distance-two pairs from R and denote the remaining positive product by R_*. At each ℓ^a≤H+2 remove t times (1+1_(ℓ^a|4)−2·1_(ℓ^a|2)) from Δ to obtain its valuation layer. The sum of these special coefficients weighted by logℓ is exactly ψ(H+2), because the first two powers of 2 cancel their deviations. Therefore, writing
  D = m(ψ(H+2)−log 2)
      − Σ_(ℓ^a≤H+2)(logℓ/2) Σ_b(N_(ℓ^a)(b)−N_(ℓ^a)(b+2))²,
one has the exact identity
  t ψ(H+2) = D−log R_*.
The real correction is especially small: every non-twin gap is 2k with k≥2, at most one per k to the right of each prime. Since ∏_(k≥2)(1−1/k²)=1/2, 
  0≤−log R_*≤m log 2.
If m log2<ψ(H+2), this recovers t=ceil(D/ψ(H+2)). In particular for m≥2, D≥0 implies a twin (if no twins every factor is <1 and D=log R<0).

This identity is a direct Fourier large-sieve target: for r=ℓ^a the half-squared discrepancy equals
  (1/r) Σ_{h=1}^{r−1}(1−cos(4πh/r)) |Σ_{p∈P} exp(2π i hp/r)|².
The desired positive sign is a sharp *all-scale common residue variance bound*, not merely a local zero class estimate. No such inequality is established here. The independent calculation of the leading signed large-prime covariance matches the small-prime deficit; the remaining question is a lower-order estimate, not a missing positive main term.

## 3. A genuinely cheap normalized matrix and its exact spectra

Under the no-twin hypothesis take the Cauchy matrix
  C_ij=2/(p_i−p_j+2).
Its determinant is ±1/R by the Cauchy formula. The diagonal is 1 and each row has
  Σ_j |C_ij|² ≤ 1+Σ_{k≥2}[(k−1)^(−2)+(k+1)^(−2)] = O(1),
since all other prime gaps are distinct in each direction and even ≥4. The same holds by columns, so h_∞(C)≤(1/2)log m+O(1). At every fixed scale the rational two-leg signed comparison over *all* places is nonetheless already bounded by λ log|det C|/m≤λ log2, by Jensen and the preceding product formula. The [December 19 RH paper, Theorem 3.2 (B:gp)](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-Riemann-hypothesis-for-elliptic-curves-over-Q-and-their-symmetric-powers-December-19-2026/build/main.tex) permits rational matrices but requires inclusion of all the nonintegral finite places. The small real norm alone does not remove them.

**All-prime exact Smith formula.** For any k≤m, let L_ℓ=floor(log_ℓ(H+2)). Every k-minor is nonzero under no twins, and its valuation is given by the Cauchy determinant formula. For subsets I,J⊂P with |I|=|J|=k define the same residue counts at every depth. The valuation of the k-th determinantal divisor is precisely
  v_ℓ(Δ_k(C)) = k v_ℓ(2)−k L_ℓ 
    + (1/2) min_{I,J, |I|=|J|=k}
        Σ_{a=1}^{L_ℓ}Σ_{b mod ℓ^a}(N_{I,ℓ^a}(b)−N_{J,ℓ^a}(b+2))² .
To prove it, apply the determinant formula and count powers dividing pair differences. At each layer binom(u,2)+binom(v,2)−uv=(u−v)^2/2−(u+v)/2; above H+2 all differences are nonzero and outside the divisibility range. Importantly, use one common I,J at all layers rather than independently minimizing at each a. The consecutive differences of these exact minimum values are the local Smith exponents. At k=m this reproduces the cross-ratio identity.

**Explicit large-ℓ spectrum.** For odd ℓ²>H+2 set a_b=N_ℓ(b), b_b=N_ℓ(b+2), κ=Σ_b min(a_b,b_b). There are exactly κ Smith valuations −1. Indeed choose a row-column pivot in a shared residue class. Cauchy Schur complementation leaves a Cauchy matrix times row and column ratios
  (x_i−x_0)/(x_i−y_0), (y_0−y_j)/(x_0−y_j),
where y_j=p_j−2. These are ℓ-units by the same-residue pivot and ℓ²>H+2; the elimination coefficients are integral since the pivot has the minimal possible valuation. Repeat in each shared residue, then row and column residue supports are disjoint. For residual row multiplicities A_b=(a_b−b_b)_+, form U as the sorted multiset union of {0,…,A_b−1}; similarly V with B_b=(b_b−a_b)_+. Residual k-minors have valuation sum of binomial pair counts in their row and column classes, independently minimized by filling clusters in cheapest marginal-degree order. Hence the remaining Smith exponents are u_i+v_i. In particular the exact two-leg loss is
  log[m/(κ ℓ^λ+Σ_{i=1}^{m−κ}ℓ^{−λ(u_i+v_i)})].
This displays both the genuine shifted-denominator rank and the unshifted positive imbalance on the same fixed normalized matrix, not just their determinant difference.

## 4. Refined denominator deformation and a genuinely higher-leg obstruction

A5 Newton cuts (December 14, def:budget and thm:A5) can validly weight the rational Cauchy denominator cost by actual residue-overlap ranks rather than maximum pole depth. For each denominator place ℓ, clear common denominators by a global integer M, take T=MC, and deform S(U)_ij=T_ij ∏_{l≤max(0,−v_ℓ(C_ij))} U_l with d=(1,…,1). In state a keep variables U_1,…,U_a formal, evaluate the rest at 1, and give only U_a weight w_a<0. The coefficient of U_a in that state has rank ≤κ_{ℓ,a} given by the min-count sum of row/column residues modulo ℓ^a (use ℓ^{a+1} when ℓ=2 since the numerator is 2). Scaling by U_a^{-1} and reducing its Gauss valuation gives
  C_a≤log(κ_{ℓ,a} exp(−w_a)+m−κ_{ℓ,a}).
Take mass μ_a=λ logℓ/(−w_a), radii ρ_l=−logℓ. The Gauss coefficient norm bound is log|M|_ℓ. Letting w_a→0− gives expense at that place ≤λ log|M|_ℓ+(λ/m)Σ_a κ_{ℓ,a}logℓ. These chains respect the prefix condition; the common denominator scalar cancels against its archimedean contribution. This is a valid recipe, but in the two-leg case the same refined upper bound on retained losses follows elementarily from Jensen, the signed determinant product formula and the bound on the number of negative Smith exponents at depth a by the rank of the pole-part matrix. Thus it does not itself improve the direct target.

One genuinely non-flattening possible further input is the triangle
  T_ijk=C_ij C_jk C_ki .
It has three actual prime-index legs, ||T||_F²=O(m) from the uniform C square-row and square-column sums, and every fixed third-index slice is C multiplied by two invertible diagonal matrices. Therefore its geometric value is at least log m for an equilateral side-one placement (two-leg slice restriction). At an odd prime ℓ≥5 all three cycle denominators cannot be divisible by ℓ since their sum is 6. At ℓ=3 there cannot even be two consecutive pole edges, because P contains no residue 0; at most one pole edge occurs. This is a joint constraint not visible in three separately chosen two-leg spectra. For a k-cycle and odd ℓ not in P, full pole traversal is impossible: if ℓ∤2k use the denominator sum, and if ℓ|k the cycle visits all ℓ residues including 0.

Do not overstate its geometric lower bound. The exact identity
  T_ijk=(C_ij C_jk+C_jk C_ki+C_ki C_ij)/3
follows because the three denominators sum to 6. Each two-edge path here is an invertible restriction of a shared diagonal label (its center index), so by the common-width sum rule H(T)≤W(S)(log m+log 3). The ordinary slices only prove H(T)≥log m, not equality with W(S)log m. A k-cycle similarly decomposes as a sum of missing-edge paths; no general equality of their values is assumed. The residue restriction suggests a true multi-leg price separation, but the global lower bound and a finite-place upper bound *after all denominator costs* that give a strict excess have not been proved. There is no argument here that an arbitrary non-flattening tensor must suffer the two-leg determinant obstruction.

Thus there is now a direct arithmetic target in terms of exact prime-residue spectra and a possible higher-leg tensor with an actual new cycle constraint. Neither the existing two-leg product formula, nor separate local marginals, nor a leading nonzero small-modulus deficit is enough to force t>0. The required new result is a quantitative non-flattening comparison or a sharp lower-order whole-range prime-covariance estimate.
