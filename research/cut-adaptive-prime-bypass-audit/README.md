# Independent audit: forward obstruction and cut-adaptive prime bypass
2026-12-02 JST. Parent 7a0d97ef0ab5b2be8cb6c135856fe16bc93579a5 (policy-freedom-and-closure-alpha-half). New independent branch. Standard unconditional sieve inputs, paper-level proofs; no Lean verification, literature priority search, or proof of twin infinitude. No new conjectural input. This note supersedes the earlier *recommended continuation*, not the valid local inequalities. Earlier research branches unchanged.

## 1. Independent audit: the forward obstruction is real and applies to ALL first choices

Use the earlier notation X=6 floor(w²/48), L=log X, p(x)=min(lpf(x−1),lpf(x+1)), e(q)=±1 according to q≡±1 mod6, d(q)=q−e(q). Old alpha=1/2 graph: q prime 5≤q≤w, q|x²−1, q≤p(x)². Fixed low cutoff U, P=6 product_{5≤r≤U} r, T=X^δ, sufficiently small fixed δ>0. The old two-mark cohort has p(x)≥X^(3δ), at least two distinct allowed high exits, and size ≫X/L² in a macroscopic interval, or ≫w/L² uniformly in each length-w interval considered there. Protected private triples delete at most O(X (log L)^C/L⁴) origins globally. These statements use the CRT lower fundamental lemma and mixed upper sieve of the parent §§2–4; their polynomial product room, bounded multiplicity, and exclusion of equal-source resonance check out.

For any allowed first high q≥T (not only the two designated marks), after its firing and any low relay, the resulting position has
    y=x−d(q)−l, 0≤l<P, l∈6Z.
This follows from the exact low block barrier, even when the relay is not greedy. The origin is low-terminal (p(x)>U), so every nonempty restricted trajectory starts with a high move. Near-cut sample x≥J+2w ensures y>J and y positive macroscopic. To continue with a high q'≥T, p(y)≥sqrt(T) is necessary. A true terminal p(y)>w also satisfies this condition. For fixed q,l, sign of x mod q, x belongs to a progression mod6q. Sieve x±1 and y±1 by primes up to X^η, fixed η<δ/2 sufficiently small. All four roots are distinct except primes dividing A(A−2)(A+2) for A=d(q)+l≠0, A∈6Z. The collision factor is at most (log L)^C. Progression length ≳X/w≍√X, allowing a fixed small polynomial sieve level. Upper bound per q,l:
    O(X (log L)^C/(q L⁴)).
Sum over all high primes q∈[T,w] (bounded reciprocal sum) and the fixed number of l's. The number of origins admitting ANY high-after-low continuation or genuine stop after first high is
    E_forward ≪_U,δ X (log L)^C/L⁴ = o(X/L²).          (A)
This does not condition on any arbitrary adaptive weight. It is an existential witness count over all legal first labels and even relaxed low displacements, stronger than counting one fixed branch. Every other two-mark origin, even protected ones, must end each maximal low-only continuation at a position with U<p(y)<sqrt(T): neither a true terminal nor eligible for a high edge. The least prime p(y) itself is a genuine medium edge in the full graph. For the old near-cut sample, average E_forward in J+[2w,3w] is O(w (log L)^C/L⁴), because each origin belongs to O(w) windows. Simultaneous Markov with old capacity/private estimates gives the same conclusion on suitable cuts. It is not a uniform relative statement for every rare, adaptively selected cut.

Thus increasing high depth k in the low/high graph cannot supply complete terminal paths for 1−o(1) of the targeted cohort. The parent W bound, private protection, exact low relay barrier, and restricted V_k upper bound remain valid (within their stated hypotheses); the combination does not support the old proposed main research route. In particular the parent final target “medium-gateway control” would require most of the cohort to use precisely the omitted mechanism; it is not a small correction to an otherwise nearly complete proof. The finite parent controls had no fully private near-cut candidates, consistent with the absence of evidence for the full mechanism. No contradiction with the parent theorem (10), which was only restricted reachability.

## 2. Cut first, then choose primes: do not pay for irrelevant crossing edges

Retain X,w as above. For all prime q≤w dividing x²−1, d(q) is nondecreasing with q (twin adjacent labels may give equal displacement). Thus p(x) gives the shortest jump. True terminal iff p(x)>w, in which case x±1 are prime since X+1<w². We stop at true terminals, not at artificial missing-band roots.

