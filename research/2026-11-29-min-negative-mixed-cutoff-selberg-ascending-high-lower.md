# Asymmetric mixed-cutoff Selberg lower sieve and actual ascending polynomial HIGH chains

2026-11-29 JST, Issue #10. Continue 4459cd8b13368750aa094e884785283d62aa2be0. This changes direction from excluding exit scales on the occupied third-HIGH cohort to constructing actual large exits by a lower sieve on simultaneous source forms. The new cohort is DIFFERENT from the forced third-HIGH population with p>=R^.189. We obtain positive paper-level lower bounds on consecutive ascending polynomial HIGHs at explicitly separated exponents, e.g. third HIGH near R^.04 then fourth near R^.13, and third/fourth/fifth HIGHs near R^.02,R^.05,R^.10. We also obtain quiet first-height records beyond explicit previous polynomial HIGHs, including .08->.124 and .02->.19. No claimed lower for a large exit of the old .189 cohort, no .35 or M85, no twin proof or Lean/independent specialist review.

## 1. Literature and analytic approach

The basic Selberg lower weight is the classical Lambda^2 Lambda^- sieve. Reopened Craig Franze, Sifting Limits for the Lambda^2 Lambda^- Sieve, arXiv:1012.3809 (2010 preprint), https://arxiv.org/abs/1012.3809 (expanded source text, Sections 1--3, Lemma 1, equations (6)--(13), (23)--(27), Table 1). The ordinary single-cutoff dimension-four DHR sifting limit is about 9.072, and the paper reports the Selberg alternative 8.522. Our application below has multiple different cutoffs, not a claim that these tabulated single-cutoff limits apply directly. The new deduction uses the elementary Selberg diagonalization with the actual variable density and a rigorously enclosed limiting functional. It avoids all prime-product distribution estimates, including the unresolved relation with polynomial pins in the earlier .189 source. Only counts of integers in one CRT progression, Mertens, ordinary reciprocal prime estimates and elementary local algebra are used. No literature novelty claim. The DOI for Almost-prime polynomials at prime arguments was inaccessible; it is not an input.

## 2. Exact mixed-cutoff lower functional

Fix m positive cutoffs c_1<...<c_m, each corresponding to TWO spatial forms; additional four tiny-cutoff source forms will be handled below. Let a fixed finite set of pin labels define a CRT progression of even integers x in a slab of length comparable to R, with modulus M. For each unpinned odd prime l in the sifting set, let nu_l be the number of distinct forbidden residues among the forms whose cutoff includes l. Exclude from the sifting set a fixed small-prime modulus at which the prescribed progression already guarantees units. All remaining g_l=nu_l/l lie in (0,1), and are bounded by a fixed number divided by l. For squarefree d, the exact CRT count for the conjunction of divisibility by some active form at every l|d is
    X g(d) + O(nu(d)),
    X=slab_length/M, g(d)=prod g_l, nu(d)=prod nu_l.
This is a distribution statement for integers, not prime or almost-prime rows.

Write V=prod_l (1-g_l), f(d)=1/g(d), f'(d)=(f*mu)(d), so 1/f'(l)=g_l/(1-g_l). Choose xi=R^u with fixed u>0, and
    P(w)=w-3w^2+6w^3 for w>0, P(w)=0 for w<=0,
    zeta_d=P(u-log d/L), L=log R.
Only squarefree d supported on sifting primes are used. This is nonnegative: P(w)>0 for w>0; on the chosen interval 0<=w<=.41 it is increasing and 0<=P(w)<=w. Define
    lambda_d = mu(d) f(d) sum_(r:d|r) zeta_r/f'(r).
Then lambda_d=0 for d>=xi, and lambda_1=sum zeta_r/f'(r)>0. Normalize by lambda_1. For an integer x, let B(x) be the squarefree product of the sifting primes at which it belongs to a forbidden residue. The pointwise inequality is
    1_(B(x)=1) >= (1-sum_(l|B(x)) 1) (sum_(d|B(x)) lambda_d/lambda_1)^2.
For B=1 both sides are one; for a single bad prime the RHS is zero; otherwise it is nonpositive. In particular this is an actual lower weight, not an interpretation of an upper bound as a lower.

