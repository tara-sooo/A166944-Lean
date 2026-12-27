# One physical orbit, one sliding cut parameter, and many uncompressible terminal displacements

This amplifies the [least-crossing Chen calculation](round-02/chen-boundary-bridge.md). It is a conditional consequence of complete absorption, **not** a contradiction to it. The counting upper bound for actual non-true histories is unconditional. There are no independently randomized cuts in the result.

Use L=log X, H=log L, w asymptotic to sqrt(8X). On the genuine macroscopic Chen cohort the source x has prime x−1 and x+1=r t with r,t prime and

    c X^(3/11) ≤ r ≤ X^(1/2−eta),    t≫X^(1/2+eta)

for some fixed small eta>0. Unless twin primes are already infinite, the cited dyadic lower bound and removal of a narrow near-square band supply at least c' X/L² such sources on arbitrarily large suitable slabs. Delete O(kw) endpoints of a macroscopic slab where needed; in every range below kw=o(X/L²). The first label r is unique. Take one six-lattice J with x−J between 2w and 3w; each retained x has order w choices.

Do not change the cutoff w or the least-prime policy in the following operation. Follow the **same** uncut least orbit across the k cuts

    J_j = J − (j−1)·6 ceil(2w/6),       1≤j≤k .

A true stop before a cut is a different outcome; consider orbits which cross them all. Let b_j be the last source above J_j, q_j its least prime, d_j=x−b_j. Then J_j belongs to [b_j−d(q_j),b_j) and d(q)=q−e(q)≤w+1. All the b_j are distinct, separated by at least w−O(1). The numbers d_j lie between w−O(1) and O(kw). These facts persist through any merging of different origins. If all sufficiently large lattice sites are false, the output vector exists on every such (x,J): all these nearby cuts remain in the bulk.

**Prediction model.** Give the predictor r and the actual q_1, and optionally the macroscopic block of x (partition into blocks of length comparable to X^(1−eta/4)). For each such pair and block, any adaptive linear congruence queries about (x,J) are allowed provided each leaf has lattice index at most Z=X^(eta/2). This includes knowing x and J modulo small moduli (separate moduli have multiplicative cost), or an adaptive choice of moduli as earlier answers vary. At a leaf the predictor proposes any K displacement vectors. The table can have been designed after seeing the entire arithmetic instance. No information about the other q_j is required on the prediction side.

**Result.** For fixed k≥1, the total actual cut-root hits are

    O_k(K X w H^O_k(1) / L^(2k+3)) .                         (1)

For sufficiently small constant c_0(eta)>0 take k=floor(c_0 L/H). There are absolute c_1>0 (with the threshold in X depending on eta) and C for which the same hit count is at most

    C K (Xw/L²) exp(−c_1 k).                                (2)

In particular if there are finitely many twins, even after r, the genuine first terminal prime q_1, the source block and the allowed residue transcript are supplied, the conditional guessing probability of the *whole vector* on the full Chen cut-root population is exp(−Omega(log X/log log X)). Equivalently its average conditional min-entropy (negative logarithm of the best single-guess success probability) is Omega(log X/log log X). Arbitrary additional o(k) bits and a list of exp(o(k)) candidates still cannot predict more than a vanishing fraction. The same cut phase is used in all k readouts. The claim is averaged over actual origins and J, not pointwise in the transcript or on any prescribed cut.

### Arithmetic proof

For fixed r,q_1 and source block, the congruence transcript partitions the integer plane into lattice cosets. A leaf has the triangular form x=a mod A, with J constrained modulo B to one class depending on x; A B is its index, and

    sum_leaves 1/(A B)=1.

This follows by counting in a common period of the finitely many leaves. For a fixed x, the compatible J sections partition the integers into classes of moduli B≤Z; in particular their number is at most Z and the sum of 1/B over them is 1. Six-lattice restrictions can be dropped in an upper bound. Write Y=X^(1/2−eta/2).

