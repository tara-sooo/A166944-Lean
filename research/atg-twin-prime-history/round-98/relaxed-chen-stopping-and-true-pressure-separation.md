# R98 candidate: a genuine Chen entrance supply and its suppressed true-terminal continuation

This is a negative transfer result, not a new endpoint supply. It tests a concrete alternative to the previous true-terminal small-fugacity pressures: stop the actual prime history at a genuine balanced two-factor Chen root as well as at a true terminal. The relaxed stopping population has a natural positive boundary supply by an external Chen theorem. Nevertheless the mass that enters through such a relaxed room and then reaches a true terminal is only O(z^2) in the actual limiting pressure. Thus a positive relaxed boundary cannot simply be inherited by the true boundary.

We use the actual prime log-share kernel P, literal terminal endpoints E, the R91 relative variable-marker transfer (external Hughes input), and the R93--R95 small-fugacity collar estimates. The only additional external lower input used for the relaxed source is specified in section 1. All continuation estimates use genuine integer primes and elementary upper sieves.

## 1. Relaxed label set and the verified Chen source

Fix a constant 0<alpha<1/8, for example alpha=1/10. Let

    C_alpha={q>3 actual prime:
                    D(q)=a b with a,b actual prime,
                    min(a,b)>=q^alpha},
    R=E disjoint union C_alpha.

The factors may coincide; their literal multiplicities are retained. Because D(q) is composite on C_alpha, its points are nonterminals of the genuine history. Use R as a relaxed stopping set on the same P paths: stop at first hit of any R label, with time tau_R and literal reached label R_hit. Every such path stops since it already stops at E; no new transition is allowed. Let F_z^R(q)=E_q[z^tau_R delta_R_hit] as a positive measure on R, and F_z^E denote the genuine first-terminal measure as before on E. For both processes M_z is the actual prime-root mean in (exp v,2exp v], v=log X, H=log v.

The elementary two-root upper sieve gives

    #{q in R intersect (X,2X]} <<_alpha X/(log X)^2.        (1)

Indeed both true q and its shifted form D(q) avoid primes below a suitably small fixed power of X; on E the shifted form is prime, and on C_alpha it is at least X^alpha-rough. The two distinct roots mod every prime>3 and the two signs give the standard dimension-two bound. In particular the R harmonic cumulative intensity for c(t)=t log t/(t-1)^2 is O(1+H).

