# Forced third-HIGH branch: actual growing depth, mandatory escape, and terminal entropy versus expenditure

2026-11-29 JST, Issue #10. Continue 9629e7bd and ae82eef9. Paper-level deductions. The near-square phase alternative produces third-HIGH anchors of root density at least R L^(-6-o(1)) under finite twins. The preceding phase-engineered version additionally has a positive fourth event and density >>_z R/L^6 for fixed z. Here use the SAME occupied third-HIGH histories to force a growing number of further actual events and a nontrivial displacement escape, then derive an obstruction to bounded-alphabet cheap near-square continuation. No new lower on a macroscopic height increase or on near-square survival.

## 1. Source and parameters

Let L=log R. Write the first two plus labels r,q, with fixed positive lower power exponents and tiny upper exponents a_r,a_q; the third label p in [R^alpha,R^b], alpha=.189, b=.5-rho for fixed rho>0. Choose a_r+a_q<rho/10 (the phase constructions allow eta to be taken this small after the top-strip choice). Let g=L^o(1) be the deterministic compact-word gain between the first and second HIGH, or g=0 for ae82eef9. Earlier centers are
    A=X+r-1, Y=X-g, y=Y-q+1.
The third HIGH at y lands at x0=y-p+1,h0=p+b_s (b_+=0,b_-=3), x0=c_s mod p with c_s=1-s. The pins are p|x0-c_s, q|x0+p-1, r|x0+p+q-2+g. The six source neighbor forms A+-1,Y+-1,y+-1 after prescribed divisions are rough to a common fixed positive power; their undivided forms are also rough below a sufficiently small fixed power. The six shifts are distinct. The source root and state counts are both >=R L^(-6-o(1)) in the moving branch by reverse divisor pins. Retain one root per actual third-HIGH state and one third sign, losing only fixed factors. All subsequent arithmetic estimates count candidate roots, so apply to arbitrary actual occupied subsets, including the phase-engineered positive-fourth subset.

For arbitrary fixed 0<epsilon<1 set
    k=floor((2-epsilon) log L/log log L),
    Z=R^(rho/(10k)),
    K=floor(Z/L^20),
    J=floor(L^(2-epsilon)).
All tend to infinity, log K=L^(1-o(1)), Z=R^o(1), and Z^k<=R^(rho/10). For sufficiently large R, kZ,J+Z and 2(k+J+1)K are subpolynomial and much smaller than the lower band of each r,q,p.

## 2. Weighted enumeration of arbitrary small-label words

A signed word of j<=k events with primes ell_i<=Z has cumulative gains d_i=sum_(t<=i)(ell_t-1) and required source pins
    x0=d_(i-1)-e_i mod ell_i, e_i in {+1,-1}.
Let P_w be the product of the DISTINCT primes used. Repeated use of a prime either contradicts a previous congruence (zero candidates) or costs no new modulus. Thus every compatible word gives one spatial CRT class mod P_w. No assumption about its waits or actualness is used for an upper. Primes in the word are distinct from r,q,p for sufficiently large R.

Let T_j be the sum of 1/P_w over all signed words of length j, including incompatible ones for an upper. Extending a given word by an old label has multiplier 1 and at most j choices; a new label has multiplier 1/ell. Each has two possible signs. Therefore
    T_0=1,
    T_(j+1)<=2(j+sum_(ell<=Z)1/ell) T_j.
Mertens or the elementary prime reciprocal bound gives sum_(ell<=Z)1/ell=O(log log Z)=O(log L). Consequently
    sum_(j<=k) T_j <= [O(k+log L)]^k (k+1)
       = L^(2-epsilon+o(1)).                         (1)
This saves the extra factorial or extra independent label count that would arise from separately choosing repeat positions and fresh labels.

## 3. No rough buffer within the first k events

At any hypothetical endpoint x0-d_j after such a word, suppose both neighbors are K-rough (a twin pair is included). Along the one CRT progression mod r q p P_w, all six earlier source forms and two endpoint forms are rough at least through a fixed small power of K. The eight shifts are distinct because the final center is separated from y by p-1+d_j, much larger than 2. Omit the primes dividing the pin modulus and the determinant, and finitely many small primes, in an ordinary fixed-dimensional upper fundamental lemma. Use sieve level K^(1/10), with cutoff K^c_* for sufficiently small fixed c_*>0, so the dimension-eight upper parameter is sufficiently large. Then the count is
    << R/(r q p P_w) (log K)^(-8) (log L)^C
          + K^(1/10)(log K)^C.                       (2)
