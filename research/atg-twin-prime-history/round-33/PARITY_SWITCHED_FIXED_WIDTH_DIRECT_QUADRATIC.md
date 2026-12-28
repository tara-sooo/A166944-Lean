# R33: the actual smaller-radius quadratic upper, and deletion of a fixed top exponent band

This completes a new **unconditional** sufficient upper estimate identified in `PARITY_SWITCHED_FIXED_WIDTH_RADIUS_CONDITION.md`, on the same genuine #011 weighted high-semiprime cohort. It does not prove the final positive signed switched comparison. All inputs are the original nonnegative parity candidate `a_x(u)=A(u)Psi(u/x)`, its assignment/random-mask majorant (OpenAI, *Prime Predecessors with an Even Number of Prime Factors*, September 17, 2026, Lemma 8.3), elementary CRT lattice counts of §8.4, and the actual unmasked high-semiprime and log-rough main terms of R29/R31. No Type II estimate with a power-level mask, no GRH, and no distribution of the power-level tagged semiprime cohort are used here.

Use the original actual high-semiprime population B (N1=2u+1 product of two prime factors, smaller factor in a fixed nonempty compact exponent window `[alpha,beta]`, `1/3<=alpha<beta<=1/2-kappa`) conditioned also on true low roughness `P^-(N2)>w`, `N2=2u+3`, `w=L^a`, a>0 fixed. Its weight is B0, with `B0 asy X_A K2(w)/L`, as proved in R29/R31. Write `L=log x`, `H=log L`, `g(p)=1/(p-2)`, `K2(v)=prod_{5<=p<=v}(1-g(p))`. All divisors in the Selberg test are squarefree with prime factors >=5.

Let R=y=x^b with fixed `0<b<1/20`. For each radius r, keep the original model-optimal Selberg coefficients

```
rho_e^(r) = mu(e) h(e)/g(e) * G_e(r/e)/G(r),
h(p)=1/(p-3), G(r)=sum_{d<=r}h(d),
S_r(N2)=sum_{e<=r,P^-(e)>w,e|N2}rho_e^(r).
```

As in R30/R31 these coefficients are bounded by one in absolute value; `G(r) asy 1+log r`, and the full, untrimmed Selberg square has independent-model expectation `1/G(r)`.

## 1. Proposition: actual q-tagged quadratic upper at smaller radii

There exist fixed positive rho and b_0 (depending on the original geometry and fixed exponent window, not on delta) and a constant C such that, for fixed `0<b<=b_0`, all `0<delta<=rho/b` with delta<1/2, and prime `R^{1-delta}<q<=R`, putting `r=R/q`, the **actual** moment satisfies

```
M(q,r) := (1/B0) sum_{u in B0} a_x(u) 1_{q|N2} |S_r(N2)|^2
   <= C_b g(q) min(1, log w/(1+log r)).                         (1)
```

Here rho,b_0, C_b can be chosen once before subsequently taking delta smaller. We may assume b is sufficiently small also that `r^2<=x^{1/20}` on this range, by choosing delta accordingly. The estimate retains the **signed Selberg coefficients** inside the smaller-radius square. It is not obtained by substituting the pointwise upper for each signed divisor coefficient. It depends on the original actual prime-pair/smooth-predecessor structure, so it need not hold for the ordinary integer control of the preceding note.

## 2. A conditional block-polynomial domination lemma

We first record the elementary model step that avoids paying an absolute-coefficient loss for the smaller-radius square.

Let independent prime-local probability spaces have an old bad event A_p. At any prime in a set T also let B_p be a distinct bad event, disjoint from A_p. Assume the old and the conditional old probabilities after specifying every possible B_p outcome are bounded away from one and are O(1/p) (the finitely small prime cases may be checked separately). Define `I_old=prod_p(1-1_{A_p})` and let `U_old` be the following *fixed* upper block polynomial: divide the primes up to x^theta into log-halving blocks `(x^{theta 2^{-j-1}}, x^{theta 2^{-j}}]`, and in block j take the even Bonferroni truncation of degree `2(h0+j)` in the A_p events, with h0 a fixed sufficiently large integer. Multiply these block upper polynomials. The polynomial is nonnegative and majorizes I_old pointwise. Its divisor support is at most `x^{theta(4h0+4)}` and the coefficients in the A_p variables have absolute value at most one.

