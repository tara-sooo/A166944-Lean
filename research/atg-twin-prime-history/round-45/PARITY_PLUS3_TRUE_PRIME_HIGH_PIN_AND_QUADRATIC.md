# R45: actual high-pin upper and signed smaller-radius quadratic on the shifted true-prime cohort

Use the entire original A(u) parity weight of #011, with the R44 +3 extraction, fixed Q=6M, and admissible class u=b (mod Q). Put N=2u+3, P=2u+1=N-2. Both endpoints are units at Q. Write L=log x, w=L^{a_w} for fixed a_w>0. The actual cohort is N prime, class, and P w-rough, with weight a_x=A Psi. Denote its total B. R44 gives B>>X_A K_Q(w)/(phi(Q)L) with K_Q(t)=prod_{p<=t,p not dividing Q}(1-1/(p-2)), the class prime 2 excluded. The upper bound below gives the matching order, including the class scale. All constants below are fixed after the geometry of A; x-thresholds can depend on Q. If the original squarefree 2u condition is also retained in B, the same arguments hold (upper bounds drop it and the R44 lower survives its negligible loss).

The new statements are actual upper estimates on this genuine prime cohort, not predictions on the Cramér model. Neither an asymptotic power-level divisor comparison nor a twin-prime lower bound is claimed.

## 1. A genuine high-prime pin upper on the true N-prime cohort

There is a fixed delta_0>0 depending only on the original candidate geometry such that for squarefree D<=x^{delta_0}, with all prime factors >w and coprime to Q, one has

    C_D := sum_{true cohort} a_x(u) 1_{D|P}
         << [X_A K_Q(w)/(phi(Q)L)] / D
         << B g(D),                   g(p)=1/(p-2).                  (1)

Indeed use the exact positive slot-deletion convolution of #011, primary build/sections/06-congruences.tex (cg:prime-convolution). Fix all ordinary/group slots but its one designated prime q from the highest positive-power ordinary band, write u=V_0 q and use its nonnegative coefficient b_0(V_0). On nonempty support the q interval has scale Y=x/V_0 between fixed powers >=x^{c_0}, with c_0>0 fixed by that band. Moreover

    sum b_0(V_0)/V_0 << H_Q H_P,       X_A asy x H_Q H_P/L.

The first bound is the original harmonic slot mass calculation with one slot removed. Fixed normalization of that slot costs only a constant. Because A is retained, its actual parity and all other ordinary/group requirements are still on V_0. No prime distribution of N is used for this upper bound.

For D|P=2V_0 q+1 a sharing prime of V_0,D is impossible. Otherwise the fixed u class and this pin determine one reduced q progression modulo QD. The class is legitimate since V_0 is coprime to Q and all p|D are odd. Its free interval length is O(Y/(QD)), with a containing interval of comparable length, >=x^{c_0-delta_0-o(1)}. Choose delta_0<c_0/4.

