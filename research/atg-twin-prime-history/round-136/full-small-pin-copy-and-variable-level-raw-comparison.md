# A variable-level whole raw signed deletion, and copying all small-pin physical rows

This note has two distinct statements. First, the signed small-factor union of the **actual raw** comparison is much cheaper than its previous worst-modulus estimate if we assign the linear-sieve level by each monomial's actual log height. Second, this estimate permits a hybrid of the R126 matched-block countermeasure C* and the physical pairs: copy **every** actual pair with a sufficiently small prime on either endpoint, including the entire named opposite-prime compensation (not just its protected part), while retaining the obstructing full D value. It can further be calibrated to preserve the two original raw component identities. This second statement is a limitation of a specified collection of constraints; the hybrid is not an assertion about genuine adjacent integers.

Keep the exact original R120--R135 physical half-dyad, both orientations, H=Pi_2 x/L, M=H/L, u=.48, v=.01, delta=1/3650, a=log(33/16). Use the unchanged P, A and B (the gated high Vaughan residual on degree >=3), R_P=sum BP, R_A=sum BA, D=R_A-aR_P. The actual Type-I identities are those of R132/R134, and C* is the R126 matched-block parity-localized measure of R134 global-protected-profile-dual.md, not a new assignment of prime labels.

## 1. A variable-level fork instead of the worst modulus

Let S_h be the indicator of P^-(m)>x^h for a fixed h with delta<=h<.0099. Squareful parents on S_delta cost o(H) against the short sums (fixed divisor powers); the R124 product-cut bound below delta in the raw B comparison, separately for P or A, is <8.20e-29 H as recorded in R132 whole-macro-contrast.md §3. The same proof transfers to C* by its one-sided and ordinary CRT laws as in R134. We do not need to reassign these small errors to any W'' correction.

On S_delta-S_h, when h<v, exactly as R132 two-tag-union-signed-deletion.md and higher-rough-threshold-and-shorter-global-tail.md,

    B(m) = -T1(m)+T2(m), 
    T1(m)=sum_{d|m,d<=x^u} mu(d) log(m/d),
    T2(m)=sum_{d*l|m,d<=x^u,l<=x^v} mu(d)Lambda(l).      (1)

Indeed the parent contains a prime below x^v. It cannot be a dyad prime. If it is a squarefree semiprime then the high Vaughan value is zero because that factor is small. If degree >=3 and the largest gate fails, the complement is squarefree composite and its Lambda vanishes; hence (1) holds also there. All subsequent use of (1) is on the literal difference of the two sifted sets. It is not a claim that B equals the short expression on the whole higher-rough population.

Fix either actual source G=P or A (or their signed combination, split first into nonnegative sources). For a short monomial with positive divisor b and log height w_b=log b/L, apply the ordinary dimension-one lower/upper linear sieve on S_z for z=delta or h, at level

    x^(B0 - upper_bin(w_b)),  B0=.4999.                 (2)

Use finitely many fixed log-height bins before x tends to infinity. The R121 §3 ordinary weighted BV estimate applies to the actual source at all combined moduli b times a residual sieve divisor, because their height is <=B0 and the representation multiplicities are fixed divisor powers. C* has the same one-sided main by R126 (3)--(5) and matched-block §7, even at larger fixed power. All primes of the opposite source exceed x^v; its selected labels are genuine. If a principal congruence shares a prime with the source, use the same reduced-class main and reciprocal-square removal of R121/R132: every common prime exceeds x^v, and weighted aggregation costs a fixed-power error. Thus the main on both measures is the same X_G V_z/phi(b), with zero rows when b has factors <=x^z; V_z~2Pi_2 e^(-EulerGamma)/(zL). Arbitrary-log summed errors absorb all fixed boxes, signs and divisor multiplicities. In T1 replace log(m/d)/L by 1-log(d)/L, with a uniform O(1/L); a positive rough-sieve upper for its absolute coefficients gives bounded normalized mass, so this replacement costs o(H).

Let g_*(s)=4rho(s-1)/s, s>=1, with rho the Dickman function. The two linear-sieve main functions obey

    0<=1-f(s), F(s)-1 <= F(s)-f(s) <= g_*(s).

