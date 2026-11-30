# Unconditional distance-transfer recurrence: coalescence holes, late same-prime returns, and overlap across scales

2026-12-01 JST. Continuation of 76f83dd4e95316e38343ba6864109c345a37a721 on research/min-critical-displacement-current, the existing UNCONDITIONAL lane. No GRH, prime-pair distribution conjecture, or change to the original model; the separate GRH lane is not edited. Extends mixed-scale.md and the earlier formation/critical-window estimates. Paper deductions and finite V8 execution, not a Lean kernel verification, literature-priority claim, or complete twin-prime proof.

## 1. Model and two different scales of transport

Use X=6 floor(w^2/48), N=X/6+1, L=log X, ell=log L, positive 6-centers, p(x)=min(lpf(x-1),lpf(x+1)), d(p)=p-epsilon_p (epsilon_p=1 for p=1 mod6 and -1 for p=5 mod6). Elementary active edge x->x-d(p) when p<=w; zero and p>w are terminal. Every unit original tag a follows its decreasing physical path. D=sum_a(a-T_w(a))<=NX/2; complete zero collapse gives equality. As in the earlier README, finite twins imply complete collapse for sufficiently large w, and positive terminal at unbounded w implies twin infinitude.

For insertion stages, insert elementary edges in order of increasing p, decreasing source within p. At stage p, moving root s has a tags, z=s-d(p), receiving root y=T_<p(z), b tags, L_p(s)=z-y and delta_p(s)=s-y=d(p)+L_p(s). The path from z to y consists of previously inserted elementary edges in the receiver; the full macro edge is the actual new p edge plus this path. We distinguish insertion stage p and physical label q of a reused edge. Current is always actual ancestral multiplicity times distance.

Write W0=sum_{active elementary sources x}d(p(x)). Earlier formation.md section 2 proves W0 << X^(3/2)/L^3. Briefly, below X^1/4 use trivial total X^(5/4); above it, each p<=w source lies in two classes modulo 6p and both neighbors avoid primes below p; dimension-two upper sieve gives O(X/(p L^2)) sources uniformly (small fixed-power sieve level, progression length >>sqrt X), then sum over O(w/log w) primes. Also S_w=sum_{5<=p<=w}d(p)<<w^2/log w=O(X/L). These are different sums: W0 includes all vertices; S_w counts each prime just once.

## 2. Exact coalescence budget and holes

At each merge the two children are disjoint. Exactly ab unordered pairs of original tags coalesce for the first time. Consequently, writing final component masses m_C,
    Pairs = sum_merges a b = sum_final C binom(m_C,2)
                              <= binom(N,2).                (1)
This applies to any subset of merges by positivity.

For a component C rooted at r, of mass m, define the integer hole potential
    h(C) = sum_{a in C} (a-r)/6 - binom(m,2) >=0.            (2)
Indeed the m distinct origin coordinates a/6 are integers at least r/6; the minimum sum of distances is 0+1+...+(m-1). Equivalently h(C) counts ordered pairs (a,t) where t is an original lattice coordinate between r and a (r<=t<a) but not in C. A merge A(s), B(y) changes this potential exactly by
    h(A union B) = h(A)+h(B)+a(delta/6-b).                    (3)
Thus D=6(Pairs+sum_final h(C)), not just an inequality. Under full collapse, the sole component is all lattice coordinates rooted at 0, holes vanish, and D=6 binom(N,2)=NX/2. This identity is compatible with collapse and is not itself a contradiction.

A useful general distance contraction: if a selected part c(s)>=0 of a macro displacement satisfies c(s)<=epsilon b, its total actual current across ANY family of such merges is
    sum a c(s) <= epsilon sum ab <=epsilon N(N-1)/2.        (4)
No bound on the moving mass a is needed. This includes receiver-dense repairs or short moves into large receivers, and can be applied separately to physical-label parts of a repair when their combined length satisfies the same threshold. Do not apply it just because the moving component is large. A receiver of size b may have a very long, sparse witness path.