For completeness the diagonal identities (the special cases of Franze Lemma 1) follow by expanding
    f((d1,d2)) = sum_(r|d1,d2) f'(r)
in f([d1,d2])^{-1}=f((d1,d2))/(f(d1)f(d2)), using Mobius inversion defining zeta. For the additional pin l, separate terms divisible by l in the two lambda sums; the same identity on primes other than l yields
    sum lambda_d1 lambda_d2 g([d1,d2]) = sum_r zeta_r^2/f'(r),
    sum lambda_d1 lambda_d2 g([l,d1,d2])
       = g_l sum_(r:(r,l)=1) (zeta_r-zeta_(rl))^2/f'(r).
These identities also hold when a particular zeta_(rl) is zero. An exact finite audit of these identities is provided in the companion geometry audit.

Let S_R=log r/L for the probability measure Pr(r)=V/f'(r) on squarefree r, i.e. each prime is included independently with probability g_l. The normalized main term is
    X V I_R/(E P(u-S_R))^2,
    I_R=E P(u-S_R)^2
       -sum_l g_l E_{excluding l}[ (P(u-S_R)-P(u-S_R-log l/L))^2 ].       (1)
This independence is an algebraic Euler-product model for the sieve MAIN TERM, not independence of actual roots or events. Also |lambda_d|<=||P||_infty/V by the inverse formula and summing the positive Euler product. Once the limit of I_R is positive, the denominator E P is bounded below by a positive constant (the law and P are nonnegative, with E P^2>0), hence the normalized coefficients are uniformly bounded.

The error of the pointwise weight expansion is O(R^(2u+c_m+o(1))) per progression, or O(R^(2u+c_m) L^C) with fixed C, since every lcm [l,d1,d2] is <=R^(2u+c_m+o(1)) (constant multiples on cutoffs are harmless), and for a squarefree lcm k the multiplicity is <=(1+omega(k)) 3^omega(k). Multiply by nu(k) and use the elementary fixed-divisor-power mean bound. Thus a fixed strict margin 2u+c_m+log_R M<1 suffices, uniformly in the chosen label tuple.

## 3. Limit law with different cutoffs, and tiny presieve

Assume all form shifts are distinct integers of magnitude R^O(1). Outside primes dividing their nonzero difference product and the pin modulus, nu_l equals the number of active forms. The product of differences has logarithm O(L). Its collision contribution to any log-scaled Laplace exponent is o(1) uniformly: sum_(l|det) log(l)/l = O(log L)+O(1/L) by splitting at L^2, Mertens below and log|det|/L^2 above. The same is true of the finitely many pins, whose minimum exponent is fixed and positive. Fixed small primes also contribute o(1). For fixed s>=0 the product formula for E exp(-s S_R), together with Mertens and the negligible sum of squared logarithmic factors, gives the limit
    E exp(-s S) = exp(-2 sum_(j=1..m) integral_0^c_j (1-exp(-s t)) dt/t).     (2)
It is the law of the sum of independent Poisson jumps of intensity 2 dt/t on each (0,c_j]. One may define it by cutting off jumps below epsilon and letting epsilon->0 in L^1; their discarded mean is 2m epsilon. In (1) the Lipschitz bound |P(w)-P(w-t)|<=2t on the chosen range gives an O(epsilon^2) bound for the aggregate l with log l/L<=epsilon. For the other primes, excluding a single prime changes the distribution by probability O(R^-epsilon), and Mertens plus weak convergence of the law gives the Riemann integral uniformly in the label tuple. For example, the family of functions of S indexed by t in a compact interval is bounded and uniformly Lipschitz, so weak convergence is uniform over it by a finite mesh. Consequently the limit of (1) is
    I = E K(u-S),
    K(w)=P(w)^2 - 2 sum_j integral_0^c_j (P(w)-P(w-t))^2 dt/t.             (3)
K(w)=0 for w<=0.