Given any pattern of the B_p, the remaining old bad indicators are still independent between primes. Their conditional bad probabilities are zero if B_p=1 (by disjointness), and the old probability divided by `1-Pr(B_p)` if B_p=0. By hypothesis these remain O(1/p) and uniformly bounded away from one. Their means per log-halving block are bounded by an absolute constant C_1, by the elementary prime reciprocal bound. The exact block survival is uniformly bounded below. The upper Bonferroni expectation differs from it by at most `C_1^{2(h0+j)+1}/(2(h0+j)+1)!`, and the sum of these relative errors over the blocks is bounded (indeed arbitrarily small for h0 large). Thus, **uniformly in every given B-pattern**,

```
E[U_old | B-pattern] <= C_2 E[I_old | B-pattern].                    (2)
```

Consequently for any nonnegative function F of the B_p alone (not required to have positive polynomial coefficients),

```
E[U_old F] <= C_2 E[I_old F].                                      (3)
```

This is just conditional independent-residue expectation, not a claim of independence on physical primes. It is crucial that one bounds the conditional block expectation and then multiplies the nonnegative **whole quadratic**, rather than bounding the signs in its polynomial expansion or paying its maximum value times a block error. It needs no density uniformity of an unspecified sieve polynomial: the explicit even block product suffices.

## 3. Proof of (1) by the original assignment lattice with the smaller-radius square retained

Choose the original micro/macro gap sufficiently far down that the assignment bound is `D1<=x^eta`, `eta<=1/20`, with theta so small that `theta(4h0+4)<=1/20`. This is permitted in the original Lemma 8.3 proof by increasing its fixed index j' (all group marks together are subpower); the associated fixed constants may be large, but are henceforth fixed independently of delta. Fix `0<rho<=theta/2`. Then subsequently fix `b<=b_0<1/20` and `delta<=delta_*<1/2` small enough that `b delta_*<=rho` and `2b delta_*<=1/20`. The old high-semiprime dyadic boxes have `M1 M2 asy x`, `M_i<=x^{2/3+o(1)}` and both true prime factors >x^rho. We will upper-bound them by this roughness, with no prime proxy. Also w=L^a<x^rho for all large x.

For fixed assignment and mask of Lemma 8.3, impose the base product classes

```
mn=1 (mod D1),   mn=-2 (mod q).
```

If q divides D1 this row is impossible since q>3. Otherwise there are `phi(D1)phi(q)` residue pairs modulo D1 q; the formula holds for nonsquarefree D1 too. The desired quantity has nonnegative weight `|S_r(mn+2)|^2`. The original assignment majorant is pointwise valid and can therefore be inserted before an upper bound with this weight. At primes ell<=x^theta outside D1 q, take the old bad pair-residue event to be the union of:

- `mn=0` if ell<=x^rho;
- `mn=1` if ell is banned by that mask;
- `mn=-2` if ell<=w (true low N2-roughness).

The original factor-prime predicate and the other original support conditions are majorized by the corresponding I_old. At ell>=5 the separate counts are `2ell-1`, `ell-1`, `ell-1`; at 3 the third is redundant with the mandatory ban of class 1; ignore 2 as in the original upper bound. This gives the uniform usual old density bound. Since `r<=R^delta<=x^rho`, all primes in the new square are among `w<ell<=r`, and are tested through the high indicator `B_ell=1_{mn=-2}`. This is outside the old low roughness range, so it is disjoint from the old bad event (which has classes 0 and possibly 1 there). In this range `Pr(B_ell)= (ell-1)/ell^2`; the uniform bounds on conditional old densities needed for (2) are immediate (`old density<= (3ell-2)/ell^2`, divided if needed by `1-(ell-1)/ell^2`). A prime ell|D1 is absent from the old sieve and has new indicator zero (`mn=1`, `N2=3`, ell>3); the q tag exceeds r and is absent too. Thus the conditional model argument is compatible with the exact pinned base residue conditions.

We must first legitimately evaluate the CRT model expectation of `U_old |S_r|^2` for each fixed assignment/mask. Here the complete extra divisor modulus is bounded by

```
D_* = x^{theta(4h0+4)} r^2 <= x^{1/10}.
```

The signed lcm coefficients of the smaller-radius quadratic are at most `3^{omega(d)}` in absolute value, using `|rho_e|<=1`. A divisor term from that square with a common prime in an old bad term is zero (the old and high new conditions are disjoint at that prime). Terms forcing an N2 zero at a prime dividing D1 are also zero. Hence, after expansion, each nonzero old/high product has a squarefree union outside the base modulus, with at most `tau(d)` choices of side and fixed-divisor-power bounds on both its coefficient and local residue-pair count. The usual lattice count modulo `D1 q d` then has remainder bounded by

