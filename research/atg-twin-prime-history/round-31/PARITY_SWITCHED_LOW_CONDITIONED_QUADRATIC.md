# R31: strip the actually controlled low primes from the same Selberg upper test

Use exactly R29's actual high semiprime cohort B on #011's original parity-selecting candidate, with `N1=2u+1` a product of two true primes whose smaller prime is in a fixed compact high-exponent interval `[alpha,beta]` and `N2=2u+3`. Put `L=log x`. For every fixed C the audited R29 switched distribution is

```
sum_{d<=L^C} |B_d-B g(d)| << B L^{-15},
g(d)=prod_{p|d}g(p),   g(p)=1/(p-2) (p>=5),
```

on squarefree divisors with prime factors >=5. Let y=R=x^b for fixed small b>0. Keep **unchanged** the model-optimal upper quadratic polynomial of R30 `PARITY_SWITCHED_SINGLE_QUADRATIC_TEST.md`:

```
h(d)=prod_{p|d}1/(p-3),  G(R)=sum_{d<=R} h(d),
rho_e=mu(e) h(e)/g(e) * G_e(R/e)/G(R),
U(N2)=(sum_{e<=R,e|N2}rho_e)^2 = sum_{d<=R^2} lambda_d 1_{d|N2}.
```

The sums use squarefree e,d supported on primes >=5, `G_e(T)=sum_{s<=T,(s,e)=1}h(s)`. Recall rho_1=1, |rho_e|<=1, lambda_d is the signed lcm coefficient, and in the independent local model `E_g U=1/G(R)=(exp(gamma_E)+o(1))K2(y)` with `K2(v)=prod_{5<=p<=v}(1-g(p))`. This note gives a new strictly weaker upper comparison restricted to an **actual low-rough subcohort**, plus its log-level conditional distribution. Its remaining fixed-power assertion is not proved.

## 1. Exact control of the model mass deleted by the low mask

Fix a>0, w=L^a, and `I0=1_{P^-(N2)>w}`. In the model this means every bad indicator at p<=w is zero. For any one prime p<=w, R30's exact conditional Selberg diagonal calculation (its equation (6)) gives

```
E_g[U | bad p=1] = G(R)^(-2) sum_{R/p<r<=R,(r,p)=1} h(r).
```

This is because the optimal diagonal coordinates `Y_r=mu(r)h(r)/G(R)` cancel after forcing a bad prime whenever pr<=R. In particular, using the uniform `G(T)=C_0 log T+O(1)` from R30,

```
E_g[U | bad p=1] << (1+log p)/(log R)^2.
```

Since U is nonnegative, taking the union of all low bad primes costs at most

```
E_g[U(1-I0)] <= sum_{5<=p<=w} g(p) E_g[U | bad p=1]
              << (1+log w)/(log R)^2
              = O_a(H/L^2) = o(K2(y)),                     (1)
```

where H=log L; the sum of `g(p) log p` is O(log w) by the elementary prime estimates. Hence almost all of the original upper-quadratic model energy is already on the low-rough event:

```
E_g[U I0] = (exp(gamma_E)+o(1)) K2(y).                      (2)
```

This is a quantitative model identity, not an assertion that the actual low-bad quadratic energy is small.

## 2. The new actual comparison uses only rough divisors

Within the same actual cohort put

```
C_d = sum_{u in B cohort, P^-(N2)>w, d|N2} a_x(u),
C_1=B_0.
```

By the actual R29 logarithmic roughness asymptotic, `B_0=(1+o(1)) B K2(w)`. Every divisor which appears on an I0=1 row is w-rough, so the new nonnegative upper test is exactly

```
I0 U = I0 (sum_{e<=R, P^-(e)>w, e|N2}rho_e)^2.
```

The coefficients have **not** been reoptimized: they are the original R30 rho and their lcm coefficients. In particular the only relevant coefficients now are lambda_d for w-rough d<=R^2. Write

```
T_hi = sum_{d<=R^2, P^-(d)>w} lambda_d C_d,
A_hi = sum_{d<=R^2, P^-(d)>w} lambda_d g(d).
```

Absolute values are NOT taken in either sum. Independence in the model gives `K2(w) A_hi=E_g[U I0]` exactly. Consequently (2) and the actual known B_0 main give

```
B_0 A_hi = (exp(gamma_E)+o(1)) B K2(y).                   (3)
```

A sufficient high-sector condition is therefore only the following one positive scalar excess on the low-conditioned actual population:

