# Polynomial quiet intervals after an actual label-three gateway

2026-11-29 JST, Issue #10. Continue 1919de4a. Two different lower-sieve routes produce a canonical first HIGH, the actual plus-3 event two ticks later, and a subsequent genuine quiet interval of fixed polynomial length. Some intervals exceed the whole preceding trajectory's maximum height by a fixed exponent gap. The sources are NEW cohorts at smaller initial exponents than the previous .2855--.2856 source; no such polynomial wait lower is obtained on that old large-HIGH cohort. The entire gain up to the new first height is exactly r+1.

## 1. Shared geometry; the first competitor is a terminal form

L=log R. Take a prime r in [R^(.99 A),R^A] for fixed A>0, r=2 mod3, r=1 mod the other odd primes of a fixed small modulus N=4 times the product of odd primes through 13 (one may also take r=1 mod4). The long variable v lies in an interval comparable to R/r with rv-1 in a fixed interior subslab of [R,2R], v=3 mod4, v=2 mod3 and v=1 at the other primes of N. Require both v and rv-2 to have no prime factor <=4R^b for fixed b>A. In the second route v is prime of size comparable to R/r, hence the v roughness is automatic. Canonical birth C=rv-1 is a multiple of 6. Its first actual plus HIGH is r, at age (3r-7)/2, with landing X=r(v-1), h=r, X=2 mod4, X=2 mod3. Indeed all other candidate prime factors exceed 4r before this first opportunity; the height bound excludes all preemptions. This does not require v prime.

At suffix tick 2 the plus label 3 is eligible and has absolute minimum priority. The only possible prior competitor is a minus label at tick 1. Its spatial form is
    X-1 = y+1, where y=X-2,
and its odd clock factor is 2r-3. If the two terminal neighbors y+-1 are 4R^c-rough, for fixed c>0, then such a competitor must be q>4R^c. At fixed r, q is one of O(L) prime divisors of 2r-3, and imposes a single v residue. It is not r. The crude deletion, summed over r, is O(R^(1-c)L+R^A L), power-small. Thus the actual second event is plus 3 at tick 2, landing at y with height r+1. All the required forms are units at the fixed pins N: at 3 both old forms are units and y=0; at other odd base primes v=1,r=1, y=-2, whose neighbors -1,-3 are units. At r the terminal forms are -1,-3. This is the same unreflected label-three geometry as 1919de4a, but the long factor and initial exponent ranges below differ.

When c>A, the true trajectory remains idle at y until the first height floor(R^c), since all other labels exceed 4R^c and the universal height bound precludes them. Earlier heights are O(R^A)=o(R^c). If c<A, choose any fixed w<c. Any interruption during floor(R^w) ticks at y has q>4R^c, divides a nonzero clock factor of size O(r+R^w), and imposes a single v residue; q=r is spatially impossible. Summing the O(R^w L) incidences per r gives deletion O(R^(1+w-c)L+R^(A+w)L). This is power-small when A+w<1, as in all applications. The reverse of y=X-2 recovers r among a bounded number of polynomial-size divisors of y+2 and hence v and the birth. Thus all root lower bounds also hold for distinct y, without an independence assumption.

## 2. Four-form mixed lower for integers v: no extra earlier HIGH pins

The four forms in v are
    v, rv-2, rv-r-3, rv-r-1.
Sift the first two through 4R^b and last two through 4R^c. Their shifts after multiplication of v by r are 0,-2,-r-3,-r-1. All are distinct. The integer CRT error in each fixed-r progression for squarefree m is O(nu(m)), with nu multiplicative and nu(q)<=4. Outside primes dividing r(r-1)(r+1)(r+3) the active roots are distinct; the logarithm of the collision product is O(L) uniformly. Use the same exact diagonal Selberg lower as 86aec87e, with the finite conditional expectation factor g_q(1-g_q) corrected in 0a00a8cc. Let Qpoly be a degree-five polynomial with Qpoly(0)=0, positive on (0,1], zero for nonpositive arguments. The diagonal is Qpoly(1-log d/(u L)), d<R^u. Its limiting sign functional is
    I=E[Qpoly(w)^2 - 2 int_0^(b/u)(Qpoly(w)-Qpoly(w-t))^2 dt/t
                       - 2 int_0^(c/u)(Qpoly(w)-Qpoly(w-t))^2 dt/t],
    w=1-S/u,
