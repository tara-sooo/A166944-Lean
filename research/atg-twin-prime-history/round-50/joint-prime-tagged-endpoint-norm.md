# A same-raw-graph upper on the two-whole-prime tagged endpoint norm

R50. This pays three logarithmic densities in the summed actual tag support, in a restricted high-h dyad, using the near-disjoint rough-slot carrier and the external Dirichlet GRH input already used in R31. It does not require a long *single* ordinary slot, and does not insert separately chosen tag labels. It deliberately drops the opposite ordinary h-profile, leaving a genuine relative gap.

## 1. Scope and arithmetic

Take the R47 near-disjoint carrier and one separated ordinary branch, with group-free h-core weight b_h(t), harmonic mass H_h, rough integer slot in [x^tau,x^eta], with fixed 0<tau<eta. The actual row support is a,b~U, each x^sigma-rough, with sigma fixed above the height of every ordinary and rough-slot prime. In particular each physical integer z=a g t determines a, the full group-prime part g and the group-free t uniquely (only the ordinary/rough splitting within t may overlap). Use the exact-count group projection: exactly M=J+ell distinct group primes in each group. All their positive powers are included in g. There are precisely

    A=prod_g binom(M,ell)

raw numerical shared anchors D|g, selecting J different primes per group (no independent tag sampling). The raw shift is z'=z+kD, and the genuine determinant reconstruction imposes a-b=2ek, e>0, and h=z/(aD), h'=(a h+k)/b. Retain only coprime a,b; this holds whenever |k| and all group primes are below the row rough cutoff, since gcd(a,b)|k on the true determinant. We may assume k!=0 fixed for the given graph, polynomially bounded. The actual two neighboring integers are

    Q=2eh+3,       Q'=2eh'+3,

with both in positive polynomial-height ranges; their desired support is that BOTH are prime. The proof below is a positive upper, so one may drop extra actual conditions on e,n,h', but not invent a relation changing the genuine Q. In particular the opposite row still has b|z+kD.

The additional power condition is

    U>=x^c0,          X>=U^3 x^c                              (1)

for fixed c0,c>0 and physical root dyad z~X, X of polynomial height. Choose the special rough-slot top eta and a fixed low-band cutoff so that 3 eta plus the total logarithmic height of all low ordinary slots is <c/4 (this requires the carrier parameters to allow that choice). Below we also restrict g<=x^kappa with kappa<c/8. Condition (1) supplies the actual high-h free-product CRT margin; H>>U^2 is needed AFTER fixing the indicated factors. It is a restricted dyad result, not automatically valid on all Type II ranges. If the geometry only allows a larger special slot, the argument requires its corresponding bigger margin.

We count the summed squared norm of mark-independent endpoint tests split by their whole-prime tag Q, including a tag only when some actual eligible raw edge has BOTH Q,Q' prime. Each tag is evaluated on actual z,a,D,b. An upper on the number of (D,b) pairs satisfying these conditions also bounds the number of distinct tags. No assertion is made that tag Q alone determines the anchor in this note (the separate R50 matching lemma gives that under its stronger high tag hypotheses).

## 2. Uniform free-common-product AP estimate

Here is the relevant GRH step, which avoids freezing all ordinary factors. Use the paired ordinary/rough expansion of b_h(t)^2 in R47, section 4: for two representations v1 r1=v2 r2=t put v0=gcd(v1,v2), A1=v1/v0, B1=v2/v0, r1=B1 s, r2=A1 s. Then t=v0 A1 B1 s, and A1,B1<=x^eta because each divides one original special slot. Necessarily all mismatching ordinary prime occurrences are above the subpower exclusion threshold Y_c. In each band split the two multiplicity lists into their common minimum and the two exclusive remainders; the factorial weight inequality

    1/(alpha! beta!) <= 1/(gamma! u! v!)

allows the two exclusive lists and the common list to be independent ordered slots divided by their factorials in a nonnegative upper. The original incompatibilities are only relaxed, not used for a sign comparison. Fix one such band-count profile. Also fix the exclusive products A1,B1, the entire shared integer s<=x^eta avoiding the R47 forbidden palette, and all common ordinary slots in the low bands whose total possible logarithmic height is at most kappa log x. Do not fix any of the remaining common high ordinary prime slots.

The resulting positive t-weight is a fixed (possibly repeated) tuple coefficient times the count of the common high product W on an interval in

    t=C_t W,    C_t=A1 B1 s v_low <= x^(3 eta+kappa).

The remaining bands are a FIXED number, their prime heights are >=x^zeta for some fixed zeta>0; W is a product of a fixed number of prime slots, with exact factorial normalization after the positive relaxation. A condition t~X/(ag) or a subinterval thereof is now just an ordinary real interval for W. Let T=X/(ag) and T_W=T/C_t. On the retained g<=x^kappa, (1), 3 eta+2 kappa<c/2 give T_W>=U^2 x^(c/2) for all large x. If the fixed profile has no common high slots there is no row in this range. Every W-prime is smaller than x^sigma, hence coprime to b. For any sieve modulus d supported on primes below x^zeta, W is a unit mod b d.