For the actual chains there are two earlier tiny HIGHs r,q, with four extra source forms sifted through 4R^eta. This adds an independent jump component with intensity 4 dt/t on (0,eta] to (2), and an extra negative integral with the same intensity to (3). Its expected added displacement in S is 4eta. For any fixed certified positive margin in (3), choose eta sufficiently small to retain a positive limit by the Lipschitz bound on K and the O(eta^2) bound for the extra negative integral. This is a quantitative continuity argument; it does NOT omit the four actual source forms or presume a lower for the earlier dynamics. Uniform V>=c L^(-2m-4) holds for all admissible label tuples: for primes beyond the fixed small modulus use nu_l<=2m+4 and Mertens. Collisions only increase V. All exponents eta and pin ranges are fixed once chosen. Thus (1) gives an actual lower count >=c X/L^(2m+4) per admissible progression, whenever the cutoff/level budget has a fixed margin and (3) is positive.

## 4. Outward interval certificate of (3)

Here no probabilistic simulation or floating-point quadrature is used for the sign. Let a=min c_j and k=2m. The probability law (2) has no atom at zero (its Laplace transform tends to zero). Differentiating the transform shows the measure x dF(x) equals 2 sum_j of the convolution of dF with Lebesgue measure on [0,c_j]. Hence F has continuous density on x>0, with
    x F'(x)=k F(x)-2 sum_j F(x-c_j), F(x)=0 for x<=0.
On (0,a] this gives F(x)=C x^k with C>0. Positivity follows, for example, from the event of no jumps above a sufficiently small threshold and Markov on the remaining small jumps. For the sign of (3) we may scale F by 1/F(a), so F(x)=(x/a)^k for x<=a. Set G(x)=F(x)(a/x)^k. The exact derivative is
    G'(x)=-2 a^k sum_j F(x-c_j)/x^(k+1).
On a grid with spacing 10^-5 and all c_j integral grid points, the delayed arguments are already known at both cell endpoints. F is nondecreasing, so the exact integral of x^(-k-1) against lower/upper endpoint values yields outward lower/upper updates for G and F. Enforce monotonic lower/upper endpoint bounds, with nonnegative F.

For w>0 and h=min(w,c_j), the integral in (3) is
    A^2 h^2/2 + 2AB h^3/3 + (B^2+12A) h^4/4
      + 12B h^5/5 + 6 h^6 + P(w)^2 max(0,log(c_j/w)),
    A=1-6w+18w^2, B=3-18w,
because P(w)-P(w-t)=A t+B t^2+6t^3 up to w, and is P(w) thereafter. All polynomial terms use exact rational integer numerators. Logs use range reduction to [1,2], 32 terms of atanh series and explicit outward tail. The kernel is globally Lipschitz with constant <=8 on the tested domain u<=.41 and sum c_j<=.25: 0<=P<=.41, 0<=P'<=2, each difference is <=2t with derivative of absolute value <=2; the derivative bound is <=1.64+16 sum c_j<=5.64, and the stated 8 is safe across the finitely many joins.

Use left endpoints for K(u-x) in the Stieltjes integral on [0,u]. Summation by parts expresses the grid sum as sum of successive kernel differences times F at right endpoints, including the last endpoint (K(0)=0). Enclose each difference and multiply its lower by the appropriate F bound according to sign. The remaining quadrature error is <=8*grid*F(u). All calculations use 10^28 fixed-point integers with explicit signed floor/ceiling. The executable gives the following certified positive LOWER of the unnormalized integral divided by an upper bound for the scaled F(u). It is a sign certificate, not a claimed density coefficient for actual prime tuples.

| explicit label upper exponents | cutoff exponents c_j | u | certified lower / upper F(u) |
| --- | --- | --- | --- |
| .080 | .0801,.124 | .397 | >.0001 |
| .090 | .0901,.113 | .397 | >.0001 |
| .040 | .0401,.165 | .396 | >.0004 |
| .020 | .0201,.190 | .394 | >.0001 |
| .080,.095 | .0801,.0951 | .36345 | >.0005 |
| .040,.130 | .0401,.1301 | .34845 | >.0005 |
| .030,.140 | .0301,.1401 | .34345 | >.0005 |
| .030,.060,.080 | .0301,.0601,.0801 | .37345 | >.0005 |
| .020,.050,.100 | .0201,.0501,.1001 | .36345 | >.0005 |
| .030,.060 | .0301,.0601,.110 | .3985 | >.0002 |
| .020,.040,.060 | .0201,.0401,.0601,.080 | .3985 | >.00005 |

