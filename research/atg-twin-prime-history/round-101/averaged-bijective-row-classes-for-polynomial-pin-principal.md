# Averaged bijective true row classes: enlarge the polynomial-q one-complete-side RAW principal range from q²<sqrt U to q²<U

This note is a new relative principal-term estimate complementing the single-pin real root-label disintegration (R100, `polynomial-pin-root-label-disintegration-and-Wrough-overlap.md`, SHA53678cd5...) and the other researcher's actual free-product GRH switch. It uses the external GRH Wrough square-root+o estimate of R99 (SHA c836d97a...) rather than a relative pointwise progression statement for every row class. The range improvement concerns the signed **row** after the free-product principal replacement; the strict separate condition that actually permits the free-product replacement is unchanged. Full opposite high ordinary profiles remain outside this proof.

## 1. True row class L² at larger moduli

Use actual Wrough row support at polynomial height U=x^u (u bounded below positively), α=I-B_I, the original prime/fixed-power-rough test minus its genuine exact log-cell ratio proxy. Let W=exp(sqrt L), H=log L. Let the moving budget A_x=ell H², ell=L^β with β<1/2 (a fixed-carrier smaller budget is also permitted). Choose the actual exact-cell mesh Δ=exp(-C_Δ A_x), or finer subpower width when needed, with the constant chosen after the fixed required input log-power and moving frequency budgets. The actual full cells have polynomial-height lengths U x^-o and genuine positive Wrough denominators, as in R99. We can assume Δ^-1 times the maximum retained time is x^o. As usual all main bounds below refer to this genuinely centered choice of proxy.

For a modulus R<=x^C and a fixed row interval I⊂[U,2U], let

    S_χ(t)=sum_{m in I} α_m χ(m) (m/U)^(it),
    A_a(t)=sum_{m in I,m=a(R)} α_m (m/U)^(it), a∈U_R.

The character convention is zero at nonunits. For every nonprincipal χ mod R, uniformly for |t|<=exp(C_t A_x), R99 proves |S_χ(t)| <= sqrt(U) x^o. Indeed its actual full Wrough GRH character bound is sqrt U exp(O(sqrt L H)) on every interval, including prime powers; apply it to the actual tested numerator and the complete/cut exact cells of B_I with their bounded constant ratios, sum the cell count x^o and use real partial summation for the stated t-range. The ordinary fixed prime-power coefficient ranges in I are those of the true row, not an arbitrary character-weighted subset.

The principal sum satisfies

    |S_1(t)| <= U η_x,
    η_x << Δ(1+|t|) L + U^-1 L + sum_{p|R,p>W} (1/p+1/U).       (1)

Here the first terms are exact full-cell cancellation (at most two cut cells), and the last genuinely removes nonunit m, since those primes are the only possible row factors dividing the modulus. There are O(L) of them, so the latter is O(L/W+L/U). The mesh constant makes the whole η_x <=exp(-C_* A_x) for any prescribed fixed C_* after the retained frequencies; even the intermediate W<p<small fixed powers are harmless at this moving accuracy. We do not assume arbitrary relative fixed-power precision in this principal correction. If an additional fixed row character is absorbed, with W-smooth/small-modulus actual unit restrictions, choose a common modulus R containing it or its prescribed conductor; the unique principal exception is just shifted and the normalized expansion below remains valid. All results can be stated with the actual combined row modulus and the appropriate phase. The power saving below needs only this modulus smaller than U by a fixed power margin.

Normalized character orthogonality and Parseval on U_R give exactly

    sum_{a in U_R} |A_a(t)|² = (1/φ(R)) sum_{χ mod R}|S_χ(t)|²
       << U x^o + U² η_x²/φ(R).                               (2)

Crucially there is **no factor φ(R)** multiplying the nonprincipal error. The usual pointwise relative character approach gives |A_a|/(U/φR) bounded by R/sqrt U plus the principal error. Relation (2) will instead pay only sqrt(R/U) in the true paired class sum. No maximal estimate for arbitrary choices of a different interval I per class is implied; we keep the given common row interval and the actual smooth separation, as checked below.

## 2. The actual row-class mapping is one-to-one after fixing root residue

In the R100 forward polynomial single-pin RAW setting fix the genuine q~x^δ prime, k=qj, |j|<=exp(O(A_x))<W<q, Q=2|k|q=q² Q', Q'=2|j|. The precise coboundary equality fixes, for each actual root residue v=N mod q² in U_{q²}, the same multiplicative unit relationship between the two row classes modulo Q:

    m_0 = c(v) m_1 mod Q.                                       (3)

