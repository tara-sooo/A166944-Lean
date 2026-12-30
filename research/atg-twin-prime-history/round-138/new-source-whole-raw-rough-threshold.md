# Both endpoints above x^.02: a new fixed source weight and actual whole signed comparison

This changes the R120 asymmetric parameters and therefore re-derives the whole source comparison, instead of restricting the old R124 W'' score and carrying old credits across. It attains an actual rough transition beyond the original v=.01 on **both** physical endpoints. The required independent high-rough signed upper is still unproved.

Fix the same genuine half slab and both orientations y=m±2. Let H=Pi_2 x/L, M=H/L, T=N_2/M, and choose new fixed parameters

    u=.38, v=.025, h=.020, B0=.4999,
    a'=log((1-v)/u)=log(195/76).

Thus u+v=.405 has strict ordinary BV room, h<v, .94<a'<.943<1, and 0<1-a'<.19. Let U'(m)=sum_{d*l*k=m,d>x^u,l>x^v} mu(d)Lambda(l). Define B' as U' restricted to Omega(m)>=3 and P^+(m)<=x^(1-u). In particular it is the genuine raw residual, not a new set of correction coefficients. Define the new A' to be zero except at squarefree semiprimes rs, r<s, r>x^v; there A'=log r/log(rs) when r<=x^u, and A'=1 above x^u. The prime weight P is unchanged.

Write S' for the actual mixed weighted mass as in R132, replacing A by A' everywhere. Let Q'_AA be the actual weighted two-semiprime mass, including both endpoint logs, and let R'_P=sum B'P, R'_A=sum B'A', D'=R'_A-a'R'_P, summing the two literal physical orientations. Use primes and squarefree semiprimes only in these source functions, irrespective of any small-prime information about their opposite coordinate.

## 1. Re-derive the actual identities on the new source

For every squarefree semiprime rs in the slab, the larger prime is >x^u. The exact two assignments of d and l give U'=-A' log m; U'=0 on primes. For the raw exclusion of a largest prime P0>x^(1-u), the complementary b=m/P0 satisfies b<=x^u. The full divisor cancellation in R120 asymmetric-semiprime-matching-and-largest-factor-removal.md shows that U'(P0 b)=-Lambda(b)1_{b>x^v}. On a degree-at-least-three row, a nonzero exceptional value therefore requires a prime power b=p^j, j>=2, b>x^v. The reciprocal tail of these prime powers is O(x^(-v/2) log^C x), so the exceptional rows have total raw expense O(x^(1-v/2)log^C x)=o(H) against either bounded source G=P,A'. Prime squares and other prime powers in the Lambda term likewise cost power-small. This is the same literal identity as R120, with the new fixed parameters, not a claimed large-factor distribution.

Put the two short sums

    T1'(m)=sum_{d|m,d<=x^u} mu(d) log(m/d),
    T2'(m)=sum_{d*l|m,d<=x^u,l<=x^v} mu(d)Lambda(l).

The exact ordinary Vaughan rearrangement on the dyad gives Lambda=T1'-T2'+U'. The original R119/R120 short proof applies separately to G=P and G=A': all short moduli have height <=u+v=.405, and the A' sequence is a true prime-product sequence of both prime heights >v, with the actual weighted log ratio and a fixed jump. R121's genuine product-BV estimate handles independent product boxes, actual slab boundaries and any fixed divisor/log multiplicities. Positive compact boxes/partial summation handle the new weight; shared source primes are >=x^v, and the reciprocal-square unit correction is still power-small. The usual T1 principal is 2Pi_2 sum G and T2 has zero leading principal, exactly as R120/R121 (the shorter u,v cutoffs still have fixed positive separation and fixed strict level slack). Here and below this holds in either orientation with the same reduced fixed residue +2 or -2. Thus the unrestricted short main is

    sum (T1'-T2')G(y)=2Pi_2 sum G(y)+o(H)

when summed over the physical orientations. The old bare coefficient of A is not carried over: the new ordinary prime-product integral is

    int_v^u dt/(1-t)+int_u^(1/2) dt/[t(1-t)] = a'.

