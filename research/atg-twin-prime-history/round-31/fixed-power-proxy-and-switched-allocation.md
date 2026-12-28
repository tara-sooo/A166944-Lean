# R31: fixed-power proxy precision and a divisor-switched actual comparison

This note concerns the compatible fixed-power rough proxy from the lead's R30 redesign, in the lower compact middle, and the actual smooth allocation of [OpenAI #011 §5](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Prime-Predecessors-with-an-Even-Number-of-Prime-Factors-September-17-2026/build/sections/05-type-ii.tex). We assume Dirichlet GRH as the external analytic input. Section 1 gives a log-sharp improvement and controls the dependence on the cell precision. Section 2 applies it to the actual prime-n cohort's character frame. Section 3 gives a separate positive switched comparison retaining the full actual h coefficient, but only part of the e coefficient. None is a full high-conductor projection or Type II theorem.

Write L=log x; fix 0<σ<γ≤1/3 and R=x^σ as in the redesign. The m scale U is x^w with w in a fixed compact subset of (γ,1] (so w−γ has a fixed positive lower bound), and in the intended lower-middle application the n scale V=x^{1−w+o(1)} consists of actual primes n>R. Let I_t(m)=1_{P^-(m)>x^t}, t=σ,γ. The original exact full-cell ratio is c_K=(sum_K I_γ)/(sum_K I_σ), on cells of log width Δ=L^{-S}, and α=I_γ−c_K I_σ with its actual interval restriction. Every supported m is R-rough, and all original ordinary/group prime factors in e,h are smaller than R. Choose small enough D that d~D, d<R. Thus every actual q=2ed is R-smooth and every supported m and retained prime n is a unit modulo q. In particular an induced character modulo q agrees with its primitive character **exactly on the support of α**, with no missing-nonunit error.

## 1. Log-sharp GRH bounds for the exact polynomial rough proxy

For a nonprincipal character χ of polynomial modulus and |v| of polynomial height, GRH gives the uniform log-weighted prime estimate

\[
 \sum_{p\le y}\chi(p)(\log p)p^{iv}\ll \sqrt y\,\log^C(q(y+|v|+2)).                \tag{1}
\]

For principal χ there is the usual main y^{1+iv}/(1+iv), with the same error. This is the strengthening of the R28 shifted-Perron estimate with no fixed y^ε loss. Indeed apply Perron to −L'/L(s−iv) at half-integer endpoints, shifting to Re(s)=1/2+1/log y (for bounded y use a direct estimate). On GRH the local partial-fraction formula has nontrivial zeros at distance ≥1/log y from this line. There are O(log(q(2+|Im s−v|))) such zeros in the unit-height local interval. Thus throughout the shift rectangle the logarithmic derivative is bounded by a fixed log power after subtracting the principal pole term. The standard truncated Perron error from coefficients bounded by log n, and horizontal terms, are negligible at truncation height > (y+q+|v|+2)^3; the vertical line gives sqrt y times a fixed log power. Imprimitive factors add O(log q), and prime powers of exponent ≥2 cost O(sqrt y log² y). This proves (1) with an absolute fixed log exponent. Partial summation is in the positive real weight after the time twist has already been inserted; it incurs no factor |v|.

For fixed t>0 and the actual test I_t, the finite Dirichlet polynomial of R28 has coefficients for m≤2U exactly χ(m)I_t(m): put K_t=floor(log(2U)/(tL)), and P_a(s)=sum_{x^t<p≤2U}χ(p)^a p^{-as}. Its expression is

\[
 F_t(s)=\sum_{0\le k\le K_t}\sum_{\sum a c_a=k}
                  \prod_{a\ge1}\frac{P_a(s)^{c_a}}{a^{c_a}c_a!}.     \tag{2}
\]

This is the finite cycle-index expansion of the Euler product in its prime-multiplicity variable; it counts repeated primes exactly. For Re(s)≥1/2, nonprincipal χ gives P_1(s)≪L^C at polynomial heights by (1) and real partial summation; the integral at the critical line pays only O(log x). For a≥2 the absolute bound follows already from the prime sum with exponent a/2≥1, hence is O(H+1) for H=log L, including when χ^a is principal. Since K_t is bounded by a fixed integer, (2) is bounded by a fixed log power on this entire strip up to polynomial height. The polynomial is finite and entire. Truncated Perron from Re=1+1/log U to Re=1/2, with the usual 1/s factor and polynomial truncation height chosen large enough, therefore gives, uniformly on any subinterval J⊂[U,2U] and at all polynomial heights,

