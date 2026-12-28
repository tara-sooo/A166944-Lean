# The critical soft filter and positive marked carriers: four specific tests

Write L=log X, z≈sqrt(X) (the same estimates allow a fixed inverse-log factor), and

    g_z(n)=exp(−z Σ_r v_r(n)/r).

The target is the original true-prime sum of g_z(p+2) in (X,2X]. The Round 24 two-form false ceiling is O(X/L³) at z~sqrt X, and twin rows have weight 1+o(1). We test ways to apply the external Hughes comparison to the unmarked part; the arguments below are not global impossibility statements. References to Hughes concern arXiv:2612.15815v1, https://arxiv.org/html/2612.15815v1.

## 1. Artificial multiplication does not create an admissible carrier

Theorem 12 transfers weights on a genuine marker product b dividing p+ν. An apparent way to retain g_z(p+2) as a function of its residual cofactor is to multiply the neighbour by a marker A, namely use N=A(p+2), choose b=A, and take h=p+2.

But the underlying comparison (2.2), lines 219–222, is for fixed affine data a,ν with L>a|ν| and the band primes not dividing aν. The artificial choice a=A, ν=2A includes the marker primes in these affine coefficients and violates precisely this condition. For any genuinely fixed A all the original growing band primes eventually exceed A. Multiplying the same input by a marked A therefore cannot invoke the stated transfer. A new large-variable-slope result would be needed.

## 2. A dense positive interpolation does not determine its constant term

For τ∈[0,1) define a completely multiplicative F_τ by prime values

    F_τ(r)=g_z(r)+τ(1−g_z(r))    (r≤z),
    F_τ(r)=g_z(r)                (r>z).

This gives a positive-coefficient polynomial in τ at each integer, whose constant term is the desired g_z. For each fixed positive τ the majorant works in Hughes Theorem 7 with density parameter δ=τ and fixed E_0: the harmonic mass of primes >z up to 2X is bounded, and Σ_{r≤2X} F_τ(r)/r=τ log L+O(1). The printed log-weighted comparison error is O(X L^(−1+τ/2+η)); at τ=0 the admissible δ=0 gives O(X L^(−1+η)). The exact Cramér prime-neighbour main in the critical problem is ≍X/L, not larger.

Thus precisely the critical constant coefficient can differ by a fixed multiple of X/L without contradicting ANY of these printed error estimates. Even if one evaluates all positive marked coefficients with Theorem 12 before subtracting them, the remaining unmarked discrepancy still has the same unresolved scale. Positivity of the interpolation coefficients does not give a lower bound for the constant coefficient from lower bounds for their sum at positive τ. This diagnoses the attempted inference, not a lower bound for the error for this particular g_z.

## 3. Divisor switching leaves a genuinely unmarked term

Put h_z=μ*g_z, so g_z=1*h_z and h_z(r^j)=g_z(r)^(j−1)(g_z(r)−1). Splitting the divisor expansion at a small power level at which BV applies (or at sqrt X with a suitable logarithmic margin) leaves a switched complement of the form

    Σ_{d large, e small} h_z(d) Λ(ed−2).

If e is marked, one can formally use its first-mark decomposition e=b s and place s,d in the cofactor h=s d; the restriction on the large d is independent of b. This is a plausible place to transfer the marked part (any resulting divisor-weight truncation must still be justified). We do not assert that this alone supplies the complete switched comparison.

The unmarked term e=1 is genuinely present. It asks for signed cancellation in Σ Λ(p) h_z(p+2), not for a positive carrier count. Its multiplicative majorant |h_z| is dense on small primes: on primes r its value is 1−e^(−z/r), with total reciprocal sum log L+O(1) in the dyad range. Theorem 7 with δ=1 therefore gives error of size X L^(−1/2+η), not o(X/L). Keeping the marked switched cofactors cannot be identified with controlling e=1. No additional signed cancellation estimate at the required scale was established in this trial.

## 4. A concrete obstruction to the full positive product-minorant carrier

This is a pointwise statement on the ACTUAL Cramér-supported input rows. It does not assume a random factor model or assert a bound on an unknown true-prime correlation.

Choose a fixed κ>0 and a fixed-proportion interval J=[R,1.25R] of a standard high subpower marker band, with log R of order L^κ. Fix the product C of the other marker primes (or C=1), all >2L, with CR=X^{o(1)}. Let w=L^B for a fixed B>0 admissible in Theorem 12. Use the first form p=Crh+2 with a genuine marker prime r∈J and a core cofactor

    h≡3 (6),    1.1 X/(CR)≤h≤1.5 X/(CR).

