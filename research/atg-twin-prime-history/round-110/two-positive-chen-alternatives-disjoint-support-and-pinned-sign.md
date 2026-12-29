# Two positive actual Chen alternatives do not transfer a prime-isolating sign

We compare the new genuine one-neighbor-prime-pin Chen alternative (target N=P2 or P3) with the previous genuine Chen alternative (target N=P1 or P2). The following is an actual common-support observation, valid also with the exact low predecessor weights of the preceding Chen source. Merely combining their positivity does not provide a genuine P1 or even a pure P2 contribution. In fact the earlier positive source can retain its positivity on a set disjoint from the whole prescribed band of the new one-pin source. We also compute a strict negative scalar coefficient for conditioning the old Chen certificate on that pin at the largest available BFI level.

This note does not contradict either positive theorem, nor assume that either of their alternatives is actually the only one that occurs.

## 1. The same genuine carrier and the band-exclusion bound

As usual p is an actual true prime in the dyad, N=p+2, and the old positive source has N a true prime or a product of two true primes each >=x^(1/8). Write S for its genuine lower scale, with mass >=c0 S for an established constant c0>0. In the unweighted ordinary source S is x/L^2, L=log x. For the exact low predecessor carrier p==11(mod12), u=(p-1)/2, genuine selected d and weight lambda_d, cutoff x^epsilon, use instead

    S = x/(epsilon L^3) sum_d lambda_d/phi(d).

All selected prime factors and omitted lower primes are those of the actual exact profile. If an additional allowed small fixed pad a is present, insert its already established reciprocal and local factor in this scale; no relationship to a new unpadded source is presumed. The same proof below can simply be used without a pad.

Let B be any family of actual primes inside

    x^(1/8) < q <= x^(1/8+delta),

with delta a small fixed positive number. We upper-bound the mass of **all** roots of the old source on which q|N, and thus bound their union over B. For fixed q in this range, write N=q r. The true root p=q r-2 and the other factor r are actual primes whenever this occurs in the old at-most-two source, since N is composite and its factors are genuine. For the upper it even suffices that r be rough to x^(1/8).

Without predecessor restrictions, r ranges over an interval of length comparable to x/q. Sieve p and r to a small fixed polynomial power, with the two distinct roots at primes >=5 outside q. The elementary two-dimensional upper sieve gives O(x/(q L^2)). On an exact low cell d, the condition p-1=2u with d|u pins r to the unique reduced class q r==3 modulo d (and the fixed mod-12 class is similarly determined or incompatible). Since all d primes lie below x^epsilon <<q, the actual free progression has length of order x/(q d), a fixed positive power. In this free variable sieve the two true p,r roots and additionally the root corresponding to an undesignated low prime dividing u, for all such primes <=x^epsilon. These are three distinct forbidden roots outside the fixed primes 2,3 and selected high d factors. The resulting upper is O(x/(q d epsilon L^3)), as in the previous actual macro-band omission theorem. Ignoring selected prime square restrictions only increases the upper, and the removal of these selected high pin primes costs a uniformly bounded local correction. If a pad is imposed fix it too in the same progression and ignore its exact square exclusions; the resulting size is x/(q d a), with the same fixed free-length margin. Selected pad prime factors and their Euler correction are harmless by their stated high-prime bounds.

Sum the genuine lambda_d and use sum lambda_d/d <= sum lambda_d/phi(d), reproducing the same exact-profile scale. Thus in either of the stated carriers the real root incidence upper is

    mass(old genuine source with q|N) <= C S/q.             (1)

Here C is fixed after the original cutoff and scalar margin, uniformly in the subsequent sufficiently small fixed delta. This is a positive actual-prime upper on the original support, not a model prime replacement.

Consequently

    mass(old source with any q in B dividing N)
       <= C S sum_{q in B} 1/q
       <= C S [log(1+8delta)+o(1)].                        (2)

Choose the new band sufficiently narrow, after the old genuine constant c0, so that C log(1+8delta)<c0/2. Then

    mass(old actual P1/P2 source with no factor in B)
                           >= (c0/2-o(1)) S.              (3)

This retains the original genuine true-prime support, and, if present, every original low profile weight. It does not require selecting a low cell based on an independent model.

The new one-pin positive P2/P3 source explicitly requires a true prime q in B dividing N (in its strong version q is its actual least factor). Thus the positive old subcohort in (3) is **exactly disjoint in physical roots** from that entire new positive source. This is already a sufficient obstruction to any automatic positive-overlap or sign transfer just from the existence of the two lower bounds. It remains so if the new theorem proves a relative lower for every q, or a uniform lower against arbitrary nonnegative q weights in this band. If the new theorem has only the unweighted BFI carrier while the old theorem has the rarer exact predecessor weight, one must first prove a valid same-carrier assertion before contemplating any combination; no inequality here identifies those two different populations.

## 2. The actual pinned composite contribution is not negligible on its own scale

For the genuine new source write N=q n with q in B prescribed, and n a true prime or a product of two true primes, all factors >=x^(1/8). The n prime alternative is a genuine P2, and the n=P2 alternative a genuine P3, of the original N. (Repeated high primes, if allowed, can be removed by the already used raw square bound.)

The natural mass for the actual q-pinned source, summed over such q, is of the S*sum_{q in B}1/q scale in the common carrier. For a genuine composite n=r t, order the two actual factors r<=t. Fix q and r; then t and p=q r t-2 are true primes. The same two-form or exact-cell three-root upper sieve just used, on the genuine free variable t, gives

    << (S per unit of root scale)/(q r)

