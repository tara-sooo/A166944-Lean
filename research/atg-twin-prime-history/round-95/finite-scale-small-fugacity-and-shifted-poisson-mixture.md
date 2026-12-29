# R95: finite-scale small-fugacity pressure and a genuine positive-time clock mixture

R94 identifies the zero-fugacity boundary of the actual limiting prime-history pressure. A finite-upper-limit version of the same proof also controls simultaneous small fugacity and large roots, including the scale z=lambda/loglog X at which only finitely many steps typically survive a positive lifetime tilt. At this scale we obtain a joint total-variation law on **actual terminal pairs and the actual positive clock**. The comparison is to an explicit mixture over the cumulative genuine terminal labels available below the original root cutoff, not to a substituted or independent terminal set. This is a paper consequence of R94 and its R91/R93 analytic inputs, with no new external distribution theorem or local Lean replay.

We retain exactly the notation of R94. The terminal-root event is time zero and will always be kept separate; our joint tilted law below conditions on positive time.

## 1. A joint finite-scale comparison, uniform as z decreases

Let v=log X, H=log v. Write M_z(v) for the actual root mean of F_z(q)=E_q[z^tau delta_C_hit] on the prime dyad (X,2X], and M_0(v) for the immediate true terminal-pair root measure. Write M_j^(time)(v) for the exact-time-j measure (denoted M_j in R93), to distinguish its integer subscript from the real fugacity in this note. Thus

    M_z(v)-M_0(v) = sum_{j>=1} z^j M_j^(time)(v).

The genuine truncated terminal Abel measure is

    W_z(v) = sum_{t in E, t<=exp v}
                     c(t) (log t)^(-z) delta_pair(t),
    c(t)=t log t/(t-1)^2.

In contrast to R94's W_z, this sum stops at the actual numerical cutoff X=exp v, not at infinity. For every sufficiently large v and 0<z<=1/2 it is bounded below in mass by a fixed existing terminal pair; it also satisfies ||W_z(v)||<<1+H by the true terminal upper.

We prove the following finite-scale comparison with constants independent of 0<z<=1/2 and all sufficiently large v. Fix the R94 parameters A>2, D and J>D+2, and let C be a fixed exponent large enough for that proof's errors. Then

    || v^(1-z)(M_z(v)-M_0(v)) - z W_z(v) ||
      << [ z + H^-A + H^C/v + z^(J-D) ] z ||W_z(v)||.      (1)

It is of vanishing relative error for every joint limit v->infty, z->0+, not only for a bounded zH. In particular for the moving scale z=lambda/H, uniformly in lambda in a fixed compact subset of (0,infty), the error in (1) is O(H^-1) times the positive main mass. The same relative estimate with uniform bounds holds for 0<lambda<=a fixed constant, with the zero value itself interpreted separately.

### Proof of (1)

We use R94's exact smooth cumulative measure

    U_z(v)=sum_{q<=exp v} c(q) F_z(q)(1-q exp(-v)),
    A_z(v)=exp(-v) sum_{q<=exp v} c(q) q F_z(q),
    C_z(v)=U_z(v)+A_z(v).

Here 5<=q actual prime is understood. Let Y_z(v)=v^-z U_z(v). R94's uniform vector differential comparison is

    Y'_z(v)=v^-z A_0(v)+E_z(v),
    ||E_z(v)|| <= C z/(v H^A)||Y_z(v)||
                   + C z H^C/v^(2+z)
                   + C z^(J+1) H^D/v^(1+z).              (2)

Its exact source A_0 is the true immediate terminal measure exponentially weighted at the actual q. The relative coefficient integrates to O(z) on [v0,infty) for a common fixed v0. The two additive terms integrate to O(z) and O(z^(J-D))=O(z), respectively. These bounds are uniform in z, and therefore also apply when the upper limit is finite.

We compare the initial-plus-forcing measure at finite v, not the completed integral:

    || v0^-z U_0(v0) + integral_{v0}^v u^-z A_0(u)du
                               - W_z(v) || << z+v^(-1-z).        (3)

To check (3), for each t<=exp v the infinite tail integral starting at log t, with the fixed v0 initial correction for small t, produces the desired weight c(t)(log t)^(-z) to a summable O(z) error, exactly as in R94's source computation. Summability uses sum_E c(t)/log t<infty from the true twin upper. The only missing tail from cutting the integral at v is bounded by

    sum_{t<=exp v,t in E} c(t) t integral_v^infty e^-u u^-z du
           <= v^-z ||A_0(v)|| << v^(-1-z).

