# Both endpoints above x^.0304 (and a distinct x^.0323 raw contrast): centered short union and genuine covered-divisor factorability

This is a new choice of the fixed R120 asymmetric parameters and a new actual distribution step on the short divisor side. Merely replacing the previous numbers in the worst-modulus bound does not attain the stated cutoff. We use the larger classical well-factorable level on precisely the divisor slot vectors that really admit every capacity split, and ordinary BV on their complement. The main output is the centered high-high lower at h=v=.0304, and a different unscaled comparison with at most 30 factors at h=v=.0323. Neither upper needed to prove twins is established.

Keep the original physical half-slab, both literal orientations at shift ±2, H=Pi_2 x/L and T=N_2/(H/L). For each new fixed u,v with 0<v<u<1/2 and u+v<1/2, let A=A_{u,v} be the genuine R120 asymmetric semiprime weight (min prime r>x^v, weighted log r/log m through r<=x^u, thereafter one), P the prime indicator, U the high Vaughan sum d>x^u,l>x^v, and B=U on Omega>=3, P^+<=x^(1-u), zero otherwise. Write a=log((1-v)/u), R_P=sum BP, R_A=sum BA, D=R_A-aR_P, R=R_A-R_P. QAA is the actual two-semiprime product weighted by both endpoint logs, S is the mixed weighted mass, and QPP/H=2T+o(1). All these definitions change with the chosen u,v; old W'' corrections and old protected credits are not transported.

The general R120/R138 argument, separately for the two real sources P and A, gives

    R_P = S+QPP-2H+o(H),
    R_A = S+QAA-2aH+o(H).                               (1)

The bare ordinary A mass coefficient really is a (integrate v..u with 1/(1-t), u..1/2 with 1/[t(1-t)]). The source-specific short AP laws at d*l<=x^(u+v) follow from R121's actual prime-product distribution, with the fixed positive minimum height v and the actual independent boxes/slab/ratio weights. The elementary U semiprime formula, exclusion of largest prime >x^(1-u) and proper-power tail are as in R138; they remain valid without assuming squarefree m in the exceptional large-factor identity.

## 1. Retune the low atoms when h>=v, and eliminate the T2 fork

Define short sums T1=sum_{d|m,d<=x^u} mu(d)log(m/d) and T2=sum_{d*l|m,d<=x^u,l<=x^v} mu(d)Lambda(l). The exact Vaughan identity on the dyad is Lambda=T1-T2+U. On a low parent P^-(m)<=x^h a dyad prime is impossible, and prime powers cost power-small. For semiprimes U=-A log m and B=0; for larger degrees B=U except for the same proper-prime-power complement tails when the largest gate fails. Thus on this entire low set, with no additional roughness or squarefree assumption,

    B=-T1+T2+A(m)log m

in the real signed sums up to o(H). If h>=v, then on the high parent set S_h=1_{P^-(m)>x^h} one has T2=0 exactly.

For clarity define QAA_low and QAA_high by dividing the two **orientation contributions** in QAA according to the roughness of parent m; likewise S_low is the mixed contribution A(m)log m P(y) with parent m low. Thus QAA_low+QAA_high=QAA and S_low>=0. These definitions do not presume both endpoints high when h>v. Let

    E_D_low=sum_{m low}(-T1+T2)(A(y)-aP(y)),
    E_R_low=sum_{m low}(-T1+T2)(A(y)-P(y)).

The exact retune and (1) imply

    D_high-QAA_high=(1-a)S+a S_low-a QPP-E_D_low+o(H),
    R_high-QAA_high=2(1-a)H+S_low-QPP-E_R_low+o(H).     (2)

This is the favorable low-atom sign: the positive mixed low mass is not subtracted. There is no T2 rough-sieve gap in either E bound. Indeed unrestricted short T1-T2 has the common actual Type-I main from R120, and hence

    E_G_low = sum_all(-T1+T2)G(y)+sum_high T1 G(y)      (3)