Fix a lattice cut J∈I=[X/4,X/3]∩6Z. Define the **forced crossing sources**
    C_J={x>J : p(x)≤w, x−d(p(x))≤J}.
These are precisely the nonterminals with no prime-labelled internal edge even if EVERY q≤w is allowed, irrespective of p(x)². At other nonterminals the shortest edge is internal, and any crossing label can be omitted. Only the least label need be allowed to cross at C_J (or stop there). Therefore
    |C_J| = K_greedy(J) ≤ K_src,alpha=1/2(J) ≤ K_label,alpha=1/2(J).
Use the old W_alpha≪Xw/log³w and exact cut incidence Σ_J K_label=W_alpha/6. The average |C_J| is O(w/L³). This is a direct re-use of the total edge-length estimate. The total length of the unrestricted all-prime graph, if allowed to cross everywhere, is instead Θ(Xw/log w): per q there are X/(3q)+O(1) sources, d(q)=q+O(1), prime-counting estimates. The cut-adapted construction avoids that log²w cost. No claim that the old W bounds all newly allowed interior edges. We keep the original stopping implication because no genuine nonterminal away from C_J lacks an internal edge.

More precisely, on D_J=(J,X]∩6Z one may allow every internal q≤w, stop at C_J and true terminals, and discard all other crossing edges. This is a larger set of interior choices than before, with smaller crossing token inventory. With C_J as stop tokens, a vertex-disjoint stopping flow >|C_J| implies a twin. Compared with the old absorbing *any*-crossing-source convention, the stop set itself changes; full-flow monotonicity is not automatic. This is a cut-dependent graph, not the clock-driven A166944 MIN map. A global fixed alpha, fixed band partition, or private blocks are unnecessary.

## 3. Local bypass and a new full-path separator (not a restricted-depth closure)

Let 0<γ<β<1/2, γ<1/4, fixed (e.g. β=1/8, γ=1/16). Use H=X^β, B=X^γ solely as analytic parameters; they do not restrict the labels of a completed trajectory. Let 0≤R≤L^a for fixed 0≤a<1/2, allow R=0. Define a forbidden region A_J consisting of the entire bottom strip (J,J+H] and all lattice vertices of D_J within distance R of any high forced crossing source x∈C_J with x>J+H. In particular A_J contains all C_J. R may cover the old short relay neighborhoods or fixed low blocks, but the construction does not need any periodicity or private-block property. For large X,
    A_J ⊂ (J,J+w+1+R],
    p(x)≥x−J−1>H−1 for each high forced crossing source.
Some true terminals may be in A_J; removing them does not invalidate a witness found outside.

For v∈D_J\A_J with p(v)≤w the least edge is internal. Let g(v)=v−d(p(v)). Define the **small-bypass failure set**
    G_small(J) = {v outside A_J, p(v)≤w : g(v)∈A_J
         and there is NO q≤B prime dividing v²−1
             with v−d(q)∈D_J\A_J}.
Define also G_free(J) as nonterminals outside A_J having no internal destination outside A_J for any q≤w. Then G_free⊆G_small. No fixed alpha is imposed in the free graph. A nonterminal outside A_J∪G_small has a safe continuation: use the least label if g(v) outside A_J, otherwise choose a safe alternative q≤B. This is a local choice, not a required greedy trajectory. Arbitrary extra safe labels may be retained.

Two useful graphs:
- Free: all internal q≤w with both endpoints outside A_J, stops at G_free and true terminals.
- Hybrid: keep every old alpha=1/2 edge with both endpoints outside A_J; at the vertices whose least edge enters A_J, add all safe q≤B, even if q>p(v)². Stops at G_hybrid (its nonterminal sinks) and true terminals. G_free⊆G_hybrid⊆G_small. One can instead start from only the least edge as fallback; alpha is optional, not a hypothesis of the certificate.

