# Reusable arithmetic branching, growing intermediate rank, and stop-set overlap
2026-12-02 JST. Independent continuation of ce8dc5c51d8c539afa80da27bdb15be89bb4ed83 (six-form/second trap). Preserve prior branches. Paper proofs; no Lean formalization or literature-priority claim. Standard unconditional inputs: CRT, Chebyshev/PNT, Mertens, Siegel–Walfisz (only §2, prime harmonic sums in small varying moduli), fixed-dimensional upper sieve, elementary Bonferroni and Cauchy–Schwarz. No twin-prime lower bound, EH, or new conjectural distribution hypothesis. Primary new results are actual growing-depth branching with negligible same-stage collision, an independent growing full-artificial-stop binary tree by exact CRT, a quantitative obstruction to finishing the former branching at true stops, and a stage replacement overlap ledger.

## 1. Reusable local arithmetic gadget

X=6 floor(w²/48), L=log X, A=log L, vertices positive multiples of 6. Label prime q≤w dividing x²−1, displacement d(q)=q−e(q), e(q)=1 if q≡1 mod6, −1 otherwise. p(x)=min(lpf(x−1),lpf(x+1)). At positive x≤X, p(x)>w gives twin primes. Use all safe labels, or add small labels to previous hybrid where needed. We do not require a fixed α. For cut J and old second trap A'_J, all removed positions are ≤J+2w+2. For starts J+[3w,4w] and total displacement o(w), every gadget edge stays outside that trap.

Let v≡−1 mod5, v≡−1 mod11, v≡0 mod6. It has edges via 5 and 11 to v−6 and v−12. The two endpoint phases modulo (5,11) are (3,4) and (2,9); call their union C. Both components are nonzero. For any source s in C, take a prime q≡−1 mod6, q≡s mod55, q|s²−1. Then v=s−q−1 has the required gadget phase. Its two endpoints
    y_6=s−q−7,   y_12=s−q−13
again belong to C. Thus this is a reusable two-edge macro, with no permanently maintained pair required. Retain a macro only if both endpoints are z-rough (p>z). For any fixed source, eligible q lie in one residue mod330, so distinct q differ by at least330 and the two children for different q are all distinct. Each gadget's two endpoints differ by6; no prime ≥5 can divide both endpoint products (difference 6, or 6±2, has no such prime divisor).

## 2. Growing-depth macro rank with a single small-prime period

### 2.1 Parameters, local admissibility, harmonic mass

Take z=A^(1/2) (rounding irrelevant) and P_z=6 product_{5≤r≤z}r. Fix ANY initial residue a mod P_z which is z-rough and has C phase. Such residues exist by CRT; the proof is uniform across them. By Chebyshev, P_z≤exp(O(z))=L^o(1), while z→∞. Fix an interval of starts in the macroscopic region of length Y≥X^κ for any fixed κ>0, with all gadget paths remaining positive. The statement also applies uniformly in the near-cut interval J+[3w,4w] for each macroscopic cut J.

Let t=floor(A^(1/4)), and for j=1,...,t define disjoint ASCENDING prime bands
    a_j=1/4+(j−1)/(4t), b_j=a_j+1/(8t),
    Q_j=exp(L^a_j), R_j=exp(L^b_j).
Then R_t≤exp(sqrt L)=X^o(1), and 2t(R_{j−1}+13)+2<Q_j for every j≥2 for large X. Gaps are important. The harmonic mass H_j=Σ_{Q_j≤q≤R_j}1/q is O(A/t), and log log R_j−log log Q_j=A/(8t).

For a fixed current phase c mod P_z in C and z-rough, the gadget prime must be in one of a set of unit residue classes mod P_z: fixed nonzero residues mod 5 and 11, q≡5 mod6, and at every remaining prime r≤z (r≥7, r≠11), q must avoid the four residues
    c−8,c−6,c−14,c−12 mod r
to make y_6,y_12 rough. Among units mod r the allowed fraction is ≥1−4/(r−1)>0. CRT and Mertens give at least c0 φ(P_z)/(log z)^4 eligible unit classes, uniformly in c. At 5,11,2,3 the fixed phases already ensure both endpoints are rough.

Siegel–Walfisz with partial summation gives, uniformly for each unit class b mod P_z,
    Σ_{Q_j≤q≤R_j, q≡b mod P_z} 1/q
      = [A/(8t)+o(1)]/φ(P_z).