for either signed source G. In the centered G=A-aP case, the first sum is o(H), since the actual bare mass difference of the two sources is o(x/L) in each orientation. The principal of the second sum is also o(H), because its common reciprocal coefficient and fixed-h rough local factor multiply this same centered mass difference. The coefficient sum is bounded at fixed h by the finite ordinary rough divisor measure below; no approximation of its principal by a limiting Dickman integral is needed to cancel a center.

For the unscaled G=A-P case the unrestricted short main still cancels the leading T1 high principal, whose normalized coefficient divided by L is

    (1-u)rho(u/h)+h int_0^(u/h) rho(t)dt.

Its leading h e^EulerGamma recovers the unrestricted constant 2Pi_2 times the source total, as in R132/R138. The remaining tail costs at most

    P_tail(h,u)=(4/h)(1-u+2h)/floor(u/h)!              (4)

by rho(t)<=1/floor(t)! and its integral tail; our two sources have total ordinary mass below 2x/L in both orientations. The new numerical unscaled choice has u/h>11, so this tail is tiny but explicitly paid.

We will choose **v=h exactly** in the two numerical applications. This is allowed in R120, whose requirement is 0<v<u<1/2 and u+v<1/2. Then A is zero on every low parent (including equality), QAA_low=S_low=0, and all nonzero P/A partner rows have that endpoint high as well. Consequently every D_high and R_high term is a true **both-high** row; QAA_high=QAA on this choice. We write D_HH,R_HH there. In a strict h>v variant, (2) remains valid but the assertion that both endpoints are high requires separately paying the small partner band v<t<=h; it is not silently included in (2).

## 2. A genuine well-factorable divisor attach on a large part of T1

Use B0=.4999 and B*=.5709 (below 4/7). A short divisor d of m on S_h is squarefree and h-rough after the usual rough squareful deletion, which is O(x^(1-h+o(1))) even with fixed divisor weights. Let w=log d/L<=u. The proposed large-level covered condition is that every prime of d has height <=c=.285. Both numerical choices below have u=.37<2B*/3 and c<B*/2, with strict gaps.

We justify factorability of the **combined coefficient**, not just a generic support claim. For a fixed actual prime-slot exponent box for d, let s_1<=...<=s_k be the upper bin endpoints and W=sum s_i (use interior boxes W<=u). Assign the residual linear sieve level D_s=x^(B*-W), threshold x^h. For the intended covered boxes all s_i<=c and W<2B*/3. Write r=B*-W. The maximum gap between the subset sums of the s_i is at most

    max_i max(0, s_i-sum_{j<i}s_j).

This follows inductively: adding the next slot unions the old subset sums with their translate, so an additional uncovered gap can only be the old maximum gap or the gap between the two bounding intervals. Since W<2r, at most one slot can exceed r. If it exists it is the last; its outer gap is 2s_k-W<=B*-W=r since s_k<=B*/2. Every earlier gap is <=r as well.

Consequently for **every** capacity split Q1 Q2=x^B* there is a fixed partition of the actual slots into the two sides, with first sum s between max(0,log_x Q1-r) and min(W,log_x Q1). There is then room for the selected prime products on both sides, and dividing the capacities by x^s and x^(W-s) leaves two capacities whose product is D_s. Use the ordinary Iwaniec well-factorable remainder for the upper or lower linear sieve at D_s. In any split choose its factorization at these remaining capacities; convolve the selected actual prime interval indicators on their respective sides. This gives the genuine well-factorable **combined** coefficient at level x^B*, up to a bounded scalar: the number of ways of selecting the prescribed rough prime slots from a modulus is bounded by a fixed constant since each selected slot has height >h. The parity sign mu(d) is fixed for this vector. The normalized log coefficient 1-w in T1 can be frozen to any representative of the fixed fine box, making an arbitrarily small positive approximation error as the boxes are refined. This proof applies to all capacity splits, rather than asserting that membership in a support implies factorability.