\[
 \left|\sum_{m\in J} I_t(m)\chi(m)m^{iv}\right|\ll_{t} \sqrt U\, L^{C_t}
                         \quad(\chi\ne1).                         \tag{3}
\]

In particular no U^ε loss and no short-sieve approximation of I_t is needed. The same is true for the prime indicator directly from (1).

**Cell coefficient variation, independent of the prescribed precision.** In the fixed-power redesign one can avoid losing L^S when applying (3) to the proxy ratio c_K. This follows by a direct power-accurate unweighted count on *all* subintervals: for J⊂[U,2U],

\[
 \#\{m\in J:I_t(m)=1\}=\frac1L\int_J D_t(\log u/L)\,du
                           +O_t(U x^{-t/2}L^{C_t}),                 \tag{4}
\]

where D_t is the same ordinary finite prime-count density as in the source. Here t and the compact height range are fixed. To prove (4), remove tuples containing repeated primes; the number of integers divisible by p² for p>x^t is O(U x^{-t}), and the fixed ordered multiplicity costs at most K_t!. Count each remaining k-tuple of distinct primes with factor 1/k!, k≤K_t. In each count replace the prime counting measure by du/log u one coordinate at a time, using the GRH PNT with a square-root log-power error from (1). With the other coordinates fixed to product a, the interval for the remaining prime has endpoint at most 2U/a, and there is no contribution unless a≤2U/x^t. Its error is ≪sqrt(U/a) L^C. This also bounds the error from replacing one coordinate when some of the others are already integrated: use a^{-1/2}≤(2U/x^t)^{1/2}/a, and the bounded harmonic prime sums/integrals (each coordinate lies between x^t and 2U). Thus summing or integrating the errors costs ≪U x^{-t/2} L^C. For the all-continuous term, set all but one variable to x^{s_i}; changing the last variable to the product u yields precisely the density D_t(log u/L)/L, with its usual fixed finite simplex integrals. This proves (4), including intervals shorter than a cell. The prime k=1 term is included; the discarded repeated continuous product sets have no singular mass.

On our compact height range w>t, D_t(w) is Lipschitz with a fixed constant: each fixed simplex integral has bounded integrand and first derivative in w away from the vanishing denominator (all s_i≥t and the last variable≥t), and changes in the simplex boundary have volume O(|Δw|). New k-term thresholds are continuous. Also D_σ(w)≥1/w. Thus r(u)=D_γ(log u/L)/D_σ(log u/L) has sup norm and dyadic total variation bounded uniformly, with variation O_{σ,γ}(1/L). For a full cell of width Δ=L^{-S}, its denominator count is ≫UΔ/L by (4). Its exact coefficient therefore differs from r at the cell center by

\[
               O_{σ,γ}(\Delta/L)+O_{σ,γ}(x^{-\sigma/2}L^{S+C}).       \tag{5}
\]

Summing the bounds on consecutive coefficient differences over O(L^S) cells gives total variation O_{σ,γ}(1/L)+o(1), because S is fixed before x→∞. In particular sup(c_K)+TV(c_K)≪1 uniformly for all such precision choices, with the threshold in x allowed to depend on S. This proves by partial summation from (3) that the **actual** α satisfies

\[
 \boxed{\quad|\sum_{m\in J}\alpha_m\chi(m)m^{iv}|
              \ll_{σ,γ}\sqrt U\,L^{C_{σ,γ}}\quad(\chi\ne1),\ }     \tag{6}
\]

where the log exponent does not grow with the cell precision. The principal low-height arbitrary-log discrepancy still uses the exact cell means and its precision chosen afterwards, as in R30. This section does not require that the principal discrepancy at intermediate Mellin heights improve with a single fixed cell precision.

At v=0 character orthogonality consequently gives arbitrary log-accurate relative AP discrepancy when q≤sqrt U/L^B with B sufficiently large for the desired accuracy: the principal contribution is U L^{-A}/φ(q), and all the other terms together are O(sqrt U L^{C_{σ,γ}}). For R-smooth q no nonunit correction occurs for α. For polynomial q in general it costs at most O(U x^{-σ}L+L) terms since supported m is R-rough. This last correction is used for principal terms only, not to claim log-sharp nonprincipal control on an arbitrary modified proxy; (6) already holds for every genuine imprimitive character.

## 2. Larger actual character truncation at log margins on the prime-n cohort

