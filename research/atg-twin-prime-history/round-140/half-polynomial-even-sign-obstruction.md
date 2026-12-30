# Critical half Möbius polynomial: an all-even-degree sign obstruction

This note is for the new R140 half-divisor comparator only. It is not added to the separate R139 `h=v=.0323` raw-Vaughan ledger. Write `L=log x`, `H=Pi_2 x/L`, `M=H/L`, use the fixed physical half-slab and both orientations as in that investigation. On a squarefree parent with the actual distinct prime-factor log ratios `t_i=log p_i/log m`, we have exactly `sum t_i=1`. Let `F` be a nonzero odd polynomial with `F(1)=1`, put `f(t)=F(1-2t)`, and define

    W_k(t) = sum_{S subset [k], sum_{i in S}t_i <= 1/2}
                 (-1)^|S| F(1-2 sum_{i in S}t_i).                 (1)

Off squarefree integers the proposed physical weight is zero. The function (1) is continuous on the open simplex, since `F(0)=0`; ties at `1/2` contribute zero. Write `A_f(t)=1-f(t)` for `0<t<=1/2`. The actual prime weight is 1; the actual squarefree two-prime weight is `A_f(t)` at the lesser log ratio. The ordinary bare semiprime coefficient in units `x/(2L)` is

    a_f = int_0^(1/2) A_f(t)/(t(1-t)) dt.                         (2)

All assertions below distinguish tests on log-factor profiles, on genuine ordinary prime products, and on actual shifted pairs.

## 1. What complement cancellation does and does not give

Pair a subset with its complement. Oddness gives the opposite polynomial value, and the Möbius signs differ by `(-1)^k`. Consequently the unrestricted complete finite difference is `2W_k` when `k` is odd and is zero when `k` is even. For odd `k>deg F` this proves `W_k=0` identically, including true squarefree factor profiles. For even k the full difference identity is tautological and does not bound the half-interval sum.

**Theorem.** Every fixed nonzero odd polynomial `F` as above has both signs among its even-degree half-sums: for all sufficiently large integers n, the average of `W_(2n)` under the *uniform* positive probability measure on the unit `(2n-1)`-simplex has nonzero sign alternating with n. In particular for arbitrarily large even degrees there are nonempty open profile sets with positive `W_k`, and for arbitrarily large even degrees there are such sets with negative `W_k`. This requires neither assumptions about primes nor about adjacent arithmetic correlations. It is an unrestricted-degree obstruction and by itself says nothing about the first positive degree below a prescribed finite cap.

**Proof.** For the uniform probability simplex with k coordinates, the sum of any j coordinates, `0<j<k`, has density

    (k-1) binom(k-2,j-1) t^(j-1)(1-t)^(k-j-1),  0<t<1.

This follows from the two independent simplex-volume factors of the slice of fixed sum t and normalization by the Beta integral. Therefore, defining `P_j` as the ordinary Legendre polynomial, the Jacobi polynomial expansion gives

    E W_k = 1-k int_0^(1/2) f(t) P^(1,1)_(k-2)(1-2t) dt
          = 1-int_0^1 F(s) P'_(k-1)(s) ds
          = int_0^1 F'(s) P_(k-1)(s) ds.                          (3)

For completeness the polynomial identity in the first line is the Bernstein expansion

    P^(1,1)_(k-2)(1-2t)
      = sum_{i=0}^{k-2} (-1)^i binom(k-1,i)binom(k-1,i+1)
                   t^i(1-t)^(k-2-i).

Indeed the j-subset coefficient equals `(-1)^j binom(k,j)(k-1)binom(k-2,j-1)` and its absolute part equals `k binom(k-1,j-1)binom(k-1,j)`. The derivative relation `P'_(k-1)=(k/2)P^(1,1)_(k-2)` is equivalently the differentiated Legendre Rodrigues polynomial, so the displayed identities can also be verified by elementary differentiation. In the integration by parts, `F(1)=1`, `P_(k-1)(1)=1`, `F(0)=0`. Equation (3) concerns the *uniform simplex*, not the reciprocal-weighted prime-product simplex.

Write `F'(s)=sum_{j=0}^J b_j s^(2j)`, and take n>J. The elementary integral

    int_0^1 s^(2j) P_(2n-1)(s) ds
     = (-1)^(n+j+1) (2j)! (2(n-1-j))!
                    / [2^(2n-1) (n-1-j)! (n+j)!]                (4)

is exact. Insert Rodrigues' formula for `P_(2n-1)`, integrate by parts `2j+1` times (all earlier boundary terms vanish), and evaluate the even derivative of order `2(n-1-j)` of `(s^2-1)^(2n-1)` at zero. The boundary at one vanishes by its high order of zero. This proves (4). The ratio of absolute value for index j+1 to index j in (4) is

    (2j+1)(2j+2) / [2(2n-3-2j)(n+j+1)] = O_J(n^-2).