Group actual slot assignments within independent prime interval boxes, removing ordering multiplicities by the fixed slot factorials. Repeated large prime values can be dropped in these factorizations even in their signed AP evaluation: moduli containing a repeated prime >=x^h have a reciprocal-square power saving in the principal and the elementary positive multiple upper, plus x^(B*+o(1)) total rounding with fixed divisor multiplicities. The residual small sieve divisor uses primes <=x^h and is disjoint from these slots. The individual well-factorable remainder summands may need their prime-set and squarefree restrictions: use the completely multiplicative support restriction and the exact squarefree-weight Fourier remedy of R118/R127. For a squarefree indicator expanded over k0^2|e, the large k0>L^J part of its principal and raw positive count is bounded by the reciprocal-square tail and x^(B*+o(1)); for k0<=L^J use the finite expansion into completely multiplicative valuation characters, paying the fixed log loss. Twists preserve factorability of the original remainder summands and attach the genuine slots as above. These are the same already audited support remedies in R127, with all selected prime heights now bounded below by the fixed h.

Apply BFI on the actual prime source and Wu Lemme 7 on the actual two-prime product source A, both at the fixed residue ±2, at working level x^B*. The A source is the genuine product with both factor heights bounded below by v>0; its piecewise ratio weight is treated in independent actual prime interval boxes as in R118/R127. For each chosen positive d-vector, the cofactor sequence on m/d has the reference source total X_G times the actual sum of 1/phi(d) in the vector, and low residual density 1/(p-1). The reference total itself uses only d at height <=u<.5. The combined modulus d e in a residual divisor sum supplies the actual progression with its fixed reduced residue. Its principal density separates exactly in the disjoint d,e slots; any excluded source prime is >=x^v so the reciprocal-square unit removal is power-small in the weighted aggregate. The genuine upper and lower sieve remainder is now a fixed finite sum of the just-factorable combined coefficients. Thus its signed AP error is arbitrarily log-small by the actual distribution theorem, not by estimating each r(d e) individually and not by any two-root prime theorem.

Use finitely many fixed log-height boxes and refine after the x limit. Partial boxes at w=u or the c threshold can be treated by ordinary positive sieve estimates for the arbitrarily thin profile boundary, whose actual reciprocal measures tend to the same finite ordinary prime-slot integrals. Their normalized error tends to zero with the mesh, with fixed h. All source box and slow-log costs are absorbed with initially arbitrarily large fixed log precision. In the uncovered d sector we keep the ordinary BV level B0 and its ordinary positive lower/upper sieve. The positive center comparison may now use s=(B*-W)/h on the covered boxes, and s=(B0-W)/h on the uncovered boxes. Statements about an unrestricted coefficient merely supported at level B* are NOT made.

## 3. Centered fork once, and the genuine height measure of the uncovered divisors

All sieve evaluations here are for the ordinary positive source P or A. In each d group, their actual h-rough counts lie in the respective linear-sieve intervals f(s),F(s) times their own common principal, plus the weighted o(H) errors. Write X_A=a X_P+o(x/L) in either orientation. For A-aP the difference of the two evaluations has absolute limit bounded by (F-f) times the **one** common leading principal a X_P V_h sum 1/phi(d), not the sum of two fork allowances. Each normalized monomial sign is put outside that comparison. For A-P, relative to its common signed principal, the upper endpoint error is (F-1)a+(1-f), and the lower endpoint error is (1-f)a+(F-1), times X_P; because a<1 each is <=F-f. This saves a fork also in the unscaled comparison without assuming the two sources have identical sample counts.

Let g(s)=rho(s-1)/s. Use the exact F(s)-f(s)=2e^EulerGamma g(s). In units H, the 2e^(-EulerGamma) prefactor from the two-orientation local product and bare P mass cancels it, leaving exactly 4a/h multiplying the centered integral, and 4/h in the unscaled case. The actual positive log coefficient in T1 is at most 1-w+o(1), not the coarser maximum one.

