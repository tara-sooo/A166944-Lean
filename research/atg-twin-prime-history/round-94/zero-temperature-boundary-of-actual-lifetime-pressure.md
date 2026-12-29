# R94: the zero-fugacity boundary of the actual lifetime pressure

The positive lifetime-pressure theorem of R91 does not by itself identify its behavior as the real fugacity z decreases to zero. R93's sharp fixed-clock end-collar estimates now permit a real **uniform small-z** analysis. The boundary is an Abel average of the actual terminal harmonic mass, with a relative error O(z), even as a measure on the full genuine terminal pair set. This is an identification of the remaining boundary, not a proof of an independent positive terminal supply.

External and earlier inputs: the variable-marker off-end comparison of R91 (external Hughes Theorems 12,36 and Lemma 14, not locally Lean rebuilt), the exact fully actual finite-clock estimates/end-collar proof of R93, and ordinary BV/PNT/upper sieve as in those papers. We retain the actual log-share process on primes >3, genuine terminal set E, and actual terminal pair set C of R93. All measures below are on C, with l1 norm, and all fugacities in this paper are real and nonnegative. We do not take a formal analytic continuation in complex z.

## 1. Boundary theorem

For 0<z<1 let the R91 positive finite measure be

    rho_z = lim_{v->infty} v^(1-z) M_z(v),
    F_z(q) = E_q[z^tau delta_C_hit],
    M_z(v) = E_{q uniform actual primes (exp v,2 exp v]} F_z(q),

where tau is the actual first terminal time. As in R93 write t's exact valuation coefficient as

    c(t)=t log t/(t-1)^2.

Define the genuine terminal Abel measure at z by

    W_z = sum_{t in E} c(t) (log t)^(-z) delta_pair(t).       (1)

It has finite mass for each z>0 by the usual true-twin upper, because the cumulative measure

    S(H)=sum_{t in E, loglog t<=H} c(t) delta_pair(t)
    has ||S(H)|| << 1+H.

Indeed ||W_z||<<1/z for 0<z<=1/2. It is bounded below by a fixed positive constant on this interval using one fixed existing pair, for instance (5,7). We prove uniformly as z decreases to zero:

    ||rho_z/z - W_z|| << z ||W_z||,
    equivalently ||rho_z - z W_z|| << z^2 ||W_z|| = O(z).   (2)

This is a relative total-variation comparison, not just scalar log-pressure. The pair labels are exactly the same on both sides. The limiting normalization in rho_z still takes v->infty at each fixed z; estimates below control the subsequent z->0 limit. No assertion at actual tau=0 or commutation of these two limits is presumed.

## 2. Uniform small-fugacity one-step estimate

Write F_j(q) for the R93 exact-time measures and F_0 the immediate terminal pair measure. Then

    F_z(q)=sum_{j>=0} z^j F_j(q),   ||F_z(q)||<=1,
    F_z(p)-F_0(p) = z 1_{p nonterminal} P F_z(p).

This last identity treats terminals exactly, because a terminal is stopped at time zero. In particular the high-root transition a=1 is omitted in the true nonterminal sum. In the model the full a=1 sector of the end collar is separately upper bounded, not asserted to agree with such a subtraction.

Put

    C_z(v)=sum_{5<=q<=exp v} c(q) F_z(q),
    m_z(v)=||M_z(v)||,   H=log v.

All measures here are positive. We prove the following vector estimate uniformly for 0<z<=1/2, for all v above a fixed threshold:

    M_z(v)-M_0(v) = z C_z(v)/v + E_z(v),
    ||E_z(v)|| << z H^-A sup_{dv<=u<=v} m_z(u)
              + z H^C/v^2 + z^(J+1) H^D/v
              + O( ||M_z(v)-M_0(v)|| / v ).                (3)

Here choose a fixed A>2, fix all the R91 parameters including its cutoff exponent D0 for this accuracy and sufficiently strong absolute log accuracy, take a fixed budget exponent D>=D0+1, and then choose an integer J>D+2. The fixed exponent C can depend on J and these parameters, but not on z or v. Fixed d>0 is as in R91, with the harmless smaller endpoint margin adopted there. By increasing the fixed starting threshold we can use H>=1.

