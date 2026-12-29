# R93: the full actual terminal harmonic intensity and fixed-clock expansion

R92 established the leading natural-scale law for every fixed positive clock to a finite fixed actual terminal palette. We now retain **all** actual terminal pairs without assuming their finiteness, and retain the exact low-prime valuation contribution rather than discard it into O(1/log X). The result is an arbitrarily accurate inverse-loglog transfer for each separately fixed positive clock, as an actual terminal-pair measure. Its first coefficient reads out the cumulative true terminal harmonic mass. If the palette is finite (or has sufficiently rapidly summable harmonic tail), the resulting fixed-clock asymptotics are complete polynomials in loglog X, not only their leading terms.

Analytic inputs are the R91 variable-prefix relative transfer, including its separate off-end estimates, and R92's actual first-polynomial-cofactor upper, with classical BV, BT, and elementary fixed-dimensional upper bounds. The R91 use of external Hughes Thm12/36 and Lemma14 is unchanged (not a local Lean replay). All roots, children and terminal partners here are genuine primes except where the explicitly identified Cramer weight is inserted in the transfer. We do not assume any new positive terminal supply.

## 1. Statements and notation

Write P for the actual prime log-share kernel from R92, on primes>3, with D(p)=p-2e(p), e(p)=±1 the residue sign mod6. A genuine terminal is a prime t with D(t) prime. Let E be their full endpoint set, and let C be the countable set of actual terminal pairs. The history stops at its first terminal, with hitting time tau and pair C_hit; for the recurrence on an already terminal root use the same pair-preserving swap convention as R91. For every integer j>=0 define the positive finite measure on C

    F_j(q)(A) = Pr_q(tau=j, C_hit in A),
    M_j(v) = E_{q uniform actual primes (exp v,2 exp v]} F_j(q),

and write ||.|| for l1 of measures on C. Thus F_0(q)=1_E(q) delta_{pair(q)}, zero for nonterminals, and ||F_j(q)||<=1 for every q. Put

    c(q)=q log q/(q-1)^2,
    C_j(v)=sum_{5<=q<=exp v} c(q) F_j(q),
    H=log v.

All these sums at finite v are finite supported. We prove, for every separately fixed integer j>=0 and every fixed K>0,

    || v M_(j+1)(v)-C_j(v) || <<_{j,K} (1+H)^(-K),          (1)
    ||M_j(v)|| <<_j (1+H)^j/v,
    ||C_j(v)|| <<_j (1+H)^(j+1).                             (2)

The constants do not depend on which terminal subset is observed: (1) is a TV comparison on the whole actual pair set. In particular the first-clock law is

    || (log X) M_1(log X) -
        sum_{t in E,t<=X} [t log t/(t-1)^2] delta_pair(t) ||
                   <<_K (loglog X)^(-K).                    (3)

This holds with no hypothesis on the size of E. The two endpoints in a genuine pair each contribute once through their own actual prime weights. The terminal-root time zero is not included in (3).

## 2. Exact low powers and logarithmic normalization

As before v=L=log X, H=log L, choose fixed 0<2d<1/2. For any bounded complex test |phi|<=1 on C, put f_j(q)=<phi,F_j(q)>. We prove scalar estimates uniformly in phi; the absolute upper envelope is ||F_j(q)||.

On a nonterminal p the exact recurrence for the first edge is F_(j+1)(p)=P F_j(p). At a terminal, F_(j+1)(p)=0. For j>=1, PF_j(p)=0 also on every terminal. For j=0 one has instead

    F_1(p)=P F_0(p)-F_0(p).

It is essential to implement this subtraction on the actual root: the a=1 case D(p)=q prime is exactly the terminal root, not a genuine first edge. All off-end high labels have a=D(p)/q>1, and a=1 is impossible at low labels on a high root dyad. In the end-collar actual upper below we exclude a=1, but the corresponding Cramer model is bounded separately **without** deleting its a=1 sector. This avoids any assertion of a signed cancellation between true and modeled terminal roots.

In log-weighted normalization the actual nonterminal first-edge sum for a bounded test is

    (1/X) sum_{p~X, p actual nonterminal}
             log p sum_{q^h | D(p), h>=1}
                         (log q/L) f_j(q).                 (4)

Here each h corresponds to one literal copy. This expression is the scalar pairing of an actual nonnegative pair measure if phi=1; its general absolute envelope is that same positive measure. Its exact weight on the recurrence is log p * log D(p)/L. By PNT both the dyad root count and these per-root weights differ from their main scales by relative O(1/L). Thus converting (4) to M_(j+1)(L), once its positive mean is bounded by O(H^(j+1)/L), costs O(H^(j+1)/L^2), not merely O(1/L). The positive bound will follow from the comparison itself before this conversion, so that this use is not circular.

