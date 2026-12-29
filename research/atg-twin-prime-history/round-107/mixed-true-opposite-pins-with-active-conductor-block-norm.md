# Mixed literal RAW opposite-integer pins: source translation and target rational maps with a joint active-conductor block bound

This is a direct extension of the R103 literal RAW single-pin normalization, R104 extra-slot joint dispersion, the squarefree active-conductor split (SHA a085a6eb...) and the refined true N2' pin bounded-fibre estimate (SHA 2dc9ddbf...). It treats two different **actual opposite-integer divisor masks** on the two raw endpoints, sharing a base divisor d. It remains a strict one-complete-ordinary-endpoint actual RAW result. In particular it is not an assertion that differently labelled physical nonraw kernels or all mixed Type II sieve terms receive the same cancellation.

## 1. Exact real mixed pins and the two finite-field row maps

In the forward convention keep the genuine determinant and reconstructed integers

    m_0−m_1=2k e,      m_1 h'=m_0 h+k,
    m_1 n=2eh+1,      h'=h+k n,
    N2=2eh+3,          N2'=2eh'+3 .                              (1)

Impose true squarefree mixed pins s|N2 and t|N2', with d=gcd(s,t), s=d a, t=d b, and a,b,d pairwise coprime. All prime factors exceed 3. For every p|d, the actual source/target pins imply e,n units at p, so N2'−N2=2e k n gives d|k. We consider the actual reallocated raw cell k=dj (j in the permitted small shift cofactor range <W), e near the genuine adapted allocation height and all genuine original cutoffs. The original shared d pin gives both Wrough rows, e,h,h' units at d. Let h=A r be the complete source ordinary endpoint with its true fixed and free slot product, U the true row height, R_f the actual free-product height, and D_g the real shared group factor. Let R_0=2|k|P_e with the original positive e-pin product and the verified small exceptional periodic refinements; M_0=m_1 d P_h (with the permitted actual other low/group factors merged at their literal powers) is the base free-product modulus. As before keep the separate strict margins R_0<U x^-ε, M_0<sqrt(R_f)x^-ε' needed for the actual base switch.

The new factors of a and b here are distinct genuinely selected polynomial-height primes at least x^ρ_min for fixed ρ_min>0, outside k,d,P_e,P_h and the allowed small row/residual caps or independent row-character conductors. The block can contain a fixed number of such primes (or a bounded number from the fixed total-height condition); write T=a b. This fresh macro-block hypothesis is needed for the following direct formulae. We do not implicitly cover arbitrary low composite masks sharing these factors with the old exceptional moduli. All previously verified original low/group profiles and their overlap rules remain.

**Source additional pin p|a.** Since p|N2, we have m_1 n≡−2 mod p, e,h units at p, and in particular p∤m_1. On its actual unit r source (A,r units at p automatically from h),

      r = −3 k/[A(m_0−m_1)] mod p.                           (2)

Thus the new character evaluation in the row variable is the pure transfer of a character under the finite-field map f(x)=x−m_1. The case m_0=0 mod p is actually possible; it will be counted positively in §4, not discarded as incompatible. On the reduced m_0 sector the allowed unit-input map f:U_p\{m_1}→U_p is injective.

**Target additional pin p|b.** Equation (1) gives the exact identity

      m_1 N2'=2e m_0 A r + m_0+2m_1.                         (3)

As in the separate true N2' calculation, actual e,m_0 are units at p, and if p|m_1 then h is a unit at p. In the h-unit sector the reduced r class at the new p exponent is r=−k(m_0+2m_1)/[m_0(m_0−m_1)A] modulo p^(v_p(m_1)+1). The corresponding row map is

                     f(x)=x(x−m_1)/(x+2m_1).                 (4)

For p∤m_1 and reduced/unit-compatible x it has at most two preimages of any unit y by the quadratic equation. If p|m_1 with s=v_p(m_1)>=1, modulo p^(s+1) (4) is x−3m_1, a permutation of units fixing reduction modulo p^s. Actual h-nonunit cases for p∤m_1 force the row ratio m_0=−2m_1 mod p; they will be paid in §4.

Thus in the joint reduced sector the true r progression modulus is exactly

                        M=M_0 T.                              (5)

