# Variable-level prime-row Buchstab subtraction, switched prime/P2 supply and improved bilateral growth

2026-11-29 JST, Issue #10. Base 6e744912f0c23321d67c476cbe342116c7b42ce4. User explicitly renewed continuous multi-stage research toward M85/4.85, possible subsequent unconditional twins and independent/Lean verification. This checkpoint first investigated switching the weighted low branch of the prior note, then changed route to prime-row variable-level Buchstab subtraction. The resulting lower is fed into the existing factor-stratified bilateral formula, an asymmetric exchange, phase-selected supply, the .208 high correction identity, and terminal capacity criteria. New paper-level symmetric stationary exponent .3375 (previous .3347), prime/rough .297, prime/P1-or-P2 .292, stationary-or-HIGH .4 with minimum exponent .288 and improved density at .287, high-correction sufficient coefficient 1.46 (previous1.54). M85 and 4.85 are not yet met; no unconditional twin proof, no independent specialist review or new Lean compilation.

L=log R, Pi=2 C2 R/L^2. n=A-1,m=n+2 odd in shifted slab, U_a(n) indicates least prime >=R^a, C_b(n) indicates least >=4R^b, E_a=U_a-C_.4. M(t)=omega(1/t)/t, bare factor-anatomy coefficient in units R/L. Use the prior stratified formula @31613f25, exact .208 correction @598538ba, phase definitions @b7a38fc and @598538ba, and weighted low target @6e744912. All fixed cutoff exponent changes O(1/L) are harmless to the limiting integrals.

## 1. Research routes tested and reason for the change

The preceding weighted low branch L_low had proven upper4.60K Pi and desired <=2.30K Pi. Reversing the count on exact P3/P4 rows, retaining the original source p pin, is possible on boxes where the new short variable is a product of target factors (e.g. q times least r), and the source short exponent is large enough to fit the original p pin. The residual cap for the switched prime cofactor when short t>=p_exp and t<.5 is min((2+3t)/5,1-t)-p_exp (strict slack throughout). Other independent placements in Q2,Q3 give the formulas from @2db4af75. This does not provide a sharp enough upper across the full low region. Exploratory floating quadrature on p~.365,q~.2345, weight z=.1,Y=.245,eta=.85 gave switched P3/P4 upper around 8.08 per K even with optimistic .499-p fallback, versus forward 4.55, so taking a pointwise min per least band did not improve it. The fallback was exploratory, not used as a theorem in any conclusion. At p~.375,q~.23, excluding all P4/P5 by switched bounds after an ordinary lower also gave negative net across the tested z=.146-.196 grid. A coarse weighted-switch search for quotient P2 (penalty plus upper on positive-weight P4, excluding larger counts) gave best tested net about -.39. A fine exploratory search timed out; no claim of an optimum or general impossibility. None of these unsuccessful coefficient tests is part of the new proven inequalities. The weighted low target remains open.

An independent literature route was therefore pursued. Reopened the original Pascadi arXiv:2505.00653v2, HTML, §§4-5, Def4.3, Prop4.4 (4.15)-(4.16), proof of Prop4.5 and Theorem1.3, Prop5.2, Theorem5.4, Prop5.5, Lemma5.6 and proof of Cor1.4; original Lichtman arXiv:2109.02851v2 HTML, Theorem2.10, Lemma5.3, equations (5.14)-(5.21), Proposition5.4 and §6 (6.15)-(6.16). The new useful input is the special-largest-factor sieve support, not a higher ordinary lower sieve level for all moduli. Searches also returned unverified rough Chen preprints/Zenodo records; none used as a theorem. No priority claim. The prior Greaves remainder obstacle and switching-paper hypotheses remain as in the preceding note. All source application below is a paper deduction, not a new proof of the external dispersion theorems.

## 2. A variable-level upper for the Buchstab subtraction on a PRIME source

For the shifted prime set A_R={n+2 : n prime in the slab}, define S(z)=# {n prime, P^-(n+2)>=R^z}. The opposite shift -2 is identical for the fixed-residue distribution results. For t in [.145,.28], define
    theta(t)=min((1+t)/2,1-3t/2).