First suppose all q_j≥Y. Then q_1>r,Z. A candidate vector with impossible geometry is discarded. For each remaining candidate x is fixed to −1 mod r, to one of two residues d_1±1 mod q_1, and to a mod A. The progressions per block have length N comparable to the block length divided by A r q_1, at least a constant times X^(eta/4). At each permitted x, the number of possible J in this leaf is O(q_1/B), from the first crossing interval. All m=2k+2 distinct linear forms

    x−1, x+1, x−d_1−1, x−d_1+1, …, x−d_k−1, x−d_k+1

have no prime divisor below X^c for some fixed c>0, by the actual initial roughness and q_j≥Y. In particular we do not assume each paid endpoint has a prime side or that each cut satisfies a separate sparse-boundary theorem.

For k fixed, the usual dimension-m upper sieve gives O_k(N H^O_k(1)/L^m). Alternatively use the explicit Bonferroni argument below with P=L³, upper prime bound z=exp(c' L/(mH)), and even truncation s~10mH (c' sufficiently small depending on eta). The mean removed by these primes is at least m(H−log m−2log H−O(1)). The rounding is at most X^(eta/10), absorbed by the lower bound on N. This gives the same fixed-k bound.

For k=floor(c_0 L/H), use only P=L³<p≤L⁶, omitting the prime divisors of A r q_1. Since p exceeds m, the number nu(p) of forbidden residues is m except for congruence coincidences. Each pair of different shifts has difference of absolute value ≤O(kw) and is divisible by at most O(L/log P) primes above P. Globally the loss in the sum of nu(p)/p from those coincidences is at most O(m²L/(P log P))=o(1). The primes of A r q_1 cost at most O(m L/(P log P))=o(1) as well. By Mertens' prime sum on the indicated band,

    mu = sum nu(p)/p = (log 2+o(1)) m .

Use the even Bonferroni truncation s=2 ceil(5m). The independent-prime product is bounded by exp(−mu), and the truncation overshoot by mu^(s+1)/(s+1)!; both are exp(−Omega(m)). Every CRT count on the actual progression for a subset S of primes has rounding at most product_{p in S} nu(p), with no probability or independence assumption. The total rounding over |S|≤s is at most (1+mL⁶)^(s+1)≤X^(eta/10) if c_0 is small. This is o(N exp(−c m)). We get O(N exp(−c m)) as a uniform real-integer upper bound.

Multiply the progression bounds by q_1/B, sum the leaf weights 1/(A B), then sum over blocks, r and q_1. The reciprocal prime sum for r in this fixed polynomial band is O(1); the q_1 factor from possible cuts canceled its CRT pin, so summing the number of primes q_1≤w costs O(w/L). This proves (1) on the high case. In the growing case it gives O(K Xw exp(−c m)/L), with any extra factor L relative to (2) absorbed by reducing c_1.

It remains to charge low crossings without assuming their basin masses small or revealing their locations to the predictor. If q_1≥Y but some q_j<Y, fix x and the proposed vector. Its b_j and hence all the actual least factors at the proposed positions are fixed. If one is small, that particular paid interval forces the *one* variable J to a range of length at most Y+1. Thus there are at most O(Y/B) choices in its leaf. The same A,r,q_1 progression, without any sieve, gives a total O(K X Y) after summing; the restricted sum of 1/q_1 from Y to w is O(1). No independent low-q probability at the k sites has been postulated. If Z<q_1<Y and q_1 differs from r, the two prime pins still apply, with q_1/B instead, leaving O(K X Y) by summing at most Y primes. If q_1≤Z, count for fixed actual x, its unique r, and any given q_1. After grouping the compatible J leaves, at most O(K(Z+q_1)) values can hit, so even summing all such q_1 and all x costs O(K X Z²). Finally when q_1=r>Z, the same fixed-x argument costs O(K X(Z+X^(1/2−eta))). Each error is O(K Xw X^(−c_eta)): negligible for (1) and (2). Small eta may always be reduced, so Z²=X^eta is smaller than w by a fixed power. Macroscopic endpoint restrictions do not affect these upper arguments.