## 3. A strict contraction of new-stage current into reused lower current

Define C_{p,q} as total physical q current during insertion stage p (q<=p). Let J_p=C_{p,p}, R_p=sum_{q<p} C_{p,q}. A_p is the number of tags entering p's active set before its stage, at most N. Consider one such tag's n>=1 p-source visits. Consecutive p-source gaps are gaps between distinct members of the two classes +/-d modulo 6p. Among m consecutive gaps of such a sequence, their sum is at least
    3p m - (3p-2d).
For even m, grouping pairs gives >=6p per pair; for odd m the last gap is >=2d. This is valid for a subsequence that skips eligible positions. Thus the lower displacement between the n p-edges is at least (3p-d)(n-1)-(3p-2d). Rearrange and include the nonnegative final lower tail:
    n d <= 2d + [d/(3p-d)] total lower displacement in this stage.
Sum over actual tags:
    C_{p,p} <= 2d(p) A_p + [d(p)/(3p-d(p))] sum_{q<p} C_{p,q}. (5)
This is a true distance, not an event-count, inequality; coefficient tends to 1/2. It is stronger for the new-edge current than bounding the full stage by a factor about two on long repairs. The earlier alternating phase formula for full stage displacement remains valid.

For any set of stages p>u0 tending to infinity, sum with arbitrary nonnegative stage weights, using (5); in particular without weights,
    J=sum_p C_{p,p} <= (1/2+o(1)) R + o(NX),
    R=sum_{p>q} C_{p,q},
where discard p<=u0=floor(sqrt L) at cost <=N*6 prod_{p<=u0}p=o(NX), and sum 2N d(p)=O(NX/L). Therefore full collapse requires
    R >= (1/3-o(1)) NX = (2/3-o(1)) D.                      (6)
This is an unconditional lower-level reuse necessity in physical distance. It does not bound R by J: lower edges may be traversed at many later insertion stages, so it is invalid to iterate (5) as if every unit of R were paid once at birth. Equation (1) accounts for coalescences, not repeated distances. The following separate lifetime return recurrence addresses this amplification without identifying these two notions of repeat.

## 4. First-heavy exposure ledger and the exceptional light-capture current

Take M=ceil(sqrt X L^(3/2)), K0=L^(1/4), epsilon=L^(-1/4). Light means mass <M. Heavy exposure of a tag is the END of the first macro merge after which its component has mass >=M; tags never exposed have empty post-exposure suffix. In a birth (both children light, total >=M), both cohorts are exposed; in a capture, only the light child is newly exposed, whether it moves or is stationary. No tag is exposed twice.

Use the earlier exact LL ledger: cumulative current of merges with both children light, including births, <=2(M-1) W0=o(NX). Reason: every elementary edge is traversed by distinct tags, and after its last LL traversal all such tags belong to a component of mass <=2M-2. Once the component is heavy that edge cannot be reused in an LL merge. The total light-mover current before exposure consists exactly of LL merges plus light A moving into heavy B. In the latter case each moving tag is newly exposed at the end, so the total a over these captures is <=N.

A short such capture (L_p(s)<=K0 p) costs <=(K0+2)w a, so their total o(NX). For long captures L_p>K0 p, delta<= (1+6/(5K0)) L_p. If L_p<=epsilon b, their total by (4) is o(NX). Define the remaining sparse long light-capture repair current
    C_cap = sum_{a<M, b>=M, L_p>K0 p, L_p>epsilon b} a L_p.   (7)
Then all movement through the end of each tag's exposure (or its whole life if never exposed) is at most
    (1+O(1/K0)) C_cap + o(NX).                              (8)
C_cap itself is actual lower-repair current. In the per-band recurrence we use C_i^{cap} = entire actual macro current at physical labels in band i of the selected captures in (7); sum C_i^{cap} = C_cap+O(C_cap/K0).

A complementary short-macro reduction: for any R0>0, total current of macros of span <=R0 that are NOT heavy mover into light receiver is at most
    2(M-1)W0 + N R0 + (R0/M) binom(N,2).                    (9)
