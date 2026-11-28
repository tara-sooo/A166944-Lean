# Weighted quotient supply, amplified high-sector alternative, and broad canonical first-event sources

2026-11-29 JST. Issue #10. Base 8ae6da981e763a54581b24f70cfec04aae008110. The prior low-sector upper was not proved. This checkpoint instead obtains a substantially larger actual P2/P<=4 pinned population using a Richert weight on the quotient, an improved quantitative low-sector sufficient upper, and independent broad high-roughness pinned populations using adaptive cutoffs. It also connects the latter to actual isolated first-event HIGH/RESET anchors and the existing stopped HIGH theorem. No positive lower for the entire [.23,.4)^2 sector, no new .4 static or dynamic M85 lower, no unconditional twin proof. Static frontier .3347 and full high-correction sufficient threshold 1.54Pi unchanged. Analytic deductions depend on the prior product-row distribution application; no new Lean build or independent specialist audit.

Notation: L=log R, Pi=2 C2 R/L^2, n=A-1 odd in [R-1,2R-1], m=n+2, P^-(m) least prime divisor. P_k means at most k prime factors, Omega counts multiplicity. The source is exactly two prime factors n=pv, with p the smaller prime in a fixed polynomial exponent interval. Source p is unrestricted; all pins and sieve primes used below are strictly smaller than both source factors. Fixed factor exponents refer to log_R and fixed endpoints; harmless O(1) slab endpoint shifts and o(1) exponent errors do not affect limiting coefficients.

## 1. Quotient weight with a fixed high pin

Use the previous actual nonleast pin construction from 8ae6da981e763a54581b24f70cfec04aae008110, section 1, based on Pascadi arXiv:2505.00653v2 Prop4.4 (4.15)-(4.16), ordinary two-factor lower and upper linear weights, third factor unit. For a fixed source box [l,r] for p and target pin q in [R^a,R^b], take
    x=l-.00001,
    y=min(1-2r,(2-2r)/5)-.00001,
    d=x+y-b.
The two modulus capacities satisfy x<l, 2r+y<1, 2r+5y<2, with strict margins. The source bare coefficient is J=log(r(1-l)/(l(1-r))), the target prime reciprocal mass is H_q=log(b/a). Let K_cell=J H_q. Use the following ranges throughout this section:
    .350 <= l<r <= .380,
    .230 <= a<b <= .239,
    z=.100, Y=.245, eta=.850.
Partition both source and pin intervals in exponent steps .0005. Every cell has x>Y and y>b, so append q to Q2 and, in a second pin count, any prime rho of exponent t<=Y to Q1. This placement is important: placing rho in Q2 for t near Y would fail in some boxes. Ordinary lower on q-divisible target quotients m/q sifted to R^z gives B(d,z)=2/d log(d/z-1), per K_cell Pi, as in the preceding note.

On the squarefree R^z-rough target m, for each designated q|m let v=m/q and put
    W(v)=1-(1/eta) sum_(rho|v, R^z<=rho<R^Y) (1-log_R(rho)/Y).
This is a Richert weight on the QUOTIENT, not on m itself. Since log_R v <= 1-a+o(1) <=.770001 for sufficiently large R, if Omega(v)>=4 then
    sum max(0,1-log_R(rho)/Y) >= Omega(v)-log_R(v)/Y
       >= 4-.770001/.245 > .850.
Thus W(v)<=0 for Omega(v)>=4, and positive W implies Omega(m)<=4. Also W<=1. Remove all m having a square of a prime rho>=R^z: at most O(R/R^z+sqrt R) integers, and at most 4 q choices and O(1) weighted prime divisors per m, so negligible o(Pi). This justifies treating distinct prime factors with the same multiplicity as Omega and excluding diagonal q=rho. The base count and each penalty can include these negligible exceptions before subtracting them. This is not an exact P3 detection; target can be P2/P3/P4.