Indeed P_z≤exp(O(sqrt A))≪log^K Q_j for any fixed K>0 and log Q_j≥L^1/4, so the usual exponentially small prime-counting error is negligible even after summing all classes. This is unconditional prime AP distribution in a very small modulus; not equidistribution of later adaptive endpoints. It follows that the expected count of available marked q (2/q pins for q|s²−1) in each band and phase is at least
    μ = c1 A/[t (log z)^4],                            (1)
where c1>0 is fixed small enough. μ→∞. Put m=floor(sqrt μ), g=sqrt μ/4. Partition eligible primes at each (j,c) deterministically into m disjoint groups each with 2Σ1/q between g and 2g, discarding extras. This is possible because individual 2/q=o(1), and m*2g≤μ/2. To branch, it is enough that every group has some prime dividing the current s²−1.

### 2.2 Conditioning on actual prefixes by CRT, not arbitrary phase reweighting

Fix an initial phase a and a particular word of j−1 macros: each specified prime q_i from band i, then choice 6 or12. All current positions are affine translates of initial s, with shifts determined by this word. Every prime pin q_i divides the corresponding source²−1, giving at most two residues for s mod q_i. They are distinct primes from disjoint bands, coprime to P_z. The word's phase admissibility and all endpoint small-factor exclusions are EXACTLY tests on the one initial residue mod P_z. If a word passes, CRT gives up to 2^(j−1) progressions modulo M=P_z∏q_i; if it fails, discard. In particular on each progression the current phase c is fixed and all q in the next band are unpinned.

For each group in that next band, use truncated Bonferroni on events q|current²−1, conditional on the progression. For any k distinct group primes the joint count relative to that progression is ∏(2/q)+O(2^k/N), N≍Y/M. Under an ideal independent Bernoulli product the no-event probability is ≤exp(−g). Truncate at even order 2K with K=Cg (rounded, C sufficiently large); the error of the truncated ideal upper bound is ≤(2g)^(2K+1)/(2K+1)! = exp(−Ω(g)). Actual rounding error, summed over subsets up to 2K, is ≤exp(O((t+g)L^1/2))/Y times P_z and polynomial factors = X^(−κ+o(1)). Thus the conditional probability that a group is empty is O(exp(−c g))+X^(−κ+o(1)). This is a genuine elementary finite-AP computation; no independence of the distribution induced by choosing a path is assumed. The Bonferroni order grows, but the forbidden forms per new prime are just the two source congruences; roughness tests across all stages use the SAME exact small-prime period. No sieve dimension proportional to path count or depth.

Count all prefix words (even those ultimately not selected). Summing prime-pin probabilities and two low choices bounds the expected prefix count by (C A)^(j−1)+X^(−κ+o(1)); total number of words for rounding errors ≤exp(O(t L^1/2))=X^o(1). Summing failures over all prefixes, groups and stages gives
    O(t m (C A)^t exp(−c g)) + X^(−κ+o(1)) = o(1),     (2)
since g≍A^(3/8)/(log A)^2 whereas t log A=O(A^1/4 log A). Hence for 1−o(1) of initial integers in EVERY admissible phase, every reachable macro prefix of length<t has at least m qualifying prime choices for the next band. The estimate is uniform in position of the interval Y≥X^κ. This avoids multiplying relative lower bounds on a sequence of adaptively selected cohorts. It allows all branches to be retained.

### 2.3 Same-stage collisions: a first-reconvergence count

We now count events in which two distinct macro words from the SAME start reach the same endpoint at the same depth j≤t. Consider the first divergence, and the first equal-depth reconvergence thereafter. Up to divergence count the common prefix once. At divergence the two words may use the same q but different low choice (6/12), or distinct q. At any subsequent step before or at first reconvergence their current sources differ by a nonzero multiple of6 with absolute difference ≤2t(R_{i−1}+13)<Q_i−2. They CANNOT use the same prime q in band i: if q divides both source products, their difference is 0 or ±2 modq, impossible under this size and lattice condition. The same applies at reconvergence. If reconvergence is at divergence itself, equality of endpoints with distinct words requires distinct final primes (same q with different low choice cannot give same position). Different stages use disjoint prime bands. Thus all prime pins after divergence are distinct except possibly the shared prime at divergence, which is counted only once.

At the final reconvergence step one of the two primes is determined by the other prime, prior displacements and the two low choices:
    q_j + (1+a) + D_left = r_j + (1+b) + D_right,
    a,b∈{6,12}.