LL gives first term; light-to-heavy tags each move once at exposure; heavy-to-heavy uses (4). For R0=(K0+2)w all three terms o(NX). The exceptional heavy-mover/light-receiver events capture pairwise disjoint receiving light cohorts (sum b<=N), but their moving masses can be large. Long repairs in (7) into heavy receivers can also remain large. These facts distinguish mass growth from distance transport and do not bound the latter by the number of captures.

## 5. Extend the all-prime first-life theorem to rough terminal endpoints

Use the notation and finite-slab positive-discovery sieve of mixed-scale.md, sections 1--4 and 9. This uses no GRH. Fix 0<delta0<1/4, Y=X^delta0, V=floor(L^b0), 0<b0<1 (rename b0 to avoid receiver b), P=6 prod_{5<=r<=V}r=exp(O(L^b0)), A=delta0 L, Z=w, eta=1/4, U=L^4, z=exp(L^eta), theta as in that paper, C its fixed weighted branch constant. Let
    k0=floor(theta delta0 ell/(4 log C)) ~ c_delta0 ell.
The earlier first-crossing bound for the actual distinct nonbase log product S gives o(N) roots for which S>=A within first k0 nonbase moves, even with every intermediate label in (V,w] allowed. Mark them permanently. Their full lifetime current <=X o(N)=o(NX). In particular for remaining tags the first k0 nonbase labels are <Y.

We now mark a SECOND kind of early root: one which, after j<=k0 nonbase moves and a complete low T_V segment, reaches a POSITIVE vertex y with p(y)>=Y, whether or not its next high edge is active (p(y) may exceed w). For roots not in the first mark set, S<A. In the fixed low phase and positive discovery tree of the previous paper, append the endpoint offset to the list of j actual nonbase source offsets. The endpoint adds exactly two distinct affine forms, since the preceding nonbase edge was nonzero (for j=0 there are only these two). It has threshold Y and requires no new positive pin, so the sieve of that paper applies with Phi replaced by Phi+lambda(Y). The discriminant, overlapping-pool pin deletion and rounding errors are unchanged in order with j+1<=k0+1. Here
    lambda(Y)=sum_{U<r<=z,r<Y}1/r=(eta+o(1)) ell.
For each leaf, CRT density of the good-prime constraints <=exp(-2Phi-2lambda(Y)+o(1)). Sum using sum mu exp(-Phi)<=C^j, and geometric sum over j<=k0. The whole finite interval count is
    << N C^(k0) exp(-2lambda(Y)) + X^(delta0+o(1)) = o(N).   (10)
The previous fixed-product error F(A,k0+1) has the stated size. The final low repair is determined by phase and bounded by P-6. This proof also works uniformly on subintervals with N replaced by O(|I|+1), but no conditional equidistribution at a weighted internal start is asserted.

Let Q be the union of the two permanent marks, |Q|=o(N). For a nonmarked original tag, its prefix through the first k0 nonbase edges (or terminal if earlier), including a final complete low tail if needed, has span
    R_pref <= k0(Y+1+P)+P = X^(delta0+o(1)).                  (11)
No positive rough endpoint >=Y can occur before or at k0 nonbase visits, even if a terminal. Thus at ANY insertion stage p>=Y, if a component has a positive root (necessarily p(root)>=p), every nonmarked member already completed MORE than k0 nonbase edges in its actual prefix. In particular all its first k0 nonbase labels are <Y, prior to reaching that root. This holds before first-heavy births and light-child captures at such stages, and for a stationary light receiver as well as a moving one. The zero root is explicitly excluded. For example every nonmarked tag in a positive light child captured at such a stage has already had k0 small nonbase steps; it cannot be a fresh elementary arrival at the high label.

