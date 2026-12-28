# R33: common phase compression, actual sparse high-conductor modes, and the K-sensitive frame budget

This is a partial analysis of the genuine pre-Fourier masked matrix and the positive exceptional space of R32. All row labels, allocation weights and prime n indices are those of the original adaptive comparison in [OpenAI #011 §5](https://github.com/openai/math/tree/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Prime-Predecessors-with-an-Even-Number-of-Prime-Factors-September-17-2026/build/sections). The analytic input is the **fixed-power rough proxy** and log-sharp Dirichlet GRH bounds of R31, including that for every nonprincipal character the true weighted interval Mellin sum is O(√U L^C) uniformly up to polynomial conductor and height, with C independent of the cell precision. All supported m are R-rough for R=x^σ; the actual q=2ed are R-smooth; n in this application is an actual prime >R. Thus induced and primitive characters agree exactly on the supported m and n. No assertion is made about generic arbitrary low-rank spaces or about the entire R32 positive exceptional space.

Keep U,V positive-power scales with UV≈x, U/V≥x^κ, D≪x^θ, E=U/(D L^K), and real e∈[E L^{-C_s},E] with C_s fixed independently of K. As in R32, fix the geometry and its coefficient bounds first, then K as an arbitrarily large but fixed constant. There are O(U/L^K) possible (d,e) pairs, q≈U/L^{K+O(1)} and each actual AP column has S=O(L^{K+C_s}) possible m points. Their short AP grid arises from mn≡1 mod 2e and mn≡−2 mod d, giving a(n)=c_{e,d}n^{-1} mod q, exactly as in R30. Denote I the full common m-dyad; we may use integer left endpoint u_0 and integer length N=U+O(1) for its integer points. Write t_m=(m−u_0)/N, so 0≤t_m<1, and e(t)=exp(2πit). Small log losses below may depend on desired precisions, but those marked independent of K really do not depend on the arbitrary large fixed allocation exponent. All results here test the original actual α.

## 1. Mellin-Bessel energy for the entire log-power phase grid

For a nonprincipal character χ of polynomial conductor let a_m be either I_σ(m)χ(m) or the actual α_mχ(m), with the actual interval restriction retained. Optionally include a real smooth cutoff of bounded log-power variation. Let λ_ℓ be any O(M) real frequencies of modulus ≤C M, with fixed positive separation, where 1≤M≤x^C for a fixed C (in the fixed-allocation application below M is a fixed log power). Then

\[
 \boxed{\ \sum_\ell\left|\sum_{m\in I}a_m e(\lambda_\ell t_m)\right|^2
                   \ll U M L^C .\ }                              \tag{1}
\]

Here C in the no-extra-cutoff case is independent of M's fixed log exponent and of K. With a cutoff of bounded total variation independent of K the same is true. This improves summing pointwise additive estimates obtained by partial summation, which introduces extra powers of M.

For proof, set P(v)=sum_m a_m(m/U)^{iv}. Choose a fixed smooth bump ρ(y) on a positive compact interval, equal to one for m/U∈I/U. In log coordinates the test functions are K_ℓ(u)=ρ(e^u)e(λ_ℓ(Ue^u−u_0)/N). Their synthesis operator from ℓ² to L²(du) has bounded norm by its Gram row sum: the entries are Fourier transforms of the fixed smooth physical measure |ρ(y)|²dy/y at separated frequencies (scaled by the uniformly bounded U/N), hence decay as O((1+|λ_ℓ−λ_j|)^{-2}). The same bound for the analysis Fourier-transform operator follows by Plancherel. In the exact Mellin representation A_ℓ=(2π)^{-1}∫ P(v) K̂_ℓ(v)dv (up to a harmless sign convention), restrict first to |v|≤C_0 M where C_0 is a sufficiently large fixed constant. Bessel and the R31 log-sharp bound give ∑|A_ℓ^{central}|²≪∫_{|v|≤C_0M}|P(v)|²dv≪UM L^C. On |v|>C_0M the phase of the Fourier transform has derivative comparable to |v|, and higher derivatives O_j(M)≪_j|v|. Repeated integration by parts thus gives |K̂_ℓ(v)|≪_J(1+|v|)^{-J}, uniformly in M and ℓ. Use the same GRH bound up to polynomial height and the trivial |P(v)|≤U L^C thereafter, with J large fixed. Summing these tails in ℓ pays O(UM L^C). This proves (1). Inserting the real cutoff into a_m via partial summation uses its bounded variation, not differentiation of the oscillatory test.

For the principal character with a_m=α_m, the same proof gives ∑_ℓ|A_ℓ|²≪_A U² L^{-A}, at any fixed log accuracy A, by choosing the cell precision after the log-power range M and a larger fixed-log-height cutoff. On this extended central range use the actual full-cell cancellation; outside it use the trivial Mellin bound and the rapidly decaying Fourier tail. No all-intermediate-height principal improvement at a single fixed cell precision is assumed. The nonprincipal exponent in (1) stays fixed when that precision is increased, by the variation estimate of R31.

## 2. Tracking K in the actual low-conductor frame bound

Use the exact DFT of R30 on the full AP grid of a column, including zeros of the real weight: its interpolation is g_c(m)=sum_{ℓ<S}b_{c,ℓ}e(ℓ m/(qS)), where S denotes the number of grid points (one of two adjacent integers depending on the class). The DFT is normalized so that

\[
                  \sum_{\ell<S}|b_{c,\ell}|^2
                     =S^{-1}\sum_{m\equiv a_c(q),m\in I}|W_c(m)|^2
                     \le L^{C_0}.                               \tag{2}
\]

Here C_0 is independent of K, because the actual slot allocation partitions a fixed geometry's bounded weight. The DFT frequencies relative to t_m are separated by N/(qS)≈1; their common initial phase is harmless. Thus (1) applies to the entire grid, with M≈S, not just to one frequency. For every nonprincipal unit character modulo q,

\[
 \sum_{\ell<S}|A_\chi(\ell)|^2\ll U S L^C,\qquad
    A_\chi(\ell)=\sum_{m\in I}\overline{\alpha_m}\chi(m)e(\ell m/(qS)),           \tag{3}
\]

with C independent of K. The principal grid energy is U² L^{-A'} at any specified A' with the cell precision chosen afterwards.

The exact low-conductor column component of R30 is W_{≤T,c}=g_c·φ(q)^{-1}sum_{χ mod q, cond≤T}barχ(a_c)χ(m). Fix d,e. The inverse-class condition (1) of R30 gives barχ(a_c)=barχ(c_{e,d})χ(n). By (2), Cauchy in ℓ costs only L^{C_0} times the sum of squares of the corresponding character polynomials in n, with at most two S values. On the actual prime n interval the nonprincipal character Gram has norm at most O(V+N_T(q)√V L^C) using R31's log-sharp GRH prime sum; N_T(q)≤Tτ(q), and the principal term is paid separately from its already small energy. The full-period orthogonality alternative is again ≤φ(q) since V<q. With (3) the fixed-(d,e) bound for the nonprincipal part is therefore

\[
 \ll L^C\frac{N_T(q) U S}{\varphi(q)^2}
                 \min\{V+N_T(q)\sqrt V L^C,\ \varphi(q)\}.        \tag{4}
\]

This argument uses the actual n-prime cohort, not a putative arbitrary sparse n set. In (4), S≤L^{K+C_s}, φ(q)^{-1}≪S L^C/U, and τ(q)≤L^C τ(d) because the genuine e uses O(log L) ordinary prime occurrences. Average the fixed moments of τ(d) across d and count the actual e range O(U/(D L^K)). With the principal term included, this proves the precise aggregate estimate

\[
 \boxed{\ \sum_{d,e,n\ {\rm prime}}|\langle\alpha,W_{\le T,c}\rangle|^2
 \ll_A UV L^{K-A}+L^C\min\{L^{2K}(TV+T^2\sqrt V),\ L^K UT\}.\ }    \tag{5}
\]

The C in (5) is independent of K and of the principal precision choice. This is an improvement in the relevant K budget, not an estimate on all high conductors. At the actual R32 Cauchy error scale UV L^{K-A}, the full-residue branch allows

\[
              T\le V/L^{A+C'},\quad\text{independently of }K,       \tag{6}
\]

and the prime-Gram branch allows T≤√U V^{1/4}/L^{(K+A+C')/2}, with a fixed C' enlarged as necessary. The remaining first term TV in this branch is negligible at these power scales. This keeps the advantage of choosing a large fixed K in the R32 positive-rank reduction; it is sharper than an undetermined precision loss L^{O(K)} on all terms.

The low-column trace still has an easy power-small bound in these ranges: use sup|g_c|²≤S L^{C_0} from (2), and exact per-q period identity sum_{m mod q}|c^{≤T}_{q,a}(m)|²=N_T(q)/φ(q). Summing over real columns yields trace F_T≪VT L^{2K+C}. Since T is below U by a fixed power, this is power-small relative to UV for fixed K. Together with (5), the original Schur bound ∑||W_d^*α||²≪UV L^{K+C}, and Frobenius control of the diagonal/cross differences, this removes the same low-conductor component and cross terms from the actual aggregate signed Cauchy quadratic, to error UV L^{K-A} (increase A in (5) before applying Cauchy). The residue-constant correction taking this actual quadratic to α*H_Σα is already small at the same scale by R32 §5. We **do not** assume the centered vector b_d has the R31 log-sharp nonprincipal bound at arbitrary polynomial Mellin height; that is unnecessary for this quadratic removal.

## 3. A genuine common phase dictionary for the actual short AP columns

There is also an exact-accuracy compression of all the n-dependent short-grid frequencies into a common finite phase family, as opposed to treating close rational frequencies as independent modes. In t_m coordinates the frequencies are λ_ℓ=ℓ N/(qS). Since qS=N+O(q), each λ_ℓ=ℓ+O(1) for 0≤ℓ<S. This observation by itself gives a Taylor polynomial times the common exponentials, but we give a common *integer-frequency* dictionary to avoid an ill-conditioned union of nearly coinciding modulations.

Discard only the two endpoint strips of each dyad in the test α, with smooth cutoff ρ_1(t) supported in [δ,1−δ], equal to one on [2δ,1−2δ], δ=L^{-B_0}. Here choose B_0 sufficiently large independently of K after the desired Cauchy accuracy. The discarded squared norm is O(Uδ+1); the actual Gram/offdiagonal operator norm ≤V L^{K+C} makes its quadratic error O(UV L^{K+C-B_0/2}), negligible at the required relative log level. Multiplying α by ρ_1 has bounded total variation cost in the analytic interval estimates. This is a controlled endpoint removal, not a replacement of prime labels by new sampled values.

Choose a second smooth cutoff ρ_2 equal to one on the support of ρ_1 and zero near 0,1, with derivatives O_j(δ^{-j}). Extend ρ_2(t)g_c(u_0+Nt) periodically. Each g_c is its exact original grid interpolation, so the Fourier coefficients of the periodic extension are finite sums involving λ_ℓ. Integration by parts gives, for integer frequencies j beyond twice the largest λ_ℓ, an upper bound L^C sqrt S δ^{-r}(1+|j|)^{-r} for every fixed r, using (2). Hence the truncation to integers |j|≤M_0, where

\[
                    M_0=O(L^{K+C_s}+L^{C(B_0,A)}),                \tag{7}
\]

can approximate every actual g_c uniformly to arbitrary L^{-A'} on the interior, by choosing the second fixed exponent and r sufficiently large. More explicitly take M_0≥2 max λ_ℓ plus a log power at least δ^{-2}, and sum the tails; since sqrt S≪sqrt M_0, increasing r consumes only the surplus log powers. Thus every column on the test's support is approximated by its **same unit AP indicator** times a linear combination of the common phases e(j t_m), |j|≤M_0. The approximation maintains the real n-dependent weights to the chosen error.

The fact that some original AP points had zero weight does not create an uncontrolled error when approximating: each added error entry still lies in the original arithmetic AP. Even dropping all factor-profile constraints, the number of incidences over m,n,d,e in these APs is at most

\[
 \sum_{m\asymp U,n\asymp V}\tau((mn-1)/2)\tau(mn+2)\ll UV L^C    \tag{8}
\]

on the odd rows (or use τ(mn−1) as a majorant); collect mn and apply the fixed divisor moments. Therefore column Cauchy with S≤L^{K+C_s} bounds the **squared pairing error** on the actual bounded α cutoff by UV L^{K+C-2A'}. Its trace bound is even smaller. This suffices for the same quadratic Cauchy accuracy, without assuming a pointwise log bound on all artificially extended row degrees. No new residue-independent model of the actual arithmetic weights has been used.

On the R-rough ambient space \(\mathcal H_R=\ell^2\{m\in I:P^-(m)>R\}\) all q=2ed are R-smooth. Each unit-character expansion of a column therefore agrees exactly with its primitive-conductor expansion on this space. Consequently the approximated columns have a common dictionary of vectors

\[
                   v_{\chi,j}(m)=\chi(m)e(jt_m),                  \tag{9}
\]

where χ is a primitive character of R-smooth conductor dividing at least one actual q (any polynomial such conductor is permitted), and |j|≤M_0. This is a precise structured common family, not a claim that its full Gram is nonsingular or that an exceptional eigenspace uses only few such vectors.

## 4. Exact projection for selected genuine high-conductor modes of that dictionary

Let \(\mathcal C\) be any specified finite collection of **distinct primitive characters** of polynomial R-smooth conductors (possibly high; no low-conductor cutoff). Let M≥1 be a fixed log-power integer. On \(\mathcal H_R\), consider the actual subspace spanned by (9) for χ∈C and integers |j|≤M, and its true orthogonal projector P_{C,M}. Suppose

\[
                |\mathcal C|(2M+1)L^{C_1}\le\sqrt U               \tag{10}
\]

for a sufficiently large fixed C_1 depending only on the polynomial rough cutoff and the fixed comparison constants. Then

\[
 \boxed{\quad\|P_{\mathcal C,M}\alpha\|^2
            \ll_A |\mathcal C|(2M+1)L^C+U L^{-A}.\quad}           \tag{11}
\]

This holds also for the actual α endpoint cutoff just described. It is a projection bound on a specifically structured common family that may contain **high conductors**; it does not follow merely from the dimension of that family.

To prove the lower Gram bound, first fix χ. On the supported rows |χ(m)|=1, so the same-χ block of the character/phase Gram is exactly the rough indicator density against integer Fourier modes. R31's uniform interval estimate (4) gives, after partial summation,

\[
 \sum_{m\in I} I_\sigma(m)e((j-j')t_m)
 =L^{-1}\int_{u_0}^{u_0+N}D_\sigma(\log y/L)
             e((j-j')(y-u_0)/N)\,dy
       +O(U x^{-\sigma/2} L^C(1+M)).                              \tag{12}
\]

The matrix of the displayed integrals has eigenvalues ≥c U/L: the density D_σ is bounded below on the fixed height range, and the integer modes are exactly orthogonal on the interval of length N. The error operator norm per block is O(U x^{-σ/2} L^C (1+M)^2)=o(U/L), because M is log-power sized. Thus no near-coincident-phase lower bound is assumed within a block.

For distinct primitive χ,ψ, their product character on the common unit group is nonprincipal: otherwise their induced characters on the lcm modulus would agree, contradicting uniqueness of the primitive conductor/character. All the R-rough rows are units there. The off-diagonal block entries are the Toeplitz coefficients B_{j-j'}=sum_{m∈I} I_σ(m)χ(m)barψ(m)e((j-j')t_m). By (1), sum_{|k|≤2M}|B_k|²≪UM L^C. The block operator norm is ≤sum_{|k|≤2M}|B_k|≪sqrt U M L^C. Summing over the other blocks, condition (10) makes their total norm smaller than half the diagonal lower bound cU/L. Therefore the full dictionary Gram is bounded below by c' U/L.

Finally (1) for α gives sum_{|j|≤M}|⟨α,v_{χ,j}⟩|²≪UM L^C for each nonprincipal χ (also for any high conductor in the family). For χ=1 the principal grid energy is U² L^{-A'} at the chosen cell precision. The elementary projection formula for a synthesis matrix with Gram ≥c'U/L bounds the squared projection norm by L/(c'U) times the sum of these squared correlations. This proves (11) after increasing the prior log accuracy. In particular one can choose a large prescribed fixed accuracy with R31's exact fixed-power proxy; the analytic exponents for the nonprincipal tests do not increase as its cell precision is refined.

## Scope: why the R32 rank gain still needs a structural theorem

If one could show that the actual R32 positive exceptional spectrum is captured (to a sufficient weighted accuracy) by a selected collection of common primitive/phase modes satisfying (10), (11) would indeed control its contribution. This would be most useful when that space's reduced rank also allowed the log-power modulation count M_0. But neither the positive cubic rank bound nor our phase compression proves such a sparse character representation. Even a single unit AP indicator has, on a full unit period, the orthogonal character expansion with a nonzero coefficient for **every** character modulo q. Its one-dimensional span alone is not evidence of sparse character support; restricting to the actual rough interval does not supply such evidence either. Formula (9) identifies a common dictionary for the approximate actual columns, whose full collection is much larger than a family satisfying (10). A selected sparse family may contain high conductors, and (11) genuinely controls it; this is not a warrant to select only as many characters as the rank of an unknown eigenbasis.

Thus the positive conclusions are the K-sensitive low-conductor quadratic removal (5),(6), the common actual phase compression (7),(8), and the true orthogonal projection estimate (11) for specifically structured selected high-conductor modes. The full high-conductor exceptional projection of H_Σ, masked Type II, polynomial second-neighbor roughness and twin-prime infinitude remain unproved.
