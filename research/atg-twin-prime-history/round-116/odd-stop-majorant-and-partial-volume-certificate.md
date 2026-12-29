# A factorable odd-stop majorant at a fixed small switched row (partial volume evaluation)

This note answers a narrow question about the *ordinary* switched semiprime sequence. It constructs a genuine pointwise upper sieve after removing the unprogrammable portion of the usual linear-sieve support; it does not remove arbitrary terms of a signed sieve. The remaining finite integral has not been certified below the required threshold. Consequently there is no new prime lower bound in this note. The actual-positive result R110, which has a larger direct BFI budget, and R113 are stronger than the simple unmasked largest-q lower route discussed at the end.

## 1. Actual admissible support, not a density-only deletion

Write L=log x. Take a true-prime small row q with log q/L in [.12500,.12501], a true-prime large row r, and the physical product slab qr in (x/2,x]. The affine form of interest is qr-2. No restriction on the prime row q beyond its interval, and no marked predecessor residue class, is imposed here. Let B=.624, w=B/3=.208, and take exponent capacities

    A=.12479, C=.24999, C=.24999,
    Ctot=A+2C=.62477, Delta=Ctot-B=.00077.

For a decreasing list of prime heights t_i=log p_i/L (p_i odd, p_i<x^w), define the usual D+ tests at each odd j:

    S_(j-1)+3t_j <= B.                                         (1)

Call the odd prefix safe if the list (t_1,...,t_j,t_j) packs into the three bins (A,C,C). Define an upper polynomial U* by stopping the ordinary upper Buchstab tree at the first odd prefix that fails (1) OR is unsafe; equivalently include mu(d) precisely when every odd prefix of the ordered prime factors of the squarefree divisor d obeys both conditions. Include d=1.

This remains a pointwise upper bound for the x^w-rough indicator. In the descending-prime inclusion-exclusion tree the exact branch at a first omitted odd prefix contributes -1_(d|n) times the indicator of no smaller prime divisor; its sign is nonpositive, and omission replaces it by zero. The substitution is a complete branch omission, never deletion of an isolated positive term. Every admitted prefix packs: its odd last index packs even with one repeated last height; an even last index appends a prime no larger than the previous odd height, hence fits as well.

For actual convolutional programmability, first fix a tiny positive lower high-prime height v and a finite sufficiently fine height mesh for [v,w]. On these primes define the same stop rule using upper bin endpoints in (1) and the packing test. The pointwise majorant remains valid. For a fixed admitted vector of height bins, choose one packing of its upper endpoints; each group gives an independent coefficient sequence supported on the corresponding height capacity. Equal bin labels are handled by the reciprocal factorial of their multiplicities in the ordered slot sum; excluding repeated prime VALUES changes the transferred sum by power-small error. Indeed there are a bounded number of slots, all primes >=x^v; a repeated value in the product gives the reciprocal-square bound O(x^-v) up to fixed log factors for the raw x/d term, and the endpoint rounding +1 term summed over the tuples is x^{.625+o(1)}. The actual semiprime source has bounded representation multiplicity. All group sequences are uniformly divisor-bounded. This is a finite sum of genuine convolutions, not an inference of factorability from support alone.

Append an independent nonnegative dimension-one upper fundamental-lemma sieve for primes <x^v at level x^.0002 wholly to group 1. Its relative model expectation can be made as close to the low rough product as desired (v small after its level fixed); its coefficient sequence is divisor-bounded. The final group capacities are now .12499,.24999,.24999. With small row height <=.12501 these satisfy the strong system (4.15) of Pascadi, arXiv:2505.00653v2, Proposition 4.4, with fixed positive slack: the last two left exponents are at most .99999 and 1.99995, and group 1 is below the minimum small row height .12500.