At arbitrary stages, early nonmarked tags (before k0 nonbase moves) at any common root come from the interval of length R_pref immediately above it, so there are <=floor(R_pref/6)+1 of them there. In any disjoint family of heavy components of mass>=M (including first-heavy birth cohorts), total early tags <=|Q|+(N/M)(R_pref/6+1)=o(N). The same bound is NOT applied to a family of overlapping components at different times. Total early current of nonmarked tags <=N R_pref=o(NX). This strengthens the previous first-life statement into a rank constraint on actual giant formation, without a fixed low support or assuming that the internal roots are uniform. It does not bound the number of mature tags in giant components or the later evolution of their mass.

## 6. Late suffix, one lifetime first occurrence per label, and the exact return-mass identity

For each original tag outside Q take the suffix AFTER both its exposure merge and its first k0 nonbase moves (if it terminates earlier or never exposed, suffix empty). Endpoints of these two prefixes lie on its actual path; take the later one. This is a tag-specific truncation of the actual path, not a new dynamics or deletion of ancestors. By (8),(11) and |Q|=o(N), the excluded current is <=sum_i C_i^{cap}+o(NX).

In any suffix, the FIRST occurrence of each prime p costs at most d(p). Therefore the entire first-occurrence current is <=N S_w=o(NX), without assumptions on the number or scales of discoveries. This also holds for full lifetimes, or any fixed finite number of disjoint suffix/epoch resets per tag. In particular dense local blocks whose genuinely new labels (first since suffix start) account for a fraction >=r_X of their displacement have total displacement <=N S_w/r_X, if the chosen blocks are disjoint along each tag. For r_X=L^-1/2 this is o(NX). The conclusion concerns tag-specific novelty; a locally new label in a short reset window need not be genuinely new since exposure.

Let m_*(s) be the number of nonmarked original tags that traverse the elementary edge at s in these late post-exposure suffixes. This is actual mass, not capped. For each active source s of label p, let t(s) be its NEXT source of the SAME label p along the full physical path, if it exists. Set g(s)=s-t(s)>0. Every suffix tag traversing s necessarily traverses t(s) later if it exists; the two are consecutive p-visits, since all trajectories from s share the same suffix. Conversely, a repeated label visit within a tag's late suffix has a unique preceding same-label visit in that suffix. Hence exact identity:
    D_late = D_first + sum_{s:t(s) exists} m_*(s) d(p(s)).    (12)
The current being charged occurs at t(s), but its multiplicity is m_*(s), not the mass of t(s). Later tags entering at t(s) or anywhere between s and t(s) cannot be added to this repeat pair; they either have another predecessor of that label or are making their first suffix visit. This avoids a specific source of late amplification. All repeated visits are counted, even if arbitrarily many larger or smaller labels intervene or if the two visits were performed in different insertion stages. This is different from the same-stage p-repeat macro of the earlier README.

## 7. Short returns across all scales: four-form capacity at the PREVIOUS source

Let K=L^3 (independent of K0). For g(s)<=K p(s), the pair s,t has two distinct positive p-sources, with p-bad phases +/-d modulo 6p. For a fixed p there are O(K) possible gaps g. The four forms s+-1,s-g+-1 are all rough below p, irrespective of the intervening trajectory. Thus the prior README section 4 four-form sieve applies to ALL these pairs, not just same-stage repeats. For p>=X^1/4 a fixed gap has count
    << X (log log X)^4/(p L^4).
For smaller p, use O(X/p+1). These estimates are uniform for polylog K: good primes in a fixed small-power sieve range are disjoint from p and the nonzero difference product g(g^2-4); the latter's exceptional prime factors cause at most the stated loglog loss. The earlier explicit Selberg upper and rounding argument applies unchanged (only possible source pairs are counted, not exact intermediate paths).

Weight each possible pair by d(p) rather than its gap g, and sum over p<=w. Then
    S_short(K) << K X^(5/4)
                  + K X^(3/2) ell^4/L^5.                    (13)
The smaller-scale sum used only trivial prime counting; the upper-scale sum uses O(w/log w) primes. This bound has one power of K, rather than the earlier K^2 for the entire short macro span. For M=sqrt X L^(3/2) and K=L^3,
    M S_short(K)=o(NX)