For a fixed interval J_W subset [T_W,2T_W], let M_W(J_W) be the actual weighted count of these freely varying common prime tuples (with the retained factorial denominator). Under Dirichlet GRH, for every reduced residue R modulo a polynomial-height b d with those coprimalities,

    sum_(W in J_W, W=R mod bd) tuple_weight(W)
         = M_W(J_W)/phi(bd) + O(T_W^(1/2) L^C).            (2)

To see this, apply the shifted-Perron prime estimate of R31, fixed-power-proxy-and-switched-allocation.md §1, eq. (1), to each nonprincipal character of modulus b d. On the line Re w=1/2 its finite prime Dirichlet polynomial over each high band is bounded by a fixed log power, uniformly at polynomial imaginary heights: the twist is inserted into the logarithmic derivative before partial summation. The finite product over the fixed common slots is also log-bounded. Truncated Perron at half-integer endpoints, shifting the entire finite Dirichlet polynomial to Re w=1/2, gives the sum over every J_W with square-root log-power error, precisely as in R31 eq. (3). Repeated prime slots are counted by the product, not discarded; their fixed factorials only decrease the bound. Character orthogonality cancels the number phi(bd) of nonprincipal terms in this error. The principal contribution has the exact M_W because every prime slot is a unit. This proves (2) and uses no relative error for a single short prime slot.

The required external GRH statement is the same specialization of the published OpenAI/math Dedekind ERH result as used in R31, not an independently Lean-verified proof here.

## 3. Two genuine neighboring prime sieve on that same AP

Fix a,b,g,D and the fixed t-part C_t just described. Put C=(g/D) C_t, so h=C W. Coprimality of row factors with group and slot primes implies gcd(a b,C)=1. The actual condition h' integral gives

    a C W + k =0 mod b.

If gcd(b,k)>1 there is no such W in the unit sector. Otherwise it is one reduced class modulo b. The two whole prime conditions are

    Q=2e C W+3,       b Q'=2e(a C W+k)+3b.

For every small prime p>3 not dividing a b C e k (a+2b), their roots in W are

    -3/(2eC),          -(a+2b)/(2eaC) mod p,

using 2ek=a-b. These are distinct and nonzero: their difference is a nonzero multiple of a-b. On the root unit progression modulo b the two prohibited classes modulo p have exact model probability 2/(p-1), not 2/p, since W is a unit at all sieve primes p below its prime-slot lower cutoff. This is the permitted local density for the ordinary upper-bound sieve. Remove the finitely many bad primes dividing the displayed nonzero integer of polynomial height. The cost in the two-dimensional Euler product is at most a fixed power of log log x: for any nonzero integer v of polynomial height, the sum of reciprocals of prime divisors <=L^2 is O(log log L), and the greater primes contribute O(1/L) by their number. The p=2,3 factors cost a fixed constant. This estimate does not require e or the excluded primes to be independently distributed.