The eliminated r_j, if prime in the band and consistent, contributes reciprocal weight ≤1/Q_j. For each pair word with shared labels treated as above, the count in the initial phase is bounded by CRT (up to 2 signs per distinct label). Summing the other prime reciprocals gives relative count
    ≪ t² (C A)^(2t)/Q_1 + X^(−κ+o(1)) = o(1).         (3)
For the rounding term, total tuples ≤exp(O(t L^1/2)), sign factors 2^O(t), P_z=X^o(1), and Y≥X^κ. We may ignore roughness tests for this upper count. The distinction between same-label pinning and distinct-label CRT is essential; counting the same prime twice would be incorrect. This is NOT a claim that all paths in an arbitrary graph remain disjoint, or that two endpoints cannot merge at unequal times. It is a count of equal-stage coincidences among the specified ascending-band words, allowing common prefixes. A coincidence at any depth has a first such reconvergence, so the bound covers all equal-stage collisions.

Combining (2),(3), for 1−o(1) of starts in the prescribed rough phase, the actual set E_t(s) of z-rough macro endpoints satisfies
    |E_t(s)| ≥ (2m)^t
             ≥ exp(c A^(1/4) log A),                 (4)
with the same guarantee at each earlier depth. Since (2) concerns all prefixes, (4) follows by actual repeated local branching; (3) prevents double-counting endpoints. k=(2m)^t→∞, faster than any fixed power of log log X, but k=L^o(1). This is not a fixed-k lower sieve with increasing dimension; no simultaneous six-k-form lower bound was used. The cut need not be selected by the endpoints. Total displacement ≤t(R_t+13)=X^o(1)≪w, so on starts J+[3w,4w] the complete prefix is legal in the previous safe domain. If a hybrid graph retaining the original length estimate is desired, add all safe labels q≤R_t, ignoring the original p² rule for those labels: the global added labelled length is O(X π(R_t)+R_t²)=X^(1+o(1))=o(Xw/L³). This is sufficient for all gadget edges and does not impose artificial missing-band stops in subsequent continuation.

## 3. Independent obstacle: growing intermediate rank does not reach the polynomial rough scale

Fix 0<δ<1/2. On the CRT progression of any fixed macro word of length 1≤j≤t, apply only a TWO-form upper sieve to its final y±1 by primes z<r≤X^η, with fixed sufficiently small η<δ,η<κ. The modulus P_z∏q_i=X^o(1) has room in Y≥X^κ. Omit the pinned q_i (each≥Q_1, total reciprocal O(t/Q_1)), the primes of P_z, and use a fixed polynomial sieve level small enough for uniform rounding. The necessary condition p(y)>X^δ costs at most
    O((log z)^2/L²)
relative to that progression. Sum over all words of all depths using the prefix upper bound:
    Pr_a(ANY specified macro endpoint has p>X^δ)
       ≪ t(C A)^t (log z)^2/L² + X^(−κ+o(1))
       = L^(−2+o(1)).                                (5)
This holds for the same actual starts and all permitted words, not just chosen paths or average over arbitrary phases. Thus almost every start having the growing rank (4) has NO polynomially rough endpoint anywhere in the generated macro cohort. Intermediate branching does not give a single genuine terminal; every final endpoint still needs a prime in (z,X^δ]. For near-cut starts those least edges stay above A'_J because X^δ≪w; they are genuine continuations, not true or artificially truncated stops. The internal gadget center is divisible by5/11 on v+1 and is never a true stop. The true-stop obstruction is quantitative: total tested words has mean L^o(1), insufficient to overcome a two-form L^-2 roughness cost. This is distinct from the earlier fixed-U polynomial-band forward obstruction, and persists despite growing branching and near-zero equal-stage collisions.

An exact CRT obstruction is also available for a prescribed subfamily of the constructed tree. Choose a tree with N=L^o(1) vertices/labels, all q≤R_t, consistent pins and phase. Keep all its existing congruences, and for each leaf with offset D_i pin a new distinct prime r_i∈[exp(L^(2/3)),2exp(L^(2/3))] to divide s−D_i−1. These primes are outside all used labels and below w for large X. Their product and the original modulus have log ≤L^(2/3+o(1))=o(L). CRT gives many actual lifts in the same macroscopic region preserving every selected edge and low roughness test but forcing each selected leaf composite on one side. This preserves the prescribed tree, NOT every other possible edge in the enlarged graph. It demonstrates that local phase/word data alone, even for a growing tree, cannot imply any selected leaf is genuine. No assertion that the subsequent full terminal sets all collapse follows from this CRT completion.

## 4. Local successor overlap versus complete stop-set overlap

### 4.1 One-step common destination is arithmetically rare