To justify (3), first work in the log-weighted actual prime normalization, as in R93 (4). The genuine nonterminal recurrence is exactly the positive sum of child weights times z. For an arbitrary complex bounded pair test, the absolute envelope of F_z is its positive genuine pair mass, so the exact low powers of R93 section 2 apply uniformly to F_z before multiplication by z. This gives c(q)/v for low q, with arbitrary fixed absolute log precision, including both signs and all literal multiplicities (the high-power integer tail is power-small). The off-end high-label R91 relative difference is H^-A times the sup of the actual m_z on its specified logheight range, with arbitrary fixed additional log accuracy. All high c(q) versus log q/q differences are power-small. The genuine nonterminal restriction causes no off-end loss: all a=1 rows lie in the end collar, so they were not transferred there.

For the remaining end collar decompose the **actual** measure pointwise into its finite initial clock part and its remaining positive measure:

    F_z(q) = sum_{j=0}^{J-1} z^j F_j(q) + G_{J,z}(q),
    ||G_{J,z}(q)||<=z^J.

For every j<J the genuine nonterminal end and the separate full Cramer end have weight O(H^{C_j}/v^2) by R93 section 3, including the j=0 terminal-partner sieve and the actual literal-path proof for j>=1. The harmonic main omitted from the end has the same bound, using R93's dyadic bounds at fixed j. Sum the finite list using z<=1/2; all these end costs are O(H^C/v^2). The remaining G_{J,z} is bounded by z^J times the ordinary R91 unweighted end upper O(H^D/v). The same unweighted model upper holds by a fixed two-root sieve on q and its candidate parent (or with a harmless extra fixed H power from Lambda_w bounded trivially). The cutoff remains H^D0; the fixed budget exponent D>=D0+1 covers that loss. All are chosen before J. The omitted harmonic range apart from its weight z^J also has size O(H^D/v). After multiplication by z, this is the third term of (3). This argument uses only true fixed-clock estimates, not their extension to growing j, because J is fixed even as z->0.

For clarity, the logarithmic normalization in the first part is not replaced with a bare O(1/v) cost. If X=exp v, the log-weighted genuine recurrence measure equals

    (1/X) sum_{p~X} log p (log D(p)/v)
                               [F_z(p)-F_0(p)].

This is exact at every p (both sides vanish at terminals). The factor log p (log D(p)/v) is v(1+O(1/v)), and the count of actual prime roots is X/v*(1+O(1/v)), uniformly for large v. Its difference from the ordinary root mean M_z-M_0 hence has norm O(||M_z-M_0||/v), because the measure being normalized is positive for the real z under consideration. Signed pair tests use that same envelope. This proves (3).

## 3. Removing the local sup without a prior uniform pressure bound

The R91 pressure asymptotic is at each fixed real z, not initially uniform near zero. We need a separate uniform envelope. Write c_z(v)=||C_z(v)|| and ell_z(v)=||M_z(v)-M_0(v)||. The positive true-twin upper gives m_0(v)<<1/v. For sufficiently large fixed v the last term of (3) can be absorbed into the left positive bound for ell_z. In particular, for a fixed constant C_0 and large v,

    m_z(v) <= C_0[ (1+c_z(v)+z^(J+1) H^D)/v
                         + H^-A sup_{dv<=u<=v}m_z(u)].

We absorbed z<=1 and the term H^C/v^2 in the bounded base after fixing the threshold. Both c_z(v) and H^D are increasing, and c_z(v) is nonnegative. Put

    R_z(v) = v m_z(v)/(1+c_z(v)+z^(J+1) H^D).

For dv<=u<=v, the numerator comparison has factor v/u<=1/d and the denominator is increasing. Thus

    R_z(v) <= C_0 + (C_0/d)H^-A sup_{dv<=u<=v}R_z(u).

For v above another fixed threshold the last coefficient is at most 1/2. The initial range is bounded uniformly in z because m_z<=1 and the denominator is at least one. Taking the supremum on [fixed threshold,V] along with that fixed base proves

    m_z(v) << (1+c_z(v)+z^(J+1)H^D)/v.                    (4)

