# R35 supplement: low-frequency separation of the retained coefficients at the actual quadratic scale

This improves one limitation of `PARITY_MACRO_TRIM_FACTOR_SPLIT.md`. Its exact sharp integer inequalities admitted Mellin separation, but initially at power-sized frequencies. Here the R32 **actual pointwise** bound on the genuine high-semiprime, low-rough B0 cohort permits the coefficient cutoffs to be smoothed at a fixed-log-power precision with arbitrarily small actual quadratic error. Thus the fragment factorization can use only fixed-log-power Mellin times, without asserting full well-factorability or controlling the residual prime correlation.

Notation is unchanged: `R=x^b` with fixed `2b<1/10`, w=L^a, `g(p)=1/(p-2)`, `h(p)=1/(p-3)`, `G(R) asy L`, and the R34 retained squarefree indices e<=R, P^-(e)>w, macro part e_M<=R^{1-delta}. The actual pointwise theorem is `C_d/B0 << g(d)` for every squarefree w-rough `d<=x^{1/10}`. The independent high-prime model has divisor probabilities exactly g(d). Both populations can therefore be used in the bounds below. All desired log exponents are fixed before letting x grow.

## 1. Smoothing the two auxiliary-product cutoffs in the actual Selberg coefficients

Recall that each retained coefficient is exactly

```
rho_e = mu(e) k_0(e) / G(R) * sum_{j<=R/e,(j,e)=1} h(j),
k_0(e)=h(e)/g(e).
```

For `Delta=L^{-A}` with fixed A to be chosen, take a smooth real function F of the log-product variable, equal to one on `[0,log R-Delta]`, zero for `t>=log R`, with `0<=F<=1`, a transition of width Delta, and a fixed lower cutoff below zero (irrelevant on positive integer products). Its fixed-order derivatives obey the usual `O_j(Delta^{1-j})` L1 bounds; its own L1 norm is O(L). Define smoothed coefficients on **the same retained index set** by

```
rho~_e = mu(e) k_0(e)/G(R) * sum_{j<=R,(j,e)=1} h(j) F(log(ej)),
```

and zero otherwise. They have the same sign as rho_e and smaller absolute value. The retained macro cutoff itself is not smoothed. We can keep rho_1=1 exactly by correcting its single scalar if desired (the argument below covers that correction too). Let `Delta_e=rho~_e-rho_e`.

For every fixed D_0, by choosing A sufficiently large in terms of D_0 and the fixed geometric parameters, the following actual/model mean-square estimate holds:

```
E_{B0}|sum_{e|N2} Delta_e|^2 << L^{-D_0},
E_{g|lowrough}|sum_{e|N2} Delta_e|^2 << L^{-D_0}.                    (1)
```

Here and below the high independent model is conditioned on the low roughness as before, so its remaining divisor marginals are g. The coefficients and divisors are all w-rough. To prove (1), for any coefficient vector a_e supported there with e<=R, R32's actual pointwise bound and ordinary independence give in both cases

```
 E |sum_{e|N2} a_e|^2 << sum_{e,f<=R} |a_e a_f| g([e,f]),            (2)
```

since [e,f]<=R^2<x^{1/10}. This is an absolute bound on an **approximation error**, not an attempted replacement of the main signed quadratic by its absolute coefficients.

First choose a fixed M large in terms of the desired saving, and separate those e with T=R/e>=L^M. The difference in the h-sum defining Delta_e is supported on the short interval `T exp(-Delta)<j<=T`. The elementary local product bound `j h(j)<< (log(2j))^C` follows from its factors `(1-3/p)^-1` and Mertens (the fixed small primes are harmless). Likewise `k_0(e)<<L^C` (indeed bounded for this w-rough range). There are O(Delta T+1) possible integers j in that interval, hence

```
|Delta_e| << L^C (Delta + 1/T) <= L^C(Delta+L^{-M}).                (3)
```

