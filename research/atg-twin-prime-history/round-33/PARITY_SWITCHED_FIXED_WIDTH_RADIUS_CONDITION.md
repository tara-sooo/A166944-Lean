# R33: fixed-width top deletion, its sufficient smaller-radius condition and an ordinary-integer countercontrol

Use the same actual high-semiprime low-rough population B0 and divisor weights C_d of R31–R32. In particular N1=2u+1 is a true high semiprime in the original #011 parity-selected smooth-predecessor cohort, N2=2u+3 is w-rough for `w=L^a`, and the audited R32 pointwise estimate is `C_d/B0 << g(d)` for squarefree w-rough `d<=x^{1/10}`, with `g(p)=1/(p-2)` and `L=log x`, `H=log L`. Earlier R31 gives the actual conditional distribution over all fixed log-power levels. Put `R=y=x^b` with fixed small `0<b<1/10`, keep the original Selberg-optimal coefficients `rho_e^{(R)}`, and write `K_hi=K2(y)/K2(w) asy H/L` as in R31.

This note specifies a substantially weaker sufficient **conditional constant bound at smaller Selberg radii** that would delete a fixed top exponent interval, and a new countercontrol showing that the currently proved pointwise and low-level marginal information alone (even with the actual ordinary integer size budget) cannot imply that bound. It does not assert any counterexample on the actual N1 semiprime/A-weighted cohort, and does not claim a fixed-width deletion unconditionally.

## 1. Exact radius decomposition with signs, and a sufficient fixed-width condition

Fix any small constant `0<delta<1/2`. Delete from the high-only divisor sum S all e containing a prime `q>R^{1-delta}`; denote the deleted signed sum by T_delta. Every such e contains at most one q, and `e=q f`, `f<=r_q:=R/q<=R^delta<q`. The exact R32 Selberg recursion holds *with its signs*:

```
rho_{q f}^{(R)} = - c_q rho_f^{(r_q)},
c_q = [h(q)/g(q)] G(r_q)/G(R),
```

where the smaller-radius system is the same ordinary Selberg one (restrict its summation indices to w-rough f). Thus, with `S_r(N2)=sum_{f<=r,P^-(f)>w,f|N2}rho_f^{(r)}`,

```
T_delta(N2) = - sum_{R^{1-delta}<q<=R, q prime, q|N2} c_q S_{r_q}(N2).       (1)
```

There is no absolute value within any smaller-radius sum. Since each true N2 is of order x, the number of these large q actually dividing it is bounded in terms of b, uniformly for delta<1/2. Also `c_q << (1+log r_q)/L` by `G(T)=C_0 log T+O(1)` (use `G(T)<<1+log T` down to T=1). Define the actual q-tagged quadratic moment

```
M(q,r_q) = B0^(-1) sum_{u in B0} a_x(u) 1_{q|N2} |S_{r_q}(N2)|^2.         (2)
```

The following **constant upper bound**, with a constant independent of delta and q, would suffice:

```
M(q,r_q) << g(q) min(1, log w/(1+log r_q)).                              (3)
```

It is a conditional smaller-radius quadratic estimate, not a near-exact comparison; in particular no arbitrary-log relative accuracy or complete divisor distribution is being demanded. Its natural size is the independent model's upper energy at the smaller radius after low-roughness conditioning: by nonnegativity the latter is at most `1/(G(r_q)K2(w))`, which is `O(log w/(1+log r_q))` when r_q>=w; for r_q<w the high-only sum is simply 1. The factor g(q) models the actual large-prime tag.

More generally it is enough that the weighted sum of (2) with weights c_q^2 have the bound obtained by summing (3); there is no need to establish (3) one q at a time. Indeed Cauchy in the bounded number of actual top divisors in (1) gives

```
E_B0 |T_delta|^2 <<_b sum_q c_q^2 M(q,r_q).                          (4)
```

If (3) holds then the prime reciprocal estimates, setting `t=log(r_q)/log R` and `eta_w=log w/log R asy H/L`, bound (4) by

```
<<_b int_0^delta [(t+O(1/L))^2 min(1,eta_w/(t+1/L))]/(1-t) dt
          + negligible endpoint error
<<_b delta^2 eta_w + o(K_hi) = O_b(delta^2 K_hi)+o(K_hi).             (5)
```