because the upper term has relative factor L^-1/2 ell^4 and the lower term a negative power of X.

Accordingly short-return current in (12) is at most o(NX)+E_late, where
    E_late = sum_{s:t(s) exists, g<=K p} (m_*(s)-M)_+ d(p).    (14)
Each source occurs once in this sum, and all its counted tags are already both mature and post-exposure at the PRECEDING occurrence. This is a new late-return excess criterion with no restriction on the other labels between returns. It is not an estimate of E_late itself.

## 8. Intermediate and far returns: exact distance transfer matrix

Partition ALL labels 5<=p<=w into dyadic bands B_i=[2^i,2^(i+1)) intersected with the active primes, i=2,...,floor(log2 w). Write Z_i=2^(i+1) and
    S_i=sum_{p in B_i} d(p),  H_i=w Z_i/sqrt L,
    h=floor(L^(3/2)).
There are O(L) bands. For large X, H_i>K Z_i for every i. S_i<<Z_i^2/log Z_i by Chebyshev. Choose this window size H_i to accommodate the TOTAL distinct-prime distance in that band, not its count of vertices. Dyadic summation gives
    sum_i S_i/H_i << (sqrt L/w) sum_i Z_i/log Z_i
                    =O(1/sqrt L).                           (15)
For example split at sqrt w, sum the smaller scales geometrically, and use log Z_i>>log w in the upper half. Also max H_i=O(w^2/sqrt L)=O(X/sqrt L)=o(X).

Each late suffix is a continuous spatial interval tiled by its elementary edge intervals. For a repeat at t with preceding same-label source s, allocate its distance d(p) uniformly over the interval (t,s), with density d(p)/(s-t). This is an exact identity, not a probabilistic reweighting. In one tag's path, the intervals between consecutive occurrences of a FIXED p have disjoint interiors. At a spatial point x (ignore endpoints of measure zero), for each p there is at most one active return interval. Classify returns:
  short: g<=Kp (paid in section 7);
  far: g>H_i for p in B_i;
  intermediate: Kp<g<=H_i.

For tag a and point x within its late suffix define
    F_i(a,x)=sum_{active far gaps p in B_i} d(p)/g,
    M_i(a,x)=sum_{active intermediate gaps p in B_i} d(p)/g,
    n_i(a,x)=#active intermediate gaps in B_i.
Since each prime is counted at most once,
    F_i(a,x) <= S_i/H_i,
    M_i(a,x) <= (6/5) n_i(a,x)/K.                             (16)
Call the intermediate load sparse in band i when n_i<=h, otherwise dense. On sparse parts it is <=(6/5)h/K. Summing sparse bounds over O(L) bands gives O(L^-1/2). These pointwise bounds convert many label counts into actual distance by allocating each repeat over its realized preceding displacement, instead of charging Z times a lower event count.

Here is the explicit inter-scale distance transfer matrix. Denote by j(a,x) the band of the physical elementary edge containing x along tag a's late suffix. Let
    T^far_{ij}=sum_a integral_{j(a,x)=j} F_i(a,x) dx,
    T^sp_{ij}=sum_a integral_{j(a,x)=j} M_i(a,x)1_{n_i<=h} dx,
    T^de_{ij}=sum_a integral_{j(a,x)=j} M_i(a,x)1_{n_i>h} dx.
All entries are nonnegative, rows indexed by returned label band i, columns by actually traversed band j between occurrences. Row sums of T^far+T^sp+T^de equal exactly the far and intermediate repeat currents of band i (integrals of d/g over interval length g). Write D_j for full actual current of physical label band j, including every original tag and not just late suffixes. By (16),
    T^far_{ij}+T^sp_{ij}
        <= (S_i/H_i+(6/5)h/K) D_j = A_{ij} D_j.              (17)
The nonnegative deterministic matrix A has identical columns and
    ||A||_1 = max_j sum_i A_{ij} = O(L^-1/2)=o(1).           (18)