The determinant and all pins have product R^O(1), even for the growing word, because P_w<=Z^k; the determinant involves only eight shifts. Splitting its prime divisors at L^2 and using Mertens bounds the omitted-prime loss by (log L)^C with fixed C. The number of sign/label tuples is <= R^(a_r+a_q+b) (2Z)^(k+1) = R^(b+a_r+a_q+rho/10+o(1)). Thus the summed remainder is power-small relative to R/L^6. Reciprocal masses of r,q,p in their fixed polynomial bands are O(1); (1), (2) and log K=L^(1-o(1)) give
    # roots admitting ANY such rough endpoint at j<=k
          << R L^(-6-epsilon+o(1)).                 (3)
This is negligible compared with the occupied source lower. It counts all compatible spatial words, not just an assumed typical word.

The same argument with no word pins and a sum over all even offsets 0<=d<=J shows
    # roots admitting ANY K-rough center x0-d in that buffer
          << R J L^(-8+o(1))
          = R L^(-6-epsilon+o(1)).                 (4)
Thus almost every selected root has no K-rough site anywhere in its first J backward units, including sites it does not visit.

## 4. No unexpected label above Z before either stop

For a word of j<k small events, use the first discrepancy against the intended actual prefix. If the current site has least neighbor prime <K, the next actual wait is <=2K. Hence, provided preceding sites have the same property, the next event occurs by relative elapsed u<=2kK. For a proposed prime t>Z at that event, the necessary pins are
    t | 2(p+b_s)+2u-d_j-2+3e,
    t | x0-d_j+e,
where e is the event sign, and u is the relative time including the outgoing firing tick. The first expression is positive O(p), with O(L/log Z)=O(k) distinct prime divisors above Z. If t is distinct from r,q,p, it is also distinct from the word primes; the raw CRT bound per candidate is O(R/(r q p P_w t)+1). Summing over u, the two signs, all words and source labels, its main term is
    << R (2kK) (L/log Z)/Z * sum_(j<k) T_j
    = R L^(-20+2-epsilon+o(1)),
negligible. Summing the +1 terms uses the same power-small word/label tuple count and only R^o(1) candidate times/divisors.

If t=p, the spatial pin is impossible: x0=0 or2 mod p, d_j even and 0<=d_j<=kZ=o(p), so neither d_j+1 nor d_j-1 can make the appropriate congruence (the small candidates d_j=1,3 are odd). If t=r or q, the clock pin imposes a single residue on p modulo that old label. For fixed r,q,word,u its reciprocal sum over p is O(L/t+R^-alpha) by raw counting of integers in that progression. Even multiplied by the subpolynomial time range, word mass and the reciprocal source-label sums, this gives fixed power saving; the raw CRT bound now omits the extra t factor. The +1 terms remain power-small. These cases do not assume independence between old spatial and clock congruences.

Similarly, for the J-buffer stop, before crossing J there are at most floor(J/2)+1 events (each gain >=2), and any next event occurs by u<=2(J+1)K by (4). Instead of summing words, sum all d<=J and all such u in the same clock/spatial pin count. The new-prime main is
    << R (J+1) * 2(J+1)K * (L/log Z)/Z
    = R L^(-20+4-2epsilon+o(1)).
Again old labels are power-small or impossible, and +1 terms are negligible. This bound does not rely on knowing which offsets the actual trajectory visits.

Combining (3), (4) and these discrepancy bounds removes o(R L^(-6-o(1))) in the sense of o of the given occupied lower (all displayed losses have fixed log-power margin, or power saving). Induct along each remaining TRUE trajectory: the first k complete events exist, have labels <=Z and waits <=2K, because a rough stop or a larger winning label has been excluded at each step. The trajectory also crosses displacement J (including its crossing landing), with all events through crossing <=Z, in at most 2(J+1)K ticks. Following until the later of these two stops gives simultaneously
    >= k complete actual events,
    total suffix gain >J (or >=J if stopping at equality, choose strictly >J),
    total gain <= max(kZ,J+Z),
    elapsed <= 2 max(k,J+1) K.