All constants are independent of 0<z<=1/2. In particular we did not assume the desired small-z behavior or uniform nonvanishing of R91's pressure.

For v large c_z(v) is bounded below by a fixed positive known terminal contribution, which absorbs the 1 in (4). Substitution of (4) in the relative term of (3) gives z H^-A c_z(v)/v plus a term bounded by z^(J+1)H^D/v. More explicitly the latter comes with an extra factor z H^-A, no larger than one. Before the normalization correction, positivity gives

    ell_z(v) << z (c_z(v)+z^J H^D)/v

after enlarging the fixed thresholds and constants, since z H^C/v^2 and the base term are dominated. The last term of (3) is now O(z c_z(v)/v^2 + z^(J+1)H^D/v^2), absorbed into the preceding relative and additive terms. We have thus proved the precise form

    M_z(v)-M_0(v) = z C_z(v)/v
             + O_l1( z H^-A c_z(v)/v
                        + z H^C/v^2 + z^(J+1)H^D/v ).     (5)

This estimate keeps the actual terminal-root source M_0 instead of bounding it by an absolute error. Its only end-collar term of order 1/v carries the high power z^(J+1); this is the gain from the fixed-clock analysis.

## 4. An actual smoothed cumulative measure and its differential equation

It is convenient now to keep the exact c(q) weights (not just log q/q). Define

    U_z(v) = sum_{5<=q<=exp v} c(q) F_z(q)(1-q exp(-v)),
    A_z(v) = exp(-v) sum_{5<=q<=exp v} c(q) q F_z(q).

Both are positive pair measures; C_z=U_z+A_z exactly. The factor on each new prime entering U_z is zero, so U_z is locally absolutely continuous with

    U'_z(v)=A_z(v)  almost everywhere.                     (6)

This is an exact identity with exponential weight q exp(-v), not a derivative of a dyadic count or a formal replacement of c(q) by log q/q. For v sufficiently large ||U_z(v)|| has a fixed positive lower bound from an existing pair (independent of z), and ||A_z(v)||<<1 follows from c(q)q=O(log q) and elementary PNT upper. Hence c_z(v)<<||U_z(v)|| uniformly there.

We pass from (5) to A_z-A_0 by geometric dyads, preserving the required uniform error. Here are the details to avoid a bare O(z/v) error from this step. First c(q)q-log q=O(log q/q). At every nonterminal ||F_z(q)-F_0(q)||<=z, and this difference is zero at terminals. Consequently replacing c(q)q by log q in A_z-A_0 costs O(z exp(-v)*(1+v)), negligible. Now split q<=exp v into dyads with base logheight u=v-k log2, k=1,2,... . Those below exp(v/2) contribute O(z exp(-v/2)), by the ordinary log-prime sum up to that point. In each remaining dyad the log-weighted sum of F_z-F_0, multiplied by exp(-v), equals

    2^-k [M_z(u)-M_0(u)]
       + O_l1( 2^-k ell_z(u)/u ).

This follows from prime count and log weight on the actual dyad; the weights vary by relative O(1/u). The coefficients have total sum one before omission of the negligible lower dyads.

We also need to replace C_z(u)/u by C_z(v)/v in the main in (5). For v/2<=u<=v the positive increment C_z(v)-C_z(u), by actual numerical dyad partition and the uniform envelope (4), satisfies

    ||C_z(v)-C_z(u)||
         << (v-u+1) (c_z(v)+z^(J+1)H^D)/v.

Indeed c(q) times the real prime count in each such dyad is bounded by a constant times its mean m_z, and c_z is increasing. Thus

    || C_z(u)/u-C_z(v)/v ||
         << (v-u+1) (c_z(v)+z^(J+1)H^D)/v^2.

This is the needed finer estimate, rather than bounding the logheight increment by O(v-u+1) independent of the actual mean. Since sum k 2^-k converges, after multiplication by z its error is absorbed by z H^-A c_z(v)/v and z^(J+1) H^D/v. The same bounds absorb the log-weight normalization errors using the positive bound for ell_z in section 3. The local errors in (5) sum geometrically, with u>=v/2. We obtain

    A_z(v)-A_0(v) = z C_z(v)/v
          + O_l1(z H^-A c_z(v)/v
                    + z H^C/v^2 + z^(J+1) H^D/v).        (7)