For a penalty prime rho in a thin fixed exponent interval t, append rho to Q1, q to Q2 and take two ordinary upper weight components with remaining capacities x-t_upper, y-b. The residual exponent tends to d-t, uniformly positive on [z,Y]. Sieve m/(q rho) at the original R^z or a smaller cutoff with upper plateau parameter 2.1. Indeed d-t <= d-z <3z, and reducing cutoff if necessary gives s in [2.1,3). The actual rough count is bounded by this enlarged upper count, with upper coefficient 2/(d-t). All source factors and pins are disjoint from the residual sifting primes; any q=rho diagonal contributes only the negligible square case. For fixed cells sum the independent pins and apply the same two-factor distribution as for the previous double-pin note. Partition t further with an arbitrarily small fixed mesh and then take the R->infinity limit; strict power margins absorb the small mesh error. Thus the lower for the signed weighted incidence sum is
    K_cell Pi [ B(d,z) - (1/eta) integral_z^Y 2(1-t/Y)/(t(d-t)) dt ] - o(Pi)
up to arbitrarily small fixed approximation losses. The integral is exactly
    P(d)=(2/d)log(Y/z) - (2/Y-2/d)log((d-z)/(d-Y)).
No Greaves or other weighted remainder hypothesis is assumed: the signed expression is evaluated by ordinary one-/two-pin lower/upper linear sieves, with the prime weight on rho inserted as an independent bounded coefficient. q and rho may be in overlapping numerical exponent bands but their equality is removed; the main term diagonal reciprocal-square sum is negligible. All main terms use the local g(ell)=1/(ell-1) for odd residual primes. Coprime reference is automatic for the original source p,v. The proof inherits the prior localization and squarefree-support arguments; no new distribution theorem.

## 2. Broad weighted lower and actual ordinary low-sector upper

Sum the 1080 disjoint source/pin exponent cells. Incidence counts are over (n,q), with a unique source factor p; multiple q in the same m are not treated as distinct centers. Let
    K = log(.380*(1-.350)/(.350*(1-.380))) log(.239/.230)
      = .0049704133622169... .
The exact certificate gives
    sum K_cell [B(d,z)-P(d)/eta] > .01198917472228,
    normalized lower > 2.4121081786512 K,
    minimum cell coefficient > 2.1847712146551.
Take all fixed approximation errors small enough to obtain the usable signed weighted incidence lower
    S >= 2.40 K Pi                                           (A)
for sufficiently large R. Every positive contribution is at most 1 and has target P<=4. Since q>=R^.23, there are at most 4 distinct q choices per m (5*.23>1), and hence there are >=.0029 Pi DISTINCT actual pairs satisfying:
    n=pv exact P2, p exponent [.350,.380],
    q|m prime exponent [.230,.239],
    P^-(m)>=R^.100, Omega(m)<=4.
This improves the old very narrow pinned populations in density, at a lower minimum-roughness cutoff. It does not place all pairs in E_.208 or E_.23; do not add this lower to the old high correction.

Define the low positive-weight incidence
    L_low = sum W_+(m/q)
over the same n,q, target rough R^.1 and P^-(m)<R^.23, with squarefree target. Positive W implies P<=4, and P2 is impossible on this low branch since r=P^-(m)<R^.23 and q<=R^.239 would give rq much smaller than R. Thus L_low is entirely an actual P2/P3-or-P4 weighted correlation. If there is an incidence with r<.23 then r and q are distinct. Pointwise
    W_+(m/q) <= 1 - (1-r_exp/Y)/eta,
where r_exp in [z,c], c=.23; right side is positive on this interval. Drop the penalties from all other quotient factors. This gives a real upper by a two-pin count of q and true least rho=r; sieve to its least threshold or the smaller upper-plateau cutoff. With exactly the same source/q boxes and residual capacity d-r_exp, integrate
    U_low(d)=integral_z^c 2[1-(1-t/Y)/eta]/(t(d-t)) dt
      = 2(1-1/eta)/d log(c(d-z)/(z(d-c)))
          + 2/(eta Y) log((d-z)/(d-c)).
The source/q cell masses are upper-enclosed, and the negative first logarithmic term is rounded in the correct direction. The exact integrated upper is <.02272528238060 Pi, or <4.57211115545 K Pi before approximation losses. Therefore
    L_low <= 4.60 K Pi                                      (B)
is an actual usable upper. It is not the desired sharper upper. In contrast with the old tiny unweighted branch, the remaining required saving is now expressed in a weighted P3/P4 count, with a known explicit upper roughly twice the sufficient threshold.

