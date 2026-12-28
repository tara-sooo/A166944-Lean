# R30: one explicit switched upper test, its strict weakening, and actual thinning leakage

Let B be the **actual high semiprime cohort** of R29 `PARITY_HIGH_SEMIPRIME_SWITCHED_LEVEL.md`: the original nonnegative #011 weight on u for which N1=2u+1 is the product of two true primes with smaller factor in a fixed high compact exponent interval `[alpha,beta]`, `1/3<=alpha<beta<=1/2-kappa`. Put N2=2u+3, L=log x, and `B_d=sum_{u in cohort,d|N2}a_x(u)` for squarefree d coprime to 6 (B=B_1). R29 proved its actual unmasked main and, for every fixed C, the actual relative distribution

```
sum_{d<=L^C} |B_d-B g(d)| << B L^{-15},
g(d)=prod_{p|d} g(p),   g(p)=1/(p-2) for p>=5.                      (1)
```

Here all divisor sums use squarefree integers with prime factors >=5. The missing distribution was at a fixed positive-power level. This note reduces the needed high-sector condition to a **single explicit quadratic test**, proves a strict logical separation from all-divisor L1 and from (1) alone, and checks when thin residue-class supports do or do not retain the target. The finite CRT countermodels below are deliberately distinguished from the actual semiprime population. No new positive-power distribution or twin-prime lower bound is claimed.

## 1. An explicit Selberg upper polynomial and its single actual comparison

Fix small `0<b<1/2` and `y=R=x^b`, ignoring integer endpoints when harmless. Define

```
K2(y)=prod_{5<=p<=y}(1-g(p)),
h(d)=prod_{p|d} g(p)/(1-g(p)) = prod_{p|d} 1/(p-3),
G(R)=sum_{d<=R} h(d),
G_e(T)=sum_{d<=T,(d,e)=1} h(d).
```

Since e<=R, every prime factor automatically lies below the sieve cutoff. Let

```
rho_e=mu(e) h(e)/g(e) * G_e(R/e)/G(R),     (squarefree e<=R),
rho_e=0 otherwise.
```

Then rho_1=1 and `|rho_e|<=1`: for every `d<=R/e` coprime to e, all divisors of e may be multiplied into d without exceeding R, so `G(R)>=G_e(R/e) prod_{p|e}(1+h(p))=G_e(R/e) h(e)/g(e)`. Define the nonnegative upper test

```
U(N2) = (sum_{e|N2} rho_e)^2 = sum_{d<=R^2} lambda_d 1_{d|N2},
lambda_d = sum_{[e,f]=d} rho_e rho_f.                               (2)
```

If N2 is y-rough then U=1 (it is coprime to 6 on our cohort). On every other row U>=0, so U majorizes the roughness indicator. All its modulus support is at most `y^2=x^{2b}`. The coefficients in (2) are signed, despite the nonnegative whole test.

For an independent Bernoulli model with bad densities g(p), the quadratic expectation is exactly `1/G(R)`. Here is a direct proof, including the optimality in this quadratic class. For any rho supported at squarefree e<=R put

```
Y_r=sum_{e<=R,r|e} rho_e g(e).
```

Since `g([e,f])=g(e)g(f) sum_{r|(e,f)}1/h(r)`, the model quadratic expectation equals `sum_{r<=R}Y_r^2/h(r)`. The constraint rho_1=1 is `sum_r mu(r)Y_r=1`. Cauchy's inequality now gives a minimum 1/G(R), attained at `Y_r=mu(r)h(r)/G(R)`. Finite divisibility inversion gives precisely the coefficients above. This derivation needs no assertion about the actual semiprime counts.

For clarity the model leading constant is also explicit. Extend h by zero on the other integers, and write it as a multiplicative convolution of `n -> 1/n` with a sequence c. Its local series has `c(p)=h(p)-1/p=O(p^-2)`, `c(p^2)=-h(p)/p=O(p^-2)` for p>=5, and c(p)=-1/p for p=2,3, all remaining local coefficients zero. Thus `sum |c(d)| d^eta<infinity` for some fixed eta>0. The harmonic partial sum yields