By the true-twin dyadic upper, ||A_0(v)||<<1/v (geometric sum of the actual immediate-terminal means). Then (7) also gives

    ||A_z(v)|| << (1+c_z(v)+z^(J+1)H^D)/v.

Consequently replacing C_z by U_z in the main of (7) costs at most O(z(c_z(v)+1+z^(J+1)H^D)/v^2), which is again absorbed. In the relative term use c_z<<||U_z|| as above. Combining this with (6) gives the vector differential equation

    U'_z(v) = A_0(v) + z U_z(v)/v
       + O_l1(z H^-A ||U_z(v)||/v
                      + z H^C/v^2 + z^(J+1) H^D/v).      (8)

Crucially the forcing A_0 is exact and nonnegative, expressed wholly in the actual genuine terminal primes. It was subtracted during the smoothing of the nonterminal part; no signed model estimate for a=1 was needed.

## 5. Uniform integration and the actual terminal Abel source

Fix the common starting v0 sufficiently large for all preceding estimates, independent of z. Set Y_z(v)=v^-z U_z(v). From (8),

    Y'_z(v) = v^-z A_0(v) + E_z^*(v),
    ||E_z^*(v)|| <= C z/(v H^A) ||Y_z(v)||
                      + C z H^C/v^(2+z)
                      + C z^(J+1) H^D/v^(1+z).            (9)

The integrals on [v0,infty) of the relative coefficient and the two additive terms are respectively

    O(z),  O(z),  O(z^(J-D)) = O(z).

The last equality uses H=log v, so that the integral of H^D v^(-1-z) is bounded by Gamma(D+1)/z^(D+1); we fixed J>D+2 after choosing D. The large fixed C arising in the finite-clock sieve is harmless in the second term because it integrates against v^-2. This is why only the small fugacity of the *unresolved* end tail must be made large-power.

The source itself is a finite measure integral for every z>0. We claim

    || v0^-z U_0(v0) +
          integral_{v0}^infty v^-z A_0(v)dv - W_z ||
                                                    = O(z).       (10)

For each terminal t>exp v0 the exact integral contribution is

    c(t) delta_pair(t) * t integral_{log t}^infty e^-v v^-z dv
      = c(t) delta_pair(t) * (log t)^(-z) [1+O(z/log t)].

The error follows by substituting v=log t+s with s>=0, and bounding |(1+s/log t)^(-z)-1|<=z s/log t. The sum over t of c(t)/log t is finite by the genuine twin upper (equivalently c(t)/log t comparable to 1/t, whose sum over true endpoints converges by the same upper). For the finitely many terminals with t<=exp v0 the initial U_0(v0) contribution and source tail together have total c(t) at z=0; comparison to c(t)(log t)^(-z) has O(z) error uniformly on this finite list, using the exponential decay in the integral. This proves (10) in l1. Also U_z(v0)-U_0(v0)=O_l1(z) on the fixed finite root set, because F_z-F_0 is bounded by z there.

Apply positive Gronwall to (9) in total mass, using that the initial mass and total forcing source are O(||W_z||+1). With the relative integrated coefficient O(z) and additive integral O(z) we get

    sup_{v>=v0} ||Y_z(v)|| << ||W_z||,

uniformly for 0<z<=1/2 (the positive seed absorbs the 1). Now (9) is absolutely integrable in norm to infinity, so Y_z has a finite l1 limit. Its difference from the initial value plus the exact source integral has norm O(z||W_z||+z). By (10) and the initial O(z) difference,

    || lim_{v->infty} Y_z(v)-W_z || << z||W_z||.

Finally at each fixed z>0, (5) identifies the actual R91 limit as

    rho_z = z lim_{v->infty} v^-z U_z(v).