In that actual progression retain the following necessary rough tests: q and N=2V_0q+3 have no primes up to z_0=x^theta, with theta fixed sufficiently small; P has none up to w. The true q and N primes exceed z_0. For each p outside QD and V_0, the three forbidden roots q=0, N=0, P=0 are distinct, since p>=5. The first two are tested at p<=z_0, the third at p<=w. At a prime dividing V_0 the two shifted forms are automatically units (all prime factors of V_0 are >L^20); at Q the prescribed class gives units, at D the pin gives q,N units and lies above w. The densities are <=3/p, bounded away from one. An even upper block polynomial of fixed starting depth h_0 (with growing degrees down log-half blocks as in R33) has support z_0^{4h_0+4}. The independent local expectation is at most a fixed multiple of the surviving Euler product, by the summable block factorial errors; the one-dimensional progression count has O(1) error per residue. Summing the coefficients and <=3^omega(d) residue counts gives O(z_0^{4h_0+4} L^C), power-small against Y/(QD L^C') if theta is sufficiently small after h_0.

The surviving product is <<1/(L^2 log w). The corrections for V_0 are 1+o(1) by the reciprocal bound for prime factors >L^20; removing D costs a uniformly bounded factor because for D<=x^{delta_0} with min prime>w,

    sum_{p|D}1/p <= sum_{w<p<=L}1/p+O(log D/(L log L))=O_{a_w}(1),

interpreting the first sum as zero when w>L. Removing the fixed primes of Q costs an absolute bounded factor (M fixed; thresholds may depend on it). The base 1/Q can be replaced by 1/phi(Q) in the upper bound. Thus for each actual V_0 the count is at most C Y/(phi(Q) D L^2 log w). Its rounding bound is uniform relative to this scale; summing the nonnegative coefficient b_0(V_0) is legitimate. The harmonic and mass identities prove (1), including D=1 and K_Q(w) asy 1/log w. The constant may depend on delta_0, theta, fixed geometry and a_w; it need not deteriorate with a subsequent smaller pin exponent. This is a dimension-three sieve because q is an actual prime slot and N is a true prime, not an unweighted sieve on all possible u.

In particular let T_x be *any* collection of actual primes w<p<=x^{delta_0}, outside Q, with sum_{p in T_x}1/p <=epsilon. A direct union bound from (1) shows that removing all P having any factor in T_x deletes at most C epsilon B. For sufficiently small fixed epsilon the surviving actual N-prime cohort has at least B/2 weight. This gives genuine positive supply with **arbitrary prescribed sparse positive-power neighboring prime palettes excluded**. For example one fixed short exponent interval [x^sigma,x^{sigma+eta}] within this range has reciprocal mass log((sigma+eta)/sigma)+o(1); choose eta small after sigma. All the true primes in that interval, not a randomized subset, can be excluded. It does not remove every prime between w and x^tau, whose harmonic sum grows without bound. No fixed-power lower roughness theorem follows by iterating this statement over an unbounded total harmonic mass.

## 2. Upper bound at the hard-roughness scale, including bounded factor-class tests

Let J_tau(P)=1_{P^-(P)>x^tau} with fixed tau>0. Repeat the preceding actual one-slot upper calculation, now also requiring the third root P to be avoided up to x^{min(tau,theta)}. All pin primes of D must exceed x^tau (otherwise J_tau times the pin is zero). The same fixed progression and uniform small-power level apply; the third Euler contribution is now O_tau(1/L). For every nonnegative factor mask F(P)<=1 (in particular the all-prime-factors-in-C indicator F_C, whenever its residue definition is appropriate),

    C_D^{tau,F}:=sum_{true cohort} a_x(u) J_tau(P) F(P) 1_{D|P}
                 <<_tau X_A/(phi(Q) L^2 D),                          (2)

on the same pin range D<=x^{delta_0}. This is an upper at the required hard-roughness scale B K_hi, with K_hi of order log w/L. No positive lower bound at that scale is established.

If a signed cyclic lower polynomial P_x has squarefree coefficients of modulus <=1, then on this hard gate |P_x(P)|<=2^{2/tau} for large x, since P~x and Omega(P)<=2/tau. Its actual mass on rows whose P has any divisor in a high prime palette T_x subset (x^tau,x^{delta_0}] is consequently bounded in absolute value by

    <<_tau [X_A/(phi(Q)L^2)] sum_{p in T_x}1/p.                       (3)

Thus discarding a sparse palette can be paid at the **hard** density scale, not merely the much larger B scale. This is an actual absolute error estimate for any bounded F, not a relative lower bound for the hard-gated model. The R44 positive true-prime model atom is for P log-rough; imposing J_tau on P does not automatically preserve its positive main. Also the original cyclic class a in R44 is imposed on N, and does not make a-2 a primitive class on P. If a cyclic mask is instead used on P, its fixed-class forcing conditions have to be checked separately. Proof (2) needs only F<=1, not such a forcing claim.

## 3. Actual smaller-radius quadratic upper, retaining its signs

Use the original Selberg scheme of R30/R31 on the primes outside Q, p>=5. Set

    g(p)=1/(p-2), h(p)=1/(p-3), G_Q(r)=sum_{d<=r} h(d),
    rho_e^(r)=mu(e) h(e)/g(e) G_{Q,e}(r/e)/G_Q(r),
    S_r(P)=sum_{e<=r, min prime(e)>w, e|P} rho_e^(r).

Here the sums are squarefree on the indicated primes, G_{Q,e} restricts d coprime to e, and |rho_e|<=1. These are the full model-optimal coefficients, not a reoptimization on the low-conditioned support. The full independent square has expectation 1/G_Q(r); its high-only square is the restriction of that square when all bad indicators <=w are fixed zero.

For any squarefree D<=x^{delta_0} with every prime factor >max(w,r), and r<=x^{rho_0} for sufficiently small fixed rho_0<=theta, the stronger actual estimate is

    (1/B) sum_{true cohort} a_x 1_{D|P}|S_r(P)|^2
       << g(D) min(1, log w/(1+log r)).                               (4)

To prove it, retain the same actual one-slot progression and old upper block polynomial of (1), now multiplying by the nonnegative whole square. Its expansion is legitimate: the square's signed lcm coefficient is at most 3^omega(d) in absolute value, and the combined modulus support outside the base is <=z_0^{4h_0+4} r^2. Take theta and rho_0 small enough that this remains below x^{c_0/3}. The resulting absolute progression rounding is power-small relative to Y/(phi(Q)D L^3), by the same per-residue O(1) count and fixed divisor moments. This pays the signed expansion *only in the upper majorant lattice*, not a signed Type-II assertion.

In the independent CRT residue model, test each high P-bad indicator B_p, w<p<=r, together with the old q,N low-rough exclusions. These old two roots at high primes are disjoint from the P root. Condition on an arbitrary pattern of the high B_p indicators. The conditional old density is zero at a P-bad prime, at most 2/(p-1) at a P-good prime (one root at a p|V_0 coordinate, where P-bad is impossible); elsewhere it is the original density. The conditional probabilities remain independent between primes and satisfy the same uniform block bounds. The fixed even upper block polynomial therefore has conditional expectation at most a fixed constant times the conditional exact old survival, for **every** B-pattern, by the original block factorial estimate. Multiplying by the entire nonnegative function |S_r|^2 and averaging gives

    E[U_old |S_r|^2] <= C E[I_old |S_r|^2].

Conditional on all old exclusions, the high P-bad probabilities equal g(p)=1/(p-2) at p not dividing V_0, since exactly two other classes have been removed. At p|V_0 the probability is zero. Since these latter primes are >L^20, their likelihood-ratio cost for any surviving vector is <=prod_{p|V_0}(1-g(p))^-1=1+o(1). All pins D exceed r, so no active square prime is prescribed by them. The independent g expectation is

    E_g |S_r|^2 <= C min(1, 1/(G_Q(r) K_Q(w)))
                <= C min(1, log w/(1+log r)).

For r<=w the square is simply 1; for r>w the nonnegative full square and its exact energy give this bound by conditioning on the low event. The old surviving Euler product and the harmonic sum over V_0 are exactly those paid in (1). This proves (4). In particular this proof does not try to insert the individual upper C_D estimate as equality into a signed quadratic. The large constant from replacing the two prime predicates by roughness remains; (4) is not a model-optimal or factor-two energy estimate.

## 4. A new deletion of high-coefficient support at the true-prime cohort

Let R=x^b be a sufficiently small fixed radius within the pin/rounding range, fix 0<kappa<1, and for a squarefree e<=R let D(e)=prod_{p|e,p>R^kappa}p. Consider the actual high-only square-root polynomial S_R on P. Delete the terms for which D(e)>R^{1-delta}, with fixed sufficiently small 0<delta<kappa. Write the deleted polynomial as T_delta, so S_R=S_keep+T_delta, with all old rho coefficients unchanged.

For a deleted macro product D put r_D=R/D<R^kappa. Every remaining factor of e is <=r_D, and the exact Selberg recursion gives

    rho_{Df}^(R)=mu(D) h(D)/g(D) [G_Q(r_D)/G_Q(R)] rho_f^(r_D).

Consequently T_delta is the sum of 1_{D|P} times this signed scalar times S_{r_D}. Each real P~x has O_{b,kappa}(1) macro prime factors, hence a bounded number of such D. Apply bounded-overlap Cauchy and (4); the scalar has modulus <<(1+log r_D)/L. The reciprocal mass of macro products with log D/log R in any interval of width Delta is O_{kappa}(Delta+1/L), by fixing the bounded number of other macro primes and applying the reciprocal-prime sum to the final prime. Therefore

    E_true |T_delta|^2 <<_{b,kappa} delta^2 K_hi + o(K_hi),
    K_hi=K_Q(R)/K_Q(w) asy H/L, H=log L.                             (5)

Indeed for 0<=t=log(R/D)/log R<=delta the summand apart from g(D) is bounded by C(t+1/L)^2 min(1,(log w/L)/(t+1/L)); its maximum times the harmonic mass O(delta+1/L) gives (5). All constants can be fixed before choosing delta small. The same estimate holds in the independent high g-law by the bounded harmonic moments of its macro prime count and independence of smaller-prime indicators. Thus the actual **true N-prime cohort** permits the same fixed positive-width macro deletion as the earlier switched high-semiprime cohort R34; it is not an assumption transferred from that different population.

If the purpose is a Selberg **upper** test at radius R, a sufficient further signed input is only the test on the retained coefficients with margin at their conditioned model scale. In particular the full model high square energy is (e^{gamma_E}+o(1))K_hi as in R30/R31, and its retained norm differs by O(delta sqrt(K_hi)). Any actual retained test energy <=(2-eta)B K_hi with fixed eta>0 implies the analogous bound with a slightly smaller margin for the full square by (5), choosing delta small. Pointwise the full square majorizes the no-factor-to-R event on this cohort. This controls an upper bound, **not** a positive lower bound for P roughness or P prime.

## 5. A minimal *one-sided* comparator for a bounded cyclic lower polynomial

On the same actual cohort, or on the specified compatible real/model population in the prime-forcing comparison, let a genuine hard gate J_tau and bounded F_C indicator be inserted, and keep the original signed divisor expansion P_x=sum_d lambda_d 1_{d|P}. If the cyclic forcing is on the other integer rather than P, one must relabel this formula to its actual variable; do not identify the classes a and a-2. Every pin containing a prime <=x^tau is zero on the hard gate, so its only relevant indices are d=1 and squarefree d of prime factors >x^tau up to its original small positive-power level. The bound |P_x|<=2^{2/tau} holds pointwise, without clipping or changing this expansion.

Write R_d and M_d for the actual and the correct model sums with these *same* gates, class, full weight, and d pin. If a positive model atom with comparator mass M_*=sum_d lambda_d M_d>0 is separately established at the chosen hard-gate normalization, it suffices to prove

    sum_{lambda_d>0} lambda_d (M_d-R_d)
       + sum_{lambda_d<0} |lambda_d| (R_d-M_d) < M_* .               (6)

This is exactly the adverse one-sided signed discrepancy for the desired lower comparison. There is no need to ask for a multiplicative main or a full L1 estimate for all masks. Inequality (2) gives genuine upper control of the actual negative-coefficient sector at this scale and (3) permits removal of a sufficiently sparse high palette when relative to a known hard-gate margin. But it does not estimate the needed positive-coefficient lower terms (especially d=1), nor does it bound the total adverse signed discrepancy below M_*. The upper quadratic deletion in section 4 and this lower cyclic comparator are different tests. The high fragment remaining after these rigorously controlled subsets, and a positive fixed-power neighboring lower on this true-prime cohort, remain unproved. No twin-prime conclusion follows.