This is Pascadi (5.7), not the direct product-row two-factor level. We use only the single-largest-factor clause of Prop5.5, not the improved three-factor clause (5.8).

For clarity, here is the support/application detail for the upper on Buchstab terms. In a fixed thin prime pin bin [R^l,R^r], put theta_cell=min((1+l)/2,1-3r/2)-.0001, d_res=theta_cell-r. Sift the q-divisible quotient by primes below R^l (a relaxation of the true least-prime condition q>=R^l), or a smaller cutoff with parameter 2.1 if necessary. Ordinary linear upper weights for the quotient have level R^d_res and largest sieve prime below q. The full modulus is q e. If e is in the well-factorable support D^well(R^d_res), then q e is in D^well(R^theta_cell): first largest prime satisfies q^2<=R^theta_cell (strict in all actual bins), and for every following ordered prime, q times the prefix-product-times-square inequality is <=R^r R^d_res. This is why we do NOT extend the special-largest-factor argument past the q^2 support boundary (at the descending branch, 2t<=1-1.5t requires t<=2/7).

The remainder weight for q times the ordinary quotient upper is handled by the proof of Pascadi Theorem5.4 rather than by simply equating it to a whole unrestricted original upper sieve weight. In more detail, use the Iwaniec finite sum of outer prime-factor boxes plus a small-prime convolution component, as in Lichtman (5.14)-(5.17), Lemma5.3 and proof of Prop5.4 (5.20)-(5.21). Here the q bin is an extra, largest outer prime factor; the sign and main term of the residual upper sieve are retained (no transfer of upper support to a lower sieve). For each outer box the factorization of q times all its outer factors in D^well follows from Pascadi Prop5.5 with the fixed largest prime exponent, for every N in its Type II range [x^(2delta),x^(1/3+delta)]. The inequalities (5.3) on the three components have fixed slack, so take the exponent box mesh and small component exponent much smaller than .0001, and append the latter to one factor without losing the slack in (4.15). As in Lichtman Lemma5.3, the grouping of prime indices is fixed on a box, the grouped factors have independent bounded (or divisor-bounded) coefficients, and same-bin multiplicities have the fixed combinatorial normalization. This is the same programmable-factorization argument in the proof of Pascadi Theorem5.4, which explicitly refers to Lichtman Prop5.4. The prime-source Heath-Brown Type I/II reduction is that proof (and Pascadi proof of Theorem1.3 after Prop4.5), with Prop4.4 on the supported factors and the same Maynard Type I estimates. The proof of the restricted prefix estimate is insensitive to the fixed scalar signs of these boxes; it does not require a general arbitrary weight supported in D^well to be programmable. Thus the outer-bin sum of the quotient upper remainders is o(Pi), after arbitrarily large log saving, and the upper main term is the ordinary quotient linear F term. This is also the upper-sign counterpart of Lichtman (6.15)-(6.16), with Pascadi's refined theta replacing his earlier theta; Pascadi proof of Cor1.4 explicitly performs that replacement in the earlier variable-level computations.

All q bins fixed before R grows, with strict factor support margin and a further finite refinement as required by the box construction. Restrict only odd sifting primes, reference g(s)=1/(s-1), q and residual primes disjoint. The prime source is coprime to these moduli because its size is R; reference term has mass pi(slab)/phi(q). Endpoint subtraction for the prime source handles the slab, with constant-factor endpoint and level losses absorbed by the fixed margin. The fixed cutoff R^l is no larger than q. If d_res/l<2.1, reduce cutoff to R^(d_res/2.1) as in the previous notes (ordinary upper parameter between 2.1 and 3); if d_res/l<=3 and >=2.1 use R^l. Consequently
    sum_(R^l<=q<R^r) # {n prime, q=P^-(n+2)}
        <= Pi [2/(theta_cell-r) log(r/l) + arbitrarily small fixed error+o(1)].
This includes any prime square at q; ignoring it in the residual sifting set is correct for a least-prime count. The theorem application has not been independently reviewed by a specialist; the above spells out the box/support bridge which is essential. We do not claim Theorem5.4 literally states a bound for arbitrary prime-pin weights.