Indeed m_0(v)<<1/v contributes zero after scaling by v^(1-z), the differences C_z-U_z=A_z are bounded, the relative H^-A term tends to zero using the just-proved bound on Y_z, and all polynomial-H additive terms times v^-z vanish at fixed z. The same comparison is in l1. This proves (2).

## 6. Consequences and the remaining genuinely positive input

First, if the weighted true terminal mass c_E=sum_{t in E}c(t) is finite, including a finite actual palette, then dominated convergence gives

    rho_z/z -> sum_{t in E}c(t) delta_pair(t)  in l1,

as z->0+. In particular the scalar pressure has zero limit with the stated positive slope. This is also the componentwise slope for every fixed finite known palette even if E is infinite: the projected error in (2) alone would only be O(z||W_z||), possibly O(1) if the full mass diverges, but all of sections 2--5 apply directly to that projected nonnegative measure. Its initial known positive seed and own terminal source replace W_z in the same Gronwall argument. Thus no false inference of a per-palette relative bound from an unprojected total norm is necessary. Infinite terminal sets with summable weighted mass have the same form of boundary, and are not ruled out.

Second, the scalar pressure limit is precisely the Abel mean of the true cumulative harmonic terminal mass. For a>=0,

    lim_{z->0+} rho_z(all)=a
       if and only if
    lim_{H->infty} ||S(H)||/H=a.                           (11)

Indeed (2) gives rho_z(all)=z W_z(all)+O(z), where W_z(all)=integral e^-zh d||S(h)||. If ||S(H)||/H tends to a, integration by parts and the elementary uniform bound ||S(H)||=O(1+H) give z W_z(all)->a by dominated convergence in the rescaled h variable. Conversely suppose z W_z(all)->a. For T->infty define the positive rescaled cumulative measure nu_T([0,x])=||S(Tx)||/T. Its local masses are bounded by C(x+1/T); all original terminal heights are positive. For every fixed s>0, its Laplace transform is

    integral e^-sx dnu_T(x) = W_(s/T)(all)/T -> a/s.

The uniform linear cumulative bound controls the exponential tails. Every sequence has a vaguely convergent subsequence on compact sets by monotonicity and the bound, and all subsequential limits have these same Laplace transforms. Uniqueness follows, for example, by using the finite measures weighted by e^-x and the dense polynomial algebra in e^-x on the compactified interval; the transforms at positive integers determine that weighted measure. The unique limit is a dx, including the zero measure when a=0. This Lebesgue measure has no boundary atom at x=1; therefore nu_T([0,1])->a, proving the converse. This is a scalar density of the weighted harmonic mass in loglog height, not an asymptotic count in each natural prime dyad.

As a further localization statement if a>0 in (11), the limiting genuine terminal law rho_z/rho_z(all) has

    z loglog t  ==>  Exp(1)    as z->0+                     (12)

on choosing either endpoint t of the attained actual pair (e.g. its lower prime). By (2) it is within O(z) in TV of W_z/W_z(all). On the latter endpoint-weighted measure, the Laplace transform of this rescaled height at argument s>=0 is W_((1+s)z)(all)/W_z(all), tending to 1/(1+s). The two endpoint heights in a pair differ by a uniformly bounded amount tending to zero for large endpoints; replacing the weighted endpoint with the lower representative therefore changes the rescaled height by O(z). Standard uniqueness of Laplace transforms for nonnegative probability measures gives (12) (tightness also follows from the exponential reweighting and the linear bound on S). Every fixed terminal palette then has limiting mass zero. A nonzero scalar boundary in (11) thus has mass escaping to higher genuine terminal labels, not a nonzero l1 limit measure on a finite palette.

The conditional natural harmonic density in (11) would imply infinitely many genuine terminal pairs, but it is stronger than their bare infinitude. No estimate in this proof forces a>0, or forces divergence of c_E. In particular the exact first-clock supply and full positive-tilt/early-time laws established earlier are compatible with a finite actual terminal palette, for which (2) now explains their missing zero-fugacity atom quantitatively. The remaining mathematical input is genuinely an independent positive boundary/terminal supply, not an uncontrolled extrapolation of fixed positive z. There is no assertion about the ordinary integer Collatz conjecture in this argument.