In either graph all paths descend, every maximal path has an actual stop, and the only artificial stops are its explicitly bounded gate set. There are no medium-only pseudo-terminals. The nonterminal artificial stops are genuine vertices with available primes in the original graph, not asserted to be twins. Their source coordinates satisfy v≤J+2w+R+2 because the least edge lands in A_J. For any prescribed S⊂D_J\A_J (e.g. phase a=0 mod30 in J+[3w,4w]), let f_gate(S) be the maximum count of pairwise vertex-disjoint paths to the actual gate set or a true terminal in the chosen graph. Then
    f_gate(S)>|G_small| ⇒ a true terminal (hence a twin) above J.  (B)
Use the actual gate count for a sharper finite certificate. Equivalently, the AND closure of the gate set in the induced graph (add nonterminals with nonempty successor sets all in closure) omits some preselected x iff that x has an avoiding path to a genuine terminal. There is no depth or band restriction; under finitely many twins and all sufficiently large J, every x outside A_J must reach gates under every such policy. This follows directly from finiteness of the DAG, not from a conjectured avoidance law. For nonlocal S, one need not protect their entire ancestry or estimate any medium population.

This is a *different separator*, not an upper bound for the old full AND closure. By changing available interior moves and removing A_J we may change flow as well as capacity. We must not infer an unrestricted flow lower bound from the gate estimate.

### Total length is preserved even in a choice-rich hybrid

All added short alternatives are sourced at vertices with g(v)∈A_J, so there are only O(w+R) possible source positions. Added labelled length is at most
    O(w Σ_{q≤B} d(q)) = O(w B²/log B) = o(w²/L³)
since γ<1/4, w≍√X. This crude deterministic bound does not need distribution of these entry sources. Thus W_hybrid≤W_alpha+o(w²/L³)≪Xw/L³. More strongly, averaging original labelled length of edges sourced within J+[0,4w+R+2] over I gives O(w²/L³) by W_alpha, so a simultaneous good cut also has local hybrid labelled length O(w²/L³). One can add only one safe alternative per source if less length is desired; this is not required. This construction reuses the original length bound without imposing its source-roughness rule on the very edges needed for bypass. The free graph is an optional comparison with maximal flexibility; its internal total length is not controlled by W_alpha.

## 4. Main arithmetic estimate: improved capacity for ALL stopping approaches

The new unconditional estimate is
    average_{J∈I} |G_small(J)|
       ≪ H+B+R+1 + w (R+1)² (log L)^C / L⁴.          (C)
For fixed R this is O(w (log L)^C/L⁴); for R≤L^a, a<1/2, it is o(w/L³). All exponents and constants may depend on β,γ,a. Unlike the old locally-high-entered certificate, the inequality applies to a separator for every maximal path in the redesigned graph. We prove (C) below, including small labels and degenerate displacements; no arithmetic assumption on selected late histories is used.

Use the same standard mixed four-form upper sieve underlying local ingress protection (local-cut-certificates §10, parent §3). For a nonzero multiple-of-6 shift A of size O(w+R), the four affine forms z±1,z+A±1 are distinct; collisions mod ℓ only if ℓ divides Δ=A(A−2)(A+2). Choose a fixed small sieve cutoff z_s=X^η, η<min(β,γ) and sufficiently small for an upper fundamental lemma with level D=X^c, e.g. c=1/8. For a progression mod6q or6qr, q≤w, r≤B, q≠r, length ≫X^(1/2−γ) (constants from X≈w²/8). With fixed dimension≤4, bounded sieve-weight remainder O(D polylog X) is absorbed. On primes not dividing modulus, Δ, or an explicitly omitted small set, both pairs are rough, so the count is
    ≪ X (log L)^C/(q L⁴) or X (log L)^C/(qr L⁴).       (D)
To justify the singular-factor estimate, for ℓ≥5 the four distinct-root local factor is 1−4/ℓ>0; a collision or omitted prime increases it by at most 1+O(1/ℓ). For ℓ≤L², Mertens bounds the product by a power of log L. For ℓ>L² dividing nonzero Δ=O(X^O(1)), their number is O(L/log L), so their reciprocal sum is o(1). We may also omit any set of O(R+1) primes: its part below L² has the same bound, its part above L² has sum O((R+1)/L²)=o(1). In particular q,r and primes in a bounded-length window of displacements can be omitted even when q is small. This is essential; do not apply a sieve as if all q,r were above its cutoff. An impossible residue only lowers the count. Restrict to macroscopic coordinates for x,v; for v involved in gates this is automatic. Integer rounding is uniform and harmless.