Thus the fixed-residue - or +2, according to sign convention - convolution estimate applies to the **ordinary** true-prime product stream, since the small prime interval is Siegel--Walfisz and polynomially large. For the present qr-2 notation the forbidden residue is +2. Separate the physical product slab by the same standard separation as Pascadi Proposition 4.5. Sum the finitely many fixed bin vectors and dyads, choosing the log-error exponent beforehand. The principal unit count differs from the unconditioned true-product total by a power-small amount: the actual factors q,r each have fixed positive height, and a modulus sharing one of them contributes its additional reciprocal factor in the main. More explicitly the total count for fixed q (or r) is O(x/q), and the sum of 1/phi(d) over admitted d divisible by q is O(L^C/q), giving O(x L^C sum_{q>=x^.125}1/q²); similarly for r. The low-polynomial coefficients are bounded, and the high number of choices is bounded. In particular none of this transfers an arbitrary subset of the small prime row, or a polynomial predecessor modulus with different residue, by invoking ordinary SW.

## 2. Exact model upper cost of the omitted branches

For the independent local model put g(p)=1/(p-1) on odd primes, V(z)=prod_(3<=p<z)(1-g(p)). First consider the ideal full U* on ALL primes, not merely the high factor part. Write U+ for the standard upper polynomial at level x^B and cutoff x^w. Their difference is the sum of omitted former branches. At an odd prefix that was legal by (1) and first unsafe, its subtree in U+ is minus the prefix indicator times the *standard lower* linear sieve at residual level x^(B-S_j) and cutoff x^t_j. Therefore the exact model expectation difference is

    E U* - E U+ = sum over first-unsafe odd prefixes in D+
                        g(p_1)...g(p_j) E L^-(x^(B-S_j),p_j).   (2)

For each such prefix, the preceding even prefix packs. If its remaining capacities admit two successive copies of t_j, the odd prefix would be safe. Hence the sum of capacities before the insertion is <4t_j (either no first insertion fits or all residual capacities after one insertion are <t_j). By (1), Ctot-S_(j-1)>=3t_j+Delta. Consequently

    t_j > Delta,      2 <= (B-S_j)/t_j < 3.                      (3)

There are at most B/Delta slots, a fixed finite number, and no rank-one unsafe prefix because t_1<=.208<C. In particular the standard linear-sieve model asymptotic in (2) is uniform on its entire summation range, including the s=2 boundary by the usual uniform absolute error. Mertens and ordinary prime reciprocal sums convert the normalized extra cost to the finite integral

    J = sum_(j odd >=3) J_j,
    J_j = B/(2 exp(gamma)) * integral_(B_j)
            f((B-S_j)/t_j) dt_1...dt_j/(t_j prod_i t_i),          (4)

where B_j consists of ordered Delta<t_j<=...<=t_1<=w satisfying all (1), all earlier safety tests, and failure of final safety. Here f(s)=2 exp(gamma) log(s-1)/s for 2<=s<=3. Normalization (4) is relative to the usual upper leading constant 2 exp(gamma)/B in the units V(z)*log z (not relative to the raw cardinality of prefixes). Thus E U*=V(x^w)*(F(3)(1+J)+o(1)). The formula uses the signed omitted branch and its lower-sieve expectation; replacing it simply by the prefix volume is not accurate.

On rows with no prime below x^v the full ideal U* agrees with its restriction U*_h to high primes only. Since U* is everywhere nonnegative, the high-only ideal expectation times the low rough probability is at most E U*. Independence then shows that the separate low upper polynomial from section 1 increases this bound by at most a factor 1+epsilon. For fixed v the rounding of high endpoints costs o_mesh(1) relative to V(x^w): the high harmonic mass is bounded (depending on v), the number of slots is bounded, and the packing tests and (1) have only finitely many hyperplane boundaries. Integrating the bins intersecting these boundaries gives o_mesh(1); multiply by the independent low probability. One may also compare via the finite high inclusion-exclusion coefficient sum times the low density. Fix v, then choose the mesh and the analytic log-error precision, then take x to infinity. This justifies (4) as a limiting upper coefficient for the **actual** ordinary switched prime upper constructed in section 1.

At the older direct threshold B0=3/(7 log 2)=.61829787466..., the permitted relative inflation for B=.624 is B/B0-1=.00922229..., not 1.08%. The latter is a more liberal ceiling that corresponds to B=.625 itself (with no margin at .625). A nonzero fixed width in the small q band also incurs a small fixed change in the threshold. Only a rigorous J bound below the relevant number, with fixed slack for these effects, would supply the intended improved ordinary switched upper. This is a *conditional cost criterion*, not a claim that it has been met.