Fix nonzero lattice shift a∈6Z (|a|≤2w). If x,x+a are z-rough and have some common immediate destination, prime labels q,r>z satisfy d(r)−d(q)=a, q≠r. A fixed q has at most two such r, and conversely. CRT source pins mod6qr give O(X/(qr)+1) solutions for each pair, regardless of whether a is divisible by either prime. Cauchy–Schwarz and bounded multiplicity give Σ1/(qr)≪Σ_{n>z}1/n²≪1/z. Number of pairs O(w), so
    # such x ≪ X/z+w.                                (6)
Uniform a; not an estimate on arbitrary path-conditioned shifts. For the gadget pair a=6, all q,r≥5 eligibility sets are disjoint even before the common-landing test. Across fixed admissible phase ensembles of gadget centers modulo 6·5·11 (v≡−1 mod5,11), the actual z-rough pair density is ≍1/(log z)^4 by exact small-prime CRT, since four distinct forms (v−6)±1,(v−12)±1 are admissible. Hence fraction with any common immediate destination tends to zero by (6). This does not rule out common later stops.

One can transfer (6) to ALL macro incidences in the broad subexponential band, without arbitrary conditional reweighting: incoming q to a gadget center v from s=v+q+1 requires q|v(v+2), one source per q. Let deg(v) count such q in [Q_1,R_t] (ignore other restrictions). CRT for two distinct primes gives Σ_v deg(v)²≪X A² (rounding O(R_t²)=X^o(1)). Bad v with a common immediate destination at its rough pair number O(X/z+w), so Cauchy gives O(X A/√z + A√(Xw)) bad incidences. Across all z-rough source phases in C, the total number of actual macro incidences in this broad band is ≫X A/(log z)^6, by §2.1 harmonic lower and CRT for each pin, with rough source density ≍1/(log z)^2. Thus fraction of such incidences having immediate overlap is O((log z)^6/√z)+o(1)=o(1). This last relative estimate is for the union of the stated phase ensembles, not each individual rare phase or adaptive descendants. It counts actual witnesses, not uniform random future sources. It complements (3), which concerns equal-depth overlap in the specified growing tree.

### 4.2 Exact full endpoint union inequality

Let T(y) be all reachable FULL stops in a fixed finite safe DAG. For E_t(s), the union U=∪_{y∈E_t(s)}T(y) is a subset of T(s), regardless of shared prefixes, repeated old repairs or overlap. If m0=|E_t(s)|, choose probability distributions ν_y supported on T(y) (e.g. uniform on the actual stop set; not necessary to enumerate ancestors). Then
    |T(s)| ≥ |U| ≥ m0² / Σ_{y,y'∈E_t(s)} ⟨ν_y,ν_y'⟩. (7)
This is Cauchy–Schwarz for the sum of m0 distributions. For uniform ν, the inner product is |T(y)∩T(y')|/(|T(y)||T(y')|); diagonal terms are 1/|T(y)|. Formula (7) can use only local continuation stop sets, including arbitrary shared paths, not disjoint route packing. If denominator <m0²/K (K actual artificial gate count), then a genuine stop exists. Since m0=L^o(1) and K may be of polynomial order in X, a one-stop-per-leaf rule cannot by itself yield the desired lower; even zero off-diagonal collisions only guarantees m0 types. One needs large FULL stop sets or additional growth. Small immediate overlap (6) and equal-depth overlap (3) do not bound the inner product in (7).

Exact finite counterexample from real integers: w=8009, J=2122908, source 2150328, macro q=653 gives v=2149674 and two 11-rough endpoints a=2149668, b=2149662. In the second-trap free graph (H24,B17), successors of a are {2149656,2149650,2149596,2149590,2149530}, successors of b {2149626}: disjoint. But T(a)=T(b) consists of EXACTLY 172 stops (169 true, 3 artificial). Thus two disjoint first-destination sets do NOT guarantee any new final stop type from their union. Another actual case w2003 J141774, source149538 q653, endpoints148878,148872, first sets {148854,148824} and {148830}; T(a)=T(b), size58. These examples contain many known true stops; they refute the combinatorial inference, not a claim of asymptotic collapse into artificial gates. They also show why maintaining one endpoint pair indefinitely is not an appropriate target. See finite results §7.

## 5. Growing COMPLETE artificial-stop binary tree without growing sieve dimension

The fixed-k 6k-form lower sieve from the previous note need not be used for growing k. We can construct repeated fixed binary branching whose leaves are actual full stops using exact CRT on a logarithmic physical strip. This is independent of §2.