Every target pin at a prime already dividing m_1 increases its literal determinant exponent by one, not an LCM. The source extra primes cannot divide m_1. The source/target reduced classes above are coprime across distinct prime factors, and their determinant compatibility at the old m_1 exponent is the already checked one. The e-unit test at d comes from the single base pin as before; at each fresh p∈T an additional nonunit e is impossible on the corresponding pin, so those excluded residues are retained. The two extra local row maps depend on the true fixed m_1, not on a simulated common endpoint.

## 2. Active conductor subsets and a tensor of exact bounded-fibre matrices

Use normalized character expansion on the actual modulus M. For each p|T call it active for χ when the p-primary conductor reaches v_p(M_0)+1. Write S for the active subset and T_S=product_{p∈S}p, M_S=M_0 T_S. The normalized total coefficient mass for this class of characters is at most φ(M_S)/φ(M), with exact factor 1/(p-1) for each inactive p∤M_0 and 1/p for p|M_0; for S empty this is the exact pullback density. The true unit restrictions remain at all selected primes, including inactive ones. This is the same finite decomposition as the extra h' factor block, but the row phases at each active prime now come from the two real opposite integer maps (2)-(4).

The S empty contribution is exactly the base character expansion at M_0 times the specified additional reduced-class density. Apply the original true free-product estimate with those fixed macro primes excluded, retaining the exact principal product sum and signed centered row method. Actual row unit/ratio exclusions at these primes are the specified finite residues given m_1, paid in the principal model at relative O(1/p+R_0/U) per p on its true row congruence (source m_1 unit is held as a fixed compatibility restriction; source/target m_0 nonunit in the reduced case is discussed in §4). This check is valid for the displayed finite genuine macro block with polynomial lower height. The original low/group/e-unit gaps retain their separately verified relative costs. No relative free-product estimate at the whole M is needed here.

For S nonempty, decompose the actual active-p character-row map in its normalized multiplicative Fourier basis. For a source p, pullback by the injective map f of (2) on its allowed units is a contraction in L²(U_p). For target p∤m_1, (4) is a map of at most two fibres, so its pullback has op norm <=sqrt 2. For target p|m_1 its p-power unit permutation preserves the new conductor orthogonal complement and is unitary there. These are exact finite Hilbert identities with uniform unit measures, as in the bounded-fibre addendum. Take their tensor product across S, keeping all other character components fixed. If S_b is the target part of S, its norm is

                         <= 2^(|S_b|/2).                      (6)

The block size is fixed/bounded because every macro slot has polynomial positive lower height and total product height is bounded; this cost is harmless. No individual character Fourier L1 estimate or Weil loss sqrt p is needed. The same norm bound holds for the restricted new-character rows and any permissible output-character block. At inactive primes p∤m_1 the trivial new character just retains the unit masks; for inactive target p|m_1 the map reduces to x at its old p-power and is exactly the old determinant row character. Thus the actual old CRT twist structure and its possible principal exception remain as before.

Fix all remaining CRT characters and the actual original low local residues. At each retained common smooth frequency, the genuine source free-product vector indexed by active input characters has ℓ² norm <=sqrt(N_S R_f) x^o by external GRH (every input has a genuine new component). Here N_S=product_{p∈S}φ(p^(v_p(M_0)+1)) is the full active group size, not the number of old pullbacks. The output row vector whose combined p-components remain nonprincipal has ℓ² norm <=sqrt(N_S d U)x^o by the original genuine Wrough class Parseval at modulus R_0 d and its permitted small extensions. Indeed fix the actual e residue mod d to make its old d-piece constant, sum its at most d true classes by Cauchy, and note that any nonprincipal macro output cannot be cancelled by the row-class/old-character modulus at a fresh prime. For target p|m_1 the new conductor is invariant and so automatically noncancelled. Unit masks at inactive extra primes are actual imprimitive zero conventions and cannot cancel the active new component. The canonical smooth Mellin separation of the original cutoff in log m_0 and log r is uniform across these character indices; its actual common-frequency coefficient L1 is x^o. Thus after using (6) the normalized simultaneous active-character average has absolute bound sqrt(d U R_f)x^o (the two sqrt(N_S) counts cancel the genuine 1/N_S). Restoring the inactive density yields per fixed m_1 and actual block

       [φ(M_S)/φ(M)] sqrt(d U R_f)x^o .                       (7)

