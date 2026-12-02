# Fixed-cut replay, elastic gates, and near-square endpoint certificates (2026-12-02)

Cross-lane continuation of budget-localization-and-endpoint-reserves.md (934083ea22a385ccc480fdf47edd7813d9b53091) and cut-adaptive-prime-bypass-audit/README.md (b3a10d39512bf845158a4a998252559b226d9ac5). Methodology: Context proof-strategy-audit.md. User explicitly authorized elimination of stage budgets, extinction/regeneration, re-exploration and redesign. Unconditional paper deductions, executed finite Python audit, no Lean or twin proof.

## 1. Fix the graph and common gate set

X=6 floor(w²/48), L=log X, J in [X/4,X/3]∩6Z, m(x)=min(lpf(x-1),lpf(x+1)), d(q)=q-1 if q=1 mod6 else q+1. Use A_J, G_small, free/hybrid edges from bypass audit. A contains bottom strip H=X^beta and R-neighborhoods of high forced crossing sources, B=X^gamma, 0<gamma<beta<1/2, gamma<1/4. For any v outside A and G_small with m(v)<=p, p>=B, there is an edge of label <=p: use least edge if it lands outside A, otherwise safe q<=B. G_free or actual hybrid final sinks alone do NOT imply this for intermediate p. Keep G=G_small for common exceptional set; absorbing G is optional. All finite paths descend within (J,X]. No displacement cap needed.

## 2. Exact replay, bottleneck intervals, and arithmetic annihilators

On fixed graph let R_p(S) be all vertices reachable from preassigned S via labels <=p (including S). E_p(S)={v in R_p(S) outside G:m(v)>p}. Absorb G initially for this discussion. For next prime p, R_p=R_prev union Reach_p(N_p), N_p={y outside R_prev: x->y with label p and x in R_prev}. This is exact: first exit of an old-reachable path must use a new label. R_p monotone, E_p not monotone. Carrying only prior E is a subset of replay and cannot recover after empty set.

Define kappa_S(v)=min over paths from S of max edge label, 0 at S, infinity if unreachable. Descending DAG dynamic programming kappa(y)=min over incoming x->y of max(kappa(x),q), including 0 if y in S. R_p={kappa<=p}; every vertex outside G contributes terminal lifespan [kappa(v),m(v)), empty if kappa>=m. Full cutoff search can be represented by one scan of graph and union of these intervals. If E disappears then reappears, new boundary p-edge required; can originate at old internal vertex. No physical time reversal. This is a strict relaxation of stage-endpoint continuation, but final replay is exactly original final cut-graph reachability, so not an independent proof of avoidance.

If old E nonempty, extinction at p requires every old endpoint to have m(v)=p AND no new reachable p-rough endpoint. In particular p divides gcd_{v in E}(v²-1). For any two distinct old endpoints u,v, p divides D(D-2)(D+2), D=u-v≠0 in 6Z. For a FIXED snapshot of two or more endpoints in interval of length W, simultaneous badness can occur for at most 3 log(W+2)/log B large primes >B (use one pair; gcd over all pairs sharpens). This is an arithmetic obstruction, not a bound for continually changing pools. Independent of near-pair condition, <=2(1+floor(W/(6p))) p-bad positions occur in interval of length W (two classes mod6p). If old E has greater cardinality it cannot vanish at that step. For p proportional to w and local W=4w, a constant number of distinct old endpoints suffices for one-step protection. Need persistence/replenishment if using across stages. No full-period lift/independence transfer: fixed A,G breaks translation covariance. Local low blocks away from A,G retain earlier conductor and phase formulas only when complete low paths stay there.

Exact example w101 J318 H6 B11 R0, A={324}, G={330}, s378. E_11={378}, E_13=E_17={360}, E_19=E_23=empty, E_29=E_101={348}. Path 378--13-->366--5-->360--19-->342--7-->336--5-->330 (also 342--11-->330), then replay from 378--29-->348 (377=13*29; 347,349 prime). Genuine strict regeneration, not asymptotic evidence.

## 3. Elastic gates are stronger than fixed absorption

Keep all safe edges, even those sourced in G_small. Let tau(v)=min safe label in final graph, infinity if none. At cutoff p artificial sinks are exactly {v:m(v)<=p<tau(v)}; for p>=B this is a subset of fixed G_small. Gate may be rough at earlier cutoff, may cease to be a sink once p reaches tau(v); neither status requires permanently deleting it. At w the actual artificial sink set G_free or G_hybrid is used. Same replay recurrence, same kappa formula, now include every p-rough reachable vertex if desired, including temporarily rough G_small (none are w-rough). All terminal certificates remain valid. For same graph, elastic replay contains absorbing-G replay.

