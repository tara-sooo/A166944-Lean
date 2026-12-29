# Bounded-fibre rational character norm removes the extra sqrt(p) loss from the genuine opposite-pin RAW dispersion

This sharpens `extra-true-opposite-pin-rational-row-character-dispersion.md` (SHA f3188bc7...) by using an exact finite Hilbert-space operator bound in the *whole normalized new-character average*, rather than a character-by-character Fourier L1 bound. It retains the original literal forward arithmetic identity, the actual nonunit removal and base free-product pullback estimate of that proof. The improvement requires no new Weil estimate: the 2-to-1 property of the rational map on the prime field and the exact last p-power permutation suffice. As before the result is a strict one-complete-side RAW comparison for an additional actual divisor pin on N2', not the full original signed deficit or a twin-prime theorem.

## 1. Exact finite rational-map covariance

Use the notation of the preceding extra N2' pin proof: m_0−m_1=2k e, m_1 h'=m_0 A r+k and m_1 N2'=2e m_0 A r+m_0+2m_1. The true fresh polynomial pin p|N2' on the reduced h-unit sector gives the r class whose new p-primary character in the m_0 variable is χ(f_a(m_0)),

                      f_a(x)=x(x−a)/(x+2a),  a=m_1.             (1)

All old determinant and d-pieces are separately retained, including χ_d(e); the genuinely new p exponent is v_p(m_1)+1 because p is disjoint from the other earlier target pin/cap factors. Nonunit source/row configurations and the original base pullback characters are handled exactly as in the preceding proof. Fix the other character components first; only the new p-primary family will be averaged in this lemma.

If p does not divide m_1, view f_a as a map from the allowed x∈F_p^×, x notin {a,−2a}, into F_p^×. For every y∈F_p^× its equation is

                    x²−(a+y)x−2ay=0 .                          (2)

Thus it has at most two preimages in the allowed unit set, uniformly in a≠0 and p>3. This gives a simple operator bound. On L²(U_p) with its uniform probability measure define

         (T_a g)(x)=1_allowed(x) g(f_a(x)).

Then

        ||T_a g||² = (1/(p−1)) sum_y #f_a^{-1}(y) |g(y)|²
                                     <=2 ||g||².              (3)

With the complete genuine multiplicative character Fourier basis of U_p, the matrix coefficients of T_a are exactly

       C_{χ,ψ}=(1/(p−1)) sum_{x allowed} χ(f_a(x)) overline{ψ(x)}.

The index transpose convention is irrelevant to singular values. Consequently ||C||_{2→2}<=sqrt 2, and the same bound holds for every restricted χ/ψ block or any one column. This is the precise normalized rational-character comparison needed below. The individual L1 <=sqrt p bound of the preceding note remains true but is unnecessary for the simultaneous average. In particular no Weil character estimate is used to obtain (3).

If p divides m_1 and s=v_p(m_1)>=1, the actual character is at p^(s+1). At any unit, as previously checked, f_a(x)≡x−3a modulo p^(s+1). This is a permutation of U_{p^(s+1)}, since translation by a multiple of p preserves units. Its pullback is unitary in the uniform measure. Moreover it acts as the identity on functions factoring through U_{p^s}, since 3a is divisible by p^s. That subspace and its orthogonal complement are invariant (unitarity and finite dimensions). The complement is exactly the span of characters with genuine new conductor p^(s+1). Therefore the new-character block Fourier matrix has operator norm one, and has **no connection to old characters**. This accounts for the actual extra exponent at p|m_1 without any primitive-character individual expansion or missing density factor.

## 2. Normalized simultaneous p-character averaging, with actual row classes

Work at fixed true m_1,p,d,A,D_g and other allowed selected low/ordinary factors, and fix the other actual CRT prime-power character components in the expansion of the free-product progression modulo M=M_0 p. Let n_p=φ(p) if p∤m_1, and n_p=φ(p^(s+1)) otherwise. This is the full genuine p-primary character count; its averaging factor is 1/n_p. The p-new chars are all nonprincipal in the first case and precisely the new complement in the second. The other character components still have their own normalized average, considered below. No unnormalized sum over these families is used.