We absorb the factor G(R)^-1 into the bound. For the square of the sum over these e, (2) and the simple Euler bound

```
sum_{e,f<=R}g([e,f]) <= prod_{w<p<=R}(1+3g(p)) << L^C
```

prove arbitrary logarithmic savings by choosing M large and then A larger.

For the complementary e with T<L^M, any nonzero approximation error requires an integer j<=L^M and

```
                    R exp(-Delta)/j < e <= R/j.                    (4)
```

Thus the exceptional set E is a union of at most L^M short relative intervals, all of whose e are at a fixed positive power of x (up to log factors). For this set use the trivial |Delta_e|<=1. For fixed e the lcm harmonic sum satisfies

```
sum_{f<=R} g([e,f]) <= g(e) tau(e) sum_{t<=R} g(t) << L^C g(e)tau(e).
```

Indeed partition f according to (f,e), then drop the corresponding coprimality restriction for the residual t. In a relative interval (4) of scale X=R/j and length O(Delta X+1), we have `g(e)<<L^C/X` and the ordinary fixed divisor moment `sum_{e~X}tau(e)^2<<X L^C`. Cauchy therefore gives

```
sum_{e in (4)}g(e)tau(e) << L^C sqrt(Delta),                        (5)
```

using Delta X>>1 for all j<=L^M once x is large. Inserting (5) for all L^M intervals in (2), and allowing f to run through the whole original support, gives energy `<<L^{C+M} sqrt(Delta)`. Choose A sufficiently large after M. This completes (1), without using any actual small-prime divisor distribution beyond the R32 pointwise upper.

In fact the estimates just proved give a stronger absolute weighted coefficient-error statement: in the first range use the uniform (3), and in the exceptional range keep the sum over **all** f<=R as already done in (5). Thus

```
 sum_{e,f<=R} |Delta_e| g([e,f]) << L^{-D_0}.
```

Since both rho and rho~ have absolute value <=1, their lcm coefficients obey `sum_d |lambda_d-lambda~_d| g(d)<<L^{-D_0}` as well. By the actual pointwise bound this same arbitrary-log absolute error holds after *any* restriction of the d sum, notably the near-top range used for the fragment split. This avoids relying on a cancellation of the full quadratic when only a partial lcm coefficient range is being approximated.

