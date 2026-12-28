# R37: branch-weighted complementary blocks and the exact remaining top moment

This supplements R36's `small-complementary-conductor-blocks.md` in the **natural physical normalization** of `branch-weighted-macro-localization.md`. It treats the complementary-divisor blocks only and does not duplicate the full low/intermediate-conductor proof. All matrices are the actual original weighted allocation, restricted to the compatible R31 fixed-power rough row support and true prime n cohort. No independence of character coefficients on those rows is assumed. We use the R36 natural row/column bounds as inputs; the operator inequalities below require no new prime distribution theorem.

Let UV≈x, L=log x, S=x^ε be the original physical polynomial slack, E=U/(DS), d~D, q=2ed≈U/(S L^{O(1)}). Write k=2 for the ordinary macro-localized physical matrix, and k=3 when it additionally includes the genuine positive-power roughness mask on N₂=mn+2. Do not mix this normalization with the earlier R35 k=1 one. R36 gives the positive column weight

\[
 c_{d,e}=\frac{B_e}{de}\left(\frac d{\varphi(d)}\right)^{C_0},               \tag{1}
\]

where B_e is the actual low-band continuation's harmonic branch mass, and B_e=0 means the column is genuinely zero and can be omitted. Let W̃_c=W_c/√c_{d,e}, with c=(d,e,n) denoting the actual column; we keep the letter c_{d,e} for its scalar. The two actual row/column upper sieves imply

\[
 \begin{split}
 \sum_m |W_{d;m,(e,n)}|&\ll c_{d,e}\frac{UH_P}{L^k},\\
 \sum_{e,n}|W_{d;m,(e,n)}|&\ll\frac1d\left(\frac d{\varphi(d)}\right)^{C_0}
                                      \frac{V H_QH_P}{L^k}.
 \end{split}                                                               \tag{2}
\]

Their absolute weights and the original group/ordinary profile factors are H_P,H_Q as in R36. Put \(T_*=UV H_QH_P^2/L^{2k}\). Weighted Schur gives ||W̃_d||²≪T_* d^{-1}(d/φ(d))^{C_0}, hence sum_d||W̃_d||²≪T_*; the first Cauchy factor is ≪V H_Q/L. The desired natural per-factor-dyad comparison scale is \(M_*=UV H_QH_P/L^{k+1}\). All H factors and reciprocals needed below are bounded by fixed log powers after the geometry is fixed. We keep the genuine actual proxy norm ||α||²≪U/L. The use of a fixed extra factor (d/φ(d))^{C_0} is immaterial to the divisor-count bounds of R34–36.

## 1. Weighted versions of the complementary-divisor operator bounds

On its actual AP grid of length S_c, W̃_c has exact DFT extension g̃_c. The coefficient normalization is crucial: by (2) and the fixed log-power sup norm of the physical W,

\[
 \sum_{\ell<S_c}|\widetilde b_{c,\ell}|^2
   =S_c^{-1}\sum_m|W_c(m)|^2/c_{d,e}
   \ll (U/S)L^C .                                                           \tag{3}
\]

Here S_c≥cS for an absolute positive c, and the actual α range and zero rows are retained on the full AP grid. This is the tensor/R37 exact Parseval observation; no x^κ loss from a pointwise inverse bound on B_e is needed. Taylor common phase interpolation as in R34 now has exactly the same upper synthesis map A_f and its coefficient-map squared norm multiplied by at most (U/S)L^C. The uniform approximation error remains power-small, since the scaled coefficient bound is still only polynomial in x. None of these statements replaces the actual W weights by average values.

For f>V define the complementary divisor b=q/f, keeping only actual primitive characters of that f at the corresponding column. The exact formula for the dense component is

\[
 \widetilde W^{[b]}_c(m)=1_{b\mid q,\ q/b>V}\frac{\widetilde g_c(m)}{\varphi(q)}
       \sum_{\chi\bmod f}^{\rm primitive}\overline\chi(c_s)\chi(n)\chi(m),
 \quad f=q/b,\quad s=(f,d)=d/(d,b),                                         \tag{4}
\]