The first nonzero coefficient of F' thus dominates the finite sum (3) for large n and its sign alternates. Continuity proves the open-set conclusion, with an interior point and a compact smaller open box in each nonzero sign set. QED.

A finite-h restriction is different: fixing all `t_i>h` caps k at `floor(1/h)`, so this large-degree argument alone cannot rule out a different polynomial designed just for that cap. For instance `F(s)=s^d` with d odd and `d>=K-1` gives a nonnegative (1) on every degree `k<=K`. This follows by writing (1) as the finite difference of `(1-2t)_+^d`, whose derivatives through order d+1 have alternating signs (the final one may be a measure). However in this example `f(t)<=(1-2t)` on `[0,1/2]`, so (2) is at least `2 log 2>1`; it cannot give the desired positive main coefficient with `F'(1)>0` and `a_f<1`. No assertion about impossibility for every finite cap and every signed choice of F follows merely from (3).

## 2. Already a four-factor obstruction for economically useful nonnegative A

Suppose `A_f(t)>=0` on `(0,1/2]`. Take the symmetric interior profile `(t,t,1/2-t,1/2-t)` with `0<t<1/4`; the equal coordinates may be perturbed to obtain distinct factors. All mixed pairs are exactly at the cutoff and contribute zero. Thus

    W_4(t,t,1/2-t,1/2-t)
       =1-2 f(t)-2 f(1/2-t)+f(2t)
       =-2+2 A_f(t)+2 A_f(1/2-t)-A_f(2t).                       (5)

If `W_4>=0` for every such profile with each coordinate at least h, then `A_f(t)+A_f(1/2-t)>=1` for `h<t<1/4`. Since `1/[t(1-t)] >= 1/[(1/2-t)(1/2+t)]` on this range and A is nonnegative, (2) implies

    a_f >= int_(1/4)^(1/2-h) ds/[s(1-s)]
         = log( 3(1/2-h)/(1/2+h) ).                            (6)

In particular `a_f<1` rules out all-nonnegative W_4 on unrestricted positive heights (h down to zero). At fixed h it rules it out whenever the explicit RHS exceeds a_f; at `.0323` and `.0304` this RHS is greater than `.96`. The obstruction does not exclude all-nonpositive W_4 for another polynomial, and does not assert either sign of the shifted pair contribution. It specifically prevents eliminating the even remainder by declaring every half-sum nonnegative while retaining the economical semiprime coefficient.

## 3. The adopted degree eleven polynomial fails both signs inside a finite cap

For the actual F chosen by the lead,

    F'(s)=s^2(1-31s^2/10+9s^4/4)^2/(1781/92400),
    F(s)=(30800s^3-114576s^5+186252s^7-143220s^9+42525s^11)/1781.

It is increasing on `[0,1]`, with `F(0)=0,F(1)=1`, so `0<=A_f<=1`. Direct integration in (2), or the identity

    int_0^1 (1-s^(2j+1))/(1-s^2) ds = log 2 + (1/2) sum_{i=1}^j 1/i,

shows `a_f=2 log2-3513/7124` and `F'(1)=2079/1781`. The exact Fraction certificate gives `.893172519457<a_f<.893172519458` and

    .498808157320 < 4F'(1)(1-a_f) < .498808157321.              (7)

This is the same main coefficient as the lead's half-comparator calculation, not a new signed contribution. At equal log heights the exact binomial sum is

    W_k(1/k,...,1/k)=sum_{j=0}^{floor(k/2)} (-1)^j binom(k,j) F(1-2j/k).

For the selected polynomial it gives the following independently checked rational values:

    k   W_k
    3   -1008392/3895047
    4   -2089741/911872
    6    6042194/3895047
    7    69411133440/10267110581
    8    2060677667/466878464
    10  -1863692026/139140625
    13   0

These strict signs persist on compact open profile subsets by continuity. In particular both even signs already occur with degree 4 and 6, with factors all greater than `x^h` for any fixed `h<1/6` (strictly smaller compact perturbations if required). Odd degrees 3 and 7 also have opposite signs within the finite cap relevant to small h. By restricting to boxes of distinct log heights and counting the final prime in the literal multiplicative slab, each such profile box has ordinary bare true squarefree prime-product mass `~c x/L` with c>0 (PNT and reciprocal prime sums). This is an unconditional ordinary-source sign witness, not a lower bound for actual shifted P or A opponents. The companion code additionally checks (3) by two independent exact polynomial integrations for even k=2..26, and (4) in its valid range. The negative and positive signs above do not rely on numerical integration or a limiting equal-prime configuration being attainable literally.

## 4. Actual positive source controls and the unpaid signed quantity