```
G(R)=C_0 log R+O(1),
C_0=prod_p (1-1/p)(1-g(p))^{-1}>0,
```

where g(2)=g(3)=0 for this product. Ordinary Mertens and the same convergent correction product give `K2(y)~exp(-gamma_E)/(C_0 log y)`. Taking R=y, the model expectation is

```
1/G(R) = (exp(gamma_E)+o(1)) K2(y).                               (3)
```

This is the standard s=2 upper-sieve factor, here with a fully specified test and finite support.

Define the two real positive-semidefinite matrices indexed by squarefree e,f<=R:

```
M_B(e,f)=B_[e,f]/B,
M_g(e,f)=g([e,f]).
```

They are Gram matrices of divisor indicator vectors in the actual and model populations. A sufficient, strictly weaker input than a full switched L1 distribution is the **one-sided scalar** comparison

```
( rho^T (M_B-M_g) rho )_+ <= (2-exp(gamma_E)-eta) K2(y),             (4)
```

for one fixed `0<eta<2-exp(gamma_E)`. If this is proved then (2),(3) give

```
sum_{u in actual high semiprime cohort, P^-(N2)>y} a_x(u)
 <= (2-eta+o(1)) B K2(y).                                         (5)
```

Equivalently (4) pays just the positive part of `sum_d lambda_d (B_d-Bg(d))/B`; negative errors in that specific signed sum cost nothing. To check that the usual full unweighted L1 distribution at level R^2 would indeed imply the weak comparison (4), note `|lambda_d|<=3^{omega(d)}` from (2) (each prime of the lcm can belong to e only, f only, or both). The actual rows obey the coarse pointwise bound `B_d<<L^{C_0}(x/d+1)<<B L^{C_1}/d` for d<=R^2<x, from the candidate supremum and the already-known `B>>x L^{-C_A-1}`. Also `g(d)<<L^2/d` by Mertens. Split the signed sum according as `3^{omega(d)}<=L^K` or not. In the former range a full L1 saving of sufficiently large fixed exponent A pays L^K. In the latter, `3^{omega(d)}<=L^{-K}9^{omega(d)}` and the pointwise bound gives a total normalized contribution at most `L^{C_1-K} sum_{d<=R^2}9^{omega(d)}/d << L^{C_1+9-K}`. Choose K large and then A large, so both parts are o(1/L), hence o(K2(y)). Thus the earlier full switched L1 hypothesis (with a sufficiently large fixed log saving) really does imply (4) on the actual population. The construction below proves strict weakness even for abstract residue laws retaining the same type of coarse pointwise upper bound.

The actual total B has already been proved in R29, in units of `S X_A/L`, to have the high-semiprime integral at most log 2. Thus (5) is enough for the relaxed high-sector subtraction, leaving a positive fraction of the original coefficient-one extraction margin (with low/middle and balanced errors treated separately). This does not require an absolute error bound for any individual d or for a second coefficient family. No actual proof of (4) at y=x^b is available. In particular the small-modulus (1) and the unmasked main do not prove (4); the following two tests demonstrate this sharply at the finite residue-law level.

## 2. Two exact low-marginal countermodels for the same quadratic test

Consider the finite set of primes `5<=p<=y` with Bernoulli bad indicators I_p. These can be represented as CRT probability laws on local residue classes of u: for I_p=1 choose the unit class making N2=0; for I_p=0 choose any unit class where N1,N2 are both nonzero, which exists for p>=5. In every case N1 is a unit mod p. At 2,3 use a fixed admissible unit residue. CRT realizes every pattern of these finite tests, and arbitrary distributions over the patterns define finite probability laws. **These are not assertions about their realization at the actual physical dyad x, or about true semiprime N1 values.** They test mathematical implications of the marginal information and the proposed scalar condition.

### (a) A law satisfying the weak test but failing the full distribution

Let the actual-prime band `P0={p prime: exp(sqrt L)<=p<=exp(2 sqrt L)}` lie inside the cutoff y for all large x. Its reciprocal mass S0 is `log 2+o(1)`. Choose p0 randomly in P0 with probabilities `w_p=(1/p)/S0`; condition on its choice by forcing `I_p0=1` and preserving independent Bernoulli densities g(p) for every other prime. Every fixed-log-power divisor marginal agrees **exactly** with g since such a divisor cannot contain p0. Its general divisor marginal is