Choose h=c L for a sufficiently small absolute c>0, rounded to a lattice multiple. Let k=2^d with k between c2 log h/2 and c2 log h, c2 sufficiently small, d=log_2 k→∞. Choose Q≈h/(100d), and M0=6 product_{5≤r≤6k+17}r. By Chebyshev M0≤h^(1/10) for small c2. By PNT the interval [Q,2Q] contains ≫Q/log Q primes. Pigeonhole one unit residue class mod M0 with a pool of N≫Q/(M0 log Q)≫k² primes. All pool primes have the same e(q)=e and same d(q) mod M0, with gaps≥M0>20. No prime AP theorem with a huge modulus is required here.

Assign 2k−2 distinct pool primes q_e to the edges of a full binary tree of depth d. All vertex offsets D_v are the sums of d(q_e) along the root path. At each internal source s−D_v pin
    s≡D_v+e mod q_e
for the edge e from that source. The two outgoing pins are different primes; they are compatible by CRT. At each leaf with offset D_i impose six local form exclusions for
    v_i=s−D_i,  x_i=v_i−6,  y_i=v_i−12,
with v_i≡−1 mod5,11 (only permitted small divisors at v_i), and require every other prime≤2h not divide any of the six forms.

We first show that the edge-prime assignment can avoid pin conflicts and geometric collisions. Select the labels uniformly without replacement from the pool. For any leaf i and edge e from vertex v, the six forms at that leaf are nonzero mod q_e at the pinned source residue unless
    D_i−D_v ≡ e−a±1 mod q_e, a∈{0,6,12}.
If the symmetric difference of the paths contains an edge f≠e, condition on all labels except q_f (in particular q_e fixed). D_i−D_v is linear in q_f with coefficient ±1, so at most two possible pool primes q_f∈[Q,2Q] meet the congruence; probability O(1/N). If the symmetric difference contains only e, the leaf is that edge's immediate child; D_i−D_v=d(q_e), and the tested residues are 2e−a±1≠0 mod q_e (>20). Empty difference is impossible (v internal, i leaf). There are O(k²) such constraints, so all pin conflicts can be avoided. Likewise any exact collision of distinct tree positions, or tree positions with distinct leaf seed offsets D_i+6,D_i+12, or distinct leaf seeds, imposes a nontrivial linear equation in at least one label; conditional probability O(1/N). For same-leaf fixed offsets the differences are nonzero identically. Include all these O(k²) events and use N≫k². Thus an assignment exists with all desired arithmetic and geometric constraints. This is a finite probabilistic existence argument on the prime pool, not a random model of integer trajectories.

All leaves have depth d, so D_i≡d d(q) mod M0 for every i. At primes r≤6k+17 other than5,11,2,3, their six exclusions reduce to one common six-form list, with ≤6 forbidden residues<r. At5,11 choose common v_i≡−1; the seed phases (3,4),(2,9) are admissible. At2,3 all coordinates are multiples of6. At every other unpinned prime r≤2h, at most6k forbidden residues<r. At the pinned q_e the previous assignment guarantees all leaf six forms nonzero. Thus for each prime≤2h choose an admissible single residue for s, including every edge pin. Mark 2k additional DISTINCT primes between 2h and 4h, one dividing x_i−1 and one dividing y_i+1; they are below w and not previously pinned. There are plenty by PNT. CRT gives one origin residue mod
    M = (product_{p≤2h} p) · (product of 2k marks),
    log M = O(h)+O(k log h).
Choosing c small ensures M≤X^1/4. Hence there are ≫X^3/4 actual origins in a macroscopic interval with every one of these congruences. This is a direct finite-conductor construction; the number of tested forms grows, but there is NO growing-dimensional sieve and no lower bound for simultaneous prime values assumed.

For each such origin s choose J=s−height with height≈3h/4 (lattice multiple); H=h/3, B=h/4. All offsets are ≤2Q d+O(d)≪h/20, so all tree vertices and leaf seeds are above J+H and within J+h. Tree labels≤B. At leaf v_i the ONLY prime divisors≤2h of v_i²−1 are 5 and11; its two internal exits go to x_i,y_i. Both seeds have p>2h but p≤4h≤w by marks, hence are genuine forced crossing sources. They are in A_J. The leaf has k_B=2 and is retained as an actual artificial stop after the second trap. Any internal tree vertex has a marked short exit to its child, and is not forced crossing (height≫q_e). Inducting upward, all children are outside A_J, so each internal vertex has a safe short exit and is not removed by second trap. Therefore all tree paths are legal in the free peeled graph. Every one of the k leaves is an ACTUAL FULL STOP (not a partial endpoint or a low-only pseudo-terminal). Consequently
    |T(s)| ≥ k ≫ log log X,   depth d≈log_2 log log X.  (8)
