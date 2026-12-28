# R29: a near-exact small-least-prime subtraction for the fixed-power second mask

This is on the original actual parity-selecting candidate `a_x(u)=A(u)Psi(u/x)`, `X_A=sum a_x(u)`, of OpenAI, *Prime Predecessors with an Even Number of Prime Factors* (September 17, 2026, primary §5–8), with `N1=2u+1`, `N2=2u+3`, `L=log x`. The external inputs are Theorem 7.1 (with its unit-class/multiplicity extension already proved in R27 `PARITY_TWOPOINT_LOG_ROUGH_TRANSFER.md`), Lemma 8.1 and the ordinary nature of the density functions in Lemma 8.2. The R28 `PARITY_POWER_ROUGH_BALANCED_DIRECT.md` is used only for the final balanced removal. There is no masked Type II estimate assumed in the small-least-prime calculation.

## 1. Precise statement

Fix `vartheta` strictly between 0 and 1/2. Choose a sufficiently small fixed positive epsilon in terms of vartheta, and take fixed parameters `0<b<=b1<epsilon`, `y=x^b`. (For combination with R28 also take b no larger than its fixed rho.) Define `V1(z)=prod_{3<=ell<=z, ell prime}(1-1/(ell-1))`, `S=2 prod_{ell>=3}(1-1/(ell-1)^2)` as in (8.3), and `K2(y)=prod_{5<=ell<=y}(1-1/(ell-2))` as in R28. Let gamma_E denote Euler's constant. Then for an absolute positive c depending at most on the fixed vartheta and the block-sieve constants,

```
C_small := sum_{x^b1 < P^-(N1) <= x^epsilon, P^-(N2)>y} a_x(u)
  = (S X_A K2(y)/L)
      [ e^{-gamma_E}(1/b1-1/epsilon) + O(e^{-c/epsilon}) + o(1) ].       (1)
```

The error displayed as `O(e^{-c/epsilon})` has no inverse power of b1, even when the latter is chosen much smaller than epsilon. The little-oh permits its constants/thresholds to depend on all fixed parameters. All rows counted in (1) are composite N1 (since N1~x). Thus (1) is a direct *same-physical-cohort* two-neighbor version of the small portion of the unbalanced subtraction, not just a marginal least-factor density.

Equivalently (1) can be written using the actual density `D_gamma(w)` of (8.8) as

```
C_small = (S X_A K2(y)/L)
     [ D_b1(1)-D_epsilon(1) + O(e^{-c/epsilon}/epsilon) + o(1) ].      (2)
```

This second form makes the relation to the original Buchstab coefficient exact up to the explicitly stated exponentially small fixed-epsilon error.

## 2. The weighted unit-class distribution being used

For squarefree odd q and a unit class c mod q, put

```
r(q,c)=sum_{u=c mod q}a_x(u)-X_A/phi(q).
```

The R27 extension of original (7.1) proved, for every fixed D,

```
sum_{q<=x^vartheta, q odd squarefree} tau(q) max_{(c,q)=1}|r(q,c)|
   << x L^{-D}+X_A L^{-17}.                                   (3)
```

Briefly, the original proof bounds the character sums in absolute value, independently of c; on primitive-conductor f dyads insert `tau(f)<<_eta f^eta`, with eta small enough for the fixed vartheta<1/2 and the positive-power factor-size margins. The complementary h sum of `tau(h)/phi(h)` is `O(L^2)`, by Euler products. Small primitive conductors pay this and their logarithmic count via arbitrary Siegel–Walfisz savings of the original Q0 prime slot. The principal correction is at most `X_A L^2 max_u sum_{ell|u}2/(ell-1) << X_A L^{-17}` since all prime factors of supported u are >=L^20. This is (3) and requires no model of the actual prime values N1 or N2. We will use (3) exactly once for the entire pinned-prime sum, not apply an asymptotic independently and pay a polynomial number of errors.

## 3. Counting each actual least-prime pin and summing without a b1 loss

For a prime n with `x^b1<n<=x^epsilon`, set `gamma_n=log n/L`. Its being the least prime of N1 is exactly the condition

```
n|N1,   no prime ell<n divides N1.
```