All rows have slack .002 or .003 in 1-(sum explicit label exponents)-2u-c_m, leaving room for two tiny label pins, their presieve and the constant small-prime modulus. The tiny presieve consumes no extra large modulus level: it enters the SAME Selberg weight with a small cutoff, with continuity as in Section 3. It does not consume an additional fundamental-lemma support exponent. This is the reason to use a genuinely mixed-cutoff lower rather than apply a uniform dimension-4 or dimension-6 positivity threshold to the largest cutoff.

Executable research/lean/negative_min_mixed_cutoff_selberg_audit.mjs @82459485824cc7a518d29a3f6ee5e1427e84e1cd, blob c708676daaa7f63b94cbecfbf33f2d823ea48b0a. Eleven exact interval computations executed, all strict assertions passed and exact pinned/live readback verified. Outputs of unnormalized margins and CDF upper bounds are in the script run. They establish only the limiting integral signs; the preceding analytic proof is required.

## 5. Actual ascending chains on the canonical dynamics

Fix one row. The number of explicit labels is j=m for the rows with all high pairs pinned, or j=m-1 for the rows with a terminal rough pair. Take two initial tiny labels r,q in [R^(eta/8),R^(eta/4)] and [R^(eta/2),R^(3eta/4)], then j prime labels p_i in [R^(a_i-.0001),R^a_i], where a_i is the explicit upper exponent in the row. Choose eta sufficiently small after all fixed margins. Set N=4 times the product of odd primes through a fixed bound larger than 2m+4. All labels are 1 mod N. Start canonical even A=0 mod every odd prime of N and A=2 mod4. If labels in order are l_1,...,l_(j+2), centers are A_i=A-sum_(v<=i)(l_v-1). At label l_i prescribe A_(i-1)=-1 mod l_i, or equivalently A_i=0 mod l_i. These give a single CRT class for A mod N prod l_i. The initial center is a multiple of 6, and all centers are 2 mod4, 0 mod odd primes of N.

Ensure no unintended pin divisibility at any required source or terminal pair: at the new label l_i, all earlier center differences from A_(i-1) are positive even sums of earlier polynomial gains, >=6 and o(l_i). Earlier source neighbors are therefore units modulo l_i. At any old label l_v, the new landing A_i=A_v-sum_(v<w<=i)(l_w-1) is nonzero +/-1 mod l_v except for at most two forbidden classes of l_i modulo l_v. Choose each successive prime excluding these classes for all previous labels; also A_i=0 mod its own label. The already required source units persist as they involve only earlier choices and differences. This deletion of choices is negligible in reciprocal prime mass: in each fixed polynomial band, raw counting in O(j) residue classes modulo earlier labels gives O_j(L/l_v+R^(-a_i+.0001)), whereas the unrestricted prime reciprocal band mass in 1 mod N is bounded below by a fixed positive constant by PNT in fixed progressions. The tiny bands are also strictly separated. Thus the sum of reciprocals over all admissible label tuples is bounded below by a fixed positive constant. These tests exclude all unwanted pin factors, including the ones at terminal centers. Repeated occurrences of a designated prime in its own source factorization do not change its candidate calendar, and are harmless.

Sift the two birth/first-transition source pairs through 4R^eta, the j explicit source pairs through 4R^c_i (c_i>a_i), and, if the row has one extra cutoff, the last terminal pair through 4R^c_m. Each pair omits its own prescribed pin from the sieve and retains the units at all other pins as above. In a slab of A of length comparable to R (e.g. [1.1R,1.9R]), the centers and all forms are comparable to R, all shifts distinct, and the CRT pin modulus is <=R^(sum a_i+eta+o(1)). The variable lower of Sections 2--4 thus gives >=c R/(N prod l_i L^(2m+4)) admissible integers in each progression; summing over the label tuples yields
    >= c' R/L^(2m+4) actual canonical roots.                            (4)