Partition gates according to their least edge q=p(v), y=v−d(q).

(i) Near the strip: if v−J≤H+B+R+2 there are O(H+B+R+1) possible vertices per J. Also, if y∈(J,J+H], the mean count is O(H+1): each real least edge's landing lies in the strip for O(H/6+1) cut positions, and there are at most X/6 least edges. This treats all entries into the bottom strip without any sieve.

(ii) Otherwise y is within R of some high forced crossing source x, y=x+t, t∈6Z, |t|≤R. Thus v=x+t+d(q), v≠x because v outside A_J. If q>B, both p(v)=q>B and p(x)>H−1 are large. The fixed q pin v≡±1 mod q and (D) bound these witness pairs. This is exactly the previous mixed local ingress protection mechanism, now with thresholds set by the cut. Equivalently its earlier bound with polynomial T=B is ≪w(R+1)(log L)^C/L⁴ after averaging. No need to estimate downstream high transitions.

(iii) If q≤B and there is no prime r≤B dividing v²−1 with |d(r)−d(q)|>2R, every prime factor of v±1 up to B is in the exceptional set
    E(q,R)={r prime≤B: |d(r)−d(q)|≤2R}.
Its cardinality is O(R+1), because d(r)=r±1. This includes equal-displacement twin labels and q itself. Hence v±1 are rough at z_s apart from this set, and x±1 are rough at z_s. Use (D) with progression mod6q, omitting E(q,R); the loss is only a power of log L as shown above. This is the new case of **lack of a distinct local alternative**, not a roughness condition imposed on all incoming sources. For R=0 at most two labels have equal displacement. Sum over q≤B and t. Together (ii),(iii) yield O(X(R+1)(log L)^C/L⁴) arithmetic witnesses, absorbing Σ_{5≤q≤w}1/q=O(log L).

(iv) In the remaining case choose one such r≤B with |d(r)−d(q)|>2R. Since v is beyond the near-strip range, r's landing y'=v−d(r) is internal and above J+H. Since v∈G_small, y' must be in A_J, so within R of another high forced crossing source x'. The two landing sites differ by more than 2R, hence x'≠x. Write y'=x'+t', |t'|≤R. Then
    x'=x+d(q)−d(r)+t−t' ≠ x,
    q|v²−1, r|v²−1, q≠r.
For fixed q,r,t,t', and two source signs, CRT gives a class modulo6qr. The four forms are now x±1,x'±1, both rough since both are high forced sources; v itself may have a tiny p(v). Apply (D) with q,r possibly small and omitted. This bounds **competing exits hitting distinct dangerous neighborhoods**, not all medium edges or all high incoming. Product room holds q r≤wB and we explicitly exclude same-source and same-displacement degeneracy. Sum q,r and offsets; reciprocal prime sums are O(log L), giving O(X(R+1)² (log L)^C/L⁴) witnesses. This bound even counts gates with at least one colliding alternative, so no independence assumption about multiple alternatives is needed.

To transfer (ii)–(iv) to cuts, each high seed witness x has p(x)≤w and hence is a forced crossing source for at most (w+1)/6 cut positions. The other seed restriction on x' need not be retained when transferring the upper bound, except its roughness and distinctness in the arithmetic sieve. Multiply by O(w/X) for the mean over |I|≍X. Counting witnesses rather than distinct v only overcounts. Together with (i) this proves (C).

## 5. Simultaneous capacity certificate and what it does / does not prove

All the estimates are averages over I of nonnegative quantities. Markov and a sufficiently large fixed multiplier give a positive fraction of cuts with all:
    K_label,alpha=1/2 = O(w/L³),
    |C_J| ≤ K_label,alpha=1/2,
    |G_small| = O(H+B+R+1+w(R+1)² (log L)^C/L⁴),
    local W_hybrid = O(w²/L³).
The previous mixed protection of high forced crossing source neighborhoods can be imposed at the same cuts; it follows from (ii) even without the no-alternative condition. For R fixed the new full-path gate scale is smaller by a nearly full log factor than the old a priori source scale. For R=L^a, 0<a<1/2, the gain is L^(1−2a)/(log L)^C. For instance with R=0, a lower bound f_gate(S)≫w/L^(3+ε), any fixed 0<ε<1, on unbounded such cuts would suffice; the earlier capacity threshold required order w/L³. This is not a claim that such a flow lower bound is proved or that the actual |C_J| must be of its upper-bound order. In finite controls |G|>|C_J| sometimes; no pointwise improvement.