Use the exact weighted-AP interpolation (R30 `actual-column-low-conductor-frame.md`) and unit character decomposition of each original pre-Fourier column c=(d,e,n), q=2ed. Here we keep **only actual prime n** in the small-prime bin of the lower-middle extraction, rather than unnecessarily enlarging the Gram test to all integers n. The first Cauchy inequality is valid on exactly that smaller index set. The original weights can still vary arbitrarily at the O(L^C) progression points; their exact DFT interpolation is used. Low conductor χ means cond(χ)≤T.

For each fixed d,e the coefficients A_χ of the n-character polynomial, at each of the at most a log power of interpolation frequencies, are bounded by sqrt U L^C for nonprincipal χ by (6), using partial summation for those smooth phases (total variation a log power). The principal coefficient is U L^{-A} to any fixed accuracy. In the Gram over the actual prime n interval, nonprincipal products χ barψ have prime sum ≪sqrt V L^C by (1), while the diagonal is O(V). Thus in R30's estimate one can replace the off-diagonal Gram bound sqrt V x^ε by sqrt V L^C. The full-residue enlargement still gives the alternative Gram bound φ(q), since V<q in the strictly unbalanced range.

All remaining divisor factors can be paid by fixed log powers in the aggregate. In fact the allocated e has only O(H) actual ordinary prime occurrences, so τ(e)≤2^{Ω(e)}≤L^{C_0}, with fixed geometry. Hence τ(q)≤L^{C_0}τ(d), and the number of characters cond≤T is ≤T L^{C_0}τ(d). In the compressed vector b_d=(I−C_d)α one can also keep log precision: as in R30 the periodic approximation to C_dα costs O(d) in ℓ¹, and its nonprincipal mod-d Fourier coefficients are O(U^{-1/2}L^C) by (6), with principal coefficient L^{-A}. Use ordinary Pólya--Vinogradov for the nonprincipal products with a q-character, paying sqrt q τ(q)L^C≤sqrt U τ(d)L^C plus the log-power phase variation. When d≤U^{1/2−δ_0} for fixed δ_0>0, their coefficient ℓ¹ sum remains log-bounded; the unique potential principal product uses the small coefficient as in R30. Thus b_d has the same bound (6) with at most a further fixed factor τ(d), and retains the principal arbitrary-log discrepancy. The standard fixed divisor moment sums ∑_{d~D}τ(d)^j≪D L^{C_j} absorb every such fixed factor. In particular it is not necessary to invoke a worst-case x^ε estimate for the conductor multiplicity.

Repeating R30's genuine inverse-n Gram estimate with these bounds gives, for the actual weighted low-conductor frame on prime n (and its centered version),

\[
 \sum_{d,e,n\ {\rm prime}}|\langle\alpha,W_{\le T,(d,e,n)}\rangle|^2
 \ll_A UV L^{-A}+L^C\min\{TV+T^2\sqrt V,UT\},                    \tag{7}
\]

with a fixed C once the geometry, allocation and required cell precision are fixed; the nonprincipal C need not increase with the latter precision by Section 1. One obtains this exactly as in R30: for fixed d,e, Cauchy over the log-power DFT frequencies first, then the character Gram bound V+N_T sqrt V L^C or φ(q), times φ(q)^{-2}∑|Aχ|² with ∑|Aχ|²≪N_T U L^Cτ(d)^2. Sum over e (O(E)) and the d dyad, using the divisor moments above. The principal term is paid before this Gram bound. Consequently the genuinely controlled conductors extend to

\[
             T\le \max\{V,\sqrt U V^{1/4}\}/L^{B},                \tag{8}
\]

where B is taken sufficiently large after the fixed parameters and desired log accuracy. This removes the old fixed **power margin**, although the large-conductor gap remains. The trace estimate improves in the same way to ≪VT L^C, by the full-period orthogonality of the truncated unit-character indicators. Thus R30's regularized projection and removal from the actual quadratic form apply at (8) as well. The proof uses the true n-prime cohort, not a generic subset of n. It does not control all characters of conductor on the natural modulus scale q≈U/L^{O(1)}.

## 3. A positive divisor switch retaining the entire original h weight

Consider a separated branch of the actual adaptive Type II bilinear sum, before any Cauchy expansion,

\[
 B_d=\sum_{mn=2eh+1\atop d\mid mn+2}\alpha_m\beta_n a_e(e)a_h(h),   \tag{9}
\]

with original m,n ranges, d~D, E L^{-C_s}≤e≤E, E=U/(D L^K), and the original complete h weight a_h (ordinary prime slots, all group marks, damping, parity and phases) kept unchanged. In particular |a_h(h)|≤L^C τ(h_*) as in the source, so on the automatically compatible h range h≈VD L^{O(K+C_s)} its reciprocal absolute mass is bounded by a fixed log power. The same result holds for any such a_h and bounded β_n, including the prime-n cohort. We restrict **only the e coefficient** to the following actual divisor-pin class:

\[
 a_e(e)=\sum_{P\mid e,\ P\le P_{\max}}\lambda_P f_P(e/E),\qquad
       \sum_P |\lambda_P|/P\le L^C,\quad
       ||f_P||_\infty+\operatorname{Var} f_P\le L^C.              \tag{10}
\]

The P are R-smooth. This permits actual fixed lists of prime-slot pins in selected ordinary bands (including repeats with their powers), with arbitrary bounded coefficients on the pinned tuples. Their harmonic mass is bounded by the product of the reciprocal prime sums. It also permits any bounded finite low divisibility cylinder C(gcd(e,B_0)) with B_0 R-smooth and subpower: expand it by Möbius inversion in P|e, P|B_0, and use ∑_{P|B_0}τ(P)/P≤∏_{p|B_0}(1−1/p)^{-2}≪L^C. Smooth cutoffs and the original fixed-log-height phases are allowed in f_P. The original fixed subgroup weight stays entirely on h, not on e.

For fixed c>0 assume

\[
                          V D^2 P_{\max}\le \sqrt U\,x^{-c}.      \tag{11}
\]

Log powers from the allocation may be absorbed by decreasing c. Then the **actual** masked comparison with (10) satisfies

\[
                     \boxed{\quad\sum_{d\asymp D}|B_d|
                                  \ll_A UV L^{-A}.\quad}         \tag{12}
\]

To prove this, fix actual n,h and a pin P. From mn=2eh+1 and P|e we obtain mn≡1 mod 2hP; from the second mask mn≡−2 mod d. On a genuine row d is coprime to hP, since d|2eh+3 and (d,6)=1, and n is a unit modulo 2hPd. Otherwise this pin has no row. The two conditions impose exactly one **unit** class on m modulo 2hPd. Conversely on this class the reconstructed e=(mn−1)/(2h) is an integer divisible by P, satisfies the original two arithmetic conditions, and is unique. Its allowed range translates to an interval in m, so there is no lost multiplicity or independently sampled factor. The extra restrictions in (10) are the weights f_P(e/E), whose variation in this m interval is bounded by the same log power by monotonicity of e in m. All h restrictions and coefficients are evaluated at the original fixed h. The modulus 2hPd is at most sqrt U x^{-c/2} by (11). The relative AP discrepancy following (6), partial summation, and the prescribed high enough cell precision therefore bound the m sum by O_A(U/(hPd)L^{-A}). This holds also if an incidence progression truncates either original endpoint cell.

Summing over n of length O(V), then the true h weights (reciprocal mass L^C) and pin coefficients (reciprocal mass L^C), gives |B_d|≪_A UV/d L^{-A}. The d dyad has ∑1/d≪1. This proves (12) at independent chosen log accuracy. It is a direct switch of a large e-modulus column to an actual small h-modulus progression, avoiding high-character cancellation in a column altogether. For n=x^{γ+o(1)}, m=x^{1−γ+o(1)}, d=x^θ, the positive-power pin budget in (11) is any exponent strictly below (1−3γ)/2−2θ. This is nonempty in the fixed strict lower middle γ<1/3 when θ is sufficiently small. Increasing the original r_0 after choosing σ allows some actual e ordinary-slot primes to fit within it. There is no inference at the boundary γ=1/3 without a separate log-height analysis.

## Scope and remaining issue

The log-sharp estimates rely on fixed polynomial roughness, bounded prime multiplicity and the true prime n cohort. They do not claim the ordinary character sum at the critical square-root scale with a fixed log power for arbitrary integer n. The exact switch (12) works with the whole original h factor condition, while retaining true prescribed e pins or low cylinders. It does not require (or conclude) that all original e weights lie in (10): the actual product of all allocated ordinary slots can have size e≈U/(D L^K), far exceeding the allowed P_max. Full R-smoothness by itself is not equivalent to a low divisor-pin polynomial at this level. Likewise q being R-smooth does not make its high primitive conductors vanish: only ≤Tτ(q) of φ(q) characters have conductor ≤T, so most can be high once T is below q by a fixed power. Neither residue-constant removal nor the improved cutoff (8) supplies the missing actual high-conductor weighted projection for those remaining e-slot restrictions. No full masked Type II, polynomial second-neighbor roughness or twin-prime lower bound is claimed.