```
( T_hi - B_0 A_hi )_+ <= (2-exp(gamma_E)-eta) B K2(y),    (4)
```

for fixed `0<eta<2-exp(gamma_E)`. If it holds, the full y-rough weight is bounded by `T_hi` (pointwise `1_{P^-(N2)>y}<=I0 U`), and equations (3),(4) give the required high-semiprime factor less than two. No d containing a prime <=w enters the residual (4). Neither the individual rough-d errors nor the actual `U` energy on low-bad rows need be controlled.

This is a genuine asymptotic weakening of the earlier single test. With the obvious unnormalized old actual test `T_old=sum_d lambda_d B_d`, nonnegativity gives `T_hi<=T_old`. Moreover

```
(T_hi-B_0 A_hi) - (T_old-B/G(R))
 = -sum_{actual B rows} a_x(u) U(N2)(1-I0) + (B/G(R)-B_0 A_hi)
 <= o(B K2(y)),                                        (5)
```

where the last model difference is o by (1),(2) and B_0~B K2(w). Thus the old sufficient one-sided comparison implies the new one up to an arbitrarily small shrink of its fixed margin. Conversely the new test can ignore arbitrary actual excess from the deleted low-bad rows, as is appropriate for the desired rough event. This is not an assertion that such excess occurs on our actual semiprime population; the optional finite law below illustrates why it need not be controlled by the new formulation.

## 3. A real conditional high-divisor law at the proven logarithmic scale

In addition to knowing B_0, for every fixed C we now have the following conditional distribution on the same actual low-rough semiprime population:

```
sum_{d<=L^C, P^-(d)>w} |C_d-B_0 g(d)| = o(B_0).          (6)
```

The claim is genuine relative L1 but only with o(1), not an arbitrary power of the logarithm as in the unconditioned formula. To prove it, choose any fixed sufficiently large even block depth h for the low mask <=w. Its upper and lower polynomials dominate/bracket I0 pointwise and have support `q<=w^{4h+2}`, coefficient absolute value at most one. Every rough d in (6) is coprime to every such q. The upper/lower masked d count is therefore bracketed by sums of `B_{dq}`. The complete modulus product dq is at most `L^{C+a(4h+2)}`. Moreover the split into low q and high d is unique, since their entire prime supports are disjoint. The already-proved R29 logarithmic distribution thus controls the sum of all absolute remainder terms by `O(B L^-15)`, with a fixed implied constant depending on C,a,h.

In the independent model the low block polynomials have expected values `K2(w)(1+O(e^-h))`. The additional d pin merely contributes g(d), by disjointness and independence. Hence summing the bracketed errors gives

```
sum_{d<=L^C,P^-(d)>w}|C_d-B K2(w)g(d)|
 << e^-h B K2(w) sum_{d<=L^C,P^-(d)>w}g(d) + O(B L^-15).
```

The crucial high-only harmonic sum is bounded:

```
sum_{d<=L^C,P^-(d)>w}g(d) <= prod_{w<p<=L^C}(1+g(p)) <<_{a,C} 1.
```

(If C<a there is only d=1.) This uses ordinary Mertens with the fixed logarithmic exponents. Thus there is no O(log L) normalization loss in this conditional comparison. The principal remainder divided by B_0 is o(1) since K2(w)~c/(a log L). First take x large with h fixed, then increase h, and use B_0~B K2(w) to replace the base main. This proves (6). It does not justify taking h growing like log L or extending d to fixed powers of x. It is an actual assertion on the same high semiprime rows after their genuine low-roughness conditioning, rather than assuming that conditioning preserves a model.

## 4. Optional strictness example on finite residue laws (NOT the actual factor population)

To see that (4) really can leave the old low-bad test uncontrolled, construct a finite CRT probability law on divisibility patterns, as in R30. All local unit-class patterns used below can be realized by CRT, but no constraint of being an actual N2 in (2x,4x] or of N1 being a semiprime is imposed. This distinction is essential.

Let `W0=exp(sqrt L)` and keep independent model g(p) for all primes p<=W0. Thus every fixed-log-power marginal has its exact model value. On the event I0=1, choose a prime p0 from `[exp(2 sqrt L),exp(3 sqrt L)]` with reciprocal probability as in R30, force it bad, and keep all other primes above W0 independent at their model densities. The total expected `I0 U` from these rows is at most the full independent-model expectation with that p0 forced bad, averaged over p0: positivity permits dropping the I0 conditioning event in that calculation. R30's exact cancellation gives `O(L^-3/2)=o(K2(y))`. Thus the new scalar upper test passes.

