# ETRIeL crossover: matroid repair, growing relay windows and CRT survival

2026-12-08. Independent research branch. Base: reusable-branching-endpoint-overlap, commit 863a8cf4dc3103f47ea0a8003d040317875272bf. The results below are paper proofs and exact finite diagnostics, not a Lean formalization or a proof of twin-prime infinitude. No conjectural prime-distribution input is used. Priority against the entire mathematical literature is not established.

## 1. Source map and scope

Obuchi's Tseitin PCR proof (https://github.com/ObuchiYuki/tseitin-pcr-linear-space, PROOF.md §§3–5, blob 47114628d2aaaa0f153c7c20bc238430817abc5c) and ordering principle proof (https://github.com/ObuchiYuki/ordering-principle-pcr-space, PROOF.md §§4.3–4.8, blob 7e0c4829982f84dc8c0b47a0cb73a9784e08952e) share a maximum-deficiency repair mechanism: two copies per new monomial, one per old clause, contracted matroid and Rado. Their house nonemptiness uses, respectively, parity/cycle-space and ordering-forest structure. We abstract the rank mechanism but do not import that nonemptiness assertion into arithmetic.

The permutation pebbling proof (https://github.com/ObuchiYuki/permutation-graph-pebbling, PROOF.md §§2,4.3, blob 62b77e5359fda85de21201f4840aa39f2376fdd2) motivates counting indispensable local work rather than only final endpoints. Its random-permutation bound does not apply automatically to sieve graphs. The restricted XOR lemmas (https://github.com/ObuchiYuki/deterministic-xor-lemmas, PROOF.md §§4–5, blob 0fa1acbbda7e68693f2e6510ebd6051e0f29154f), hazard-free composition (https://github.com/ObuchiYuki/hazard-free-xor-composition, PROOF.md §3, blob da3686b299813be8c16ff6062b6b35fbd594c8d5), and adversary composition (https://github.com/ObuchiYuki/formula-composition-adversary, PROOF.md §4, blob 54492b1b8edec39289f33779a8594f014e6df1d2) motivate exact partial-information preservation and product laws only where independence is justified. The directed descending graph has nilpotent adjacency and is not the reversible Perron chain in the latter proof. Fourier spectral price (https://github.com/ObuchiYuki/fourier-bounded-depth, PROOF.md, blob 98c86c0c000209e665ffdc9de33fed811391b3a3) is for specified Fourier transforms, not arbitrary sieve adjacency. For integer multiplication, https://github.com/ObuchiYuki/math (README.md blob 6ca8888f12753aa152a64cd90bca134f1cd8165a) and https://github.com/ObuchiYuki/small-open-problems (README.md blob 594327c5328a8ecaccda57f7bee7177930881ebf) document examples of gaps between unrestricted nonlinear computation and restricted degree/bilinear computation. These motivate allowing nonlinear intermediates in kappa, but do not prove a new integer multiplication bound. The circuit-dynamics umbrella itself is not assumed to have a fully published axiomatization.

Arithmetic predecessors, all in tara-sooo/A166944-Lean:
- research/policy-freedom-and-closure-alpha-half/README.md, 7a0d97ef0ab5b2be8cb6c135856fe16bc93579a5: alpha=1/2 graph, two-mark supply, fixed low primorial block, private forks, crossing sources, AND closure.
- research/cut-adaptive-prime-bypass-audit/README.md, b3a10d39512bf845158a4a998252559b226d9ac5: fixed-width all-first-choice forward obstruction and later cut-adapted gates.
- research/cut-six-form-gate-peeling/README.md, ce8dc5c51d8c539afa80da27bdb15be89bb4ed83: six-form gate estimates, different free-label graph.
- research/reusable-branching-endpoint-overlap/README.md, base commit above: reusable branching, intermediate versus terminal rank, overlap.
- research/g-cofactor-hall/round-five.md, ca29377c84ad301dab1802fdc0ca2216f03ba9f6: cofactor supply and crossing ledger for the original record problem.

The new arithmetic theorem below concerns precisely the alpha=1/2 graph, not the later free-label graph or the original time-dependent MIN recurrence.

## 2. Maximum-deficiency repair with arbitrary bundle sizes

Let M be a finite matroid, with rank r. Old bundles B_j are pairwise disjoint, their union is independent, and each has size >=2. New demands consist of supports A_i and positive integer multiplicities k_i. Put D=sum k_i. Form indexed items: k_i copies of A_i, one item for each B_j. For an item set J write U(J) for the union of supports, d(J)=|J|-r(U(J)). Let J maximize d and Y=U(J).

Each group of new copies lies entirely in or entirely outside J (adding a missing duplicate to a partially included group increases d by one). Let K be the total number of included new copies and O the included old indices. Since d(J)>=d(empty)=0 and the old union is independent,
    sum_{j in O}|B_j| <= r(Y) <= K+|O|,
    sum_{j in O}(|B_j|-1) <= K, |O| <= K.
For any set H of remaining items, maximality gives
    r(Y union U(H))-r(Y) >= |H|.
Rado in the contraction M/Y therefore selects distinct independent representatives for all remaining items. The selected set is independent over Y, and in particular jointly independent with all retained old bundles. Keep only the retained bundles and the representatives of remaining new items as the compressed independent record; the representatives of discarded old items are available for the repair argument. The size of this record is at most 2K+(D-K)<=2D. Likewise r(Y union wide-new representatives)<=2D. We do not bound the rank of Y together with every discarded-old representative by 2D.

Rank submodularity and U(J intersect J') subset U(J) intersect U(J') imply that d is supermodular. The union of two maximizers is again a maximizer, so there is a unique greatest maximizer.

For a gammoid of linkages from vertices to a fixed absorbing stop set, split each graph vertex with unit capacity, connect each item from a super-source with capacity one, connect items to supports and stop vertices to sink with sufficiently large capacity. For a fixed set J of source-side items the minimum cut capacity is |I\J|+r(U(J)); hence deficiency maximization is a minimum-cut computation. After maximum flow the complement of vertices reaching the sink in the residual network is the largest source side of any minimum cut. It yields the greatest maximum-deficiency item set. This is an exact compression/diagnostic, not a bound on rank to true twin terminals.

For a family of origins with two new demands each and child sets A_x, maximal independent partial service equals 2|S| minus max_{J subset S}(2|J|-r(union_{x in J}A_x)). Indeed max-flow/min-cut or Rado with dummy private representatives gives the deficiency formula, and duplicate symmetry reduces it to origin subsets. At least |S|-deficiency origins can be fully served in a partial service of maximum size. This lower bound can be negative and is then vacuous. Full-service bundles themselves need not constitute a matroid (next section).

## 3. An arithmetic counterexample to the fork-bundle exchange axiom

Use X=6 floor(w^2/48), w=1009, X=127260, cut J=31812, and the alpha=1/2 graph defined in §4. Stops are crossing sources and true terminals, with no outgoing edges at stops. Three origins have distinct children:
    A=31914 -> {31902,31908}
    B=31854 -> {31830,31848}
    C=31932 -> {31896,31920}.
Each child pair has gammoid rank 2. A+B has rank 3, A+C rank 3, B+C rank 4. To see upper bounds, reachable stops from the six children respectively are
    31902:{31824,31878}; 31908:{31878};
    31830:{31824}; 31848:{31848};
    31896:{31878}; 31920:{31920}.
Linkages witnessing lower bounds include
    31902 -> 31830 -> 31824; 31908 -> 31890 -> 31878;
    31830 -> 31824; 31848 (stop);
    31896 -> 31890 -> 31878; 31920 (stop).
The latter four paths (B,C) are vertex-disjoint. For A+B use paths from 31908,31830,31848; for A+C use paths from 31902,31896,31920. Thus the feasible bundle collection contains {A} and {B,C}, but neither {A,B} nor {A,C}. Exchange fails. It is the problem of packing prescribed pairs in a matroid (matroid parity), not the independent-transversal problem on individual children. This is an actual prime-factor graph counterexample, not an arbitrary DAG. The stop 31848 is a true terminal; this example is not evidence against twin primes.

## 4. A uniform mean singular-factor lemma

Write L=log X. Fix gamma,C,C1>0. Let R>=L^gamma, R<=X, and consider a window of O(R) integer multiples of 6 in |A|<=X^C1 (nonzero). Then uniformly in its location,
    sum F(A) << R,
    F(A)=product_{p>=5, p|A(A-2)(A+2)} (1+C/p).
The same conclusion holds on shorter subsets of the window. Constants can depend on gamma,C,C1 and its fixed length multiplier.

Proof. Put f(n)=product_{p>=5,p|n}(1+C/p). By Hölder it suffices to bound the sums of f(|A+i|)^3, i=0,+2,-2. No zero occurs, because A is a nonzero multiple of 6. For n<=2X^C1, the contribution of p>L^a is uniformly bounded for any fixed a>0: for L^a<p<=L^2 use Mertens for reciprocal primes, and above L^2 use at most O(L/log L) prime divisors. For p<=L^a put h(p)=(1+C/p)^3-1, extend squarefree multiplicatively. The weighted divisor sum is product(1+h(p)). Under its normalized weights the expectation of log d is
    sum_{p|n,p<=L^a} h(p)/(1+h(p)) log p << a log L.
Choose fixed a sufficiently small in terms of gamma,C, so the expectation is at most (log R)/2 for large X. By Markov at least half the weight has d<=R. Consequently
    f(n)^3 << sum_{d|n, d<=R, (d,6)=1} h(d)
with nonnegative squarefree h supported on primes >=5. In the progression, each d divides n at most O(R/d+1)=O(R/d) times. Finally sum_d h(d)/d converges by the Euler product since h(p)=O(1/p). Hölder proves the assertion. This avoids the worst-case polyloglog factor when summing over the growing offsets.

## 5. Growing private relay windows (unconditional)

Let w tend to infinity, X=6 floor(w^2/48), L=log X, and write p(x)=min(lpf(x-1),lpf(x+1)) on positive multiples of 6. Prime q is allowed if 5<=q<=w, q|x^2-1 and q<=p(x)^2; its edge ends at x-d(q), d(q)=q-e(q), e(q) in {+1,-1} equal to q mod 6. Take cuts J in [X/4,X/3] on the lattice; B0 consists of sources with some edge crossing J, stopped at B0 or true terminals. True terminal means p(x)>w in the macroscopic slab, hence both neighbors prime since x+1<w^2. Let B be the least AND closure of B0: a nonterminal outside B0 is in B iff all its successors are in B, stopping at true terminals. The graph strictly descends.

Fix sufficiently small delta>0. The two-mark supply lemma in the policy-freedom predecessor gives, uniformly for S(J)=J+[2w,3w] in a fixed admissible phase modulo a fixed small primorial, at least c_delta w/L^2 candidates x with p(x)>=X^(3delta), marked q dividing x-1 in [X^(3delta),X^(4delta)] and marked r dividing x+1 in [X^(5delta),X^(6delta)]. Each mark is allowed. Use a deterministic choice if several marks exist. The old crossing-source average is O(w/L^3). Both input estimates use ordinary fixed-dimensional sieve and the stated graph; neither asserts the twin prime conjecture.

Choose Q=X^delta or Q=exp(L/log L), s=log Q, H=1+log(L/s). Set R=6 floor(c s^2/(6H)) for a sufficiently small positive constant c. There is a positive proportion of cuts with |B0|=O(w/L^3) and |S_good| >> w/L^2 such that:
(i) for every allowed first edge of every x in S_good, its landing y has a window W(y)=[y-R,y] on the 6-lattice, every vertex v of which has p(v)<sqrt(Q). Thus no true terminal, no crossing source, and no allowed label >=Q is in W(y);
(ii) the two marked windows of each good x, over all good x, are pairwise disjoint; no high edge (label >=Q) from a different origin lands within 2R of a marked landing;
(iii) after any first edge, every maximal continuation must travel distance >R before its next high edge or stop. Moreover there is an edge with source in W(y) and U_R<q<Q, with U_R of order log R, tending to infinity.

Proof of the mixed estimate used here. For nonzero shift A in 6Z, |A|=O(w+R), count x satisfying p(x)>=X^(3delta), p(x+A)>=sqrt(Q) in a progression modulo 6q or 6qr, where q is a mark (or an allowed first label of x) and r>=Q is a competing label, distinct from q. The relevant double-pin case has q<=X^(6delta), r<=w. The single-pin case has q<=w. For fixed signs the progressions arise by CRT. Sieve x+-1 up to z1=X^eta and all four forms x+-1, x+A+-1 up to z2=Q^eta, with eta>0 a sufficiently small fixed number (<delta/2 and <1/2). At primes >=5 below z2 there are four distinct excluded residues unless the prime divides A(A-2)(A+2); between z2 and z1 there are two. Omit the modulus primes; the loss in the Euler product is bounded. Thus the product of surviving proportions is
    << F(A)/(L^2 s^2)
with F from §4, taking a fixed sufficiently large C. The fixed-dimensional upper-bound fundamental lemma at level D=X^(1/10) gives this upper bound times the progression length plus O(D log^3 X), since residue counts per squarefree d are at most 4^omega(d). Choose eta small enough that log D/log z1 is a sufficiently large fixed constant. The progression lengths are at least a constant times X^(1/2-6delta); for sufficiently small delta the error is absorbed, uniformly in A, q, r. The resulting bound is O(X F(A)/(q L^2 s^2)) or O(X F(A)/(qr L^2 s^2)), respectively. This uses the usual upper sieve for variable local excluded-residue sets; the sieve dimension is bounded by 4, and the finitely omitted modulus primes cause only a bounded constant. The standard Mertens/Chebyshev estimates used here are unconditional.

Forward bad events: if some allowed first label q leads to y=x-d(q) and p(y-t)>=sqrt(Q) for a lattice offset 0<=t<=R, set A=-d(q)-t. Here q>=X^(3delta) and the shift is nonzero. The single-pin mixed estimate summed over t by §4 and over q by the bounded harmonic prime sum on [X^(3delta),w] gives at most
    E_fwd << X R/(L^2 s^2)
bad origins in the macroscopic slab (multiplicity allowed for an upper bound).

Ingress bad events: for a marked q, an allowed edge of label r>=Q from v!=x lands at y+t, |t|<=2R; then v=x-d(q)+d(r)+t. If q=r, v=x+t, and divisibility of x^2-1 and v^2-1 by q forces t=0 or +-2 mod q. Since t is a multiple of 6 and |t|<q-2, only t=0 is possible, contrary to v!=x. If q!=r the two pins are independent modulo 6qr, and v roughness follows from r<=p(v)^2. Apply the mixed estimate with nonzero A=-d(q)+d(r)+t and sum using §4. The mark harmonic sums are bounded and sum_{Q<=r<=w}1/r << H. Hence
    E_ing << X R H/(L^2 s^2).

For cuts in [X/4,X/3], each bad x occurs in O(w) of the S(J). Averaging shows mean bad count O(w R H/(L^2 s^2)) <= C c w/L^2. Take c small relative to the uniform supply lower bound. Markov simultaneously controls the bad count and |B0| by suitable constants on a positive proportion of cuts. Remove bad origins there, giving |S_good|>>w/L^2. Marks in disjoint bands have displacements separated by >>R. Windows from different origins cannot meet since the mark of the second origin would be a high ingress within 2R of the first. The source of any good origin is too rough to lie inside such a window.

For every first allowed q, y-R-J>=w-1-R; this is >>Q for both choices of Q. Every vertex in W(y) has p(v)<sqrt(Q), so every allowed label is <Q and its edge cannot cross J. Such a vertex is not terminal because p(v)<sqrt(Q)<w, and the least factor is allowed. Strict descent forces exit below y-R along labels <Q before the next high edge or stop, with accumulated displacement >R, including the last edge (whose destination can be outside). To prove the growing lower cutoff on an indispensable label, choose U_R proportional to log R with sufficiently small constant so that P(U_R)=6 product_{5<=p<=U_R}p <=R by Chebyshev. All edges with q<=U_R stay in the same primorial block [bP,(b+1)P). Indeed if x=bP+a, a in 6Z, a<d(q), q|a+-1 is impossible in that range: the only possible nonzero residue representatives are 1 and q-1, and q-1 can be a multiple of 6 only when d(q)=q-1, in which case it is outside the range. Thus such a path cannot travel >R. At least one edge with source in the window has U_R<q<Q, as asserted. If all edges on the window exit path are <=M, at least R/(M+1) moves are needed. Otherwise a label >M has occurred. This is a local work bound, not a global time-space theorem.

Corollary (cost of swallowing forks). For each x in S_good intersect B, both marked landings and every subsequent vertex up to the exit remain in B; choose a continuation until each window is left. The windows are disjoint, so the edge sources are distinct between them. In the subgraph of B the sum of lengths of <Q edges is at least
    2R |S_good intersect B|,
and there are at least 2|S_good intersect B| distinct sources of edges with U_R<q<Q. The destinations of the final exit edges need not be distinct. Under finite twin primes all good x lie in B for sufficiently large cuts, giving >>w/L^2 gateway sources and total relay displacement >>wR/L^2. For polynomial Q, R is of order L^2, so the latter is >>w. For subpolynomial Q, R is of order L^2/((log L)^2(1+log log L)). In both cases U_R is of order log log X. These are constraints on any hypothetical complete absorption; no conflicting upper bound for this medium-label work is proved here.

Comparison to prior work: the fixed-width forward obstruction in cut-adaptive-prime-bypass-audit §1 is not new. The new features are uniform singular-factor averaging, windows growing at the indicated scales, a growing lower cutoff for compulsory intermediate work, and private disjoint charging of that work. This does not prove a bound on the full terminal overlap of the later hybrid/free-label graphs. No independence between separate arithmetic descendants is assumed.

## 6. Exact CRT batch survival for compact old-root sets

Use an old small-label graph whose rules are fixed modulo P (e.g. the primorial of its prime cutoff). Fix an old phase a and a finite set D of n distinct old-root displacements in 6Z, of diameter H0. Thus roots for translate x=a+kP are x-d, d in D. Consider m distinct new primes q_i>H0+2, coprime to P and above the old cutoff. An old root survives the batch if no q_i divides (x-d)^2-1.

For a given i and k, at most one root is killed: a collision would give d-d'=0 or +-2 mod q_i, impossible for distinct multiples of 6 within diameter H0. Therefore deterministically at least max(0,n-m) roots survive. If costs are ordered (e.g. displacement or fixed old path cost), the (m+1)-st cheapest cost bounds the cheapest surviving cost when n>m. The count bound is sharp over CRT lifts: prescribe distinct killing primes for min(n,m) roots; other primes can avoid the 2n forbidden residues, since q_i>H0+2>=6(n-1)+2, q_i>=5.

Uniform k modulo product q_i: each prime kills a prescribed root with probability 2/q_i, and the 2n residues are disjoint; distinct prime coordinates are independent by CRT. If Z is the number surviving, for 0<=j<=n,
    E binom(Z,j)=binom(n,j) product_i(1-2j/q_i).
Inclusion-exclusion gives P(Z=0)=sum_j (-1)^j E binom(Z,j). Pairwise covariances of survival indicators are nonpositive because 1-4/q<=(1-2/q)^2, so Var Z<=E Z. A separate extinction bound by injecting n killed roots into distinct primes is
    P(Z=0) <= n! e_n(2/q_1,...,2/q_m) <= (sum_i 2/q_i)^n,
with zero if m<n. If n=m the first inequality is equality.

For an arbitrary interval of T consecutive integer lifts k, for a prescribed j-subset of roots expand the product over primes of (1 - sum of its 2j residue indicators). Each CRT congruence count differs from T/modulus by <=1. Thus the difference between the actual sum of binom(Z,j) and T times its full-period mean is at most binom(n,j)(1+2j)^m. An alternative extinction count bound is T n! e_n(2/q_i)+2^n (m)_n, obtained from the injection union bound with CRT residue counts (zero if m<n). These error terms matter: uniform full-period survival cannot silently be used on a short interval. Old paths remain allowed in the alpha graph since legality of labels <=U depends only on primes <=U. These statements concern survival under a specified batch, not survival of all future primes, independence of paths, or the real clock of MIN.

Potential application: a reusable branching macro with many distinct endpoints of small diameter yields deterministic tolerance against fewer new primes and explicit moments for larger batches. Applying this at polynomially growing cutoffs requires control of the displacement diameter and conductor/short-interval errors. That is the remaining arithmetic condition, not an assumed product law.

## 7. Diagnostics and limitations

Run node audit.mjs in this directory; the exact code was executed in a V8 JS runtime in the research session. audit-results.json is the captured output. The Node CLI itself and Lean kernel were not run.

- 300 deterministic-seed finite F2 vector matroid trials; 47,748 subset checks; 300 independent-transversal checks; 378 retained old bundles in aggregate, 155 trials with positive deficiency.
- Actual arithmetic exchange counterexample §3; individual ranks [2,2,2], combined [3,3,4].
- Actual alpha graph finite windows for w=2003 and 4001, Q=121 and Q=401 with practical marked bands (not asymptotic exponents). For w=4001,Q=401, 148 candidate origins: R=6 gives 13 forward-good, 2 private; R=12 gives 4 forward-good, 1 private; R=30 gives 1 forward-good, 0 private. The R=12 example x=1484940 has marked landings 1484172 and 1484130. The smaller Q controls had no private examples. The experiment uses a macroscopic slab, not asymptotic near-cut supply, and does not test the asymptotic growth theorem numerically.
- Old phase a=66,P=30030 (labels <=13) has root displacements {6,24}. Five translations checked. Batch q=23 gives counts (0,4,19) of 0,1,2 survivors over 23 lifts. q=23,29 gives (8,184,475) over 667. q=23,29,31 gives (616,7236,12825) over 20677. Four distinct test offsets {0,6,12,18} and three primes give (0,192,3120,10120,7245). All moments and tested short-interval discrepancies verified.

## 8. Next mathematical targets

1. In the real alpha graph, or after a separately justified transfer to the later cut-adapted graph, estimate the medium-label exit frontier with its actual rank/overlap, not merely its size. The new lower bound on internal work must be compared with an independently obtained upper bound conditional on B0 absorption. A max-deficiency computation can identify the exact failing subset and distinguish pair exchange from individual linkage.
2. Couple the old reusable branching macro to §6 with quantitative diameter and conductor estimates. To obtain actual terminal survival, control short intervals and iteration/adaptive conditioning; do not identify an old-root survivor with a twin terminal.
3. For MIN, work with exact clock-labelled transitions, not an assumed equivalence with the spatial graph. A CRT cylinder for a finite fixed transcript is valid; independence across adaptive transcript branches is not automatic.
4. For the analytic routes, actual-prime-conditioned sign correlation/Type II and parity remain open; the restricted XOR tensor laws do not supply these estimates.
5. For integer multiplication kappa, unrestricted nonlinear intermediates deserve exact output-relative gate-cost analysis. A finite-field bilinear/AND-count improvement does not by itself yield an integer multiplication exponent improvement.

The strongest new analytic conclusion here is a lower bound on the mandatory intermediate-label displacement in disjoint windows, not a terminal separation lower bound or an unconditional twin prime proof.