This is a genuine distance contraction over ALL dyadic label scales for the far and sparse intermediate returns. It holds even if the number of medium events is enormous and even if the traversed bands are smaller or larger than the returned band. No mass-cap assumption in this part. It can be combined with the exact stage matrix (5), but the two matrices allocate different current notions and must not be equated or iterated as if they were the same.

Define dense overlap current
    R_dense = sum_{i,j} T^de_{ij}
            = sum_a integral sum_i M_i(a,x)1_{n_i(a,x)>h} dx. (19)
For each contribution in band i with n_i>h, more than L^(3/2) (up to rounding) DISTINCT primes from one factor-two band have a previous AND next occurrence, both within distance H_i of the same point x of this tag's suffix. They are genuinely recycled labels, not merely fresh discoveries at a new local root. The entire two-sided support is in a spatial window of width <=2H_i=o(X). For a polynomial band with p>=X^alpha, its prime product has log >=alpha (h+1)L, far beyond L. Even for any nonempty dense band the support product is >exp(c L^(3/2)); dense bands with fewer than h+1 primes are impossible. These are necessary local rank and arithmetic alignment constraints. They do NOT establish rarity of the dense overlap set. In particular count of distinct labels in a long gap window cannot be treated as newly discovered independent CRT pins; the full product may exceed X.

A complementary elementary window-reset statement: for a fixed tag and any band i, divide the line into spatial cells of width H_i; first visits of each label in each cell cost <=S_i per cell, at most (D_a/H_i+2) cells meet its path. Thus total first-per-cell transport across all i and a <=2N S_w+D sum_i S_i/H_i=o(NX). This handles arbitrary deterministic translations of the per-band grids. It is a second formulation of the finite distinct-prime distance budget; it is not the assertion that every cell has small total conductor.

## 9. Combined unconditional recursion and precise remaining target

Let E_i be the band decomposition of (14), C_i^{cap} as in section 4, and R_i=sum_j T^de_{ij}. With nonnegative e_i collecting the discarded early/rare/LL/short-or-dense light-capture currents, first suffix visits, and clipped short returns (each total o(NX)), sections 4--8 give the simultaneous inequalities
    D_i <= C_i^{cap}+E_i+R_i + sum_j A_{ij} D_j + e_i,
    sum_i e_i=o(NX), ||A||_1=o(1).                          (20)
The terms C_i^{cap}, E_i and R_i are all actual-current allocations, or nonnegative parts thereof, for disjoint classes of tag traversals. Dense integrals are a partial allocation of intermediate return distance (the charged return is at the later same-label vertex); they do not mean the entire intervening physical trajectory belongs to the dense set. In particular sum_i(C_i^{cap}+E_i+R_i)<=D. Summing or solving the positive linear inequality (I-A)^{-1} (Neumann series, column norm <1 for large X) yields
    D <= (1+o(1))(C_cap+E_late+R_dense)+o(NX).               (21)
Equivalently, because all are <=D and D<=NX/2, the correction to C_cap from its new p-edge is o(NX). Thus complete collapse forces
    C_cap+E_late+R_dense >= (1/2-o(1)) NX.                   (22)
In particular, showing the left-hand side <(1/2-c)NX for a fixed c>0 on an unbounded sequence of w would prove twin-prime infinitude. A sufficient stronger target is o(NX).

This is a different necessary deficit than the previous U_K+E_{K,M}: it does not charge arbitrary long lower repair by default. Apart from the precisely specified sparse long light-to-heavy capture, all late transport is reduced to actual repeated elementary labels. Very long return gaps and sparse intermediate overlap contract in the distance matrix, while dense fresh discoveries themselves cost only S_w per tag. The remaining dense condition is many simultaneously active two-sided same-band return gaps, and the excess short-return mass is measured at the earlier source after maturation/exposure. The reduction is unconditional, but no upper bound strictly below half on these three residuals has been proved. Neither the pair budget (1), the exact hole identity (3), the contraction (5), nor the matrix norm (18) alone controls the residuals. No twin-prime proof has been obtained.