## 3. Improved prime lower by exact Buchstab identity and switching

Let z0=.145, d0=4/7-.0001, dU=.5999. Ordinary BFI/Wu prime lower at z0 has coefficient
    B(d0,z0) = 2/d0 log(d0/z0-1)
since 2<d0/z0<4. Use the exact Buchstab identity
    S(a)=S(z0)-sum_(R^z0<=q<R^a) # {n prime, q=P^-(n+2)}
for z0<=a<=.28. Use §2 cell by cell, mesh .00005, summing upper costs. Denote the resulting certified lower coefficient P_prime(a). In the continuous limit (with the chosen .0001 level slack), the expression is
    B(d0,z0)-integral_z0^a 2/[t(theta(t)-.0001-t)] dt.
The implementation uses right upper endpoints for pin exponents, left/right for the two branches of theta, floors exponent capacities, and upper log bounds; thus no numerical quadrature assumption. Direct lower B(d0,a) would vanish at a>=d0/2. The variable-level subtraction instead gives a positive lower much later.

To extend a>.28, do NOT blindly continue §2 beyond q^2 support. Instead switch the remaining Buchstab subtraction: enumerate the target n+2 with least exponent in [.28,a), a<1/3. These are P2/P3 only (n+2~R and .28>.25), of bare coefficient M(.28)-M(a). The actual source prime is a subset of the opposite rough set with cutoff R^.25 (or reduced plateau). Unfiltered product rows with least t<=1/3 admit the .5999 upper from Pascadi Prop5.2 and the earlier source-row factorization application, uniform after fixed boxes. Thus
    P_prime(a) >= P_prime(.28) - (2/dU)[M(.28)-M(a)].
This switch is independent of the special-factor prime remainder and is applied only to the disjoint least-exponent interval [.28,a). It does not approximate actual correlations by independence.

Certified pre-error lower and usable coefficients:
    a      lower >           usable
    .206   2.0741198509       2.07
    .230   1.5103370962       1.50
    .270   .6310536012        .62
    .276   .4925190433        .48
    .290   .1671374762        .16
    .295   .0584159631        .05
    .297   .0161448886        .015
These count actual distinct prime/rough pairs every sufficiently large slab, for either fixed orientation. At a=.297 target has at most 3 prime factors; this is not a prime/prime lower. This lower also gives prime/P1-or-P2 at .292 by deleting ALL target P3 rows, whose bare mass is M(.292)-M2(.292), M2(t)=1+log((1-t)/t). Switch upper as above, so
    # {n prime, m rough R^.292 and Omega(m)<=2}/Pi
       >= P_prime(.292) - 2/dU [M(.292)-M2(.292)] - eps-o(1).
Certified lower >.0064464362, usable .005. Fixed multiplier4 on the target rough cutoff is allowed by the thin-strip argument. This substantially improves the previous project rough prime/P2 exponent .2767, and even the improved asymmetric exchange below. No literature-priority or strongest-known claim. Under failure of twin infinitude this is a density-scale actual prime/semiprime supply at least R^.292 rough, not a conjecture on factor independence.

## 4. Feed the improved prime lower into symmetric bilateral exchange

The factor-stratified bilateral theorem @31613f25 and refined audit @4476a5c2 used the prime contribution B(d0,a) in
    C_c(n) C_c(m) = C_c(n) U_a(m) - (U_a(m)-C_c(m)) C_c(n),
with a=.206, positive semiprime row coefficient integral_c^.5 B(max(d0,d2(t)),a)dt/[t(1-t)], d2(t)=min((2+3t)/5,1-t)-.0001. For c<1/3 add the previous triple lower at d0. The previous negative upper is 2/dU (M(a)-M(c)) minus J3 and J2 from factor-stratifying the rejected triples and semiprimes. Replace JUST the prime contribution by P_prime(a) of §3. All other analytic inputs and the distinct-center identity are unchanged. This is not using the variable-factor theorem on phase-restricted rows. Use exact Buchstab mass upper (see §8) rather than only .561522/a when beneficial. In units Pi:
    c      pre-error lower >   usable
    .300   1.0622393515        1.04
    .324   .3452263506         .335
    .334   .0875567804         .080
    .337   .0136251366         .013
    .3374  .0037935027         .003
    .3375  .0013365383         .001