They are deliberately artificial stops. This is a repeated binary, not merely fixed-k star, construction of complete stop multiplicity on unbounded X, using growing k with no growing-dimensional sieve. It does not imply (7) exceeds capacity: the actual gate inventory already contains all k leaves. h is logarithmic, not the polynomial h of the six-form capacity theorem, and H,B are proportional to h; do not apply previous polynomial capacity bounds to this CRT phase-selected cut. Marks that establish these seeds are composite can be removed only at the cost of losing the guarantee of artificial vs true stopping; no lower bound for prime pairs follows.

In §2 many intermediate endpoints appear for most fixed-phase starts in any macroscopic or polynomial interval, but need continuation. In §5 many COMPLETE endpoints are obtained on explicit phase-selected logarithmic cuts, but artificial by design. The two results address different parts of the previous fixed-k limitation and neither is a twin witness. The ability to specify all small factors by a single conductor does not distinguish rough composite seeds from twins above its cutoff.

## 6. A stage replacement principle that explicitly accounts for full-root overlap

Here is a connection to the independent record-greedy multi-endpoint stage route which can target actual twins without requiring permanent endpoint pairs. Use the full all-prime spatial graph and a fixed positive domain (e.g. positions above J), not a changing trap at every step. For successive prime cutoffs, retain a set E of actual OLD rough endpoints reachable from a common origin using older labels; discard any repair which leaves the domain. For a new prime q, divide E into q-good endpoints E_good and q-bad B_q. From each bad s fire q once if internal, then use ALL possible old-label repairs to old rough endpoints. Let R_{s,σ} be the set of those endpoints which are also q-good, σ=s modq=±1. If a repair exits domain or no q-good endpoint exists, do not count it. In the unrestricted old-period graph, R_{s,σ} is the set of old repair endpoints y with displacement s−y not in {0,2σ} modq, exactly the earlier single-root stage condition. Repeated q firings may supply additional endpoints but are not needed in this subset construction.

The next chosen subset of actual q-rough reachable endpoints can be
    F=E_good ∪ ⋃_{s∈B_q} R_{s,σ}.
Define C_q=Σ_{s∈B_q}|R_{s,σ}|−|(⋃ R_{s,σ})\E_good| ≥0. Then exactly
    |F|=|E|−|B_q|+Σ_{s∈B_q}|R_{s,σ}|−C_q.            (9)
This is an arithmetic rank ledger, not just a repeat probability. It separates losses from newly forbidden old roots, genuine new repairs, and overlap with retained or other repaired endpoints. All counted endpoints are actually q-rough and reachable, no missing-band stop counted. Old paths remain legal at new cutoff. Iterating (9) from the E_z of §2 with all positive internal repairs yields a sufficient certificate: if the sum of positive deficits
    Σ_{z<q≤w} (|B_q|−Σ|R_{s,σ}|+C_q)_+
is strictly below |E_z|, then at least one actual positive w-rough endpoint remains and is a twin. Gains can compensate later losses; the sharper condition is all partial rank balances positive including the final one. No uniform estimate of this accumulated deficit on a physical slab is proved; (9) identifies a specific local set-replacement problem instead of global ancestry/vertex-disjoint rank.

### 6.1 Exact full-period q-lift overlap accounting

For a fixed old starting phase, work in the old period P_<q=6 product_{5≤r<q}r, choose positive translates sufficiently high; old root sets and all old repairs translate by P_<q. Let E base roots and R_s old repair root sets after q firing. In q lifts, each s is q-bad at exactly two lifts, signs σ=±1, and R_{s,σ} is fixed in base displacement coordinates. Thus the exact average of (9) is
    E_lift |F| = |E| − 2|E|/q
                 + (1/q) Σ_{s∈E,σ=±1}|R_{s,σ}|
                 − E_lift C_q.
A pair of different old roots s,t is simultaneously q-bad only when s−t≡0,±2 modq. More explicitly, for each σ,τ with σ−s≡τ−t modq, exactly one lift contributes. Pairwise inclusion-exclusion bounds the overlap loss by
    E_lift C_q ≤ (1/q) Σ_{s,σ}|R_{s,σ}∩E|
       + (1/q) Σ_{s<t} Σ_{σ,τ:σ−s≡τ−t modq}
                         |R_{s,σ}∩R_{t,τ}|.         (10)