where c_s≡−2 mod s, 1 mod f/s, as in R34. All row m and true n are units for q. At fixed b and f, q=bf is fixed. There are at most τ(q) choices of (d,e) overall and e is unique at fixed d. The actual R36 coefficient-map estimate at fixed f, previously O(S/(Ub)) in squared norm, is now O(L^C/b) by (3). For a fixed b these maps stack over f without extra column multiplicity since each column has exactly one f=q/b. At fixed d the type s=d/(d,b) is fixed, and the joint synthesis of the possible f≈U/(Sb) has pairwise lcm bound F²/s, as proved in R36. Hence the joint synthesis bound is O((U+U²/(S b² s))L^C). Combining proves

\[
                   \|\widetilde W^{[b]}_d\|^2
                        \ll L^C\left(\frac Ub+\frac{U^2}{S b^3 s}\right).     \tag{5}
\]

Similarly without fixing d the upper bound is O(L^C(U/b+U²/(S b³))). Averaging (d,b)/d over d~D costs O(τ(b)), log-bounded when b divides an actual retained q after the harmless R34 divisor-multiplicity trim. Thus the genuine weighted separate-d frame satisfies

\[
             \boxed{\ \sum_d\|\widetilde W^{[b]}_d\|^2
                \ll L^C\left(\frac{DU}{b}+\frac{U^2}{S b^3}\right).\ }       \tag{6}
\]

If a conductor family is absent its block is zero; no artificial column is added. For a selected set \(\mathcal B\) of complements, one column meets at most τ(q) of the blocks, so Cauchy at the actual column gives the sum version of (6) with a fixed extra log power, **not** the square of the number of selected complements. Using (2), this also removes the same selected family from the weighted separately residue-compressed off-diagonal Gram, at operator cost

\[
 O\left(T_*^{1/2}\left(\sum_d\|\widetilde W_{\mathcal B,d}\|^2\right)^{1/2}
                 +\sum_d\|\widetilde W_{\mathcal B,d}\|^2\right).             \tag{7}
\]

The diagonal operation costs at most the corresponding Hermitian norm and the distinct unit-residue compressions are contractive; sum the d correction by Cauchy with the true per-d norm from (2). Thus the polynomial complement cutoff of R36 is unchanged by weighted normalization: the relevant two factors relative to \(T_*\), up to fixed log powers, are D/(Vb) and U/(VS b³). For a selected J_b-complement subset of a dyad b≈B, the same sufficient operator removal condition J_b≪VS B³/(U L^{B_1}) applies; if all included b≥B, use their inverse-cube tail. This is a uniform statement about selected real blocks, not a spectral rank claim or a random average over complements.

There is also a useful weighted **physical diagonal** estimate. For each c contributing to b the A_f upper synthesis norm squared is O(U L^C) (the f-height times phase-length fits within U up to logs). Its scaled coefficient column norm squared is ≤φ(f)φ(q)^{-2}(U/S)L^C≪ L^C/b. Hence ||W̃^[b]_c||²≪U L^C/b. There are at most O(UV/S) actual columns (using even all n is harmless). Consequently

\[
                 \operatorname{Tr}(\widetilde W^{[b]}\widetilde W^{[b]*})
                        \ll U^2 V L^C/(S b).                       \tag{8}
\]

For any retained complement sum use per-column Cauchy over its τ(q) terms and the harmonic sum over b; (8) is then ≪U² V L^C/S. In the actual polynomial-slack regime this is power-small relative to U T_*/L, even multiplied by arbitrary fixed log powers. Thus the physical m-diagonal need not obscure the signed energy target below. The assertion of power-smallness here is not for an arbitrary fixed-log slack.

## 2. Exact top-block moment at the natural normalization

For the top conductor b=2 (actual e,d are odd so q=2ed and f=ed), s=d, c_s≡1 mod e and −2 mod d. Primitive characters factor uniquely χ=χ_eχ_d with both components primitive. Therefore the coefficient for that top block uses exactly the phase \(\overline\chi_d(-2)\chi_e(n)\chi_d(n)\). This phase retains the same physical second mask; no artificial averaging over d-unit types is inserted.