For q^h<=X^(2d), all actual roots counted by q^h|D(p) satisfy precisely the two reduced classes modulo 6q^h, one for each sign. They are nonterminal when the selected q is low. The BV main for the normalized log-prime count is 1/phi(q^h) (two classes, phi(6q^h)=2phi(q^h)). The coefficients log q f_j(q)/L have norm <=1; the moduli 6q^h are distinct across prime powers. Therefore classical BV at sufficiently large fixed accuracy, also removing prime powers in the root prime weight if needed, gives the low-power part of (4) exactly as

    (1/L) sum_{q^h<=X^(2d)}
                    (log q / phi(q^h)) f_j(q)
                            + O(L^-B)

for any fixed B. Complete the sum over h for each q<=X^(2d): the tail h>=2, q^h>X^(2d), is power-small after normalization by L. Precisely,

    sum_{h>=1} 1/phi(q^h)=q/(q-1)^2,
    sum_{q^h>Y,h>=2} log q/q^h << Y^-1/4.

The latter is the convergent-series bound used in R92. All the actual omitted high powers, including high repeated labels, are also power-small: by the integer bound X/q^h+1 and root log weight <=O(L), their contribution to (4) is

    O(sum_{h>=2,q^h>X^(2d),q^h<=3X} log q (1/q^h+1/X))
                           = X^-c_d L^O(1),

using O(sqrt X log X) perfect-power candidates. Consequently the low-label main, with exact valuation rather than distinct-label harmonic approximation, is

    (1/L) sum_{q<=X^(2d)} c(q) f_j(q) + O(L^-B).            (5)

All high labels can be treated as single copies to the same precision. For q>X^(2d), c(q)-log q/q=O(log q/q^2), whose tail sum is power-small. Thus the bare harmonic high-label main in R91 may also be written using c(q).

## 3. The weighted end collar with an unrestricted terminal set

We proceed inductively in j. Assume the dyadic and cumulative upper bounds (2) through index j. At j=0 these are the elementary true twin upper in every dyad and its sum over logheight:

    ||M_0(u)|| << 1/u,
    ||C_0(u)|| << 1+log u.

The second follows by summing the actual terminal weight c(q) over ordinary numerical dyads. It is an upper, not an assertion of its divergence.

Use the R91 off-end high-label comparison at chosen fixed large accuracy A0, with its cofactor prefix and end cutoff

    t=log(X/q0)<H^D,   a=D(p)/q0<=3 exp(H^D)

for the end collar. The R91 separate estimates in log-weighted normalization away from the end give error O(H^-A0 sup_{dL<=u<=L}||M_j(u)|| + L^-B) for arbitrary fixed B when the parameters are chosen accordingly. All marker-square errors there are arbitrary-log-small; exact low powers have already been handled separately in (5). The genuine high-label observable in the marked comparison is f_j, not a prime-independent or resampled terminal count. In particular the actual nonterminal restriction in (4) causes no off-end difference, since a=1 there is impossible.

We now bound both the remaining true end, excluding a=1, and the full Cramer end by

    O_{j,D}(H^C/L^2).                                      (6)

For j>=1 expand the chosen F_j(q0) into its actual stopped path of exactly j genuine edges, summing path multiplicities in its log-share probabilities. Use kappa=1/(3j) and split according to whether some cofactor b_i>=X^kappa in the identities q_(i-1)=b_i q_i±2, b_i>=5.

If there is such a long cofactor, retain its first index k. The entire R92 section 3 proof applies unchanged: all previous labels are polynomial high, the product of earlier log shares and the first long jump telescopes to O_j(log r/L)*v_r(b_k r) with r=q_k actual prime; the remaining exact continuation is F_(j-k)(r). Fix a, b_1,...,b_(k-1), their signs and r, and sieve the long multiplier using k+1 actual nonproportional prime forms in the true case and k actual ancestor forms times Lambda_w(p)<<H in the model. The actual case a>=5 is nondegenerate (a=1 was excluded); the model a=1 causes no problem because p itself is not tested for primality. The multiplicity v_r(b_k r) is handled by the same prime-power pins with polynomial free interval length as in R92, including the tail beyond the first power threshold. No step in that argument requires the final terminal to be small once the long cofactor has occurred. The harmonic sums are

    sum_a 1/a << 1+H^D,
    sum_{b<X^kappa} 1/b << L,
    sum_{r<=3X} log r/r ||F_(j-k)(r)||
                                         <= C_(j-k)(L+log3)(all)
                                         << (1+H)^(j-k+1).