Finite counterexample to using G_free as the common artificial sink set: w4001 J562572 H60 B37 R6, v562854, m(v)=5, least landing562848 in A, only safe edge q=113 to562740. G_small has5 vertices, G_free4; v is dormant until113. Hybrid with q<=m² except bypass <=B has no release here. Gate bound applies to G_small throughout; no new estimate for count of release primes.

## 4. New arithmetic near-square terminal certificate

Take predetermined S in J+[3w,4w] (e.g. 0 mod30), truncate D to (J,Y], Y<=J+4w. All paths remain there. For cutoff v>=B define E_v(S) as union of distinct reachable v-rough non-gate terminals. No vertex-disjointness requirement: existence of a single genuine twin is enough, and counting distinct endpoints can be easier than a flow packing.

A non-twin v-rough center x in D must have least prime q=m(x) with v<q<=sqrt(x+1). A composite neighbor n=x±1=q t has t>=q. Thus it belongs to explicit finite candidate set
 C_J(v)={q t±1 in D∩6Z : q prime, v<q<=sqrt(Y+1), t integer>=q}.
If |E_v(S)|>|C_J(v)|, or any endpoint outside that set, twin. No need enumerate a twin first or require final w stage. For v=sqrt J-Delta, Delta>=0, q=Theta(w), q range length Delta+O(1), each q has O(1) cofactors t in the O(w) physical product interval. Consequently |C_J(v)|=O(Delta+1) deterministically, or use actual prime count. For fixed Delta only O(1) non-twin possibilities even without a sieve. This does not assert such early rough endpoints exist.

Sharper mean actual non-twin count: Delta=w/L^a for fixed a>0, v_J=sqrt J-Delta (real cutoff equivalent to preceding prime). Let N_J count all x in (J,J+4w]∩6Z that are v_J-rough and not twins. For any such x, sqrt(x+1)-q<=Delta+O(1), so x∈[q²-1,(q+Delta+O(1))²-1], interval length O(w Delta), q=Theta(w). Also x=+-1 mod q and both x±1 q-rough. Upper dimension-2 sieve on two APs mod6q of length O(Delta), at small fixed polynomial level and cutoff, gives O(Delta/L²) centers per q (Delta polynomial size, remainder absorbed). Sum O(w/L) primes q: O(w Delta/L³) distinct centers. Each center belongs to O(w) cut windows; divide by Theta(X) cuts:
 average_J N_J << Delta/L³.
Simultaneous good cuts with old gate/length bounds via Markov. For a=2, N_J=O(w/L^5); for general a>1, o(w/L^4). Thus at v_J (<sqrt J), |E_v(S)|>N_J suffices, or count all distinct reachable stops and exceed |G_small|+N_J (flow sufficient but not necessary). A lower bound >>w/L^5 on E_v for a=2 with sufficient constant, or omega(w/L^5), suffices; for fixed Delta, constant threshold from C_J. No lower bound on E_v at these near-square cutoffs is derived. In particular letting v approach sqrt(Y) reduces arithmetic false positives but makes endpoint existence approach the original twin task; not a proof of relative ease. Once v>=sqrt(Y+1), all non-gate rough endpoints already twins (J macroscopic>w), later stages can only add optional edges from composite vertices and cannot delete a reached twin. No reason to demand survival at every intervening prime.

## 5. New six-form local ingress bound for structured gates (hybrid only)

The previous bypass audit bounds G_small on average by H+B+R+1+w(R+1)²(log L)^C/L⁴. Here count the subset of G_small admitting a high ordinary hybrid edge into a bounded neighborhood above it, not all approaches. Fix R,h=O(1), T=X^eta, Q=X^tau with gamma<eta<tau<1/2, h<T-3. Ingress witness into gate v has source z=v+e+d(r), 0<=e<=h, e∈6Z, T<=r<=Q, r|z²-1 and m(z)>=sqrt r. This includes any actual final low relay of displacement <=h, without requiring relay legality in upper bound. Since r>B, added small bypass edges cannot cause this ingress; ordinary hybrid source roughness is available. It need not hold in free graph.

