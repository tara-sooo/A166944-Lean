# R34: delete a fixed-width macro-prime product band, not merely a largest-prime band

This is an extension of the actual conditional quadratic upper proved in R33 `PARITY_SWITCHED_FIXED_WIDTH_DIRECT_QUADRATIC.md`. Keep the original #011 genuine high-semiprime cohort (N1=2u+1 is the product of two true primes in the fixed high factor-exponent window) on the original smooth parity-selected weight, and the actual low roughness `P^-(N2)>w` (`w=L^a`, N2=2u+3). Its weight is B0, `B0 asy X_A K2(w)/L`. As usual `g(p)=1/(p-2)` for p>=5, `K2(v)=prod_{5<=p<=v}(1-g(p))`, and `L=log x, H=log L`. All divisor variables here are squarefree. Use the exact original model-optimal Selberg coefficients at radius `R=y=x^b`, with fixed small b>0. No full switched distribution or fixed-power positive signed comparison is assumed.

This note expands the R33 unconditional deletion from one prime near R to the product of **all** macro primes in a divisor. It leaves a smaller explicitly specified modulus support for the still-unproved switched scalar test.

## 1. The actual smaller-radius upper allows a whole pinned divisor

For a squarefree integer D with all prime factors >w, `D<=R`, and a radius `1<=r<=x^rho` with `P^-(D)>r` (rho the fixed small factor-roughness exponent used in R33), the same actual quadratic bound gives

```
B0^(-1) sum_{u in B0} a_x(u) 1_{D|N2} |S_r(N2)|^2
   << g(D) min(1, log w/(1+log r)),                         (1)

S_r(N2)=sum_{f<=r,P^-(f)>w,f|N2} rho_f^(r).
```

Here b,r are restricted as in R33 so that the total extra polynomial level (the old block upper and r^2) remains `<=x^{1/10}`; all constants are independent of D,r in these ranges. We will use r=R/D with a still smaller fixed exponent r<=R^delta.

For explicitness, the extension of the R33 proof from prime q to D is as follows. Its assignment base congruences are `mn=1 mod D1`, `mn=-2 mod D`; if they overlap the row is impossible since all prime factors of D exceed w>3. Otherwise the base class count is exactly `phi(D1) phi(D)` modulo D1 D. At primes dividing D the old sieve conditions on m,n,u are already automatically handled by the unit product class, and the low N2 exclusions are disjoint since their primes are <=w. Importantly D's prime factors exceed r, so no variable of the retained smaller quadratic uses a factor dividing D. At primes above w and <=r, the new indicator `mn=-2` remains disjoint from the old banned product classes 0 and the possible class 1. The explicit block majorant's conditional ratio `E[U_old | high indicator pattern] <= C E[I_old | pattern]` from R33 holds with no change. Conditional old survival gives the same independent bad densities `g(p),1/(p-1),0` as before, with bounded likelihood ratio against the g-model. The model expectation of the retained nonnegative square is at most `1/(G(r)K2(w))` for r>w and exactly 1 for r<=w. These are precisely the signed-conditional steps of R33, not an absolute termwise estimate.

The extra expanded divisor support is `D_* = x^{theta(4h0+4)} r^2`, and the base modulus is now D1 D. The CRT lattice error summed over the assignments is

```
<< H_Q L^C [x^eta(M1+M2) D_* + x^{2eta} D D_*^2],
```

with eta<=1/20, dyadic `M_i<=x^{2/3+o(1)}`, and the same strict power margins of R33 since D<=R and D_*<=x^{1/10}. This is negligible on the scale `B0 g(D) min(1,log w/(1+log r))`. Even with the full retained square, the model's old/new bad conditions on each shared prime are incompatible, so a surviving term has the same bounded-divisor-power multiplicities; no new pair distribution is assumed. The product correction for omitting D's primes from the old sieve is bounded by `prod_{p|D}(1-1/p)^{-O(1)}=O_a(1)`, since all these primes exceed w (use the reciprocal estimate between w and L and then the log-size budget). The pinned base contributes `phi(D)/D^2<=1/D<=g(D)`. Average the random mask as in R33, sum the O(L) boxes, and use the actual B0 main-term scale to obtain (1). This proves the multi-tag bound directly, not by multiplying the individual q-tag bounds.

