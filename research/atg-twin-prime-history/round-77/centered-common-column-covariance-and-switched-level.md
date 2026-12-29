# R77: true centered common-column covariance, best conditional square, and largest-sector tail

We use the actual free-e geometry of R76 (literal full h,h' #011 profiles; old e roughness is only the legally enlarged Cauchy inner). The mixed corners can be subtracted at natural scale, not merely on independent ordinary pairs. We calculate the exact best standard Selberg-square constant available from the resulting conditional GRH congruence budget. In addition a smooth largest-factor tail can be deleted from the true rough signed covariance on a small-gamma part of the actual long-column range. Neither calculation evaluates the full joint prime corner.

## 1. Exact remaining signed covariance after one-corner subtraction

Use P=mn=2eh+1, N=P+2, and P',N' from the same common-column determinant, h'-h=kn. On a fixed compatible column (actual n,h,h',k,class and any subpower fixed ordinary pins) use e=e0+nt, m=m0+2ht, m'=m0'+2h't. Keep the old e rough enlargement and both N,N' z-rough conditions with z<=W. As in R76 let m,m'~U=x^u, h,h'~x^(1-u+eps+o(1)), with fixed strict margins; eps=0 means the original log slack. The base positive measure on the free integer t includes both m,m' W-rough and all these common conditions. Its mass M_0 is of order T_D times the exact positive local product, on full compatible intervals, with the finite fundamental-lemma relative accuracy of R76 for the old e fixed-power cutoff. All assertions below can instead be measured against that positive product when a smooth cutoff has a tiny remainder.

Let I=actual prime indicator, B=c_pr(cell) I_W, alpha=I-B, with the original exact full ordinary cell ratio. Write Q_11,Q_10,Q_01,Q_00 for the corresponding I I', I B', B I', B B' sums on this actual column with its common extra roughness and old e support. The common local density has the extra squared roughness product from R76. With

    3u/2-1-eps > fixed positive margin,

the R76 conditional prime progression calculation and the slowly varying ordinary c_pr give

    Q_10=Q_00+O(delta Q_00^+),
    Q_01=Q_00+O(delta Q_00^+),                           (1)

