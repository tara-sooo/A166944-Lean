# Hidden vertices, saturated transport, and a genuine two-arm boundary contraction

Scope: the original labeled integer graph, a *single* legal forest policy and the same actual terminal per physical suffix. All claims below are elementary integral linear algebra, not assumptions of a special adelic comparison. The examples are finite controls, not an asymptotic lower estimate or a proof of infinitely many twins. Consequences of complete absorption are explicitly conditional. Fixed input: tara-sooo/A166944-Lean, ac1fe6e3c88105112850aedb57e1742155d7f254. In this note a terminal is any actual stop of the selected policy, including a paid stop if used; it does not mean a true twin unless established separately.

## 1. Where an internal matrix loses local rank

Let U be a finite union of post-mark paths of the same descending policy f, stopped on the same physical mask, so its edges x→y have actual labels q. Write C for its number of terminals and E=|U|−C. In a no-true-stop scenario C≤B, the number of paid physical stops. Put one row at each physical vertex (including each terminal, no copies), one column per edge,
  M[:,x→y] = e_y − q e_x.
The column means a_y=q a_x on dual scalar variables, not a multiple of an ordinary incidence column. Over Q the columns are independent, since each component is a tree and the leaf pivots are nonzero. A deep meeting x→y←x' with different prime labels q,r has a 3-by-2 shared presentation with full minors ±q, ±r, ±qr; both Smith factors are 1. Thus a local collapse carried by either of two separate 3-coordinate dictionaries need not survive this actual sharing operation.

**All finite places and all exponents.** For a prime p, delete the p edges, contract the connected components of the remaining edges, and orient the remaining p-edge forest toward its original terminal. If b(D) of these edges enter a contracted node D from children, then
  E − rank(M mod p) = Σ_D (b(D)−1)_+ .
More precisely, in the contracted p-only forest let h(v) be the maximum number of edges upward from v to one of its descendant leaves (zero at a leaf). At each parent choose a child of maximum h. Every *other* child u contributes one positive Smith exponent 1+h(u); union these multisets over all parents, with remaining factors units. Under the two-leg matrix convention H(M)=log E, the local price equals
  log (E−s + Σ_{j=1}^s p^(−λ a_j))
for its s positive exponents a_j (E>0). No choice of original graph, policy, tensor, rational functional, or place extension varies with p.

Proof. Each non-p edge is a unit elimination over Z_(p). After contracting, remaining edge relations have the form x_v = p·unit·x_u. The underlying tree admits unit rescalings along edges which remove those units simultaneously at this one place; these are for computing Smith forms of one fixed globally integral M. Modulo p all remaining columns on the same receiving node coincide. For the full exponents, induct on the p-only tree toward its parent. The subtree of u contributes one free generator f_u with root variable exactly p^h(u) f_u, plus independent already-recorded torsion. For a deepest child m, express the new root as p^(1+h(m)) f_m. Each other child gives
  p^(1+h(u)) [f_u−p^(h(m)−h(u)) f_m]=0,
an independent integral triangular change. This proves the formula, including isolated roots.

In particular if n_p is the number of p edges, P_x the product of labels on x→terminal, then
  v_p(gcd of all maximal minors of M) = n_p − Σ_τ max_{x→τ} v_p(P_x).
Indeed every nonzero maximal minor omits one row per tree. If the vertex omitted in one tree is z, its determinant is, up to sign, the product of all labels *off* the z-to-root path. This follows by expanding from leaves or rerooting the unique matching. Taking the minima proves the sum formula, consistently with Σa_j. For E>0 this implies the elementary budget
  Σ_p [H(M)−P_{p,λ}(M)]/λ
  ≤ (Σ_p log(p)Σ_j a_{pj})/E ≤ (Σ_edges log q)/E
by Jensen, for every λ>0. This holds for all forests regardless of their C or twin status; by itself it cannot contradict an absorption premise.

**Replay.** The case-8 lower-arm origins 3398264898 and 3398280462 meet at 3398259168 via labels 41,17851. Continue both to their *actual* least-policy stop rather than cutting off at that event. The union has 74 vertices/73 edges/one label-free stop. In this one global presentation both 41 and 17851 have zero rank drop: each occurs on just one edge. The only positive lists are 5:[3], 7:[3], 17:[1]. For all 28 protected lower arms in case 8 the counts are 1143/1125/18 (all ends label-free here), 41 has one exponent 1 amongst ten labeled edges, and 17851 still has none. Do not attribute the 41 drop in the *larger* network to that particular two-arm meeting. In case 0 the four protected lower arms give 405/403/2 (both ends label-free); at 5 the exponents are 11,19, at 7 they are 7,16. No sample tests complete absorption.

