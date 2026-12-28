# R46: one actual prime with a signed power fragment and exact polylogarithmic local masks

This combines, on the **same free affine coordinate**, the two previously separate pieces of R40's exact-count carrier theorem and the GRH one-prime progression counting. It also identifies how a true prime exclusion changes the primitive local signed mass; the signed mass must not be silently kept at its unconditioned value. This is a local free-cylinder result, not yet the original whole weighted graph or a fixed-power two-roughness comparison.

Let x→∞, L=log x, H=log L. Fix constants B>=1, xi>=0, eta0>0 with (B+2)xi<eta0. Let v range over a real interval I of consecutive integers of length N. Require a genuine affine prime form p(v)=A v+B0, A>0, gcd(A,B0)=1, its values in [Y,2Y], Y polynomial height, and
\[
                          N\ge \sqrt Y\,x^{\eta_0}.                          \tag{1}
\]
We invoke the standard Dirichlet GRH prime-progression estimate, uniform for polynomial moduli, with error sqrt(Y) log^C(x) for log-weighted true primes in subintervals.

Let s<=x^xi be squarefree with primes >=5. At ell|s take the R37 primitive local function f_l, on a fixed invertible affine coordinate of v modulo ell: values 0 at one exceptional root, 1-1/ell at one other root, -1/ell at every remaining root. Set F_s=prod f_l. The precise reference to the zero root is in its actual chosen local coordinate. This is the same primitive signed kernel, not its absolute majorant.

Allow finitely many disjoint groups P_i of primes in [L^a,L^B], where 0<a<=B is fixed, with reciprocal masses bounded above and below, disjoint from sA. Choose a fixed affine integer u(v)=c v+d whose slope is unit at every group prime, and require its zero root at those primes to be different from the prime form's forbidden root. Specify S_i⊂P_i of size M_i=H^{a_i^*}, with each a_i^*>0 fixed. Let D=prod_i prod_{q in S_i}q. Require exact valuation one at each selected q and absence of all unselected group primes from u(v). All such D=x^{o(1)} uniformly. This is the exact count-state mask of R40, not approximate presence.