**What this does not prove.** These are genuine whole-history readouts at ordinary physical cuts, with initially and terminally selected arithmetic data, rather than independent CRT samples. Still, the actual list of possible boundary displacements need not be small. Complete absorption has not been shown to imply a predictor with log list size o(k), or any matching bound for downstream routing capacity. The result is a quantitative necessary condition, not a resolution of the twin-prime conjecture.

### Intrinsic version: quotient out the Chen origin; a real congestion/branch-depth alternative

The theorem above concerns displacements from x. Their total entropy alone is **not** proof of independent bits per cut: in principle it could be concentrated in their common origin offset. There is a second counting result on intrinsic tail shapes which drops this offset completely.

Let b_0 be the actual least-crossing source of the first cut J, and cross the subsequent cuts J−j·6 ceil(2w/6) on its uncut continuation. Observe only

    (b_0−b_1, …, b_0−b_k).

The predictor sees the initial terminal prime q_0, a coarse block of b_0, and the adaptive congruence transcript of (b_0,J), not the remote originating x. Count initially every **physical** pair (J,b_0) with its relative tail counted once. Set m=2k+2, k=floor(c_0 L/H). The number of pairs whose intrinsic tail belongs to a prescribed list of K vectors per predictor state is bounded by

    O(K Xw exp(−c m)/L + K X Y),        Y=X^(1/2−eta/2).       (3)

Indeed, for q_0≥Y, use b_0≡±1 mod q_0, the A congruence and the band sieve above on b_0±1 and b_0−d_j±1. The block progression now has *more* space since no initial Chen pin is needed. The number of J is O(q_0/B) and cancels the pin in the prime sum. If another q_j is small, fix b_0 and the predicted vector: at its small coordinate the allowed J width is at most Y, giving O(K X Y) by summing 1/q_0. Finally even the total number of physical first pairs of label q_0<Y, with no predictor at all, is O(XY): per prime there are O(X/q_0+1) sources and O(q_0) cuts. This proves (3) without the macroscopic Chen lower bound or any provision about the original source label. Again it is a real cut and one true continuation, not a model kernel.

Consequently for **any** starting population with total cut-root mass at least X w/L^(2+o(1)), let n(J,b_0) denote its true inflow to this paid first stop. There is an absolute small c_2>0 such that, for K,U≤exp(c_2 k), the mass on predicted intrinsic traces with n(J,b_0)≤U is o(total). This follows by multiplying (3) by U. It applies to the actual Chen origins on the subsequence under finite twins and likewise to selected protected roots given that lower supply; different populations need not intersect. Either tail compressibility fails or the cost is true super-polylogarithmic root congestion, not merely the large input coordinate x appearing in every difference.

For the **protected antichain** one may state a counting alternative directly in terms of the real merge depth, using the [Kraft argument](round-02/branch-combs.md). No artificial source mask is imposed: at a true physical vertex v the number of incoming neighbors is at most omega(v(v²−4))=O(L/H) throughout this slab (the product of t distinct primes is at least t!, while |v(v²−4)| is O(X³)). Thus in the union of the actual least trajectories ending at a given b_0, at most D^h antichain roots have fewer than h non-unary branch vertices before/at that end, for D=O(L/H). A terminal shared by many roots is not charged just once on the root side. Multiply the physical estimate (3) by D^h. For K≤exp(c_2 k) and h=floor(c_2 k/log(D+1)), a vanishing fraction of protected root mass can have *both* a correctly predicted intrinsic tail *and* fewer than h genuine branch points on its preterminal route. In particular a compressible share bounded below, if one could mathematically prove such compression under full absorption, would force a real merger spine of length Omega(log X/(log log X)²) with a different antichain side root at every genuine junction. No claim that unconstrained tails admit those predictions, nor any upper bound excluding those spines, is made.