## 3. Exact finite subregion bounds and the unresolved ranks

A companion integer-grid program `odd_stop_interval_exploration.cpp` gives partial upper bounds for (4). Its arithmetic bounds use integer coordinates of denominator 10^8 and upward rational rounding of the integral bound with denominator 10^15. The stopping thresholds and split priorities use floating values only for selecting the next subdivision, not for declaring a box impossible or for its returned arithmetic bound. Each ordered geometric bin tuple covers the corresponding domain (ties of bins may overcount nonordered interior, which is harmless); subdivision replaces a box by its two children. Necessary ordering and (1) tests tighten endpoints outward, and prior safety is tested at LOWER endpoints, final failure at UPPER endpoints; the monotonicity of packing justifies both deletions. For the auxiliary absorption deletion, if a preceding even prefix can be robustly packed (using upper endpoints) with one bin necessarily filled within Delta of its capacity (using lower endpoints), then the other two residual bins have total capacity at least B-S. All subsequent ordinary prefix constraints permit greedy placement in these two bins by p_1...p_(i-1) p_i²<=x^B, including the duplicate on an odd test by (1). Thus no first failure can occur in that box.

For each surviving box with lower and upper endpoints l_i,u_i, the integrand upper is obtained from

    f(s)/(2 exp(gamma)) <= min((s-2)/s, .232) (2<=s<=3),
    integral_(l_i,u_i) dt/t <= (u_i-l_i)/l_i.

The first inequality follows from log(s-1)<=s-2 and monotonicity of log(s-1)/s through s=3 (log 2/3<.232). All factors in the bound are evaluated at their legal extreme endpoints and rounded upwards. The following *partial* bounds were obtained after correcting the outward floor/ceiling rounding of the tightened coordinate endpoints (compile `g++ -O3 -std=c++17 ...`):

| rank | subdivisions | numerator / 10^15 |
|---|---:|---:|
| 3 | 9790 | 4499933385463 |
| 5 | 1144 | 1499935211017 |
| 7 | 31988 | 799987973801 |
| 9 | 85526 | 499996285908 |

Their sum is <.0073. Independently, all ranks >=25 contribute at most

    .232 B / Delta * sum_(j>=25) (log(w/Delta))^j / j! < .000079,

using log(w/Delta)<5.6 and a rational geometric bound for the factorial tail. This even includes the unused even ranks. The intervening ranks **11,13,15,17,19,21,23 have not been certified** to fit the residual allowance. A numerical integration experiment with seeded random ordered points estimated the full correction near .0041; it is exploratory only, neither an upper certificate nor evidence of any positive count. The current arithmetic program itself is also not a formally checked proof object.

## 4. Scope and a dominated alternative route

For the ordinary fixed q band, support of a direct lower coefficient q k, with k in D^-(x^g) and all its primes below q, lies in D^well(x^(g+log q/L)); with q^3<=x^B it even lies on the D+ branch by the parity of the shifted index. Pascadi Theorem 5.4 / Proposition 5.5, at largest height .125, suggests a direct programmable exponent .5625, instead of the plain GRH half-level. This would make the switched ordinary upper threshold easier. However R110 already proves a *stronger* direct BFI exponent .57101 for the aggregate one-q lower, with arbitrary individual q weights. Also R113 already proves 3--5 neighbor factors with two genuine band labels and near-full pair supply. Thus the ordinary .56 direct route to a 3--8 population is dominated, and no separate theorem from it is asserted here. On the original R110 2-or-3 population, subtracting its one-factor residual (an actual semiprime of the whole neighbor) instead of the weighted higher-composite residual would require a new positive budget; the .011 direct-minus-switched weighted Chen margin is not remotely enough to pay the ordinary switched semiprime upper (~1.9 in its normalized 2 exp(gamma) units). This note cannot isolate Omega=3 there, nor does it transfer any of these weights to the rare predecessor d,a carrier or prove a new twin prime.