## 2. Where the internal Smith loss goes at the actual boundary

Take as exposed variables the starts of the paths (repeated occurrences may be indexed separately). Write
  D_τ = lcm_{s→τ} P_s,       w_s=D_τ/P_s.
The *full integral solution*, on the exposed starts, is given exactly by a_s=w_s z_τ with one free integer z_τ per actual stop, and every such vector extends uniquely to the full union. In fact P_s a_s is the common unscaled integer a_τ and must be a multiple of D_τ; conversely every hidden path product P_v divides some exposed P_s. The same formula with P_v solves all shared hidden variables. The exposed transfer W has a column (w_s) for each genuine stop, of pairwise disjoint support. Every column is primitive, because gcd_{s→τ} D_τ/P_s=1. Hence **all C nonzero Smith factors of W are 1**, even when the interior M has many positive exponents. This applies at each p^a without asserting that every mod-p solution of M lifts to an integral one. First reducing the interior system, then eliminating hidden variables, is not in general the same operation.

The exact price of using the physical terminal *itself* as rational parameter rather than its primitive generator is v_p(D_τ)=max_{s→τ}v_p(P_s). This price cannot be reset separately for different arms with the same physical endpoint. More generally, replacing scalar q on an edge by an integer square transfer invertible over Q does not by itself evade saturation on the *full state* of every start: equalities of all forward path products to equal terminals are integral linear equations on start states. Since common continuations are invertible over Q, their equalities force equality at every actual meeting, and all hidden states are integer forward images of some exposed one. The solution lattice is a kernel over Z, hence saturated. Its rank is the common state dimension times C. A nonlinear, partial-state, or mixed-observable claim needs an actual new argument.

## 3. A common observable on the two legal arms *does* transmit local losses

Now each original marked root i has two post-mark starts s_i0,s_i1, both following the same policy on every shared later vertex. Expose only *one* value per root, a_{s_i0}−a_{s_i1} (not its two values independently). All arms in the selected family enter D_τ. The exact start-difference map on allowable integral states is the rows-by-terminal matrix
  J[i,:] = w_{i0} e_{τ(i0)} − w_{i1} e_{τ(i1)}.
If both arms terminate at the same vertex it is still only one column, not two; subtraction occurs in that column. This is a single integral place-independent choice. Unlike the disjoint-star comparison, independent row subtractions do not undo global endpoint sharing. It is possible to have true finite-place rank loss even after the internal vertices are hidden. The same rank statistic on this very matrix also has real upper bound C, hence ≤B *if* all stops are paid.

**Exact field ranks.** Modulo p an arm with endpoint τ survives precisely if v_p(P_s)=max_{t→τ}v_p(P_t). A row with no surviving arm is zero; a row with just one pins that endpoint variable to zero. A row with two surviving arms joins their *actual* endpoints with the indicated nonzero ratio; a same-endpoint row is a loop with that ratio. Include every terminal and all isolated ones in this graph. The nullity equals the number of connected components which contain no pin and have product of edge ratios 1 round every cycle (inverses when traveling backwards). On each such component one arbitrary scalar propagates; every other component has all coordinates zero. The same statement in Q uses all arms. In a rational cycle product the D_τ cancel, so the ratio is one of products of *the original used suffix labels*, not just the initial two marks. Mod-p rank tests and Smith valuations concern the same integral J, not its entrywise-normalized reductions.

**A bounded-height, path-length-independent version.** Fix once a finite set S of labels and positive caps c_q. Keep multiplier q only on a q edge for which fewer than c_q occurrences of q lie *below it on its physical common suffix*, and use multiplier 1 on all other edges. This is a single filter on physical edges independent of each start and independent of the comparison prime. For every path the new exponent is min(c_q, v_q(P_s)). The preceding two sections on saturated W and on J apply verbatim to these new path products. Then
  log max_s w_s ≤ Σ_{q∈S} c_q log q,
  h_∞(J)=log||J||_F ≤ (1/2)log(2n)+Σ_{q∈S}c_q log q
for n roots and nonzero J. The displacements and the full lengths of the paths do not enter this height. For c_q=1 the active arms at p∈S are those that genuinely traversed p, or all arms if their basin never traverses it. There is no asymptotic guarantee that a single small S captures enough actual branching; an S of growing size must be priced as written.

**One strict multi-place control with different hidden directions.** Take w=78,J_cut=360, real double-choice roots 516,528,534,576, smallest/largest distinct marked labels there, and the largest legal suffix policy. Each listed pair shows the actual post-mark start, then the labels in *forward* order:
- 516: (510;7,5,7,29) and (504;5,7,29), both end 462.
- 528: (510;7,5,7,29) and (498;7,29), both end 462.
- 534: (528;31,7,29) ends 462, and (522;empty) ends 522.
- 576: (570;empty) ends 570, and (552;29) ends 522.