For recurring reciprocal sums, the ordinary positive h-rough divisor-log measure M_h has mass one at zero and density m_h(w)=omega(w/h)/h above h. This is the finite Mertens convolution and recurrence in R136, w m_h(w)=M_h([0,w-h]); equivalently t omega(t)=1+int_1^(t-1)omega(s)ds for t>=1, with the integral absent below 2. The density is an ordinary compact limiting measure, never an individual large-modulus relative law.

An uncovered d must have one slot larger than c, and at most one since 2c>u. The remaining slots have total height <u-c. Its limiting density on c<w<=u is therefore

    b_h(w)=1/w + int_h^(w-c) m_h(z)/(w-z) dz,

where an empty integral is zero. The first term is the single-prime d; the others follow from the genuine distinct-prime reciprocal convolution with its large slot uniquely distinguished. Since w-z>=c,

    b_h(w) <= [1+I0(w-c)]/w+I1(w-c)/(w c),              (5)
    I0(t)=int_h^t m_h(z)dz, I1(t)=int_h^t z m_h(z)dz.

This follows from 1/(w-z)<=1/w+z/(wc). Both I integrals are zero when t<h. It is tighter than treating every large d as an uncovered single slot, or bounding its relative mass by one.

The positive fork integral for T1 is at most

    J(h,u)= g(B*/h)
        + int_h^u (1-w)m_h(w) g((B*-w)/h) dw
        + int_c^u (1-w)b_h(w) g((B0-w)/h) dw.           (6)

The first term is d=1, the next pays all d at the stronger fork (overpaying the covered part by including bad d), and the last pays the uncovered d at the ordinary BV fork. This deliberate overcount is safe because all coefficients in the error budget are nonnegative. In particular we do not subtract an upper of the bad density from an upper of the total.

Thus the actual signed E_D_low costs at most

    limsup |E_D_low|/H <= (4a/h) J(h,u),                 (7)

and E_R_low costs at most (4/h)J(h,u)+P_tail(h,u). In (7) the leading main has canceled by centering with the true source normalizers and the exact high T2=0. In the unscaled case we separately retain the Dickman tail (4). These are whole signed comparisons, not estimates merely of favorable cells or incidence weights. Fixed continuous integral approximations and the actual log bins are chosen before x grows; no varying h, d-specific relative law, or beyond-half arbitrary-modulus assertion has been used.

The companion exact script uses the ordinary R132 outward rho grid and a second rigorous cell-upper recurrence for omega: on [i/N,(i+1)/N] upper-bound the integral endpoint at (i+1-N)/N and divide by i/N. All required earlier cells are already stored, with directed rounding. Its cumulative masses and first moments give outward upper bounds for I0 and I1 in (5), using the upper endpoint of each w cell. Evaluate the decreasing g at the upper w endpoint, the coefficient 1-w at the lower endpoint, and the denominator of (5) at the lower endpoint (at least c). Round every rectangle upward. This proves the following explicit budgets without a numerical ODE solver.

## 4. Two actual high-high transfers (different fixed parameters, no addition)

### Main centered case: u=.37, v=h=.0304 (maximum parent degree 32)

The new a=log(.9696/.37) lies below .963380609677 and above 1-.19, so 0<1-a<.19. The new A weight pointwise dominates the older R135 A on every genuine semiprime of least height >=.12: cutoff v<.12, jump u=.37<.48, and unchanged log ratio below the earlier jump. Therefore the **same actual unweighted** P-source C(u_cut)/W witnesses supply S/H>=.583974674154-(2/3)T+o(1), as in R138. The true A-source parent cuts gamma>=.12 and opposite semiprime cuts >.19 in R135 genuine-A-source-joint-frontier also supply

    S/H+QAA/(.19H) >= K+o(1),   K=1.137348756557.

All the included AA rows are above h at both ends; at v=h every other true P/A pair is as well. These lower bounds concern the same new actual weights, not the old frozen positive upper. From (1) and 1-a<.19,

    D/H >= (1-a) K-2a T+o(1).

At v=h the low retune has no S_low or QAA_low, so D_HH=D-E_D_low. The companion directed calculation gives the covered integral (including d=1) <=.000001092705, the additional uncovered integral <=.000279469686 and (4a/h)J<.035564258701. Consequently the new actual whole comparison is

    D_HH/H >= .006084759349 -1.926761219354 T+o(1).     (8)