This is the same fundamental-lemma fork used in R132. For a nonnegative monomial, both the actual and C* evaluations lie in the **same** interval from f(s) times the principal to F(s) times the principal, up to the stated o(H) aggregate. Their difference therefore costs F-f at most **once**, not twice. Either evaluation compared to the common principal also costs at most one such fork. Split the coefficient's sign outside this positive sieve, and when summing the two origins G=P,A use |A-aP|<=A+P. After both orientations and dividing by H, the common upper prefactor is 4/z exactly as R132 (we drop e^(-EulerGamma)<1). The residual level in (2) still has s>1 since z<.0099.

### Log-height density of the genuine short divisor

For fixed z>0, the reciprocal squarefree z-rough divisor measure

    sum_{d squarefree,P^-(d)>x^z} (1/phi(d)) delta_(log d/L)

converges on compact log-height intervals to a positive measure M_z having an atom 1 at 0 and, above z, density m_z(w). This follows by the finite Mertens prime-slot convolution series (every nontrivial slot has height >z, and only finitely many fit on a compact interval). Ordered distinct primes give the factor 1/k!; repeated values cost a reciprocal-square power saving. This is the same finite ordinary series that gives the signed Dickman limit in R132, now with positive coefficients. For the density one has

    w m_z(w) = M_z([0,w-z])    a.e. for w>=z.           (3)

To verify (3), multiply the k-slot convolution density by the sum of its k slot heights w. By symmetry one of the k factors dt/t becomes dt; k/k!=1/(k-1)!, including the empty remainder. Summing and integrating gives (3). For z<=w<2z the density is 1/w. Inducting over the successive length-z intervals, (3) yields m_z(w)<=1/z: if w>=2z then M_z([0,w-z])<=1+(w-2z)/z<=w/z, using the previous intervals. Thus the **entire** absolute reciprocal divisor sum in any short height band is controlled by its length/z, apart from the explicit atom at zero. This is a weak limiting density statement with fixed cutoff and bins; no individual growing-modulus relative AP estimate is inferred.

Use (3) to integrate the fork rather than bounding it all by the worst endpoint. In T1 the normalized coefficient has absolute value <=1, the height is w=log d/L<=u. Retain d=1 separately. The fork cost, before the common 4/z, is at most

    J1(z)=g_*(B0/z)+(1/z) int_0^(u-z)
                                    g_*((B0-u+s)/z) ds. (4)

In T2 the l slot is a genuine prime on a squarefree parent. Its height t in [z,v] carries normalized Lambda(l)=tL; multiplication by its reciprocal harmonic measure dt/t therefore gives dt. With d=1 separate, the double integral for the other T2 monomials is bounded by (1/z) int_{z<=t<=v,z<=w<=u} g_*((B0-w-t)/z) dw dt. Put s=u+v-w-t. The slice length at a given s is at most min(v,s), since the t and w ranges form a rectangle and approaching its upper corner leaves only total deficit s. The resulting explicit cap is

    J2(z)=(v-z)g_*((B0-v)/z)
          +(1/z) int_0^(u+v-2z)
                       min(v,s)g_*((B0-u-v+s)/z) ds.   (5)

Restrictions on coprimality between d,l can only reduce these positive reciprocal estimates. In particular the factor .01 is NOT paid on every l and the .49 endpoint is NOT paid on every product. To derive (4)--(5) with the fixed bins in (2), first use the upper endpoint for each sieve height and the actual harmonic sums within the bin, then take the ordinary compact measure limit. Refining the finite bins gives the displayed integrals by continuity of the fork and boundedness of the limiting measures. There is no assertion of simultaneous accuracy for continuously varying parameters at finite x. Let

    E(z)=(4/z)(J1(z)+J2(z)).                            (6)

This is the bound for the **difference** of the two measure evaluations of the entire S_z short expression (-T1+T2)G, and also the bound for either one's difference from its common signed principal, with the same prefactor summed over the two original sources/orientations.

### Actual small-union signed consequence

For the actual comparison alone we may subtract the S_delta and S_h short expressions. The common T1 principal in R132 is (1-u)rho(u/z)+z integral_0^(u/z)rho, times L V_z times X_G. Its leading z e^EulerGamma gives a constant independent of z. The remaining T1 and T2 Dickman tails are bounded by (6+.01 log(1/z))/100! times the prefactor for z<=.0035, since u/z>100, as in R132 §3. Thus for the genuine small-factor union and either individual raw source, or D,

    limsup | (raw signed sum on P^-(m)<=x^h) /H |
                          <= E(h)+1e-26                (7)