```
O(tau(d)^C (M1+M2+D1 q d)),
```

exactly the same per-class argument as original (8.17) with this enlarged base. Summing the polynomials with their absolute coefficient bounds and then over assignments (the assignment coefficient denoted lambda_a in the original paper is distinct from these sieve coefficients), the total per-box error is

```
<< H_Q L^C [ x^eta (M1+M2)D_* + x^{2eta} q D_*^2 ].        (4)
```

The two exponents are at most `1/20+2/3+1/10+o(1)` and `1/10+b+1/5`, respectively, with b<1/20. Both are strictly below the target power `1-b`. The model target here has weight at least constant times `B0/q * min(1,log w/(1+log r)) >> x^{1-b} L^{-C'}` (all original weight bounds are fixed log powers, and r<=x^rho). Thus (4) is power-small relative to that target, uniformly in q,r, also after O(L) dyadic boxes. This is an elementary exact expansion/count, not a signed comparison on actual semiprimes. Crucially it can pay the signs because the entire expansion level is a small power in an upper **majorant box**, rather than attempting masked Type II on the exact A.

Apply (3) inside this independent CRT main term with `F=|S_r|^2>=0`. It upper-bounds it by a constant times `E[I_old |S_r|^2]`. Conditional on all old exclusions, the high B-indicator law on `w<ell<=r` is again independent. Its bad density is

```
  1/(ell-2)       if ell is banned, ell not dividing D1,
  1/(ell-1)       if ell is allowed, ell not dividing D1,
  0              if ell divides D1.
```