The estimate holds for fixed delta, b; the integral follows by prime partial summation on this fixed exponent interval, and the bounded 1/L terms near t=0 are negligible. In the small t part t<=eta_w the integral is O(eta_w^3); for t>=eta_w it is at most `eta_w int_0^delta t/(1-t) dt=O(delta^2 eta_w)`. The constant in (5) also depends on the asserted fixed constant of (3). Thus, if (3) is available uniformly for some range of delta down to zero, choose a sufficiently small fixed positive delta to preserve any existing positive factor-two margin of the high-only test. The L2 triangle inequality then recovers the original valid upper test from the test with all prime factors <=R^{1-delta}, paying an O(delta) relative norm error. As in R32 the truncated polynomial itself need not majorize the full roughness event; proximity to the original valid upper polynomial is what licenses the reduction. This is a genuine smaller-radius conditional target, still unproved for the actual q-tagged semiprime rows.

## 2. Exactly what the current actual pointwise result supplies

For `r_q<w`, the smaller-radius sum is 1, and (3) follows from R32's actual pointwise bound. More generally for `r_q<=w^A` with fixed A, the same argument as R32 gives (3) with a constant depending on A. In detail, expanding the absolute quadratic in (2), the modulus `q[f,f']<=q r_q^2<=R^{1+delta}` is below x^{1/10} after choosing b sufficiently small (for example `b<1/20`). Thus R32 gives

```
M(q,r_q) << g(q) prod_{w<p<=r_q}(1+3g(p))
          << g(q) (1+log r_q/log w)^3.                           (6)