The new arithmetic problem is localized to the explicit gate set and a fixed preselected sample. One may seek a selected-path avoidance certificate or a vertex separator lower bound in the hybrid/free graph, exploiting that distant artificial stops have either a rough seed plus a nearly rough source (one marked factor/window excepted), or two distinct rough seed witnesses. There is no condition that paths avoid medium labels, have few high firings, contain private blocks, or end by a high entrance. In fact medium labels are part of the bypass options. A safe graph can still have a large basin into a few gates; (C) is a capacity upper bound, not a bound on its full AND closure. No proof of f_gate>|G| on an unbounded sequence, of an unbounded gate-free cut, or of a preselected start outside the gate AND closure is obtained. Repeatedly deleting gates does not automatically improve capacity: the new gates need not be rough, and product room for several marked primes may fail. A further deletion would need a new mixed witness estimate, not an iteration by analogy. An abstract many-to-one decreasing DAG is enough to refute “small gate set implies many full stops”; it is not asserted to satisfy arithmetic prime constraints.

## 6. Alternate freedom principle: choice of old repair ENDPOINTS in prime insertion

This is independent of §2–5 and the old fixed U/T split. Let q be prime, P_<q=6 product_{5≤r<q}r. Work in the periodic low graph using every prime r<q, or in sufficiently large positive lifts so no boundary at zero matters. Low paths stay in their P_<q block. At an old terminal s, q-bad lifts have s≡σ∈{1,−1} mod q. Fire q once; from s−d(q) take any actual old-low repair until an old terminal y. Write the set of displacements
    D(s)={s−y : y an old terminal reachable after the q firing and a low repair}.
It is independent of the q-lift of s because the low graph is P_<q-periodic and all paths translate. It need not be singleton; compute exactly by union of root sets. At that old terminal q remains eligible iff
    s−Δ≡±1 (mod q) ⇔ Δ∈{0,2σ} (mod q).
Therefore a second stage-q firing is **unavoidable under every old repair choice** iff D(s) mod q ⊂ {0,2σ}. The exact fraction of q lifts with a forced repeat is
    [1_{D⊂{0,2}} + 1_{D⊂{0,−2}}]/q.                   (E)
Sets in (E) are modulo q. For a fixed old greedy repair this is the singleton special case of the old 2/q lift. If D has ≥3 residues, or two with difference not 0,±2 mod q, both bad lifts have a q-good old endpoint. In particular two distinct reachable old terminals at distance 6≤distance<q−2 suffice, since their distance is a multiple of6. If D has two residues of which one is not 0 and they are not contained in either pair, the formula also gives zero. Equal-displacement labels do not produce extra endpoints. This is a concrete use of choice rather than classifying the old repair primes.

(E) eliminates repeats, not large first repairs. For each σ define the minimum SAFE displacement Δ_min among D with residue outside {0,2σ}, infinity when none. The relevant stage cost is this minimum, not the greedy displacement and not the whole old repair distribution. Even when (E) gives zero, Δ_min may be large. If on an actual critical-slab start all necessary stages q≤w have Δ_min<2q, total staged drift is bounded by 2Σ_{q≤w}q=O(w²/log w)=o(X), so from a macroscopic start a positive true terminal survives; old q-good roots remain free of primes ≤q after each stage. The weak sufficient condition is a single start admitting such bounded-cost stage repairs (or total chosen displacement < starting coordinate), not a uniform bound on all repairs. This is a valid alternate certificate; existence on an unbounded physical slab not proved. Entire P_<q periods can greatly exceed X, so (E) cannot be used as an independent probability at actual adaptive later stages. A safe repair may be longer than an unsafe greedy repair; repeated-firing reduction does not by itself give total displacement saving. This is a useful modification of the record-greedy stage hazard route, not proof that stage control is easier than §4.

## 7. Mathematical comparison and research priority

