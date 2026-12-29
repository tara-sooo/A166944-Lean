# Round 91: a variable-marker relative transfer and actual lifetime pressure for EVERY positive tilt

R90 obtained the true lifetime generating function and local limit for real z>1/2 from the arbitrary bounded comparison with absolute error L^-c, c<1/2. We now exploit the **actual size** of a positive or signed high-child test in the first-mark omitted rows. The shorter available cofactor has its own marker-band prefix. This gives a relative error suitable for small lifetime weights, and extends the positive lifetime pressure, early-deviation exponent and local rare matching to every fixed real z in (0,1). The terminal-root atom z=0 is still outside the resulting nonvanishing argument.

External inputs: Hughes arXiv:2612.15815v1 Theorems 12 and 36 and exact Lemma 14 (unrefereed external paper, not locally Lean rebuilt); classical BV, BT and elementary upper-bound sieve. We checked the primary definitions of bands at the start of Section 2 and the uniform-start statement in Section 10. The saved R21 rare-tag transfer is used with a variable prefix and a weighted integrated defect, not its earlier fixed-alpha uniform worst cofactor error. All statements are on the true six-unit prime roots and their literal descendant rule.

## 1. An actual relative one-step estimate with a moving cofactor marker prefix

Let L=log X, H=log L, d>0 fixed sufficiently small, and let f be any real or complex function |f(q)|<=1 on actual primes q>3, allowed to depend on X. Define

    m_|f|(u) = E_{q uniform actual primes in (exp u,2 exp u]} |f(q)|,
    B_f(v)=sum_{5<=q<=exp v} f(q) log q/q.

For every fixed A>1 there is a fixed D>0 such that, for the literal log-share rule P,

    E_{p~X}(Pf)(p) = B_f(L)/L
      + O_A( H^-A sup_{dL<=u<=L} m_|f|(u) + H^D/L ).       (1)

The constants are uniform in f. Here and below multiplying fixed d by 1/2 to cover incomplete endpoint dyads is harmless; use that smaller d in (1). The estimate retains near-full tags of small mean without asking for a prime pair asymptotic on an individual tag.

First, the replacements of log D(p) by L and of uniform prime count by normalized log-weight in this expected bounded observable cost O(1/L). Low q<=X^(2d) are treated by the classical BV sum over q with two reduced sign classes p==±2 mod q, p==±1 mod6. The resulting main is B_f(2dL)/L, since replacing 1/(q−1) by 1/q costs O(1/L); the absolute error is arbitrarily-log-small. Repeating prime-power copies can be removed with O(L^-1+o(1)) error or simply O(H^C/L): for q^j<=X^d (j>=2) use BT in the reduced q^j class and sum log q/q^j; for larger powers use integer multiples X/q^j+1, whose weighted sum after normalization is power-small (the reciprocal tail of powers >=X^d and the O(sqrt X polylog X) total powers). This uses the actual primes, not a replacement squarefree model.