In addition, one may impose a fixed finite number of affine integer rough masks on v over primes q<=L^B, coprime to s and outside the group primes (to keep the statement simple). At each such q let the union of their forbidden residues in the allowable prime coordinate have cardinality at most a fixed R0. The densities in the prime-conditioned model are nu(q)/q if q|A (p is constant unit at q), or nu(q)/(q-1) if q∤A, where the root making p composite is excluded from the union. Assume no local obstruction for these masks. A finite set of conditions at small q (including the possibility of prime form's unit class at q=2) is handled exactly. For the other primes the conditional densities are O_{R0}(1/q), and their survival product is >=H^-C for a fixed C by Mertens. We denote the complete extra survival factor by V_aux. All prime sets, slopes and roots may be prescribed in advance and vary with x under the stated uniform budgets. The forms are truly fixed on the free coordinate; they must not be defined by its unknown prime factorization. Prime masks on the groups themselves could change their local count law; they are excluded in this formulation.

## 1. The exact signed prime-conditioned mean of the primitive fragment

For ell|s, if ell|A then p(v) is a constant unit modulo ell, so the arithmetic prime measure on v residues modulo ell is uniform on all ell classes. The conditional signed mean of f_l is 1/ell². If ell does not divide A, the prime forbids precisely v=b_l=-B0/A modulo ell. Conditional on being a unit its residue law is uniform on the other ell-1 classes. Hence the conditional mean is exactly
\[
 \mu_\ell=
   \begin{cases}
     1/\ell^2,&\ell\mid A,\\
     (1/\ell-f_\ell(b_\ell))/(\ell-1),&\ell\nmid A .
   \end{cases}                                                       \tag{2}
\]
In the second line, if b_l is the exceptional zero root, the mean is 1/(ell(ell-1)); if b_l is a negative root, it is 2/(ell(ell-1)); if b_l is the positive good root, it is (2-ell)/(ell(ell-1)), **negative and of larger order**. All formulas are in the translated actual coordinate used for f_l. In every case |mu_l|>=ell^-2 for ell>=5. The product M_s=prod mu_l may be negative but is nonzero, |M_s|>=s^-2. The corresponding product of conditional absolute expectations A_s^*=prod E_prime|f_l| is at most 3^{omega(s)}/s. These statements use exact local unit counting, not GRH.

If all primes dividing s already divide the prime-form slope A, then M_s=1/s² exactly. More generally the positive small mean is not automatic: one must check the actual root at every ell. A prime condition hitting the good root changes even the sign of that local balance. This distinction is necessary in any attempted extension of R39's signed free-integer CRT count to an actual true prime.

## 2. Uniform relative signed count with the prescribed masks

For the specified group label sets S and all genuine auxiliary rough masks, the following holds with fixed c>0 depending on the margins:
\[
 \boxed{\sum_{v\in I}\log p(v)\,1_{p(v)\ \mathrm{prime}} F_s(v)
                       1_{E_S(v)}1_{\rm aux(v)}
  =(1+O(x^{-c}))\frac{AN}{\phi(A)} M_s V_{\rm aux}
          \prod_{q\in S}\frac1q
          \prod_{q\in P\setminus S}\left(1-\frac1{q-1}\right).}        \tag{3}
\]
An absolute error relative to the **absolute value of the displayed signed main** is meant. The formula includes actual prime powers only if using Lambda temporarily; for the displayed prime indicator they are removed.

Proof: In each primitive signed residue component v mod s, a unit-compatible CRT extension yields a single reduced AP for p(v), modulus A s times the added pin moduli (overlap with A is treated as an additional exponent). The exact log-weighted prime main is AN/phi(A) times the actual conditional unit density on v, because each new exponent q|A costs 1/q and a new prime q∤A costs 1/(q-1) for each allowed class. Thus the local primitive means are precisely (2). All group and auxiliary variable primes are disjoint from s, so their main factors multiply M_s.

Pin D to divide u(v), and for each selected q enforce absence of q² by the exact inclusion-exclusion over j|D (the pin modulus is Dj). The conditional unit probability of exact valuation one at its prescribed group root is 1/phi(q)-1/phi(q²)=1/q. At the remaining group primes and the aux primes use upper/lower ordinary Bonferroni on their bad events through even order K~kappa L/H, with fixed
\[
                           \xi<\kappa,\qquad B\kappa+2\xi<\eta_0 .
\]
The total conditional bad mass is O(H) (in fact O(log H) plus the fixed group mass), hence the gap after K has model mass <=(C H)^{K+1}/(K+1)!=x^{-kappa+o(1)}. Distinct primes impose independent CRT constraints; at each one there are at most R0 or one allowed bad residues. Since every prime <=L^B, the number of distinct modulus terms is <=x^{B kappa+o(1)} and the root-coefficient multiplicity R0^{K+1}=x^o. The selected j inclusion-exclusion contributes at most 2^{sum M_i}=x^o. When a bad event is at a prime dividing A its probabilities and progressions are the conditional ones specified above; this does not increase either the support height or the residue multiplicity bounds. All moduli are polynomial.

For the **approximation error with the signed F_s**, use the nonnegative gap bound and sum absolute values of the primitive residues. Their summed absolute prime main is AN/phi(A) times A_s^*, and their combined GRH rounding cost per additional residue term is at most A_s sqrt(Y) log^C(x) with A_s=prod(2-3/ell)<=x^o, since this is the sum of absolute local residue values. After imposing just D and summing the K+1 gap pins, the ratio of the absolute main error to the absolute target main is at most
\[
 x^{\xi-\kappa+o(1)}
\]
using A_s^*/|M_s|<=s 3^{omega(s)}, D factors' unit-density bounds, and the lower bound for the independent survival. The rounding error ratio is at most x^{B kappa+2 xi-eta0+o(1)} by (1), D=x^o, the absolute coefficient sum A_s=x^o and |M_s|>=s^-2. Both are power-small. The signed approximate polynomial sum is replaced by its independent conditional unit main with the same rounding budget. Its model gap is smaller still. This proves (3) for log-weighted Lambda. The possible actual prime powers may be removed directly **from the final exact mask**: for each of the global O(sqrt Y log^C Y) prime-power log mass, the absolute weight is at most one. Relative to the absolute main the cost is <=x^{2xi-eta0+o(1)}, hence negligible. The proof has not divided by a rare exact-count probability after obtaining an unconditioned absolute error: all errors apply first to each actual selected pin set.

## 3. Relative normalized group distribution, and limitation

At fixed S the sign of (3) is sign M_s. After multiplying all values by that sign, each integrated constituent is positive for large x. The same relative summation and normalization as R40 yields the group set law with weights
\[
          \widetilde w(q)=\frac{1/q}{1-1/(q-1)}
                      =q^{-1}(1+O(L^{-a})).
\]
It is TV=o(1) from independent unordered harmonic samples of their given cardinalities (collision and tilt O(max M_i² L^-a)). The extra survival V_aux and M_s do not depend on S because those primes are disjoint from the groups; one must not infer this independence for auxiliary masks at the already selected pin primes.

Formula (3) therefore gives a genuine power-signed **one-prime** local comparison, and rare exact group-count law, when the remaining masks are polylogarithmic. It extends the prior R40 signed integer cylinder and the separate actual one-prime exact-count cylinder to their simultaneous setting. It does not permit replacing a polylog cutoff by a fixed positive-power roughness cutoff: the high absolute gap must be paid at relative s^-2, and the factorial/truncation budget here used primes <=L^B. It also does not permit an additional independent true prime, a moving-factor-dependent free progression, or arbitrary deterministic cofactor weights. The actual R44/R45 global primitive masked comparison must verify all these physical dependencies and the correct local value (2); no twin-prime lower bound or full high-fragment theorem follows.