## 3. Explicit product-anatomy reference and stronger arithmetic alternative

For comparison only, evaluate L_low in the independent product of bare factor-anatomy measures mu x mu. This is NOT an actual arithmetic upper. Conditional on the designated q exponent u in [.23,.239], remove q; the remaining factors have sum V=1-u in [.761,.770]. In a low P3 target the two remaining factors are r and V-r, with r in [.1,.23). In a low P4 target the three remaining factors are ordered r<=s<=V-r-s, with r in [.1,.23), s>=r. The source exact P2 bare density is J; the target q incidence measure is du/u. Conditional low bare factor densities and the same weight give
    M3(u)=integral_z^c W_+(r,V-r) dr/[r(V-r)]
    M4(u)=integral_z^c integral_r^((V-r)/2)
                    W_+(r,s,V-r-s) dr ds/[r s (V-r-s)].
Here W_+ on exponent lists uses the quotient weight exactly. q is not the least, and this is an incidence integral, not a probability of an unmarked factorization; no missing factor for different q choices. Repeated/equal polynomial exponent boundaries have measure zero.

Use a fixed grid .00025, over-cover the ordered simplex for all V in [.761,.770]. For each rectangle use lower exponent endpoints in denominators, with last factor lower=max(s_lower,V_min-r_upper-s_upper), and upper exponent endpoints for the weight, since the penalties decrease with exponent. The upper envelope is valid uniformly in u. The exact upper bounds are
    M3 <= .8092814445710,
    M4 <= .5507019150429,
    M3+M4 < 1.36.
Thus independent reference L_low <=1.36 K Pi in limiting coefficient units. The R-dependent slab endpoint o(1) does not change the limiting integrals. This does not assert actual factor independence.

Let N_high count distinct actual n,m in the same pinned population, squarefree, both least in [R^.23,R^.4) and target P<=4. Since source least .35-.38 and target contains q<=R^.239, any positive high incidence has precisely these properties. The total positive weight is at least signed S; low positive weight is L_low; high positive weight <=4N_high. From (A) for every sufficiently large slab:
    EITHER N_high >= .025 K Pi > .000124 Pi,
    OR     L_low > 2.30 K Pi.                                (C)
This is unconditional as an alternative, not either alternative separately. The low alternative is more than 2.30/1.36=1.691... times the certified independent-reference upper. In particular, the new OPEN sufficient subtarget
    L_low <= 2.30 K Pi
on an unbounded sequence of slabs would establish a high-square density lower >=.000124 Pi, excluding all zero high-square models whose weighted low density is bounded by this coefficient. This would be a qualitative advance beyond the prior information class, not itself M85. The actual proved upper is (B), 4.60 K, not 2.30 K. Compared with the preceding narrow unweighted sufficient target .62 K_old (close to its independent reference .614), the new weighted target tolerates a substantially larger excess over its own independent reference. Both K and the counted population have changed; these are different sufficient conditions, not a direct numerical comparison of the old and new raw counts.

## 4. Broad high-roughness P2/P<=4 sources without weights

Reuse the independent q pin, but choose the quotient roughness adaptively from q's lower exponent:
    z(a)=(1-a)/4+.0001.
Then if m contains q>=R^a and is R^z(a)-rough, it has at most FOUR factors, since a+4z(a)>1. This is an exact factor-count deduction for all large slabs, even including repeated primes. Source n=pv with p exponent [.350,.385], q exponent [.230,.249]. Partition both in width .00025; compute x,y,d as above, append q to Q1 (x>b), and retain only cells with d>2z(a). The exact grid rounds z upward to 1e-6 exponent units if needed. Each remaining positive coefficient is K_cell B(d,z(a)), with both actual least factors >=R^z(a). There are 3738 positive cells, all with 2z<d<4z, minimum z=.187975. Sum and divide by at most 4 q choices per target. Certified pre-error distinct lower
    .00008791446994585 Pi,
usable >=.000085 Pi for all sufficiently large R, actual distinct pairs with:
    source exact P2 min exponent [.35,.385],
    target P<=4, least >=R^.1879, contains q in [.23,.249].