First term correct since each retained repair is q-good; overlap with E is necessarily overlap with a good old root. For a fixed pair s,t the number of possible simultaneous signs is 2 for difference0 modq, 1 for ±2, 0 otherwise. In particular such q divide (s−t)((s−t)^2−4) (nonzero for distinct lattice roots). For fixed |s−t|≤D, the sum of 1/q over these q≥Z is O(log(D+2)/(Z log Z)); not transferable to arbitrarily changing root pairs.

If q>diam(E)+2, there is at most one bad root in any lift (or actual phase), since distinct differences multiples6 cannot be ±2 or0 modulo q. Any repair after its q jump lies below min E, since d(q)≥q−1>diam E. Consequently C_q=0 pointwise, and
    |F|=|E| + (|R_{s,σ}|−1) if one bad root s,
           |E| otherwise.                           (11)
This is an exact new local replacement growth rule: if a bad root has two safe q-good repair endpoints, the set grows by one without preserving any old pair; if one, its size is preserved. No requirement that the first repair be short, except staying in the positive domain. Narrowness can be lost after repairs, so (11) is not a global induction. The advantage of (10) is that it also handles non-narrow endpoint sets through actual overlaps, not all ancestral distributions. Full-period lift averages remain distinct from physical critical-slab distributions (P_<q enormous); do not apply as independent later-stage probabilities.

## 7. Actual finite audits and limits

Four source files and their JSON outputs stored in this directory; run node overlap-audit.mjs, node crt-tree-audit.mjs, node stage-set-audit.mjs, node materialize-tree.mjs. All four executed. No numerical demonstration of the asymptotic bands in §2; practical w is far too small. A first combined attempt to materialize 2/4/8 leaves timed out; full exact congruence and geometry verification succeeded for all three, and a separate bounded materialization succeeded for 2 and 4 leaves (see §7.2). No claim that the depth-3 giant origin was materialized or fully factored. No failed scratch outputs used.

### 7.1 Real full stop overlap after actual local macros

80 cuts per scale, H24,B17, z11, free peeled graph, support J+[0,4w]. Generate all labels by SPF, exact union recursion for each actual stop set. Macro phase C and q≡5 mod6, both rough children, all edges outside traps. Counts are cut incidences (same actual macro may appear in multiple cut windows), not independent samples.
|w|macro pairs|both nonterminal|disjoint immediate sets (both nonterminal)|equal full stop sets despite disjoint immediate|sum intersection sizes|sum union sizes|
|---:|---:|---:|---:|---:|---:|---:|
|1009|0|0|0|0|0|0|
|2003|40|40|40|14|1308|1390|
|4001|51|33|33|6|1909|3095|
|8009|53|46|42|17|4145|4836|
Largest sum-overlap fraction 4145/4836≈85.7%; 45/53 macro pairs have nonempty stop overlap, 41/53 one stop set contained in other, 21/53 identical stop sets (17 with both nonterminal and disjoint immediate sets). 51/53 have a true stop on both branches, none both only artificial; finite data not proof about absence of true stops. The w8009 example in §4.2 has full 172-element sets recorded in JSON. Also actual immediate merge w8009 J2402016, s2429172 q317, endpoints2428848 and2428842, least primes109 and17, both have edge to2428740 (labels109,103 respectively; 109−1=108,103−1=102); union/intersection both165. Confirms (6) is asymptotic, not pointwise. Practical two-stage ascending bands [13,97] and [101,w] produced ZERO complete two-stage macros at these scales, so no numerical evidence for the growing-depth density theorem. 7 cut incidences at w4001 had multiple marked q at one origin (same-source distinct children exact check). No claim that stage collision estimate is validated asymptotically.

### 7.2 Exact full-conductor construction checks