This approximation is strong enough to remove the power-frequency obstruction in the earlier factorization. The Fourier kernel of the smooth log cutoff has frequencies bounded by a fixed logarithmic power after truncation with arbitrary log precision. Its L1 cost is a fixed log power (in fact O(log L) with the usual first/second derivative bound). More explicitly higher integration by parts and Delta=L^-A give any required fixed logarithmic tail saving at |t|>L^{A+C'}, for a suitable fixed C' and derivative order. Thus the separated factors `F(log(u E_s E_t))` and `F(log(v F_s F_t))` in the auxiliary G-expansion no longer require power-sized Mellin variables. Uniformity of original #011 low-time discrepancy can potentially be used at the enlarged fixed log exponent, chosen after the needed precision. This statement does not control the actual residual graph pairing.

Both actual and model norms of the original and smoothed signed divisor sums are at worst fixed log powers by (2), since their coefficients have absolute value at most one. Cauchy and (1), with D_0 initially sufficiently large, therefore show that their quadratic test energies differ unconditionally by an arbitrarily small prescribed inverse log power, in particular `o(K_hi)` where `K_hi asy H/L`. There is no hidden conditional bound on the unknown test energy in this approximation step. One may thus require a factor-two margin for the smoothed quadratic and use it for the original truncated valid test, or conversely, up to its negligible error.

## 2. Smooth the cross-fragment ordering without introducing extra decompositions

Use the canonical greedy split d=s t in the near-top range of the preceding note: s consists of a prefix of the small primes, stopped on reaching R^xi, so in addition to its one-sided size constraints it requires `P^+(s)<P^-(t)`. The former constraints depend on s alone and can be kept exact; the macro cutoff depends on the appropriate t-partitions alone and is also kept exact. The only remaining fragment-coupling comparison is this ordering. Instead of an exact integer-resolution Fourier threshold, use a one-sided smooth function of `log(P^+(s)/P^-(t))` which is one when the log ratio is at most -Delta, zero when it is nonnegative, and lies between zero and one in the transition. It is bounded above by the exact ordering indicator. Consequently **no extra noncanonical split is ever introduced**; at most the one canonical split is downweighted. At its Fourier level this is the separable product of powers of P^+(s) and P^-(t), with the same fixed-log frequency/variation control as in Section 1. We are in the near-top range so t is not 1. The realized log ratio belongs to [−2 log R,2 log R]; multiply the one-sided interpolant by a fixed-width smooth left cutoff strictly below that interval to make its Fourier L1 norm finite, without changing any realized value.

The error occurs only if two distinct prime factors p<q of d are in the close range `q<=p exp(Delta)`, with p=P^+(s), q=P^-(t). Necessarily `Delta p>>1` (use the integer gap q-p>=1), so even counting all integers in the short interval gives an upper bound `O(Delta p)` for their number. Hence

```
sum_{p} (1/p) sum_{p<q<=p exp(Delta), q prime}1/q << Delta log log(R^2) << Delta H,
```

with p,q in the possible divisor range. Here terms with Delta p too small are empty; no short-interval PNT is assumed. In the same near-top coefficient sum (exact for the smoothed rho above), `|lambda~_d|<=3^{omega(d)}`. Using the real pointwise R32 estimate for d<=R^2, the absolute actual energy error of this ordering approximation is bounded by a constant times

```
sum_{d<=R^2, contains a close prime pair} 3^{omega(d)}g(d)
 <= C prod_{w<p<=R^2}(1+3g(p))
           * sum_{close p,q} g(p)g(q)
 << L^C Delta H.                                                   (6)
```

Exactly the same bound holds in the independent model. This is arbitrarily log-small for A large. Thus smoothing this inequality does not accidentally sum multiple greedy fragments, and has directly controlled effect on the **actual signed quadratic** after the lcm expansion, not merely on a model integral.

If the near-top filter `d>R^{2-nu}` is itself separated by Mellin inversion, its one-sided relative smoothing has error supported on one short interval at that positive-power scale. Using `|lambda~_d|<=3^{omega(d)}`, the actual pointwise bound, and the fixed second moment of the divisor weight in the containing dyad, the same estimate as (5) is `O(L^C sqrt(Delta))`. This pays that final cutoff as well. One can alternatively keep the near-top restriction external.

## 3. Consequence and limitation

The R35 coefficient splitting can consequently be implemented, up to arbitrarily small inverse-log **actual and model** error on its relevant quadratic scale, as a log-variation sum/integral of product factors on the canonical small fragment and its complementary fragment with all new Mellin frequencies bounded by fixed logarithmic powers. In Section 1 we first smoothed the actual Selberg coefficients themselves, retaining their signs and controlling the squared approximation error, not each modulus's error independently. In Section 2 we used the fixed-power real pointwise bound to control the sparse near-threshold lcm terms, including the hard ordering. Thus the earlier power-sized frequency obstacle is not necessary for this approximate factorization. It is still not a standard well-factorability theorem: the product factors depend on auxiliary indices and Mellin parameters, have divisor-power coefficient bounds, and live on a particular canonical split with a single prescribed range, not every arbitrary split of the full level.

In particular the fragment prime-polynomial large-sieve estimates of the preceding note now have a route to application at these new low frequencies (subject to their stated common-coefficient and conductor restrictions). This improvement does not manufacture the reciprocal-square saving for the actual physical graph residual, nor prove the full positive signed comparison. The actual fixed-power switched upper and twin-prime infinitude remain unproved.
