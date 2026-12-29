# Live determinant energy for mixed actual opposite-prime pins: one composite character map with bounded row fibres

This is a concise improvement of the genuine mixed opposite pin calculation (SHA7818ef2...) and live determinant character orthogonality (SHA5355a5c6...). It combines them at the actual determinant modulus, rather than separately expanding each new prime's rational character in a row-character basis. In the real constrained row interval the whole character evaluation map preserves the m_1 residue, so its fibre size is bounded independently of all the added polynomial target/source prime places. The result lowers the relative signed error in this one-complete-side literal RAW range, also allowing the actual source-pin m_0-nonunit sector directly. As throughout, it is not an estimate for a determinant-only enlargement with lost n-integrality, nonraw comparison kernels, or both complete ordinary high profiles.

## 1. Exact actual row-to-determinant character map

Keep the true forward pair m_0−m_1=2k e, m_1 h'=m_0 A r+k, m_1 n=2eh+1, N2=2eh+3, N2'=2eh'+3. Mixed actual positive pins are s=d a|N2, t=d b|N2', with squarefree pairwise coprime d,a,b, d|k. All selected extra primes in a,b are fresh polynomial-height >3, coprime to k and the prescribed row/e/old target residue factors as in the mixed pin proof. Write T=a b, P_h the other specified ordinary target pins outside k,d, R_0=2|k|P_e with true e-pins, and U~m_0~m_1, R_f actual free source product height. We use the standard fresh-sector coprime CRT split

                    M=B C,     C=m_1 P_h T,                    (1)

where B is the old d-pin (with any needed disjoint fixed small/periodic base factors). The product m_1 P_h T includes the real extra exponents when a target pin shares m_1. Any unusual base cap sharing the determinant block must be handled as in the live-determinant lemma; here all base exceptional components are genuinely disjoint from C and preserve the full m_1 block. The original viable unit/determinant conditions and low profile remain exactly as in the cited proof. We first consider the target h-unit sector at all extra target primes b, and source h-unit (which is automatic at source primes a). Source extra p cannot divide m_1. Target p may divide m_1. All other original compatibility tests are retained.

For fixed true m_1, remaining old factors and literal shift, the normalized C-character evaluation of the reduced r class can be written as a character of one **actual row map** F(m_0)∈U_C, times a fixed unit-character scalar. This map need not be multiplicative in m_0. Its CRT components are exactly the already established real phases:

* At ordinary determinant factors m_1 P_h outside the new opposite pins, the row map is x=m_0 (up to the known unit scalar from the determinant r class).
* At a source extra p|a it is x−m_1 mod p, nonzero by the actual e-unit condition; p∤m_1. In particular x may be zero mod p: the source extra pin then still gives a reduced r class and this map is valid. There is no restriction to multiplicative-character expansion in x on U_p in the present proof.
* At target p|b the map is x(x−m_1)/(x+2m_1) at the true modulus p^(v_p(m_1)+1), on its actual reduced/compatible sector. If p∤m_1 this is the usual rational map on the prescribed valid residues. If p^s||m_1, s>=1, then as before it is x−3m_1 modulo p^(s+1). **Reducing to the old p^s in m_1 gives exactly x.**

Known factors such as −k/A are unit scalars on the corresponding real classes; place them into the free-product character sum, or keep them in F (multiplication by a fixed unit does not change fibres). Therefore in every allowed component

                          F(m_0) mod m_1 = m_0 mod m_1          (2)

up to those fixed invertible scalar normalizations. The identity holds even when one or several new target p divide m_1: their exact new exponent was essential to derive the map, and its reduction preserves the old determinant row. The source a-primes are disjoint from m_1, so their arbitrary permitted x-mod-p behaviour cannot destroy (2). Consequently for m_0 in a fixed-ratio height interval of length O(U), each y∈U_C has at most O(1) actual m_0 preimages under F. This is a property of the entire actual CRT map; it does not assume that each individual rational component is a unitary map or that their fibres over the row interval are independent. In fact the m_1 residue itself already supplies the bound.

The old B-character residue, including χ_d(e), may be an arbitrary bounded phase of the actual row m_0/e observation. It is independent of the varying χ_C, so fix χ_B and include its true phase into the row weight, as in the live-determinant lemma. The other permitted low masks and fixed e/residue conditions may also be included in this bounded actual row weight after their original valid residue treatment. No additional independent q-label or e-class count is needed for this step.

## 2. Normalized character energy along F

At common retained smooth row and free-product frequencies, let

         A_χ=sum_{m_0∈I_U,m_0=m_1(R_0), compatible}
                                 w(m_0) χ_C(F(m_0)),           (3)

where w contains the genuine centered row α, fixed original phases and the compatible old base/low residue masks. It is bounded by the known subpower coefficient envelope, and is extended by zero off the actual allowed row set. Normalized complete character orthogonality now gives directly

   (1/φ(C)) sum_{χ_C}|A_χ|² = sum_{y∈U_C}|sum_{F(m_0)=y}w(m_0)|²
                         <= (1+U/R_0)x^o.                     (4)

The last step uses (2) and the true row-class count, not GRH for a rationally twisted row and not an individual rational character's L1. It is valid even if m_0 may be divisible by a source extra p, since F(m_0) remains unit there and the original pin congruence still holds. The joint original residue relation is retained in F, not replaced by marginal averages.

For each nonprincipal χ_C and fixed χ_B, the true complete-side free product character χ_Bχ_C is nonprincipal, so its actual uniform external-GRH absolute bound is sqrt(R_f)x^o at the polynomial full modulus M. The original retained smooth two-variable cutoff admits the genuine common Fourier/Mellin separation in log m_0 and log r. At each such frequency Cauchy in the **normalized full C-character average**, using (4), bounds the new determinant term per fixed m_1 and other genuine factors by

                          sqrt(R_f(1+U/R_0)) x^o .             (5)