- Fixed U/T private fork route: (A) shows the selected cohort almost always needs medium after the FIRST high. A global medium estimate would have to handle most of this cohort, as well as later collisions; the old V_k bound no longer pays this cost. It is not a privileged residual over other unsolved dense-support problems. Do not continue by only increasing k or assume medium is a rare exception.
- Original single-cut route: W_alpha and |C_J| ≪w/L³ remain useful. The earlier local-high-entry certificate could compare distinct locally-high-entered stopped types with an exceptional count O(w (log L)^C/L⁴) (for polynomial threshold, fixed radius); it did not count stopped types with small/medium final approaches. The new separator has the same improved order **for all approaches under the redesigned graph**, because we can bypass entries instead of requiring a high-entry subset. It preserves a local length bound in the hybrid. It is a genuine weaker numerical capacity target but not a logical dominance theorem: graph/sinks change, and a new flow lower bound is still needed. Prefer this new local capacity certificate over accepting full-medium control in the old private-fork route.
- Unrestricted alpha=0 everywhere including crossing: W rises to Θ(Xw/log w), losing two log factors. The cut-first construction obtains the freedom where it matters without that cost. No need to tune alpha(w) or preserve a fixed alpha.
- Record minima / finite-root noncoverage (record-greedy-basins): M(w) below next-prime square, or a single safe stage trajectory of total drift o(X), has no need for a global flow bound. (E) exploits choice in this route and can weaken exact repeat hazards, but the physical-slab selection and large safe repair remain. Cannot rank it strictly below the cut route. Direct-zero chronological route requires separate clock-phase arithmetic, can exploit a one-root witness rather than population rank; no implication from new graph certificate to its converse or original MIN theorem.
- Existing local fresh-path displacement deficit can still be pursued on the hybrid where the edge-length estimate survives; extra short bypass edges cost o(w²/L³) per cut in the relevant slab. No general repeat or ancestor-mass theorem required in this note.

Suggested next concrete experiments/proofs: on cuts selected by gate count and W alone, compare free/hybrid/local-patch policies from predetermined phase sets, not selected twins; seek a lower bound on distinct gate-or-terminal stops in the graph with only one-step local bypass, or arithmetic noncoverage of the actual structured gate set. A more ambitious second trap deletion would require independent sieve of its witness types, with explicit CRT modulus room and handling of seed coincidences. In parallel, test safe displacement rather than repeat alone in the stage route. These are separate sufficiency directions. There is no known unconditional comparison of their ultimate difficulty; both full criteria remain open. No unproved estimates of all medium primes are adopted.

## 8. Exact finite audits (actually executed)

Three scripts plus their JSON outputs in this directory, run via node audit.mjs, node hybrid-audit.mjs, node stage-audit.mjs (V8 execution). All labels derived from actual prime factors or exact finite phase conditions. These controls test combinatorics/arithmetic witnesses, not the asymptotic sieve constants. Practical H,B,R do not realize the limiting exponents. The small fixed U/T forward experiment reuses practical bands of the parent and counts ANY high continuation reachable after low relay, or true stop.

### 8.1 Forward obstruction finite control

|w|two-mark origins (far phase sample)|all first high choices blocked after low relay|private origins|private blocked|
|---:|---:|---:|---:|---:|
|101|2|0|0|0|
|401|7|1|0|0|
|1009|8|0|0|0|
|2003|80|32|3|1|
|4001|250|87|4|4|

Largest four protected origins all blocked, even considering every initial high label and all low paths. This is a finite confirmation of the mechanism, not the 1−o(1) estimate. The far practical sample is [2X/3,3X/4], not the theoretical near-cut interval.

### 8.2 Cut-adapted full flow and gate test (singleton trap, H=R=0)

Same cuts J as parent, predetermined new sample J+[3w,4w], phase0 mod30. This differs from parent [2w,3w]; compare three graph choices on identical samples here. H=0 is an exact finite diagnostic, not the H=X^β asymptotic proof (which needs bottom strip).

|w|J|old any-crossing sources|forced sources C_J|G_free|n S|old alpha flow|free flow|gate flow|
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|101|342|1|1|1|3|3|3|3|
|401|5466|3|1|0|13|11|12|12|
|1009|32772|5|1|2|33|17|28|28|
|2003|144954|11|2|2|66|36|64|64|
|4001|562572|20|1|0|133|53|126|126|