```

For r_q<=w^A the right side is a fixed constant times `g(q) min(1,log w/(1+log r_q))`, as claimed. This recovers the polylog-radius case without signed comparative input. However at `log r_q=t log R` with t a nonzero constant, the bound (6) exceeds the natural target (3) by a factor of order `(log r_q/log w)^4`. Substituting (6) into (4) gives exactly the R32 absolute-energy scale (over a width S=delta log R, up to fixed factors)

```
O_b(S^6/(L^3 (log w)^3))
```

when S dominates log w. It is small for `S=L^{1/3}` but not for any fixed delta. Thus the new required feature is the cancellation in the actual conditional smaller-radius *signed* quadratic (2), not the presence of more ordinary pointwise upper estimates for q[f,f']. The proven conditional distribution at log-power moduli from R31 does not apply to this q-tag with q=x^{constant}. The next construction shows that this is a genuine information gap, not a technical problem which the ordinary integer size bound automatically cures.

## 3. An ordinary-integer-size countercontrol to inference from the known low marginals and pointwise upper

Here is an explicit probability law on **actual positive integers** N of size comparable with x, all w-rough, with the basic neighboring-center class `N=1 (mod 12)`. It obeys an even stronger divisor pointwise upper than (1) of R32, and has the correct conditional model marginals at every fixed-log-power level with superlogarithmically small errors, yet its fixed-width T_delta energy exceeds K_hi by a power of L. It does **not** impose the actual #011 predecessor weight or the condition N-2 being a true high semiprime; in particular it is a control of what cannot follow from the stated marginal/size information alone, not a counterexample to the desired genuine semiprime-conditioned (3).

Choose a fixed `0<nu<1/2` (say nu=1/5), set `W_* = exp(L^nu)`, and let s be a random squarefree product of the primes `w<p<=W_*`, chosen independently with probabilities g(p). Truncate this distribution to `s<=exp(L^{2nu})`. The deleted probability is superlogarithmically small: with zeta=L^{-nu}, one has `p^zeta<=e` in the sampling range, hence `E s^zeta<=exp(O(sum_{p<=W_*}g(p)))<<L^C`, while Markov at the truncation value costs `exp(-L^nu)`. Write xi_x for this negligible tail. In particular the truncated probability that s=1 is

```
(1+o(1)) prod_{w<p<=W_*}(1-g(p)) asy H/L^nu.                      (7)
```

Independently choose **at most one** prime q in the fixed exponent subband

```
R^{1-delta}<q<=R^{1-delta/2},
```

with probability g(q) for each q, and with the remaining probability choose q=1. This is well-defined for sufficiently small fixed delta: the total band reciprocal mass tends to `log((1-delta/2)/(1-delta))`, strictly between zero and one and of order delta. Unlike a law forcing many q at once, this construction will obey the true integer factor-size limit and will not inflate the individual probabilities in the top band above the model scale.

For each s,q choose a true prime P in `(2x/(s q),4x/(s q)]` in the fixed residue class inverse to s q modulo 12 (when q=1 use s). The numbers s and q are units modulo 12. The ordinary PNT in these fixed residue classes supplies such a prime uniformly: the lower interval endpoint is at least `x^{1-b-o(1)}`, which tends to infinity, and the interval has a fixed length ratio. Define `N=s q P`. Every possible output is an actual integer in `(2x,4x]`, every prime factor exceeds w, and `N=1 (mod 12)`, so the associated `u=(N-3)/2` is a positive odd unit modulo 3. Here P is much larger than x^{1/10} and all the small and band primes. One may sample uniformly among the eligible P or take any one; the divisibility facts below do not depend on that choice. The factorization into s, the optional band q, and P is unique because their size ranges are disjoint. This describes genuine nonnegative weights on ordinary dyadic integers N, not a formal CRT pattern of primes whose product would exceed N.

Now take any squarefree w-rough d<=x^{1/10}. If d divides N, its prime factors are from the small band and possibly the one chosen q. There cannot be two of the band primes, nor any occurrence of P. By the independent choices and the negligible conditioning of s, each such divisor probability is bounded by

```
Pr(d|N) <= g(d)/(1-xi_x) = (1+o(1)) g(d),                           (8)
```

uniformly; impossible supports have probability zero. This is stronger than the fixed-constant pointwise upper known for actual B0. For every fixed C, if d<=L^C and all its prime factors exceed w, then those factors all belong to the small Bernoulli range for sufficiently large x. Its divisor marginal differs from g(d) by O(xi_x), uniformly; hence the aggregate discrepancy over d<=L^C is at most `O(L^C xi_x)`, smaller than every fixed inverse log power. This meets the earlier conditional logarithmic distribution requirement on the ordinary population with room to spare.

Yet on the event s=1 and q chosen, the true N=q P has exactly one prime factor <=R. Its top sum (1) is exactly `rho_q^{(R)}`. Since `delta/2<=log(R/q)/log R<=delta`, the formula `rho_q=-(h(q)/g(q))G(R/q)/G(R)` and the harmonic G asymptotic give `|rho_q| >= c delta` for all large x, with absolute c>0 for fixed delta. Combining (7) with the independent band probability of order delta proves

```
E |T_delta(N)|^2 >> delta^3 H/L^nu >> K_hi (asy H/L)                 (9)
```

for every fixed delta>0 in the stated range, since nu<1. Thus even the correct low-condition marginals at **every** fixed logarithmic level, the uniform pointwise upper (8) at the actual R32 power level with constant tending to one, the actual w-roughness condition, and the *true integer size/factor-budget constraint*, do not imply the desired fixed-width top deletion. The law has at most one top prime by construction; (9) is not an artefact of a formal product too large to fit in N. It fails specifically because the cofactor can have no other divisor in the smaller Selberg sieve range on a rare (but still much too large) portion of the tagged population. Additional genuine high-semiprime/predecessor arithmetic is necessary to control (2). As emphasized, we have not realized these weights on the actual N-2 high-semiprime set, so neither (3) there nor the sought upper comparison has been disproved.

## 4. Scope

R32's unconditional subpower-width deletion remains valid on the actual cohort. The new fixed-width criterion (3), or its weighted version in (4),(5), would go further using a smaller-radius **signed** quadratic on a single tagged actual population, and permits only a constant-factor conditional upper rather than arbitrary near-exact errors. It succeeds on the proven polylog-radius range; the ordinary-size countercontrol rigorously separates that known information from what is needed at fixed radii. The genuine fixed-width deletion and the remaining positive-power switched upper test are still open. No twin-prime lower bound follows.