Use exactly the original retained smooth Mellin separation of log m_0 and log r, including the actual e-dependent smooth allocation weights and the allowed subpower residue splits. At any fixed common retained frequencies define R_χ to be the genuinely nonprincipal free-source product character sum, with its fixed other CRT characters, actual unit masks, and known unit scalar factors from the congruence. By the real GRH product estimate

                      ||R||_2 <= sqrt(n_p R_f) x^o             (4)

on the new p-character set, even if the larger M exceeds sqrt(R_f). The source product estimate is the absolute square-root bound, not a relative AP estimate at M. Define A_ψ by summing the actual m_0 centered row with the old determinant-base character and ψ, and its prescribed e-residue phases. More explicitly for each compatible e mod d the literal row congruence is mod R_0 d and its verified subpower refinements; χ_d(e) and all known low phases are fixed in that class. Sum them with their actual weights. For a ψ with nonprincipal p-component that is fresh relative to the row-class moduli, all normalized row-class character twists are nonprincipal. R101 actual Wrough class Parseval bounds its row class ℓ² sum by Ux^o. At most d such e residue values occur at fixed m_1, and their sum costs sqrt(dU)x^o. Extra caps have only the explicitly allowed subpower costs. Consequently

                    ||A_nonpr||_2 <= sqrt(n_p d U) x^o .       (5)

When p|m_1 all relevant ψ belong to the new conductor complement in §1, and (5) applies to the entire required block. When p∤m_1, (5) applies to every nonprincipal ψ. The original actual row interval is common, and the smooth separation is the one verified in the preceding proof; no maximal estimate for arbitrary different intervals is asserted.

For fixed remaining CRT characters and retained smooth frequencies, the genuine summand across the new p-chars and row chars is their matrix pairing

             (1/n_p) sum_{χ new} R_χ sum_ψ C_{χ,ψ} A_ψ .        (6)

This identity follows directly by the finite character expansion of (1); the old d-phase is already in A_ψ and independent of the p-primary character. Known factors χ_p(-k/A) are unit scalars on the h-unit sector, absorbed into R_χ; orientation conjugations preserve norms. Crucially the same f_a occurs for all χ within this fixed actual m_1,p block, so an operator norm in (6) is legal, unlike a collection of independently chosen rational maps. The actual two-variable smooth product separation has coefficient L1 x^o and makes the row/product sums common across these characters at each retained pair of frequencies. Apply (3)--(5) and Cauchy in (6):

               |new-character, nonprincipal-row part|
                                <= sqrt(d U R_f) x^o.           (7)

The two sqrt(n_p) factors cancel the true normalized character average. This removes the preceding sqrt(p) loss from taking each χ individually, and has the **same** size as the extra ordinary target-slot estimate R104. If p|m_1 the invariant new-conductor complement ensures there is no output principal term in this block. It is essential that the original real p-character expansion is summed with its true common phases; (7) does not bound each individual p-character contribution by this smaller joint size.

### Principal output when p does not divide m_1

There remains the single ψ principal column of C. By (3) its ℓ² norm over new input χ is <=sqrt 2, independently of p. Therefore the normalized sum against R_χ in that column costs at most sqrt(R_f)/sqrt(p) x^o by (4). The genuinely centered principal row component is possible only when the remaining determinant-base characters take their uniquely cancellable components at every prime of m_1, as proved in the preceding N2' note. Their normalized fraction is <=1/φ(m_1) (row/e/class caps coprime to actual Wrough m_1), even if earlier P_h shares factors with m_1. For those remaining characters, A_princ has at most U η_x L^C/R_0 additional size from exact-cell centered principal weight with its literal unit correction, since its one principal class coefficient is divided by φ(R_0 d) and there are at most d compatible e classes. The nonprincipal part of A at ψ=1 is still <=sqrt(dU)x^o and can be included at the same bound (7). Thus after averaging the other CRT characters the exceptional principal output is at most

                         η_x sqrt(R_f) x^o/(R_0 sqrt p),        (8)

exactly the previous exceptional bound, obtained now without even using an individual Weil coefficient estimate. The unit correction in η_x is the true moving exact-cell one (intermediate W<p_0<x^c need not have fixed-power principal centering). The original fixed x-power gain below absorbs it with the precise reference. No principal exception is being dropped or replaced by zero.

