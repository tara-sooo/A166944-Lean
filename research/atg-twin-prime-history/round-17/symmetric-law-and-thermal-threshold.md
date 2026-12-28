# Audit of official 007 on adjacent finite leaf profiles and exact terminal content

2026-12-28. This note verifies the proposed ordinary-density application of the external OpenAI mathematics result family 007, *Ordinary two-point correlations of multiplicative functions*, September 24, 2026. It also verifies the growing-quotient obstruction from actual prime rows. It does not independently reprove that external manuscript, assert a joint law on a prime-conditioned population, or prove an exact swap/twin lower bound.

## 1. Exact source statements and uniform nonpretentiousness

The official primary source was read directly:

* [Introduction source](https://github.com/openai/math/blob/main/preprints/Ordinary-two-point-correlations-of-multiplicative-functions-September-24-2026/build/introduction.tex), Theorem 1.2 (`thm:elliott`) and Corollary 1.3 (`cor:affine`): 1-bounded complex multiplicative functions, at least one ORIGINAL factor with inf_{|t|≤N} D(f,χ n^it;N)→∞ for EVERY FIXED Dirichlet character χ; ordinary normalized fixed-shift or fixed nonproportional affine correlation tends to zero. The fixed affine coefficients are positive leading and nonnegative intercepts, and no coprimality of the coefficients is required. The theorem is qualitative: no rate and no uniformity as the functions or affine moduli vary with N.
* [Affine/progression source](https://github.com/openai/math/blob/main/preprints/Ordinary-two-point-correlations-of-multiplicative-functions-September-24-2026/build/qualitative/affine-corollaries.tex), `prop:affine-progression`, directly includes every FIXED residue class (not only unit classes), through all real cutoffs. Character twists and finite prime modifications preserve the needed property in its preceding lemmas. This also explicitly supplies the dilation lemma used to prove Corollary 1.3.
* [Official comparator display](https://github.com/openai/math/blob/main/lean/OAI/NumberTheory/TwoPointCorrelations/FinalMain.lean#L24-L35) states the fixed binary and affine conclusions under uniform nonpretentiousness. This is a statement/reference check only; no independent formal replay is asserted.

Consider the actual complete prime histories from `audit-leaf-character-rigidity.md`: each terminal twin pair contributes a single basis vector, and Φ is the completely additive sum of terminal-pair occurrence vectors on the integers coprime to six. Choose a fixed finite abelian quotient π of this free leaf group onto G (if only a map is supplied use its actual image as G), and write V(n)=πΦ(n). No finiteness of the true terminal set is necessary to define a fixed quotient. For a character χ_G of G, let g(n)=χ_G(V(n)) on units of six, and put g(n)=0 when n divisible by 2 or 3. This is a fixed 1-bounded completely multiplicative function with finite-order values on the units of six and satisfies g(p)=g(p−2e(p)) for every true prime p>3. Distinct characters of the quotient give distinct functions, because every basis vector is the history of a real terminal prime and π is onto.

By the finite-order rigidity of `audit-leaf-character-rigidity.md` §4, unless g is principal on units of six or equals χ_12 there, its pretentious distance diverges against every FIXED χ and FIXED t. The proof of that earlier lemma uses the harmonic BT bound on true neighbor divisibility plus a fixed-CRT residue comparison to classify the invariant periodic characters (only 1 and χ_12), and works for finite-order complex values because their nonidentity ratios have a fixed gap from 1. This part of the prior lemma requires no Hughes input and no hypothetical finite total rank.

To upgrade exactly to official 007's uniform-in-t condition, fix one Dirichlet character χ and take a common positive integer m divisible by the root-of-unity orders of g and χ at all unramified primes. On primes outside 6 and the conductor,

    1−Re(p^(−imt)) ≤ m²(1−Re(g(p) conjugate(χ(p)) p^(−it))).

This is the elementary unit-circle inequality |1−u^m|≤m|1−u| squared. The finitely many omitted primes contribute O_{m,χ}(1), so

    D(1,n^(imt);X)² ≤ m² D(g,χ n^(it);X)² + O_{m,χ}(1).     (1)

For 1≤|t|≤X use the already applicable primary result of Matomäki–Radziwiłł–Tao, [An averaged form of Chowla's conjecture, Lemma C.1, (C.1), p. 23](https://sites.math.rutgers.edu/~mr789/chowla.pdf#page=23), whose exact statement covers any real 1-bounded multiplicative f, fixed χ, 1≤|t|≤x. With real f=1, principal character, prime cutoff mX and frequency mt, it gives D(1,n^(imt); mX)≥(1/4)√loglog(mX)−O(1). The tail X<p≤mX changes the squared distance by O_m(1). Combine this with (1) to get divergence uniformly on 1≤|t|≤X. This uses the primary large-height lemma also cited in official 007's `affine-corollaries.tex`, and avoids needing a separate formulation of the Vinogradov–Korobov zeta bound. Equivalently that bound and the Euler logarithm at 1+1/log X would give the same result.

On the compact interval |t|≤1, each cutoff squared distance is continuous in t and nondecreasing with X. Pointwise divergence for every fixed t was already established in the finite-order rigidity lemma. For any threshold choose finitely many open neighborhoods covering the compact interval at which a sufficiently large cutoff distance exceeds it; monotonicity gives one common cutoff. Thus compactness gives uniform divergence there. Consequently

    inf_{|t|≤X} D(g, χ n^(it);X)→∞

for each FIXED χ, exactly as required in the primary source. No claimed uniformity over  growing conductors or growing quotient orders is involved.

## 2. Genuine ordinary distribution of the adjacent pair

For n≡5 mod6 we have n mod12 equal to 5 or 11, and n+2 equal to 7 or 1, respectively. Thus χ_12(n)=χ_12(n+2), and the two equal-sign phases each occupy half the full lattice. If a character ψ of G realizes the function χ_12 on units of six, it is nontrivial and unique by surjectivity; otherwise no such character exists. Define

    A_G = G×G if no such ψ exists,
          {(v,w):ψ(v)=ψ(w)} otherwise.

In the second case this is an index-two subgroup. For any character pair of G×G which has at least one nonperiodic character function, apply official 007 Corollary 1.3 to the two fixed affine forms of the same integer parameter n=6j+5, n+2=6j+7. They have positive leading coefficients and distinct determinant 12. By §1 at least one original factor satisfies the exact uniform nonpretentiousness hypothesis. Its ordinary correlation tends to zero. The only remaining Fourier terms are the principal-principal term (mean 1), and, if ψ exists, ψ⊗ψ (mean 1) and the two mixed terms (mean zero by the two equally frequent mod12 phases). Finite Fourier inversion shows

    Law(V(n),V(n+2) | n≡5(6), n in a growing initial interval or dyad)
       → Uniform(A_G).                                      (2)

This is an ordinary natural-density statement. A dyad follows either by taking the difference of the endpoint sums, or by direct normalization. There is no growing-G conclusion. The same proof works after fixing any class of n modulo an integer Q coprime to 6, since the combined progression has step 6Q and its two mod12 phases still alternate and are equally frequent. The theorem also applies to nonunit classes of n modulo Q, as stated in the primary source; the two actual integer arguments remain in the units of 6, not necessarily Q. In contrast if one independently fixes the mod4 phase, and ψ exists, the appropriate distribution is the compatible coset ψ(v)=ψ(w)=that fixed phase, NOT the full distribution on A_G. Any more general conditioning must respect this explicit periodic obstruction.

The earlier `audit-leaf-character-rigidity.md` established the one-variable integer law for fixed quotients, and the fixed-quotient diagonal equality is the immediate special case of the present two-site Fourier argument. The substantive new combined conclusion here is independence from the exact original endpoint content on the *same two integer rows*, plus a quantified limit to growing-precision mixing below.

## 3. Exact full terminal content and joint independence

Let S be the actual set of all terminal endpoints (both signs of each eligible twin pair, of primes >3), and write

    C(n)=∏_{q∈S}q^{v_q(n)}.

This is the exact original-integer content in Round 16, not the upper-only content of the earlier one-root prime test. Brun's upper sieve implies Σ_{q∈S}1/q<∞ and #S≤B=O(B/log²B).

Fix a finite sublist S_0. For every q∈S_0 the simultaneous valuation conditions v_q(n)=k, v_q(n+2)=l are finite congruence conditions modulo q^(max(k,l)+1). Since q≥5, both cannot be positive, and all other cases are ordinary CRT classes. On the uniform n≡5 mod6 lattice, the limiting local probabilities are exactly

    Pr(k=l=0)=1−2/q;
    Pr(k=j≥1,l=0)=Pr(l=j≥1,k=0)=(1−1/q)q^(−j).

Independence of these local pairs across distinct q follows from CRT on the ORIGINAL n. On each fixed resulting CRT class the conditional pair-profile law is exactly (2), because the lcm of these moduli is coprime to six and does not fix the mod4 phase. Thus the limiting finite-list content pair and profile pair are independent, including for nonunit and exact valuation conditions.

Let the independent random local pairs of exponents for q∈S have the preceding probabilities. Their content products Z_1,Z_2 are finite almost surely, since Σ_{q∈S}2/q<∞. The joint law with A_G can be obtained by first truncating S at q≤Y and the exponents at any fixed cut K. In this finite test the CRT statement establishes every cell limit. The exponent truncation errors at a fixed finite S_0 tend to zero with K by the ordinary prime-power residue densities (or a trivial integer count). On the actual n≤B in the six-lattice, any omitted endpoint q>Y dividing n or n+2 has at most B/(6q)+1 representatives for each of the two divisibility tests. Summing over q∈S up to B+2 and normalizing by the lattice size bounds the omitted-event probability by

    O(Σ_{q∈S,q>Y}1/q + #S≤(B+2)/B).

The first term tends to zero as Y→∞ and the second as B→∞. The limiting independent model has the same reciprocal-prime tail bound. Consequently truncation, followed by the finite Fourier/CRT law, proves joint convergence in total variation

    Law(C(n),C(n+2),V(n),V(n+2))
       → Law(Z_1,Z_2) × Uniform(A_G)                        (3)

on the same physical six-lattice integer population (and its dyads). This is not an assumption of complete independence of actual prime factorizations; the limiting local law is derived at finite cutoff and the full products are tight. In particular, all-endpoint-free actual integers satisfy

    Pr(C(n)=C(n+2)=1, (V(n),V(n+2))=(v,w))
       → [∏_{q∈S}(1−2/q)]/|A_G| > 0,                      (4)

for every allowed pair (v,w)∈A_G; disallowed pairs have probability zero. The product is positive by Brun's convergence. Beyond the finitely small integers, C(n)=C(n+2)=1 excludes the fixed pair F²(n)=n,F²(n+2)=n+2 by the exact terminal-support characterization of Round 16, hence these are actual FALSE rows for either the complete fixed-pair or true-swap tests. The arithmetic result (4) does not establish positive mass of the exact unprojected history equality or the true-swap atoms. A finite quotient does not distinguish all real histories.

## 4. Actual wrong diagonal mass and a lower bound on any growing-quotient mixing error

There is an additional direct lower bound on real primes, independent of official 007's comparison, which explains why one cannot extrapolate its fixed-quotient error to arbitrarily fine resolution. Here S consists of all endpoints, including 5; therefore do NOT specialize the prime cohort to 23 mod30, as that would force an endpoint in p+2. Use all actual lower primes p≡5 mod6 in (B/2,B]. For every fixed finite cutoff Y exclude all q∈S with q≤Y from p+2 by the unit-class restrictions p≠−2 mod q. By PNT in the resulting fixed CRT classes the positive main prime count is

    ≍ B/log B · ∏_{q∈S,q≤Y}(1−1/(q−1)) ≫ B/log B,

with an eventual lower constant independent of Y, since the full product is positive. For omitted Y<q≤√B, Brun–Titchmarsh in the joint unit class modulo 6q bounds the lost prime count by O((B/log B) Σ_{q∈S,q>Y}1/q), arbitrarily small by choosing Y large fixed.

For q∈S with q>√B dividing p+2, write p+2=cq. If c=1 it is an actual twin, of count O(B/log²B). Otherwise c≥5, and the three distinct forms

    q, q−2e(q), cq−2

are all actual primes. Split the two possible true signs e(q). The usual three-form upper sieve at scale B/c≫√B, with exceptions only at divisors of 2c(c−e(q)), gives count O(B F(c)F(c−e(q))/(c log³B)) for each c, where F(m)=∏_{ell|m}(1+C/ell). Each factor is bounded pointwise by a power of H=loglog B, uniformly for c≤O(√B), as follows from the prime reciprocal divisor estimate. Summing c harmonically contributes O(B H^{C'}/log²B)=o(B/log B). This is enough; the finer c-averaged estimate is unnecessary. Remove also the terminal prime p itself (O(B/log²B)). Therefore on the very same zero-content integer cohort there are

    ≫ B/log B distinct actual nonterminal lower primes p with
         C(p)=C(p+2)=1,   Φ(p)=Φ(p+2) EXACTLY.              (5)

The exact full profile equality here is just the defining prime history identity, since all the factors of its actual eligible neighbor p+2 are used in the history. It is NOT the true swap F(p)=p+2,F(p+2)=p: those rows cannot be accepted as fixed pairs since C(p)=C(p+2)=1 and the integers exceed 1. Thus (5) is positive mass on real nonterminal wrong rows, even for a perfect equality test of the full history vector.

For an explicit growth obstruction take the 102 already known terminal-pair coordinates, project onto their quotient G_m=(Z/mZ)^102, and discard other coordinates. This quotient is surjective because each known terminal pair realizes its own basis. At any FIXED m, the limiting diagonal probability for uniform A_(G_m) is at most 2/m^102 (it is either 1/m^102 or 2/m^102, depending whether χ_12 factors through that quotient). By (3) this remains the conditional baseline on the exact zero-content cohort. But (5) gives an actual conditional diagonal proportion ≫1/log B for EVERY m, even for unbounded m as a simple consequence of exact vector equality. Consequently if m=m(B) has m^102≫log B, the discrepancy between the actual conditional distribution and its proposed fixed-group limiting law, tested on the entire diagonal event, is at least c/log B for sufficiently large B. The same is a lower bound on total-variation discrepancy. It is not, by itself, a lower bound of that size for an individual cell in G_m×G_m; the distinction matters as the number of cells grows.

Thus the fixed-quotient ordinary equality law cannot be extended to an o(1/log B) **diagonal-event or total-variation error** at this growing resolution. This is a concrete real-arithmetic reason, not just a lack of uniformity in the external theorem's statement. It is fully consistent with (2)–(4), which have fixed quotient, and with the open status of a true swap/twin lower bound. The positive equal-profile mass arises even with no terminal factors in either of the adjacent original integers; genuinely identifying the terminal atom remains indispensable.

## 5. A narrower unconditional upper bound for the actual micro-temperature sector

This subsection uses only the classical twin upper sieve, elementary integer counts and a positive Euler-product tail bound. It is independent of official 007 and of Hughes. It concerns the same two-row matrix of Round 16 (`stable-two-row-pressure.md`), whose exact local deficit on each dyad (B/2,B] is

    D_{t/L}(n)=Σ_{q∈S} f(t v_q(C(n)C(n+2)) log q/L),
    L=log B, H=log L, f(u)=log 2−log(1+exp(−u)).

Fix any t,δ>0 independently of B. Then

    #{B/2<n≤B:n≡5(6), D_{t/L}(n)≥δ} ≪_(t,δ) B/L,          (6)
    #{B/2<p≤B:p actual lower prime, D_{t/L}(p)≥δ}
                                          ≪_(t,δ) B/L².   (7)

These are upper bounds for the positive, potentially rare sector at the stated physical dyad width, not positive lower bounds on it.

Indeed f(u)≤u/2, so a row counted in (6) has C(n)C(n+2)≥B^(2δ/t); at least one of the two original integers x=n,n+2 has C(x)≥B^u with u=δ/t>0. Choose fixed K>0 sufficiently large that Ku>3, and then a sufficiently small fixed ε>0 such that Kε<1. For all sufficiently large B write s=1−KH/L, and use the following one-sided Rankin bound. Among x in a dyad (or its translate by 2), the count with C(x)≥B^u and every prime factor of C(x) at most B^ε is at most

    O(B) Σ_{d≥B^u, d supported on S∩[5,B^ε]} 1/d
          ≤ O(B L^(−Ku)) ∏_{q∈S,q≤B^ε}(1−q^(−s))^(-1).

For the first bound take d=C(x)≤B+2, note that it divides x, and bound the single divisibility class by O(B/d+1)=O(B/d). Extending the now-positive Dirichlet sum beyond B+2 is harmless. The Euler product is bounded by a constant independent of B: since s→1 and q≥5 it suffices to bound Σ_{q≤B^ε, q∈S} q^(-s). For q≤exp(L/H), q^(1−s)≤exp K and the full terminal reciprocal sum converges. Above that cutoff, q^(1−s)≤L^(Kε) and Brun's twin-prime reciprocal tail is O(H/L), so their product is o(1). This proves O(B L^(−Ku)) for the small-label-only part, on each side separately. No fixed finite-palette assumption is made.

For the other part some q∈S, q>B^ε divides an original side. The integer divisibility counts give

    O(B Σ_{q∈S,q>B^ε} 1/q + #S≤(B+2)) ≪_ε B/L

on either side (allowing the other integer freely), by the elementary twin upper sieve and its reciprocal tail. This proves (6). It is a narrower rare-event bound than the immediate O(BH/L) first-moment Markov estimate in the preceding Round 16 note.

For (7), first discard known actual lower twin primes at cost O(B/L²); each remaining prime p is nonterminal and C(p)=1. Thus reaching the threshold requires C(p+2)≥B^(2δ/t), in particular ≥B^u, and the small-label-only part just bounded among ALL integers costs O(B L^(-Ku))=o(B/L²). If some q∈S, q>B^ε divides p+2, write p=cq−2. The case c=1 was already a twin. For c>1 the three distinct prime forms q, q−2e(q), cq−2 have generic distinct roots outside the divisors of 2c(c−e(q)). As q≥B^ε, their actual interval scale B/c is at least a fixed power of B, and a uniform three-form Selberg upper sieve gives

    O_ε(B F(c)F(c−e(q))/(c L³))

per c and sign of q. Here F(m)=∏_{ell|m}(1+C'/ell) with fixed absolute C'. Since c>1 neither exceptional argument is zero. The elementary square moment Σ_{m≤T} F(m)^2≪T follows by expanding its squarefree divisor sum with coefficients at most C''^ω(d)/d and summing the convergent series Σ C''^ω(d)/d². Cauchy on each dyad of c (and the shifted argument c±1) therefore gives Σ_{2≤c≤T}F(c)F(c±1)/c≪1+log T, uniformly for T≥2. Summing the three-form bound over c≤2B^(1−ε) proves O_ε(B/L²) and hence (7). We have not imposed a prime-pair lower bound or used Hughes at this stage.

For t=1 there is also a deterministic strict one-sided gap, even without finite S. For a nonterminal true lower prime p∈(B/2,B], C(p)=1, so its nonzero local masses u_q are those of C(p+2) alone, with total U=Σu_q≤log(B+2)/L=1+O(1/(BL)). The number R of those nonzero masses satisfies R=ω(C(p+2))≪L/H, simply because the product of R distinct primes is at least (R+1)!, and C(p+2)≤B+2. For 0≤u≤2 one has the exact identity and uniform bound

    f(u)=u/2−log cosh(u/2) ≤ u/2−c u²

for an absolute c>0 (for example, use cosh x≥1+x²/2 and log(1+y)≥y/(1+y)). If U≥3/4, Cauchy gives Σu_q²≥U²/R≫H/L, dominating the overshoot O(1/(BL)). If U<3/4 then D≤3/8 directly. The empty support case has D=0. Consequently for every sufficiently large actual nonterminal lower prime in this same dyad,

    D_{1/L}(p) ≤ 1/2−c_0 H/L                               (8)

with absolute c_0>0. A genuine twin p instead has C(p)=p, C(p+2)=p+2, so D_{1/L}(p)=f(log p/L)+f(log(p+2)/L)=2f(1)+O(1/L)>1/2. This proves a strict separation on the TRUE prime-root population without a finite twin assumption, with the exact common dyadic temperature and the cell-endpoint overshoot included.

These upper bounds help localize the missing transfer. Ordinary 007 gives qualitative o(B) correlation errors for fixed functions and moduli on all integers, whereas a fixed positive deficit sector can have at most O(B/L) rows by (6), and at most O(B/L²) true prime rows by (7); the strict half-threshold on the latter is exactly the twin atom by (8). The asserted theorem 007 gives no quantitative error at these selected scales or for the varying temperature weights. Likewise the previously audited Hughes sparse-majorant comparison of fixed positive functions with smaller density gives guaranteed one-log-weight error no better than B L^(−1+η) in its δ=0 regime, larger than the B/L weighted prime-sector upper scale here; it supplies no strict one-sided surplus on this particular observable. These comparisons are statements about the LIMITS of the cited estimates, not claims that their actual errors must be that large for a specially chosen variable function. The unconditional arguments proving (6)–(8) used none of those external comparison results. No legal positive lower transfer to the strict limsup target has been found.