Thus on every sufficiently large slab, >=.001 Pi distinct canonical centers have BOTH neighbors 4R^.3375 rough; all are stationary to first H=floor(R^.3375) with G=0. New fixed power .3375 (old .3347); beyond1/3 both neighbors P1/P2. This is a strict analytic improvement rather than merely a finer numerical mesh. We have not claimed .33755 even though exploratory fine mesh net was tiny positive; selected .3375 with margin. Highest project paper-level exponent .3375, not M85 .4.

## 5. Asymmetric supply and actual phase-selected roots

Reapply the asymmetric exchange from @2db4af75, one neighbor C_b, other P1/P2 and 4R^c rough. Positive prime contribution P_prime(a), otherwise identical positive semiprime integral and negative upper with mass M(a)-M2(c) and J3 over ALL rejected triples. New usable pairs per Pi:
    a       b       c       pre-error lower    usable
    .23     .4      .306    .0156938366         .010
    .27     .45     .295    .0232626653         .020
    .272    .5      .291    .0160277735         .010
b=.5 means prime side. Direct prime/P2 at .292 in §3 has stronger low exponent but smaller coefficient. Each result counts distinct actual centers, not factor incidences. At b=.4, the first population gives either stationary first-.4 centers or isolated actual first p on the low P2 side with p>=4R^.306, after deleting the thin near-deadline strip by ordinary row upper. Opposite side cannot fire before first H. Target cofactor prime; HIGH/RESET phase not separated. Similarly prime/.292 supplies actual prime-opposite isolated starts, with phase unknown. These results replace previous .4/.295 and prime/.2767 by stronger roughness for corresponding source types, with changed density constants. No sum of overlapping counts.

For phase-selected source, keep the old indicator C_sign(c,b): accept all 4R^b-rough numbers, or least>=4R^c and cofactor in the HIGH residue class. Use the exact phase bilateral exchange and refined positive terms at Wu2.5/Pascadi with least unrestricted short factor and phase in long cofactor; see @31613f25 §3. Negative upper J3 and J2 unchanged. Replace the one unfiltered prime contribution by P_prime(.206). New usable combined stationary-or-HIGH lower:
    c       b       pre-error lower     usable
    .280    .400    .1491451898         .130
    .286    .400    .0369061720         .035
    .287    .400    .0187254933         .017
    .288    .400    .0006781579         .0003
    .320    .350    .0762122405         .074
All selected margins allow deletion of intra-neighbor near ties (O(eta)Pi by prior unrestricted product upper, eta chosen small before limit). Actual first stationary crossing or actual first HIGH event follows from the exact clock bridge in Astra note. First p>=4R^c and p<=2H/3+O(1). Bounded reverse multiplicity of HIGH physical positions, then prior common adaptive L^2 continuation or polynomial stopping. For example c=.287 gives .017Pi combined at target .4; if stationary family insufficient, density-scale actual HIGH states with rough cofactor and opposite neighbor, so stopped theorem with T=R^.04,D=R^.20 ( .20+2*.04=.28<.287 ) gives disjoint real stopped paths, h/p=1+o(1). No upward growth conclusion, no time-branch lower. Stationary or HIGH is not an unconditional stationary or moving .4 lower.

For isolated phase-selected population (opposite always C_b and moving side prime/P2 only with prescribed HIGH cofactor), use same improved prime term but keep previous asymmetric phase formula @598538ba: J=(M2(c)+M2(b))/2, all rejected triples unfiltered, J3(a,1/3), J2(b)/2. Usable combined >=.001Pi at a=.21,c=.217,b=.4 (pre-error .0126098857), >=.010Pi at a=.211,c=.31,b=.35 (pre-error .0130075930). This is an independent more constrained source type: no RESET on moving branch. Again no claim that combined density is stationary.

## 6. Reduce M85 residual sufficient threshold using the new lower

