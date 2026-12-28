# The companion's rough-integer slot: a new sufficient carrier, and the actual norm tradeoff

R46. The original companion really has a long rough-integer-slot theorem and a positive smooth-predecessor extraction using that slot. We distinguish its actual growing-band carrier (whose +3 version can be adapted) from the proposed fixed-band/disjoint carrier (not yet covered by that theorem). A rough slot increases the local harmonic density, but the increase in the candidate mass and the possible overlap multiplicity must both be counted. No signed neighboring-prime comparison or twin-prime theorem is proved.

## 1. Primary-source assumptions, not a fixed-band theorem

Use the official companion *Weighted dilation graphs, smooth shifted primes and totient fibers*, September 24, 2026, [§04 shifted correlations](https://github.com/openai/math/blob/main/preprints/Weighted-Dilation-Graphs-Smooth-Shifted-Primes-and-Totient-Fibers-September-24-2026/build/sections/04-shifted-correlations.tex), [§05 Type II](https://github.com/openai/math/blob/main/preprints/Weighted-Dilation-Graphs-Smooth-Shifted-Primes-and-Totient-Fibers-September-24-2026/build/sections/05-type-ii.tex), and [§06 prime extraction](https://github.com/openai/math/blob/main/preprints/Weighted-Dilation-Graphs-Smooth-Shifted-Primes-and-Totient-Fibers-September-24-2026/build/sections/06-prime-extraction.tex). These are the primary rough-slot source, distinct from #011's all-prime parity carrier. The following TeX anchors specify the exact assumptions.

* eq:endpoint-form in §04 has F_0(n)=sum_(m p r=n_*) alpha_m chi_0(m)m^{i sigma_0} 1_(p in I_p,P^-(p)>W) p^{i sigma_1} c_r. The variable p is an **integer**, I_p is in a fixed polynomial-height interval [x^tau,x^eta] with 0<tau<eta<1/4, and W=exp(sqrt L). The m coefficients are also W-rough, bounded by a fixed log power, and at least one endpoint satisfies the original character/Mellin discrepancy. The correlation theorem thm:shift requires a nonzero fixed-log-power shift, polynomial log cutoffs/phases and the original small/big groups of cardinalities comparable to log L with primes in separated subexponential ranges. It does not assert the same theorem for an arbitrary bounded coefficient on the rough-integer factor or for the proposed finite low-height groups.
* eq:typeii-rough-slot and thm:typeii in §05 explicitly replace one original labelled prime slot in a fixed band by an integer p in the same polynomial-height band with P^-(p)>W. This slot is always assigned to h. Its top exponent eta_* must be below b_*/4 on the Type II factor range U,V>=x^b_*.
* Every other ordinary slot is a prime. The theorem also explicitly requires the geometric band sequence s_j=s' L lambda^-j with ending scale s_jx between fixed positive multiples of log L, the next-band inequality (r0-1)c1/lambda>=c2+1, and the original group geometry. The small ending scale is what gives the allocation residual O(log L), and hence the determinant shifts bounded by a fixed log power. A fixed **number** of ordinary bands ending at fixed positive exponent has ending scale O(L), not O(log L); the stated theorem cannot be applied to that replacement. In particular simply choosing a finite palette disjoint from the integer slot does not prove Type II for it.

The source §06 candidate uses q=1/2, ell=1 for W_ell, the original growing prime bands, and the one rough slot at a sufficiently late fixed band j_**. Its whole weight A_r(u)=a_Q(u_*) W_1(u) has **no additional parity projection**. The paper proves:

    X_r=sum_u A_r(u)Psi(u/x) ~asymp x H_Q^r H_P/L,  X_r>=x L^-C,
    A_r(u)<=L^C tau(u_*),

and all supported prime factors of u are >=L^20. A free pure prime in the highest Q_0 band realizes the local mass comparison; the exceptional rough slot can remain in the unrestricted small-height tail. Type I is proved by extracting the same free Q_0 pure prime with residual b(r)<=L^C tau(r), not by assuming that the rough slot itself is prime. In the actual balanced box, the complete micro-slot assignment explicitly includes the rough integer, with all of its factor values in the micro divisor; the omitted macro slots are pure primes so their normalized count is bounded by one. These facts will be needed for the shifted variant.

## 2. New positive model on the actual growing-band rough carrier

Keep this *whole* companion A_r, not a fixed external marker subset, and no parity condition on u. Let N=2u+3, P=N-2=2u+1, and fix Q=6M and N==1 mod 6, N==a mod M with a primitive and neither 2 nor 3. We may adapt the companion extraction, conditional on its stated analytic inputs, just as in the separate R44 audit of the all-prime parity carrier. The following checks are what license that transfer; we do not invoke the printed shift +1 theorem at shift +3.

1. Candidate mass and pointwise bounds just quoted depend on u, not the affine form. The rough slot is group-free, all its primes exceed W>L^20, and every supported u is a unit at Q. The fixed class is the same reduced u residue as R44.
2. For the needed weighted maximum-class Type I estimate, repeat companion §06 prop:typeI with the exact free Q_0 convolution. Its b(r)<=L^C tau(r) gives the squared sum UL^C by fixed divisor moments on each residual dyad, and the first moment UL^C in the small-conductor regime. Thus the R44 fixed-class weighted-congruence modification applies: the primitive large-sieve bound absorbs tau(f)<<_epsilon f^epsilon via its strict power margin, the imprimitive harmonic sum costs O(L^2), and the principal omitted-coprime correction is O(X_r L^-17) since each actual support prime is >=L^20. The maximum over reduced classes comes after the triangle inequality in character orthogonality. This supplies the same sufficient log-precision weighted sum, not an assumption of unit independence.
3. Repeat companion §05 Type II with the actual equations mn=2eh+3, retaining the original 3-free e in the nonnegative Cauchy enlargement. The R44 exact determinant check applies verbatim: m'-m=2ek, h'-h=kn, z+3k=mh'; the 3-unit restriction is enforced by the difference of characters mod 2|k| and 6|k|. The pulled n cutoff has final term 3/m, all Fourier costs and allocation ranges are unchanged. The companion *rough-integer endpoint* theorem permits the genuine nonzero fixed-log-power shift 3k. Its h core now contains the rough integer, not the #011 prime-only endpoint. Fixed unit N classes and log-power pins on P=N-2 are pre-Cauchy factor-character twists as in R44. No group parity-twisted correlation is needed for A_r.
4. In §06 extraction the initial true unit bad roots on u are -3/2,-1/2 at ell outside Q, distinct units, giving the same joint product V_{1,Q}(z)K_Q(w) of R44. The unbalanced proxy/density argument concerns ordinary factors of N, not the source slot type; its actual Type II inputs and the weighted Type I statement just checked give the same prime-pin main with logrough upper polynomial on P. In the balanced box the actual micro assignment includes the whole rough integer r. The omitted prime bands remain pure primes, so the source minorization/upper-mask proof and its harmonic identities remain valid. The product congruence is 3 modulo the micro divisor, the additional fixed class has base factor <=1/phi(Q), and the actual residue roots in the box are products 0,3,2, as in R44. The fixed micro gap is chosen before placing the late exceptional slot, as in companion §06; its harmonic mass is present in both H_Q^mic and H_Q^r and cancels in their comparison. The lattice rounding and averaged group Euler factors are unchanged. Thus the R44 balanced constant order is preserved for this different source, without any squarefree loss or even-multiplicity conclusion.

It follows by these same preliminary sieve, composite subtraction and positive residual steps that, on the original companion's growing-band rough-slot carrier A_r,

    T_B^r = sum_(N prime, fixed class) A_r(u)Psi(u/x) Lambda_w(P)
       >= c_r X_r/(phi(Q)L),                                   (1)

where c_r>0 is uniform in sufficiently large fixed M after the carrier geometry, and x thresholds may depend on M. This is a positive **model neighbor** prime atom; the preceding P is log-rough weighted, not asserted prime. The proof uses the companion analytic theorem inputs and the stated shift/class/logrough modifications, not a new external theorem for a finite band palette.

The whole-carrier cyclic false-composite upper in R45 also transfers: pin the true smallest C prime in the same finite narrow band, fix every actual slot except a free Q_0 **pure prime**, and apply the same three-root integer sieve to that prime, N quotient and actual P/model. The rough slot is simply one of the genuine fixed factors in this positive harmonic sum; its larger reciprocal mass multiplies both the pin upper and X_r. The parity-dropping step is unnecessary here. All supported source primes are large enough to make the omitted slope products bounded.

Consequently on this different genuine source define the R45 hard class/rough comparator G(N)=1_class F_C(N)J_tau(N) and Z_i^r=sum A_r Psi W_i(P)G(N), with W_A=(log P)1_Pprime, W_B=Lambda_w(P). After selecting M sufficiently large (or taking the corresponding sufficiently small false-band constant), the same proof as positive-rough-cyclic-comparator.md shows that

    Z_A^r >= Z_B^r - eta X_r/(phi(Q)L)
                  for arbitrarily large x,  eta<c_r/2,             (2)

is a **sufficient** condition for infinitely many twins. Under finite twins the true P,N-prime atom is eventually absent while (1) remains a positive model atom and the genuine false-composite contribution is bounded by its relative least-prime cohort. Neither the old parity weight nor the original signed comparator theorem is silently assumed to be the same object. Inequality (2) is not proved.

## 3. A weaker rough cutoff in the actual companion proof

There is a useful modest extension of the rough-slot estimate, without changing the source group ranges. Let the exceptional slot be rough at W_r=exp(L^b), with d<b<=1/2 where d is the upper big-group exponent. Keep the original W=exp(sqrt L) cutoff for the m proxy coefficients. This is a proof modification, not literally the printed theorem with W replaced everywhere.

The source §04 long-rough-polynomial lemma uses an upper rough sieve polynomial of degree O((log L)^2), level W^{O((log L)^2)}, error exp(-c(log L)^2)+level/P', and harmonic coefficient total O(log W). With W_r instead, the level remains x^o(1), the error is still smaller than every fixed log power at the true polynomial slot P', and the harmonic cost is O(log W_r). After fixing any retained d and character class, the long free variable is still of fixed-power size. The same derivative-test and partial-summation proof therefore gives the stated arbitrarily log-small large-time harmonic polynomial uniformly with this slot cutoff. All slot factors exceed the group primes and every fixed-log-power arc modulus. The companion's exceptional small-prime moment, sparse residual bound and low-time m discrepancy are unchanged.

The other place using W for that slot in §04 is the pointwise endpoint bound exp(O(sqrt L)) in transference pairing. For b>0.48 its replacement exp(O(L^(1-b))) is still harmless against the original moment R~L^0.52. For any b>d one can instead use the following standard clipping argument. In the original physical measure with a fixed actual ordered marked list product P(S'), n_* divides n/P(S'). The endpoint bound |F_0|<=L^C tau(n_*)^2 therefore supplies every fixed higher norm moment

    sum_(physical n~X) |F_0(n)|^j <= X L^C_j,

since for each list the corresponding divisor moment is O((X/P(S'))L^C_j) and the sum of 1/P(S') times the normalized list mass is <=1. The exponent is independent of the fixed J and probe counts. The same holds for the second endpoint. Clip each endpoint at a sufficiently large fixed log power (or only the first as needed); the squared L2 norm of the discarded part is smaller than X times any prescribed inverse log power by a higher moment. The physical absolute Schur bound is a fixed log power, so after the comparison parameters and absolute costs have been fixed this clipping removes negligible error in the residual physical pairing. The clipped endpoint is still mark-independent and its sup is within exp(O(sqrt L)), as required by the original transference corollary. The norm exponent used to choose the ideal and transfer targets was already fixed; changing the clipping threshold does not enlarge that exponent. Undo the clipping with the actual norm error **before** stripping shared labels and analyzing the ordinary convolution. All subsequent comparison arithmetic uses the original unmodified endpoint factorization. The Fourier tails in the lift continue to be controlled by the same absolute Schur/norm bounds.

Consequently the companion shifted theorem's proof works with this more slowly growing exceptional-slot rough cutoff (m still Wrough), using exactly the original high groups. The Type II proof is unchanged except the slot restriction: its large-group-part tail counts rough **m** divisors with the original W; the exceptional slot remains in h, avoids the group primes, and its coefficient bound still uses the ordinary divisor function. In §06 the candidate pointwise count may become exp(O(L^(1-b)))=x^o(1), which is still harmless even for the source distinct-prime counting conclusion, and the weighted mass, Type I and micro assignment proofs are unchanged. Hence the shifted positive model (1) and sufficient comparison (2) have the same proof for this relaxed rough-slot source. No new result about even Omega of 2u is inferred.

More generally the isolated long-rough-polynomial proof can use a log-power rough cutoff w_r=L^A when all group primes are below that cutoff and all required arc characters are units there (choose A after the fixed arc/group exponents); the sieve level is still x^o(1). This is **not** by itself a correlation theorem for the fixed low-height group family, because its small-prime exceptional-time and physical ideal/transfer parameters must also be checked. Nor does it extend the smooth allocation theorem to a fixed number of ordinary bands.

## 4. Relative norm arithmetic for a genuinely disjoint fixed-band design

Now consider the user's proposed different design: the ordinary slots are a fixed number of positive-power bands, every ordinary prime >x^zeta0, the rough integer r in [x^tau,x^eta] with eta<zeta0, and its roughness cutoff w_r excludes the chosen group primes. Also require the row support R=x^sigma rough with sigma above every ordinary band and eta, as in the fixed-power rough proxy redesign. Then the actual endpoint position z=m v r g gives a **unique** decomposition into m, the ordinary product v, the rough integer r, and the group product g: their prime palettes/ranges are pairwise disjoint. This is an actual benefit of disjointness, not an independence assumption. It is absent for the source with all growing ordinary bands.

For w_r=exp(L^b) (0<b<1) or w_r=L^A, the elementary long-interval rough sieve gives, uniformly on polynomial-height fixed-ratio intervals,

    sum_(r~R_0,P^-(r)>w_r) 1/r ~ const_interval V(w_r).

One may use the same growing-depth fundamental lemma as companion §06's ordinary proxy denominator; the sieve moduli are x^o(1), remainders power-small. Partial summation over the full positive log-width band [x^tau,x^eta] then gives

    H_r := sum_(r in band,P^-(r)>w_r) 1/r
         ~ (eta-tau) L V(w_r).

Thus H_r grows like L^(1-b) for exp(L^b) and like L/log L for log-power roughness. But the local harmonic factor is H_r/L, exactly the same relative localization as for a prime slot. Replacing one ordinary prime slot of harmonic mass comparable to one by this r increases the candidate mass (if its other fixed slots are localizable) by the same H_r factor. It does not remove the macro localization of the carrier.

For a fixed ordinary h profile of harmonic mass H_ord, put H_h=H_ord H_r. Its actual normalized coefficient is <=1 because of the disjoint r palette and exact ordinary factorial normalization. At a fixed graph position z~Z, m~U, fix the exact-count group product g. The ordinary harmonic product and r local window give at most C H_h/L mass. The actual Rrough m dyad has <=C U/L rows (ordinary small-power upper sieve). Use the R40 exact group-state normalized reciprocal mass <=1, with M=J+ell, and no other multiplicity, to obtain

    ||P_exact f||^2 << Z H_h/L^2.                                 (3)

The upper is uniform in the real endpoint phases of modulus one. Likewise in the long two-endpoint CRT orientation U^2/Z>=x^c, the R40 joint rough-support count has harmonic density H_h H_h'/L^4. The common divisor pin a|Delta in the rough slot costs <=C V(w_r)/a=O(H_r/(L a)) when a<=|Delta| is below the rough slot height by a fixed power. Indeed if a divides a true r then a is w_r-rough and r/a is w_r-rough in a polynomial-height fixed-ratio interval; the uniform sieve gives this bound. The ordinary pins are paid by their actual labelled capacities as before. For log-rough w_r=L^A and polynomial shifts take A>1 so the common prime correction remains bounded. This verifies the disjoint design's joint support scale on the same true endpoint products.

For fixed H_ord comparable to one, the ratio of separate L2 norm product to the actual joint rough-density count has the order budget L^2/H_h. It is therefore L^(1+b) for the exp(L^b) slot, L log L for log-power roughness, and at best L for a full positive log-width unconstrained integer slot. The prime-slot version with fixed ordinary profile had L^2. This is a useful partial reduction, but **at least one full logarithm remains**, from the other rare row density. In the disjoint design the generic one-end norm upper is sharp in some genuine dyad: total r reciprocal mass is H_r, ordinary fixed mass H_ord, the exact-count group normalized reciprocal mass tends to one when repeated marks are negligible, and actual prime m contributes harmonic mass >>1/L (with |alpha|>=c on true primes for the fixed-power rough proxy). Sum normalized endpoint norm squares over polynomial-height dyads (O(L) of them) to get a dyad attaining >>Z H_h/L^2. This is a true endpoint norm, not a lower on a signed correlation or on every exact e-target dyad.

## 5. Why the growing-band rough source does not automatically gain that norm improvement

The actual growing-band source does not have the disjoint r/ordinary palette: r may contain ordinary primes from lower bands above its rough cutoff. There is a concrete multiplicity effect, not merely an unknown divisor-moment constant.

Fix a late prefix branch putting every remaining band into h, and take zero slot phases and the genuine positive normalized ordinary coefficient. Choose a fixed later band J_1 beyond the exceptional slot and prefix cut, such that the total log size of all ordinary tail slots j>=J_1 is <=epsilon L, with epsilon smaller than the width of the rough-integer log band by a fixed factor. In the original lambda=2 geometry let B be the bands in this tail whose primes all exceed W_r=exp(L^b). There are

    |B|=(1-b) log L/log 2 + O(1)

such bands before this cutoff (the actual terminal band is much later). Every band in B has r0 ordinary slots, of reciprocal mass V_j=log(6/5)+o(1), uniformly as their minimum prime tends to infinity.

Let v_1,v_2 be squarefree ordinary products, identical outside B and with exactly r0 primes in each band of B. Put g=gcd(v_1,v_2), a=v_1/g, b'=v_2/g. The mismatch factors a,b' are W_r-rough and have size <=x^epsilon. For any W_r-rough integer s in a slightly narrower positive-width polynomial log interval inside the rough slot band, both r_1=b's and r_2=a s lie in the actual rough-integer band. They give two genuine representations of the same h=v_1 r_1=v_2 r_2. The reciprocal sum over such s is a fixed positive fraction of H_r. For these squarefree ordinary products the normalized ordinary coefficient is one (or an immaterial fixed factorial factor at the designated band).

In an individual band j, suppose the two ordinary products share r0-s primes and each uses s exclusive primes. The actual reciprocal pair weight is 1/lcm(v_1,v_2) on that band. Counting disjoint shared and exclusive sets from its prime harmonic measure gives, with power-small relative repetition error,

    sum_(band pairs) 1/lcm(v_1,v_2)
       = (1+o(1)) sum_(s=0)^{r0} V_j^(r0+s)/[(r0-s)!(s!)^2].

Relative to its single ordinary harmonic mass V_j^r0/r0!, the factor is

    F_j=(1+o(1)) sum_(s=0)^{r0} binom(r0,s) V_j^s/s!
         >= (1+o(1)) (1+r0 log(6/5)).

The source next-band room inequality forces r0>=6, so 1+r0 log(6/5)>2. All off-band choices may be restricted to squarefree products with negligible harmonic loss, since their primes are large. Multiplying the genuine harmonic pair factors over B and summing s proves for the positive rough-slot coefficient b_h(t) on the h ordinary part

    sum_t b_h(t)^2/t >= H_h L^(c_b+o(1)),
    c_b=(1-b) log_2(1+r0 log(6/5)) > 1-b.                       (4)

Here H_h is the *new* ordinary/rough harmonic mass. This is a lower bound from competing decompositions of the same integer; the h weights were not independently resampled. A true large-row Rrough cutoff above all source prime-factor heights isolates m uniquely from h, and a prime m subcohort with |alpha|>=c supplies harmonic mass >>1/L. Removing group primes and using the exact normalized squarefree group-state reciprocal mass (tends to one when the original marked-label repeats are negligible), summing over polynomial-height endpoint dyads gives some actual dyad with

    ||f_Z||^2 >= Z H_h L^(c_b+o(1))/L^2.

This is a broad-slot, zero-phase separated core lower bound, not a claim about every e-target dyad or an integrated signed correlation. But c_b>1-b means the potential L^(1-b) improvement from the rough-slot mass can be entirely offset or exceeded by overlap multiplicity in this genuine generic endpoint norm. Thus the proposed disjointness is mathematically important for using the gain. Merely switching from the all-prime carrier to the printed growing-band rough carrier does not justify a lower relative endpoint-norm budget.

## 6. Unsigned Cauchy scale is unchanged after proper renormalization

There is no corresponding difficulty for the *positive expanded* row counts, since their actual representations can be summed as positive labelled tuples. The R42/R45 unsigned natural scale extends with the rough slot and its new H_h, provided the same fixed power margins hold. Specifically replace the true designated primes p,p' in the h=A p,h'=A'p' proof by actual rough integers r,r' with r,r' at polynomial height and w_r rough. Keeping A,A',r fixed yields exactly the same n,r' progression from h'-h=k n. Require K_0<<r' by a fixed power so V/A'~r'/K_0 is long. Its mixed two-form upper sieve with n prime (or small-power rough) and r' w_r-rough gives a reciprocal r' sum

    << (V/H) g_0 V(w_r)/L * fixed singular factors
     ~ (V/H) g_0 H_r/L^2 * those factors.

The first fixed-ratio r sum costs H_r/L; common divisor pins a|k can be charged directly to the actual rough r since r/a stays power-long, as above. The genuine group pins and remaining ordinary labelled harmonic pins are paid as in R42 and the full-group addendum. Thus the true h,h',n pair bound retaining product harmonic masses is unchanged in the form H V H_h^2 H_P^2/L^3, with H_h now including the rough slot. Cross-singular weighting in R45 uses the same actual progression and mixed upper sieve, so its divisor expansion proof still applies. The e,m,m',N2,N2' affine roots and Q e/k savings are unchanged. Consequently the R45 unsigned inner bound Ux H_h^2 H_P^2/(Q^2 L^8) retains exactly the same newly normalized natural factor-dyad scale x H_Q^r H_P/(Q L^4). This is an upper on the actual positive expansion with all rough-slot representations, not a small signed comparison. The target X_r/(phi(Q)L) has increased by the same factor H_r, not a fixed target against a larger source norm.

**Judgment.** The actual growing-band companion alternative really does provide another positive shifted model and hence sufficient comparator (2), with no original parity requirement. A genuinely disjoint fixed-band rough slot would give the smaller relative endpoint norm gap of section 4, but the original allocation theorem does not cover that source and the growing-band overlap obstruction is explicit in section 5. Even the disjoint maximal rough-density gain leaves a row-density logarithm. The unsigned natural Cauchy normalization can be transported; the needed full coupled neighboring-prime signed comparison and the twin-prime inference cannot.