where Q_00^+ denotes the positive natural product scale of the enclosing column, asy M_0/(L V(W))^2. Here delta is arbitrary-log small if the remaining e masks are subpower, and O(exp(-c/vartheta))+o(1) for the allowed fixed sufficiently small e cutoff exponent vartheta. Smooth column cutoffs use the enclosing reference as in R76. Thus

    sum_(column) alpha(m)alpha(m')
        = Q_11 - Q_00 + O(delta Q_00^+).                (2)

All literal h,h' phases and group/parity coefficients are unchanged, since they are independent of the FREE e on the common column. Consequently (2) sums with the existing R45 positive h,h',n relation budget: multiply the absolute error by the original absolute h-profile coefficients. There is no claim that Q_00 is positive after an arbitrary signed outer h sum; the summed error uses its absolute positive reference. This is why a uniform useful local joint upper would have to improve the TRUE sector, and why a local unsigned factor above 1 must not be read as a signed global small bound.

If one replaces I by I and centers at a larger multiple a B, the corresponding expression is Q_11-2a Q_00+a^2 Q_00 up to the same mixed-corner error times a. Its model subtraction is largest at a=1, by 2a-a^2=1-(a-1)^2. A bigger proxy normalization cannot manufacture the requisite bias. The physical diagonal remains a separate original Cauchy term; (1)-(2) concern the distinct-row free-column part.

## 2. Conditional GRH + optimal ordinary Selberg-square upper does not yield a small relative prime-pair excess

Here is a quantitative calculation in exactly the positive conditional base of §1. Fix the first row m to be a true prime; the second is still W-rough, and the e and both opposite rough masks stay. Let the positive mass of this base be M_1. By R76 it has natural size M_0/(V(W) log U) with the above small fixed or vanishing relative error. For an extra squarefree d supported on primes above W, the actual genuine second-row pin d|m' is a free t residue test: each nondegenerate local m' root is a single residue, after reducing the actual common-column modulus. A root can be absent (e.g. m' slope zero, or it coincides with a forbidden first-prime or old e root). In the first-prime progression, conditioned on all retained small roots, the generic local pin probability is

    g(p)=1/p+O(1/p^2)       (p>W),

and g(p)=0 at the absent roots. Any exceptional non-generic p above W divides one of the actual slope/determinant/collision quantities of polynomial height in R76, or one of the retained fixed pin moduli, so the sum of their reciprocals is O(L/(W log W)). If an e fixed-power exclusion still reaches that p, the exact conditional denominator is p-2 rather than p-1 when the two old forbidden roots are distinct; this is covered by the displayed O(1/p^2). At an incompatible pin its entire count is zero. We use exact root exclusion, not prime independence.

For the first true prime m, the ordinary GRH progression modulus before the additional second pin has height q0~x^(1-u+eps+o(1)). An absolute AP prime error O(sqrt U L^C) for each residue gives a usable summed conditional second-pin level below

    Delta = (log U)/(2L) - (log q0)/L
          = 3u/2 - 1 - eps + o(1).                   (3)

Indeed for d<=x^delta, the actual q0 d modulus and the sum over the relevant squarefree pins have their strict power margin when delta<Delta. The other subpower masks have x^o support. If the old e cutoff is fixed-power, its own upper/lower block support must ALSO be paid in this margin and its fixed relative product gap retained. Thus (3) is an OPTIMISTIC maximum even before those fixed-power costs. All comparisons here are upper-bound-method budget statements, not assertions about actual errors being large. For the pure conditional model, and if desired the subpower-mask case with the summed power-small error, take R=x^(delta/2) and an arbitrary standard Selberg square

    U_R(m') = (sum_(d|m', d<=R, P^-(d)>W) rho_d)^2,
    rho_1=1,

on squarefree admissible divisors. Every true polynomial-height m' prime contributes one. Its independent conditional quadratic main is exactly

    sum_(d,e) rho_d rho_e g([d,e]).

The Selberg diagonalization gives the MINIMUM over all such real coefficient arrays as

    1/G(R),
    G(R)=sum_(d<=R, squarefree, all p|d above W)
                       prod_(p|d) g(p)/(1-g(p)).       (4)

Primes with g(p)=0 may be discarded. This is the standard finite Selberg minimization (Cauchy with the diagonal variable and rho_1=1), not a restriction to a guessed coefficient choice.

We can evaluate (4) on this exact conditional base. At generic p its local factor is 1/p+O(1/p^2); the exceptional missing-prime correction is O(L/(W log W)), so the Euler quotient to the squarefree reciprocal sum is 1+o(1), uniformly in all actual h,h' profiles. More explicitly for each retained product the relative local quotient is 1+O(sum_{p>W}1/p^2), and the total lost reciprocal mass of products containing a removed prime is <=(sum_exception 1/p) times the unrestricted truncated reciprocal Euler sum. That Euler sum is O(log R/log W), also the size of the denominator. Thus no singular factor at large p changes its leading constant. The ordinary rough harmonic estimate is

    sum_(d<=R, P^-(d)>W) mu^2(d)/d
                         =(1+o(1)) V(W) log R.

For instance above exp(L^(3/4)) the one-dimensional ordinary fundamental lemma with W cutoff has a growing level ratio and gives the ordinary counting density V(W)(1+o(1)) uniformly. Partial summation pays this whole range. The lower part costs at most its reciprocal Euler product O(L^(1/4)), negligible against V(W) log R asy sqrt L. Square powers above W give negligible relative correction. This proves

    G(R)=(1+o(1)) V(W) log R.                          (5)

The optimal conditional standard square main is consequently M_1/(V(W) log R), whereas the ordinary conditional second-prime prediction in Q_00 is M_1/(V(W) log U). Their ratio is

    log U/log R = 2u/delta > 2u/(3u/2-1-eps) >= 4,    (6)

the last value approached only as u tends to 1 and eps tends to zero. This leading factor is not improved by the actual opposite roughness or the fixed ordinary e masks: those have already been included in M_1 and in the conditional local g(p). Likewise we cannot count their density a second time after this normalization. At a fixed old e power cutoff one needs additional sieve-level budget, so (6) is at best the optimistic coefficient. It is NOT a lower bound for Q_11; it is the best independent-main constant of the supported standard square upper, even with its remaining errors assumed paid. A standard conditional square cannot by itself prove Q_11<=(1+small)Q_00 or a fixed negative sign in (2). An averaged weighted discrepancy, a more effective switching argument, or actual signed cancellation beyond the supported square is necessary for such a conclusion.

For comparison the direct simultaneous two-root square in the ordinary free interval of length x^(2u-1-eps) has generic g_2(p)=2/p+O(1/p^2) for p above W. Its optimal conventional denominator is (1+o(1)) V(W)^2 (log R)^2/2: the two-factor reciprocal Euler coefficients give the 1/2 simplex constant. Explicitly the generic sum is the reciprocal sum over a b<=R with both a,b squarefree and W-rough, gcd(a,b)=1. The non-coprime loss is at most O(sum_(p>W) p^-2) times the full reciprocal Euler product squared and is negligible. Truncate first a or b below exp(L^(3/4)); their harmonic mass O(L^(1/4)) times the full O(sqrt L) is o(L). On the remaining two-dimensional log-simplex the ordinary one-dimensional rough harmonic estimate used in (5), by partial summation on each variable, gives V(W)^2 (log R)^2/2+o(L). The high-prime local-factor corrections and square powers are negligible by the same sums. Using ordinary CRT level below 2u-1-eps, R at half that exponent, gives leading coefficient 8u^2/(2u-1-eps)^2 >=8 relative to the double ordinary proxy. This is a comparison of the two classical main-factor budgets, not a claim of uniform optimal admissible remainder control for the actual weighted A. Conditioning one corner is a genuine improvement from the generic dimension-two budget but still far from a factor 1 or an arbitrary fixed small excess. The sharper conclusion (6) already follows just from the conditional one-dimensional minimization.

## 3. Actual smooth-sector deletion from rough alpha covariance

Now the original test is I_gamma(m)=1_(P^-(m)>x^gamma) on its actual compact unbalanced bin with gamma comparable to 1-u (>0 fixed, before x tends to infinity). Choose eps<gamma in a power-slack version; for the original log slack |k|<x^gamma automatically. Choose the R76 largest-prime cutoff sigma satisfying

    sigma/2 > 1-u+eps+fixed margin,   sigma<u.

In the small-gamma part one can take sigma a fixed multiple of gamma with a positive power margin (which may depend on this fixed gamma). Put

    G(m)= I_gamma(m) 1_(P^+(m)>=x^sigma),
    H_s(m)= I_gamma(m)-G(m),
    B_G+B_H=B_gamma

with each B the ordinary full-cell proxy on Wrough. Write alpha_G=G-B_G, alpha_H=H_s-B_H. Let lambda=2u-1-eps be the free-column power length and take

    j=floor(lambda/(4 sigma)) >=1,     A_s=sum_(x^gamma<p<x^sigma) 1/p.

In the following positive tail bound gamma is sufficiently small that a fixed small-power upper-sieve level still fits the remaining free interval. The old e cutoff is <=x^vartheta with vartheta<=gamma chosen sufficiently small. The true sector H_s has total multiplicity at least (u+o(1))/sigma, hence contains a product d of j literal prime occurrences from the thin-to-medium interval (x^gamma,x^sigma). Repeated powers are permitted. The product d is <=x^(j sigma). For any such actual occurrence pin to m or m', its slope in the free t variable is a unit modulo that pin, since a prime dividing m (or m') cannot divide h (or h') by the actual mn=2eh+1 identity. The additional free CRT class has density 1/d, or is incompatible. If both actual pins occur, their supports are disjoint: a common prime of m,m' divides k or e from m'-m=2ek, but a prime dividing m cannot divide e, and all selected primes exceed the shift range. Hence the two pin moduli multiply, their product <=x^(2j sigma)<=x^(lambda/2), leaving a fixed polynomial margin. This holds on the actual two-column rows, not only for randomly drawn primes.

All pinned primes exceed x^gamma, and therefore do not interact with the old e, row small-prime or opposite z sieve roots below their respective cutoffs. The direct positive R45 free-column upper for the two row x^gamma-rough flags, or one such and one Wrough flag, consequently keeps precisely its previous positive local-product budget and gains the harmonic 1/d or 1/(d d') factors. Sum the actual multiset harmonic weights. If A_s~log(sigma/gamma), their total for j occurrences is bounded by

    h_j <= prod_(i<j)(A_s+i/x^gamma)/j! .

This is the Euler complete-homogeneous coefficient comparison of R69: each high-prime reciprocal power sum is at most A_s x^(-(ell-1)gamma), and the coefficients of the exponential series are nonnegative. For distinctness at two endpoints the incompatible choices only decrease a positive upper. Hence write

    eta_s = (C log(sigma/gamma))^j/j!.

The constant in the positive upper is uniform for sufficiently small gamma at the chosen fixed free margin; the factorial expression can be enlarged by a fixed factor to absorb the Mertens o(1) at each fixed gamma. For gamma small and sigma a bounded multiple of gamma, eta_s <= exp(-c/gamma log(1/gamma)). The same proof on ordinary full cells gives B_H << eta_s V(x^gamma)/V(W): fix the same actual occurrence pin in the ordinary interval, upper-sieve the remainder to x^gamma, sum the reciprocal multiset, and divide by the true ordinary Wrough cell mass. All pins fit that polynomial cell margin. Also B_G and B_gamma are O(V(x^gamma)/V(W)). This is an upper, not a lower for the smooth sector.

Let M_gamma^+ be the natural positive local reference for two x^gamma-rough rows with both opposite masks and the old e roughness; explicitly its generic density order is V(x^gamma)^2 V(z)^2 times the old e rough product, with its actual local collision factors. Wrough proxy coefficients supply the same natural row orders. Expanding

    |alpha_H| <= H_s + B_H,   |alpha_G| <= I_gamma + B_gamma

and using the two-corner actual pin upper just proved yields

    sum |alpha_H(m)alpha_G(m')| << eta_s M_gamma^+,
    sum |alpha_H(m)alpha_H(m')| << eta_s^2 M_gamma^+.

The symmetric term is identical. H_s times another actual rough row uses the single-pin upper; the double H_s term uses both disjoint pins. Terms with a proxy use its calibrated size and the corresponding Wrough row density. This is precisely why the second gate's log density is not lost when discarding the first sector. Thus the full signed rough covariance differs from the G-G signed covariance by O(eta_s M_gamma^+).

On G, the R76 actual one-corner highest-prime-sector law applies at sigma. The other B_G has a normalized continuous ordinary density on the fixed compact exponent range (finite prime-product simplex with coordinates >=gamma, maximum >=sigma). For clarity: the prime term is smooth away from the fixed threshold; the remaining finitely many simplex integrals have bounded integrands and their boundaries change by at most a fixed multiple of a small log-exponent displacement, since gamma is fixed positive. Ordinary local PNT in the final factor and boundary slab upper give the corresponding full-cell density uniformly. Thus B_G is an ordinary slowly varying density times I_W, to o(1/(L V(W))) in its coefficient, and the R76 mixed law may be used with it. Combining with (1) in this sector gives the actual reduction

    sum alpha_gamma(m)alpha_gamma(m')
       = sum [G(m)G(m')-B_G(m)B_G(m')]
                         + O( (eta_s+delta_e+o(1)) M_gamma^+).  (7)

All masks and common-column weights in these sums are the same as §1; the positive h-profile relation can sum the error under the existing strict R45 margins. This is an actual small signed reduction of the omitted largest-factor sector. It is useful when eta_s is small at the fixed chosen gamma; it does not assert such smallness for the full middle range. The small least-prime portion is already tractable by earlier R29; (7) is a different actual common-column decomposition, not a new claim that the original whole unbalanced strip is closed.

## 4. Double largest-prime switching: exact new height budget, parity-scale limit

To evaluate the surviving G-G term one might fix both genuine complementary products, m=D r, m'=D' r' with r,r' the actual largest primes at exponents s,t>=sigma. Compatible fixed D,D' are coprime away from the small shift factors (and fully coprime in the above high-support version), and actual pinning removes a length factor D D'. Their polynomial exponent sizes are u-s,u-t. The remaining common-column free length exponent is

    (2u-1-eps) - (u-s) - (u-t) = s+t-1-eps.

It is positive only with that strict margin. The actual first prime r progression after BOTH pins has modulus size x^(1-t+eps+o(1)): its step follows from m changing by 2h D D' in the free parameter and dividing by D, giving 2h D'. Other small fixed pin factors are subpower. GRH relative extraction of r in the progression (with the actual low masks) needs

    s/2 + t - 1 - eps > fixed positive margin.

If this holds, its remaining optimistic conditional second-pin level is at most delta_st=s/2+t-1-eps (exactly the same summed progression error argument as §2). This only compares to a pinned ordinary proxy when one of the largest primes is still an ordinary rough factor; it does not count both. To use the classical upper square for r' true prime, its favorable support is x^(delta_st/2), giving coefficient ratio

    2t/delta_st >=4,

since delta_st<=t/2 follows from (s+t)/2<=u<1, even before the eps cost. In particular a fundamental-lemma relative sieve for r' near its square-root birth cutoff would require level beyond x^(t/2), which this constrained GRH budget cannot reach. If s/2+t<=1+eps, even the first relative GRH extraction in the twice-pinned cylinder is unavailable. These exponents use the ACTUAL cofactor products in the same free column; no extra independent prime is treated as a factor slot. The numerical bound is a leading conditional local-square budget, not an averaged statement about the actual joint sector or an assertion that every joint distribution is large.

The factorization m=D r is genuine and a single-corner GRH transfer is already known from R76. Its twice-pinned extension therefore does not by itself reduce the remaining sign problem in (7). A new averaged estimate on the actual paired products, or a further signed switching that beats the supported-square constant, would be required. In particular the strict relative joint prime upper needed in (2), and the full compact large-rough comparison in R74, are still unresolved.

Inputs: the actual determinant bijection of #011 §05 and its original ordinary full-cell proxy, the R42/R45 positive h/h' profile/free-column budget, R76 one-corner law, R67/R69 actual sector and reciprocal coefficient upper. Dirichlet GRH in the one-corner and conditional level discussion is the published external #384 specialization; not independently Lean replayed. No new twin-prime lower or explicit superpolylog true-neighbor lower follows.
