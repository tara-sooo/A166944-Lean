# R32: constant pointwise upper and deletion of a top-prime range in the actual switched test

Keep the actual high-semiprime population B of R29 on the original #011 parity-selecting candidate `a_x(u)=A(u)Psi(u/x)`: the actual `N1=2u+1` is the product of two true primes, with its unique smaller prime in a fixed nonempty compact exponent interval `[alpha,beta]`, `1/3<=alpha<beta<=1/2-kappa` (kappa fixed). Put `N2=2u+3`, `L=log x`, `H=log L`. As in R31 condition further on actual `P^-(N2)>w` with `w=L^a`, a>0 fixed. Denote this actual weight by B0, and its weight additionally satisfying `d|N2` by C_d, C_1=B0. All d below are squarefree with prime factors >w. R29/R31 proved `B0 asy X_A K2(w)/L`, where `K2(v)=prod_{5<=p<=v}(1-1/(p-2))` and `g(d)=prod_{p|d}1/(p-2)`. Here are two new unconditional facts about this same physical population. They do not assert either the full switched distribution or twin-prime infinitude.

## 1. A constant pointwise upper at a small fixed power

For fixed a and fixed interval `[alpha,beta]`, uniformly on squarefree d with all prime factors >w and `d<=x^{1/10}`,

```
                         C_d << B0 g(d).                            (1)
```

The constant depends on the weight geometry, a, and the interval, but not on d. This is strictly stronger than the crude `B0 L^C/d` pointwise bound: it is a fixed constant-model-scale upper bound on each actual pinned divisor. It is not a relative error estimate or a lower bound, and the constant is not claimed near one.

Proof. Use the assignment/mask majorant of original #011 Lemma 8.3, as in the independently audited R28 direct balanced power-rough upper bound. Keep its fixed micro gap theta with `D1<=x^{1/20}`, upper-sieve level `D_s=(x^theta)^10<=x^{1/20}`, and fix `0<rho<=theta/2`. Each of the true prime factors m,n of N1 exceeds x^rho, so we can directly upper-sieve both for `x^rho`-roughness – no prime proxy or Type II replacement is needed. The factor boxes now have `M1 M2 asy x`, `M_i<=x^{2/3+o(1)}`, and O(L) relevant dyadic boxes.

For a fixed assignment and mask add the pinned class `mn=-2 (mod d)` to the old base class `mn=1 (mod D1)`. If `(d,D1)>1` the row is impossible since their common prime is >3. Otherwise the base modulus is `D1 d`, with exactly `phi(D1) phi(d)` residue pairs: both product classes are units, also when D1 has repeated prime factors. At each odd prime ell<=x^theta outside D1,d use exactly the three old upper-sieve bad conditions:

- `mn=0` when ell<=x^rho;
- `mn=1` if the assignment mask bans ell;
- `mn=-2` when ell<=w (the actual extra low roughness).

For ell>=5 the local bad residue counts are `2ell-1`, `ell-1`, `ell-1`, mutually disjoint. At ell=3 the last class coincides with the always-banned class 1. Thus the dimension and maximum-density bounds of original Lemma 8.1 remain uniform. The primes in d are all >w and already have mn=-2, so none of the low-rough conditions conflict with this pin. Moreover if p|d is in an ordinary banned range, its class makes u=(mn-1)/2 a unit modulo p (p>3); simply remove p from the sieve product. Its two factors are units by the pinned relation as well.

For a squarefree block-sieve divisor q outside D1,d, there are at most `phi(D1)phi(d) nu(q)` residue pairs modulo D1 d q, where `nu(q)<=q tau(q)^2`. The 2D lattice remainder is bounded by

```
O(tau(q)^2 (M1+M2+D1 d q)).                              (2)
```

This follows from precisely the per-class counting argument of (8.17), now with base modulus D1 d. Summing q<=D_s and then the assignment coefficients, the total remainder per box is at most

```
<< H_Q L^C [x^{1/20}(M1+M2) D_s + x^{1/10} d D_s^2].      (3)
```

