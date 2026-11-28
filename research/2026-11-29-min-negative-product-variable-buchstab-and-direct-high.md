# Variable pinned Buchstab upper on product rows and direct phase-controlled canonical supply

2026-11-29 JST, Issue #10. Base 78603ca2554e38d40d6e6b1ce5693e8fecb35b4c. Continue the previous prime-row variable-level method. New result: a row-wise variable-level lower for exact prime-product populations, including restrictions on the long cofactor. Unlike the preceding special-largest-factor argument for a prime source, the new product-row argument uses only independent pinned modulus factors in Pascadi Prop4.4 and ordinary two-factor linear weights. It does not assume a new programmable three-factor sieve theorem. Applications: static exponent .33795, improved seed densities, phase-selected general alternative at .2887/.4, explicit direct phase-controlled first-event supplies beyond the ordinary lower-sieve half-level for those specific rows, conditional stopped transport and distinct reset births, smaller sufficient coefficient on a narrower high correction sector. No M85, 4.85, twin proof, independent specialist review or new Lean build.

Notation L=log R, Pi=2C2 R/L^2, source integer n in shifted slab [R-1,2R+1], shifted target n±2. U_a means least>=R^a, C_b means least>=4R^b, E_a=U_a-C_.4. Product row means fixed ordered prime factor boxes, with bounded multiplicity (one representation for disjoint exponent boxes), one unrestricted short prime p at exponent t, long coefficient a bounded product of the others, possibly restricted modulo a fixed modulus. For phase applications the short p is the least prime and the restriction is on its whole long cofactor. All exponent boxes fixed before R->infinity. No independence of actual shifted pairs is assumed.

## 1. Source-level lower and independent variable pin upper

Primary source checked this turn: Pascadi arXiv:2505.00653v2 HTML Def4.3, Prop4.4 (4.15)-(4.16), Prop4.5, §5 Def5.1, Prop5.2, Prop5.5 and Lemmas5.6-5.8, https://arxiv.org/html/2505.00653v2#S4 ; Lichtman arXiv:2109.02851v2 HTML §5, used only for inherited prime-row argument; Wu Acta Arith 114 (2004), https://www.impan.pl/shop/publication/transaction/download/product/82961 , printed pp221-222 PDF screenshots indices6,7, Lemma2.5 including conditions (i),(ii) and exact level table. Do not restrict the short sequence modulo4; Def4.3 requires full SW. No new version of that theorem for restricted short coefficients has been proved.

For short exponent box [l,r], ordinary two-factor level lower uses d2=min((2+3l)/5,1-r)-slack. For unfiltered product rows take d=max(d0,d2), d0=4/7-.0001, using inherited Wu2.7/2.9. For phase-restricted rows take d=max(d_Wu(l,r),d2), where d_Wu is minimum of Wu2.5 level over the box minus .0001. In particular for t in [.1,3/14] the printed Wu branch is (5-2t)/8, for [3/14,.25] (3+2t)/6, [.25,2/7] (2-t)/3, [2/7,.4] (2+t)/4, [.4,.5] 1-t. Earlier code used the conservative smaller (3+2t)/6 below 3/14 in the ranges considered previously; corrected full table in this audit. None of the old phase rows above 3/14 affected. The direct lower per unit bare row mass is B(d,a)=2 log(d/a-1)/d if 2<d/a<4; use zero if d<=2a, no use of that formula outside this range.

For an exact least target prime q in exponent bin [u,v], put x=l-.0001. Use the following available full modulus allocations, retaining a strict .0001 margin at each cap (integer grid floors in the certificate). Each scheme has two residual independent ordinary upper-weight components. Let total residual exponent e be total cap minus v.

I. Q1=x, Q2=y=min(1-2r,(2-2r)/5)-.0001, Q3=unit. Append q in one of Q1,Q2 large enough, with residual capacities obtained by subtracting v from that factor. e=x+y-v. The code requires extra slack on the fitting factor.

II. Q2 is the independent pin q (upper exponent v), Q1=x, Q3=z=min((1-2r-v)/2,(2-2r-5v)/2)-.0001. e=x+z. In limiting t,u exponents the total cap is min((1+u)/2,1-3u/2), the same single-pin theta as the prime source but here directly from the independent coefficient estimate.