All samples have a genuine terminal reachable at these finite scales; no inference of an unbounded sequence. All max flows checked by vertex splitting, residual reachability, and original min-cut capacity equality. Gate reachability checked by ascending DAG recursion; no missing-band pseudo-terminals. In largest case f_free=126, more than double old 53 on same sample; original labelled cut capacity21, old sources20, forced1, gate0. Every maximal safe path outside trap must then end genuinely. This illustrates an exact local witness without enumerating chosen terminal positions in advance; of course terminal data were used in finite verification.

**Strict freedom example** w=4001, J=562572. v=562848 has v−1=61·9227, v+1=7·80407. Least q=7 leads to x=562842, the forced crossing source, p(x)=281 (x+1=281·2003, x−1 prime). q=61 leads to 562788>J outside singleton trap, but q=61>7²; old α=1/2 does not permit it. The sole added hybrid edge at H=0,B=500 has length60, compared with base labelled local length651432; hybrid G=0, all133 sampled starts reach genuine terminals. Positive H practical controls (H=60,B=30) have G_small=5, G_free=4, hybrid5, so finite reduction is not uniform. The hybrid script also verifies G_free⊆G_hybrid⊆G_small and deterministic added-length inequality in all fifteen controls, R=0 or6.

Sampled 18/65 cuts per scale (equally spaced, selection by gate count only, no terminal data). Singleton trap mean C vs G_free: (1.333,1.278),(2.015,1.615),(2.938,2.385),(3.692,2.646),(5.308,3.492). G>C counterexamples in all scales, e.g. w2003 J129942 C=2, G=5, v129954 q5,7 both to129948 while q47,79 cross J. At w101 J360 C=1, G=2. Thus no general pointwise monotonicity or guaranteed numerical reduction. At w4001 sampled best J513276 C=4, G=1. At w1009 sampled best J38604 C=G=0 (already a zero-crossing witness). Gate cap C requires H polynomial (and B smaller), not demonstrated asymptotically by H=0 diagnostics.

### 8.3 Choice-aware stage residue audit

Complete periods for q=7,11,13,17,19; dynamic programming over old low graph gives reachable displacement residues mod q and minimum displacement per residue, and independent Boolean recursion on the entire enlarged P_<q*q period confirms all q-bad lift outcomes (47,826 comparisons). Old roots include phase0 interpreted at positive translates. Results:
|q|P_<q|old roots|greedy repeat bad lifts|forced repeat with choices|greedy shift≥2q−2|no safe shift<2q−2|
|---:|---:|---:|---:|---:|---:|---:|
|7|30|3|2|2|4|4|
|11|210|15|0|0|6|6|
|13|2310|135|6|6|102|102|
|17|30030|1485|103|59|894|878|
|19|510510|22275|1439|641|17562|17162|

At q19 phase108, σ=−1, greedy shift36 repeats, safe shift48 exists, displacement residues {9,10,17}. Greedy repeat reduction 55.5% at q19, but long/failed repair count improves only 400 of 17562, emphasizing the distinct cost obstacle. No forced-both-sign phase observed in these controls; the formula permits it if all offsets vanish mod q. Full periods are not physical-slab estimates. This validates the exact stage formula and negative cost comparison without a priority claim.

## Sources and preservation

- Parent fixed-alpha paper and executable (7a0d97ef0ab5b2be8cb6c135856fe16bc93579a5): research/policy-freedom-and-closure-alpha-half/README.md, audit.mjs, near-cut-flow.mjs. Independently audited sections 1–6 and outputs.
- Prior local-cut-certificates §1, §8, §10 (08b14642dca5af514152f357e3f3bab1cd27782a): mixed four-form and phase ingress protection, local rank. New §4 explicitly extends the scope through alternative-source elimination; not a claim of arbitrary adaptive distribution.
- Record-greedy stage hazards (e3164b24d8fec19851b8eafca8e254532b24f3eb): research/record-greedy-basins/stage-hazards-and-pair-capacity.md and active lane. §6 gives set-valued repair version.
- Standard upper/lower sieve and prime harmonic estimates used as in pinned parent; no external literature priority search or new conditional hypotheses. Exact mathematics and finite evidence separated above.

The seven new files (this paper, three scripts, three outputs) are on research/cut-adaptive-prime-bypass-audit. Prior research is retained intact.