With `M_i<=x^{2/3+o(1)}`, `d<=x^{1/10}`, the two power exponents on the right are respectively at most `2/3+1/10+o(1)` and `3/10`. Even after O(L) boxes this is power-small relative to `B0/d >> x^{9/10} L^{-C'}`; one can use the original fixed log bounds on H_P,H_Q or compare directly with `B0 asy x H_Q H_P K2(w)/L^2`. All constants are independent of d. Thus (3) supplies a uniform error, not an assumed distribution of primes in progressions of the pinned cohort.

For the main product apply the same comparison as original (8.18) with W replaced by x^rho and with the extra N2 exclusion at ell<=w. As in the R28 proof, that extra product is at most a constant times K2(w). The usual D1 correction is bounded. The additional omission of d's primes costs at most `exp(O(sum_{p|d}1/p))=O_a(1)` uniformly: between w=L^a and L the prime reciprocal sum is bounded in terms of a by Mertens (or the interval is empty); above L, the sum is at most `omega(d)/L=O(1/log L)` since d<=x^{1/10}. This does not treat d as a small numerical modulus in the rounding argument; its size was paid explicitly in (3).

Averaging the allowed-group correction over the same random masks still gives at most H_P. Summing the base lengths over assignments using `sum lambda_a/D1 << H_Q`, the main term per box is therefore at most

```
<< x H_Q H_P V(x^rho)^2 V(x^theta) K2(w) * phi(d)/d^2
<< X_A K2(w)/(L^2 d).                                    (4)
```

The inequality uses phi(d)/d^2<=1/d and the fixed positive rho,theta. (We do not need a sharpened conditional singular factor at each d.) The O(L) boxes and the already proved actual unmasked semiprime main and logarithmic low roughness law give (1), since `B0 asy X_A K2(w)/L` and g(d)>=1/d. This proof uses the original assignment majorant and hence does not improve its large constant to the desired factor two; its gain is **uniform actual pointwise control** at a fixed power, not near-exact distribution.

## 2. The same high-only quadratic, but with its top prime band removed

Keep the exact model-optimal Selberg coefficients of R30/R31, `rho_e=mu(e) h(e)/g(e) * G_e(R/e)/G(R)`, `R=y=x^b`, with fixed `0<b<1/10`. Recall `h(p)=1/(p-3)` for p>=5, `G(R)~C_0 log R` and `rho_1=1`. On the actual low-rough B0 cohort the high-only divisor sum is

```
S(N2)=sum_{e<=R,P^-(e)>w,e|N2} rho_e.
```

Its square is the R31 high-only upper test; the necessary relative scale is

```
K_hi=K2(y)/K2(w) asy H/L.
```

Set `s0=L^{1/3}` and `Q_top=R exp(-s0)`. Write `S=S_<+T`, where T retains just the terms e with a prime factor q>Q_top and S_< deletes all of them. Since s0=o(L), `Q_top>sqrt R` eventually; each such e has exactly one prime factor in this top band and may be written e=q f, `f<=R/q<=exp(s0)`, with (q,f)=1. There is an exact Selberg coefficient recursion in the original weights:

```
rho_{q f}^{(R)} = - (h(q)/g(q)) (G(R/q)/G(R)) rho_f^{(R/q)}.         (5)
```

Indeed `q>R/q`, so q cannot occur in any index in G(R/q) or in `G_f(R/(qf))`; those Euler exclusions coincide with the ones in the explicit formula for rho_qf. The smaller Selberg system at R/q uses the same full primes >=5 and satisfies `|rho_f^{(R/q)}|<=1`; we simply retain its w-rough indices in the sum of interest. It follows that

```
|rho_{qf}^{(R)}| << (1+s0)/L                             (6)
```

uniformly for q in the top band, using `G(R/q)<<1+log(R/q)` and `G(R) asy L` (b fixed). This small coefficient bound is exact up to the displayed uniform constant, not a heuristic cancellation of signs.

The actual integer N2 is of order x; it can have only `O_b(1)` distinct prime factors q>Q_top. Therefore, by Cauchy across those q and then (6), its actual top energy obeys

