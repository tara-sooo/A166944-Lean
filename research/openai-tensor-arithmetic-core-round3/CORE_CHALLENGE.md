# CORE CHALLENGE — complete absorption and local medium-ingress collisions

Round 3, 2026-12-13 JST. **The twin-prime conjecture is not proved.** The estimates labelled proved below are paper proofs using classical sieve theory and elementary graph arguments. The final medium-ingress inequality is open. Lean kernel verification has not been performed. This document is a self-contained problem statement and handoff; the adjacent README gives the expanded derivations and primary-source audit.

## 1. Exact problem and graph

Let integer w tend to infinity, X=6 floor(w^2/48), L=log X, H=log L. Vertices are positive multiples of 6 up to X. For x near X/4..X/3+3w, define p(x)=min(lpf(x-1),lpf(x+1)). For a prime q>=5 write e(q)=1 if q=1 mod 6 and -1 otherwise, d(q)=q-e(q). A legal physical edge (x,q) goes from x to x-d(q) if
  q<=w, q divides (x^2-1), q<=p(x)^2.
Parallel labels are distinct edges; vertices are not duplicated. All edges descend strictly.

For J in 6Z intersect [X/4,X/3], let I=(J,J+3w] intersect 6Z. Stop at the first crossing source B0 (any legal edge from x goes to <=J), or at a true terminal p(x)>w. Original stops remain fixed after any edge deletion. K=|B0 intersect I|. Each true terminal in I has x-1,x+1 prime because they exceed 1 and are less than w^2. Every non-stop has a legal least-factor edge. If only finitely many twin primes exist, for all sufficiently large w every actual stopped path in I reaches B0. The sufficient objective is to produce at least one actual path to a true terminal on unbounded scales; r_T(S)>K also suffices, but is not necessary.

Use the following scales:
  s=sqrt(L) H; Q=exp(s);
  H_Q=1+log(L/s); R=6 floor(c s^2/(6 H_Q)) asymp L H,
where c is sufficiently small fixed positive. Let U tend to infinity very slowly (e.g. floor(sqrt(log H))), P=6 product_{5<=p<=U prime} p=H^{o(1)}.
A P-block is [bP,(b+1)P). Every q<=U edge stays in its P-block: a multiple-of-6 residue a in [0,d(q)) cannot be ±1 mod q. A high edge has q>=Q (necessarily cross-block); a medium edge means a CROSS-BLOCK edge with q<Q, hence U<q<Q. Other edges are internal. Do not count all q<Q edges as medium.

## 2. Proven supply and uniform exit separation

There is a positive proportion of cuts with K<<w/L^3 and N asymp w/L^2 marked nonterminal origins x in [J+2w,J+3w]. For fixed sufficiently small delta>0, each has p(x)>=X^{3delta} and two labels q|x-1, r|x+1 with q in [X^{3delta},X^{4delta}], r in [X^{5delta},X^{6delta}]. Both labels are legal. Select one lower mark per origin and a=x-d(q). The windows W=[a-R,a] intersect 6Z are disjoint, with landing separation >2R. No vertex of W is a true terminal or crossing stop, and all its legal labels are <Q. There is no competing high ingress within distance 2R of a from another origin. Any legal path from a exits W. Possible last exit edges are (v,ell) with v=a-t, 0<=t<=R, ell<Q and t+d(ell)>R; their exits are y=v-d(ell). It suffices to screen all such edges, even unreachable ones.

Proof ingredients: classical fixed-dimensional lower sieve in the two marked residue classes, CRT modulus 6qr<=6X^{10delta}, bounded multiplicity, and upper sieve per legal label O(X/(q log^2 q)); average over cuts for K. Forward bad and competing-high-ingress origins in a macroscopic slab are O(XR/(L^2 s^2))=o(X/L^2), since the incoming label r is weighted by 1/(r log^2 r), summable from Q at cost O(1/s^2). Equal-label competing sources are impossible by the mod-6 lattice and R<<Q. These estimates give the positive-proportion good cuts by Markov, with no assumption of prime pairs.