The only potentially principal output block has all active outputs principal (and is absent if any active target prime divides m_1). Its matrix column ℓ² norm is bounded by (6), so the normalized pairing against the input source product vector has cost sqrt(R_f)/sqrt(T_S) x^o, where N_S is comparable to T_S up to fixed Euler factors in this case (every active prime is then outside m_1). The other CRT determinant character must be principal at all m_1 primary factors, or match the uniquely cancellable fixed component; the true row-class moduli are coprime to m_1 (Wrough, k,d-unit and e pin common nonunit impossible, other original low factors below W). Hence the same normalized fraction <=1/φ(m_1) as in the single N2' case applies. After its true centered principal cell sum U η_x and e-residue class normalization, the exceptional row term at fixed m_1 is <=η_x sqrt(R_f)/(R_0 sqrt(T_S)) x^o times the same inactive density. It is smaller than the relative margin below. No repeated application of GRH is used to claim an extra square root for each active prime in the same row.

## 3. True reference densities and total extra-pin height

The positive reference from the genuine base row congruence and added reduced progressions has the same scale for a fixed actual block:

          U R_f/(R_0 φ(d) P_h T) × actual harmonic/low/phase costs.

For p|m_1 the added target pin increases its true modulus exponent, paying the extra reciprocal 1/p exactly; Euler adjustments elsewhere give only the allowed factors. Summing (7) over the O(U) possible other rows m_1 and comparing to this reference yields the relative bound for active S

                  R_0 d^(3/2) P_h T_S sqrt(U/R_f) x^o.         (8)

The possible principal-column term is at most η_x d P_h sqrt(T_S/R_f) x^o relative, smaller than (8) by the factor η_x/(R_0 sqrt(d T_S U)) up to x^o. Summing the nonempty subsets costs sum_S T_S<=T∏_{p|T}(1+1/p), exactly as in the extra-slot block proof. Thus the whole reduced-sector new-character gain depends on the total exponent of the genuine mixed extra product T, not the number of its active factors or a separately charged character cardinality. This holds at the corresponding sum of actual reciprocal selected labels in any fixed total-height band, with their actual genuine coefficient weights independent of the varying smooth row/free-product indices. If heights vary, keep the actual T in the estimate and group its true dyads.

The required strict relative condition is therefore

                   J_*=R_0 d^(3/2) P_h T sqrt(U/R_f)=x^-ε''    (9)

(or <=x^-ε'') with ε''>0, together with all original base/low-profile margins. It is the SAME total-extra condition as R104. For d<=x^δ, P_e<=x^θ_e, P_h<=x^θ_h and T<=x^θ_T, R_f>=x^(A_J-u) gives the sufficient inequalities δ+θ_e<u, 3u+2δ+2θ_h<A_J, 2u+5δ+2θ_e+2θ_h+2θ_T<A_J, strictly; the genuine smaller-e allocation may improve the last two δ coefficients as already checked. All simultaneously active primes are included in (8), so this does not reset the total macro budget when many factors are selected.

## 4. Paid mixed nonunit sectors: all remaining unit pins kept in the positive count

The following positive accounting restores actual potentially nonunit sectors, important when the source and target divisor masks differ. In the genuine mixed cell let A_0 be the subset of extra source primes p|a for which p|m_0, and B the subset of extra target primes p|b for which p|h. Every actual source prime is coprime to m_1,e,h by its pin, so m_0=0 is its only row-unit exception in (2). Every actual target pin has e,m_0 units, and if p|m_1 it cannot have p|h; for p in B necessarily p∤m_1 and m_0=−2m_1 mod p as in (3). Every other target prime admits the reduced sector of §1. These are complete real cases, not arbitrary missing character values. Put a_0=product_{p∈A_0}p and b_0=product_{p∈B}p. If either exceptional subset is nonempty then a_0 b_0 has at least one polynomial-height prime factor. There are only boundedly many such subset patterns.

Freeze m_1. The true extra row conditions at disjoint primes are m_0=0 mod a_0 and m_0=−2m_1 mod b_0, in addition to its actual class mod R_0. As these are fresh primes away from R_0, the relative positive row count is

                         O(1/(a_0 b_0)+R_0/U).                (10)