```
B0^{-1} sum_{u in B0} a_x(u) |T(N2)|^2
 <<_b ((1+s0)/L)^2
      sum_{Q_top<q<=R, q prime} sum_{f,f'<=R/q,P^-(f f')>w}
        C_{q [f,f']} / B0.                               (7)
```

Here q cannot divide f or f', so the pinned modulus is squarefree and w-rough. It is at most `q (R/q)^2 <= R exp(s0) = x^{b+o(1)}`, below the fixed-power bound in (1). Applying that **actual** pointwise upper yields `C_{q[f,f']}/B0 << g(q) g([f,f'])`. We can drop the size constraints on f,f' except for their prime supports `w<p<=exp(s0)`: at each such prime there are three nonempty choices (only f, only f', or both). Their Euler upper product satisfies

```
sum_{f,f'<=R/q,P^-(f f')>w} g([f,f'])
 <= prod_{w<p<=exp(s0)}(1+3g(p)) << (1+s0/log w)^3.      (8)
```

The top prime reciprocal sum is `sum_{Q_top<q<=R}g(q)<< (1+s0)/L`, by ordinary prime reciprocal estimates. Combining (7),(8), with log w=aH, gives the exact useful scale

```
E_{B0}|T|^2 <<_a,b (1+s0)^3/L^3 * (1+s0/(aH))^3
            << 1/(L H^3) = o(K_hi).                       (9)
```

In particular the cutoff is beyond any fixed-log-power multiplicative band around R: deleting all `q>R exp(-L^{1/3})` uses a subpower exponential width, and (9) holds with no high conditional equidistribution or signed cancellation. More generally the same explicit inequality suffices whenever `s0=o(L)` and `s0^6/(L^2 H^4)=o(1)`; we use only the simple choice displayed above.

The independent model conditioned on low roughness gives the same negligible energy estimate. Its variables at primes >w have the same independent g values. In the double expansion of T, if the two top primes are equal their local factor is g(q), otherwise it is g(q)g(q'). In either case neither can divide the smaller cofactors f,f'. Thus the bound (8) and the one plus the squared reciprocal sum of the top band prove the analogue of (9), without any integer-factor-budget assumption on that abstract model. Since the full high-only model energy is `(exp(gamma_E)+o(1))K_hi` by R31, the L2 triangle inequality shows the truncated model energy is also `(exp(gamma_E)+o(1))K_hi`.

## 3. Exact effect on the sufficient Rayleigh input

Put `rho_e^< = rho_e` if e is w-rough and all prime factors e are <=Q_top, and zero otherwise (rho_1^<=1). Let `lambda_d^<=sum_{[e,f]=d}rho_e^<rho_f^<`; every remaining d has all prime factors in the explicit reduced range `(w,Q_top]`. If one proves the single one-sided comparison for the truncated quadratic

```
( E_{B0}|S_<|^2 - E_{g|lowrough}|S_<|^2 )_+
    <= (2-exp(gamma_E)-eta) K_hi,                       (10)
```

with a fixed eta>0 as before, then (9) and the L2 triangle inequality give `E_{B0}|S|^2 <= (2-eta+o(1)) K_hi`. Since the full test S^2 majorizes actual full y-roughness on the low-rough rows, this proves the desired high-semiprime factor-two upper bound. All terms carrying a prime q in the top band have been deleted from the uncertain comparison **with their original signed lcm weights kept elsewhere**. We do not claim unconditional o(K_hi) for the *raw signed cross term* `2 S_< T`: the L2 conclusion uses the asserted target-scale bound on S_< in (10), or conversely on S itself. This is a legitimate sufficient-input reduction, not a hidden assertion of an arbitrary sign for those cross terms. The truncated polynomial need not itself majorize the full roughness; its proximity to the original valid upper test is what licenses (10).

The novelty is the fixed-power actual pointwise bound (1) and the deletion at a much longer than polylogarithmic top width in (9). The uncertain positive signed comparison for the remaining actual w-rough semiprime divisor range remains; no inference of positive-power simultaneous primes, or of twin-prime infinitude, is justified by this reduction.