III. Q3 is independent pin q, Q1=x, Q2=y=min(1-2r-2v,(2-2r-2v)/5)-.0001. e=x+y. In the limiting exponents total cap is min(1-t-u,(2+3(t+u))/5).

In each case verify all original strict constraints x<l, 2r+Q2+2Q3<1, 2r+5Q2+2Q3<2 in exponent notation. Require nonnegative remaining capacities (positive for nonunit factors in the audited II and III), e>0. Take the largest feasible residual e, capped at 3u-.0001. For upper main term sieve the quotient by primes below R^u or the smaller cutoff R^(e/2.1) when necessary. Then the upper linear parameter is in [2.1,3), so the true least-q count has upper coefficient
    (2/e) log(v/u)
per unit bare row mass J and Pi. The q bin is disjoint from the residual sifting primes, and all counts are for the true least factor even when the quotient relaxation also counts other cases. Exact least-prime bins are disjoint; the upper counts can overlap outside the true bins without invalidating subtraction.

Apply the earlier ordinary well-factorable two-component construction with q as independent factor or appended to one component. The third factor unit is interpreted as in prior Prop4.4 two-factor specialization; no assertion that ordinary weights are triply well-factorable. The squarefree/common-divisor projection from the two-factor supply note applies to the two residual components, with q disjoint from them. For appended q, sum over its choices before the theorem and use the bounded polynomial-prime divisor multiplicity (or previous divisor-bounded reduction). If q or a residual sieve factor divides the source product, the distribution reference is coprime; replacing it by the full bare row mass costs at most O(J R/L times L^C R^-t_min), since each source integer has boundedly many polynomial primes and the reciprocal-phi sum of moduli containing one of them is O(L/p). For the extra q convolution use the divisor bound and a fixed power saving. Thus the main replacement costs o(Pi), including when q exponent exceeds the short source prime's exponent. Product slab localization and fixed exponent box refinement with strict margins as in prior notes. Long cofactor in fixed AP is allowed without SW on that coefficient. The short unrestricted prime has full SW and rough support. This derivation does not need extending Prop5.5 to arbitrary product rows or using its prime-specific proof.

Exact Buchstab on this row yields, for any starting cutoff z<a with 2z<d<4z,
    lower_row(a) >= B(d,z) - sum_(fixed bins [u,v] partition [z,a]) (2/e_cell) log(v/u).
Choose the maximum over a finite set of such starts and the ordinary direct lower or zero. All candidates are independently valid for the same count. This is the new row lower. The proof is a paper deduction from published distribution inputs, not a new theorem on arbitrary weights or an independently refereed result. It applies equally to both signs of the shift. The improvement is particularly useful when t around .2-.32: II and III give a higher total cap in the subtracted terms than the fixed initial lower level. It can remain positive even when a>d/2.

## 2. Improved prime-row switching and bilateral static bounds

Keep the previous prime-source special-largest-factor argument from base (its independent review remains outstanding). Start z0=.143 instead of .145, d0/z0<4. Subtract least-pin upper through .28 with the inherited theta(t), strict q^2 support. For a>.28 switch the remaining P2/P3 rows as before, but apply the already established factor-stratified J3 upper saving to rejected triples with min in [.28,a); no double-counting. Direct prime/P1-or-P2 at c also subtracts all P3 rows min>=c with their own disjoint J3 saving. The new certified coefficients:
    prime/rough .2975: preerror .0075076024, usable .007 Pi
    prime/P1-or-P2 .2925: preerror .0021867424, usable .002 Pi
No improvement claimed at .298 or prime/P2 .293 (exploratory computations nonpositive).
The new product-row direct results in §4 below do not require this prime-source improvement.

Apply both prime improvement and §1 row lower to the existing bilateral identity, positive rows prime, P2, and P3 when c<1/3. Negative upper unchanged in structure: bare M(a)-M(c), baseline2/dU, dU=.5999, factor-stratified J2,J3, selected levels capped at3a-.0001 for the plateau. For c>=1/3 there are only P1/P2; M2(c)=1+log((1-c)/c). For c=.3 use the previous ordered triple bare integral. Optimize over a fixed finite set of intermediate cutoffs rather than insist on .206. Certified lower table in units Pi (constant factor4 roughness permitted by fixed slack and thin strip bound):
    a       c         preerror        usable
    .206    .300      1.0653515399    1.05
    .206    .324      .3444546948     .34
    .215    .334      .0940855578     .09
    .215    .3379     .0018370651     .0015
    .215    .33795    .0006579849     .0005