where S has jump intensities 2 dt/t on (0,b] and (0,c]. Positivity of I implies a lower >=constant X_v V_r for X_v the progression length and V_r the actual local product. This is an ordinary integer sieve with fixed dimension. The collision contribution to the log-scaled law is o(1) uniformly by the log determinant bound. Mertens gives V_r>=constant L^-4 uniformly. The normalized diagonal coefficients are bounded because the positive limit gives a positive mean of Qpoly. Expansion error O(R^(2u+max(b,c)+o(1))) per r, summed over r<=R^A, is power-small under A+2u+max(b,c)<1. No above-half prime-product distribution is used.

The exact interval audit 6f81bb00 (adapted from cd4c3927, now total dimension4) verifies the following nine rows. Input cutoffs are rounded UP to the nearest rational of the form C*u/40000 in the executable, and the actual rounded level is checked. Coefficients are integers divided by 1000. The displayed I/F(u) lower is the outward enclosure divided by an upper bound on the scaled CDF, a sign margin, not a lower-density coefficient.

| A | birth b input | terminal c input | u | certified I/F(u) lower |
|---|---|---|---|---|
| .005 | .0051 | .210 | .3915 | .0001 |
| .010 | .0101 | .205 | .3915 | .0001 |
| .040 | .0401 | .170 | .3940 | .0001 |
| .060 | .0601 | .145 | .3965 | .0002 |
| .080 | .0801 | .125 | .3965 | .0001 |
| .090 | .0901 | .115 | .3965 | .0001 |
| .100 | .1001 | .105 | .3965 | .0001 |
| .120 | .1201 | .075 | .37895 | .0001 |
| .150 | .1501 | .035 | .34895 | .0001 |

The nine coefficient vectors and exact rational cutoffs are in the executable. The remaining exponent margins exceed .00199 in each row. The certificate uses Bernstein derivative bounds, delayed CDF integration with linear interpolation and second derivative enclosure, exact polynomial kernel integrals and outward logarithms. It is not a numerical assumption about the sign. Summing fixed-r lower terms uses sum_{r in band and fixed class}1/r bounded below, by the PNT in a fixed AP. Hence each row gives Omega(R/L^4) actual canonical roots and distinct y. For the first seven rows they truly first attain H=floor(R^c) after exactly the two completed events r and 3, with total canonical gain r+1. In particular .005->.21 and .10->.105 exceed the earlier prefire maximum by a fixed exponent gap. For the last two rows guarantee an idle interval at least floor(R^.074), respectively floor(R^.034); these do not exceed the earlier HIGH exponent. These are different cohorts. Relative to the previous mixed-cutoff quiet chains in 86aec87e there are no two tiny earlier HIGHs to charge four more log-density factors: the lower is R/L^4 rather than R/L^8. They do not raise the previous global static exponent or reach .35/M85.

## 3. Below-half split product sieve for prime v: higher initial HIGH

For larger A use r,v both prime, retaining the same fixed classes. Apply the two-sided sparse relation distribution of 0a00a8cc section 1 (ordinary below-half large sieve/BV; inherited analytic proof). The three bad reduced v roots at each q are
    2/r, 1+1/r, 1+3/r.
For q beyond the fixed base, each is injective as a function of reduced r (on the domain where the value is nonzero); the at most three exceptional r classes where a root vanishes or two coincide can be padded to exactly three distinct reduced v roots. Thus row degree 3 and column degree at most 7, and CRT products have fixed divisor-order degrees. The fixed base classes are included in the relation, with no polynomial pin or above-half distribution. The low sieve (all three roots through 4R^c) is padded, strengthens the true requirements, and has constant density 3/(q-1). Use the clipped diagonal (1-log d/(u L))_+ with support R^u and the same square upper U and nonnegative bad-count defect D. The high block (only rv-2, from 4R^c to 4R^b) uses ordinary lower and upper linear-sieve weights at level R^d. The pointwise lower is U I_high-D I_high, using respectively high lower/upper on the nonnegative U,D. The main sign criterion from 0a00a8cc is
    4(d-2b)(u-3c)^2 > 3 d c^2, u>3c, 2b<d<3b.
The small support 2u+c<mu, d=.5-eps, mu<min(eps,.99A), 0<sigma<.99A, mu+sigma<(1-A)/2, d<1-A is exactly the two-sided sparse-distribution regime. Fixed modulus and coefficient multiplicities cost only fixed divisor powers, absorbed by the strict margins. In particular the short-prime class is imposed as part of the small relation, not supplied as a SW-restricted coefficient to Wu. The principal reference from the small-conductor argument is the long-prime count divided by phi(small modulus) times the short-prime sum over the selected relation. Padding makes every local row degree identical, so the clipped and linear main terms are those stated. The source prime-pair mass summed over O(L) boxes is comparable to R/L; the lower sieve contributes L^-3. Thus the lower is Omega(R/L^4) before the raw, power-small actualness deletion in section 1.