To see actualness: at a plus source with center 2 mod4 and l_i=1 mod4, its first eligible high lift from smaller height is preheight (3l_i-3)/2, postheight l_i and center A_i. The starting height at the first event is 3, and all later preceding heights are o(l_i) by the disjoint ascending power bands. Any other spatial prime factor of either neighbor exceeds 4R^c_i (or 4R^eta for the tiny pair) except the designated prime itself. The necessary height bound on any event, label <=2h_pre+3, precludes such a competitor until after the prescribed high lift. This also covers repeated designated factors. Consequently the entire sequence of j+2 HIGHs is ACTUAL, and after the last pinned HIGH, if the row has a terminal pair, the actual path remains idle to first H=floor(R^c_m). The total canonical gain up to this H is O(R^a_j)=o(H). Every stage is a genuine new record by a power of R, not merely an increase in the landing height while remaining below a previous prefire peak. A pinned next HIGH implies actual first-height arrival at any fixed exponent strictly between preceding and next band exponents, before that event, even though it is not a stationary first-height construction.

Distinctness in (4): the final landing center is divisible by the last label, giving at most O(1) candidates in its fixed positive polynomial band. Undo its gain, recover the preceding label as a divisor of the preceding landing, and repeat. Every integer encountered is comparable to R. Multiplicity is therefore bounded uniformly in R at fixed row. The same proof applies to terminal first-height sites at the last landing. For first-height sites between two pins, reverse only the already-completed labels; the actual canonical trajectory then determines subsequent labels uniquely, so multiplicity remains bounded.

Concrete consequences, all unconditional PAPER-LEVEL lowers from the same proof but different rows/cohorts:
* Two tiny HIGHs, then third HIGH at p in [R^.0799,R^.08] and actual first height R^.124 at its landing, or third HIGH .0899-.09 then first height R^.113: >=c R/L^8 distinct sites.
* Two tiny HIGHs, then third HIGH .0399-.04 or .0199-.02 and first heights R^.165 or R^.19 respectively: >=c R/L^8 distinct sites.
* Four consecutive HIGHs, two tiny then .0799-.08 -> .0949-.095, or .0399-.04 -> .1299-.13, or .0299-.03 -> .1399-.14: >=c R/L^8 distinct fourth landings. The fourth actual large label branch is positive on this NEW population, without a finite-twins hypothesis, and t/p grows as a fixed power.
* Five consecutive HIGHs, two tiny then .0299-.03 -> .0599-.06 -> .0799-.08, or .0199-.02 -> .0499-.05 -> .0999-.10: >=c R/L^10 distinct fifth landings.
* Two tiny HIGHs, then .03 -> .06 -> first .11 with idle suffix, >=c R/L^10 distinct sites; or two tiny HIGHs, then .02 -> .04 -> .06 -> first .08, >=c R/L^12. Exponent bands as in the table, not equal to the endpoint powers exactly.

For any of the terminal rough-pair rows, if twins are finite, the next event at that terminal site must exist on all sufficiently large slabs. Its label is >=4R^c_m, so its preheight >=(label-3)/2 creates a further genuine record (at least 2H-O(1)), regardless of its landing phase. If it is a twin site, the canonical trajectory instead remains idle forever. This is a conditional actual large-event supply AFTER the constructed quiet record, not a bound on its next HIGH phase.

## 6. Relation to the old forced branch

The old third-HIGH cohort has p>=R^.189 and need a lower on its actual large exit. The present elementary construction cannot simply set a_i=.189 and c_next>.189: that would require simultaneously rough source and next-source pairs at much larger cutoffs, and the above certified rows do not reach it. The single-cutoff dimension-four Selberg reference at level <=R^(1-.189+o(1)) also has s<=.811/.189<4.3, below its reported 8.522 sifting limit. This explains why that PARTICULAR uniform lower-sieve approach cannot supply the desired positive lower; it is not a general impossibility statement about mixed sieves or other analytic methods. No upper bound is used as a positive lower on the existing forced population. The new mixed-cutoff method supplies actual polynomial-scale record ascent on an alternative cohort, including multiple explicit consecutive increases; it does not improve the previous overall static .3381 or fixed-prefix .28325/.3066 records. The next deduction should use the actual new chains and their multiple polynomial pins for a further continuation, not conflate these smaller exponents with the old near-square target. No Lean or independent specialist review.