Keep exactly the target sector from @598538ba:
    E_.208(n) E_.208(m), both least in [R^.208,4R^.4).
Use direct identity CC=CU-EU+EE with a=.208,b=.4. Upper for EU unchanged: dU baseline and factor-stratified J3,J2 with selected level capped at 3a-.0001=.6239 for upper plateau at a. Replace prime contribution of CU by P_prime(a); other rows unchanged. Exact certificate gives upper-minus-lower gap <1.456766305 Pi before fixed approximation errors. Thus an actual lower
    # {both least in [R^.208,4R^.4)} >= 1.46 Pi
on infinitely many unbounded slabs is sufficient for stationary M85. This improves previous 1.54, not by increasing the proved high-sector lower (which is still only the tiny disjoint thin-strip count from @8ae6da98), but by improving the actual other terms of the identity. No low-pin count is double-counted and the independent reference is not used. Neither the new 1.46 target nor M85 is achieved.

## 7. Feed the enlarged seed counts into the direct twin sufficient criterion

Use inherited non-twin endpoint capacity at first H=floor(R^theta), G<=.6H (beta<8/13), theta∈[.4,.5):
    K_nt(theta)=4/d0 log((1-theta)/theta)
in units Pi, from @31613f25 §6. This uses the earlier mod2310 potential and unrestricted Wu2.9 product-row upper, not a new verification of the potential. If at least 2/3 of a selected seed family of size K_seed Pi reaches DISTINCT actual first-H target sites with that gain bound on unbounded slabs, twins are infinite. New seed sizes and sufficient targets:
    seed exponent    K_seed    theta       non-twin upper <
    .300             1.04      .476        .672635
    .324             .335      .4925       .210053
    .334             .080      .4985       .042008
All exact margins: 3 K_nt < 2 K_seed. Earlier routes required .480,.494,.4997 respectively. This composition uses enlarged seed density to reduce target height; the actual transport lower is still open. In particular none of the above prime/P2 sources can be counted as a twin source without transport or another theorem.

## 8. Exact certificate, status and continuation

Executable audit research/lean/negative_min_prime_variable_buchstab_audit.mjs @6f88df27d5348f79d221c8d89e5f1d307f8d7bb3 blob a3c692d83c02224e149dfd377a25f51007e8ac56. Exact pinned and active-branch readback matched. Reuses prior factor-stratified coefficient functions (no core change), exponent grid 1/2100000, 1D mesh <=.00005, triple rectangles <=.00025, fixed point 10^25, 64-term atanh logs outward tail. New Buchstab enclosure g_B(y)=y omega(y), 700001 entries up to y=7, grid N=100000, monotone integral recurrence as in prior kernel certificate, GL<=GU checks. M(a) upper at ceil(N/a), lower at floor(N/a); use .561522/a upper only for a<=2/7, where applicable. The prime Buchstab subtraction has up to2700 cells, exact support q^2<level and residual plateau checks. 15292 cached log arguments. All final assertions pass; numerical certificate covers coefficient bounds, not the analytic distribution theorems. First attempted prime upper to .29+ failed the q^2 support inequality (correctly); replaced with switching at .28. First survival target .491 for seed .324 failed the strict margin; adjusted .4925, and all three final criteria pass. No numerical simulation of actual asymptotic prime counts or new finite dynamics run. Literature review HTML original Pascadi/ Lichtman, particularly Thm5.4/Prop5.5 and proof by grouping as above; no new result from the unverified search leads. Independent expert review and Lean verification not done.

Current project status provisional 4.83 range, materially improved static .3375; M85/4.85 not attained. Main/core/siblings unchanged. Weighted low upper <=2.30K remains open. New variable-factor lower route has been used in several downstream theorems rather than ending at a coefficient lemma. Next natural problem is whether multiple Buchstab insertions at the special-largest-factor level or the three-factor clause can improve the prime lower/negative upper further, and especially whether a variable-factor extension to the relevant exact prime-product rows can be justified with the source decomposition. This is not yet a claimed extension. Also actual HIGH sources now at c=.287-.288 and isolated prime/P2 .292 can be used in the outstanding genuine transport lower.