For high primes q>=X^(2d) group them according to t=log(X/q) in dyadic log-cofactor ranges T<=t<2T. For the end range t<H^D, including q slightly above X, a=D(p)/q<=3 exp(H^D). For each actual a, count q and a q+2e simultaneously prime by the two-form upper sieve; the singular factor is of the form J(2a) with bounded mean over the a harmonic sum (elementary divisor Euler expansion). Since all q in this range have log q comparable to L,

    (1/#prime roots) sum_{p with such q} sum_q log q/log D(p)
            << (1/L) sum_{a<=3exp(H^D)} J(2a)/a
            << H^D/L.

This includes a=1, the genuine twin terminal atom without assuming its count. The omitted model/harmonic tail B_f/L costs O(H^D/L) by Mertens. This is an absolute end error, not a relative estimate for terminal primes.

For the other ranges T>=H^D the fixed tag weight is g(q)=f(q)log q/L on this range (zero outside). Choose fixed Hughes parameters c_band>=2, vartheta<1/2, kappa in its permitted strict range, and accuracy A_0 sufficiently large compared to all desired outer powers. Let w=L^B be the theorem's cutoff. Theorem 36 permits a common low start w_1=C_flat H with C_flat chosen after B and A_0 and enlarged so that all marker primes exceed w. Bands have w_{i+1}=8 c_band w_i and each consists of actual primes exp(w_i)<ell<=exp(c_band w_i). Theorem 36 is uniform in every K0-subset of the full bands. For this particular T use just the initial prefix of bands with

    c_band w_i <= T^vartheta′,       0<vartheta′<vartheta fixed.

The prefix is within the original full list because T<=L. No theorem parameter depending on T is needed: Lemma 14 applied to the first K0 occupied bands **within this prefix** uses only subsets of that original list, and its exclusions before max T_subset are unchanged. Its number of bands is (vartheta′ log T-log H)/log(8 c_band)+O(1). For sufficiently large fixed D, T>=H^D, the total marker reciprocal mass is at least (Delta+epsilon)log T for a fixed Delta>0, uniformly in T, and the number of bands is O(log T); choose the constants in this order. Losing up to K0-1 occupied bands and summing their choices costs only (log T)^O(K0), absorbed in T^epsilon. The marker-BV/sieve constants are fixed, not a growing dimension.

For each q in the high tag range, q exceeds every marker prime. Thus the high tag on D(p) is unchanged on removing the chosen product of markers. The resulting test of the actual cofactor h, sum_{q|h}g(q), is bounded by a fixed constant (h has at most O_d(1) such high q), even for rare, signed or moving f. The first-mark weight is bounded by one. The reduced sign class mod6 is imposed by the character decomposition exactly as R21; its fixed Fourier coefficient sum is bounded. Therefore the absolute-cofactor L1 Theorem 36 supplies total prime-minus-model error O(X L^-A0) per first-K0 subset and per log-cofactor range, summed over at most O(H^{K0+1}) choices. Choosing A_0 first large enough gives any desired fixed inverse-logarithmic absolute error. In particular the absolute error is never divided by the size of a single tag. The von Mangoldt comparison is converted to true prime roots by removing proper prime-power roots at cost O(sqrt(X) L H^{K0+1}) in the unnormalized sum (the first-mark and high-tag factors are bounded, and there are at most O(H^{K0+1}) subsets/ranges). This is separate from repeated child powers and marker-square omissions and is negligible after division by X.

It remains to bound the real omitted rows. Fix q with log(X/q)=t in [T,2T], and let a=D(p)/q, an interval of length Y=X/q=exp(t) up to endpoint O(1) shifts. A depleted prefix except for K0-1 occupied bands forces a to avoid every prime of all other bands. The real primality of p=q a±2 imposes an additional, distinct nonzero root at those primes. The polynomial-size q itself is outside the variable small sieve range (and if a tiny exceptional root occurs at 2,3, the fixed sign class removes it). An elementary two-dimensional upper sieve in the a variable, at a sufficiently small fixed positive power of Y, therefore gives

    true omitted log-prime sum for fixed q
             << (X/q) (L/t) T^-Delta.                  (2)

Its marker upper cutoff exp(T^vartheta′) is much smaller than this a-sieve level. The usual prime form factor 1/log Y and the exp(-marker reciprocal mass) factor produce (2). For the Cramér model p-rough at w the identical joint upper sieve gives the factor 1/log w instead; its normalization cancels it, and the model omitted sum is <<(X/q)T^-Delta. All marker primes exceed w, so the two root lists are disjoint at model-only small primes. These are the first-mark omitted bounds of R21 with the variable prefix. The marker-square defect, also per fixed high q, is bounded by BT with modulus 6 q ell², since log(X/(6 q ell²))>=t/2 for every used marker. It replaces T^-Delta in (2) by O(L^-C_flat) after summing ell^-2. The same model bound follows by counting actual progressions with the normalized low sieve; even a crude log-power loss is absorbed by enlarging C_flat. Thus square rows do not use a false squarefree assumption.

The full bare Cramér main for q in this cofactor range can be computed before any tag: q>w is a unit at every model prime, so for p=q a±2 in the required sign class the omitted-root product exactly cancels the model normalization. The interval length Y>=exp(H^D). Consecutive Bonferroni degrees O(H²) over primes <=w involve total support level and absolute number of terms exp(O(H³)); the independent factorial gap is arbitrary-log-small and all CRT rounding is negligible relative to Y if D>4 is fixed sufficiently large. This proves the same uniform bare model main X/q (both signs together) used in R21, with arbitrary fixed log relative precision. There is no extra average over q to certify the primality of the free cofactor.

Finally, multiply (2) by |g(q)| and sum the actual q in this log-cofactor range. Its weighted total is

    sum_{q in range} |f(q)| log q/q
        << (T+1) sup_{dL<=u<=L} m_|f|(u),

by partition into O(T+1) ordinary numerical prime dyads, and the prime count upper in each. The q range is bounded by X exp(-H^D), so all these dyads can be chosen with base log u<=L; its lower bound can be taken dL by the earlier 2d cutoff. Dividing (2) by X, including the factor log q/L in g, gives error at most C T^-Delta sup m_|f| for this range. The model omitted error is no larger. Sum over the geometrically spaced T>=H^D. Taking D so large that D Delta>A yields O(H^-A sup m_|f|). Enlarge D also for the chosen low-model CRT loss, and absorb all arbitrary-log absolute errors into H^D/L. This establishes (1). In contrast with a direct arbitrarily small S relative to each fixed q, we have paid the omitted cost in the actual q aggregate; the near-full a below exp(H^D) is explicitly not transferred.

## 2. Positive self-normalization and a regular singular integral equation

Fix a real 0<z<1, no longer constrained to z>1/2. For any nonempty set A of actual terminal pairs let

    f(p)=E_p[z^tau 1_{pair in A}], 0<=f<=1,
    b(v)=sum_{5<=q<=exp v} f(q) log q/q,
    m(v)=E_{p~exp v} f(p).

The exact recurrence (R90) is f=zP f+(1-z)1_E 1_{pair in A}. The actual terminal root probability is O(1/v), absorbed in (1). For any fixed A0>1 (named so as not to confuse it with the terminal set) we obtain, with a fixed D(A0),

    m(v)=z b(v)/v
           + O( epsilon(v) sup_{dv<=u<=v}m(u) + (log v)^D/v ),
    epsilon(v)=(log v)^(-A0).                          (3)

Here b is nonnegative increasing and bounded by v+O(1). To make the relative term useful without assuming a prior decay rate, set

    F(v)=v m(v)/(b(v)+(log v)^D).

For dv<=u<=v, both b and (log u)^D are increasing, so (3) implies

    F(v) <= C + (C/d) epsilon(v) sup_{dv<=u<=v} F(u).

F is finite bounded on each finite initial interval (ordinary prime count, bounded f, positive denominator). Select v0 so the coefficient is below 1/2 for v>=v0. Taking the supremum over v in [v0,V] plus the fixed base [d v0,v0] shows F bounded uniformly in V. Consequently

    m(v) << (b(v)+(log v)^D)/v,
    m(v)=z b(v)/v + O(epsilon(v)b(v)/v+(log v)^D/v).   (4)

This bootstrap uses the upper range u<=v in (1), not an assumption about future rows.

Put a(v)=exp(-v) sum_{5<=q<=exp v} f(q) log q, and C(v)=b(v)-a(v). It is useful that C(v) is a nonnegative increasing actual weighted sum

    C(v)=sum_{5<=q<=exp v} f(q) log q (1/q-exp(-v)).

It is absolutely continuous with C′(v)=a(v) a.e. (new primes appear with coefficient zero). Geometric summation of (4) over numerical dyads below exp v gives

    a(v)=z b(v)/v
               +O(epsilon(v)b(v)/v+(log v)^D/v).

Indeed each ordinary dyad mean can be log-weighted with O(1/u) error; b's change over j dyadic logarithmic steps is O(j+1), so the main b(u)/u can be replaced by b(v)/v at O((j+1)/v). The local errors sum geometrically with u>=v/2, and the far small endpoints have exponentially small total weight. Since a(v)=O(1), replacing b with C changes O(1/v). Thus

    C′(v)= z C(v)/v + O(epsilon(v) C(v)/v+(log v)^D/v).
    |(v^-z C(v))′| <= C1 epsilon(v) v^-z C(v)/v
                                      + C2 (log v)^D v^-z-1.   (5)

For every fixed z>0 both coefficients on the right are integrable to infinity (A0>1). The usual positive integrating-factor/Gronwall estimate first bounds Y(v)=v^-z C(v) uniformly. Then (5) gives its finite nonnegative limit, with error O((log v)^(1-A0)+(log v)^D v^-z). Inserting back into (4) proves

    m(v)= C_z(A) v^(z-1)+o(v^(z-1)),  C_z(A)=z lim Y>=0.     (6)

We next show this coefficient is strictly positive, not just nonnegative. Any actual terminal pair in A supplies a nonzero f(q)=1 at its two actual endpoints, hence b has a fixed positive seed. For fixed theta<1/2, nonnegative actual child weights in p±2 and the low-q BV theorem give

    m(v) >= c_z b(theta v)/v

for v sufficiently large: the two sign AP main is a positive constant times b(theta v)/v, and the arbitrary-log absolute error is smaller than the known fixed seed divided by v. No true higher terminal density is assumed. Keeping only the largest half of the arithmetic dyad in the cumulative a gives

    C′(v)=a(v) >= c'_z C(theta' v)/v

