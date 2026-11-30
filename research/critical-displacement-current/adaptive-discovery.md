# Adaptive conductor budgets and logarithmic veto costs: finite-slab transfer and multi-tier first-discovery currents

2026-12-01 JST. Continuation of b1943d39f7ccf72a6aded6468532d0f0bffb94af on research/min-critical-displacement-current. Previous displacement, formation and first-complexity papers retained. Clock-reset greedy map; not chronological MIN. Paper deductions and executed finite diagnostics, no Lean kernel verification, no literature priority claim or twin-prime proof. First-discovery residue replay and unweighted veto tails were developed in the separate structural-breakthrough (actual-clock Negative MIN) lane; the present weighted conductor budget, grouped logarithmic-band sieve and variable-low-support two-high census are deductions for this clock-reset map. No assumption that the other model's lemmas apply automatically.

## 1. Setup, discovery protocol and exact stopped cylinders

As before X=6 floor(w^2/48), N=X/6+1, original tags a=0,6,...,X. p(x)=min(lpf(x-1),lpf(x+1)), d(p)=p-epsilon_p, epsilon_p=1 for p=1 mod6 and -1 otherwise. Elementary greedy edges decrease; 0 absorbing. Write L=log X, and take V=exp(L^beta), 0<beta<1 fixed (round prime cutoffs as needed). Low means any prime 5<=r<=V, not a predetermined subset of those primes. T_V uses the least eligible low label and stops when none. For counting with a fixed shift, extend restricted maps periodically to all integer multiples of 6; every conductor cell is invariant, including negative cells. Actual nonnegative paths agree with this extension. For any finite support S the restricted map has period P=6 prod S and never moves from >=kP to <kP. Indeed q-edge sources in +/-d(q) mod 6q cannot cross a multiple of 6q; kP is such a multiple.

Sample a uniformly in the full low CRT period conditional on 6|a. The residues a mod r for low r are initially independent uniform. At any current position a-D, with D determined by the transcript, query low primes in increasing order. A previously discovered prime's residue is known, so its eligibility is deterministic. For an undiscovered prime r, test the two candidate residues D+1,D-1 mod r separately in a fixed order, skipping earlier misses. On a miss add the candidate to E_r (veto set); on a hit learn a mod r, mark r discovered, and execute the r edge. Prior negatives for a discovered r need not be retained in the final cylinder. Each positive discovery is a true firing if not stopped just before its edge. Known-prime repetitions and terminal scans introduce no new positive pins.

Conditional on any transcript, the still unknown residues are independent uniform on their respective complements of E_r. This is an exact CRT statement (conditioning imposes one residue on discovered primes and excluded sets on others). A new test of r therefore has conditional success probability h=1/(r-|E_r|). If h=1, hit is forced. It is important to use the conditional h, not 1/r after previous misses.

Let
    S = sum_{discovered r} log r,
    W = sum_{actual misses at r} log r * [-log(1-h)].
W includes costs even of primes later discovered, S is nondecreasing. Take fixed delta=10^-6, A=delta L, and lambda=L^((1-beta)/2). Stop immediately after a hit if S>A (before executing its edge), or immediately after a miss if W>2A+lambda log V. Otherwise finish the chosen restricted trajectory. Can use multiple consecutive T_V segments separated by prescribed translations on 6Z; retain known residues and veto sets across all segments. In general the next translation and termination can be deterministic functions of the known transcript (not of unqueried residues); assume the protocol terminates, e.g. a prescribed finite number of T_V calls. The two-segment application uses the fixed shift -d(p) for an external prime parameter p>V. The thresholds are on the UNION of discovered low labels and total W, not separately per segment.

For fixed protocol, root phase mod 6 and the ordered discovery list (r,a mod r), together with stop type, determine the entire stopped transcript: replay all known tests, assume misses until the specified next new hit. After last discovery, replay misses to the specified threshold stop or completion. Any impossible transcript is discarded. This does not require encoding every repeated firing or the lengths of low paths. At a stopped leaf ell, let Q_ell=6 prod discovered r. Its exact CRT probability conditional 6|a is
    mu_ell = (6/Q_ell) rho_ell,
    rho_ell = prod_{undiscovered r<=V}(1-|E_r|/r).               (1)
Leaves partition the full period for a fixed protocol. Also
    sum_unknown log r [-log(1-|E_r|/r)] <= W.                   (2)