For a fixed (d,e), split the n labels by the at most two possible short-grid lengths s_0=S_c. Use the exact DFT on that grid (including zero weights at its absent actual points), with initial phase absorbed into \(\widetilde b_{c,\ell}\). Define the actual discrepancy transforms

\[
 A_{\chi,\ell}^{(q,s_0)}=\sum_{m\in I}\overline{\alpha_m}\chi(m)e(\ell m/(q s_0)),\qquad
 Z_{c,\chi}=\sum_{\ell<s_0}\widetilde b_{c,\ell} A_{\chi,\ell}^{(q,s_0)}.       \tag{9}
\]

Their coefficient/phase conventions may all be conjugated simultaneously with no change to the squared energies. Because (9) is on a genuine column grid, A is independent of n inside each fixed d,e,s_0 group, but the actual DFT coefficients retain n-dependence from the true factor-slot and group-weight values. The **exact** top energy is

\[
 \mathcal E_2=\sum_{d,e,n}\frac1{\varphi(q)^2}
        \left|\sum_{\chi_e\bmod e,\ \chi_d\bmod d}^{\rm primitive}
           \overline\chi_d(-2)\chi_e(n)\chi_d(n)Z_{c,\chi_e\chi_d}\right|^2. \tag{10}
\]

Equivalently the precise new contracted correlation in each d,e,s_0 group is