Use old gate witness partition. Near-strip gates contribute O(H+B+R+1) on average. Otherwise least q=m(v), v=x+t+d(q), |t|<=R, x high forced crossing seed. v outside A implies x<v (otherwise within R); z>v.
(i) q>B: sieve six distinct forms x±1,v±1,z±1 (rough up to small polynomial cutoff). Pins on v,z mod q,r, CRT mod6qr. q=r impossible: v,z would both be r-bad, with distance d(r)+e<2r-2. Modulus <=6w Q, AP length >= const X^(1/2-tau). 
(ii) q<=B, no distinct small alternative whose displacement differs by >2R: same six forms, omit O(R+1) exceptional window primes from v roughness, as old bypass proof. 
(iii) q<=B and such alternative q'<=B exists: for a far gate both landings in different high seed neighborhoods x,x', x≠x', both below v. Sieve x±1,x'±1,z±1, all rough. CRT on v±1 pins q,q' and z pin r, modulus 6qq'r<=6B²Q, room since 2gamma+tau<1. All shifts nonzero multiples6, distinct centers; exclude collision primes dividing polynomial-size differences and omit finitely many tiny primes. Singular factor (log L)^C, fixed-dimensional upper sieve remainder absorbed by small polynomial level. Per fixed marks/offsets bound X(log L)^C/(qr L⁶) or X(log L)^C/(qq'r L⁶). Sum reciprocal marked primes O(log L) powers, r polynomial band O(1); fixed offsets. Each high seed occurs as forced source for O(w) cuts. Divide by Theta(X) cuts:
 average # such gates << H+B+R+1 + w(log L)^C/L⁶.
For fixed R,h this is o(w/L^4), a two-log improvement in this local ingress class. No claim this holds for all actual gate approaches. E.g. a path can end through long medium/low repair, or a label r>Q with no modulus room; repeating trap deletion without new witnesses is not justified. Useful with actual replay rank of paths whose final gate approach satisfies this class, or protecting local gate neighborhoods in a hybrid; avoid imposing global low/high separation. No new rank lower bound.

## 6. Independent comparison with budget route

On identical fixed safe graph and same initial B-endpoint pool: hard stage caps subset of unrestricted endpoint continuation subset of full replay subset of elastic replay. Strict first inclusion in finite controls, strict second by 378 example, third enlarges reachable vertices when dormant gates can release (no assertion strict final twin success in main samples).

For near-cut S in J+[3w,4w], ANY safe descending path has total displacement <=4w, so summed excess over b_p <=4w. A macroscopic cumulative credit R=Theta(X) is automatically ample for sufficiently large w on this SAME local safe graph; removing that credit cap alone gives no asymptotic gain over cumulative-budget continuation. Real gains: remove per-stage hard caps, allow old internal branching, permit gate release, and use geometric positivity rather than a global drift estimate. Conversely original uncut budget route can use vertices removed by A_J and paths crossing J, so there is no global logical dominance between original budget method and new fixed cut. Full replay reduces to original cut-graph terminal reachability at final w; do not mistake algorithmic improvement or smaller upper-bound target for a new survival theorem. New near-square false-positive bound and structured ingress bound are arithmetic additions, not complete proof.

## 7. Finite audit (actual execution)

cut_replay_audit.py (blob e847b08da0e11dc0a68e2ce4913a4cbf82cc17bc; source run using Python standard library). Exact integer factorization via SPF; check minimax reachability against ordinary DFS at B, middle and final cutoff for every main start. For each graph/p, verify hard-stage pool subset of endpoint-only subset of full replay. Compare same predetermined sample J+[3w,4w]∩30Z and same initial B-rough endpoints obtained without caps; hard budgets apply AFTER B. Not a complete comparison of original uncut cumulative-credit algorithm. Fixed trap for first three modes, elastic final mode no absorbing G_small. Practical H,B,R not asymptotic.

w,J,H,B,R; starts; hard live hybrid/free; endpoint-only/replay/elastic all starts in both graphs; union near-square E at v=floor(sqrt J)-3 hybrid/free; composite candidate count; actual non-twin E:
101,342,6,11,0; 3;1/1;3;2/2;17;1/1
401,5466,12,17,0;13;13/13;13;10/13;19;1/1
1009,32772,24,29,6;33;28/28;33;40/49;16;3/3
2003,144954,42,31,6;66;66/66;66;36/80;16;0/0
4001,562572,60,37,6;133;120/122;133;111/125;10;3/3

All 496 main start/graph pairs have no replay extinction or regeneration, so no observed strict final gain of replay over endpoint-only on main samples. Separate exact small example proves possibility of strict gain. Explicit dormant gate release at largest free case. Near-square candidate bound tested by inclusion of every reachable non-twin. For three largest scales union E exceeds all candidate centers in both graphs. Finite evidence only. No independent numerical test of six-form asymptotics, no Lean.

## 8. Next

Prioritize full replay with elastic gates on fixed hybrid/free graph; use minimax thresholds and distinct endpoint sets rather than requiring a continuing nonempty reserve or flow of disjoint paths. Seek actual near-square reachable endpoint count above arithmetic candidate capacity; separately investigate local structured gate ingress with genuine paths and unrestricted medium relays. Compare to original budget route on the same origins/geometry when possible. Neither requiring close-pair permanence nor global stage probability transfer is necessary. No nonbounded success sequence has been proved.