There is no source contribution of any t>exp v to the finite integral; thus no possible far terminal tail is silently substituted in the finite main. The initial difference U_z(v0)-U_0(v0) is O(z) as a vector on the fixed initial finite root set.

Apply positive Gronwall to (2) up to v, using the source total from (3). The truncated W_z(u) is increasing in u, and all additive errors have fixed total O(z). Hence

    sup_{v0<=u<=v} ||Y_z(u)|| << ||W_z(v)||.

The fixed positive seed in W_z(v) absorbs a bounded constant here. Integrating the signed error in (2) and using (3) gives the actual finite-scale statement

    || Y_z(v)-W_z(v) || << z ||W_z(v)|| + v^(-1-z).       (4)

It does not use a uniform limiting rho_z coefficient. In fact, the same argument gives the stronger absolute error O(z+v^(-1-z)) in (4): the finite-cutoff Gronwall bound, applied at each upper limit u, gives ||Y_z(u)||<<||W_z(u)||<<1+log u. Since A>2, the relative term in (2) integrates to O(z integral_{log v0}^infty h^(1-A) dh)=O(z), independent of the full harmonic mass. This also strengthens R94 on taking v->infty to the absolute estimate ||rho_z/z-W_z||=O(z). The relative statement (1) follows as written and is enough for the joint clock mixtures below.

The R94 genuine one-step estimate reads

    M_z(v)-M_0(v)=z C_z(v)/v
         + O_l1( z H^-A ||C_z(v)||/v
                       + z H^C/v^2 + z^(J+1)H^D/v ).

As established there, ||A_z(v)|| << (1+||C_z(v)||+z^(J+1)H^D)/v and is also O(1) unconditionally. Since C_z=U_z+A_z, (4) and the seed give ||v^-z C_z(v)||<<||W_z(v)||. More precisely the A_z term after multiplying by v^-z contributes O(||W_z(v)||/v + z^(J+1-D)/v), using

    z^J H^D exp(-zH)
        = z^(J-D) (zH)^D exp(-zH) <<_D z^(J-D).

Consequently replacing v^-z C_z(v) by Y_z(v) and applying (4) proves (1): the first relative error is H^-A, the bounded-power H^C/v term is negligible, the last unresolved end term has relative size O(z^(J-D)) by this same elementary exponential inequality, and the Y_z comparison costs O(z+1/v). This keeps the true terminal-root mass M_0 separate through every normalization. In particular it does not assert that the latter equals a modeled terminal root or that it is negligible when the full terminal set may be infinite.

## 2. Explicit empirical joint mixture at z=lambda/H

Fix a compact interval 0<a<=lambda<=b<infty and set z=lambda/H. On the actual positive-time events consider the probability law

    P^+_(X,z)(j,A) =
        z^j M_j^(time)(v)(A) /
        [M_z(v)-M_0(v)](all),          j>=1, A subset C.      (5)

This is the genuine root and genuine log-share path law tilted by z^tau and conditioned on tau>=1; the denominator is positive for X sufficiently large by (1) and the fixed known terminal seed. No arbitrary exchange between path conditionings and actual prime input is made.

We define its comparison mixture as follows. For each actual endpoint t<=X put h_t=loglog t (so 0<h_t<=H), and first choose one such endpoint with probability proportional to

    c(t) exp(lambda(1-h_t/H)).                                (6)

The chosen endpoint is used only to specify this comparison mixture. Output its actual terminal pair, and, conditional on t, sample the positive clock with law

    1 + Poisson(lambda(1-h_t/H)).                             (7)

Let Q_(X,lambda) be the resulting joint probability on (integer positive clock, actual terminal pair). Multiple endpoints of a single pair are added as separate weights before outputting that pair, as in the exact first-clock coefficient. If a particular pair straddles X, only the endpoint below X is included. This is precisely the genuine empirical weighting dictated by W_z(v); nothing is inferred from the presence of the pair about the number of other endpoints.

Then

    sup_{lambda in [a,b]} ||P^+_(X,lambda/H)-Q_(X,lambda)||_1
                                                          -> 0.  (8)

In fact the comparison error tends to zero in total variation over the **entire** pair set times the positive clock, even though the true terminal set may be infinite and the empirical mixture changes with X.