This is much stronger in density than the old individual thin pin boxes while retaining high roughness. It includes both high-square and low-square sectors; no independent addition to (A) or M85.

For a separate fixed higher cutoff .197, source exponent [.370,.380] and q band [.230,.231], use .00005 cells and retain d>.394. There are 432 positive cells. Certified distinct lower 3.92596779592e-8 Pi, usable >=3.8e-8 Pi. This is >38 times the old usable 1e-9 Pi fixed-.197 lower by extending the source and q ranges. Target again P<=4 by .230+4*.197>1. No addition of the overlapping lower counts.

## 5. Compose with canonical first-event and stopped HIGH transport

Use the adaptive unweighted population of section 4 (not the .1 weighted one). Write n=A-1, m=A+1=r u with r actual least prime, hence R^.1879 <= r <= R^.249. Source n is >=R^.35-rough, so cannot supply a first candidate until well after height R^.249. We can discard all target rows having a second prime factor of exponent within delta of the least, for a sufficiently small fixed delta>0, and retain >=.000080 Pi distinct births.

Justification of deletion: target has at most 4 prime factors, all >=R^.1879. Repeated primes in this polynomial range cost o(Pi) by the elementary square count. For each fixed factor-count k=2,3,4 the ordered exponent simplex has bounded density 1/(t1...tk) on t_i>=.1879. The strip 0<=t2-t1<=delta has mass O(delta) (also for k=2, where t2=1-t1). Cover it by fixed boxes with total O(delta) bare mass, then upper sieve the opposite n at R^.35 or a smaller upper-plateau cutoff using the inherited unfiltered prime-product row upper Wu Lemma2.9 at d0=4/7-.0001. All target factors are unrestricted in this upper; ignore the pin band and source exact P2 constraint beyond opposite roughness. The upper costs only a bounded coefficient per bare mass, so O(delta)Pi + o(Pi) centers. First choose delta small relative to the strictly positive usable lower and then approximation errors small. This is a standard fixed-box consequence of the previous stratified row upper, not an independence assertion or a new asymptotic for actual near ties.

Every retained canonical birth A (multiple of6 since n,m both rough) therefore makes its first actual jump uniquely with label r on the PLUS side. The other target primes, if any, are >r R^delta, and cannot have an eligible opportunity before r, since every eligible prime is <=2h+3 and the first opportunity for r has preheight at most about1.5r. The source primes are likewise too large. Thus no stationary trajectory to H=floor(R^.3) in this cohort. The first plus arrival is
    x=r(u-1), h=r if u=3 mod4 (HIGH);
    x=r(u-1), h=0 if u=1 mod4 (RESET).
These are the inherited exact MIN-negative birth/clock formulas from the asymmetric-supply note @2db4af75 and earlier phase-split notes. Distinct HIGH roots give distinct physical arrivals (h determines r and x determines u); RESET roots have at most 5-fold multiplicity at an arrival, since r|x, r>=R^.1879 and x=O(R), and r determines u and A. Thus for every large slab at least one of the following actual moving families exists:
    >=.000040 Pi distinct HIGH anchors (same plus sign), or
    >=.000008 Pi distinct RESET anchors.
A phase-specific unconditional lower on HIGH alone is not proved.

If the HIGH family has density scale, its anchors satisfy precisely the source assumptions of the earlier separated stopped HIGH theorem: r in [R^.1879,R^.250], u R^.1879-rough (since r is least of m), ru-2=n R^.35-rough, x=r(u-1), h=r. Apply the prior result @f3a08290b, research/2026-11-28-min-negative-polynomial-stopped-high-and-record-ladders.md, with T=floor(R^.02), gain stop D=floor(R^.14), M=ceil(T L^6), E=(M+1)(D+1). Indeed .14+2*.02=.18<.1879, so E=o(R^.1879) and ET=o(R^.1879/L^2). After o(Pi) deletions there are density-scale pairwise physically disjoint actual stopped connectors, all h/r=1+o(1). Each reaches elapsed T or gain D with controlled overshoot. This is a composition with an existing theorem, not a proof that the time branch has positive density, nor upward height growth. The RESET family does not meet the HIGH input; no analogous polynomial continuation claimed. These broader actual moving sources are an alternative dynamic research input independent of an assumed M85 lower.