Use the usual two-dimensional Selberg upper sieve (or the upper fundamental lemma) at y=x^zeta1, with a sufficiently tiny fixed exponent zeta1 after c,zeta, and polynomially small level, so every divisor modulus used is supported below x^zeta and the total error sum from (2) is <=x^eps T_W^(1/2) for a chosen eps<c/8. The root count rho(d)<=2^omega(d), coefficients and the number of terms are paid with a correspondingly tiny fixed level. The dimension-two sieve gives

    weighted count(W in J_W, both Q,Q' prime, b|aCW+k)
        << M_W(J_W) (log log x)^C / [phi(b) L^2]
                         + x^eps T_W^(1/2).                (3)

Indeed the independent local factor product is bounded by (log log x)^C L^-2, since log y is a fixed positive multiple of L. True Q,Q' have polynomial size exceeding y, so they satisfy the two small-root exclusions; no exceptional tiny prime is lost. Formula (3) is an upper, not an estimate of the actual two-prime main term. It retains exactly the two real prime tests and the b divisibility; the extra arithmetic tests from the actual Type II column may only restrict these rows further.

Sum (3) over b~U, x^sigma-rough, and with the true sign/integer e constraint retained or dropped as permitted. Their reciprocal phi mass is O(1/L) by the ordinary fixed-power upper sieve and phi(b)=(1+o(1))b on this support. The main term is at most M_W (log log x)^C/L^3. The summed absolute error is

    O(U x^eps T_W^(1/2)) <= T_W x^-c'                        (4)

for some fixed c'>0 by (1) and the retained fixed-part bound. In particular no relative error for each tiny tuple cell is needed.

## 4. Recover the original paired harmonic weight and the anchor count

Sum the positive coefficients of all fixed parts and profiles. In the main term of (3) this exactly recovers the relaxed R47 paired harmonic sum over t~T. The actual mismatch restriction still allows only O(log log log x) bands, and the paired factorial bound in R47 eq. (5) costs only (log log x)^C. The localization proof there also applies to this very relaxed sum: when both A1,B1<=x^(tau/2) the shared rough s is polynomial long and its short harmonic mass is H_r/L, else a mismatching macro ordinary prime can be localized. Hence the total unweighted count with the paired t coefficient is O(T H_h (log log x)^C/L). Combining the L^-3 from the b sum and both prime sieve gives, for fixed a,g,D,

    sum_(t~T) b_h(t)^2 * #eligible b
        << T H_h (log log x)^C/L^4 .                        (5)

The error (4) summed over the fixed parts is negligible: their reciprocal weight sum is bounded by a fixed log power, using the same relaxed paired harmonic factorial bounds without localization and the Euler upper for the common rough s. Thus their sum of T_W errors is <=T x^-c' L^C, while H_h>=L^-C for the retained R47 carrier.

Under the exact-count group projection the initial normalized group mass at a fixed group integer g is w(g)=prod_groups(M! V_g^-M), if it has exactly M distinct group factors per group, and zero otherwise. Its reciprocal sum is <=1+o(1):

    sum_g w(g)/g <= prod_groups [(sum_(p in group)1/(p-1))/V_g]^M .

Prime powers are included in 1/(p-1). The discarded range g>x^kappa has negligible weighted reciprocal mass by Rankin with exponent c_1 L^-d, where d<0.47 is the group-height exponent. Each group harmonic sum with p replaced by p^(1-c_1 L^-d) costs a fixed factor per active slot; the resulting product is at most a fixed log power, whereas the tail factor is exp(-c_1 kappa L^(1-d)). The possible anchors are precisely A for each eligible g, and the number of rough b factors at any actual z+kD is O(1). For this discarded tail before localization, the rough integer r is determined by t/v once the O(log L) ordinary slot values are given. Each slot has at most O(L) choices among the prime factors (with multiplicity) of a polynomial-height integer t. Thus the crude pointwise number of paired ordinary assignments, and the corresponding squared coefficient, are at most exp(O((log L)^2)); this is absorbed by exp(-c_1 kappa L^(1-d)). Therefore this tail is negligible even when counting A tags per position. We can use (5) only for g<=x^kappa.

For each a,g the source t-height T=X/(ag). Sum (5) with the genuine group weight w(g) and over its A anchors, then use the rough reciprocal bound sum_(a~U)1/a=O(1/L) on actual row support. For any bounded separated row coefficient (or with its actual separate envelope factor) the summed squared tag norm satisfies

    sum_(whole-prime tags Q) ||F_Q||^2
        << A X H_h (log log x)^C / L^5 .                    (6)

The left counts only tags of actual eligible raw edges, even if the same tag has several witnesses; using the positive upper over witnesses is legitimate. The target version is obtained with its own real Q', reversing source/target and the shift, and is identical. No group labels are resampled. The scale without the extra tags in the same R47 exact-count lift was X H_h (log log x)^C/L^2. Thus (6) pays three additional log densities before the genuine A anchor multiplicity. With full non-exact-count group states this fixed anchor count formula is not available unchanged.

## 5. What (6) does and does not pay

Suppose the separate R50 numerical matching lemma is applicable (the high tag is > C U D_max, and the genuine e is group-prime-free). It gives a matching of the numerical shared anchor at each tagged endpoint, allowing the raw row/column upper C_raw/A. In the exact-count raw pattern C_raw can be taken as the actual product of per-group list factors ell! V_g^-ell (and any retained coefficient bound), independently of J. This constant in J may itself be a fixed power of L; it is not silently discarded. By Cauchy with the two (6) norm bounds the raw whole-prime-tagged pairing is bounded by

    C_raw X H_h (log log x)^C / L^5 .                        (7)

Here the anchor factor cancels because of the matching, not because tags are independent. Formula (7) is still an unsigned bound. In the equal-profile comparison, the natural joint physical endpoint scale with the two separate neighbor conditions is X H_h^2/L^6 (before any full-group harmonic changes from lifting). The ratio of (7) to that scale is C_raw (log log x)^C L/H_h. The two-neighbor conditions were already paid in (3) and cannot be counted a second time as a gain. Nor is the opposite actual h' ordinary/rough profile supplied by (3): it was dropped in the positive upper. Recovering its missing harmonic/localization factor H_h/L, or authentic additional signed cancellation, would bridge this particular remaining ratio. No proof of such a factor is contained here.

This establishes a conditional-in-GRH upper with exact physical both-prime support in the strict free-common-product CRT regime (1). If U is in a larger row dyad with X<U^3 by a power, (4) need not be small; this argument supplies no workaround. It does not assert a positive density of the prime tags, compare their true and model signed values, or prove infinitude of twin primes.