for delta<=h<=.0035. Here E(delta)<1e-28, the original low-cutoff raw signed expense and both factorial principal tails are included in the conservative 1e-26. Squareful cases are o(H). No marks Z,Y,X are included in (4)--(7): this improves the **raw D** deletion, not R132's W'' union budget or its protected credit. In particular the signed deletion need not first pay all positive rows.

The exact script computes upper rectangles for (4)--(5) with distance mesh 10^-5, using the lower endpoint of the distance in the decreasing g_* and upper endpoint in min(v,s). Each rectangular bound is independently rounded up to 10^-40; the Dickman grid and factorial tail are the certified R132 outward recurrence. The values, in units H, are

    h=.001   E(h) < 1.825e-10
    h=.0015  E(h) < .000016072
    h=.002   E(h) < .002337306
    h=.0025  E(h) < .034369199
    h=.003   E(h) < .189390624
    h=.0035  E(h) < .740297136.

The cost near .0015 is much smaller than taking the worst .49 modulus for every T2 term. For a different fixed h<.0099 formula (6) remains a copy-comparison bound; the stated principal-tail numerical allowance for (7) used h<=.0035. A failure of this bound to be small is not a proof of a large actual signed error.

A useful tighter **source-specific** factor follows without changing the integral computation. Before using 4/z, the two-orientation prefactor for G=P is 2e^(-EulerGamma)/z and for G=A is 2e^(-EulerGamma)a/z. R132's elementary EulerGamma>.576 and a<.724 give respective upper constants 1.13/z and .819/z. Thus either source's cost in (7), or its measure difference below, can be bounded by

    E_P(h)=(1.13/4)E(h)+1e-26,
    E_A(h)=(.819/4)E(h)+1e-26.                        (7b)

At h=.003 these are <.05351 and <.0388 respectively, and E_A(h)+a E_P(h)<.0776. This pays the actual scaled raw D small union more sharply than the conservative common P+A budget E(h), still without any W'' correction claim.

## 2. Copy every physical small-pin pair, not just the protected part

Let mu_T be the unit measure on the genuine forward shift pairs (and use its transpose in the reverse comparison), and C* the previously fixed matched-block model. At either orientation let

    E_h = { at least one endpoint has a prime factor <=x^h },
    C_h = mu_T restricted to E_h + C* restricted to its complement.   (8)

This is a nonnegative symmetric-under-transpose finite measure on the two actual integer coordinates. On E_h it has exactly the physical additive equality and each literal named factor and signed value. On the complement it has the original matched-block weights and need NOT satisfy the physical equality. For h=.0015 (or any h at least .001 and below v) it copies **all** of R135 opposite-named-prime-signed-compensation.md, with its single small r and both-pin b cells, including every exterior positive and negative row. Indeed a required r<=x^.001 or pair r_i<=x^.00064 belongs to E_h. Its opposite s is the same actual largest prime of its genuine semiprime y; the test s|m+eps, exact (r,s) arrays, protected and outside totals, all are preserved identically. This also applies to any new actual routing test whose whole support requires a prime <=x^h at one endpoint. It says nothing about named closures supported exclusively on the complementary higher-rough pairs.

Because h<v, all P/A endpoints in these dyads have all prime factors >x^h. Consequently E_h contains no PP, AA or mixed P/A pair. On the complement C* has Q_PP=Q_AA=0. Thus all P/A x P/A entries of the source-type matrix, including each actual one-coordinate prime-factor cut, are exactly the old C* entries in C_h.

There is also a small bound on the difference of the *whole raw* signed D. With y in the support of P or A, E_h reduces to m having a small factor. Then

    D(C_h)-D(C*) = sum_(E_h) B(m)(A(y)-aP(y))(mu_T-C*).

On the rough-difference part use (1). The signed principal is now identical between measures at EACH of S_delta,S_h, whether or not its leading value cancels across thresholds. Apply the difference version of (6) once on each. Include the known sub-delta errors as above. Hence

    limsup |D(C_h)-D(C*)|/H <= E(h)+1e-26,             (9)

and the identical bound holds for R_P and R_A separately. This proof does not require simultaneous high-label AP distribution outside E_h: that part of the raw signed difference is zero by definition. It does use true ordinary rough-source short AP marginals to pay the copied signed union, not an assumed estimate for the actual cofactor-conditioned sign.