The following known lower is for the **relaxed** set, not necessarily its composite-only part without a further assumption. We checked Paweł Lewulis, *Chen primes in arithmetic progressions*, arXiv:1601.02873v4 (26 June 2018), Theorem 1.3 and the P2/PCh notation on its third page (primary PDF: https://arxiv.org/pdf/1601.02873). With its progression modulus one, its lower bound counts the log-prime weight on x/2<=n<=x-2 whose n+2 has at most two prime factors and no prime factor below x^(1/8). After removing the O(sqrt x polylog x) prime-power weight and dividing by the dyad log scale, it gives >> X/(log X)^2 genuine primes in the dyad with x=2X. For large such p, p+2 is not divisible by three, so p==5 mod6 and D(p)=p+2. If p+2 is prime, p belongs to E. Otherwise both actual prime factors (including a possible repeated prime) are at least (2X)^(1/8)>p^alpha, making p belong to C_alpha. Hence, using this stated external lower theorem,

    #{q in R intersect (X,2X]} >>_alpha X/(log X)^2.        (2)

This is an unconditional classical lower for the union, independent of the later analytic transfer inputs. If E is finite then (2) is also a lower for C_alpha on all sufficiently large dyads. We do not assert a composite-only lower on all dyads in general, nor use the union supply as a true-twin lower.

## 2. Pressure of the relaxed process

For fixed z in (0,1) let

    rho_z^R = lim_{v->infty} v^(1-z) M_z^R(v);
    W_z^R = sum_{t in R} c(t)(log t)^(-z) delta_t.

We justify both existence of this finite positive pressure measure and the small-z bound

    ||rho_z^R-z W_z^R|| <<_alpha z^2     (z->0+).          (3)

The exact recurrence has a different immediate-root subtraction from the true-terminal swap convention:

    F_z^R(q)-F_0^R(q)=z 1_{q notin R} P F_z^R(q).

In particular every relaxed root itself is omitted on the left positive-time part, even if its two factors are very high. On a large numerical dyad its mean count is O(1/v) by (1). The basic R91 one-step estimate applies to bounded tests of F_z^R(q) on the same original P, and removal of the R-root summands incurs at most O(1/v) in its unrestricted mean. Hence its relative transfer/Volterra proof gives the fixed-positive-z pressure measure, uniformly in bounded R-label tests. The O(1/v) root term is integrable at each fixed z>0. Positivity can be proved with the same low-label seed construction: choose a fixed existing genuine terminal t, and pull its positive weight through low prime divisors of D(p) by BV. Such p at high height cannot be in R because the shifted number of all R roots has no prime factor below a fixed power of p. Thus no R-root subtraction affects that low weighted lower. The R91 positive recurrence argument applies with this actual seed; for the small-z results below existence alone would suffice.

Here we provide the needed precise uniform refinement of the small-z comparison, rather than simply infer (3) from existence at fixed z.

### Fixed clocks for the relaxed process

For j>=0 let F_j^R be the exact relaxed-time-j endpoint measure, and M_j^R its mean. We first have by induction

    ||M_j^R(v)|| <<_{alpha,j} (1+H)^j/v,
    sum_{q<=exp v} c(q)||F_j^R(q)|| << (1+H)^(j+1).        (4)

The base is (1). In the induction R93's low-power BV comparison can be used with 2d<alpha, so no low label occurrence lies on a high R root. The R91 off-end high-label relative comparison is unchanged for the bounded F_j^R tests; remove the additional C_alpha-root summands by the coarse normalized O(1/v) upper. Actual a=1 roots belong to E and are still removed exactly; the model end is bounded separately, including a=1. The only other required issue is the weighted end-collar upper on paths ending in R.

For a path with a first fixed-power cofactor b_k>=X^(1/(3j)), the R92/R93 long-edge sieve is unchanged: retain its k true prime ancestor forms (and p in the true nonterminal sum), actual log-share ratio and literal multiplicity pins, and exact relaxed continuation F_(j-k)^R at the chosen child. Its harmonic sum uses the already known bound in (4). None of that first-long-edge proof needed the eventual terminal to be of a particular type. For a path of j steps with all cofactors below X^(1/(3j)), its relaxed endpoint r is polynomial high, r>=X^(2/3-o(1)), as in R93. Retain the j+1 true ancestor/endpoint prime forms and, for the actual true parent, one more true prime form. In place of testing r's shifted neighbor for primality, test D(r) for roughness to a sufficiently small fixed power of X; membership in R implies this, since either D(r) is prime or has both factors >=r^alpha. This adds the same fixed distinct linear root in the upper sieve as R93's true partner form: its normalized intercept is ±2, unlike all ancestor intercepts of magnitude <=1/2, and the small fixed sieve range is below both the polynomial variable interval and r^alpha. Therefore the same dimension j+3 actual upper, or dimension j+2 model upper multiplied by Lambda_w<<H, holds. This also covers j=0 with r=q0 as the high relaxed endpoint. Summing the same a and b harmonic variables as R93 proves the end bound O(H^C/v^2) for every fixed j. All relaxed ancestor paths are genuine paths (stopped earlier), with the same literal multiplicities. The possible removal of additional R parents only decreases the actual upper.

Together the low powers, off-end comparison and end bound give ||M_(j+1)^R||<<H^(j+1)/v; summing true dyads with weights c(q) yields the next cumulative bound in (4). This proves the induction. It is only an upper; unlike R93's exact f_j transfer, the removal of relaxed roots has an additional term that must be handled.

### First pass: uniform small-z envelope with the coarse root removal

Keep the R94 parameter order: choose its A>2 and cutoff/budget D0<=D-1 independently of z, then a fixed J>D+2. For real 0<z<=1/2 decompose F_z^R=sum_{j<J} z^j F_j^R+G_J^R with ||G_J^R||<=z^J. The fixed-clock collar estimates just proved pay O(H^C/v^2); the remaining unresolved end is z^J times the ordinary R91 end cost. The exact low valuation coefficient c(q) and the off-end relative input are unchanged. The extra removal of actual C_alpha-root child summands is at most O(z/v), in the recurrence for M_z^R-M_0^R, by (1) and ||P F_z^R||<=1. We have thus the R94 small-z equation with just this additional error O(z/v).

In more detail the R94 positive local-envelope argument works unchanged with this term absorbed into its base 1/v. Subtract the exact relaxed source M_0^R before geometric dyad smoothing and use the same finer local increment of C_z^R=sum c(q)F_z^R(q) supplied by that envelope. With the exact smooth cumulative U_z^R=sum c(q)F_z^R(q)(1-q exp(-v)), one obtains the R94 vector differential estimate

    (U_z^R)'(v)=A_0^R(v)+z U_z^R(v)/v+error,
    ||error|| << z H^-A ||U_z^R(v)||/v
                  + z H^C/v^2+z^(J+1)H^D/v+ z/v,

where A_0^R is the exact relaxed-root source exp(-v)sum_{t<=exp v,t in R} c(t)t delta_t. We used (1) for its mean upper and the fixed endpoint seed for positive lower, exactly the conditions needed in R94's envelope and smoothing argument.

After scaling by v^-z, the additional error integrates to O(1) over the large-v interval because z integral v^(-1-z)dv<=1. The other R94 errors and the source comparison are unchanged: ||W_z^R||<<1/z and the source integral is W_z^R+O(z), by (1) and sum_{t in R}c(t)/log t<infty. Positive Gronwall therefore gives a uniform bound

    sup_{v large} v^-z ||U_z^R(v)|| << 1/z.

Since C_z^R differs from U_z^R by its uniformly bounded smoothed derivative, the same bound holds for v^-z||C_z^R(v)||, up to a fixed constant. The one-step positive estimate, after the same local sup absorption as in R94, now yields uniformly

    ||M_z^R(v)|| << v^(z-1) <= v^-1/2       (0<z<=1/2).   (5)

Indeed its direct terminal source is O(1/v), its main z||C_z^R(v)||/v is O(v^(z-1)), and the end unresolved factor z^(J+1)H^D/v is bounded by O(v^(z-1)) using z^(J+1) H^D exp(-zH)<<1. All normalization errors are relative on the true positive nonterminal measure, just as before. Thus (5) is established without assuming the improved root-removal bound below.

### Second pass: sparse true children of the balanced relaxed roots

We sharpen the deletion. For p in C_alpha with p~X, D(p)=a b and both genuine prime factors at least X^alpha and at most 3X^(1-alpha), up to fixed endpoint factors. For each actual prime a in this range and each of the two signs, the possible actual prime b and parent p=a b±2 in the interval satisfy the uniform two-form upper

    #b <<_alpha X/(a L^2),   L=log X.

The b interval has polynomial length X/a>>X^alpha. The two normalized intercepts are distinct, and the singular inflation from the coefficient a (which is prime) is at most a/(a-1) times an absolute factor, so no uncontrolled H power is needed. This is the same elementary two-form upper sieve for actual primes with fixed prime multiplier, choosing a sufficiently small power of the b interval for the sieve cutoff. The restrictions on b and both signs can only reduce the bound. When a=b, the two literal copies have their standard log-share weights; bounding the sum by the two displayed masses includes both.

For f_z(q)=||F_z^R(q)||, the genuine P mean at such p is at most f_z(a)+f_z(b). A numerical prime dyad partition in the a range, together with (5), gives

    sum_{a actual prime in [X^alpha,3X^(1-alpha)]} f_z(a)/a
                                                <<_alpha L^-1/2.

Indeed the harmonic weight per dyad is the corresponding prime mean times O(1/log a), and all these means are O(L^-1/2); the sum of O(1/log a) over the fixed polynomial-height interval is bounded. Using the two-form upper and then normalizing by the genuine original prime-root count comparable to X/L gives

    E_{p~X} 1_{C_alpha}(p)||P F_z^R(p)|| << L^-3/2.        (6)

This estimates exactly the additional C_alpha parent row removed from the original P transfer, not arbitrary unconditioned factors. In the relaxed recurrence it comes multiplied by z. Thus we may replace the crude O(z/v) root-removal term in the small-z equation by O(z/v^(3/2)). It also smooths at that scale by dyadic geometric summation, with actual small-v tails bounded directly. After scaling by v^-z this improved extra error integrates to O(z).

Now repeat the R94 finite-cutoff integration, using the same relative local-envelope bound and source. At finite upper limit the positive envelope is bounded by the truncated W_z^R(v) (plus a constant absorbed by its fixed seed); hence v^-z||U_z^R(v)||<<1+H by (1), exactly as R95's strengthened absolute estimate. The relative error therefore has absolute integrated cost O(z) for A>2. With the improved integrable term from (6), the whole R94 source comparison yields

    ||rho_z^R/z-W_z^R|| << z,

which is (3). In particular this proof first used the coarse deletion to secure (5) and only then sharpened it; there is no circular use of the refined Abel bound to estimate the removal.

By (1)--(2), W_z^R(all) is comparable to 1/z as z->0: each large numerical dyad contributes a weight comparable to 1/(log X), so the cumulative harmonic intensity is bounded above and below by positive constants times H, and its Laplace sum is bounded above and below by constant multiples of 1/z. Thus rho_z^R(all) is bounded below by a positive constant at this boundary. Under finite actual E, the E-part of W_z^R is bounded and C_alpha contributes the entire order-one relaxed pressure. If the true endpoint supply is larger, we make no general claim that C_alpha alone has that lower.

## 3. Exact first-hit composition and the O(z^2) suppression

We now compare the relaxed pressure to the genuinely continued process. For each actual starting prime p, the strong Markov decomposition at its first relaxed hit is the exact vector identity

    F_z^E(p) = sum_{q in R} F_z^R(p)(q) F_z^E(q).          (7)

It composes actual stopped log-share paths: after the first hit of E the continuation is the immediate endpoint; after the first hit of C_alpha it must traverse its actual two-factor predecessor and then continue. All repeated and other literal child probabilities remain the true ones. Formula (7) is not a resampling approximation.

For each fixed z the right side is a bounded positive linear map of l1(R) to l1(E), with norm <=1 because ||F_z^E(q)||<=1. Average (7) over genuine prime roots and multiply by v^(1-z). The actual limiting pressure measures exist in l1 as already shown, so passage to the limit in this bounded operator is legitimate. Define the positive contribution of the composite relaxed entrance to the genuinely continued pressure by

    J_C(z)=sum_{q in C_alpha} rho_z^R(q) F_z^E(q).
    Then rho_z^E = rho_z^R restricted to E + J_C(z),       (8)

where on E the literal endpoint measure F_z^E(t)=delta_t.

We prove

    ||J_C(z)|| <<_alpha z^2.                                (9)

For every q in C_alpha, it is a genuine nonterminal, so ||F_z^E(q)||<=z. The genuine fixed-small-z true endpoint mean satisfies (5) with E in place of R directly by R94/R95 (uniform v and 0<z<=1/2): its positive nonterminal main is bounded by z v^(z-1) W_z^E, and W_z^E<=C/z by the genuine twin upper, with the direct M_0 bound O(1/v). The same two-form calculation leading to (6), now for the true f_z^E, therefore gives

    sum_{q in C_alpha intersect (X,2X]} ||F_z^E(q)||
                                      <<_alpha z X/L^(5/2).

This retains that q and its two chosen immediate factors are actual primes; it does not require their later histories to be independent. Each such q has c(q)(log q)^(-z)<<L^(1-z)/X. Consequently

    sum_{q in C_alpha intersect (X,2X]}
         c(q)(log q)^(-z) ||F_z^E(q)||
                                      << z L^(-3/2-z).

Sum over the ordinary numerical dyads, whose L's advance in constant increments. The resulting series is uniformly summable for z>0, and the finite initial range contributes O(z), so

    sum_{q in C_alpha} c(q)(log q)^(-z) ||F_z^E(q)|| = O(z).
                                                                 (10)

By (3), replace rho_z^R in (8)'s C_alpha part by z W_z^R. The l1 difference is O(z^2), and the continuation bound ||F_z^E(q)||<=z makes its contribution O(z^3). The remaining main is bounded by z times (10), namely O(z^2), proving (9).

In fact the exact positive second-order coefficient exists in l1:

    J_C(z)/z^2 -> sum_{q in C_alpha} c(q) F_1^E(q).         (11)

For each fixed q in C_alpha the genuine stopping time is positive and z^-1 F_z^E(q) tends to F_1^E(q). The dyad upper used for (10), divided by z, is summable uniformly over z<=1/2, and so allows the finite-q pointwise limit to be passed through the full positive harmonic sum in l1; one may first truncate the dyads, take the finite limit, and then remove the uniformly summable tail. The factor (log q)^(-z) tends to one for each q. The O(z^3) replacement error above is o(z^2). The right-hand coefficient is strictly positive as well as finite: for instance q=37 has D(q)=35=5*7, satisfies the fixed alpha condition, and its true one-step terminal probability is one, with those known endpoints. Thus the suppression is genuinely quadratic, not merely a bound on a possibly vanishing continuation. This known example and coefficient are unrelated to new terminal supply.

Thus the genuine continuation pressure receives only a second-order-in-z amount from **all** actual balanced composite relaxed entrances, even though their relaxed stopping pressure could be bounded below by an order-one positive constant. In particular under finite actual E the external Chen lower (2) makes this separation explicit: almost all of the positive relaxed boundary would be at C_alpha, and that part has vanishingly small genuine continuation at the same fugacity. The true boundary is not rescued by this source. More generally (8),(9) are exact same-population transfer statements without any assumption on the cardinality of E; the part of the relaxed pressure on actual E already measures the true endpoints and cannot serve as independent new-supply input.

The proof distinguishes three statements: the verified external positive Chen lower for the union R; the genuine original-process pressure comparison at fixed z followed by the small-z asymptotics; and the quantitative suppression of the composite-only relaxed continuation. It does not infer a true-twin lower from an almost-prime lower or declare a relaxed stopping label a true pair. No Collatz convergence or twin-prime infinitude is proved.