The equality for each still unknown prime follows by telescoping its sequential misses; previous charges for later-discovered primes are nonnegative.

Overshoots: S<=A+log V; W<=2A+(lambda+log 2)log V because a possible miss has h<=1/2 (forced hits cannot miss). Hence H=exp(A+log V)=X^(delta+o(1)) bounds the product of discovered labels and Q<=6H. At most O(H^3) distinct stopped histories for each fixed protocol: for squarefree product n<=H the number of discovery orders is k!<=n (k distinct primes), the number of residue assignments is n, and sum_{n<=H}n^2=O(H^3); constant factor for stop types. This is a product budget, NOT a fixed discovery depth h; many small-prime discoveries are allowed. The count does not involve the full primorial of V, which can exceed X enormously. Every actual low segment before a stop has drift <=Q-6, since its actually fired labels are among the discovered labels, so the conductor barrier applies even to a partial segment.

## 2. Weighted veto supermartingale

Let t=1/2, x=t log r/log V in [0,1/2]. At a query, the conditional multiplier of
    Z = exp((W-2S)/(2 log V))
has expectation
    (1-h)^(1-x) + h exp(-2x) <= 1.                             (3)
Indeed concavity gives (1-h)^(1-x)<=1-(1-x)h, and exp(-2x)<=1-x for 0<=x<=1/2 (e.g. log(1-x)+2x nonnegative). For h=1 the multiplier exp(-2x)<=1; deterministic known-prime moves have multiplier 1. Thus Z is a nonnegative supermartingale in the residue-query filtration. By stopping at the first exceedance, or the elementary maximal inequality for nonnegative supermartingales, under full CRT
    Pr(veto stop before conductor stop) <= exp(-lambda/2).     (4)
At veto stop S<=A and W>2A+lambda log V. This proof does not multiply a per-scan estimate by the number of discoveries. Different logarithmic scales are charged in their own units; a large prime's logarithm is not charged for every low-prime query. Valid across arbitrary prescribed shifts with a persistent transcript. The probability of a CONDUCTOR stop itself is not bounded by (4).

## 3. Grouped logarithmic-band Bonferroni transfer to the actual slab

Full CRT alone is not evidence for the distribution on [0,X]. We prove finite upper transfer with a uniform power-saving rounding error for the product-stopped leaves, despite full period being enormous.

For each leaf ell group its unpinned low primes into bands 2^j<=log r<2^(j+1). Set g_r=|E_r|/r, T_j=sum in band -log(1-g_r), Lambda_j=sum g_r<=T_j. Let k_j be the smallest even integer >=16(T_j+log L). At a given original integer, the even Bonferroni polynomial
    U_j=sum_{I in band, |I|<=k_j}(-1)^|I| prod_{r in I} 1_{a mod r in E_r}
is nonnegative and >= the indicator of avoiding ALL E_r in this band: at m violations the polynomial is 1 for m=0, 0 for 1<=m<=k_j, and binomial(m-1,k_j) for m>k_j. Therefore prod U_j is a nonnegative upper bound for the joint low veto indicator. Under independent uniform low residues,
    E U_j <= prod(1-g_r) + Lambda_j^(k_j+1)/(k_j+1)!
           <= (1+O(L^-10)) prod(1-g_r).
For the last inequality use factorial >=(k/e)^k, Lambda_j<=T_j and k>=16(T_j+log L). If all densities zero the assertion holds directly. There are O(log L) bands; the relative error of the product is o(1), uniformly in the leaf.

Crucially the largest low modulus m in this polynomial expansion satisfies
    log m <= B_* = sum_j k_j 2^(j+1)
              <= 32 W + O(log L log V)
              <= 64 A + o(L).                                 (5)
Use (2), and the geometric sum of band upper endpoints O(log V). The sublinear error holds for every fixed beta<1 since lambda log V=o(L), as is log L log V. Every modulus occurs at most once (unique subsets of primes); for each m the number of forbidden residue classes is <=m. On a fixed pinned progression mod Q, CRT gives main term X/Q times density and O(1) per class. The total rounding error per leaf is <=O(exp(2 B_*)) (sum m over integers m<=exp B_*). Summing over O(H^3) possible leaves gives O(X^(131 delta+o(1))), well below X. For ANY family of stopped leaves,
    #{a in [0,X] cap 6Z in family} <= (1+o(1))N sum mu_ell + O(X^.01). (6)