\[
 \begin{split}
 \mathcal E_2
 =\sum_{d,e,s_0}\frac1{\varphi(q)^2}
     \sum_{\chi,\psi\bmod ed}^{\rm primitive}\overline\chi_d(-2)\psi_d(-2)
        \sum_{\ell,\ell'<s_0} A_{\chi,\ell}\overline{A_{\psi,\ell'}}
                  \mathcal M^{d,e,s_0}_{\chi,\psi;\ell,\ell'},\\
 \mathcal M^{d,e,s_0}_{\chi,\psi;\ell,\ell'}
       =\sum_{\substack{n\ {\rm actual\ prime}\\ S_c=s_0}}
           \widetilde b_{c,\ell}\overline{\widetilde b_{c,\ell'}}\,
                                   (\chi\overline\psi)(n).                    \tag{11}
 \end{split}
\]

This isolates the missing coefficient-map correlation. The R31 GRH prime sum under a nonprincipal character does not by itself bound the weighted prime-n Gram in (11) at the precision needed here, because the two actual DFT coefficients vary with n. Freezing them or sampling independently would change the candidate. It is not necessary to demand every entry of this Gram be arbitrarily small: the **contracted** expression (10),(11) is the relevant quantity.

In particular the χ=ψ term in (11), namely

\[
             \mathcal D_{\rm char}=\sum_c\frac1{\varphi(q)^2}
                                \sum_{\chi\ {\rm primitive}\ ed}|Z_{c,\chi}|^2, \tag{12}
\]

is not the physical m-diagonal removed in (8). Its arbitrary-log smallness has not been shown. A useful exact upper check, using (9), is

\[
 \sum_{\chi\bmod q}\sum_{\ell<s_0}|A_{\chi,\ell}|^2
                  \le 2\varphi(q)s_0\|\alpha\|^2 .                           \tag{13}
\]

Indeed use exact orthogonality on unit residues, and within each AP apply the length-s_0 DFT Parseval. Another AP may have s_0±1 points; in the s_0+1 case the two wraparound indices have combined squared modulus at most twice their separate squared moduli. Thus (13) includes all original actual range endpoints and zeros. Cauchy in (9) yields the corresponding bound

\[
 \mathcal D_{\rm char}\le2\|\alpha\|^2\sum_c\frac1{\varphi(q)}
                                      \sum_m|W_c(m)|^2/c_{d,e}.                \tag{14}
\]

This does not imply the missing arbitrary-log relative gain at the natural scale (2); in particular one must keep the true contracted off-diagonal character terms as well as (12), not discard (12) using the physical trace estimate. A proof of smallness of every off-diagonal χ,ψ term would not alone suffice without the corresponding character-diagonal budget or signed compensation.

## 3. Exact energy requirement for the actual kept residual, versus top alone

After any proved operator-small intermediate/complement removals, let \(\mathcal R\) denote the **kept** collection of components (generally including b=2 and other small b; a conductor selector inside a b-block is allowed). For each actual column c let \(\mathcal R_c\subset\{b:b\mid q_c\}\) be its set of retained components. Its weighted energy, retaining all mixed terms in the same column, is exactly

\[
 \boxed{\ \mathcal E_{\mathcal R}=\sum_{d,e,n}\frac1{\varphi(q)^2}
    \left|\sum_{b\in\mathcal R_c}\ \sum_{\chi\bmod q/b}^{\rm primitive}
          \overline\chi(c_{(q/b,d)})\chi(n)Z_{c,\chi}\right|^2 .\ }            \tag{15}
\]

We use the unit-residue convention of (4), including the actual q and type in each term. The removed blocks have squared operator norm arbitrarily log-small relative to T_*, hence their pairing errors squared are arbitrarily log-small relative to U T_*/L by ||α||²≪U/L. The low-conductor frame estimates that only control the pairing with this particular α may also be used to remove their test contributions to this precision. They do **not** imply an operator-small deletion. Thus, up to those controlled pairing errors, (15) is exactly the retained weighted Cauchy energy on the same actual proxy. Since

\[
             M_*^2/(VH_Q/L)=U T_*/L,
\]

its sufficient required bound for the intended L^{-J} improvement in the **signed** per-dyad comparison is

\[
                \boxed{\qquad\mathcal E_{\mathcal R}\ll_J
                                     U T_* L^{-1-2J}.\qquad}                  \tag{16}
\]

This is the minimal target in the weighted Gram route: it is not a necessary condition for the original signed bilinear sum itself, because Cauchy may lose information. If one wished merely for a particular small fixed improvement over M_* rather than an arbitrary log saving, adjust the constant in the analogous target at U T_*/L. The physical diagonal (8) is already negligible at either target for polynomial S.

Since the full weighted W̃ has norm squared O(T_*) from (2), its **entire kept residual** W̃_R after an operator-small deletion has squared norm O(T_*). For the following projector criterion keep any blocks removed only by test-specific estimates in the operator R (their tested contributions are already negligible), or independently establish the same residual norm bound. It does not follow merely from small pairings with α. A sufficient projector criterion on this full residual PSD Gram (or its corresponding centered off-diagonal form with the controlled corrections) is therefore

\[
          \|P_{\mathcal R,+}\alpha\|^2\ll U L^{-1-2J},\qquad
           \text{threshold }T_*L^{-A},\quad A>2J,                           \tag{17}
\]

using ||α||²≪U/L on the lower spectral part. This formula does not merge the older k=1 normalization with the current k=2,3 natural scales. The proof of (17) on the actual residual is still missing.

For the top block alone (10), its separately sufficient projector accuracy would instead be

\[
 \|P_{2,+}\alpha\|^2\ll \frac{U T_*}{\|K_2\|L^{1+2J}},\qquad
    K_2=\widetilde W^{[2]}\widetilde W^{[2]*},\quad
                  \text{threshold }T_*L^{-A}.                              \tag{18}
\]

Inserting the proved crude operator bound ||K_2||≪(U²/S)L^C from (5) gives the stronger sufficient condition

\[
                  \|P_{2,+}\alpha\|^2\ll
                            V S H_QH_P^2 L^{-2k-1-2J-C}.                    \tag{19}
\]

The operator bound T_* for the full kept residual is **not** automatically a bound for K_2 alone, since dense primitive components may cancel coherently with other retained b's. If independently all other kept blocks were removed in sufficiently small operator norm, then (10) would coincide with the full kept residual and (17) would apply to it; that removal has not been proved. Likewise establishing (10) alone with target (16) would not automatically imply (15) unless the other retained blocks or their cross terms were paid. This is the exact distinction between the individual top complement and the whole remaining signed problem.

The weighted complementary norms (5)–(8) and the exact moment equations (10)–(16) are the new R37 bookkeeping/finite comparison. The remaining contracted high-character correlations and the actual α projection on the positive exceptional spectrum are unresolved. No full masked Type II, polynomial second-neighbor roughness, or twin-prime lower bound has been proved.
