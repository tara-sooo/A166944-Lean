# R45 supplement: actual logarithmic high-only marginals of the shifted true-prime cohort

Retain R44's adapted +3 Type-II and weighted unit-class congruence inputs on the full original A(u), as independently checked for that shift. Let N=2u+3, P=N-2, Q=6M and b the same fixed admissible class of u. Write w=L^{a_w}, and put

    B_* = (X_A/phi(Q)) S_Q K_Q(w)/L,
    B_d = sum_{N true prime, class, P^-(P)>w, d|P} a_x(u),

where a_x=A Psi, S_Q and K_Q are the original R44 positive model factors. The optional squarefree 2u condition can also be imposed, by the summed-loss argument at the end of section 3. For every fixed C>0, let D_C be the squarefree d<=L^C, all prime factors >w, coprime to Q. We show, still using only the **polylogarithmic** mask range of adapted Type-II,

    sum_{d in D_C} |B_d - B_* g(d)| = o(B_*),      g(p)=1/(p-2).      (1)

This is a two-sided strengthening of R44's positive prime atom: in particular B_1~B_*. It is not an arbitrary inverse-log-power saving of the remainder and does not transfer to a positive-power pin. The four-main-term and modulus budgets below distinguish that explicitly.

## 1. Conditional model mass and summed remainder

For a d in D_C, the pin d|P is the unit class -1/2 on u at its primes. This passes the N zero condition, and every pin prime exceeds w. Relative to the joint N-rough/P-w-rough model, when N's cutoff exceeds L^C, this replaces the N surviving local factor 1-1/(p-1) by the single class 1/(p-1). Their quotient is g(p)=1/(p-2). Thus the model in (1) is the actual fixed-class normalization times g(d), not a presumed independent prime density.

In particular

    sum_{d in D_C} g(d) <= prod_{w<p<=L^C}(1+g(p))
                          <<_{C,a_w} 1.                             (2)

This finite harmonic range is important: errors of a prescribed small fixed relative size on all these blocks can be summed and then sent to zero.

For initial N sieves of fixed small power, or N W-rough tests with W=exp(sqrt L), combine the original fixed class, d pin, and P low w-rough union, or its upper block polynomial U_p. Every nonzero product of pins has disjoint roots as follows. At p<=w, choose either N bad or P bad; at w<p<=L^C, choose either N bad or membership in d, never both. Above L^C only the N-small-prime condition is present. In an unbalanced least-prime bin there is also one designated prime r>=x^{b_1}>W, which is the unique variable prime above W in this product. Excluding the fixed Q, the mapping to its squarefree modulus thus has multiplicity at most tau(q) (and one selected reduced class per choice). This is exactly covered by R44's weighted maximum-class congruence estimate; any overlap in which two different roots are required is zero. All residual moduli remain strictly below x^{vartheta} after the extra d<=L^C and fixed Q factors. In particular the **sum over d** of absolute errors in these conditional sieve counts is o(B_*), not a separate polynomial number of unaccounted error terms.

This gives two-sided initial mass at z=x^{b_1}, in units B_* g(d),

    e^{-gamma_E}/b_1 (1+O(e^{-c/b_1})),