Indeed the common unit λ equals m_0 Φ(N) and m_1 Φ(N'), with N'−N fixed by the true shared physical displacement. The ratio c(v) is a unit determined by v and the known shift; no row values enter its determination. This is exactly the original homogeneous coboundary, not a replacement by its separate row marginals. Enumerating m_1 determines λ uniquely for each v, so no character cardinality or row-label multiplicity is lost. Additional positive fresh e divisibility pins P_e outside Q and K satisfy m_0−m_1=2k e (up to the fixed convention sign), hence

    m_0 = m_1 mod P_e.                                         (4)

By CRT, putting R=Q P_e, (3)-(4) is one bijection a=π_v(b) of the reduced classes of R. If a residue rather than a zero e-pin is fixed on a fresh factor, the corresponding translation is still injective on the permitted reduced-class subset; incompatibility only removes terms. We can restrict to both rows unit at all fresh pins: at e primes outside K the nonunit condition forces a common row prime and hence gives an incompatible determinant. The actual Wrough overlap deletions of R100 §3 pay the exclusions needed upon taking the principal free-product replacement. Other small exceptional lifts/residue conditions, including primes of Q' already in the actual shifted relation, either impose further exact restrictions or can be split by their stated subpower residue caps. Such splits must be kept in the reference densities; for the strict power gain below their entire absolute multiplicity at most x^o can also be paid explicitly. There is no enumeration of an additional independent q² residue in this exceptional stage.

We henceforth use the strict margin

                       R=Q P_e <= U x^-ε                     (5)

for fixed ε>0, including any extra subpower row-character modulus/periodic caps in R or the stated x^o cost. The two actual row classes then each contain O(U/R) integers, with fixed-power free length. Crucially (5) does **not** require R<sqrt U. At q=x^δ and P_e<=x^θ_e up to subpower factors, it reads 2δ+θ_e<u with strict margin. If the original comparison needs polynomial fine cell width Δ=x^-κ and hence an extra x^κ in the nonprincipal class bound, use 2δ+θ_e+2κ<u with strict margin; the subpower mesh above is sufficient for the moving principal precision here.

## 3. Signed free-product principal term at the relative q² scale

Freeze A,D_g, true target/other low pins and v as in R100. Let R_f=X/(D_g A U) be the free ordinary product height (notation R_f distinct from row modulus R). The true principal term for the free product r is, exactly,

    1/φ(M_r) sum_{r genuine free labelled tuple product, gcd(r,M_r)=1}
         w(r) Ψ(m_0,m_1,D_g A m_0 r/X),
    M_r=m_1 q² P_h                                             (6)

with the other compatible actual exceptional/group factors included at their correct exponents. This uses the separately justified GRH free-product character count to discard nonprincipal free-product terms at full **reference** mass; (6) itself is simply its exact principal expansion. The other true row m_1 and any original bounded phases/coefficients are live, not replaced by a model. The high prime/ordinary actual restrictions in the complete endpoint's fixed A and free slots are retained. The opposite endpoint's additional high full factor profile is not imposed; as in R100 only its specified pins/low profile and genuine group effects are here.

After the substitutions (actual row residues and true group-hit/low-literal expansion), the retained weights are the original smooth separated branch cutoffs and phases. In particular as functions of log(m_0/U) on the one fixed compact row interval they have uniformly bounded derivatives of every needed fixed order, with bounds exp(O(A_x))=x^o, uniformly in actual r,m_1 and fixed other variables. This is precisely the original retained finite-dimensional Mellin separation assumption of the switch; we do not permit arbitrary sharp m_0 intervals depending on the other true row. One may equivalently Fourier-expand a smooth compactly supported extension in this log coordinate, with a cutoff of the stated size and tail of the separately required relative moving accuracy. Integration by parts yields for its expansion coefficients an L¹ bound on the **uniform supremum** over m_1,r of their absolute values of exp(O(A_x)), not a sum depending on the r-count. For example a fixed number of derivatives gives a bound C_x(1+|t|)^-2 with C_x=exp(O(A_x)); use more fixed derivatives and an adequate exp(C A_x) Fourier cutoff to pay the desired moving tail. The discarded pre-expansion positive bound is exactly (4) of R100; no use of (2) for class-specific cut intervals is made. Low-literal phase functions constant on the actual residues and original fixed-modulus factors may be put in these coefficients. This check is essential to the use of a common t in (2).

For a fixed retained t, v and class b modulo R, sum all m_1 in b and their actual r principal coefficients in (6), including the appropriate factor 1/φ(M_r) and the other bounded live row weight. Denote the result B_b(t,v). It does not depend on m_0 beyond the displayed Fourier mode and its class π_v(b). There is no assumption that this B_b is nearly constant in b. Using the true free-product absolute reciprocal sum and the uniform totient bound as in R100 gives

    |B_b(t,v)| <= Z_0(t) [U/R],
    Z_0(t) <= x^o R_f/[U φ(q²) P_h] times the Fourier envelope, (7)

where actual further fixed/local reciprocal factors are retained when present. Indeed every m_1 class contains at most C U/R integer rows by (5), and each exact principal free-product sum has absolute reference <=x^o R_f/[U φ(q²) P_h]; its modulus and unit restriction may vary with m_1, but that does not affect this uniform envelope. All true slot weights and phases have been left in the actual B_b. More precise fixed-log/moving coefficient factors are the original harmonic normalizers; the x^o in (7) is harmless for the new fixed-power row gain. For the η_x part use the actual known exp(O(A_x)) costs (not an unspecified large subpower), choose C_* accordingly.

The remaining signed row sum at this t,v is bounded by Cauchy along the bijection (3)-(4):

    |sum_{b∈U_R} A_{π_v(b)}(t) B_b(t,v)|
       <= [sqrt U x^o + U η_x/sqrt φ(R)] · Z_0(t) U/sqrt R
       <= Z_0(t) (U²/R)
                  [sqrt(R/U) x^o + η_x sqrt(R/φ(R))].         (8)

This is a real sum of the two actual row class vectors, not an application of GRH independently to all λ with an absolute count of their cardinality. The power term is x^-ε/2+o by (5); the η_x term is arbitrarily small at the moving inverse-exponential precision after the known coefficient costs. If the original extra residue masks are split rather than merged bijectively, the subpower multiplicities allowed above can consume only x^o from the first term; for the second term use the original known moving cutoff budgets or keep the relative principal cell estimates at any stronger subpower mesh required. This yields an error relative to the positive class reference, not relative to a possibly zero signed integral.

Integrate the retained Fourier envelope and sum v over its φ(q²) possible reduced actual values. From (7) and U²/R this returns the actual reference X/(D_g A Q P_e P_h), equivalent up to the usual Euler log factors to X/[D_g A φ(Q) P_e P_h] of R100. Low/target/group harmonic sums and the actual source tuple normalizers are exactly those already verified in that proof (including their moving costs). The absolute Wrough common/nonunit deletion from R100 is exp(-sqrt L+O(A_x+H)) relative to this scale, plus the fixed-power rounding margins, smaller than every required exp(-C A_x) because β<1/2. The actual k=qj block sum has the same X_j/φ(Q_j) reference as before. Thus the new signed principal bound requires only (5); it permits a substantially larger polynomial q than the per-class GRH row condition.

## 4. Scope of the enlargement

For a free-product switch with the separate true GRH progression margin m_1 q² P_h <=sqrt(R_f) x^-ε', both that margin and (5) must hold. For example if the free product has lower height at least x^(A_J-u) in the actual branch, P_h<=x^θ_h, the separate condition reads 3u+4δ+2θ_h<A_J with strict margin. The new row condition is 2δ+θ_e<u (rather than the old 2δ+θ_e<u/2 in the subpower mesh). When the independent free-product margin and original branch support allow the larger δ interval, this is a genuine range enlargement for the signed principal part of the one-complete-side actual RAW comparison. No enlargement is asserted if those other margins are tighter. The nonprincipal free-product terms, positive exact low-hit/group tails, post-Cauchy tail and the whole Type II/extraction must still be paid by their actual independent estimates; we have changed none of those hypotheses or scales.

A full opposite ordinary profile would leave a coefficient depending on the actual affine value h'=(m_0 A r+K)/m_1 even after the free-product replacement, and need not satisfy the smooth common row-frequency separation of §3. The one-complete-side switch itself is therefore not turned into two-complete-side cancellation by this result. We have not solved the full polynomial-pin masked signed problem or supplied a new twin-prime lower bound. The new analytic input is external GRH plus the audited real Wrough character lemma, not a new Lean proof.