```
g(d) [ 1 + sum_{p in P0,p|d} w_p (1/g(p)-1) ].
```

This is still `<< g(d)(1+omega_P0(d)) << L^C/d` on d<=R^2, because each correction w_p(1/g(p)-1) is uniformly bounded, and a divisor at most R^2 contains O(sqrt L) primes from P0. Thus the coarse pointwise upper bound used for the actual population's full-L1 implication is satisfied by this countermodel too. But summing just over p in P0 gives total L1 discrepancy `sum_{p in P0} w_p(1-g(p))=1+o(1)`. Every fixed positive-power level contains this whole band eventually, and its full L1 distribution therefore fails a power-log-saving remainder.

Nevertheless the single upper test (4) is excellent. For the optimal rho of Section 1, conditional on the chosen I_p0=1 and with r coprime to p0, the diagonal variables on the remaining prime space become

```
Y'_r=Y_r + (1/g(p0)-1)Y_{p0 r}
     =Y_r + Y_{p0 r}/h(p0),
```

with Y_{p0r}=0 if p0r>R. Indeed in the conditional divisor polynomial the coefficient at e coprime to p0 is `rho_e+rho_{p0 e}` (out-of-range terms zero), giving this identity on summing over multiples of r. For p0r<=R the two terms cancel exactly by `Y_{p0r}= -mu(r) h(p0)h(r)/G(R)`. Thus the conditional model energy is precisely

```
E[U | I_p0=1] = (1/G(R)^2) sum_{R/p0<r<=R,(r,p0)=1} h(r)
               <= O((1+log p0)/(log R)^2) = o(K2(y)).              (6)
```

The bound uses G(T)=C0 log T+O(1) uniformly, and log p0 is between sqrt L and 2 sqrt L. Therefore averaging (6) with the probabilities w_p retains the same bound. The signed excess in (4) is negative and its positive part zero, although the full L1 distribution is badly false. This is a strict weakening even among laws which agree with **all fixed-log-power marginals**, not merely a formal statement that one scalar has fewer terms than a norm. Full roughness is of course zero under this forced-bad law; (6) shows that the actual nonnegative quadratic upper test itself has the required small expectation, not just that its target event is absent.

### (b) The same low marginals do not imply the upper comparison

Conversely take `w=exp(sqrt L)`. Keep independent g(p) at p<=w, and set every I_p=0 for w<p<=y. All fixed-log-power marginals are again exactly g, and all other divisor probabilities are either their model values or zero, so the same coarse pointwise upper bound holds. But the full y-rough event now has probability K2(w), and `U>=1` on that event. Since `K2(w)/K2(y)~(log y)/(log w)~b sqrt L` tends to infinity, this law violates (4) dramatically. Thus the log-level information, even exact for every fixed C, does not imply the necessary relative upper comparison. This is only a marginal-information obstruction, not a counterexample to the conjectured actual B distribution.

## 3. Thin prime supports: an actual logarithmic-level leakage law

There is also a rigorous same-population statement showing why a fixed-density thin class alone does not replace the full mask. Fix `w=L^a` with any fixed a>0, and for **any** subset T of primes 5<=p<=w (T may vary with x), let B_T be the actual weight within the original high-semiprime B population of those rows having no N2 prime factor in T. Then (1) proves

```
B_T = (1+o(1)) B K_T,    K_T=prod_{p in T}(1-g(p)),                 (7)
```

uniformly over every such T. Indeed, apply the block upper and lower sieve of #011 Lemma 8.1 on just the designated set T, with any fixed sufficiently large even depth h. Its support is at most w^{4h+2}, one of the fixed log-power ranges covered by (1). The density bounds are uniform in the subset, and `K_T>=K2(w) >> 1/log L`, so its remainder `B L^-15` is uniformly negligible relative to the model. The product error is O(e^-h) uniformly in T. For each arbitrarily small tolerance fix h first, pass to large x, and then increase h. This proves the full uniform relative statement (7). It is an actual weighted count on the already proved semiprime population.