## 3. Strict relative range and nonunit-sector accounting unchanged or improved

Compare (7) after summing the actual O(U) other rows m_1 and the true selected p-label band to the same reference mass U R_f/(R_0 φ(d)P_h p) per actual selected p. The new relative error is

                  J_* = R_0 d^(3/2) P_h P sqrt(U/R_f) x^o,      (9)

exactly the R104 extra-slot exponent. The exceptional (8) is relative <=η_x d P_h sqrt(P/R_f) x^o; this is at most J_* times η_x x^o/(R_0 sqrt(d P U)), which is harmless under its strict fixed-power gain. The old pullback characters factoring through M_0 have their exact extra density φ(M_0)/φ(M) and the verified base estimate, with the true p-unit row exclusions; their bound is unchanged. In particular we have not required p<U solely to pay (8).

The possible actual h-nonunit cases were explicitly counted in §5 of the preceding N2' paper. They require p∤m_1 and the extra real row ratio m_0=−2m_1 mod p. If p|A the true complete-source fixed labelled tuple yields harmonic loss 1/p x^o, giving relative positive error x^o(1/p+R_0/U). If p|r, fix its actual ordinary slot and count t=r/p in its base progression modulo M_0 by the integer bound R_f/(p M_0)+1 with the actual divisor-power/subpower multiplicity envelope. The exact positive relative error is again

     x^o[1/p+R_0/U+M_0/R_f+p R_0 M_0/(U R_f)].                (10)

This is not automatically small solely from a rational Fourier norm. But the new strict gain in (9) and the original base margins pay it fully: the last term in (10) is bounded by J_* times x^o/sqrt(d U R_f), using M_0~U d P_h up to the allowed subpower factors; all the other terms are fixed-power-small at the genuine polynomial heights and strict row/free-product margins. Likewise the mandatory positive p-unit/e-unit/ratio exclusions in the base principal extension cost only 1/p+R_0/U. Therefore the previous sufficient extra condition ρ+δ+θ_e<u, imposed for a simpler nonunit verification in that weaker argument, is not needed when (9) itself has a strict power margin. Both real source h-nonunit sectors are still paid, with their literal positive arithmetic, not removed without evidence. If the source harmonic A pin loss or the true product divisor envelope were invalid for an arbitrary other source coefficient, this derivation would not apply; they are explicit hypotheses of the original complete-side true labelled-slot switch.

Writing d<=x^δ, P_e<=x^θ_e, P_h<=x^θ_h, p~x^ρ and the same actual free-product lower R_f>=x^(A_J-u), the genuine improved sufficient margins are

     δ+θ_e<u,            3u+2δ+2θ_h<A_J,
     2u+5δ+2θ_e+2θ_h+2ρ<A_J.                                 (11)

All are strict fixed-power inequalities. If the verified smaller-e allocation yields R_f>=x^(A_J-u+δ-o), the last two become 3u+δ+2θ_h<A_J and 2u+4δ+2θ_e+2θ_h+2ρ<A_J, respectively. As in R104, the new range beats the naive full M_0 p relative free-product condition when u>3δ+2θ_e and the actual source-slot/other margins permit it. Unlike the preceding character-by-character N2' estimate it no longer has the extra +ρ cost. Sum genuine prime labels at their actual reciprocal band mass; no polynomial number of p or χ labels is lost. The whole-base pivot quality, low/group/e-unit gaps and any retained Fourier cutoffs still must satisfy their separately verified true relative budgets.

This is an actual improvement for the **true opposite integer divisor pin** under a literal one-complete-side RAW switch, with the same exponent as the ordinary target factor pin. Its new ingredient is only the exact bounded-fibre/cyclic-character matrix norm and simultaneous normalized GRH estimates; no new generic trace-function prime-distribution assumption or new finite-field analytic theorem is needed. It does not apply to individually retained χ masks in nonraw graph comparison, to arbitrary exact absence of untracked high factors, or to the complete opposite ordinary h' prime-product condition. The full signed comparison, parity/true-prime atom and twin-prime infinitude therefore remain unresolved.