### Proof by real generating comparisons and coefficient extraction

Use unnormalized positive measures for j>=1:

    R_j = v z^j M_j^(time)(v),
    T_j = z sum_{t in E,t<=X}
                    c(t) [lambda(1-h_t/H)]^(j-1)/(j-1)!
                                      * delta_pair(t).

Their sums in j are respectively the actual weighted positive-time measure R and the predicted measure T=z exp(lambda) W_z(v). Normalizing T_j by T(all) gives exactly (6)--(7). Their real probability generating sums at u>=0 are

    sum_{j>=1} u^j R_j = v [M_(u z)(v)-M_0(v)],
    sum_{j>=1} u^j T_j = u z exp(u lambda) W_(u z)(v).

Both vanish at u=0. For 0<u<=2, use (1) with fugacity u z, multiplying by v^(u z) as needed: the norm difference of these vector sums is O_b(H^-1) times the predicted mass at u. That mass is at most 2 exp(2b) times T(all), since 0<=1-h_t/H<=1. Thus after dividing every coefficient by T(all), the two positive vector generating laws have

    sup_{0<=u<=2} ||sum_{j>=1} u^j (r_j-t_j)|| <<_b H^-1,
    sum_{j>=1} 2^j (||r_j||+||t_j||) <<_b 1,                (9)

where r_j=R_j/T(all), t_j=T_j/T(all). In the second bound use the positive law at u=2 and the first comparison there. The r_j mass is 1+O(H^-1), the t_j mass exactly one.

For completeness the real comparisons in (9) suffice for vector coefficient recovery; no unproved complex small-z approximation is needed. Fix a positive integer N. Test the first equation of (9) at u=k h, k=1,...,N, with 0<h<1/(2N). The contributions of j>N have norm O_b((N h)^(N+1)) by the total positive coefficient bounds, since Nh<1. The N-by-N matrix ((kh)^j)_{1<=k,j<=N} is invertible (ordinary Vandermonde after removing the common k column factor); its inverse norm is O_N(h^-N). Therefore

    sum_{j=1}^N ||r_j-t_j||
                 <<_{N,b} H^-1 h^-N + h.

For fixed N choose e.g. h=H^(-1/(N+1)) once small enough. Then each first N coefficient difference tends to zero uniformly in lambda. For j>N the second bound in (9) pays total norm O_b(2^-N). First take H->infty at fixed N and then N->infty. Finally normalize the actual r coefficients by their total 1+O(H^-1). This proves (8) in l1 of the countable pair×clock space. This method never requires a uniform bound on the number of pair labels and does not infer a measure comparison from scalar generating functions only.

## 3. Consequences for fixed palettes and full terminal sets

The actual positive-time tilted mass in (5) is

    v [M_z(v)-M_0(v)](all)
        = (1+o(1)) (lambda/H)
              sum_{t in E,t<=X} c(t) exp(lambda(1-h_t/H))  (10)

uniformly on any fixed compact positive lambda interval, by (1). The same conclusions below hold for a projected **fixed finite nonempty** collection of actual pairs: use its projected M and W throughout R94/R95 with its own positive seed. Relative precision for such a small projection is not asserted by dividing the full-palette TV error by a potentially vanishing projected mass.

### Finite weighted terminal mass

Suppose c_E=sum_{t in E} c(t)<infinity. This includes finite E, but does not require it; very sparse infinite terminal sets could have the same weighted summability. Let the positive finite pair measure be C_E=sum_E c(t) delta_pair(t). Then by bounded dominated convergence on this actual endpoint sum,

    H v [M_z(v)-M_0(v)] -> lambda exp(lambda) C_E           (11)

in l1, with uniformity on compact positive lambda intervals. Indeed h_t/H->0 for each fixed t and exp(-lambda h_t/H)<=1 for all truncated terms, while total c_E is finite. The empirical endpoints in (6) converge in TV to weights c(t)/c_E, and their conditional clock kernels (7) converge to 1+Poisson(lambda). Summable tails and the ordinary continuity of the Poisson law in its bounded parameter give the joint convergence in TV. Consequently the actual P^+ law tends to

    (1+Poisson(lambda)) × (C_E/c_E)

on clock times actual terminal pairs. The two limiting coordinates are independent. For a finite fixed palette projection use its own C_A in the formula, irrespective of whether the full E is finite.