On I0=0, set all primes above W0 good, except on the event that the **only** bad prime <=W0 is p=5. That event has probability `g(5) prod_{5<p<=W0}(1-g(p)) asy L^-1/2`. It is a subevent of I0=0 for large x. On this event choose uniformly a set of `floor(log R)` distinct primes q in `[R/2,R]`, force them all bad, and keep all other primes above W0 good. There are many such primes by PNT. Every such q is greater than R/5, so the only divisor term e<=R containing any of these q in the upper polynomial is the singleton e=q. The exact formula gives `rho_q=-(1+o(1))/G(R)` uniformly (since R/q<=2, its restricted harmonic sum is exactly 1). Also rho_5 tends to -1, by the fixed-5 version of the same harmonic asymptotic with the 5 Euler factor removed. Therefore on this event the polynomial is

```
1+rho_5+sum_{chosen q}rho_q = -1/C_0+o(1),
```

and U is bounded below by a fixed positive number. The old full expectation is consequently >>L^-1/2, much larger than K2(y)~1/L. Thus the old scalar criterion fails while the new one passes. All fixed-log-power marginals are nevertheless exact as noted above.

These laws even retain the coarse pointwise upper bound on divisor marginals used in R30 for the old L1 implication. Indeed on the I0=1 branch the forced reciprocal-band membership contributes at most `g(d)(1+O(omega_band(d)))`; restricting to I0=1 cannot increase this unconditional upper. On the other branch all >W0 primes are absent except for the sampled q near R on the special event. A divisor d<=R^2 contains at most two such q for sufficiently large R. The probability that a specified j=1 or 2 of them are chosen is `O((L^2/R)^j)`, equivalently `O(L^{2j}/prod q)` in this band. The special event imposes only further restrictions on the independent lower primes, so the probability of the lower part of d need not be bounded by anything larger than its model marginal. This proves `Pr(d bad)<<L^C/d` for a fixed C, for the entire law. It is a counterexample to inferring the old test from the new one and coarse marginal information, **not** a claim about the actual integer population; the many forced q would exceed the actual integer-size budget, which is precisely why this model is only a logical strictness example.

The provable actual content of this note is instead (6), B_0's known main, and the fact (4) is a sufficient smaller-residual condition with the same near-two model scale. The only remaining fixed-power input in this high-sector route is the signed upper excess of the w-rough divisor quadratic on this actual low-rough semiprime subset. No proof of that input, or of twin-prime infinitude, is claimed.

## 5. Quantitative conditional version with a shorter low cutoff; arithmetic advantage of the longer cutoff

There are two useful choices of w, with distinct guarantees. If instead of w=L^a one chooses `w=c H` for fixed c>0 (H=log L), the whole low primorial is at most `exp((1+o(1))w)<=L^{2c}`. The low indicator now has an **exact full inclusion-exclusion** supported on this fixed log-power primorial, with no block approximation. For d>w-rough up to L^C, the complete product of d and such a low divisor is at most `L^{C+2c}` and splits uniquely into low/high primes. The R29 log distribution therefore yields directly

```
sum_{d<=L^C,P^-(d)>w}|C_d-B K2(w)g(d)| << B L^-15.
```

In particular B_0 differs from B K2(w) by at most this absolute error. Since `B_0 asy B/(log w)` and the remaining sum of g(d) is at most O(log L), the conditional distribution now has a genuine fixed-log-power saving, for example

```
sum_{d<=L^C,P^-(d)>w}|C_d-B_0 g(d)| << B_0 L^-14.
```

The model deletion estimate (1) remains true with even smaller `log w`. The shorter cutoff thus retains a stronger precise conditional log remainder, whereas w=L^a strips a larger range of known primes with only the o(B_0) conditional aggregate of Section 3. Both leave the same shape of fixed-power unknown. Do not combine the stronger rate of the short cutoff with the larger strip as if both were obtained simultaneously.

There is a separate arithmetic reason to prefer a sufficiently large fixed exponent a in the longer cutoff when using the R27 off-diagonal reduction. In the d-adaptive allocation, dyadic d~D has `k=dr`, `0<|r|<<L^{K+Cs}`, where K is chosen for the aggregate diagonal, allocation margins and branch-tail savings. If the true low indicator I0 is kept as a bounded exact factor inside Cauchy, it does not enlarge the diagonal or the absolute branch-tail sums. The coefficients lambda_d in the present Selberg test have absolute value at most `3^{omega(d)}`: the weighted Cauchy prefactor uses `sum_{d~D}|lambda_d| << D L^C`, and the diagonal at each v has additional multiplicity at most `sum_{d|v+2}3^{omega(d)} <= tau(v+2)^2`, still a fixed divisor moment. Hence the K needed for these bounds can be chosen independently of the subsequently fixed a. Taking `a>K+Cs+1` ensures that every all-high-prime squarefree d in the new test is coprime to r. For the exact coboundary congruence of R27 we then have, without any further approximation,