for the corresponding fixed-pair incidence; more explicitly this is O(x/(q r L^2)) unweighted, and O(x/(q r d epsilon L^3)) on fixed exact low d before the genuine lambda_d sum. Here r>=x^(1/8) and r<=sqrt(x/q), so the free interval has a fixed positive-power length after the admissibly small d/pad choices. Fixed q,r pin primes are polynomial-high and cause no expensive local products.

Sum r over its actual permitted range to obtain a true upper on the P3 contribution of order

    S sum_{q in B} 1/q * [1+log((1-1/8)/(2*(1/8)))].

The bracket is a fixed constant; without the harmless +1 the reciprocal prime sum tends to log(7/2) for q near x^(1/8). Thus the P3 branch is not proved smaller than the new positive natural scale merely by the extra true q pin. We state an upper, not a lower for that branch. In particular the power exponents of the two positive sources agree with both their respective composite contributions; an exponent-only argument cannot make one alternative vanish.

If T_j denotes the actual mass of original N with exactly j prime factors, the two existing lower statements have the forms

    T_1+T_2 >= c0 S                 (old carrier),
    (T_2)_B+(T_3)_B >= c1 S_B       (common-carrier version of new pin),

where S_B is the genuine q-harmonic normalization and the second inequality can also be relative q by q. The first remains positive after entirely excluding B by (3). Hence even genuine positivity of the second inequality supplies no positive lower on T_1 or on the shared P2 term (T_2)_B by overlap. Even conditional on a finite-twin alternative T_1=0 at high heights these inequalities and the proven actual deletion statements remain mutually compatible. One would need a new genuine signed comparison distinguishing n prime from n=P2, or a true lower for the old certificate *inside* the required pin support with the proper coefficient.

## 3. Negative limiting coefficient for the old Chen weight on one prescribed q

One might attempt to provide that latter lower simply by running the old Chen certificate after conditioning q|N, with q near x^(1/8), and using the beyond-half BFI modulus gain. Its original squarefree lower weight contains the term

    1 - (1/2) sum_{x^(1/8)<=r<x^(1/3), r|N} 1,

together with a nonpositive switched triple-subtraction term. In our pin case q is itself always in that sum. Thus even *before* the triple subtraction the lower would have to be obtained for

    (1/2) 1_{n is x^(1/8)-rough}
      -(1/2) sum_{x^(1/8)<=r<x^(1/3), r|n}
                                  1_{n is x^(1/8)-rough},

with n=N/q, apart from the separately negligible prime-square rows. The remaining true moduli budget in the most favorable limiting original BFI level 4/7 is

    D exponent d=4/7-1/8=25/56,

and the lower cutoff and weighted factor threshold exponents are z=1/8 and y=1/3. This is the *optimistic scalar budget*: it does not claim that the simultaneous r-dependent actual coefficient sequence at this whole level is already well-factorable with the extra q pin, nor that the exact predecessor profile has no extra modulus cost.

Retain the usual classical lower linear-sieve factor f(d/z) and upper F for the weighted r subtractions. After dividing out the same positive local product and 2 exp(gamma), the limiting guaranteed lower coefficient for the displayed two terms is

    (1/2) [ (z/d) log(d/z-1)
                    - z integral_z^y dt/[t(d-t)] ].

Here d/z=25/7 is in the range where the stated f formula applies. For the upper on a factor r, if the available level d-t is below z, shortening the rough cutoff to the existing smaller level pays the standard positive product ratio; the resulting normalized coefficient remains z/(d-t), exactly as in the earlier one-pin calculation. All exponents are fixed and d-y>0. The elementary integral is

    z integral_z^y dt/[t(d-t)]
        = (z/d) log( [y/(d-y)]/[z/(d-z)] )
        = (7/25) log(144/19).

The f term is (7/25)log(18/7). The displayed guaranteed coefficient is therefore the exact strictly negative number

                         (7/50) log(19/56) < 0.           (4)

This sign already fails even if the final switched triple-subtraction term could be omitted altogether. With a narrow q band and the fixed strict BFI/low-profile slack the scalar limit stays negative by continuity. In the original range 2<d/z<=25/7 the lower factor log(s-1)/s increases up to the right endpoint, whereas the weighted upper integral decreases with d, so reducing the available level cannot rescue this particular unmodified coefficient. If d<=y that elementary formula is not an available stronger lower.

Equation (4) is a statement about the existing lower/upper estimate applied separately to the two terms of the old Chen certificate. It is **not** a claim that the actual signed two-term sum is negative, nor an impossibility theorem for other weights, correlation gains, or switching methods. In particular the new generalized one-pin Chen inequality targets n=P1 or P2 rather than n=P1, and may well possess its genuine positive margin with a modified weight. Its positive sign does not convert the negative old pinned-prime-isolation budget into a positive one.

## 4. Consequence for the proof route

The new true positive P2/P3 source is useful arithmetic information, complementary to the previous P1/P2 source and the actual forced-composite controls. The band-exclusion calculation and the explicit old-pinned coefficient identify a missing **same-support signed input**, not merely a missing height exponent. A nonnegative combination of the two currently proved positive alternatives retains positive coefficients on genuine P2 or P3 rows; using subtraction instead would require a suitable upper or signed correlation that neither lower theorem grants. The old root mass may in fact be retained completely off the new pin support.

No true twin-prime lower is inferred from the two alternatives, and no independent true P2-only supply is assumed. This preserves the genuine prime gates and the common physical root weights throughout the comparisons. Neither twin-prime infinitude nor ordinary Collatz is settled.