| A | b | c | u | d | mu | sigma | guaranteed idle exponent w |
|---|---|---|---|---|---|---|---|
| .1898 | .1899 | .0056 | .043 | .4009 | .097 | .005 | .0045 |
| .2200 | .2201 | .0023 | .0205 | .453 | .046 | .005 | .0018 |
| .2400 | .2401 | .00052 | .0067 | .485 | .0145 | .005 | .0004 |
| .2499 | .24991 | .0000005 | .000045 | .4999 | .000096 | .001 | .0000004 |

All inequalities pass exact arithmetic in f6750be9. These are true one-label-three suffixes followed by a polynomial quiet interval, not merely a positive increment from an unspecified relay. All have suffix gain exactly 2 and height r+1+floor(R^w) at its end. They do not exceed the earlier peak O(r) or the old .2856 source exponent. More generally for any fixed A<1/4 one can choose b>A with 2b<.5, d strictly between 2b and min(3b,.5), mu small, u smaller, c sufficiently tiny and positive, and sigma sufficiently small, so the same proof works.

## 4. Actual continuation and direct sparse threshold

The four-form upper in 1919de4a section 3 applies to BOTH lower families: the source need only be rough to a fixed positive exponent, not prime in v. At a true first H_xi=floor(sqrt R exp(-L^(1-xi))) at y, with no additional move after the 3, final idle is (1-o(1))H_xi, and the non-twin count is O(R/L^(4+xi)) after averaging the determinant singular factors over r. The all-terminal upper is O(R/L^4). The new lower has order R/L^4 at an actual polynomial waiting scale, so a continuation retaining omega(L^-xi) of a selected population of size comparable to R/L^4, with no further move before H_xi, suffices. At xi=.6 this is omega(R/L^4.6) roots; no entropy, additional offset list or prime-product restriction is needed. This is a concrete ratio condition but no such late retention lower is obtained. Conversely except for O(R/L^(4+xi)) roots which have non-twin terminal and remain idle until H_xi, every non-twin member of the new population has a subsequent actual event before H_xi. The latter is not a twin proof.

For the high-rough rows c>A the next event if any has p>4R^c, with prior height >=(p-3)/2. Any next label in a union of at most K dyadic bands inside [4R^c,2H_xi+3] (bands may depend on r) gives a new spatial v pin, distinct from r. Retaining the four original rough forms to a sufficiently small fixed power, the same integer sieve and singular-factor averaging give O(R K/L^5)+power-small for K<=O(L). The prime reciprocal mass in one dyadic interval at p>=R^c is O_c(1/L) and is uniform over bands. The per-tuple remainder sum is power-small since A+.5<1. Thus after the actual quiet interval, the next label on any positive-density fraction at scale R/L^4 cannot be confined to o(L) dyadic intervals per r, even if selected adaptively. This is a restriction on the next actual event scale, not a lower on its large-label branch. It uses no upper on the number of later moves. The same argument applies to the quiet-only rows with label lower R^c (even if the guaranteed idle is shorter than R^c).

## 5. Verification

research/lean/negative_min_three_gateway_mixed_cutoff_audit.mjs @6f81bb0086b3673e4d328ef1770717ba2a2bafe4, blob 3518d8b6c516dea76871b321d6cd58d257d198eb: nine exact signs, 360009 CDF endpoints, strict rounded-cutoff levels. research/lean/negative_min_three_gateway_split_phase_audit.mjs @f6750be993305e76c0c8dcdb34782cc08bf41f4f, blob c4c9bec4790b3b9896d0d10ad4ae71e3f9918862: four exact product-split signs/margins, 20975856 local three-form root equalities, 364 padding operations, 273 exceptional rows, 1551 gateway clock/parity checks, plus phase checks used in the following note. Both executed and exact pinned/live readbacks verified. These are arithmetic and analytic-sign certificates, not independent verification of the inherited sieve or distribution theorems. No new external theorem was invoked; the prior ordinary sieve/large-sieve inputs of 86aec87e and 0a00a8cc are inherited, not independently reverified this turn. Paper-level, no Lean build or independent specialist review. No .35/M85 or twin proof; main/core/siblings untouched.