Indeed both m,n are already required nonzero at those primes; after the additional ban of class 1 the remaining pair count is `(ell-1)(ell-2)`, otherwise `(ell-1)^2`, and the N2 zero class has ell−1 pairs. Denote these high densities by g'_ell. Compared with the independent model g(ell)=1/(ell-2), this product law is **pointwise dominated** by a bounded constant times the g-law, on the full finite high-indicator pattern space. For a bad indicator the local likelihood ratio `g'_ell/g(ell)` is at most one; for a good indicator the ratio is `(1-g'_ell)/(1-g(ell))`, equal to 1 when banned, `1+O(ell^-2)` when allowed, and `(1-g(ell))^-1` at ell|D1. The products of the latter corrections are bounded uniformly, since all ell|D1 are >=L^20 and their reciprocal sum is negligible. Thus this domination applies even to the nonnegative **signed-coefficient square**.

The independent g expectation of the high-only smaller-radius square is bounded by

```
E_g |S_r|^2 <= min-type bound C min(1, log w/(1+log r)).            (5)
```

For r<=w it is exactly 1. For r>w the full Selberg square of radius r, when all low bad indicators <=w are fixed good, is precisely S_r^2. Its full model expectation is 1/G(r). Nonnegativity and the model probability K2(w) of this low event give `E_g |S_r|^2 <=1/(G(r) K2(w)) << log w/(1+log r)`, which proves (5) also just above the boundary (enlarging the absolute constant if needed). No pointwise bound on individual divisor coefficients of the actual q-tagged population was used in (5).

Finally the product probability of the old exclusions is bounded exactly as R28 direct upper box: up to the original bounded D1 and allowed-group corrections, it is at most `V(x^rho)^2 V(x^theta) K2(w)`; deleting the q prime costs only a bounded additional factor. The random-mask expectation of the allowed-group correction is still at most H_P. Summing assignment weights with `sum lambda_a/D1<<H_Q`, and including the pinned base factor `phi(q)/q^2<=1/q`, the main per box is bounded by

```
<< x H_Q H_P V(x^rho)^2 V(x^theta) K2(w) / q
     * min(1, log w/(1+log r))
<< X_A K2(w)/(L^2 q) * min(1, log w/(1+log r)).              (6)
```

Summing O(L) boxes gives `<< B0/q * min(...)`, since B0 has the actual high-semiprime lowrough main term already proved, with fixed nonempty exponent interval. As `g(q)>=1/q`, (4),(6) establish (1). All constants may depend on the fixed majorant geometry and rho, but not on delta below the fixed delta_*. The old bound no longer has the spurious fourth-power loss of the absolute-coefficient estimate in the preceding R33 note. This is a new **actual quadratic upper** and deliberately does not claim any near-exact divisor distribution for N2.

For the order and possible improvement of the constants: the uniform conditional block ratio in (2) can be made `1+xi` for any fixed xi>0 by choosing h0 large first; then choose the micro gap theta small enough for the increased degree and retain the above rounding margin. The conditional high-density likelihood-ratio constant also tends uniformly to one, since its two correction logs are bounded by `O(sum_{p>w}1/p^2 + sum_{p|D1}1/p)=o(1)`. These two points remove any unnecessary overcount from the new conditional-quadratic step itself. They do NOT make the original whole box upper constant near two: the roughness-to-primality substitution for m,n with fixed small rho and the original omitted macro-slot assignment majorant are still present in (6). The same argument with r=R and no q tag can give an actual full quadratic upper of the correct *order* whenever b is small enough compared to rho and the rounding margin, but with that same potentially very large constant. It supplies no factor-two estimate for the full test. The use below is only of the radius estimate with delta subsequently small, where that fixed constant is absorbed by delta^2.

## 4. Consequence: unconditional deletion of a fixed exponent band

Use the exact signed radius recursion of the preceding R33 note for the original high-only radius-R test:

```
T_delta(N2) = - sum_{R^{1-delta}<q<=R, q|N2} c_q S_{R/q}(N2),
c_q=(h(q)/g(q)) G(R/q)/G(R),
```

where the actual high-rough polynomial is S=S_<+T_delta. Each true N2 of order x contains only O_b(1) such q. Hence Cauchy in this bounded number and (1) give

```
E_B0 |T_delta|^2 <<_b sum_{R^{1-delta}<q<=R}
       ((1+log(R/q))/L)^2 g(q) min(1, log w/(1+log(R/q)))
 <<_b delta^2 K_hi + o(K_hi),      K_hi=K2(y)/K2(w) asy H/L.        (7)
```

The last integral is precisely the one in the preceding note: substitute `t=log(R/q)/log R`, and the main integral is bounded by `int_0^delta t^2 min(1, eta_w/t) dt/(1-t)` with `eta_w=log w/log R asy H/L`. Constants in (7) are fixed once b, rho and the assignment are fixed, before choosing delta smaller.

The model-conditioned version admits a comparable (in fact at least as small at this precision) bound without invoking any actual factor-size constraint. Under the independent high g-law, use Minkowski in L2 over the q terms of T_delta, the independence of q from S_{R/q} (all its primes are <q), and (5). To avoid overestimating by Minkowski over polynomially many q, use instead Cauchy weighted by the actual number of top bad primes: expanding `(sum_{q}1_q)(sum_q c_q^2 1_q S_{R/q}^2)` and noting that any other top q' is also >sqrt R and hence cannot occur in any smaller-radius polynomial, the q' indicator is independent of q and S_{R/q}. Since the model expected number of top bad primes is `sum_{R^{1-delta}<q<=R}g(q)=O(delta)`, this bound is at most a fixed `1+O(delta)` times the same sum as in (7). Thus the model squared norm of T_delta is O(delta^2 K_hi), and the model upper coefficient of S_< differs from that of the full S by O(delta) in units of K_hi (the full model norm is of order sqrt(K_hi), R31).

As a concrete new sufficient input for the remaining high sector, one may now require a margin in the signed upper comparison for **only** the polynomial whose every divisor prime lies in

```
                     (w, R^{1-delta}].                         (8)
```

For any fixed desired margin below coefficient two, choose delta sufficiently small but **fixed**, after the constants of (1) are fixed. If the truncated actual test energy is at most `(2-eta)K_hi` with fixed eta>0, (7) and the L2 triangle inequality imply full test energy at most `(2-eta/2)K_hi` for that sufficiently small delta and all large x. Equivalently one can state a positive-excess budget relative to the truncated model, allowing its O(delta) coefficient change in the margin. The truncated coefficients are exactly the old rho (and hence their signed lcm weights) restricted by (8). We do not assume the truncated test itself majorizes full roughness, nor claim its unknown signed excess is already small. This is nevertheless an unconditional deletion of an entire fixed exponent slice, stronger than R32's subpower-width top deletion and the merely sufficient condition of the preceding R33 note.

The ordinary-size countercontrol in that preceding note remains valid in its deliberately weaker information class (marginals, pointwise bounds and size budget). The new proof bypasses it using the *actual* smooth-predecessor prime-pair assignment lattice and the nonnegative-square conditional block identity (3). The remaining fixed-power signed Rayleigh test for (8), and the ultimate high-sector upper with factor less than two, are not themselves proved. No twin-prime conclusion follows solely from this deletion.