Round 3 proves two stronger uniform screens. Remove o(N) windows so that:
* Every possible exit of one remaining window is in a DIFFERENT P-block from every possible exit of any other remaining window.
* Every possible exit block has NO incoming high edge from any physical source.

Proof detail for first screen: if exits y,y' in same P-block, let u=y'-y, |u|<P, v'=v+C where C=d(ell')-d(ell)+u. Landing separation gives |C|>R, so ell!=ell', at least one exceeds R/3. q=q' is impossible since two distinct marked lattice sources would be within q-2 and satisfy ±1 mod q. Four distinct centers x,x',v,v', four distinct pinned primes q,q',ell,ell'. Eight-form upper sieve yields
  O(X/(q q' ell ell' L^4 log^2 ell log^2 ell') * product of singular factors).
Average first over q,q' in fixed polynomial bands and then the larger ell or ell' using the prime mean lemma below. Number of t choices O(min(R,ell)), and
  sum_{ell prime<Q} min(R,ell)/(ell log^2 ell) << R/log^2 R.
Sum u at cost O(P). The global count is O(XP/L^4 * (R/log^2 R)^2)=O(XP/(L^2 H^2))=o(X/L^2). Each configuration appears in O(w) cuts out of order X, proving uniform deletion before the exit selection. Prefixes can be packed at constant fraction by the downward window-conflict forest (endpoint in another window), hence r_exit >> w/L^2, improving the old w/(L^2 H).

Second screen: high edge label r landing at y+u, source v'=y+u+d(r). The case r=q contradicts simultaneous mod-q restrictions since v'-x=-t-d(ell)+u is nonzero and much smaller than q. v'=v is excluded by p(v)<sqrt(Q). If v'=x and r!=q, |r-q|=O(Q+R+P) with double-pin count O(X/(qr L^2)), contributing o(X/L^2). Otherwise three distinct centers, distinct q,ell,r. Six-form upper sieve, mean over q then r, gives global bound
  O(X P R/(L^2 s^2 log^2 R))+o(X/L^2)
  =O(XP/(L^2 H^3))+o(X/L^2).
Average over cuts and remove all offending windows.

Prime mean lemma used here: for F(A)=product_{p>=5, p|A(A-2)(A+2)}(1+C/p), any fixed power and bounded product of shifted factors, prime mean on [M,2M] is O(M/log M), uniformly for M>=L^a (fixed a>0) and shifts of polynomial size, excluding zero factors. Proof: primes>L^h contribute bounded factor by Mertens and divisor count; expand small-prime product as squarefree weights g(d) with g(p)=O(1/p). Weighted mean log d=O(h log L); choose h small so at least half weight is on d<=sqrt(M). Apply uniform Brun–Titchmarsh to nonzero primitive residue classes mod d (nonprimitive cannot hit prime r>=M>d). Sum g(d)/phi(d) converges; Holder handles finitely many factors. Upper sieve for distinct centers x+A_i (A_i multiples of 6) and pins has usual singular product over center differences, error O(D(log D)^7) at level D for <=8 forms. Use D=X^{1/10} with delta small and rough cutoffs small fixed powers of the applicable labels. For critical high-high products below, use D=exp(s) and cutoff exp(c1 s). All of this is classical, not a new prime-correlation conjecture.

Choose ANY one actual exit from each retained window by a legal prefix. Let E be these n=N-o(N) asymp w/L^2 distinct exits. Each exit is above J+(2-o(1))w and individually reachable from a marked nonterminal origin. This does not assert that all complete paths from the original origins will be mutually vertex-disjoint. A true exit reached by its prefix is already a nontrivial witness.

## 3. Proven global removal of high-merger exceptions

Put cap=w exp(-s). Declare physical edges in I exceptional (set D) if:
1. q>cap;
2. either edge of a pair of non-top high edges into the same P-block from distinct sources;
3. either edge of a pair consisting of a non-top high edge into a block and a non-top high edge out of that block (even if their physical endpoint/source differ).

On a positive proportion of the same good cuts, |D|=o(n). Quantitatively,
  |D| << w s/L^3 + w P/(L^2 H^2).
Proof: top count follows per-label sieve and sum_{cap<q<=w}1/q=O(s/L). For high collision and high-through pairs distinct label primes, center offsets d(r)-d(q)+u or -d(q)+u, |u|<P. Equal labels impossible by mod-6 and |u|<P<<Q (for through pairs, e(q)+u cannot be 0 or ±2). Two-center four-form sieve has adequate CRT room X/(qr)>>exp(2s), and counts O(X F(offset)/(qr s^4)). Prime mean and two O(H) harmonic sums, then u, give O(XP H^2/s^4). Cut averaging as before. A product-sensitive split at X^{1/4} improves pair count to O(XP/s^4): if one prime small use polynomial-level sieve with both varying log-label weights, otherwise both harmonic sums O(1). Main scales need only weaker bound.

In the graph after exceptional-edge deletion, all high arrivals to a block originate from at most one physical source, and no block has both incoming and outgoing high edges. Original stops unchanged; an exceptional edge is a truncation event, NOT a new true terminal.

## 4. Proven core reduction: necessary merging in a local horizon

Choose one legal outgoing edge at every original non-stop (deterministic memoryless policy shared by all starts). Follow from E, stopping at an original stop, just BEFORE a selected edge in D, or just AFTER t=ceil(L^2) medium crossings, whichever first. Counter only truncates, never duplicates physical vertices for rank.

Union of truncated paths projected to P-blocks: s_b=1 for a block containing an exit, otherwise 0; h_b,m_b count DISTINCT used physical high, medium edges into that block. In this cleaned graph s_b+h_b<=1. For every visited block s_b+h_b+m_b>=1. Define
  M_t = sum_b [(s_b+h_b+m_b-1)_+ - (s_b+h_b-1)_+].
The second term is zero here. Thus M_t counts additional medium arrivals, not medium travel. A block with one incoming medium edge and nothing else costs zero.

If V visited blocks and A distinct used cross edges, n+A-V=M_t. Undirected component count >=V-A=n-M_t. Choose one whole actual truncated path per component: they are physically vertex-disjoint, not just disjoint histories.

High-through exclusion implies at most t+1 high crossings on each truncated path; internal descent per block <=P. Total displacement <=
  D_loc=(t+1)(w exp(-s)+Q+3P+3)=o(w).
No boundary stop can be reached, since exits >J+(2-o(1))w and B0 <=J+w+1. Every medium crossing comes from p(v)>sqrt(U). Standard two-form upper sieve bounds such vertices in I by C1 w/(log U)^2, uniformly in J. Among disjoint paths, at most C1 w/[t(log U)^2]=o(n) can complete t medium crossings. At most |D|=o(n) can stop just before an exceptional edge. Consequently
  # distinct true endpoints >= n-M_t-|D|-C1 w/[t(log U)^2].
This is proved. Under complete absorption, EVERY deterministic policy must have
  M_t >= n-o(n)
within only O(L^2) medium crossings and o(w) displacement from its exit, not a near-boundary long-tail merger.

Physical strengthening: the union of truncated physical paths is a forest (strict descent, outdegree <=1). One path per component is disjoint. Under absorption it has o(n) components, by the same horizon and exceptional packing argument. A spanning forest in the intersection graph of these n paths therefore has n-o(n) edges, each between starts whose prefixes meet at an actual physical vertex within D_loc of both starts. Their initial difference is <=D_loc; a whole component may have larger diameter by chaining.

## 5. PRIORITY CORE CHALLENGE (CM)

Choose probabilities pi_e(v)>=0 summing to 1 over each original non-stop's legal edges; they may depend on the arithmetic graph and E, not on source identity or path history. Sample a single shared deterministic policy independently at each physical vertex with these probabilities. Let f_{i,e} be the probability the single Markov path from exit i uses edge e before exactly the truncation above (original stop, before D, after t medium crossings). Let F_e=sum_i f_{i,e}. These are computable by ordinary linear propagation on (vertex, medium count), but such states are NOT separate physical capacity slots.

For every block b set
  mu_b = sum_{medium e into b} F_e,
  lambda_b = sum_{high e into b} F_e,
  S_b = sum_{medium e into b} F_e^2.
Define the explicit nonnegative one-particle quadratic collision functional
  CM(t;pi) = sum_b [s_b mu_b + mu_b lambda_b + (mu_b^2-S_b)/2].

Proved: E M_t <= CM(t;pi). Every excess arrival is bounded by unordered pairs with at least one medium edge (or initial-exit/medium pair). Two different cross-block incoming edges that are used together in a shared policy must be reached by distinct initial paths whose prefixes have disjoint sets of decision vertices (including the incoming edges' sources, excluding their destinations). They may meet exactly at the final destination, which uses no further decision. Otherwise a previous meeting gives the same entry edge, since blocks descend. Probabilities of these prefixes factor by independent vertex choices. Union bound over ordered distinct starts gives <=F_e F_f; initial-medium cost <=s_b F_e. Sum. The bound does not assume independent continuations AFTER coalescence; it is valid also with truncation counters.

**Open sufficient target:** prove existence of a fixed epsilon>0 and unbounded integer w with a good cut and the above uniformly protected cohort E, and a choice of pi, such that
  CM(ceil(L^2);pi) <= (1-epsilon)n.
A direct policy bound M_t<n-|D|-C1 w/[t(log U)^2] is a weaker sufficient alternative. Either yields a true terminal and twin-prime infinitude by section 4, without any additional conjecture. CM may overcount heavily; a bound on the expected number of physical first-contact pairs below (1-epsilon)n suffices too. Avoid proving an inequality that is just the desired terminal rank restated. The concrete task is to exploit actual legal medium labels, arithmetic roughness, marked origins, and short displacement to bound these incoming collision products or physical first contacts.

Current gap: no proved strict upper bound for CM on unbounded good cuts. Previous persistence covered only t~(1-eta)log L/log log L block changes via reverse degree, with R_t>>K. Previous adaptive CRT transcript transfer covers M<=L^alpha scans and labels <=exp(L^beta), alpha+beta<1, whereas this horizon has L^2 medium moves and log Q~sqrt(L) H. A new saving (e.g. distinct queried labels, weighted first-contact counting, or medium-block repair) is needed. It is not valid to treat L^2 adaptive congruence constraints as independent CRT events.

## 6. Secondary arithmetic route and hard obstructions

Weighted normalized Vandermonde: for distinct x_i in width W>=1, independently sample with a_i in [0,1], random size M, mu=sum a_i. C_d(a)=sum_{i<j}a_i a_j 1_{d|(x_i-x_j)}, b(m,d)=balanced minimum number of equal-residue pairs. Proved
  V(a)=sum_{p,k>=1}(C_{p^k}(a)-E b(M,p^k))log p
      = E log |det binom(x_i-x_min,j)| on the sampled subset
      <= (mu^2/2) log^+(W/max(1,mu)) + O(mu^2).
Every summand nonnegative. For A_c=sum_{x_i=c mod d}a_i, excess >= half of sum_c A_c^2 - mu^2/d -(1-1/d)sum_i a_i^2, truncated at zero. Summing terminal weights a_i(y) gives error O(E_stop), E_stop=sum_y(sum_i a_i(y))^2. Thus true arithmetic residue-energy concentration would be budgeted. But common terminal alone does NOT force it.

Actual counterexample: for any fixed k>=2 and finitely many external primes p>2k, choose distinct primes q_i in [Q0,2Q0], q_i=1 mod 6 and all primes<=2k, pairwise different nonzero residues at each external p, q_i=2 mod an extra prime r0>2k. By CRT choose y=0 mod 6 and q_i, y=1 mod r0, y=0 at other small primes; avoid at most 2k residues at each other p<=max q_i^2. Then x_i=y+q_i-1 have p(x_i)=q_i and only one legal edge to y for arbitrarily large w>max q_i^2. At J=y-6, w=floor sqrt(28y), y is an actual boundary crossing source in a valid macroscopic cut (p(y)<=r0). Yet x_i pairwise incongruent at all external primes and powers. This is NOT the dense marked near-cut cohort, and does not assert K=1. Finite q_i=67,97, external 7,11, r0=5 verified with exact CRT 4035-digit conductor. No universal implication “same boundary => same residue”. For coalescing paths one only has |x_i-x_j|<6 product of distinct labels used before contact; low-label block preservation proves this, but it is too weak and gives no divisor of the gap.

Common auxiliary matrix obstruction: actual contact spanning forest under absorption gives rows e_i-e_j, rank n-o(n), height 1, all nonzero Smith factors 1 (leaf-elimination unit minor). Row weights c_e make maximal-minor gcd exactly product |c_e|, charging all divisibility at full coefficient cost. Boundary incidence kills these rows globally over Q and every residue field. The desired high-real-rank/low-local-rank common auxiliary matrix with strict height saving has NOT been constructed. Round 2 Smith budget, Jacobsthal simultaneous specialization and jet correction cannot supply local-only degeneration from this primitive global kernel.

Do not duplicate vertices by source/history labels to manufacture rank. Do not infer residue collapse from the final destination, or apply arbitrary fixed-dimensional sieve to growing adaptive transcript dimension. Do not assume that random independent paths remain independent after physical contact. Do not redefine deletion sinks as prime terminals. Do not treat finite experiments as an asymptotic bound.

## 7. Finite verification cases and primary sources

All tests use actual legal labels, original stops, finite practical parameters not asymptotic scale. Exact maxflow=mincut in detailed cases. Two-mark samples:
* w=100003, J=318769122, Q=401,R=6,P=6,K=233. Five screened windows, four protected, zero initially true exits. True rank from nonterminal exits 5. Least policy from four protected exits reaches two true endpoints (M=2, energy10); greatest and prefer-nonmedium each reaches four (M=0, energy4). Actual merging pair 318970200 and 319001634, common endpoint318926298, difference31434 not divisible by5 or7. At t=16 uniform/prefer CM/n=.2418/.1864, but exceptional mass substantial.
* w=300007,J=3397658550,Q=2500,R=12,P=6,K=537. Six two-mark windows, all protected, zero initially true; true rank6. Three policies all reach six distinct true endpoints. t=16 CM/n=.1676/.1790, again large exceptional mass.
One-mark weaker auxiliary control with w=300007,J=3397658550,P=30: 64 screened exits,28 protected,3 initially true among all64, nonterminal true rank61. Greatest policy 23 physical components but17 block components. t=16 CM/n=.6475/.3925 uniform/prefer. All finite cohorts n<<K; no demonstrated asymptotic gap. First 48-setting pilot yielded zero fully screened two-mark windows. See marked-case-0.json, -3.json, -7.json, -8.json, forced-absorption-results.json.

Predecessors (fixed commits): 1bf3ab400791d48ad10a4de19d53866dba0c7ab6, research/openai-tensor-rank-budget-amplification/README.md; be34b7345ee3597fc55fb6829ae45d685ef88b53, research/etriel-exit-rank-crt-stars/README.md; 1db6099df7542ed8c4b382b10e0e3de366dfc5fd, research/etriel-matroid-relay-windows/README.md. Round 3 full proofs and detailed source locations: adjacent README.md.

OpenAI math primary constructions inspected: Extended Riemann hypothesis for Dedekind zeta functions, virtual spectral algebra/admissibility (lines2820–2928), high-digit correction (10427–10475); abc conjecture Witt energy (981–1025); Vojta Taylor correction (1827–1870); Arithmetic tensor geometry robust minor (457–513); Adelic comparison (386–448); Euclidean geometry prices (1–105). See README source blob IDs and links. They motivate independent data plus cheap corrections, not an existing theorem solving CM. No OpenAI theorem used as an unverified input to the core reduction. The cited analytic input is classical fixed-dimensional sieve and Brun–Titchmarsh, not an asserted new prime correlation.