Further specific targets: (a) bound short-return excess at the previous source using mass formation/return forks rather than just counting their unweighted pairs; (b) count many two-sided overlapping return intervals WITHOUT encoding their full prime product, e.g. multilinear difference/divisor constraints; (c) exploit (1),(3) for sparse long light captures (receiver path length comparable to or greater than receiver size, small moving child). The earlier conditional GRH work is separate and none of its conclusions is invoked here.

## 10. Executed finite audit

Run node transport-recurrence-audit.mjs. Actual V8 execution in this session, script generated directly from executed function (Node-compatible). Source blob 580bb8fb6eadd26297cdd2dd36b07619bb31cf02, results blob 85aa629456adc8619c9b432ce097864678eb395a, exact remote readback at 2a972bebc4a087bd4fd7acb05e569dc51ee2d94f and 0e73816f832f3aef49dbdf013651ac0754c84827. Four actual integer controls at X=60000,240000,960000 (two parameter sets), with correct least-factor sieve guard. Finite values of k,M,K0,epsilon,K,h,H_i are deliberately small diagnostics exercising both sparse and dense cases, NOT the asymptotic parameters. No assumption that finite counts have asymptotic density.

The audit independently computes elementary endpoint displacements in increasing spatial order, and stage-inserted components by union-find and explicit member lists. It checks every merge's hole formula, pair and final drift identity, first-heavy exposure exactly once, per-stage phase inequality (5), LL/capture/receiver-dense inequalities, and the first-life rough endpoint condition for nonmarked members of exposed positive children. For each nonmarked post-exposure suffix it records actual repeated labels and exact preceding sources, sweeps interval endpoints to integrate far/sparse/dense matrices by actual underlying physical label, checks per-band row identities and coefficient bounds, verifies m_*(s) short repeat mass vs actual tag counts, and checks all prefix/suffix displacement partitions. The rare diagnostic counts every positive p>=Y vertex before or at k nonbase moves, including terminals; finite Y makes this set large.

Largest slab X960000,w2772,N160001: total D=98039376, coalesced pairs9062702, final hole count7277194, exact D=6*(pairs+holes); diagonal J=53797020,reuse R=44242356, 204 stage phase checks (asymptotic intercept not small at finite X). At M100,K0=2,eps=.5,V17,Y101,k4,K3,h1,H_i=8Z_i: LL57486462, light-moving capture19004910 incl sparse-long whole current10343940 (repair7905114), heavy mover/light receiver12672090, heavy/heavy8875914; 398 births,65107 exposed tags,4591 late positive-child checks. Rare152626 tags (finite diagnostic), late suffix current1541118=first1419192+short38688+far42906+medium40332. Medium split sparse29073.65042017,dense11258.34957983; 9519 medium/far interval checks. 181 distinct short predecessor sources, all exact preceding-source multiplicities.

Second largest control M50,K0=1,eps=2,K2,h2,H_i=5Z_i: 1107 births,100181 exposed,2329 positive-child checks, dense light-capture current68016 and sparse-long whole current17448012 (repair11993826); suffix3316884, first3038880, short41160 incl excess786 at12 sources, far140808, medium96036 (all sparse with h2),27395 interval checks. At X60000,h1, actual dense overlap1295.267281... and short excess216. All invariants pass within floating point tolerance for integrated distances; integer stage and path sums exact. Full matrices and band rows preserved in JSON. No asymptotic sieve or contraction numerical verification, no Lean or external literature search.

Provenance: previous README and formation.md contain critical model, four-form bound and LL ledger; mixed-scale.md at 76f83dd4 contains all-prime first-life product-stop sieve used in section 5. Present deductions: exact hole identity and pair-density current bound, sharper elementary stage contraction, terminal-endpoint extension, lifetime preceding-source repeat mass, all-scale short-return capacity and genuine distance transfer matrix with dense two-sided overlap residual. Historical papers retained.