Uniform in the choice of family, and in a prescribed protocol/shift parameter. For N=X/6+1 the main rounding constant difference is absorbed. Complement of a family also satisfies (6), hence the empirical and Haar distributions of STOPPED transcripts agree in total variation up to o(1). In particular actual veto-stopped tags are o(N) by (4). No bound on empirical conductor-stop mass follows without a Haar bound for conductor stops.

This is an all-discovery-depth finite transfer under small cumulative conductor and weighted veto budgets; it replaces a count of queries/discoveries at the maximum cutoff by the actual logarithmic costs. We have not extended it to a polynomial low cutoff V=X^gamma with fixed gamma>0; then the o(L) slack in (5) no longer holds.

## 4. Fresh record discoveries after variable low support

Let Y>=exp(L^gamma), beta<gamma<=1 fixed (for gamma=1 interpret Y>=X^alpha with fixed alpha>0), Y<=w. For every original tag whose T_V scan completes without either stop, let x=T_V(a). Call a direct high discovery the case x>0 and Y<=p(x)<=w. No fixed low support is required, only the actual stopped budget.

On each complete leaf x=a-D with D fixed. If p(x)>=Y, the two forms x+-1 avoid primes V<r<Y. These primes are disjoint from the known pins and veto constraints. Use an ordinary two-dimensional Selberg upper sieve with z=min(X^.0005,Y^.1), primes V<r<=z. Its main factor is <<(log V/log z)^2 << (log V/log Y)^2. We give details valid also for later high sieves. For k distinct forms or k-dimensional local density g(r)=k/r+O(r^-2), exclude finitely specified bad factors; all factors in question divide polynomial-sized nonzero integers. Since r>V, their sum of reciprocals is O(L/(V log V))=o(1). With weights supported d<=z, the reciprocal sieve denominator G(z)>> (log z/log V)^k: restrict the Euler product to V<r<=z^c for sufficiently small constant c, subset weights g(r)/(1-g(r)), expected log d=O(c log z) by Mertens/Chebyshev, and Markov retains a fixed positive share with d<=z. Mertens on this interval gives the claimed product. Standard Selberg quadratic diagonalization as previous README section 4 supplies weights |lambda_d|<=d (good r large). The high sieve square is nonnegative and >= indicator of avoiding all high forbidden conditions. Multiply it by the nonnegative low upper product of section 3. Main densities factor by disjoint primes; high sieve error on one AP is O(z^6) (for r large, nu(r)<=r, at most z^2 pairs, weights <=z^2, lcm<=z^2). Thus total error <=O(H^3 exp(2B_*) z^6)=O(X^.01). On complete leaves sum mu<=1. We obtain the unconditional regular direct high count
    # direct high tags << N (log V/log Y)^2 + O(X^.01).         (7)
This applies even with unknown, adaptive low support, and with arbitrarily long known-label repetitions. It does not include tags stopping by conductor overflow. This also implies scarcity of an abrupt discovery that jumps over an entire intermediate logarithmic band while the low conductor remains small.

## 5. Two-high census across arbitrary scales, with an adaptive union of low labels

Here we strengthen (7), including the amplification mechanism from the previous checkpoint. Count original a whose first two elementary firings above V are p,q>=Y and <=w, with no medium label V<r<Y before those two, and whose two low segments (initial segment, then after p-edge until q-source) have completed with the persistent discovery budget of section 1. Denote this set R(V,Y). Both low segments are EXACTLY T_V, since all true smaller labels are allowed. The support can depend on a and on the first high p. Require no fixed B, no fixed small repair distance R=polylog, and no fixed discovery count. The combined low drift in these segments is <=2(6 exp A-6). In particular the two high labels are distinct for large X (two same-label source phases separated by >=2d(p), low tail <=6exp A-6<d(p)).

We prove, with L=log X and log V=L^beta,
    |R(V,Y)| << N [ (log V/log Y)^4 (1+log L)^2
                            + (log V/L)^4 ] + O(X^.99).         (8)
For Y>=X^alpha the factor (1+log L)^2 can be replaced by a constant depending on alpha. Both terms are o(N) for fixed gamma>beta. Here is the product-room and top-product argument.