Thus static canonical first height floor(R^.33795), zero gain, distinct sites >=.0005Pi every sufficiently large slab. The previous frontier was .3375. An exploratory .338 calculation was negative; no .338 claim. Part of the improvement comes from cutoff optimization, part from the new row bounds and refined switched prime upper. Not a proof of M85.

## 3. General phase-selected static-or-HIGH and narrower correction alternatives

Keep the previous C_sign(c,b) acceptance (high rough or least>=4R^c and proper HIGH cofactor); positive phase row short least p, long cofactor constrained modulo4, ordinary unrestricted positive prime row. Replace all positive P2/P3 lower rows by §1. Rejected P3 upper savings only on fully rejected min<c, ignoring any additional savings for half-rejected triples (safe). Same prior exact phase exchange. With a=.215,b=.4:
    c       preerror       usable
    .280    .1565862620    .150
    .287    .0299663433    .028
    .288    .0124482930    .011
    .2885   .0037408899    .003
    .2886   .0020035724    .0015
    .2887   .0002676567    .0001
After deleting near ties as previously justified, each root either reaches first R^.4 stationary or actually fires its first HIGH with label >=4R^c. The branch split is unknown. In particular .288 coefficient now .011 vs .0003. These are NOT first-.4 lower bounds on the moving branch.

For direct correction identity with arbitrary a and b=.4, using improved positive lower and previous capped upper, exact gap (upper-minus-lower):
    a       gap <          sufficient correction coefficient
    .208    1.456750843    1.46
    .215    1.406577794    1.41
    .220    1.379201743    1.385
    .225    1.358264738    1.365
    .230    1.343273159    1.35
Each is a different sufficient condition: actual BOTH least in [R^a,4R^.4) must have count at least the displayed sufficient coefficient times Pi on unbounded slabs. In particular the previously targeted high square with a=.23 has explicit sufficient threshold1.35. This is a NARROWER square than the original .208 square: the .208 threshold remains1.46, and the smaller coefficient does not imply the narrower condition is easier. No actual density lower for the full .23 square, and no new significant actual .208 correction lower. Do not add different sufficient alternatives or use independent anatomy as actual bound.

## 4. Direct phase-controlled P2 supply beyond the ordinary half-level

This application uses ONLY the new §1 product-row lower, not the inherited special-factor prime result. Let A+1=pv exact P2 with p in the listed source exponent range, v prime, v in a prescribed odd residue mod4. Sift A-1=pv-2 to R^b. For every row b is strictly larger than BOTH the upper exponent of p and half the ordinary starting level. Each integrated lower counts distinct roots, uses fixed-mod4 PNT in the long v interval, so bare coefficient is half the unfiltered semiprime integral. Certified and usable lower per Pi for EACH prescribed phase separately:
    p exponent interval  b       max ordinary d    preerror       usable
    [.20,.21]            .298     .5748371429       .0010675365    .0007
    [.22,.23]            .2975    .5764833333       .0005290104    .0005
    [.27,.275]           .28975   .5764833333       .0020793231    .002
    [.283,.2835]         .2865    .57215            .0002929973    .00028
    [.2795,.28]          .2875    .5733166667       .0002669893    .00025
In particular the [.27,.275] and [.283,.2835] families are fixed actual HIGH sources, not conditional on lack of stationary .4 supply. This is not a new record for first-label exponent itself (the old .2855-.2856 direct source remains); it increases opposite roughness beyond ordinary half-level in these exact rows, and provides larger explicit families at specified bands. No use of short phase restrictions. The true least p is isolated because b>source upper exponent and v much larger; all other spatial factors exceed 4p for large R. Both neighbors odd and free of3, so A multiple6. Exact first plus age ((v mod4)p-7)/2, landing x=p(v-1), h=p when v=3 mod4, h=0 when v=1 mod4. In HIGH, h=p and x determine root, hence injective physical anchors.