Then EVERY row has X<p≤2X for all large X, p≡5 mod6, and the desired neighbour is p+2=Crh+4. Here p is an integer input; the marker r is required to be a true prime. Let

    Λ_w(p) = ∏_{s≤w, s prime}(1−1/s)^(−1) · 1_{p is w-rough}.

**Proposition.** Suppose 0≤ξ,γ≤1 and ξ(Cr)≥η_X>0 for every genuine prime r∈J. If the proposed positive product minorant satisfies

    ξ(Cr) γ(h) ≤ g_z(Crh+4)
          for every such row with Λ_w(Crh+2)>0,             (10)

then uniformly throughout the same core cofactor interval,

    γ(h) ≤ η_X^(−1) exp(−z/(2L)).                           (11)

Consequently when η_X is at least a fixed inverse power of L, this entire positive product contribution on the standard dense carrier is negligible at every fixed inverse-log scale. The same obstruction holds if the marker primes are instead all restricted to a fixed reduced congruence class, even modulo a fixed power of L, wherever the corresponding Cramér row support is nonempty.

**Proof.** Fix any one actual integer h in the core. By the prime number theorem the product of primes 5<ℓ≤2L is larger than 2X for all sufficiently large X. Since h≤2X/(CR), some such ℓ does not divide h. Also ℓ does not divide C because the other markers exceed 2L. Impose the one reduced residue of the variable marker r

    r ≡ −4 (Ch)^(−1) mod ℓ.

This forces ℓ|Crh+4, while Crh+2≡−2 mod ℓ is a unit. Both 2 and 3 automatically pass in Crh+2 by the prescribed cofactor class and odd markers.

There really exists a PRIME r in this residue class and in J for which Crh+2 is w-rough. Indeed, on actual primes r in this fixed progression impose the further small-prime exclusions Crh+2≠0 mod s for s≤w, s>3, s≠ℓ. If s|Ch the condition is automatic; otherwise there is just one nonzero forbidden r residue. The standard dimension-one fundamental lemma on actual prime r, combined with BV in maximum reduced classes, gives

    #{r∈J prime in the ℓ-class with Crh+2 w-rough}
          ≫ R/(φ(ℓ) log R log w) > 0.

To check uniformity, all imposed moduli are ℓ times a squarefree divisor of the additional cutoff primes, disjoint from ℓ, with sieve level a small fixed power of R divided by ℓ. The cutoff w is polylogarithmic in R, ℓ≤2L≤(log R)^{O(1)}, and the interval length is a fixed positive fraction of R. BV's arbitrary fixed log saving absorbs the ℓ cost uniformly. The local product is bounded below by the usual c/log w product, since divisors of Ch only remove exclusions. The coefficient Ch affects only the choices of reduced residue, not the error modulus. All this remains true for the additional fixed or polylogarithmic congruence on r, choosing the witness ℓ not dividing that modulus as well; if its class itself forces failure of the p-rough condition, no model row in that class contributes at this h.

At the resulting witness (10) applies, but g_z(Crh+4)≤e^(−z/ℓ)≤e^(−z/(2L)). Since its ξ value is ≥η_X, we obtain (11). This uses a different witness marker if necessary for each h, but (11) is a bound on the same γ(h), which in a separated carrier must be independent of the variable marker.

For instance the model log-weighted mass of the whole product in this core is at most O(η_X^(−1)e^(−z/(2L))· X log w/(C log R)), by counting r and h and using Λ_w≪log w. Summing a fixed number of other marked-band products costs a bounded reciprocal harmonic sum. A positive sum of such full-carrier minorants also inherits the obstruction term by term, provided the number and weights have fixed polynomial-logarithmic cost.

This shows explicitly why replacing the unmarked atom by a positive pointwise separated **full dense carrier** on the other neighbour does not supply mass: each cofactor has an actual Cramér-supported residue witness at a small prime that suppresses the target weight exponentially. The proof does not require the witness input Crh+2 itself to be prime. Accordingly it does NOT rule out inequalities known only on already true-prime rows, highly selective/sparse marker masks not uniformly positive on such an interval, signed product decompositions, or a new genuinely joint distribution result. Those are different mathematical steps.

## Outcome

None of these four trials gives a true positive lower exceeding the critical false ceiling. The fourth is an actual separated-positive-minorant obstruction rather than another criterion for twin infinitude. The required prime/prime atomic contribution remains unmarked in the existing comparison; no assertion of a proof of the twin prime conjecture or of a universal no-go theorem is made.