The height identity h=h0+u-d/2 shows every state in this prefix has height (1+o(1))p. This is an actual growing-depth result for the forced third-HIGH source, not the previous existence construction with prescribed growing small words. It also includes the positive fourth event when using ae82eef9. The total increment is not asserted positive; the first profitable event alone does not control the later drift.

## 5. Distinct physical histories and crossed cuts

Let D=max(kZ,J+Z) and U=2 max(k,J+1) K. Two same-sign third anchors that can share a physical state during these prefixes have initial centers differing by at most 2D and signed clocks by at most 2U. Therefore their labels differ by O(U+D), since initial h=p+b_s. If their labels are equal, the spatial congruence modulo p and D=o(p) imply the anchors were identical. For distinct p,p', fix an offset |d|<=2D and a candidate p' within O(U+D) of p; the two anchor spatial pins give O(R/(p p')+1)=O(R/p^2) possible centers. Summing over all integer p>=R^alpha yields the near-pair upper
    O(R^(1-alpha)(D+1)(U+D+1))=R^(1-alpha+o(1)).
This counts pairs of physical anchors, not ancestor pairs. We already retained one actual ancestor per anchor. Delete both endpoints of these near pairs; the loss is negligible.

The remaining occupied family has pairwise disjoint actual physical trajectories through the later stop, even at different relative elapsed times. In particular there are >=R L^(-6-o(1)) distinct occupied anchors and >=R L^(-6-o(1)) k distinct actual event landing states (the latter expression records the explicit k factor without treating its o(1) as a fixed constant). The same near-pair deletion makes their interpolated horizontal cut-clock keys disjoint: a cut key is an even center in a firing's swept spatial interval, paired with the signed clock immediately after that firing. Such a key is within D in space and U in clock of its anchor, so a shared key would force a deleted pair. Each trajectory crosses >J horizontal units, hence has at least J/2 distinct even cut keys. Thus the total number of distinct crossed cut-clock keys is >=R L^(-4-epsilon-o(1)). These are NOT actual visited states. In particular this does not yield a common polynomial elapsed time or a macroscopic positive height increment.

## 6. Use the source to exclude low-entropy cheap continuations under finite twins

Take H=floor(sqrt R/L^B), B>0 fixed. Since p<=R^b=o(H), no earlier trajectory reached H. Continue every retained third anchor to the first of first height H or suffix gain exceeding (3/5)(H-h0). This is a finite stop: x decreases at every firing and idle increments h; before either stop the gain and height range are bounded, with x still comparable to R. On a height-success path put d=additional gain from the third landing, including all events since that landing (not merely those after the finite prefix). The mod2310 completed-event inequality gives W<=17d/8+395/12 for completed waits. The height identity gives final idle I>=H-h0-13d/8-395/12>=(H-h0)/40-O(1). Thus both final neighbors are H/100-rough for large R. If non-twin, pin a composite side's least prime t in [H/100,sqrt(2R+1)], distinct from r,q,p.

For any fixed label tuple lambda=(r,q,p,s) and displacement d, the eight forms are precisely the six earlier source neighbors and two terminal neighbors. The four spatial pins r,q,p,t have product <R^(1-rho+a_r+a_q+o(1)), with fixed power slack; the eight forms are distinct since their last center gap is p-1+d. Apply the fixed-dimension upper sieve as in d7504546 and 62550b4. Sum terminal reciprocal t over its near-square band, O_B(log L/L), and use worst-case determinant loss (log L)^C. For ANY lists S_lambda of at most A allowed gains per tuple, shared across its roots, this gives
    # non-twin cheap successes with d in S_lambda
       << R A (log L)^C/L^9                        (5)
for A<=L^C0, with fixed C0. The summed CRT error has a fixed power saving. Lists may be selected AFTER observing all actual successes; the pointwise upper is uniform. Taking A=floor(L^(3-epsilon)) makes (5) o of the source lower. Under finite twins all sufficiently large slabs have no twin terminal in the relevant range, so:

* Either a fixed positive fraction of the source crosses a gain budget of order H before hitting H; or at least half of the source reaches H cheaply.
* In the latter case, for every collection of per-label lists of size L^(3-epsilon), all but o(source lower) of the cheap successful roots are OUTSIDE those lists, even if each list consists of the most frequent observed gains for that tuple. In particular the cheap branch cannot be certified merely by extending the present polylogarithmic displacement alphabet of size L or L^2 to H.

This is stronger than merely saying a single common displacement is insufficient: it gives a uniform concentration obstruction in each tuple collectively. Conversely an actual lower of cheap successes of order R L^(-6-o(1)) concentrated in per-label lists of size L^(3-epsilon) would contradict finite twins by (5). Neither cheap concentration nor a contradiction from the expenditure branch has been proved. The disjoint small prefixes in section5 cannot be extended to the near square by reusing their disjointness without a new global coalescence estimate.

## 7. Stronger forced displacement before a near-square time scale

There is a further consequence of the same eight-form capacity that does not require a successful first-height-H continuation. Fix B'>0, and put Q=floor(sqrt R/L^B'), J_*=floor(L^(3-epsilon)). Under finite twins, every sufficiently large slab contains no twin center in the spatial range of these buffers. Count ANY root in the occupied third-HIGH family admitting a Q-rough pair at ANY even offset 0<=d<=J_* from its landing x0. Pin a composite side by a least prime t in [Q,sqrt(2R+1)] and count the eight rough source/target forms exactly as in (5), without any constraint on actual waits or reachability. With the common offset alphabet of J_*+1 values, this gives
    # roots with any such rough buffer site
       << R (J_*+1)(log L)^C/L^9
       = R L^(-6-epsilon+o(1)).
For all other roots every visited site until crossing J_* has least neighbor prime <Q. In particular an eventual stop at a twin site in the buffer is excluded. Every event is therefore finite with full wait <=2Q. Because every nonzero gain is >=2, the crossing must occur after finitely many events. Let G_0<=J_* be the gain before the first crossing event and W_0 the sum of the preceding complete waits. The universal mod2310 bound gives W_0<=17G_0/8+395/12. Consequently the actual time from the third landing to the crossing (including its firing tick) is at most
    (17/8) J_*+395/12+2Q.
This uses the complete-event potential to avoid a factor J_* in front of Q. All preceding complete landing heights are h0+O(J_*), even if the crossing itself involves a long wait. Thus under finite twins almost all of the forced moving cohort must accumulate >L^(3-epsilon) additional gain before an elapsed time O(sqrt R/L^B'), for any fixed B'>0. This is a forced-motion lower, not a cheap-survival lower or an assertion that the crossing gains are small. The preceding subpolynomial k-depth prefixes remain valid, but their disjointness is not extrapolated to the longer crossing.

More generally take Q=floor(sqrt R exp(-L^gamma)) for fixed 0<gamma<1, and J_*=floor(L^(3-gamma-epsilon)), epsilon>0 sufficiently small. A composite-side least t in [Q,sqrt(2R+1)] has reciprocal sum O(L^(gamma-1)), by dyadic Chebyshev (there are O(L^gamma) dyadic scales each with reciprocal prime mass O(1/L)). The eight-form upper with all J_* offsets is O(R J_* (log L)^C/L^(9-gamma))=o(R L^(-6-o(1))). The pin product and small sieve exponents retain the same fixed power margin. The same actual crossing proof gives elapsed <=(17/8)J_*+395/12+2Q, still at a sub-square-root scale with no polynomial gap between Q and sqrt R. These are quantitative restrictions on any finite-twin model of the actual moving branch, not contradictions to it.

## 8. Audit and scope

Companion executable research/lean/negative_min_forced_branch_phase_depth_audit.mjs @68e7df43952d82b9ba472675f939b450ae25c73d blob23d10df7ffd3fbbcf7382fc075073ad2a76e42dc. Executed and exact remote readback: integer distinct-prime word weights for all signed words of length <=4 on {3,5,7,11}, 585 recurrence checks; 2405 locally compatible and 2275 locally incompatible pin additions (not a count of globally compatible complete words). Actual finite canonical prefixes at 900 proxy roots, 10543 complete events, 4928 repeated prime pins, 8222147 literal tick checks against exact calendar winner, plus height/displacement invariants. These proxy roots are not asserted to satisfy the asymptotic three-HIGH presieve. All analytic estimates above use ordinary upper sieve, reciprocal prime estimates, the checked elementary event geometry and the earlier certified mod2310 inequality. No independent review, new Lean build, .35/M85, near-square survival or twin proof. Main/core/sibling branches unchanged.