No separate active-prime conductor decomposition or finite rational matrix norm is now needed for this stronger aggregate bound, though those are valid individual-block alternatives. Neither the number of extra selected primes nor the degree-two fibre of an isolated target map creates a loss in (4), because the entire map retains the m_1 residue. The input free-product bound is a real absolute GRH estimate for the actual slots/product supported in the source; it is not a relative theorem modulo the whole M.

The remaining C-principal characters factor through B with exact density 1/φ(C). Their base nonprincipal product errors require only B<sqrt(R_f)x^-margin; their principal finite true product sum keeps the unit mask at C and the actual old low-profile conditions. The original R103 centered-row step still needs long R_0 (and the actual e-unit/low conditions) for this principal part. Extra source/target forbidden row residues at new macro primes, when extending this principal model to a smooth compatible row sum, have true positive class-count cost O(1/p+R_0/U) or are impossible by the literal m_1 unit condition. The whole reduced-sector result therefore keeps all principal terms with their real density; (5) only replaces the new-determinant-character estimate.

## 3. Relative bound and actual nonunit sectors

With B=d in the standard fresh mixed pin setting, C=m_1 P_h T, and long original row progression R_0<U x^-ε, the fixed m_1 full reference is R_f/(R_0 φ(d)P_h T) up to the exact known local/harmonic factors. Summing (5) over actual m_1 and comparing on that same scale yields the improved relative error

                   J_mix=d P_h T sqrt(U R_0/R_f) x^o .        (6)

For an enlarged old disjoint B use φ(B) in the corresponding reference and upper. The whole extra block height T is used; it is not multiplied by the number of selected label combinations, since their genuine harmonic reference remains 1/T. Polynomial product multiplicities and moving costs are those of the original actual selected tuples and normalizers. For all compatible true height cells one sums their actual references, including all d,j allocation factors. No per-character uniform version of (6) is needed or asserted.

Actual source p|a with m_0 nonunit is **included directly** in the character calculation (3), unlike the earlier separate positive removal of this source sector. The map x−m_1 is unit at x=0 because the source pin forces m_1 a unit and h a unit. This observation is specific to the full actual row-to-C map, not an attempt to make a nonunit row into a reduced p residue of the identity map. The source row value remains a unit modulo the old m_1 determinant by the retained literal determinant compatibility; it can be nonunit only at this fresh source p, where the actual reduced r residue is what matters.

The genuinely possible target h-nonunit case at a subset B_0 of extra b primes is still outside F's unit map and must be counted positively. As in the mixed pin accounting, each such p forces p∤m_1 and m_0=−2m_1 mod p. Split these p into those dividing fixed source A (product b_A) and those dividing our free product r (b_r), with b_A b_r=b_0. The true row extra ratio gives relative 1/b_0+R_0/U. Harmonic fixed labelled A pin loss gives x^o/b_A. For the free product r=b_r v, all **remaining** actual unit-class constraints, including every source extra prime, give the literal v progression of modulus M_0 T/b_0; b_r is coprime to that modulus by the true compatibility conditions. Its pointwise ordinary multiplicity envelope gives elementary upper x^o[R_f/(b_r M_0 T/b_0)+1], without a prime-product asymptotic in a shortened interval. Thus on the full reference including 1/T this actual nonunit block costs

           x^o [1/b_0+R_0/U+(1+R_0/U) M_0 T/R_f] .            (7)

The first is small when B_0 nonempty since all selected macro primes have a fixed positive lower exponent; the second by the row margin. The last is power-small from (6): M_0~U d P_h up to the permitted factors, so M_0 T/R_f <=J_mix sqrt(U/(R_0 R_f)) x^o, which tends to zero by the same strict gain (in particular U/R_f small under (6)). The finite selected macro block makes the number of overlap partitions bounded. This uses the true fixed source tuple harmonic bound and free product divisor envelope, exactly as in the preceding mixed proof. It is not a general claim that nonunit sectors of arbitrary rational-character weighted models can be discarded for free.

In the original d-reallocation k=dj with small j and actual e pin product P_e<=x^θ_e, the sufficient strict joint condition for R_f>=x^(A_J-u) is

                    2u+3δ+θ_e+2θ_h+2θ_T < A_J,                (8)

with the independent small-base progression bound, long R_0 margin and positive overlap/gap conditions. If the genuine source allocation leaves R_f>=x^(A_J-u+δ-o), use 2u+2δ+θ_e+2θ_h+2θ_T<A_J. This is strictly the new live determinant improvement over R107's previously sufficient 2u+5δ+2θ_e+2θ_h+2θ_T<A_J (or 4δ with that actual smaller e). It preserves the full mixed extra-block height; it does not charge per-slot sqrt(p) or even the isolated-map fibre norm because the old m_1 coordinate alone bounds all fibres. It is an elementary actual arithmetic orthogonality, not additional GRH cancellation claimed for rational traces of primes.

This remains a genuine restricted one-complete-source-side literal RAW estimate for mixed positive opposite divisor masks. It does not allow the whole near-full opposite macro residual at the displayed small source/row budgets, arbitrary high exact absence tests or complete h' ordinary weights. The principal pullback, all allocation support and coefficient costs, and any nonraw comparison/extraction pieces still require their true separate proofs. In particular the positive Chen low-profile cohort, where actual prime and semiprime atoms both have comparable conditional models, does not yield a new true twin from this improvement alone. No global weighted signed deficit or twin-prime infinitude is claimed. The analytic inputs remain the external GRH source product/centered row estimates; (2)--(4) are purely finite exact character orthogonality.