Partition B further into a block B_A assigned to fixed A when p|A, and B_r assigned to the actual free product r when p∤A (then p|r). Write b_A,b_r for their products, b_A b_r=b_0. For p in B_A choose a genuine source fixed ordinary slot containing it; the actual harmonic A tuple upper acquires reciprocal 1/b_A times its prescribed subpower costs, exactly the labelled-slot argument of the previous N2' pin proof. Multiple choices for such actual slots have only the fixed/subpower multiplicity loss. If a source ordinary slot coefficient did not have this actual harmonic support, the estimate would not hold by assertion. Primes in B_r are fixed in actual free slots (positive union if repeated), r=b_r v, with the genuine fixed divisor-power / subpower pointwise envelope on remaining product multiplicity.

Now keep **every remaining true unit pin** in the elementary count of v. At each source extra p (including p|m_0), h,e units, the congruence (2) is still a reduced class for r determined by the actual e; it makes sense even if m_0 is nonunit. At target primes not in B the reduced pin (4) remains imposed. Since these fresh primes are all disjoint, and B_r coprime to the base modulus M_0 and all remaining extra factors, the exact simultaneous reduced progression becomes one compatible class modulo

                         M_0 T/b_0

for v (divide r by its invertible b_r in this modulus). The base determinant/old target factors and the actual d pin remain. Source A nonunit at its own source-pin primes is impossible since source h must be a unit. At B target primes the already retained forced row ratio and h-factor occurrence suffice for the positive upper; no further density is assumed there. Therefore the elementary genuine integer count of v at scale R_f/b_r, with the verified actual divisor envelope, is at most

                    x^o [ R_f/(b_r M_0 T/b_0) + 1 ].          (11)

This does not invoke a prime-product asymptotic after fixing those macro labels or shortening the interval. All still-valid positive unit pins are retained at their reciprocal size. Extra exact avoidance/group restrictions may be dropped only for this positive bound, with their known moving/subpower reference costs. When no target nonunit occurs B is empty and the formula holds with b_A=b_r=b_0=1; it then correctly keeps every extra reduced progression even if a source p divides m_0.

Compare (10)-(11) and the genuine harmonic 1/b_A loss to the full mixed reference with extra density 1/T. The relative positive bound is

   x^o T (1/(a_0 b_0)+R_0/U) (1/b_A)
                       [1/(b_r T/b_0)+M_0/R_f]
      <= x^o [1/(a_0 b_0)+R_0/U
                      +(1+R_0/U) M_0 T/R_f].                  (12)

The first product has exactly T/(b_A b_r T/b_0)=1, since b_A b_r=b_0; the rounding product uses b_A>=1 and the harmless upper 1/(a_0b_0)<=1. Any true nonunit block has a_0 b_0>=x^ρ_min, so the first term is power-small. The second is power-small by the strict base row margin. The last is power-small under (9) and the base free-product margin: M_0~U d P_h times known subpower factors, hence M_0 T/R_f <= J_* sqrt(U/R_f)/(R_0 sqrt d) times those factors, and U<sqrt(R_f)x^-ε' follows already from its base margin. The finite number of exceptional subset patterns is harmless. We have now bounded every actual source/target nonunit case positively at the same full mixed reference scale, without treating false unit profiles as a model or discarding the extra target-pin density. All conditions are restricted to the actual complete-source labelled-product switch, which supplies the necessary A harmonic pin bound and true product multiplicity envelope.

## 5. Scope of the mixed-pin result

This proves relative signed control for the genuine mixed **literal RAW one-complete-side subproblem** with the stated selected fresh macro block and the same total-extra joint exponent as the extra ordinary-slot estimate R104. It fixes the residual d=gcd(s,t), the real shift k=dj and the actual compatible reallocation branch before the direct switch. It does not infer that the original pre-Cauchy allocation can be chosen separately for every gcd arising after squaring, nor does it evaluate the full family of mixed nonraw weighted graph kernels. Those are separate global Type II bookkeeping/analysis questions. In addition the complete opposite high ordinary slot profile is still unhandled, and the truncated Chen macro cohort cannot be completed just by this bounded total-extra margin. Thus we do not obtain the original weighted signed deficit, parity/prime atom, or a twin-prime lower bound. No new Lean theorem or external conjecture beyond the explicitly invoked public GRH input is claimed; the finite row maps, conductor classification and nonunit counts above are elementary exact calculations.