for any fixed 0<theta'<theta and large v, with c'_z>0. To see polynomial growth, take lambda=1/theta'>1 and v_j=v_* lambda^j with C(v_*)>0. Integrating this inequality on [v_{j-1},v_j] and using monotonicity yields

    C(v_j) >= C(v_{j-1})+c'_z log(lambda) C(v_{j-2})
            >= (1+c'_z log(lambda)) C(v_{j-2}).

So C(v)>>v^beta for some fixed beta>0. If the limit of Y in (5) were zero, integrate (5) backwards from infinity with its integrable relative coefficient to obtain Y(v)<< (log v)^D v^-z, contradicting this polynomial growth of C(v). Therefore C_z(A)>0 for every nonempty actual terminal subset A. This direct positivity proof applies for all fixed z>0, replacing the restricted Jensen continuation in R90. It does not assert any uniform positive bound as z decreases to zero.

## 3. Uniform actual pair measures and full real-tilt rare-event range

For each fixed real 0<z<1, take the preceding positive estimate for A=all actual pairs. For arbitrary complex |phi|<=1 on the pair set, f_{z,phi}=E z^tau phi(pair) has absolute value bounded by this all-pair nonnegative f_z. Its sup dyad means in (1) are therefore O_z(v^(z-1)). Repeat (4)-(5) without the positivity bootstrap (the needed absolute envelope is now known). The normalized complex cumulative C_{z,phi}(v)/v^z has a limit uniformly in phi, by the integrable absolute derivative bound. Thus the actual pair measures

    rho_{z,X}(A)=L^(1-z) E_{mu_X,P}[z^tau 1_A]

converge in TV to rho_z, positive on each actual nonempty subset, with uniform-on-compact real z bounds and with rate O_{z,B}((log L)^-B) for every fixed B>0 by choosing A0>B+2; the additive term v^-z times a fixed log power is smaller. The same self-normalization constants and integrals can be chosen uniformly on each compact subset of z in (0,1); the positivity proof is pointwise, while local continuity of rho_z follows from uniform convergence of the actual finite measures which are continuous in real z. In particular their total mass has a positive minimum on any compact interval of positive z.

The real cumulant generating limit now holds with kappa(s)=exp(s)-1 for every fixed s<0, not just s>−log2. Exactly the actual positive tilt argument of R90 gives, for each fixed 0<gamma<1 and every nonempty actual pair subset A,

    lim (1/log L) log Pr_{mu_X,P}(tau<=gamma log L, pair in A)
                             = -(1-gamma+gamma log gamma).      (7)

Choose the negative tilt s=log gamma for the upper; for the lower take gamma_0<gamma and use the two neighboring tilts in the proven open negative interval. The limiting cumulant is differentiable there, so the normalized lifetime under the latter true tilt concentrates at gamma_0; remove the tilt on a small interval and let gamma_0 increase to gamma. This is an actual inverse-logarithmic rare law at every fixed fraction of the typical loglog clock.

## 4. An exact-time local joint law across the entire fixed positive range

We need a modified saddle argument, since the new relative comparison involves |z| through its positive mean and does not automatically extend the full complex pressure holomorphically to Re z>0. Fix r=k/H in a compact positive interval inside (0,1), with k integer, and use z=r exp(i theta) on its full circle. The absolute bound |f_{z,phi}|<=f_r and (1) give for the actual finite complex cumulative pair measure C_z(v) the vector-valued differential comparison

    C′_z(v)= z C_z(v)/v+E_z(v),
    ||E_z(v)||_l1 <<_A0 (log v)^(-A0) v^(r-1)+(log v)^D/v.

Here C_z(v) has the exact finite-sum meaning from Section 2, with f_z replaced by its pair-labelled complex expectation, so ||C_z(v)||<=C_r(v)<<v^r uniformly r in the compact interval. Also M_X(z,.)=z C_z(L)/L with the same relative error bound (plus the harmless replacement a). These statements use the real-positive asymptotic only as an envelope, not as an analytic continuation.

Choose T=exp(H^beta) with any fixed 0<beta<1/2. Variation of constants, between T and L, gives

    M_X(z,.) = L^(z-1) z C_z(T)/T^z
                          + O_l1(L^(r-1) H^-B)                (8)

for any prescribed B, by choosing A0 sufficiently large. Indeed after dividing the integrated first error by L^r and writing u=exp t the bound is

    integral_{H^beta}^H t^-A0 exp(-(r-Re z)(H-t)) dt
                    <= C (H^beta)^(1-A0).

For the additive (log u)^D/u error use r bounded below and u>=T to gain exp(-r_min H^beta) times a polynomial in H. Its factor exp(-(r-Re z)(H-t)) is <=1 after the same normalization. This is uniform on the full circle, not an assertion of complex asymptotics at each fixed nonreal z.

The finite cumulative pair generating measure C_z(T) is a sum over true roots q<=exp T with nonnegative coefficients log q(1/q-exp(-T)) and their actual path probabilities, times z^tau. Under its positive r-tilt, its mean lifetime is O(log T) uniformly for r in the compact interval: choose a fixed small epsilon>0 with r+epsilon<1 throughout; Jensen in the positive exponential moment (ratio C_{r+epsilon}(T)(all)/C_r(T)(all)=O(T^epsilon)) gives the bound. Consequently, for theta=O(H^-1/2),

    ||C_{r exp(i theta)}(T)-C_r(T)||/C_r(T)(all)
                    <= |theta| E_{r-tilt} tau
                    = O(|theta| log T)=o(1).

Since beta<1/2, the additional multiplier T^(r-z) also tends uniformly to one on this central arc. Thus z C_z(T)/T^z tends in l1 to rho_r on the scaled saddle range. For all theta, ||C_z(T)||<=C_r(T)<<T^r, so after normalizing the main in (8) by L^(r-1) its norm is at most C exp(-(r-Re z)(H-H^beta)), a uniform Gaussian-type domination on the circle. Apply Cauchy's coefficient formula to M_X(z,.) with r=k/H. The exponential phase is exactly rH(exp(i theta)-1-i theta) when the asymptotic coefficient is taken near the real saddle. Dominated Gaussian rescaling, and the arbitrary H^-B remainder in (8), yield

    Pr_{mu_X,P}(tau=k,C_hit in .)
       = [ e^-H H^k/k! ] [rho_r+o_l1(1)]
       = L^-I(r)/sqrt(2 pi rH) [rho_r+o_l1(1)].          (9)

For the cumulative coefficient apply the same argument with the analytic multiplier 1/(1-z), giving rho_r/(1-r) instead. This is uniform over every compact r subinterval of (0,1). It strengthens R90's exact-time proposal by reaching all fixed positive r despite the lack of a proven full complex-pressure continuation there. There is no need for a pathwise coupling to a Poisson process in this proof.

## 5. The genuine remaining zero boundary

The variable marker proof was crucial: instead of one fixed power cofactor and an absolute log-square-root error, it pays each available cofactor logarithmic interval by its actual tag mean, and leaves only an absolute H^D/L error at the very top. This crosses the earlier real z=1/2 pressure boundary. It does not reach z=0, since the integrability of the additive term in (5) uses z>0. Nor do the proof constants, positivity continuation and saddle estimates provide uniformity when r decreases to zero at scale 1/H. The true terminal-root atom is exactly M_X(0,1)=Pr(true twin endpoint at the root); its positive natural-scale lower is the original target.

A nonzero positive pressure for every z>0 is not automatically a nonzero value at z=0, even in elementary probability models: 1+Poisson(H) has normalized pressure exactly z, positive for every z>0 but zero at zero. The corresponding ordinary lifetime CLT and all positive-fraction early rate laws remain compatible with that missing zero atom. This example is only a diagnostic, not deemed an alternative actual arithmetic process. The main remaining work is still a new genuine zero-arrival/adjacent-prime supply or a uniform boundary estimate with independent nonvanishing. No proof of either original conjecture is claimed.