The resulting normalized bound at this k in either population is H^C L^(-k-1) times these harmonic factors, namely O(H^C'/L^2), exactly as R92. The one additional power of H relative to the finite-palette inductive bound is harmless.

There is now a genuinely new case: none of the j cofactors is polynomial long. It is possible because the last terminal may itself be high. Fix the whole tuple of cofactors b_1,...,b_j<X^kappa, their signs, and a. Its product P is at most X^(1/3), so when the terminal r=q_j is the free variable its interval is at scale

    R = X/(a P) >= X^(2/3-o(1)).

All the actual q0,...,q_j=r are polynomial high. The stopped event requires both r and its genuine terminal partner r+/-2 to be prime. In the true count also retain the original actual p=a q0±2, with a>=5. We have j+3 positive affine prime forms in r, all nonproportional: among the ancestors and r the same signed composition dominance as R92 proves distinct normalized intercepts; their absolute intercepts are at most

    2/5 + 2/5^2 + ... = 1/2

after factoring their slope in r. The extra partner intercept +2 or -2 is distinct from every one. The actual parent has a>=5 and extends this same growth and dominance. In the model, allow a=1 and use only the j+2 genuine forms (the r partner and its actual ancestors), together with Lambda_w(p)<<H. Thus the elementary fixed-dimensional upper sieve in the polynomial R interval gives true count << R H^C/L^(j+3), or model weighted count << R H^C/L^(j+2), for each fixed tuple and signs. Uniform exceptional-prime inflation is H^C by the same polynomial-height determinant argument as R92. All log-share path factors are <=1; in fact the multiplicities here are one since the labels are polynomial above sqrt(3X). Keeping the entire tuple and counting its path contributions therefore upper bounds the actual stopped probability, whether or not different paths later have common vertices.

Sum the a harmonic cost O(1+H^D), the j cofactors' harmonic cost O(L^j), and the fixed sign choices. Since R=X/(aP), normalization by X/L in the true count (or by X for its log-weighted version) and by X in the weighted model gives

    O(H^C (1+H^D) L^j L^(-j-2)) = O(H^C'/L^2).

This is the required estimate for the new case with no long cofactor. It also covers j=0 verbatim: there is no descendant tuple, r=q0 is itself a genuine high terminal, P=1; the true forms are p, r, r+/-2, and the model tests just r and its partner, multiplying by Lambda_w(p)<<H. In the actual first-clock event a=1 is precisely the time-zero root and is excluded, whereas the modeled a=1 rows stay in the separately paid model upper. Thus their weights are not equated. This proves (6) for every fixed j>=0.

The omitted harmonic main in the same collar is also O(H^C/L^2) after multiplying by 1/L: use at most O(1+H^D) ordinary numerical dyads of q0, the inductive actual mean O(H^j/L), and prime count upper. The same bound covers q0 slightly above X, regardless of whether any such label is a terminal. No endpoint interval or sign has been silently replaced by an independent model.

## 4. Induction and the TV transfer

Combining sections 2 and 3 with the off-end R91 comparison gives, still in log-weighted normalization, the C_j(L)/L main and error

    O(H^(j-A0)/L + L^-B + H^C/L^2).

Choose A0 as large as required compared to j,K. The positive main is O(H^(j+1)/L) under (2). Therefore the nonnegative log-weighted actual mean is bounded at that scale and its true unweighted mean bound follows by the comparability of their exact root weights in section 2. This proves the first part of (2) at j+1. For arbitrary bounded complex phi, its absolute normalization error is now O(H^(j+1)/L^2) by the same positive envelope; it no longer incurs a bare O(1/L) error. The preceding errors, multiplied by L, are O(H^-K) for every prescribed fixed K (all C and D fixed before X). Taking the sup over |phi|<=1 proves the l1 statement (1). Summing the just-proved mean estimate over numerical dyads with weights c(q) proves the cumulative bound for C_(j+1). More explicitly the weighted contribution of each dyad of logheight u is O((1+log u)^(j+1)/u); its sum up to L is O((1+H)^(j+2)). This completes induction.

In particular for j=0 one has exactly C_0(L)=sum_{t in E,t<=X} c(t) delta_pair(t), proving (3). The same estimate for a fixed subset of C or for the difference of two subsets follows by projection or testing the measure, with no dependence on how many genuine terminal pairs are selected. This includes a finite fixed palette A as a special case.

## 5. Cumulative measure integration and all fixed-clock coefficients

We can give complete fixed-clock expansions in terms of the **same** actual cumulative terminal intensity. Let v0 be a sufficiently large fixed constant, H0=log v0, and use vector integration on l1(C). For each fixed j>=0, (2) and the exact numerical-dyad integration imply the existence of a constant finite signed measure d_j such that

    C_j(v) = d_j + integral_{v0}^v M_j(u) du
                         + O_l1((1+log v)^j/v).           (7)

To verify the constant and its tail, each sufficiently large q has full inclusion interval u in [log q-log2,log q], and the integral of the reciprocal prime dyad count is log q/q+O(1/q), as in R92. The difference from its weight c(q) is O(1/q). The sum of this difference times ||F_j(q)|| is absolutely convergent by (2) and numerical dyad partition, with tail up to v of order

    sum_{q>exp v} ||F_j(q)||/q
                << integral_{v-O(1)}^infty (1+log u)^j/u^2 du
                << (1+log v)^j/v.

The partial inclusion at the final dyads has measure norm O(sup_{v-log2<=u<=v}||M_j(u)||), the same bound. The fixed initial boundary contributes only the measure constant. This proves (7), including convergence in l1 rather than only coordinatewise. All finite-interval vector sums and integrals are legitimate: the originating primes then lie in a bounded interval and have finite actual histories.

Put

    Q_j(H)=exp(H) M_j(exp(H)),
    S(H)=C_0(exp(H))
         = sum_{t in E, loglog t<=H} c(t) delta_pair(t).

Thus Q_j is the true clock measure normalized by log X, not by the double logarithm. Let I be the ordinary Volterra integration operator (I U)(H)=integral_{H0}^H U(h)dh. By (1) and (7) one has

    Q_1(H)=S(H)+O_l1,K(H^-K),
    Q_(j+1)(H)=d_j +(I Q_j)(H)+O_l1,j,K(H^-K)              (8)

for every fixed j>=1 and every fixed K>0. The change of variable u=exp h gives exactly the integrand Q_j(h), with no unproved clock-scale passage.

Repeated integration of (8) gives constant finite signed measures a_2,a_3,... (each determined by this actual history), such that for every fixed j>=2

    Q_j(H) = (I^(j-1) S)(H)
             + sum_{m=2}^j a_m (H-H0)^(j-m)/(j-m)!
             + O_l1,j,K(H^-K),                             (9)

and for j=1 use Q_1=S+O_l1,K(H^-K). For completeness this is an ordinary induction on j: if the lower-order error at the previous stage is bounded by every fixed inverse power of H, its integral from H0 to infinity converges in l1, and the omitted tail is O(H^-K) by choosing the previous bound with exponent K+2. Add that limiting integral to d_j to define a_(j+1). Integrating each previous polynomial term produces exactly the displayed factorial with zero value at H0. Equivalently

    (I^(j-1) S)(H)
       = integral_{H0}^H (H-h)^(j-2)/(j-2)! * S(h) dh
                                                       (j>=2).

No analytic continuation in a moving z, or exchange of fixed j with j tending to infinity, is asserted. The vector coefficients are the same throughout (9), not chosen separately for each H.

Three cases clarify the result.

* For finite E, S is eventually a constant finite positive measure S_infty. Then the integral in (9), including its earlier finite lower history, is a polynomial in H of degree at most j-1 on sufficiently large H, with leading measure S_infty/(j-1)!. For each fixed j the complete polynomial expansion of Q_j has an O_l1(H^-K) remainder for every fixed K. Projection on any finite fixed collection of genuine pairs has this conclusion irrespective of whether the full set E is infinite. In particular its leading total coefficient is precisely R92's c_A/(j-1)!.
* Even if E is infinite but sum_{t in E} c(t)<infinity, the measure S converges in l1. The leading conclusion Q_j/H^(j-1) -> S_infty/(j-1)! still follows by bounded Cesaro integration (for j=1 directly). Mere convergence does not justify a complete polynomial with all-power accuracy, because the terminal harmonic tail might converge arbitrarily slowly. The complete polynomial conclusion does hold if additionally sum_E c(t)(loglog t)^m<infinity for every separately fixed m>0: then S-S_infty is O_l1(H^-K) for each K and the same limiting-integral induction proves it. Arbitrarily sparse infinite terminal sets are not excluded by such summability.
* If the actual weighted harmonic terminal sum diverges, then ||S(H)|| increases without bound (it is O(H) by the twin upper). Formula (9) gives the genuine cumulative integral leading term, with lower-order polynomial correction. In particular ||Q_j(H)||/H^(j-1) -> infinity for every fixed j>=1, by positivity of S and restricting the integral to h in [H/3,2H/3] for j>=2. This detects divergence of that specific weighted terminal harmonic sum, not merely infinitely many terminals; infinite terminal sets can in principle be much sparser.

These statements concern the exact same true root population and same actual terminal labels as the original lifetime law. In (3) a first-step test separates the known terminal harmonic contribution from unknown genuine contributions to arbitrary inverse-loglog accuracy. However its right side is already expressed in the true terminal set, so a positive excess beyond a finite known palette would need an independent estimate of the left side. The present derivation supplies no such excess. In particular time zero remains the true twin root density, not recoverable by replacing it with any of these positive fixed times. No new twin prime or Collatz convergence theorem is claimed.