From the exact U' formula on the two source types and the above high-gate exceptional bound, the same actual orientation interchange of the real mixed pairs gives

    R'_P/H = S'/H + Q_PP/H -2 +o(1),
    R'_A/H = S'/H + Q'_AA/H -2a' +o(1),
    D'/H = Q'_AA/H + (1-a')S'/H -2a'T +o(1).          (1)

Here Q_PP/H=2T+o(1); the difference of logarithms across a genuine ±2 pair is O(1/x), negligible in all mixed rows. In particular the contrast (D'-Q'_AA)/H=(1-a')S'/H-2a'T+o(1). No old W'', protected credit, or numerical R upper is part of this changed protocol.

## 2. Preserve the actual R135 source witnesses by pointwise inequalities

This is not assuming that the old weighted-A distribution equals A'. On a genuine semiprime of least log exponent t>=.12, the new A' weight is at least the old A: for .12<=t<=.38 they agree, for .38<t<=.48 the new weight is one instead of the old log ratio, and they are both one above .48. On t below .12 the weights need not agree. The actual bounding witnesses used below have no positive contribution there.

First use exactly the physical P-source 142-cut/W layer inequality in R134 and its improved C(u_cut) lower of R135 modern-buchstab-mixed-refinement.md. The fixed W is zero or nonpositive outside its rough support, and on eligible positive semiprime rows all factor heights are >=.125. The cuts are in [.2,.27]; their positive semiprime indicators also only concern those heights. On nonsemiprime composites the weighted lower witness is nonpositive, and on actual primes the common prime debit is unchanged. Hence that same pointwise inequality with A' in place of A is valid on every real parent (without reusing any independent prime lower twice). The exact same certified coefficient is legitimate for the new mixed mass:

    S'/H >= .583974674154 -(2/3)T +o(1).               (2)

Second use the actual **unweighted** semiprime-parent counts C_A(gamma,.19) proved independently in R135 genuine-A-source-joint-frontier.md, gamma=.12,...,.48. They are counts of the same true factor-log cuts, regardless of any weight used subsequently. Their fixed layer polynomial (the old A lower) is also pointwise <=A' on the selected parents since gamma>=.12; the earlier new jump at .38 only increases A'. The selected semiprime opponent with least factor height >.19 has A'>=.19+o(1), since v=.025. The true prime opponent remains one. Both orientations and the same actual pairs therefore give the unchanged genuine joint lower

    S'/H + Q'_AA/(.19 H) >= 1.137348756557 +o(1).       (3)

No relation between the new frozen response and the old g,w upper is asserted; only the previously proved actual unweighted source lower counts and their valid pointwise witnesses are reused.

Let K0=1.137348756557 and s0=.583974674154. Here 1-a'<.19, so (1),(3) give a favorable lower using Q'_AA>=0 with the correct direction:

    D'/H >= (1-a') K0 -2a'T+o(1),                     (4)

since Q'_AA+(1-a')S' >= (1-a')[S'+Q'_AA/.19]. It would be wrong to reuse the R135 formula with coefficient (1-a'-.19) multiplying an S' lower: that coefficient is negative for these new parameters. For the scaled contrast use (2) directly,

    (D'-Q'_AA)/H >= (1-a') s0
             -[2a'+(2/3)(1-a')]T +o(1).              (5)

These are true signed whole-population inequalities in the new ledger.

## 3. Delete the entire small-factor raw union, with no old delta dependence

Let S_h=1_{P^-(m)>x^h} and define D'_high by restricting the original summands of D' to S_h (both orientations). On the entire complementary set P^-(m)<=x^h, a dyad prime is impossible. For a squarefree semiprime with such a small factor, A'=0 because h<v and U'=B'=0. Other degree-two prime-power cases are power-small; on larger degrees the failed largest-factor gate contributes only the already paid prime-power cofactor exceptions of §1. The Lambda term is zero except at prime powers, also an o(H) raw count with log weights. Consequently

    B'(m)=-T1'(m)+T2'(m)

on the entire small-factor union up to these negligible exceptional contributions. **No squarefree or x^delta precondition on this small-factor union is needed**: the exact Vaughan rearrangement holds also on nonsquarefree m, and the only excluded nonzero gate cases were the prime-power complements above. Thus, for either signed component, compare the unrestricted short sum and the same short sum on S_h. In contrast to R136 no estimate of the former original delta product-cut or W'' corrections is borrowed. This also holds in the C* measure below, whose bounded source-row weight pays the same power-small exceptional counts.

The actual unrestricted short principal has already been paid in §1. On S_h squareful m contribute only O(x^{1-h+o(1)}) exceptional raw mass (fixed divisor powers); remove them for the sifted computation. The exact variable-level argument of R136 now applies with the new u,v,h. State the key formulas for clarity. The actual squarefree h-rough reciprocal divisor log-height measure has atom 1 at 0 and density <=1/h on positive heights (R136 finite Mertens simplex proof w m_h(w)=M_h([0,w-h])). Assign each monomial of modulus-height w_b a common upper-bin residual sieve level x^(B0-w_b^+), so all actual combined moduli are <=x^B0<sqrt x. The weighted actual P/A' AP remainder is as in §1, and fixed log-height bins/refinement are taken before x tends to infinity. Split signs before applying the positive lower/upper linear sieve. Its fork is <=g_*(s)=4rho(s-1)/s, s=(B0-w_b^+)/h>1. The T1 normalized absolute log coefficient is <=1. In T2 the prime l's height t>=h carries normalized log weight t, turning its reciprocal prime measure into dt. For the combined modulus height w+t, the slice at deficit d=u+v-w-t in the rectangle w in [h,u], t in [h,v] has length <=min(v-h,d); this slightly sharper bound than min(v,d) is important when v is only a little larger than h. Remove the d=1 cases separately.

The common (both endpoints/orientations total A'+P) gap cap is therefore exactly the following explicit integrals:

    J1= g_*(B0/h)+(1/h) int_0^(u-h) g_*((B0-u+d)/h) dd,
    J2= (v-h)g_*((B0-v)/h)
             +(1/h) int_0^(u+v-2h)
                        min(v-h,d)g_*((B0-u-v+d)/h) dd,
    E=(4/h)(J1+J2).                                    (6)

The individual normalized prefactors can be retained: at most 1.13/h for P and 1.13 a'/h for A', from 2e^(-EulerGamma)<1.13 and the actual two-orientation bare source totals.

The S_h T1 signed principal, after dividing coefficient by L, is

    (1-u)rho(u/h)+h int_0^(u/h)rho(t)dt

by precisely the signed finite-simplex Dickman limit in R132. Its leading h e^EulerGamma cancels the unrestricted short main after multiplication by L V_h. The T2 principal has a signed d-sum with rho(u/h) (any omitted marked l costs o(1) uniformly by l>=x^h); its marked log-reciprocal mass is <=v. Since u/h=19, monotonicity and the standard Dickman factorial bound give rho(19)<=1/19! and integral_19^infty rho<=2/19!. Multiplying the common prefactor 4/h gives a safe combined principal error

    (4/h)(1+2h+v)/19! <2e-15.

All these principal errors are from the actual source totals, which stay the same in the two short sums. This proves a bound on the **whole raw signed union** in each source; the sign of the union is not inferred from its positive-part envelope.

The exact companion uses the R136 outward Dickman grid and the distance mesh 10^-5, with lower distance at decreasing g_* and upper distance at the length cap, rounded individually outwards. Its replay gives

    E<.018160288139,
    E_P<.005130281400, E_A<.004834090853,
    E_A+a' E_P < .009668181706.                         (7)

The individual entries include the above principal tail debit. Therefore, unconditionally on the physical pairs,

    limsup |D'-D'_high|/H <= .009668181706.             (8)

This is a genuinely smaller high-rough arithmetic task at a fixed positive threshold that exceeds the old v. Every remaining nonzero source term has P^-(m)>x^.02 and P^-(y)>x^.025 (or y prime). Thus **both coordinates have every prime factor above x^.02**. In particular the parent has at most 49 prime factors, counting multiplicities. Its allowed largest-factor ceiling is now x^.62, not the old x^.52; this is a tradeoff in the new test. No assertion that the old W'' outside sum has this rough threshold follows.

## 4. Quantitative new high-rough signed lower and precise unpaid upper

The exact rational logarithm bounds yield

    .942266218277 < a' < .942266218278.

Equations (4),(5),(8) give the following outward actual inequalities:

    D'_high/H >= .055995263147 -1.884532436555 T+o(1),
    (D'_high-Q'_AA)/H >= .024046884663
                            -1.923021624370 T+o(1).    (9)

In particular an independently proved upper D'_high/H<=.05 on an unbounded sequence of slabs would imply T>.00318 there eventually; an independently proved upper (D'_high-Q'_AA)/H<=.02 would imply T>.00210. Neither has been proved. The point is a real reduction of the accounting to **actual high-high** parents and partners, not a more attractive interpretation of the old lower threshold. All endpoint weights, the ordinary baseline a', and the mixed lower coefficients have been derived on this new parameter choice.

## 5. The old parity obstruction remains compatible, even after copying the new low union

The R126/R136 matched-block C* with its subpower localization also evaluates the new fixed A' genuine-factor support. Its one-sided true-source divisor laws supply the same principal short sums used in §1 (all current moduli are well within its scope). The same exact single-coordinate Vaughan identities and orientation accounting hold there up to o(H); the bounded exceptional raw counts were already paid. It has Q_PP=Q'_AA=0, and its genuine-coordinate mixed source coefficient is S'/H -> 4a'. Thus

    D'(C*)/H -> 4a'(1-a').

The now verified raw low-union proof applies to C* itself, using its identical ordinary principal and positive upper/lower sieve fork. Consequently D'_high(C*)/H has liminf >=4a'(1-a')-.009668181706 > .207934186976. In it the R135 C(u_cut) and unweighted C_A(gamma,.19) lower rows are satisfied by doubled mixed-only ordinary factor-profile mass (as shown in R136). The new A' layers in §2 use those identical rows; full W is also satisfied by its original C* short-law proof. There are no AA or PP atoms. This is compatibility with the finite row comparisons, not a model of the exact additive relation.

One can also repeat the R136 full-copy construction: keep **every actual physical pair** with either endpoint having a prime <=x^.02 and use C* only on its complement. Such a low-union copy contains no P/A' x P/A' pair, since the new source support is min prime >.025. Every named low-factor test supported on that union is exact, including the older R135/R136 small prime names; no all-conditional-statistics claim is made about the complement. In the new raw signed comparison, the measure difference at each S_h monomial lies in the same fork interval, and the unrestricted T1/T2 principals coincide to o(H). Hence the per-source copy discrepancy is bounded by the individual entries in (7). If desired the small R136 calibration also works: the complementary raw high-degree x P and high-degree x A' cells have positive total asymptotics, since the full C* component limits are 4a'-2>1.76 and 2a'>1.88 and the low-union debit is <.006H. Scaling these two disjoint complementary cells by factors within .004 of one restores the two original component identities exactly to their C* raw values while leaving the copied rows and every P/A' x P/A' entry unchanged. This preserves the old complete W lower with its margin (R136 T=0 in the C* prime-conditioned score, A1-A2/2>1.5026; the change in high-degree negative mass is <.004 A2/2). Bare source normalizers remain the ordinary coordinate counts; no exact coupled per-y marginal or arbitrary-log short AP law for the calibrated hybrid is asserted.

Thus even the changed higher-rough target requires genuine fixed-shift high-factor signed information. The positive source lower and the large support reduction have been proved; the required opposite high-rough upper remains outside the current input. All stated finite constants come from the rational replay below; the AP/sieve arguments are external analytic inputs, not Lean formalization.

Replay: python new-rough-source-threshold-certificate.py