```
Q=2|k|d=2|r|d^2,    Q_d=d^2,    Q'=2|r|.
```

At each p|d call a CRT component of chi modulo p^2 wild if its restriction to the subgroup `1+p Z mod p^2` is nonprincipal, and let d_wild be the product of the wild primes. These primes are >3. The cube twist chi_d^{-3} on the designated long prime, from the exact z^{-3} coboundary, preserves each such nonprincipal restriction because the subgroup has prime order p. In the original comparison major-arc construction a rational center for theta comes from approximating k theta with denominator q1 bounded by a fixed logarithmic power `L^{C_arc}`. Its reduced denominator divides `|k| q1`, and the characters introduced by the rational-center expansion have conductors dividing that denominator. At p|d this allows a conductor exponent at most `1+v_p(q1)`. Consequently, a necessary condition for this additive-center character to principalize every wild component of the designated prime twist is

```
d_wild | q1.
```

In particular `d_wild>L^{C_arc}` rules out such principalization; if a>C_arc, even a single nontrivial wild component rules it out. Characters introduced by separating low divisibility tests supported entirely on primes <=w have conductors composed of those low primes and cannot directly cancel a high wild component. This is an exact simplification of the conductor cases, not a distribution theorem or an automatic relative norm gain. The prime polynomial in a surviving nonprincipal case could then use an appropriate stronger character estimate, such as the standard conditional Dirichlet-GRH estimate, if needed.

The order of choices in this last observation must not be overstated. The combinatorial K and Cs bounds above do not require expanding I0. A full analytic separation of the low mask in the retained **signed off-diagonal** is a further operation: its cost may affect the chosen comparison accuracy and therefore C_arc. We have not proved that a>C_arc can also be imposed without any circular dependence if that whole operation is done by a growing sieve expansion. The product condition d_wild|q1 remains valid with the actual C_arc, and the stricter conclusion for a>C_arc is conditional only on that ordering. In particular we do not silently discard the low mask from the signed off-diagonal or infer the needed relative bound. The shorter cutoff w=cH does not generally give gcd(d,r)=1 and has not been claimed to supply this conductor simplification. These are complementary options for attacking the remaining actual high-only scalar, not a proof of it.

Finally, once a particular retained off-diagonal is legally separated, the **bounded-conductor character modes in the exact coboundary expansion** are not a relative-normalization problem. For fixed B_* the number of characters modulo Q with primitive conductor at most L^{B_*} is `<< L^{2B_*}` (each primitive character induces at most one character modulo Q). Their coefficient mass is at most `L^C/d^2` since `Q=2|r|d^2` and `phi(Q)>>Q/log log Q`. Even the generic harmonic-pairing estimate at scale `Z~xD L^O(1)` with arbitrary fixed log saving therefore contributes `<< Z L^{-A+C}/d^2` for these modes. Summing the dyad D with `sum_{d~D}|lambda_d|<< D L^C` and all polylogarithmic r and separation costs is compatible with an arbitrary log saving at the adaptive aggregate scale. This is conditional on getting the indicated separated physical pairing, including its low-mask dependence; it does not assign that gain to the entire character sum.

For the remaining wild/tame classification, on one endpoint the designated ordinary prime has twist `chi_d^{-3}` from the coboundary, while the discrepancy-bearing m has twist `chi_r chi_d^{-2}` (up to simultaneous conjugation on orientation). A rational-center character xi multiplies both. If both resulting characters were principal, their quotient would force `chi_r chi_d` principal, hence chi itself principal by the CRT splitting. Thus each nontrivial mode has at least one nonprincipal large-factor character in this comparison calculation. With a proxy giving suitable power-saving nonprincipal discrepancy and the corresponding GRH prime-slot bound this can simplify the *comparison major arcs*. Tame-only characters modulo d^2 themselves carry normalized mass 1/d (before extra restrictions), which is one reciprocal factor, not the required two, and the generic residual bound is not a substitute for their actual relative correlation. Likewise this comparison-mode observation has no power-saving implication for the physical residual pairing of the high-conductor modes. The same actual high-only scalar in (4) is still missing.