All prime factors of both endpoints in this remaining raw sum are >x^.0304; the parent has at most 32 factors, counting multiplicities (33*.0304>1). Its largest-factor gate is x^.63. A genuinely independent same-quantity upper D_HH/H<=.004 on arbitrarily large slabs would imply T>.00108 there eventually. **This upper is not proved.** The new centered contrast D_HH-QAA lower from the mixed-only witness is not positive under this worst fork, and is not asserted to give another positive threshold.

### Separate unscaled case: u=.37, v=h=.0323 (maximum parent degree 30)

Here a=log(.9677/.37)<.961419116249. This is another fixed source weight, not an alternative inequality to add to (8). With the same covered divisor constants and its own h, the covered integral is <=.000003647521, the additional uncovered integral <=.000531257300. The exact calculated unscaled (4/h)J is <.066242082872 and the principal tail (4) is <.000002154947 (u/h>11). In (2), v=h again means that QAA_low=S_low=0 and every included P/A partner is high. Therefore the actual unscaled contrast satisfies

    (R_HH-QAA)/H >= .010917529684 -2T+o(1).            (9)

Here the parent has at most 30 factors (31*.0323>1), and both endpoints have all factors >x^.0323. An independent upper on this same high-rough unscaled contrast of .008 on unbounded slabs would imply T>.00145 eventually. This comparison comes from the correctly signed ordinary baseline 2(1-a), not the centered D witness, and its upper has not been established either. It attains a further degree reduction at the expense of using a different signed target. It is not a centered D positivity assertion for the second parameters.

## 5. Scope and the actual upper still missing

The improved level on the covered divisor sector is essential to the above payments; the ordinary BV fork at .4999 on *all* d does not give these positive high-threshold results. The noncovered sector still carries most of the integrated error and is a genuine large-prime position in d. The proof does not handle it at .5709 by declaring it factorable. The higher rough threshold is achieved by eliminating T2 from the high short expression, paying the centered fork once, and the proved actual covered factorization. It is not a new conjecture about prime pairs.

The existing source-type parity obstruction also remains relevant: for either new A, C* of R126/R136 has S/H->4a, QPP=QAA=0 and the true-coordinate row lower comparisons above, with the original short moment inputs. The actual low-union and covered-box short arguments only use such one-sided moments; C* supplies those principal laws even beyond these levels. Indeed in C* itself (not in the real physical problem) one may run the high T1 fork on **all** d at total level .9, because its conditional divisor moments hold at any fixed exponent below one. The crude density <=1/h then gives a model error bounded by (4/h)(u/h)g((.9-u)/h)<1e-9 in both selected geometries; for its centered case no principal tail is needed, and for its unscaled case pay (4). The limiting C* full centered value 4a(1-a), respectively full unscaled contrast 2(1-a), therefore gives explicit high-high model lower >.141 or >.07715 respectively, much larger than the corresponding requested upper. This is only a model evaluation with its own stronger moment law, not an extension of the physical AP level. It can copy all actual low-prime physical pairs below the new h while retaining these complementary high-high weights, since v=h and no P/A x P/A pair lies in that copied set. As in R136, one must not assert every extra arbitrary actual cross-label or arbitrarily precise hybrid conditional moment is thereby preserved. In particular these new support reductions and the lower source constraints do not supply the missing high-high signed upper. Any such upper sufficient for (8) or (9) has to use additional real fixed-shift correlation information, not just the paid small-union fork. The original old W'' positive credits and upper budgets are not reused.

The analytic inputs are the actual R120/R121 short comparison, BFI and Wu at the genuine factorable levels (R118/R127), ordinary Iwaniec linear-sieve f/F, and the proved ordinary reciprocal simplex density; their scope is as stated above. All numerical constants are exact rational checks, not new Lean validation of analytic distribution theorems.

Replay: python covered-divisor-center-budget.py