Let B_full be the same population's full w-roughness count. It follows from (7) that

```
B_T/B_full = (1+o(1)) prod_{5<=p<=w,p notin T}(1-g(p))^{-1}.        (8)
```

The logarithm of the product is `sum_{omitted p}1/p+O(1)`. Whenever the omitted harmonic mass tends to infinity, the ratio diverges, and the relative fraction of T-surviving actual rows that also satisfy the full mask tends to zero. In particular if T consists of primes from a fixed union of reduced classes of natural prime density delta<1, ordinary prime-class Mertens gives ratio of order `(log w)^{1-delta}`. These are real same-B false positives of testing only the chosen prime classes, at the proven logarithmic level; no actual analogous power-level distribution is being assumed here.

At the proposed target `y=x^b`, suppose one restricts the sieve support to a fixed-density class union C (density delta<1) of primes <=y and, even favorably, all other small primes up to w=L^a. Any nonnegative polynomial upper test whose divisibility variables are restricted to that set has value at least one when none of its designated primes divide N2: that input pattern also occurs in the full y-rough event and the test cannot distinguish it. Hence in the independent model its expectation is at least the designated-prime survival mass

```
K_C(y) K_{outside C}(w) asy L^{-delta} (log L)^{-(1-delta)}.
```

Relative to full K2(y)=asy L^{-1}, this grows like `(L/log L)^{1-delta}`. A positive-excess-only comparison to that thinned model (even with zero positive error) therefore cannot pay a factor-two upper bound of the required scale. One would instead need a very large **negative** deviation from the thinned model, which is a different new arithmetic assertion. More generally the omitted harmonic mass must be bounded to keep the two model scales comparable. In particular the R26 near-unit-log-block construction for a *thin* prime class cannot simply be reused as a full-roughness upper polynomial at this smaller scale.

## 4. Prime forcing with a cyclic class needs full support, not just its roughness

In R26 the class C consists of the primes in one fixed primitive-root class a modulo a large fixed prime M, of order m=M-1. The exact implication `Omega(N2)=1 (mod m)` uses *every* prime factor of N2 lying in C as well as `N2=a (mod M)`. Together with C-roughness at `x^{rho}` for `rho>1/(m+1)`, this forces primality on the stated window. We may not infer the full-support condition from a congruence or a C-only roughness mask.

There is an explicit ordinary-integer counterexample to that discarded hypothesis. For a>1 primitive modulo M, fix a true prime r0 equal to 1 modulo `lcm(12,M)`; it is outside C. Choose the large true prime p in the fixed CRT class `p=a (mod M), p=1 (mod 12)` and range `(x/r0,2x/r0]`; PNT in this fixed progression supplies it for all large x. Then N2=r0 p is composite, satisfies `N2=a (mod M)` and `N2=1 (mod 12)`, and has no C-prime factor below `x^rho` for any fixed rho<1, since its only C-prime factor p is of order x. The corresponding integer u=(N2-3)/2 is odd and coprime to 3. Thus even the basic neighboring-center congruences do not rescue prime forcing. This example is not claimed to have the exact #011 smooth predecessor weight or actual high-semiprime N1 condition; it refutes only the proposed algebraic implication without full C support. To exploit R26 in the actual problem one must first supply that additional weighted population and its corresponding distribution, rather than manufacturing it from a thin modulus restriction.

## Conclusion

The positive signed Rayleigh excess (4) at the single explicit model-optimal upper polynomial is sufficient and is strictly weaker than a full positive-power switched L1 estimate. Its logarithmic-level analogues and the uniform leakage law (7) do hold on the actual high-semiprime population. The finite CRT examples show why neither all those logarithmic marginals nor an unmodified generic model norm forces (4) at a power level. Thinning the prime supports loses the required full-roughness scale (or, under the R26 cyclic alternative, loses the full prime-support premise). The actual quadratic upper comparison at a positive-power cutoff is still an open input in this line of research; no proof of twin-prime infinitude is obtained.