In C*, from the R126/R134 ordinary true-source laws and exact component identities, S(C*)/H -> 4a, Q_PP=Q_AA=0, R_P(C*)/H ->4a-2, R_A(C*)/H ->2a, so D(C*)/H ->4a(1-a)>.79944. Thus at h=.0015 the raw D of (8) still exceeds .79942H asymptotically, and at h=.003 the tighter separate-source bounds (7b) show it still exceeds .72184H (all bounds are limiting lower bounds). The common-budget bound alone also exceeds .61004H. Copying every small pin up to these thresholds does not by itself force D/H<=.26 or (D-QAA)/H<=.15. This is not a lower for the true physical D, only the explicit retained obstruction in (8).

For clarity the uncalibrated hybrid also has controlled conditional short-test discrepancy, but not exact arbitrary-log distribution: for a real one-sided source G(y) in R121's scope, a sum of short coefficients on m of modulus height <=nu< B0, restrict its difference from the true measure to m h-rough. There the same positive upper/lower fork of height B0-nu bounds the difference between the C* and real sums by g_*((B0-nu)/h) times their common rough reciprocal absolute main budget, plus o of the normalizing scale. Non-rough b contribute zero. The height integration in (4)--(5) is what makes this observation small for the *raw B short union*, and it does not give a small bound for every possible array of large coefficients. The claim does not extend to arbitrary opponent-marked arrays unless their true distribution input has separately been supplied.

## 3. Preserve the R135 source matrix, including the independent A-source lower

In C* a prime paired with a squarefree semiprime has the opposite parity, and its mass in one orientation is asymptotically 2 times the ordinary semiprime profile integral in units M. Matched-block PNT and the original gcd removal prove this uniformly on fixed factor bins (R134 dual §2). Thus with I_A(gamma)=log((1-gamma)/gamma), its actual A-source count C_A(gamma,.19) in R135 is 2 I_A(gamma) M+o(M), since the A-A part vanishes. The prime-source C(u) in R135 is likewise 2 I_A(u) M+o(M), without any PP part. These are statements about the genuine coordinate labels in the measure, not about their being physically adjacent.

The full 361-cut R135 A-source certificate is weaker than this profile. In fact its positive first term is <2.437 I_A(gamma) and its subtracted upper >=1.70, since the certified F ratio is >=1 and U>1.70. For gamma>=.12, I_A(gamma)<=log(22/3)<2. Hence the nonnegative certified lower is <=1.587 I_A(gamma), or zero, and the backward maximum over larger cuts preserves the inequality. The 142-cut R135 P-source certificate is <=.812335 throughout [.2,.27], whereas 2I_A(.27)>1.98. The older W score is also valid in C*: its positive A1 lower and positive A2 upper in R118 use only one-sided true prime-source divisor sums, supplied by R126 at all their levels. The special triple T term is zero in C* because two odd-parity coordinates cannot pair. Therefore its full signed W (including every negative even-degree composite term) has normalized lower at least 4.4553546130-5.9054581361/2>1.5026 in each orientation, well above .89719. This verification does not confuse W with its positive mixed-only portion. Its support and that of all the R135 source-cut tests have both endpoints h-rough for h<=.0035, so the uncalibrated hybrid retains them exactly. In particular the new actual joint lower S/H+QAA/(.19H)>=1.137348756557 and the full frozen R127 response bound are satisfied. For the latter both endpoints are in P/A support, so their values are identical to C*, which has the standard positive-sieve response moment laws of R126/R134. No new observation about true AA counts is inferred.

## 4. Optional exact calibration of both raw component identities

One could object that (9) is a fixed small error rather than o(H), whereas the old two component identities have o(H) errors. There is a nonnegative calibration even at h=.003 (in particular also for the earlier h=.0015 and .002 examples) that removes this discrepancy if only the raw identities, the copied tests, and the displayed source-matrix constraints are required.

On C_h restrict to the complementary pairs where exactly one endpoint is a true P and the other has degree >=3 (respectively a true A and the other has degree >=3). These two sets are disjoint, invariant under transposition, and all R_P and R_A contributions on the complement respectively arise from them, since B vanishes on P/A endpoints. Keep every other weight unchanged. Put

    c_G(x) = R_G(C* restricted E_h^c),
    d_G(x) = R_G(C*)-R_G(mu_T restricted E_h),
    lambda_G(x)=d_G(x)/c_G(x),