The strict inequality allows repeated occurrences of n in N1, as necessary. Since `y<=x^b1<n`, every remaining local bad condition is at a prime ell<n. Pin n by the single unit class `u=-1/2 mod n`; for ell<n use the joint bad condition `ell|N1` and, if ell<=y, also `ell|N2`. At ell=3 the N2 condition is automatically impossible because u is a unit mod3. At ell>=5 its two zero classes are different units, so the conditional local bad density is respectively `1/(ell-1)` or `2/(ell-1)` in the independent unit-class model, independently of the n pin. Their maximum is 1/2 and their density sums on the intervals used by the block lemma are uniformly bounded. The base pin has mass `X_A/(n-1)`; the model sieve product is precisely `V1(n^-) K2(y)`, where `V1(n^-)` omits the prime n itself.

The useful choice is a **varying block depth** as a function of the actual pinned prime, not a single depth for the entire interval:

```
h_n=2 floor(vartheta/(16 gamma_n)).
```

For epsilon sufficiently small these are all sufficiently large even integers for the two-sided block sieve. Its polynomial support for this n is contained in `d_s<=n^{4h_n+2}`. The complete modulus is Q=n d_s, so

```
log Q/L <= (4h_n+3) gamma_n <= vartheta/2+3 epsilon < vartheta.
```

The polynomial coefficients have absolute value at most one. Every prime divisor of d_s is strictly less than n (recall y<n), so n is **the unique largest prime divisor** of Q. Consequently after summation over all n, each squarefree Q appears from only the unique possible n and d_s. A nonzero expanded joint bad condition specifies at most two unit classes at each of the other primes; hence all expansion multiplicities are bounded by tau(Q). This holds also for the upper and lower block polynomials of the varying h_n, since no extra n choices are introduced by varying that depth. Therefore (3) handles the entire summed lower and upper error in one step. Taking D sufficiently large and using `X_A>>x/L^{C_A}`, this error is `o(X_A K2(y)/L)` because `K2(y) asy 1/(bL)` for fixed b.

The two block main terms bracket the desired count for each n, with relative error `O(e^{-h_n})=O(e^{-c/gamma_n})`. Accordingly the total model is

```
X_A K2(y) sum_{x^b1<n<=x^epsilon}
   V1(n^-)/(n-1) * (1+O(e^{-c/gamma_n})),                 (4)
```

where the sum is over primes. The Mertens identity of (8.4) gives `V1(n^-)=S e^{-gamma_E}/log n * (1+o(1))` uniformly for the fixed interval in question. Prime number theorem and partial summation now give

```
sum_{x^b1<n<=x^epsilon} 1/((n-1) log n)
 = (1/L)(1/b1-1/epsilon)+o(1/L).
```

For the error factor, the same weighted prime sum is bounded by a fixed multiple of

```
(1/L) int_{b1}^epsilon exp(-c/t) dt/t^2 + o(1/L)
 <= (1/(c L)) exp(-c/epsilon) + o(1/L).                   (5)
```

For example, partial summation with the fixed smooth weight on `[b1,epsilon]` justifies the integral, followed by `v=1/t`. Constants in its displayed leading exponential bound need not depend on b1 (the prime-limit thresholds can). A single depth based on epsilon would instead have given a useless error of order `e^{-c/epsilon}/b1` when b1 is subsequently made very small. Equations (3)–(5) prove the actual count (1).

For completeness, the identity linking (1) and (2) follows from the finite Buchstab convolution sum (8.8). Write `f_gamma(t)=1_{t>=gamma}/t` for positive t; on any compact gamma interval away from zero, `D_gamma(w)=sum_{j>=1} f_gamma^{*j}(w)/j!` is a locally finite convolution sum. Differentiate with respect to gamma at w=1 away from the finitely many thresholds: the derivative is `-D_gamma(1-gamma)/gamma`, since differentiation of each of its j identical factors inserts the boundary measure `-delta_gamma/gamma` and cancels j in the factorial. Equivalently differentiate the symmetric simplex integrals at their lower boundaries. The threshold values are continuous, so integration gives exactly

```
int_{b1}^epsilon D_t(1-t) dt/t = D_b1(1)-D_epsilon(1).
```

