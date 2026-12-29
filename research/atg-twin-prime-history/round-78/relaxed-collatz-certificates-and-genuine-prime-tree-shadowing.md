# R78: relaxed-Collatz finite certificates versus actual prime-history tree shadowing

Two primary sources supplied by the user are about *relaxed* Collatz, not its ordinary deterministic version. We inspect their actual finite-certificate statements and give a complementary positive theorem for the genuine prime-history graph. A prescribed finite residue pattern together with a continuously varying contracted log-height tree can be realized by actual primes, even when the pattern grows and the realized roots must have subpower density. This indicates precisely how far an ATG analogue of finite-state reachability can go without a new prime-pair lower: exact return of the integer labels, unlike projected-state recurrence, is not produced. All mathematical claims below have their indicated inputs; no external PR was changed and no new independent Lean replay of those large certificates is claimed.

## 1. The two actual relaxed-Collatz sources

### Vjeran Crnjak, A125731 (December 25, 2026)

Primary sources: [merged PR 368327 and author verification report](https://github.com/lefttosolve2/open-math-agents/pull/368327), and [the Lean source at the merge 33c8b49](https://github.com/lefttosolve2/open-math-agents/blob/33c8b49/proofs/oeis-a125731.lean). Retrieved the latter through GitHub's file interface; blob `b777293509f22ee1c724a9bd5cba9b18418e4cb0`, 1850 lines including trailing blank line. The PR shows a merge on December 25 and two passing checks. The author reports Lean 4.33.1 and only the three standard axioms `propext`, `Classical.choice`, `Quot.sound`; this is the reported audit, not a new team kernel replay. The main proof at the end uses the actual finite checks with `decide +kernel`. The theorem directly concludes the exact-step existence problem A125731, and its proved stronger internal `Stair.join` yields both ways of relaxed reachability.

For the sign convention used in the source, on Z the steps are a=2b or b=3a-1 (L1452). Negating a path on the negative half-line gives the positive-integer relaxed 3x+1 moves. A step of multiplication plus one is allowed even on even inputs; this is critical. `Stair.join` (L1755--1789) proves existence of an actual path between same-nonzero-sign integers a,b when b is a unit modulo 3. It takes the three certificate checks as parameters; they are proved at L1813--1827 and used for `plus_reachability` and `OMA.solution` at L1830--1849. The resulting reachability does not assert the unique ordinary Collatz orbit hits one.

The deterministic affine word formalism is exact. In the positive 3x+1 convention, with i up operations, j halvings and nondecreasing h_s counting prior halvings,

            2^j y - 3^i x = sum_(s=1..i) 3^(i-s) 2^h_s,     0<=h_s<=j.      (1)

The admissible offsets admit a staircase encoding after subtracting the all-zero-height contribution. In the Lean sign convention the inductive relation E(a,b,d) starts at (1,2,0); the four constructors at L914--919 change the triple by

     (3a,b,d), (a,2b,d), (a,2b,a+2d-1), (3a,b,b+3d-2).

The exact interpretation in `E.path` (L1462--1501) is

              a(2x-1)+1=b y+d   =>   Walk x y.                     (2)

There is no missing divisibility test in that implication: the two nonempty-strip cases deduce the necessary parity or mod-3 division from (2) and the previously proved shape conditions, then concatenate one genuine step with the smaller path. There is also no multiplicity or probabilistic argument here.

The global covering links the integer X=d-1 with (a=3^i,b=2^{j+1}). `At` (L928--931) records a genuine power, a rational interval for X/a, and a residue tag, with unit tags modulo 32 and 81. The mask grid has 52 times 104=5408 base boxes and 864 possible paired unit-residue indices. The key checker is not just a search over residue classes: the arithmetic interval maps in `act_spec` (L1173--1217) and the tag lifts establish a smaller exact X with the permitted successor state. `descent` (L1268--1282) checks the safe successor alternative, and `staircase` (L1436--1448) uses strong induction on X with finite starting range 20 through 2350. The residue reductions check all allowed lifts after division; a conditional successor inferred from a sampled residue would not suffice. Finally `ratios`, `balance`, `choose_box`, `enter` (L1588--1719) use the irrationality of log(3^8)/log(2^54) and continuous inequalities to enter the verified mask at a genuine integer pair. Then `join` applies the proved normalization and concatenations. The threshold/interval and residue conditions are exact at each lift, not a heuristic assertion about a dense reachable set.

### GPT-6.3 Astra, On the Relaxed Collatz Conjecture

Primary sources: [repository](https://github.com/Leeham06972452/relaxed-collatz-conjecture), [paper.tex](https://github.com/Leeham06972452/relaxed-collatz-conjecture/blob/main/paper.tex) (retrieved blob `c391f14eba189ec715d2772dd74e5fdb77c625dc`), [Lean main](https://github.com/Leeham06972452/relaxed-collatz-conjecture/blob/main/lean/RelaxedCollatz.lean), [path definition](https://github.com/Leeham06972452/relaxed-collatz-conjecture/blob/main/lean/RelaxedCollatz/Path.lean). The paper's Theorem 1.1 is every positive n reaches every positive w with 3 not dividing w in the relaxed graph. The Lean main proves `prescribed_counts` under its precise scaled window condition, `reach_coprime`, and `relaxed_collatz`; the graph's Step and Runs enforce exact halving only of even inputs. The repository reports replay of 37 modules and a three-standard-axiom audit, with no sorry/native_decide/project axioms. Again no new team replay is claimed here. The two sources are compared by their arguments and theorems, without assuming priority, shared certificate data, or equivalence with the ordinary Collatz conjecture.

This paper takes a different explicit two-ended cover. If a,b are prescribed counts of U and D and p=3^a, q=2^b, write r=q/p and d=r y-x-1/2. The proposition gives actual prescribed-count reachability if a>=2, r>=133/200 and d lies in the finite window W_x depending on x mod128 (with y coprime to3). A prefix with i,k and offset c and suffix with j,w and offset e replace the endpoints by

       X=(3^i x+c)/2^k,   Y=(2^w y-e)/3^j,
       r'=r 3^(i+j)/2^(k+w),
       d'=(3^i/2^k)(d-A-r B),
       A=(c+2^k/2)/3^i-1/2,  B=e/2^w.

The finite covering requires the integrality of X,Y, target unit mod3, and 1<=i+j<=15, k+w<=24, with r',d' inside the same allowed comparison. It verifies the strips over the actual residue classes in a compact normalized rectangle and separately pays the small a cases (16 offsets in its table). The paper's exact checker covers 71,958 block pairs at 15,189 visited nodes, with maximum ten binary and seven ternary digits; these are the reported exact certificate figures, not Crnjak's different grid. Strong induction decreases a while a suffix-only normalization reduces r. Then irrationality of log_2(3) enters an allowed window for any prescribed target. A rational affine trajectory with integral endpoints is integral throughout: a reduced denominator 2^s>1 cannot decrease under either U or D. This provides the crucial exact path closure beyond just matching quotient residues. The paper also proves an actual gap for one-sided expanding words at fixed U,D ratios by a translated sign argument. Thus neither paper presumes that controlling a forward growth exponent alone suffices.

## 2. The corresponding prime-history distinction

For an actual prime p>3 use e(p)=+1 for p=1 mod6 and -1 for p=-1 mod6, actual neighbor D(p)=p-2e(p), with its true prime factors as children. For the six-unit signed value r(n)=e(n)n (e multiplicative on these units), the exact relation is

                       r(p)=2-r(D(p))=2-prod_(q|D(p))r(q)^v_q(D(p)).       (3)

It is a multiplicative branching recursion, not an affine word on a single integer. A nonterminal has composite D(p); all children are then <=D(p)/5<p. Terminal primes belong to the genuine twin pair and have just its mate as child, making a two-cycle with no descendant exit. Hence any directed cycle among genuine prime vertices must be such a terminal pair. Removing those pairs leaves a strict integer decrease along each edge. Arbitrarily many directed cycles in a finite quotient, or genuine paths whose start and end have the same residue, do not contradict this inequality. This is a difference in the mathematical objects, not a criticism of the relaxed-Collatz certificates.

For the true integer recurrence (3), a proposed parent output 2-product of its children may be a composite integer even when every child is an actual prime, the output passes every one of finitely many local unit tests, and the magnitudes obey a desired open interval. This is not merely a possible gap from abstract logic: fix a finite modulus M coprime to6, an actual large prime child q coprime to M and any reduced desired output residue modulo M with its fixed sign. Choose a new prime ell>3 outside M q. For a six-unit variable cofactor t the desired residue on p=q t+2epsilon determines t modM by CRT; enforce in addition p=0 modell, which specifies a reduced t class modell. Choose the sign of t mod6 so p has the desired sign, and suppose also that the required t-class modM is a unit (equivalently the prescribed signed output is not 2 at the primes dividing M). Then Dirichlet supplies true primes t in this entire fixed reduced class, arbitrarily high. If that t-class is not a unit one can instead leave t as a six-unit integer with its forced M valuations. In the reduced case even both candidate factors q,t are true primes, while p>ell is composite, passes all M-unit output tests, and its height lies in arbitrary sufficiently large fixed-ratio intervals by PNT in this fixed progression. The ell test was not among the chosen finite residues. This example refutes a universal local implication "all such represented outputs are prime"; it does not refute the possibility of a different existential selection using actual prime distribution. We give such a positive selection next.

## 3. Genuine tree shadowing with continuous log-height budgets

Here is a precise actual-prime counterpart to the finite-state/continuous part of the relaxed-Collatz approach. Its scope is contracted nonterminal trees, not endpoint return. The only external analytic inputs are the already stated actual Dirichlet GRH AP estimate and the R55 fixed actual charge moments used through R74's raw positive absolute-residual upper. In particular no twin-pair prime distribution is assumed.

Fix M coprime to 6, a cap 0<theta<1/2, eta>0, a fixed B>1, and the completely additive G as in R74 with |G(q)|<=C_G log q and true local recurrence G(p)=G(D(p))+O(1). Let L=log X0 and H=log L. Prescribe an arbitrary finite nonempty rooted tree T, with a positive real log-height v_z at each selected vertex z, such that

       v_root=L,  v_*:=min_z v_z>=L^eta,
       sum_(w child of z) v_w <= theta v_z.                       (4)

The tree and its prescribed real heights may both depend on L, without fixing the arity or depth. Prescribe an arbitrary sign epsilon_z in {-1,1} and an arbitrary unit signed residue R_z in (Z/M)^* for each selected vertex. We prove for large L the existence of genuine root primes p in (exp L,2 exp L] of count at least

             (exp L/L) exp(-C |T| H).                              (5)

Every such root has an injectively labelled selected tree of actual primes p_z in (exp v_z,2 exp v_z] with the specified sign and r(p_z)=R_z modM, and its selected child at w is an actual prime divisor of D(p_z), with multiplicity exactly one at that selected parent. The specified vertices are pairwise distinct and all nonterminal. At every vertex its remaining actual cofactor (apart from a certain fixed local prime part explained below and an auxiliary fixed prime-square pin at selected leaves) is Y_z-rough for Y_z=v_z^B, with literal absolute history charge bounded by C sqrt(v_z). In particular the full genuine root obeys

                 |G(p)| <= C sum_(z in T) sqrt(v_z)
                          <= C L/((1-theta) sqrt(v_*)).             (6)

The bound (5) is subpower density since |T|<=L/((1-theta)v_*) by (4). Prefactors and C are uniform over the specified tree, heights, signs and residues, with the fixed M,theta,eta,B,G. Additional occurrences of some prime labels elsewhere in the complete unselected history are not excluded by this theorem. The injection is for the selected vertices and the declared multiplicities at their own parent, not for the entire history forest.

### Fixed procedure at a single vertex

Write v=v_z and X=exp(v), and let d be the product of its already selected, distinct child primes. If z is a selected leaf instead take d=ell_*^2 for one fixed prime ell_*>3 coprime to M, so it too is forced nonterminal. There is no need for the leaf's fixed auxiliary factor to be another selected vertex. For internal nodes,

        log d=sum log p_w <= sum v_w + deg(z) log2
                          <= (theta+O(1/v_*))v.

Indeed deg(z) v_*<=theta v. For leaves d is a fixed integer. Choose a fixed theta' strictly between theta and 1/2 to cover all large v. For each internal d, d/phi(d) is bounded uniformly (even 1+o(1)) since d has at most O(L/v_*) distinct high prime factors, each >exp(v_*). The fixed leaf pin likewise has bounded ratio.

There is a necessary residue detail: if R_z=2 mod a prime of M, the remaining cofactor is not a unit at this prime unless an appropriate forced small factor is taken out. Treat this exactly rather than presuming independent unit states for all factors. Write M=prod ell^a_ell and let j_ell=min(a_ell,v_ell(R_z-2)), interpreted by any representative of R_z modulo M. For j_ell<a_ell the valuation of R_z-2 is already exact; for j_ell=a_ell choose a lift modulo ell^(a_ell+1) with exact valuation a_ell. Thus choose R'_z modulo M rad(M), represented by a unit, with

                   v_ell(R'_z-2)=j_ell  at all ell|M,
                b_0=prod_(ell|M) ell^j_ell.

The local b_0 is a fixed bounded integer (dividing M) determined by the requested state. Impose the true conditions p=epsilon_z mod6, p=2epsilon_z mod d, and p=epsilon_z R'_z mod M rad(M). They are compatible reduced residue conditions by CRT, since all selected child primes exceed M and the leaf pin ell_* is coprime to M. On this progression,

                 D(p)=d b_0 a, (a,M)=1,
                 v_ell(D(p))=j_ell for ell|M.                      (7)

The cofactor a is an actual integer in a fixed ratio interval of size comparable to X/(d b_0), of positive polynomial height. Demand that a be Y_z=v^B-rough. For every small squarefree s composed of primes <=Y_z outside 6M, s|a imposes the additional genuine pin modulus d s with the same class 2epsilon_z. If s shares a prime of d the AP main ratio is the exact phi(d)/phi(ds). The primes of M have already been excluded from a by (7), so they are not independently sieved. The count follows by the same exact small-prime Bonferroni argument of R74 lead/R76 in strict sub-half GRH, now in the fixed additional modulus 6 M rad(M). For example orders O((log v)^2) for the small divisor sieve have total e and term counts X^o(1), while log d<=theta' v; the summed square-root error is power-small. The Euler density of the rough cofactor is bounded above and below by fixed multiples of 1/log Y_z, since the omitted M factors are fixed and the changed ratios at primes dividing d only improve this within bounded constants. Thus uniformly in the actual fixed d and state,

   # actual admissible p in this dyad with (7), a Y_zrough
                       >= c_M X/(v phi(d) logY_z).                 (8)

The analogous elementary upper (or the same GRH comparison) is O_M of this scale.

The raw positive absolute literal-charge bound of R74, applied with modulus d b_0 and the rough condition on a, has upper

       sum A(a)^2 << X v/(v logY_z phi(d b_0)),
       A(a)=sum_q v_q(a)|G(q)|,

before any further sign or M restriction. The rough upper applies since Y_z/(v log Y_z)->infinity (B>1) and logY_z is below any fixed positive power of v. Its uniform modulus bound holds by the fixed exponent slack and d b_0/phi(d b_0) bounded. Dropping the fixed extra residue restriction only enlarges the upper; it costs a fixed M constant relative to (8). Also phi(d b_0)>=phi(d) phi(b_0), so the raw moment is bounded by a constant times v times the scale in (8). Choose a large fixed T0 such that A(a)<=T0 sqrt(v) retains at least a fixed half of the lower. The other known local part b_0 contributes bounded |G(b_0)|. At a selected leaf the fixed d=ell_*^2 also contributes bounded |G(d)|.

We may discard any polynomial-in-L set of prescribed forbidden labels as choices of p. We may also ensure no already selected child label or other already selected label of the chosen child embeddings divides a. For a high label t>exp(v_*) the raw number with t|a is at most O(X/(d t)) when such a large factor is possible at all, simply by counting literal residual multiples (the fixed b_0 only changes constants). Its ratio to (8) is O_M(v logY_z/t). There are at most |T|=O(L/v_*) such labels in the chosen subtrees, so this total is negligible uniformly. This makes every designated multiplicity exactly one at this parent, including when other selected labels are checked (b_0 has no high label). We do not need an estimate for recursively unselected descendants to get the promised selected-tree injection. The pure parent count after these deletions and the good-charge condition is still at least c'_M X/(v phi(d) logY_z). Finally, D(p) is genuinely composite: an internal vertex has at least one selected child and a has positive polynomial height, hence a>1; at a leaf the auxiliary square factor already suffices. Thus no chosen vertex is terminal. This is an actual prime construction, not a relaxed integer construction followed by an unproved primality test.

### Counting the same actual tree realizations

Use induction on the given finite subtree. Let n_z be its number of selected vertices and N=|T|. Establish uniformly over any forbidden set F of at most N-n_z labels the existence of at least

                  (exp v_z/v_z) exp(-C(2n_z-1)H)                 (9)

genuine choices of the prime at z with an injectively labelled selected subtree avoiding F and meeting all the preceding conditions. The same fixed C works for every node. The leaf case uses the fixed square pin just proved; the inverse-logY loss and exclusion of at most N labels are paid by exp(-CH), since v_z>=v_* and N is polynomial in L.

For an internal node z, choose its children's genuine prime roots successively. For each chosen root use one designated good embedding (e.g. least such finite selected tuple); exclude all selected labels of these earlier child embeddings in subsequent choices, as well as F. When choosing any child w, the total forbidden budget plus n_w is <=N, by n_z=1+sum n_w and the disjoint chosen prefixes. Thus (9) applies with its stated uniformity. Distinct ordered root tuples of children are counted once by this sequential procedure. The resulting weighted sum of 1/phi(d) over these child tuples is at least

             prod_(w child) [(c/v_w) exp(-C(2n_w-1)H)],

because each choice in its genuine dyad has weight 1/p_w>=1/(2 exp v_w), and phi(d)<=d. This multiplication is a sequential uniform **conditional count**, not an independence claim for separate random parent events. For each such actual tuple use the parent bound (8) after good-charge and direct-label deletions. A given eventual prime parent p permits at most (C_4 v/v_*)^deg(z) of the ordered candidate tuples: its actual D(p) has at most O(v/v_*) distinct prime factors >=exp(v_*), and the tuple designates one for each child. No unobserved embedding multiplicity from the earlier choices is being counted, since an embedding was fixed at each prefix. Thus, dividing the summed genuine prime incidences by this upper, the relative count at the parent is at least

       exp(-C sum_(w child)(2n_w-1)H - C_5(1+deg(z))H).

Here v<=L, all factors v_w, logY_z, relative parent constants and the displayed tuple multiplicity cost only the indicated fixed multiple of H per node/child. Choose C>=C_5 globally. Since

              2n_z-1 - sum_(w child)(2n_w-1)=1+deg(z),

this proves (9). At root F empty, this gives (5) with a possibly larger fixed constant. Each counted prime has one selected tree with globally distinct *selected* labels; no inference of entire disjoint residual forests was made. For pure existence one could alternatively construct vertices in nondecreasing height order, forbidding earlier selected labels in the direct remaining factor at each step. A later vertex cannot be a prime divisor of an earlier actual composite neighbor if its assigned height is at least the earlier height, since the earlier's greatest possible prime child is at most one fifth of its neighbor. This latter construction is not needed by the counting argument.

Finally at an internal vertex (3) and additive G give

              G(p_z)=sum_(w child)G(p_w)+G(b_0)+G(a)+O(1).

At a leaf the formula has the fixed square d and no selected child sum. Summing over the actual selected tree telescopes, and all remaining terms are bounded in absolute value by C sqrt(v_z) (including the bounded fixed factors). The log-height budget implies sum_T v_z<=L/(1-theta) and the asserted (6). For example with fixed arity b and common child log fraction gamma<min(1/(2b),1/b^2), any prescribed sign/residue pattern up to depth D with gamma^D L>=L^eta can be realized already at |G(p)|=O(sqrt L), since sum b^j sqrt(gamma^j L)=O(sqrt L). Such a tree may have growing depth and width; it does not need anomalous parent charges to display arbitrary projected-state words.

## 4. Capacity and rate: why the endpoint-return issue is different

The theorem demonstrates a positive analogy to the relaxed Collatz finite-state/control picture that preserves real primes: every prescribed tree of residue states and continuously allowed **contracting log-height** coordinates within (4) has a large genuine lift. No special obstruction on those finite states can force a new terminal as a necessary consequence; all the selected vertices in the lift are already nonterminal, including the selected boundary. In the signed quotient one can prescribe any word, including a repetition of the starting residue; the actual descendant labels along the word are strictly decreasing. An equality of two projected endpoint states is therefore not an equality of endpoints in the true graph. Under finite E this remains a compatible configuration of high nonterminal primes using already existing terminal subhistories lower down. The construction does not assume finiteness of E or prove a contradiction to it, and does not forbid other twin pairs elsewhere.

There are two concrete numerical prices. First, for a fixed tuple of genuine children at one node, the actual root count (8) has relative density of order 1/(phi(d) log Y_z) in its prime dyad. The logarithm of its cost is sum log p_w + O(log logY_z) up to bounded singular factors. Coverage of residue states by open intervals is not a mechanism to recover that price. The actual subpower supply (5) comes instead from summing many possible actual d products by their harmonic mass and paying the descendant-factor multiplicities. R75's exact marked-set law, and R76's strict sub-half power-precision extension, accomplish that more sharply for specified low marked palettes; they need the same actual prime comparison rather than a finite-state mask alone. In particular R76 yields exact factorial odds masses for growing mark counts, which contain the genuine entropy term m log m; finite state reachability does not delete it.

Second, in a selected complete depth-D branching part satisfying (4), the total bottom assigned log-height is <=theta^D L. An arbitrary bounded per-log-height leaf charge has total absolute bottom contribution O(theta^D L). The other selected levels with normal absolute residual charges cost at most O(L/sqrt(v_*)). Thus as D grows and v_* grows, the apparent richness of arbitrarily prescribed terminal-color **states** and logarithmic ratios is compatible with a vanishing fractional signed cost from the selected boundary. A fixed-linear pressure excess would require additional actual rare charge, or a very different height-retaining branch geometry with its prime-supply comparison; this is not forced by the constructed tree. In the Collatz papers the exact affine relation (1) or (2), the preserved divisibility and the finite induction directly certify the prescribed integer endpoints with no primality predicate. The analogue of that last exact-endpoint step for the genuine prime-history return would still have to generate prime endpoints (a two-prime correlation), not merely close a residue cycle. None of the finite-CRT closure, the log-height tree supply (5), or the exact rare mark law certifies such a new return. The proof here isolates a rigorous positive shadowing theorem and its quantitative cost, without a claim of ordinary Collatz, twin-prime infinitude, or an independently verified large external Lean proof.