### 5.1 Product room pq<=X^.9
For fixed p run the two-segment low scan on the CRT root with prescribed shift -d(p), same persistent pins/veto. At a complete leaf, initial x=a-D1, second y=a-D2, D2=D1+d(p)+L2, L2<=6 exp A, all shifts known. Fix p,q and signs. The actual source conditions x=+/-1 mod p and y=+/-1 modq are one AP mod Qpq, or impossible. The four forms x+-1,y+-1 avoid primes V<r<Y; differences are nonzero since distinct 6-centers. Sieve as section 4, multiplying low veto upper product by high four-form square. Main per leaf
    << X rho_ell/(Qpq) (log V/log Y)^4.
Summing all complete low histories for this p costs sum rho_ell/Q<=1/6 by (1), regardless of how many supports occur. Sum p,q via sum_{Y<=p<=w}1/p=O(1+log L) (Mertens; O_alpha(1) for polynomial Y). Error per leaf per pair O(exp(2B_*) z^6). Number of prime pairs with pq<=X^.9 is O(X^.9 log X), even counting all integer pairs; multiply by O(H^3) histories and four signs. With delta=10^-6,z<=X^.0005 the aggregate error is O(X^.92). No independence claim about actual least-prime labels.

### 5.2 Top product pq>X^.9: low veto constraints on a modular hyperbola
Now both p,q >> X^.4 since w=O(sqrt X), so in this part use high sieve z=X^.0005. As in first-complexity.md section 2,
    x=pv+sigma, y=qu+tau, qu=p(v-1)+h,
    h=sigma+epsilon_p-tau-L2.
The shift h is odd nonzero, |h|<p. For a fixed p, complete low leaf and signs, h known. Work on qu=h mod p. In a dyadic q-band [Q0,2Q0], q,u lie in a rectangle sides ~Q0,~X/Q0. The modular hyperbola has main mass N0~X/p. The elementary Kloosterman second moment bound O(p^.75), as proved in formation.md and first-complexity.md, gives uniformly for each residue pair mod m coprime to p:
    count = N0/m^2 + O(E),    E<< N0 X^(-.02) log^2 X.            (9)
This includes long rectangles; relative error terms bounded by p^.75/Q0,p^.75/(X/Q0),p^1.75/X and elementary rounding. The high five local exclusions on (q,u) are
    q=0; u=0; qu=h-p; qu=h-p-2sigma; qu=-2tau.
At good r>V their forbidden count is 5r-4, as before. Nonzero distinct integer constants since |h|=o(p), and bad factors polynomial-sized. Sieve main factor <<(log V/L)^5.

The issue is to transfer the LOW transcript on a to the two-variable hyperbola without paying a large modulus factor or treating it as an independent source. The exact identity is
    a=qu + c, c=-h+p+sigma+D1.
On each leaf c fixed. For a pinned low prime r|Q, q is coprime to r (actual q>V); for each residue q mod Q coprime to Q, the specified a residue fixes u uniquely mod Q. Including the 2,3 lattice pin, there are exactly phi(Q) possible residue pairs. For an unpinned prime 5<=r<=V, retain BOTH the veto a mod r notin E_r and q!=0. Uniform residues (q,u) then have exact allowed density
    (1-1/r)(1-|E_r|/r),
since each nonzero q makes u->qu+c a bijection. This is not a heuristic uniformity assumption on the true hyperbola; (9) is used to count these very residue classes. The new forbidden density has negative log -log(1-g_r)-log(1-1/r). Its extra weighted charge sum_r log r[-log(1-1/r)]=O(log V)=o(L), so the same grouped Bonferroni proof works with B_*<=64A+o(L). For a low modulus m the forbidden-pair count <=m^2, total over m<=exp B_* <=exp(3B_*). The high quadratic sieve errors cost z^8 rather than z^6, using nu(lcm)<=lcm^2. Multiply the nonnegative low upper product by the high square, apply (9) to each pair mod Q times the low and high moduli; all are coprime to p. Total per pinned pair error O(E exp(3B_*) z^8).

Main term after summing phi(Q) pinned pairs:
    << N0 rho_ell/Q * [phi(Q)/Q prod_{r<=V,r not|Q}(1-1/r)]
                      * (log V/L)^5
     = N0 rho_ell/Q * prod_{r<=V}(1-1/r) * (log V/L)^5
     << N0 rho_ell/Q * (1/log V) (log V/L)^5.                  (10)