For clarity, (8.11) states only the upper estimate on D_t(1). The matching lower estimate needed for the harmless rewrite (2) can be obtained from ordinary integers as follows. For fixed t>0, count `x<v<=2x` with least prime factor greater than `x^t`. In each possible fixed number j of prime factors, the ordered prime-product count divided by j! gives the density term `f_t^{*j}(1)/j!` times x/L. To see the normalization, sum over the first j−1 primes, apply PNT in the interval `(x/r,2x/r]` for the last prime (r is their product), obtaining `x/(r L(1-log r/L))`, and use the prime reciprocal-sum integrals on the log scales of these j−1 primes. The boundary where `log r/L=1−t+O(1/L)` is handled by restricting away from it by a fixed delta and then sending delta to zero, using the bounded reciprocal integrands on t_i>=t and the PNT upper bound. Repeated prime factors cause at most `O(x/x^t+sqrt x)` exceptional v, negligible on x/L even after a fixed j! multiplicity. There are finitely many j for fixed t, so the total ordinary dyadic asymptotic is `x D_t(1)/L+o(x/L)`. On the other hand the ordinary integer block sieve at `x^t`, with fixed even depth `2 floor(c0/t)` and its divisor level bounded by `x^{1/3}`, gives relative upper and lower main terms `V(x^t)(1+O(e^{-c'/t}))`; the sum of the integer lattice O(1) remainders is `O(x^{1/3})`. Mertens gives `V(x^t)~e^{-gamma_E}/(tL)`. Comparing these two actual ordinary-integer estimates proves `D_t(1)=e^{-gamma_E}/t * (1+O(e^{-c'/t}))` for sufficiently small fixed t, in both directions. This independently supplies the lower direction not asserted in (8.11). Hence the two endpoint values agree with the main coefficient of (1) up to `O(e^{-c''/epsilon}/epsilon)` after reducing the absolute c. This proves (2). The comparison concerns the printed ordinary rough density, not an assumed density on true prime values.

## 4. Remaining fixed compact unbalanced interval

The initial joint presieve with cutoffs `z=x^b1`, `y=x^b<=z` has the two-sided mass

```
S X_A K2(y)/L * [ e^{-gamma_E}/b1 * (1+O(e^{-c/b1})) + o(1) ].       (6)
```

It follows directly by the same joint block sieve with no n pin, level below x^vartheta and (3). Subtracting the actual composite rows in (1) leaves

```
S X_A K2(y)/L * [ e^{-gamma_E}/epsilon + O(e^{-c'/epsilon}/epsilon)+o(1) ]
 = S X_A K2(y)/L * [ D_epsilon(1)+O(e^{-c'/epsilon}/epsilon)+o(1) ].   (7)
```

These survivors are of course precisely the rows with `P^-(N1)>x^epsilon` and the same second roughness; (7) is not a stronger positive lower bound than choosing the initial presieve at epsilon directly. Its role is the near-exact removal, with the correct Buchstab constant, of the whole small-factor portion in a prime-extraction argument using the original b1 cutoff. In particular no masked Type II/discrepancy estimate for this small region is required.

Next use the independently proved R28 direct balanced bound: the remaining composites with least factor `>x^{1/2-kappa}` have weight at most `C(kappa+1/L)X_A K2(y)/L+o(X_AK2(y)/L)` with C independent of b and kappa (once rho is fixed). Thus the remaining needed unbalanced upper comparison concerns only

```
  epsilon <= log n/L <= 1/2-kappa,
```

a **fixed compact middle interval**, and the original near-exact coefficient needed there would be at most `D_epsilon(1)-1+o(1)` in units of `S X_A K2(y)/L` (the full integral to 1/2 is an upper bound on the compact-middle integral). If that comparison were proved, one could first choose kappa small from the balanced constant and then epsilon small from the displayed exponential error, leaving a positive coefficient in the fixed-power second-neighbor rough prime mass. It is important that this last near-exact bound is still missing. The current result has no assertion that N1 is prime in (7), no assertion of N2 prime, and no new twin-prime lower bound. It deletes the small-least-factor endpoint of the masked Type II problem by actual finite integer sieve arithmetic and leaves the compact middle alone.