with a summed o(B_*) error. It also gives the two-sided conditional mass on N W-rough with a least-prime-bin pin r, and with U_p instead of exact P roughness: its main in raw units is

    [X_A/phi(Q)] V_{1,Q}(W) K_Q(w) g(d)
                       log(gamma'/gamma) (1+O(eta)),

for fixed bin (gamma,gamma'], where eta>0 can be chosen as small as desired by the fixed depth of the P upper block polynomial. To see both sides, bound the W indicator with positive upper/lower block polynomials before multiplying U_p>=0; its growing-depth error is negligible even with the fixed-log-power supremum of U_p. In the independent unit model, conditioned on W roughness, the P low bad density is 1/(p-2), so its U_p expectation lies between K_Q(w) and (1+eta)K_Q(w). High d pins are outside the low P polynomial. The W-replacement remainder bounds just verified apply to the entire summed family. This step uses only congruence distribution of A, not of actual prime N.

## 2. The lower ordinary proxy density as well as the upper

The original imported statement (8.9) prints only the upper for the ordinary roughness proxy. For fixed positive gamma and compact v=log Y/L with v>gamma bounded away from gamma, the same cell proxy satisfies the two-sided formula

    c_gamma(C_Y) = (D_gamma(v)+o(1))/(L V(W)),
    C_Y=(Y,e^{L^{-S_1}}Y].                                          (3)

Here S_1 is fixed as in the original discrepancy construction. We justify it by ordinary prime-product counting, not by a shifted-prime input. Write Delta=L^{-S_1}. Integers in C_Y with least prime >x^gamma have only a fixed bounded number j of factors. Count ordered prime products of j factors and divide by j!. After fixing the first j-1 with product r, the final prime is in an interval of relative multiplicative width Delta, at size >=x^gamma up to the endpoint cutoff. Uniform PNT on these log-power relative-width intervals (an arbitrary inverse-log error in the ordinary PNT suffices) gives Delta Y/[r L(v-log r/L)] when the last interval is above the cutoff. The boundary where the first j-1 log exponents approach sum v-gamma can be excluded within a fixed small band and then restored with O(band width) relative to the main, by the reciprocal-prime Riemann sums and bounded integrands t_i>=gamma. This proves the simplex integral defining D_gamma(v), uniformly on the compact ranges, using continuity at the fixed factor-count thresholds. Repeated prime factors contribute at most O(Delta Y x^{-gamma}+sqrt(Y)) exceptional integers, negligible relative to Delta Y/L. Summing the finitely many j gives yield Delta Y D_gamma(v)/L+o(Delta Y/L). The number of W-rough integers in the same cell is (1+o(1)) Delta Y V(W) by the growing-depth ordinary block sieve, whose divisor level x^{o(1)} has negligible rounding on these cells. Divide to get (3). This proof also verifies the ordinary two-sided identity D_b(1)=e^{-gamma_E}/b(1+O(e^{-c/b})) at sufficiently small fixed b by the ordinary block sieve at x^b, as in R29. It does not alter the original discrepancy input on I_gamma-B_gamma.

## 3. Two-sided removal of composites, in summed pin errors

Fix small kappa>0, then sufficiently small b_1>0 and a fine finite mesh for least-prime bins in (b_1,1/2-kappa]. For a presieved composite N whose true least prime r is in (x^gamma,x^gamma'], the test I_gamma(s) on s=N/r gives an upper count, as in original extraction. The test I_{gamma'}(s) gives a lower count: every such occurrence has r strictly smaller than every prime factor of s, so identifies its unique least factor in that bin. In particular it counts no false least factor and no multiple occurrence across bins. This includes the possibility of a repeated least prime in the upper, not necessarily the lower.

With the fixed d pin and the P low upper polynomial, apply the adapted shift +3 Type-II to replace these two tests on s by their original full-cell proxies. The d pin and every low polynomial coefficient impose a unit product class modulo Qd times a fixed log-power divisor, hence separate by exact finite character expansions of absolute coefficient sum one. The total d/polynomial/dyad cost is a fixed power of L, absorbed in a sufficiently strong fixed Type-II precision. This proves a summed o(B_*) error for both proxy replacements, with no power pin involved.

For the lower bracket we must subtract the error of using U_p in place of the actual P roughness indicator I_p. The required positive omission bound is the same as routing's optional logrough mask error, with the extra high-only d pin. For clarity: the pointwise difference U_p-I_p is bounded by a sum over nonempty gap sets of positive low squarefree pins e and exact avoidance in all other blocks, with factorial gap weights (the even/odd block telescoping inequality). The primes of e are <=w, disjoint from d. Fix the same true large ordinary prime slot as in section 1 of PARITY_PLUS3_TRUE_PRIME_HIGH_PIN_AND_QUADRATIC.md, and impose d e|P in its actual reduced progression. Sieve the slot for primality, N for x^{b_1}-roughness (or a smaller fixed power), and retain P avoidance in all non-gap blocks. The upper sieve gives the actual order X_A/(phi(Q)L d e) times the non-gap harmonic product and bounded local correction prod_{p|e}(1+C/p). Removing the avoidance in a gap block costs only a bounded factor relative to K_Q(w); the harmonic gap pins sum with their usual factorial bound, arbitrarily small when the fixed starting depth is large. This yields gap error <=eta' B_* g(d), uniformly in d in this log-power range. Since there are O(1/b_1) possible true least-prime-bin labels of a presieved N, the same bound after a fixed constant applies to the true lower or upper tests; choose eta' small after b_1. The sums over d are paid by (2). No arbitrary signed multiplier is estimated by this gap bound.

Using the conditional W-rough bin counts of section 1, and the ordinary proxy (3), the upper and lower actual removed weights are now bracketed by B_* g(d) times the upper/lower mesh approximations to

    integral_{b_1}^{1/2-kappa} D_t(1-t) dt/t,

with arbitrarily small prescribed fixed relative errors and summed o(B_*) remainders. Explicitly the upper terms use sup_{gamma<=t<=gamma'} D_gamma(1-t) and the lower inf D_{gamma'}(1-t) for each bin; continuity as the mesh tends to zero gives the same integral. Its relation to D_b1(1)-1 is the original (8.10), or the differentiated finite convolution identity recorded in R29. The omitted integral near 1/2 is O(kappa), since there t>1/3 and the complementary rough number has the one-factor density. All these errors are fixed-parameter choices, not a mesh shrinking with x.

The remaining balanced composites have weight at most C(kappa+1/L)B_*g(d) plus summed o(B_*) with C fixed before kappa,b_1. For this use the R44 balanced assignment-box proof with the additional d|P pin: overlapping primes of d and D_1 are incompatible (N=2 vs 3), otherwise the extra fixed product class is reduced and the base density is <=1/(D_1 d phi(Q)). It already passes the old product-0 and product-3 classes at its primes. Since d<=L^C and min p>w, its reciprocal prime sum is o(1) and the extra product correction is bounded. Its fixed log-power factor in the box remainder and the sum over d cost only log powers against the same positive x-margin. Applying the two adapted prime-proxy swaps with U_p gives the same balanced coefficient, with the factor 1/d comparable to g(d). This is an actual composite upper, and a zero lower bound for that small balanced sector is enough here.

Subtracting these lower/upper brackets for composites from the two-sided initial mass gives

    |B_d - B_*g(d)|
       <= C[ kappa + b_1^{-1}e^{-c/b_1} + chosen mesh/mask error ]
                          B_*g(d) + E_d,
    sum_{d in D_C} E_d = o(B_*),

with E_d nonnegative. To deduce (1), first choose kappa small (the balanced constant is fixed), then b_1 small enough for the sieve level and exponential error, then the mesh and P polynomial depth accuracy. Only then choose Type-II precision and proxy cell parameters. Let x tend to infinity with them fixed and finally make the prescribed coefficient as small as desired, using (2). This familiar fixed-accuracy diagonal argument proves the L1 little-oh (1) for the actual prime cohort without assuming power-uniform proxies in an x-dependent b_1 limit. The optional squarefree 2u deletion is also negligible in this summed law, but a naive worst-case divisor multiplicity is not sufficient for arbitrarily large fixed C. Use the actual pin upper (1) of the R45 main note at lcm(d,d')<=L^{2C}. If Z(u)=sum_{d in D_C}1_{d|P}, then

    sum_{true cohort} a_x Z(u)^2
       = sum_{d,d'} C_{lcm(d,d')}
       << B_* sum_{D<=L^{2C}, P^-(D)>w} 3^omega(D) g(D)
       <<_{C,a_w} B_*.

The last bound is the same finite harmonic interval Euler-product estimate as (2). By Cauchy and the original actual squarefree loss O(X_A H L^{-19}), the summed removed weight on nonsquarefree 2u is <=O((X_A H L^{-19} B_*)^{1/2})=o(B_*), since Q is fixed and B_* asy X_A/(phi(Q)L log w). This proves (1) with or without the squarefree 2u condition, without paying the potentially large worst-case number of pin divisors per integer.

## 4. Scope

The gain (1) verifies actual high-only *polylog* marginals of the fully extracted N-prime cohort, with the correct independent local factor g(d). It may be used alongside the power-level one-sided upper and conditional square of the R45 main note. It is not a fixed log-power quantitative error o(B_* H/L), since the Buchstab extraction accuracy was obtained by taking fixed parameters small before x grows. Hence even the low-log signed contribution cannot automatically be paid below an arbitrary hard-rough comparison budget without further information. A genuine power-level signed transfer, or a positive fixed-power neighboring rough lower, is still missing. The hard-gated cyclic comparator remains unproved and twin-prime infinitude is not asserted.