The only analytic inputs in this section are the already checked genuine product versions of Wu (R118 §3, R127 actual pinned sequence) and Pascadi v2 (R135 §1), with Iwaniec's well-factorable linear sieve. This section does not purport to use either theorem on a coefficient already containing the unknown shifted P/A factorization. Fix h>0, degree k>=3, and a nonnegative bounded continuous profile weight V on the compact true k-prime product domain with all factor heights >h. Let its true ordinary mass be `(I_V+o(1))x/(2L)` per half-slab. In particular `V=(W_k)_+` or `(-W_k)_+` are permitted, using the exact actual normalization and a limiting independent-factor box partition. A first genuine upper, per orientation, is

    sum_{m in this actual product source} V(m) P(m+/-2)
             <= (2/.5999) I_V M + o(M).                        (8)

For each actual box choose the least true prime as the SW row (height <=1/k<=1/3), and the remaining k-1 actual prime factors as the independent divisor-bounded product row. Use Pascadi v2 Prop.4.4/5.2 at x^(.5999) with fixed slack. The upper linear sieve at ratio 2 has `F(2)=e^gamma`, and the ordinary odd-source product is `V_sieve(z)~2Pi_2 e^-gamma/log z`. This gives (8) from the true product count, just as in the already audited R135 proof for k=3,4,5; fixed k, fixed positive heights, and the divisor-bound order depending on k meet the identical hypotheses. Collision moduli sharing a true source prime have an extra reciprocal of that prime and are power-small, with the R118/R127 squarefree-support treatment. The fine box approximation is positive and loses arbitrarily small ordinary volume; log-power errors sum over the fixed k box count.

For A opponents *restricted also to least factor >x^h*, the analogous explicit one-orientation upper for the adopted F is

    sum V(m) A_f(m+/-2) 1_{least opponent factor>x^h}
         <= [ 2/.5999 + 2 int_h^.28 A_f(t)/(t(.5709-t)) dt ] I_V M + o(M)       (9)

when h<.28. Here A_f on the left is zero off the actual squarefree semiprimes. Indeed pin their actual least prime q in the h<t<=.28 portion, drop primality of the cofactor only after inserting an upper linear sieve at ratio 2 and level x^(.5709-t) with arbitrarily small fixed cuts in t. The actual least pin attaches to the residual Iwaniec remainder at x^(.5709), since t<=.28<.5709/2, exactly the complete-split factorization of R127. Wu Lemme 7 takes genuine k-prime products in independent polynomial-height intervals for any fixed k, so (9) is the same actual remainder argument, not a multi-correlation assertion. The q overlap with the residual sieve is treated by the extra square in its literal modulus, as in R127, and the principal q density is `1/(q-1)`. Mertens gives dt/t, the ordinary ratio-2 sieve factor is `2Pi_2*2/((.5709-t)L)`, hence the coefficient of its integral. The true cofactor prime is above the threshold throughout. For opposite semiprimes with least t>.28 it suffices to keep actual roughness >x^.28; (A_f\le1), and the upper sieve at level x^.5999 has ratio in (2,3), yielding the first term in (9). Take the positive approximation errors arbitrarily small after x tends to infinity. (8)-(9) do not include the opposite semiprimes with least factor <=x^h if those are present in the original half comparator; we do not transfer the independent R139 rough cutoff to this one.

These are genuine *positive* envelopes: (8) for either sign part of W, (9) for the corresponding restricted A opponent part. But the actual residual has, at each degree, the signed difference

    sum W_k(m) [P(y)-A_f(y)]
     = sum (W_k)_+ P(y) + sum (-W_k)_+ A_f(y)
       - sum (W_k)_+ A_f(y) - sum (-W_k)_+ P(y),  y=m+/-2.

The true inequality needs all four terms with their sign. Neither (3) nor the physical open-profile witnesses say that the negative terms have sufficient actual paired mass. Even the artificially stronger assertion of a single sign for W would not by itself suffice because the two opponent types have opposite signs. No positive lower for those specific joint terms follows from the ordinary product or well-factorable AP input in (8)-(9). Thus the exact even-degree sign obstruction is new; it blocks a particularly attractive pointwise route to closing the half-comparator. The independent natural-scale shifted signed comparison remains unpaid. The proof has not established a twin-prime lower or an impossibility theorem for arbitrary signed arithmetic comparisons.

External inputs to (8)-(9): J. Wu, *Sur la suite des nombres premiers jumeaux*, Acta Arith.55 (1990), 365--394, Lemme 7 p.370 (the literal product AP theorem already checked in R118); A. Pascadi, arXiv:2505.00653v2, Props.4.4,5.2 (R135); Iwaniec's linear sieve as stated in Lichtman, arXiv:2109.02851v2, Theorem 2.10 (R127). No new external theorem is invoked by §§1--3, and this note is paper-level mathematics with exact rational replay, not Lean verification.