for G=P,A. For large x these multipliers are well-defined and positive: (7b) applied to C* gives the raw E_h source-specific components bounded by E_P(h) and E_A(h). At h=.003 the positive C* limits therefore yield c_P/H>.84 and c_A/H>1.40 eventually. Equation (9) with the same separate-source budget gives |lambda_P-1|<.064 and |lambda_A-1|<.028 eventually (strict numerical margins). For h=.0015 the earlier common budget alone yields |lambda_G-1|<.00002. Multiply all weights on the corresponding disjoint complementary high-degree/source pair sets by lambda_G, preserving transposition. The resulting nonnegative calibrated measure is denoted C_h^cal. By construction

    R_P(C_h^cal)=R_P(C*),  R_A(C_h^cal)=R_A(C*).

Every E_h physical row remains exact and all P/A x P/A entries are unchanged, so S,Q_PP,Q_AA are those of C*. The ordinary bare coordinate source totals X_P,X_A are of course unchanged. If one interprets source normalization as the coupled marginal totals, neither the copy nor the calibration gives exact equality of those finite marginals: their deviations from the old leading totals are at most O_h(M)=o(x/L), since for a P/A source only the other endpoint's h-rough complement is changed, which has O_h(M) true and modeled mass by the ordinary positive rough sieve. Calibration changes only a bounded multiple of that complement. Thus the leading normalizers in the two original R132/R134 component identities are unchanged, and those identities with their o(H) discrepancy hold in the calibrated measure with the old limits. No per-y, arbitrary-log or exact coupling marginal equality is asserted. Its D/H tends to 4a(1-a)>.79944. All R135 C_A(gamma,u), C(u), the frozen response, and every named test supported in E_h remain unchanged. For the remaining signed W test only the high-degree/prime part can have been rescaled; its negative magnitude in one orientation is bounded by A2/2, so the change is eventually <.064*(5.905459/2) M+o(M), which is <.189M+o(M). The >1.5026 C* lower thus still satisfies the .89719 assertion even at h=.003. This verifies the full W, not just the mixed-only component. This calibration is a mathematical feasibility construction using the actual signed E_h masses; there is no assertion that it gives an actual shifted integer population.

The calibration is deliberately **not** claimed to preserve every short-divisor moment of R121/R124 to arbitrary-log precision: it alters some complementary high-degree row weights by a small fixed relative amount. The uncalibrated (8) has the explicit one-sided fork comparison in §2, but that too is not every original input at o(H) after any choice of coefficient amplification. Nor is either construction claimed to preserve a high-label closure test whose support misses E_h, or a true same-shift relation in the complementary rows. These are exactly possible sources of additional information. One cannot substitute the calibrated model for C* in the R134 dual without separately checking any other constraints used.

## 5. What this proves about the requested two-direction comparison

The actual signed result (7) is a new stronger raw small-union payment at the whole requested scale, with the original D and original P/A populations. It is useful even without the countermeasure.

The obstruction is also stronger than merely observing that C* satisfies the new row lower, or copying just protected rows. The actual copy (8) contains the entire **signed complementary name balance** of R135 for all pins up to h, preserving both favorable and unfavorable values with their true opposite prime names. The calibrated construction simultaneously preserves the R135 two-source row inequalities and the old two raw identities, with no PP or AA and D/H>.79944 even after copying every physical pair with a prime <=x^.003. Thus those data alone cannot furnish a universal strict upper .26 (nor the scaled contrast upper .15). To distinguish this construction, a bound must use actual arithmetic on the complementary higher-rough population, or other explicit moment constraints not retained at the needed precision. For a proposed D/H<=.26 comparison, the D gap in this precise relaxation exceeds .53944 H; this is a missing global comparison, not a proof that some particular local analytic tool could not eventually provide it. The source-matrix lower may be excellent and all small opposite-name signed compensations exactly physical, while the unpinned global sign is still unpaid.

For a general fixed h<v with (B0-u-v)/h>1, (6),(8),(9) give the same criterion: all named tests contained in E_h are copied, PP/AA remain zero, and if E(h)+1e-26 is less than 4a(1-a)-U, the uncalibrated copy alone still obstructs a claimed upper D/H<=U within the described retained constraints. This is a sufficient bound, not a necessary equality for the actual copy discrepancy. Calibration and the explicit tail allowance above were verified on the stated small h range, not claimed uniformly at a boundary.

No twin-prime lower is proved. The analytic AP and sieve facts remain external paper-level inputs; the exact script proves only the explicit directed rational constants.

Replay: python variable-level-raw-copy-budget.py