## 2. Exact macro product decomposition of the original signed polynomial

Fix a constant `0<kappa_m<1`, put `Q=R^{kappa_m}`, and then choose `0<delta<kappa_m` sufficiently small that `b delta<=rho` and the r^2 rounding condition in Section 1 holds. These choices are made after b, the original assignments, their cutoff constants and kappa_m are fixed. For a squarefree w-rough divisor e<=R let its **macro part** be

```
D(e)=prod_{p|e,p>Q} p.
```

Delete every e with `D(e)>R^{1-delta}` from the original high-only Selberg divisor sum `S_R`. Denote the resulting sum by S_< and the deleted signed sum by T. A deleted e has a unique split `e=D f`, where

```
P^-(D)>Q,    R^{1-delta}<D<=R,    f<=R/D=r_D<R^delta<Q.
```

Conversely every such D and every w-rough f<=r_D have this same macro part; no other restrictions or multiplicity are missing. In particular none of the factors of D divide any smaller-radius f.

The exact original Selberg coefficients

```
rho_e^(R)=mu(e) h(e)/g(e) * G_e(R/e)/G(R),
h(p)=g(p)/(1-g(p)), G_e(T)=sum_{s<=T,(s,e)=1}h(s)
```

then give the signed recursion

```
rho_{Df}^(R)= mu(D) h(D)/g(D) * G(r_D)/G(R) * rho_f^(r_D).          (2)
```

Indeed the D Euler exclusions are vacuous at radius r_D, and the Möbius and local factors split exactly. Put `c_D=mu(D) h(D)/g(D) G(r_D)/G(R)` and let M denote the set of all macro products D in the displayed band. The deleted sum has the exact sign-preserving form

```
T(N2)= sum_{D in M,D|N2} c_D S_{r_D}(N2).                         (3)
```

For these D all prime factors are >Q, and `Omega(D)<=1/kappa_m`. Thus `h(D)/g(D)=prod_{p|D}(1-g(p))^-1` is uniformly bounded (indeed tends to one). Since `G(T)<<1+log T` and `G(R) asy L`, we have `|c_D| << (1+log r_D)/L`.

## 3. Harmonic mass of the macro-product band, and actual deleted energy

The squarefree macro products of relative log size in any small interval have bounded harmonic density at this fixed threshold. Precisely, for `1-delta<=v1<v2<=1`,

```
sum_{D: P^-(D)>Q, R^v1<D<=R^v2} g(D) <<_{kappa_m,b} (v2-v1+1/L).   (4)
```

To prove this, split by the number `j=Omega(D)<=1/kappa_m` and overcount by ordered prime tuples. Fix the first j−1 primes (their reciprocal g-sums over Q<p<=R are bounded by constants depending on kappa_m). The last prime must lie in the intersection of `(Q,R]` with an interval of log-width `(v2-v1)log R`. Its reciprocal prime sum is `O_{kappa_m}(v2-v1+1/L)` by the ordinary uniform Mertens difference, because its lower log scale is >=kappa_m log R. The same holds for g(p)=1/(p−2) by the convergent reciprocal-square correction. If the interval is empty the sum is zero. This proves (4) after the fixed finite tuple count, without assuming any distribution of the actual tags D. In particular `sum_{D in M}g(D)<<delta+1/L`.

A genuine N2~x can have only `O_{b,kappa_m}(1)` distinct macro primes >Q, hence at most `2^{O_{b,kappa_m}(1)}` macro products dividing it. This is a fixed bound on the number of terms of (3) in each actual row. Cauchy and the actual multi-tag upper (1) now give