The fixed columns are the label-free actual ends 462,522,570 (no paid boundary in this control). With all labels retained, or S={5,7,29,31} with c_q=2, the matrix is exactly
  [ -186     0    0 ]
  [-1054     0    0 ]
  [   35   -29    0 ]
  [    0    -1    1 ] .
Its Smith list is (1,1,1798) with 1798=2·29·31. The rational rank is 3. Modulo 29 the kernel is the span of (0,1,1); modulo 31 it is the span of (15,1,1). Thus the local losses really involve different shared boundary directions: 29 occurs on the second 576-arm before 522, while 31 occurs on the first 534-arm toward 462. The root/terminal multigraph is connected with 4 edges/3 vertices (two independent cycles); this is not a witness consisting of independent isolated star blocks, nor does it rely on prescribed disjointness of prefixes. These are *legal* small forks, not a claim that they satisfy all asymptotic marked-prime window constraints.

Another finite example at w=160,J_cut=912 with roots 1332,1338,1344,1392 and largest continuation gives fixed column ends 1290,1302,1320 and
  [ -30229   0    65 ]
  [    703   0   -13 ]
  [      0   0   -12 ]
  [      1  -1     0 ] .
The Smith list is (1,1,1406=2·19·37), so ranks over Q, F_19 and F_37 are 3,2,2. Here both primes occur on the same 1392-arm and the surviving hidden directions coincide, in contrast to the preceding example. The squarefree restricted S={13,19,37} version has rows (-703,0,13),(703,0,-13),(0,0,-12),(1,-1,0), and Smith list (1,1,8436=12·19·37). Conversely, replay of *all* protected both-mark families from prior cases 0 and 3 with common least continuation gives respectively n=4, C=6 and n=6, C=12; both have full row rank over Q and every prime occurring on their actual suffixes. We did not extrapolate from selected controls.

## 4. An exact test for the missing bridge, not a rank contradiction

To use the ≤B bound on any proposed high-rank mark/real comparison A, its columns must actually be observable at the *same physical ends* through this J, e.g. A=JZ, or have a recorded finite-place approximation with a verified and affordable residual. For an exact comparison over Q this is equivalent to l^t A=0 for *every* l in ker(J^t); for an integral comparison, being in the actual image lattice is an additional divisibility requirement. At positive places there are also the corresponding congruences of nonunit Smith factors. Proving a comparison on isolated local star rows without the common hidden Z does not establish these requirements.

This distinction is testable. In the w=78 run 17 times the first row minus 3 times the second row is zero in J. For initial mark displacement differences g_i=d(r_i)−d(q_i), (g_1,g_2)=(6,12), so the primitive obstruction is 66. For the bounded *additive* forest potential ν_τ=0, ν_x=ν_y+q, let A_i=ν(s_i0)−ν(s_i1). Here A_1=48−41=7, A_2=48−36=12, so the same obstruction is 83. Both obstructions are nonzero even modulo both 29 and 31. Indeed [J|A] has ranks 4 over Q, 3 modulo 29, and 3 modulo 31. This is **not** a paradox with three terminal variables: A does not factor as JZ. The good low-height potential remains valid at genuine deep meetings, but its values need an additional shared input, or a paid residual, if passed through this multiplicative boundary transfer.

For this reduction to prove a twin window, an example of a sufficient next result would be an endpoint-independent high-rank test on genuine starts, together with a single certified hidden-parameter realization through the paid endpoints (or a place-uniformly controlled error for a specified comparison theorem). Alternatively, a direct arithmetic lower bound on matched actual survivors forcing more genuine stops than the paid budget would suffice; rank loss at different primes alone is not that bound. One cannot simply sum local rank drops, count one terminal variable twice, choose different root samples or coefficient lifts at different places, or read the interior rank E as a number of disjoint paths. In the controls here both ranks and Smith losses are compatible with their actual endpoint counts. No claim is made that *every* possible boundary observable suffers this limitation.

## Reproducibility

From this directory run, with the pinned repository as the argument, Python 3.10+ without optimization:
  python3 -B shared_boundary.py /path/to/pinned/repo
  python3 -B fork_boundary.py /path/to/pinned/repo
Shared-boundary output verifies the closed-form exponents against the depth/minor budget in every sampled prime, and the 74×73 control additionally via independent dense modular ranks at all used primes. The fork script calculates both dense elimination and the independent pinned-component/gain test, and all relevant determinantal divisors by direct minors on the 4×3 controls. See shared-boundary-results.json and fork-boundary-results.json. These are exact finite Python assertions, not Lean proof declarations.