Finite search enforces common leaf displacement modulo small M0 (a relaxed smaller search, not the proof's common residue for every edge), all edge pins, all six-form exclusions for each prime≤2h, distinct marks and geometry. Actual CRT existence verified by explicit residue choice for every prime, not merely testing primes≤6k. Results:
|k leaves|depth|h|primes checked|leaf/prime checks|log CRT modulus approx|
|---:|---:|---:|---:|---:|---:|
|2|1|2952|777|1554|5875.90|
|4|2|35616|7050|28200|70918.74|
|8|3|247368|41130|329040|494176.14|
For depth3, exact edge labels [21991,157,22447,17383,9901,15331,12757,5827,22441,6271,10177,7867,127,23227] in heap order, leaf displacements [57192,50262,61812,45642,20232,17922,15612,38712]; all small-factor exclusions and forced-seed marks verified. Given these residues, choose X arbitrarily large relative to the finite CRT modulus and w≥largest mark. These are exact arithmetic existence certificates for actual full artificial sinks. A separate executed BigInt materialization (materialize-tree.mjs) constructs actual CRT integers for k=2 and k=4, with modulus lengths 8,478 and 102,315 bits and actual macroscopic source lengths 16,952 and 204,626 bits, respectively. Rechecked all 1,554 / 28,200 small-prime leaf exclusions directly on those integers, every edge and marked seed factor, and macroscopic cut geometry. Complete hexadecimal CRT residue and modulus are saved in materialized-tree-results.json; the deterministic lift recipe is in the script. The k=8 certificate remains exact congruence-only, not giant integer materialization. No full factorization or true prime-pair test on these giant numbers was needed: seed factors are explicitly known. No claim that the finite h's are already c log X for the proof's chosen small c at a specified critical numerical scale; the separate asymptotic proof establishes that relation.

### 7.3 Set-valued stage audit

Complete old periods q=13,17,19; select up to 240 evenly spaced old phases with multiple roots and 40 control phases, all q lifts. Compute old reachable-root sets and all one-fire repairs; independently compute actual full q root sets by recursive factor gate enumeration, verify F subset, (9), narrow criterion (11) and exact lift totals. Results:
|q|lifts|grew via F|shrunk via F|unchanged|sum overlap losses|actual full set larger than F|actual full set shrank|
|---:|---:|---:|---:|---:|---:|---:|---:|
|13|1066|16|62|988|58|124|56|
|17|4760|140|312|4308|312|803|269|
|19|5320|226|429|4665|558|815|385|
Narrow lifts (span<q−2): 689,2805,2280; zero overlap losses in all. Actual q19 origin11265366 with E={11265348,11265342}, span6; only first root bad, safe replacements {11265312,11265300,11265282,11265252} all below old E; resulting actual full root set has FIVE distinct elements (old second survives). Demonstrates (11) actual increase while discarding old endpoint pair. Conversely q19 origin10720776, E={10720770,10720752}, bad10720770 repairs to retained10720752, actual full set size1 (overlap loss1). So rank monotonicity false, even though old q-period mechanics exact. First-repair sets empty in 2,2,1 lifts, while full q continuation may have endpoints; (9) only a lower-set policy.

## 8. Research comparison and next target

- Repeated local branching with one small-prime conductor does produce real unbounded intermediate rank, with negligible equal-stage merge, without increasing sieve dimension. §3 proves that this entire cohort almost always fails to reach polynomial roughness; just increasing this restricted depth at the same harmonic resource cannot be presented as a twin proof.
- Exact CRT tree gives genuine complete artificial stop multiplicity with growing depth and k≈log log X; no sieve parity hurdle overcome. It improves fixed-k constructions but cannot exceed a gate inventory that contains its own leaves. No need to improve capacity exponent further merely to accommodate it.
- The actual stop-set overlap examples invalidate any claim that controlling immediate or equal-stage collisions suffices to control (7). A lower bound on final stop-set union needs genuine continuation, not more of the same prefix witnesses. A first-moment estimate of total partial paths is insufficient for the full gate comparison.
- Prefer next target (9)-(10) on real physical-slab endpoints: account for actual new q-good repair roots and their overlaps with retained roots, with (11) as an exact favorable local case. One trajectory of nonempty rank to w suffices, independent of cut-capacity rank. Alternatively use (7) with actual complete continuation sets and bound their overlap sum on a preselected cohort, rather than require disjoint paths or all ancestors. Both are new sufficient targets, neither has the necessary physical-slab bound. Do not treat full-period lift averages as physical-stage distributions. If using §2 endpoints as seed population, any bound must pay their subsequent polynomial roughness barrier established by (5). The older direct-zero and record-minima routes remain independent and are not logically dominated.

Sources: prior six-form note ce8dc5c51d8c539afa80da27bdb15be89bb4ed83 §§6–7, prior cut-adaptive note b3a10d39512bf845158a4a998252559b226d9ac5 §6, fixed-alpha 7a0d97ef0ab5b2be8cb6c135856fe16bc93579a5. Standard sieve and prime-distribution inputs specified above; no external literature priority search. No proof of infinitely many twins or unbounded full stop union exceeding actual artificial capacity.