The product in brackets includes 2 and 3 through phi(Q)/Q. This cancellation is useful: one recovers the small-prime part of q's primality without adding a log V loss. No maximum basin mass is used.

Now sum leaves, for each p (sum rho/Q<=1/6), then p in top-product range with bounded harmonic sum, and O(L) dyadic q-bands. Main total << X (log V/L)^4. For errors, multiply E by O(H^3) leaves and O(H) pinned pairs, and sum N0 over p,bands << X L. Since 196delta+8*.0005 <.02, the total error is O(X^.99) for sufficiently large X. All estimates uniform over fixed p. This proves (8).

### 5.3 Veto stops in actual two-high trajectories
The first low scan's veto stop has o(N) tags by (4),(6), no high prime pin necessary. For a veto stop in the second scan after a completed first scan, fix p>=Y. The first source x=a-D1 is known on the stopped transcript, pin x=+/-1 modp. Apply (6) with this additional disjoint prime pin: main per leaf divided by p, two signs, rounding O(H^3 exp(2B_*)) per p. For each fixed p the total CRT veto probability of the two-scan protocol <=exp(-lambda/2). Sum over p, harmonic sum O(log L), and at most O(sqrt X) p's for the error. Thus the number of original tags suffering such a veto stop is o(N), even when actual p depends on a. First-scan stops handled separately because D1 may not yet be known. Conductor stops are still not paid by this argument.

## 6. Multi-tier ledger, amplification and remaining global obstruction

Choose any fixed finite family of pairs (V_j,Y_j) as above, e.g. V_j=exp(L^beta_j), Y_j=exp(L^gamma_j) with beta_j<gamma_j, or Y_j polynomial. For each pair apply the two-low-scan protocol to each original tag's actual trajectory through its first two labels >V_j (if a first such label is medium, stop there; if terminal >w or zero, finish). Stop on the first medium V_j<r<Y_j, first low conductor overflow, veto overflow, or second high >=Y_j. The union of all veto-stopped and regular two-high original tags over these finitely many tiers is o(N), by (6),(8),(5.3). The union of regular direct high discoveries is also o(N) by (7) if desired. The same proof works for a growing family only when the sum of its explicit bounds tends to zero, and the o(L) error estimates are uniform (e.g. exponents in compact subintervals of (0,1) and fixed positive log-scale gaps). One can select a tier based on the actual history without increasing the exceptional set beyond the union of predetermined tests. We are not claiming that a root-specific arbitrary future-dependent choice of an uncountable cutoff has a free probability bound.

For any marked set of ORIGINAL tags R, regardless of arbitrary later merges, total lifetime true drift <=X|R|. Thus all the above rare cases together have o(NX) current, globally and irrespective of later amplification. More explicitly a high macro p>=Y whose lower repair contains a subsequent high q>=Y, with only labels <=V before that q, sends an incoming tag into R(V,Y) if its earlier history up to p consists only of low labels (or has already experienced its first two qualifying highs) and the persistent low protocol completes regularly. Its true elementary path is the concatenation used in (8). The tag can be marked once and its whole future current paid, even if both component masses are enormous. No cap on receiver or source. Tags already encountering a medium label, or overflowing the conductor, are not included in this statement. A new macro whose lower repair enters a high after a low segment that stops at veto overflow is covered by the rare veto set provided it is the first such high pair in the specified protocol. This extends the fixed-B amplification principle to all actual low labels <=V before a budget overflow.

An exact residual decomposition for a single tier: mark R_bad = regular two-high tags plus veto stops. Let C be tags stopping on the first conductor overflow, M_mid tags stopping on the first medium label, with first-event classification (disjoint from one another and R_bad). All remaining tags have at most one high edge (<=w+1) and at most two low segments with union discovered product<=exp A; each has drift <=6 exp A. Prefix drift before the first overflow/medium is also <=w+1+12 exp A (stop just before the relevant elementary edge; queries themselves do not move). Thus, writing D_after(a) for actual remaining displacement starting at that first exceptional edge,
    D <= N(w+1+12 exp A) + X|R_bad|
                       + sum_{a in C union M_mid} D_after(a).   (11)