If E is finite the direct root terminal atom M_0(v) is eventually zero. If merely c_E<infty with possibly infinitely many very sparse terminals, M_0(v) need not be negligible compared with the positive-time scale in (11) on every dyad; hence it is not combined with (11).

### A positive natural harmonic terminal density as a separate hypothesis

Suppose instead the actual cumulative terminal harmonic mass satisfies

    ||S(H)|| = sum_{t in E, loglog t<=H} c(t) ~ a_0 H
                                                        (a_0>0),  (12)

with S as in R94. This is an unproved positive supply condition, not a consequence of the previous clocks. Then the empirical endpoint measure (1/H) sum_{h_t<=H} c(t) delta_{h_t/H} converges weakly on [0,1] to a_0 times Lebesgue measure, by its cumulative functions at every fixed x in (0,1]. The mass near zero is bounded by O(x) via the actual true terminal upper. Substituting in (10) yields

    v [M_z(v)-M_0(v)](all) -> a_0 (exp(lambda)-1).          (13)

The limiting empirical (rescaled height, positive clock) mixture has terminal coordinate y in [0,1] with density

    lambda exp(lambda(1-y))/(exp(lambda)-1),

and conditional clock 1+Poisson(lambda(1-y)). This follows by weighting the weak endpoint measure with the continuous function in (6) and using (7) at the corresponding y. The total clock marginal is the **Poisson(lambda) conditional on being positive**, since for every j>=1 its probability is

    integral_0^1 [lambda exp(lambda(1-y))/(exp(lambda)-1)]
          exp(-lambda(1-y)) [lambda(1-y)]^(j-1)/(j-1)! dy
      = lambda^j/[j!(exp(lambda)-1)].

The actual pair law in (8) outputs the pair rather than the selected endpoint, but either actual endpoint has rescaled loglog height differing from the other by O(1/H). Thus the joint empirical height/clock limit also holds for the actual tilted law, with for example y=loglog(lower endpoint)/H. It is weak convergence in the continuous height coordinate and ordinary discrete convergence in the clock; the latter is TV by tightness. There is no TV convergence asserted to a continuous height density from a discrete finite set. In this regime a fixed finite terminal palette has probability tending to zero under the positive-time tilt, by the same mixture.

Condition (12) is a statement about cumulative weighted terminal mass, not uniform asymptotics for true twin roots on each dyad. In particular (13) is exclusively the positive-time part. The full normalized moving generating value v M_z(v) still has the exact additive v M_0(v), which may fluctuate; that term is not inferred from (13).

### Intermediate regularly varying harmonic mass

More generally suppose the positive cumulative scalar S_*(H)=||S(H)|| is regularly varying at infinity with an index gamma in [0,1]: S_*(xH)/S_*(H)->x^gamma for every fixed x>0. This is a separate hypothesis on the actual terminal distribution. The empirical endpoint height measure normalized by S_*(H) then converges weakly on [0,1] to the probability having CDF y^gamma when gamma>0, and to a point mass at zero when gamma=0. This follows directly from its cumulative functions and also includes finite positive total mass in the gamma=0 case.

The positive-time mass in (10) is consequently asymptotic to

    (lambda/H) S_*(H) integral_[0,1] exp(lambda(1-y)) dF_gamma(y),

where F_gamma is that limiting probability. The true tilted clock/height law has this height probability reweighted by exp(lambda(1-y)), with the same conditional clock 1+Poisson(lambda(1-y)). For gamma=1 it agrees with the preceding density and zero-truncated Poisson marginal; for gamma=0 its height is zero and clock is 1+Poisson(lambda). This scalar/height conclusion for a slowly varying divergent S does not claim convergence of the unscaled terminal pair distribution. It is the empirical joint TV comparison (8) that remains applicable in all cases.

### Without any harmonic supply hypothesis

The empirical law (6)--(8), and the exact same positive mass formula (10), hold without a limiting terminal density or finite total mass. They describe the short-clock tilted distribution in terms of the actual weighted terminal palette at the same cutoff X. An arbitrarily sparse or irregular infinite palette, or a finite palette, remains admissible. In particular the entire result can be realized using only the already known endpoint pairs.

Thus the moving regime is rigorously controlled on the genuine positive-time sector, rather than inferred from fixed positive z, fixed j, or a formal Poisson extrapolation alone. Any independent positive conclusion about the zero-time event still needs an actual new terminal supply. No twin-prime infinitude or ordinary Collatz convergence is asserted.
