# R30: a relative low-conductor estimate for the actual weighted column frame

The aggregate positive exceptional space of R29 is built on the actual pre-Fourier matrices W_d of the adaptive Type II allocation of [OpenAI #011, §5](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Prime-Predecessors-with-an-Even-Number-of-Prime-Factors-September-17-2026/build/sections/05-type-ii.tex). We prove that a large and explicitly defined **low-conductor component of those same columns** contributes an arbitrarily small relative log-power error. We also prove a genuine orthogonal projection estimate for the common primitive-character subspace. The analytic estimates in this note are conditional on Dirichlet GRH, as in R28; no independence of an arbitrary low-rank eigenspace and the prime-discrepancy vector is assumed.

Let UV≈x, U,V each a fixed positive power of x, U/V≥x^κ, D≤x^θ, d~D squarefree coprime 6, and E=U/(D L^K), L=log x. A column c=(d,e,n) of the concatenated matrix W has e∈[E L^{-C_s},E], n in its selected subinterval of [V,2V], and q=2ed. The column is identically zero unless (n,q)=1 and (e,d)=1; otherwise its actual row support lies in the unique class

\[
             m\equiv a_c=c_{e,d}\,n^{-1}\pmod q,\qquad
 c_{e,d}\equiv1\pmod {2e},\quad c_{e,d}\equiv-2\pmod d.             \tag{1}
\]

This is exactly the original row condition, since mn=2eh+1 and d|mn+2. In particular a_c is a **unit** class. Extend each column by zero to the full common m interval I=[U,2U) of length U+O(1) in integer points, and let α be either true prime/rough discrepancy of #011, with its actual range restriction. The original allocation weights and cutoffs are bounded by fixed log powers. Throughout q≈U/L^{O(K+C_s)}, with U/q between fixed log powers and q≤O(U), and there are O(U L^C) pairs (d,e) across the divisor dyad. Every coefficient or fixed power of L below may depend on K,C_s and original weight constants, but not on d,e,n individually.

## 1. Exact interpolation of the within-progression weights

This step is needed because the actual source column is not a constant multiple of its AP indicator. Write its (full) AP points in I as m=m_c+jq, 0≤j<S_c. Here S_c is one of at most two integers depending on the class, floor(U/q) and ceil(U/q) (using integer endpoints equivalently); S_c≤L^{O(1)}. Even points of the AP with no actual factor representation are included with weight zero. Take the length-S_c discrete Fourier transform of the actual column values at these points, and absorb the initial m_c phase into the coefficients b_{c,ℓ}. This produces the exact identity on I

\[
 W_c(m)=g_c(m)\,1_{m\equiv a_c(q)},\qquad
 g_c(m)=\sum_{0\le\ell<S_c} b_{c,\ell}\,e\left(\frac{\ell m}{q S_c}\right),       \tag{2}
\]

where |b_{c,ℓ}|≤L^C, and sup norms and total variations of g_c on I are bounded by fixed log powers. Indeed |ℓ/(qS_c)|≤1/q and the number of terms is at most a log power. This identity applies to every actual allocation column, including arbitrary variation of its genuine arithmetic weight along that short progression; it does not approximate those weights by smooth expected values.

Use **unit characters**, not uncorrected additive residue Fourier sums, for the AP indicator in (2). For T≥1 put

\[
 c^{\le T}_{q,a}(m)=\frac1{\varphi(q)}
       \sum_{\substack{\chi\bmod q\\\operatorname{cond}(\chi)\le T}}
                    \overline\chi(a)\chi(m),\qquad
 W_{\le T,c}(m)=g_c(m)c^{\le T}_{q,a_c}(m).                         \tag{3}
\]

The character values are zero on nonunits and the conductor is the primitive conductor. Since a_c is a unit, full character orthogonality gives the exact decomposition W=W_{≤T}+W_{>T}. This preserves the large-prime unit masks even for imprimitive characters, including primes dividing e or d. The number N_T(q) of terms in (3) is ≤∑_{f|q,f≤T}φ(f)≤T τ(q). The standard divisor bound gives τ(q)=x^{o(1)} uniformly on these polynomial moduli; all our cutoffs below have fixed power margins and do not require τ(q) to be a fixed log power. Section 2 shows how large T can be in an actual frame estimate.

## 2. Relative energy of the low-conductor part, across the genuine column groups

For an actual discrepancy α, R28 `actual-proxy-grh-and-masked-short-paths.md` gives, under Dirichlet GRH, uniformly for all polynomial moduli and intervals J⊂I,

\[
 |\sum_{m\in J}\alpha_m\chi(m)|\ll_\epsilon U^{1/2}x^\epsilon
 \quad(\chi\ne1),\qquad
 |\sum_{m\in J}\alpha_m\chi_0(m)|\ll_A U L^{-A},                  \tag{4}
\]

where χ_0 is the principal character and the cell precision is chosen after any required fixed A. This holds for all imprimitive as well as primitive characters. The principal bound includes the removal of nonunits: since α is W-rough supported, the loss from primes dividing a polynomial modulus is O(U L/W+L). The bound (4) is preserved by any of the smooth phases in (2), via partial summation and the fixed log-power variation. Here and below constants in nonprincipal estimates may change ε by an arbitrarily small fixed amount.

We use a second standard consequence of Dirichlet GRH, ordinary incomplete-character square-root estimates with a small power loss:

\[
 \sum_{n\in J_n}\xi(n)\ll_\epsilon V^{1/2}x^\epsilon
 \quad(J_n\subset[V,2V],\ \xi\ne1,\ \operatorname{mod}\xi\le x^C).     \tag{5}
\]

For completeness this follows directly from the usual GRH subpolynomial L-function bound on Re(s)=1/2+η. Here is one derivation to specify the needed uniformity rather than assume independence of characters. Nonprincipal L(s,ξ) is zero-free in Re(s)>1/2 on GRH, including the extra imprimitive factors whose zeros lie on Re(s)=0. Choose its holomorphic logarithm there from the Euler series. The elementary polynomial bound on L in every closed substrip Re(s)≥1/2+η/4 follows by summing the Dirichlet series using complete-period cancellation and partial summation (cut off at a polynomial in modulus and height). Borel--Carathéodory on a disk centered at 2+it with radius up to 3/2−η/4, and a smaller disk, gives |log L|≪_η log(q(2+|t|)) on Re(s)≥1/2+η/2 up to Re(s)=2; the center value is bounded absolutely. At Re(s)=1+η/2 the logarithm is bounded absolutely by the Euler series. The three-lines theorem on these two vertical lines, applied to log L(s+it_0) times a Gaussian exp((s−1)^2) to localize height, gives |log L(1/2+η+it_0)|≪_η (log(q(2+|t_0|)))^{1−c_η}, with c_η>0. Hence |L|≤x^{o(1)} uniformly for polynomial modulus and height on this line and to its right. Truncated Perron at half-integer endpoints, initial abscissa 1+1/log V and polynomial truncation height large enough to make the usual sharp-cutoff error negligible (coefficients bounded by one), moves to that line with no pole. Taking η small after ε gives (5), including imprimitive characters. Thus no additional unproved moment hypothesis beyond the declared GRH is used in (5).

We may test the actual centered vectors b_d=(I−C_d)α as in R29 as well as α itself. Here C_d is the orthogonal projection onto residue constants on the unit classes mod d, zero on nonunits. Suppose d≤U^{1/2−δ_0} for fixed δ_0>0 (as in the small conductor regime). Then (4) holds also with α replaced by b_d for **characters modulo q divisible by d**, uniformly on the same interval tests. To check this carefully, approximate C_dα by the exact periodic function

\[
 c_d(a)=\frac dU\sum_{m\in I,m\equiv a(d)}\alpha_m\quad (a\in U_d),
 \qquad c_d(a)=0\quad(a\notin U_d).
\]

The difference from the true class-size normalized constant has ℓ¹ norm ≪d L^C on I, since all class sizes are U/d+O(1). Its contribution is ≤U^{1/2}x^ε (and arbitrary-log-small relative to U for the principal twist). For each character ψ mod d the multiplicative Fourier coefficient of c_d is d/(Uφ(d)) times ∑_m α_m barψ(m). The principal coefficient is L^{-A} times a fixed log power, the nonprincipal coefficients O(U^{-1/2}x^ε L^C), and their total absolute sum is ≪L^C since d≤U^{1/2−δ_0}. On units mod q multiply each ψ by the character χ of the desired test. Nonprincipal products have ordinary incomplete sums ≪U^{1/2}x^ε by (5) with U in place of V (or by Pólya--Vinogradov since q≤U L^C), uniformly on subintervals. At most one ψ makes the product principal; it must be nonprincipal unless χ is principal. Its coefficient then gives precisely the required square-root bound, or the small principal bound if χ is principal. This proves (4) for b_d; the same partial summation applies to its smooth phases. All of this is on the unit classes of the actual q, not an additive replacement including nonunit large divisors of q.

Now fix d,e, so q and c_{e,d} are fixed. For each of the two possible S values and each ℓ<S the sum

\[
 A_\chi(S,\ell)=\sum_{m\in I}\overline{\alpha_m}\chi(m)
                           e(\ell m/(qS))                         \tag{6}
\]

is independent of n. (Conjugating the chosen test vector has no effect on (4); one can instead use b_d here.) The same is true of the frequency grid. By (1) the coefficient barχ(a_c) is barχ(c_{e,d})χ(n). The DFT coefficients in (2) may depend arbitrarily on n, but are uniformly log-bounded. Cauchy over the log-power number of ℓ,S reduces the sum over n of squared column pairings to corresponding expressions

\[
 \frac{L^C}{\varphi(q)^2}\sum_{n\in J_n}
       \left|\sum_{\chi\in\mathcal X_T(q),\ \chi\ne1}
                 A_\chi(S,\ell)\overline\chi(c_{e,d})\chi(n)\right|^2             \tag{7}
\]

plus a principal contribution $\ll_A V L^{-A}$ for the fixed d,e. We may enlarge each selected n set to the full interval J_n since the squares are nonnegative and all characters are extended by zero at nonunits. The principal bound follows directly from (4) and 1/φ(q)≈L^{O(1)}/U, before applying any character Gram bound. For (7), the diagonal character Gram entries are ≤O(V); every off-diagonal product χ barχ' is nonprincipal modulo q and has sum bounded by (5) on J_n. Thus the Gram operator norm is at most O(V+N_T(q)V^{1/2}x^ε), by its absolute row sums. The squared coefficients in (7) sum to ≪N_T(q) U x^ε, by (4). Combining and paying all fixed log powers gives, for any prescribed small fixed ε>0,

\[
 \sum_{n\in J_n}|\langle\alpha,W_{\le T,(d,e,n)}\rangle|^2
 \ll_A V L^{-A}+x^\epsilon\frac{T}{U}(V+T\sqrt V).               \tag{8}
\]

We used φ(q)^{-1}≪L^C/U and N_T(q)≤T x^{o(1)}, choosing the earlier error exponents smaller to absorb these powers. The same bound holds with b_d in place of α. Summing over the actual (d,e) pairs gives

\[
 \boxed{\ \sum_{d,e,n}|\langle\alpha,W_{\le T,(d,e,n)}\rangle|^2
      \ll_A UV L^{-A}+x^\epsilon(TV+T^2\sqrt V).\ }              \tag{9}
\]

This estimate is conditional on GRH and the true discrepancy (4), and uses the actual inverse map n→a_c across each modulus. There is a useful second bound in the unbalanced range: V<q, so n in the dyad occupies distinct classes modulo q, and the character Gram in (7) is bounded by φ(q) by positive enlargement to the whole unit residue group. This gives an aggregate power term x^ε UT instead of x^ε(TV+T²√V). Taking the better of the two estimates, for any fixed margin δ>0 one may take

\[
                   T\le \max\{V,U^{1/2}V^{1/4}\}x^{-\delta},     \tag{10}
\]

and get an arbitrary fixed log saving relative to UV, by choosing ε sufficiently small. In the square-root-Gram branch V≤U makes the first power term negligible as well; the full-residue branch is stronger when V>U^{2/3}. This improves the pointwise column argument, which only gives T below √U by a power margin. With Pólya--Vinogradov instead of (5), the square-root-Gram branch has T²√U instead of T²√V; the GRH bound (5) widens that branch. No averaging assumption concerning the actual ordinary prime-slot weights, beyond their log-power coefficient bound and exact AP support, was made. The only coordinate interpolation used was (2).

## 3. The regularized projection and removing this part from the actual aggregate quadratic form

Let F_T be the positive semidefinite finite Gram operator of the columns W_{≤T,c} concatenated across the real (d,e,n), and let F^c_T be the analogous Gram operator with columns (I−C_d)W_{≤T,c}, on the **same common m space**. Formula (9) and its b_d version say ⟨α,F_T α⟩ and ⟨α,F^c_T α⟩ are O_A(UV L^{-A}) in (10). For either of these positive operators F, and every fixed B, the regularized projection satisfies

\[
 \langle\alpha,F(F+\lambda I)^{-1}\alpha\rangle\le
 \lambda^{-1}\langle\alpha,F\alpha\rangle\ll_A U L^{-A},\qquad
 \lambda=V L^{-B}.                                                \tag{11}
\]

Increase the earlier log accuracy by B. The true spectral projection of F on eigenvalues ≥λ satisfies the same bound, since its indicator function is ≤F/λ. This is an actual common-conductor finite-frame result, not a statement about every subspace of the same rank.

The subtraction of the diagonal in the R29 off-diagonal matrix does not obstruct this gain. By exact orthogonality over one full mod-q period,

\[
 \sum_{m\bmod q}|c^{\le T}_{q,a}(m)|^2=N_T(q)/\varphi(q).
\]

The interval I is covered by O(1+U/q) complete periods; multiply by the log-power bound on g_c. Hence

\[
                 \operatorname{tr}F_T=\|W_{\le T}\|_F^2
                 \ll x^\epsilon V T,                            \tag{12}
\]

using at most O(UV L^C) columns, q≈U/L^{O(1)}. This is power-small compared with UV in (10); the bound V T² obtained from a pointwise sup estimate would be insufficient in the enlarged range. The actual aggregate trace ||W||_F²≪UV L^C and test-vector quadratic bound ∑_d||W_d^* b_d||²≪UV L^C follow from the original allocation degree/diagonal estimates of R29 (equivalently Schur per d and ∑_{d~D}1/d≪1). Consequently Cauchy--Schwarz in the column space, (9), and (12) give

\[
 \sum_d b_d^*\big(WW^*-\operatorname{diag}(WW^*)\big)_d b_d
 =\sum_d b_d^*\big(W_{>T,d}W_{>T,d}^*-\operatorname{diag}(W_{>T,d}W_{>T,d}^*)\big)b_d
        +O_A(UV L^{-A}).                                         \tag{13}
\]

For the nondiagonal Gram terms use the difference of the squared norms of W^*b_d and W_{>T}^*b_d, with the low term's norm controlled by (9). For the diagonal difference use ||b_d||∞≤L^C, the trace (12), and Frobenius Cauchy--Schwarz for the cross product of W and W_{≤T}. Identical arguments work with α instead of b_d. The left side of (13) is α^*H_Σα in the centered R29 setting. Thus the low conductor component has actually been removed from the target **quadratic form**, not just bounded on unweighted AP indicators. The high-character columns in (13) no longer have literal sparse AP support; the old mixed-codegree rank proof cannot simply be reapplied to that new matrix.

## 4. An exact primitive-character projection at lower conductor height

There is additionally a genuine orthogonal projection result with no ridge parameter for the familiar universal subspace. Let P_T^prim be the orthogonal projection in the full m interval onto the span of primitive Dirichlet character vectors of all conductors f≤T, including the constant conductor 1 vector. When T≤U^{1/2−δ}, their normalized Gram has a lower frame bound of order U. To see this without losing nonunit entries, use the exact primitive Gauss expansion on *all integers*

\[
 \chi(m)=\tau(\overline\chi)^{-1}\sum_{a\bmod f}^*\overline\chi(a)e(am/f).
\]

The coefficient-vector squared norm is φ(f)/f; distinct primitive characters of the same f have orthogonal coefficient vectors. Different f use disjoint reduced rationals. Normalize each character vector by sqrt(f/φ(f)); the resulting coefficient vectors form an orthonormal family in the additive coefficient space. Reduced rationals of denominators ≤T have circle spacing at least 1/T². Their additive Gram on I has a lower bound cU for fixed c>0: take a nonnegative smooth bump ≤1 supported inside I after scaling by U, with positive integral, and apply Poisson summation. The diagonal is ≍U and the sum of absolute off-diagonal entries per row is O(U∑_{j≥1}(1+jU/T²)^{-2})=o(U) at the stated margin. The wrapped distances on the circle give the same estimate; the negligible Poisson aliases are absorbed. Restricting this Gram to the orthonormal coefficient family gives the lower bound for the character frame. Therefore by (4)

\[
 \|P_T^{\rm prim}\alpha\|^2\ll U^{-1}
     \sum_{\substack{f\le T\\\chi\text{ primitive mod }f}}
           (f/\varphi(f))|\langle\alpha,\chi\rangle|^2
 \ll_A U L^{-A}+T^2x^\epsilon.                                    \tag{14}
\]

At the stated power margin (with ε sufficiently small) this is arbitrarily log-small relative to U. A common Mellin modulation of all the **nonprincipal** vectors gives the same result for polynomial heights using the actual GRH Mellin estimate of R28, since multiplying by m^{it} is unitary on the interval. If the principal vector is included, this additionally holds either at a prescribed fixed log-height bound |t|≤L^B with the cell precision chosen afterwards, or at |t|≥x^η with η>0 fixed by the principal damping bound of R28. We do not assert arbitrary-log principal discrepancy throughout the intermediate-height transition for a single fixed cell precision. We do not assert a lower Gram bound for a union of different nearly coinciding Mellin modulations, which need not be well-conditioned. Nor do we replace imprimitive characters with their primitive extensions on the nonunit entries of actual AP columns; (3)–(13) retained them exactly.

## Scope

The two positive projection conclusions are (11) for the actual weighted, unit-supported, low-conductor column frame up to the larger threshold (10), and (14) for the ordinary primitive-character subspace in its separated range. They depend on character/column structure, the GRH bounds for the actual proxy, and in (9) the real inverse-residue relation with n. They do not control the projection onto a generic arbitrary low-rank space, nor onto the entire R29 positive exceptional spectrum of H_Σ: that spectrum may have high-conductor components not constrained by (11) or (14). Formula (13) isolates these high-conductor components in the desired actual signed quadratic comparison but does not bound them. Full masked Type II, actual polynomial second-neighbor roughness, and a twin-prime lower bound remain unproved.