Here tags whose next label exceeds w are terminal and never need a medium or high mark; the cutoff trajectory is the actual T_w. If a conductor stop discovers a low prime r<=V before firing it, that edge is indeed the first exception and remaining distance well-defined. A veto stop may occur even at terminal scan, but its entire lifetime is already paid. Complete zero concentration implies
    |C union M_mid| >= N-|R_bad|-O(w+exp A),
since any nonexceptional root that lands at zero must have started within the small drift bound. This is a NECESSARY concentration of the residual, not a contradiction. Using adjacent tiers alone does not eliminate it: a medium label at tier j may be a low discovery at tier j+1, where its conductor may overflow; repeated discoveries can make the product very large while drift remains small. No proof that conductor-stop tags or medium-history current are small in general, and (6) cannot be reapplied to transported internal positions as if unit originals. We also do not have a Haar bound on conductor overflow strong enough to imply global suppression. A concrete next target is to replace the cumulative conductor by a renewable spatially local budget, retaining or transferring the essential veto/phase information across resets, or obtain a noncircular weighted bound on the residual after overflow. In particular avoid simply assuming a small product of all distinct primes. Previous critical U+E<1/2 remains open.

## 7. Executed finite audits and limitations

- adaptive-discovery-audit.mjs/results.json, source blob 688f0b8a293a74283b08f3ae200695190726471a, results blob 011af7e2603dbfd5307f4b2f5c36a6aec970f350, both exact remote readback at d702a778e7f95f9347133e23c5ff52cdd4c5fe84. Run node adaptive-discovery-audit.mjs. Six complete CRT period controls, V=11,13,17, up to P=510510 and 85085 lattice phases. One/two segments with prescribed bridge, stopped conductor budgets, independent restricted endpoint replay and exact cylinder cardinality vs predicted CRT probability. Largest full two-segment case (V17, shift30, cap log 1e6) 6776 leaves, probability sum 1+5.8e-14, max individual error 2.8e-17, max 21 low steps. Smaller cap log500: 25566 conductor stops among85085 phases. No veto stops in these six positive-cap full-period controls; complementary tiny cap slab below exercises them. 25000 conditional supermartingale multiplier checks, 192 exact two-variable local density tests. These validate identities/implementation, not the asymptotic sieve.
- adaptive-pair-audit.mjs/results.json, source blob 7af7fafb8b5fd59779f270efac56e13428c12cd1, results blob 976761a587fa89e6b4fff0a7b9c36269d557a80c, exact readback at b9011f4b01aedb87e8537b7d202958ba905ecb29. Run node adaptive-pair-audit.mjs. Five actual integer controls up to X960000, V17,Y251, product limit500 (finite settings not asymptotic delta). 1495 regular first-pair tags, 993 with at least two discovered low labels, max low conductor2730, max low drift114; 24396 conductor stops,105970 medium stops, no veto in this case. Example a=x151842,p317,y151518,q277, low support{5}, L2=6. Tiny cap1/slack .01 at X240000 gives 8000 conductor stops and 32000 veto stops, validating classification (not a rare-tail parameter regime). Independent SPF low winners agree with residue scans. Finite test includes zero and terminal cutoff cases; zero original tag omitted from this supplemental path loop only. Other finite parameters may not satisfy asymptotic separation; no numeric fit or extrapolation. The large residual observed is an illustration of the unresolved step, not evidence for its asymptotic size.

Provenance: previous critical-displacement README at d5e9839e, formation.md at 6ab84f2c, first-complexity.md at b1943d39; separate structural-breakthrough Context lane 2026-11-30 first-discovery CRT replay, veto race and fixed-depth finite transfer (actual-clock Negative MIN, not this model). No external literature search, no novelty priority assertion, no Lean formal verification.


## Correction checkpoint (2026-12-01)

The user identified a parameter defect in section 5: fixed A=10^-6 log X does not imply exp A=o(Y) for Y=exp((log X)^gamma), gamma<1. For the stated two-high census, use A_Y=min(10^-6 log X, (log Y)/4) instead, throughout the stopped protocol and residual bounds. The corrected class has smaller regular budget; extra conductor stops are NOT bounded. See [spatial-renewal.md, section 1](spatial-renewal.md#1-correction-of-adaptive-discoverymd-section-5) for the repair and error checks. Original historical text above retained unchanged.