```
E_B0 |T|^2
 <<_{b,kappa_m} sum_{D in M} ((1+log r_D)/L)^2
                   g(D) min(1,log w/(1+log r_D)).                       (5)
```

The factor preceding g(D) in (5) is at most `(1+log r_D)log w/L^2`, since replacing the minimum by its second argument is an upper bound. Also `log r_D <= delta log R`. Therefore (4),(5), even without a refined integral, imply

```
E_B0 |T|^2 <<_{b,kappa_m} (delta+1/L)^2 K_hi,
         K_hi=K2(y)/K2(w) asy H/L.                                  (6)
```

Equivalently one can integrate the bounded density in (4) against `t^2 min(1, eta_w/t)` for `t=log r_D/log R` and `eta_w=log w/log R`, obtaining the same O(delta^2) relative result. This is unconditional on the actual high-semiprime low-rough population, by the positive smaller-radius quadratic upper. No cancellation of q-tag or D-tag deviations from their model has been assumed.

## 4. The corresponding independent-model norm and the reduced switched target

Under the independent high g-law of R31, the number of macro products D dividing a model row is not bounded by a real-integer size constraint. Instead in (3) bound it by `2^{omega_>(row)}`, the number of all subsets of its bad primes above Q. By Cauchy with that random multiplicity, then independence of the small primes used by S_{r_D} (all below Q),

```
E_g[2^{omega_>} 1_{D bad} |S_{r_D}|^2]
 = 2^{omega(D)} g(D) prod_{Q<p<=R,p notin D}(1+g(p)) E_g|S_{r_D}|^2
 <<_{kappa_m} g(D) min(1,log w/(1+log r_D)).
```

Here `omega(D)<=1/kappa_m` and the displayed Euler product is bounded in terms of kappa_m by Mertens. The smaller-radius expectation bound is exactly the one in R33: condition on the low primes' being good in the full Selberg model, whose total optimal energy is 1/G(r_D), or use the trivial r_D<=w case. Thus the same proof as (5),(6) gives `E_g |T|^2 <<_{b,kappa_m}(delta+1/L)^2 K_hi`. As the full original high-only model energy is `(exp(gamma_E)+o(1)) K_hi`, its truncated version's model energy differs by O_{b,kappa_m}(delta) K_hi, by the L2 triangle inequality. This is a model calculation separate from the actual (6).

The retained divisor coefficients are exactly the original rho for indices satisfying

```
           prod_{p|e,p>R^kappa_m} p <= R^{1-delta},                   (7)
```

and zero for the other indices. If lambda_d^< is their original signed lcm expansion after restriction, then every d with nonzero coefficient satisfies

```
prod_{p|d,p>R^kappa_m} p <= R^{2(1-delta)}.                           (8)
```

Indeed the macro part of the lcm divides the product of the two retained macro parts. This is a fixed exponent reduction of the **large-prime part of the modulus**, not merely the largest prime cutoff. The total modulus can still reach R^2 using its smaller factors; (8) is not a bound on d itself by the smaller power.

For any fixed positive desired margin under coefficient two, choose delta sufficiently small but fixed **after** the constants in (1),(4),(6) and kappa_m,b. If the single positive signed upper comparison for this truncated polynomial implies its actual energy is at most `(2-eta)K_hi`, then (6) and the L2 triangle inequality give the full test energy at most `(2-eta/2)K_hi` for sufficiently small such delta. The original full upper polynomial is the one that majorizes y-roughness, not the truncated one, and this norm bound is the justification for the deletion. No unconditional separate cancellation of the signed cross term between S_< and T is claimed. All retained signs are unchanged.

The new unconditional result is a further support reduction for the actual high-semiprime low-rough switched scalar. It uses a genuine pinned multi-divisor smaller-radius upper, retaining the fixed model-optimal signed coefficients and the real integer factor budget. The remaining positive-excess comparison on (8), the high-sector factor-two upper itself, and twin-prime infinitude are all still unproved.