## 6. Other weight approaches investigated and explicit unresolved remainder

- G. Greaves, The weighted linear sieve and Selberg's lambda^2-method, Acta Arith. 47, original PDF https://matwbn.icm.edu.pl/ksiazki/aa/aa47/aa4716.pdf, printed pp72-75 and78-79 (PDF image indices1,2,4), conditions (R),(D), numerical (1.4), Theorem1 and Lemma1. The reported two-almost-prime degree threshold is 2-.044560=1.955440. For the previous thin q=.2300-.2302, residual d=.39464, quotient size <=R^.770001, degree .770001/.39464<1.955440. This is an interesting numerical fit for detecting quotient P2 (target P<=3). BUT Greaves's (R) is the remainder against its particular Selberg-based divisor coefficient, not merely a standard two-factor ordinary linear sieve coefficient. Divisor boundedness alone does not give the independent two-component factorization needed by Pascadi. No such factorization or corresponding remainder has been established. Thus no application of that theorem to prove P3 here.
- K. Matomaki and S. Zuniga-Alterman, Weighted sieves with switching, Math. Proc. Cambridge Philos. Soc.179 (2025) 351-372, DOI10.1017/S0305004125000258, original PDF printed pp358-359 (images7,8), assumptions A1-A5 and Theorem3.2. Their switching method requires both original and switched distribution and compatible main terms; the switched prime-coordinate assumption cannot simply be applied to the exact P2 coordinate with additional prescribed high pin. The paper motivates the restricted positive-weight low upper (C); no theorem from it is used as an unconditional solution.
- Exploratory floating-point Richert/monotone single-prime penalty linear programs for quotient P2 using available total .625 and one pin near .2085-.24 were nonpositive on tested grids. E.g. near q=.2085, z=.091, y=.3728, idealized Richert net about -.36; allowing monotone step weights on a sampled grid also gave negative values. These are exploration only, not an impossibility proof or certificate. The new positive quotient P<=3 result uses a DIFFERENT target and does not contradict those failures.
- Related fixed-shift/semiprime and smooth shifted almost-prime literature was searched; no external result used to assert an unproved P2/P2 high-rough lower. No priority or exhaustive literature claim.

Next analytic subtarget: replace actual upper4.60 K in (B) by <=2.30 K for the specified weighted low branch (or obtain another positive high-square lower); use the exact P3/P4 structure and switching rather than treating the product reference as an arithmetic upper. In parallel the explicit .1879 rough moving population can feed the HIGH/RESET branch analysis. Neither the weighted P<=4 supply nor the stopped connectors settles the full 1.54Pi correction, canonical first-.4 count or twins.

## 7. Verification and persistence

Executable audit research/lean/negative_min_weighted_quotient_and_broad_pin_audit.mjs @a839e55bbb01e9a49822865864a8ac223dccc1c2 blob 319f96b77d6558f40f43bdba9fdc7c36fb4abfb0. Exact exponent grid1e-6 and fixed point10^25, 64-term atanh logs with rational outward tails. 1080 weighted cells, 286520 over-cover P4 reference boxes, 3738 adaptive positive cells, 432 fixed .197 positive cells, 66 finite exponent-list weight checks, 4608 cached log arguments. K lower and upper separately bounded in final comparisons. All final assertions passed, exact pinned and active-branch source readback. Initial exploratory fixed-.197 certificate required >1e-7 and failed; actual certified coefficient ~3.926e-8, corrected to strict pre-error >3.9e-8 and usable3.8e-8. No finite trajectory simulation or asymptotic numeric validation in this checkpoint. The arithmetic pointwise inequality and source application carry the proofs; numerical certificate only bounds coefficient integrals/finite algebra. No new Lean build or independent specialist review; core/main/siblings unchanged.

Research status provisional ~4.83, static highest exponent .3347 unchanged. New much wider positive weighted P2/P<=4 supply >=.0029Pi, stronger high/low arithmetic alternative, proved actual upper4.60K versus desired2.30K, broad high-rough unweighted supply, conditional stopped HIGH composition. No .4 static/dynamic lower or 4.85 attainment.