Further restrict long v to the fixed progression v=1 mod420 for RESET, or v=7 mod12 and v=1 mod5,7 for HIGH. The per-row distribution proof is unchanged; bare mass is now1/96 rather than1/2, divide by48. Exact preerror coefficients .0000433192 and .0000061041 in [.27,.275] and [.283,.2835], usable .000040 and .000005 Pi for EACH of these fixed progression phases. This also ensures x divisible420, x±1 avoid2,3,5,7. The checked shortReset_merge_birth theorem and earlier direct canonical source note imply exact restart at birth(x) after 3 idle ticks following the first reset, no arbitrary state substituted. For [.27,.275], reverse multiplicity <=3 (each candidate p>=R^.27 divides x and fixes A=x+p-1; four such distinct primes would exceed x); after removing slab endpoint O(R^.275)=o(Pi), >=.000013 Pi distinct new canonical births at reset destinations. This does not prove these destinations belong to the new .33795 stationary cohort.

Apply prior stopped HIGH theorem @f3a08290b to the mod4 HIGH families. For [.27,.275], T=floor(R^.035), D=floor(R^.19), .19+2*.035=.26<.27. For [.283,.2835], T=floor(R^.04), D=floor(R^.20), .20+2*.04=.28<.283. All source assumptions hold, actual anchors with prime p, ru comparable R, h=p, x=p(v-1). The theorem removes o(Pi) exceptional and near-pair roots. Thus for example >=.00027Pi pairwise disjoint actual stopped HIGH connectors from [.283,.2835], every sufficiently large slab; all heights h/p=1+o(1), each reaches T elapsed or gain>=D including controlled landing. This is unconditional source-and-stopping composition, with no assertion that the time branch has density, no upward polynomial height growth and no M85. Prior direct source .2855 already admitted these exponents; new family supplies an explicit independent positive coefficient and stronger opposite roughness than its .2856 threshold. Reset branch can use prior growing-depth/short buffer theorem, not high stopped theorem. No long-distance transport lower proved.

## 5. Twin sufficient criteria and limits

Inherit exact mod2310 potential terminal capacity and unrestricted product upper from previous note. For H=R^theta and gain<=.6H, non-twin upper K_nt(theta)=4/d0 log((1-theta)/theta) Pi. New seed sizes imply:
    seed c     seed coeff  theta    non-twin upper  survival fraction needed (strictly above)
    .300       1.05        .4751    .697899353      .664667
    .324       .34         .4925    .210052512      .617802
    .334       .09         .4985    .042007478      .466750
All fractions refer to DISTINCT actual first-H sites with bounded gain, not survival of counted histories with multiplicity. Two-thirds suffices in each case. The .334 seed now needs less than half (e.g. .47) at theta=.4985 rather than two thirds. An attempted .475 target for .3 had ratio .66734, so use .4751; no claim of .475 at two thirds. No transport proof. A threshold alone is not progress in proving the necessary survival lower.

## 6. Verification and continuation

Executable audit research/lean/negative_min_product_variable_buchstab_audit.mjs @46263bdbcd8412e25e39d2f4fd2e18d92f330e5b blob 8ca1d17b3089327261720850c7c5c84cce4ee4e4. Exact pinned and branch readback matched. Reused previous Buchstab grid N=100000 to7, scale10^25, exponent grid1/2100000, atanh logs with outward bounds. Prime subtraction mesh .00005, new source and pin mesh .00025, extra finite start cuts. 5842 row evaluations, 1058 improved over direct coefficient, 2489655 strict capacity checks, 27377 cached logs; all final assertions pass including fixed AP constants and strict two-thirds margins. Corrected Wu branch below3/14 to actual formula after original PDF screenshots; old conservative choice was not relied on for the final direct table. First audit @819bb563 had computed .475 ratio above2/3 without asserting it sufficient; final moved to .4751. No actual trajectory simulation or independent asymptotic verification in this turn. Source-level analytic proofs and previous theorem dependencies separate from arithmetic certificate.

Provisional stage 4.83-4.84, M85/4.85 not attained. Main/core/siblings unchanged. Weighted low upper<=2.30K from older note still open; independent multi-pin/reverse switched upper not solved. The new product-row method can next be used on a broader source anatomy decomposition and to seek an improvement in the rejected-row upper rather than only positive rows. Need actual high-square correlation or genuine growth from the direct HIGH/reset families, not only more coefficient refinements. No general theorem for arbitrary joint weights, no literature-priority claim.
