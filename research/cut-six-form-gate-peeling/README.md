# R=0: six-form gate stratification, two-step peeling, and actual stop multiplicity
2026-12-02 JST. Independent continuation from b3a10d39512bf845158a4a998252559b226d9ac5 (cut-adaptive-prime-bypass-audit). All earlier branches retained. Standard unconditional fixed-dimensional upper/lower fundamental lemmas, Mertens/Chebyshev, CRT, and (only in §7.3) Dirichlet's theorem on primes in APs. Paper mathematics, not Lean-verified or literature-priority checked. No claim of a proof of infinitely many twins.

Main results:
* User's six-form bound for >=2 DISTINCT short destinations is valid (with 5 omitted from the upper sieve, and the CRT room stated explicitly).
* All 0/1-short-destination gates can be removed simultaneously. New gate capacity is six-form in any strip h=X^κ, κ<1/2, and globally improves to w (log log X)^C/log^(22/5) X by treating the critical prime product separately and using product-sensitive sieve depth.
* A genuine lower bound on full stopped-path packing ≫h/log^6 X is constructed in a small polynomial strip by a six-form LOWER sieve, for a prescribed phase sample on a positive proportion of cuts. These paths terminate at actual artificial gates, proving the six-form capacity order cannot simply be improved by declaring two-exit gates negligible. The lower bound does not imply twins.
* Distinct reachable terminal types (shared prefixes allowed) are a strictly weaker sufficient target than vertex-disjoint packing. A fixed k can be made arbitrarily large: construct one origin with k distinct actual stopped outcomes by finite-prime branching and a 6k-form lower sieve. This does not give k above the growing capacity. Explicit full-graph finite tests include a single origin reaching 217 true-or-artificial stops on a cut with only 3 artificial stops.

## 1. Model and notation

X=6 floor(w²/48), L=log X, x in 6Z, 0<x≤X, p(x)=min(lpf(x−1),lpf(x+1)), e(q)=±1 according to q≡±1 mod6, d(q)=q−e(q). All labels are primes 5≤q≤w dividing x²−1. d is nondecreasing; distinct primes can give the same displacement only for the pair d−1,d+1. Positive full terminal iff p>w; since X+1<w², both neighbors then prime.

J∈I=[X/4,X/3]∩6Z, D_J=(J,X]∩6Z, C_J={v∈D_J:p(v)≤w, v−d(p(v))≤J}. All nonterminals outside C_J have an internal least edge g(v)=v−d(p(v)). Use R=0, H=X^β, B=X^γ, fixed 0<γ<β<1/2, γ<1/4. Trap A_J=(J,J+H]∩6Z ∪ C_J. (C_J in bottom strip need not be listed twice.) High seeds x∈A_J above J+H satisfy H−1<p(x)≤w. Original small-bypass envelope
    G(J)={v∈D_J\A_J:p(v)≤w, g(v)∈A_J,
          no q≤B dividing v²−1 with v−d(q)∈D_J\A_J}.
Actual free sinks other than true terminals are a subset of G. Hybrid graph (old α=1/2 edges within complement plus all safe q≤B at least-entry vertices) also has this property. This note counts the envelope, not only actual sinks. For a local strip D_{J,h}=(J,J+h]∩6Z, intersect all these sets with D_{J,h}; descent makes the restriction exact. No labels >h+1 can be internal in the strip. Assume h≫H+B and h≤w when using local estimates. We count distinct displacements
    k_B(v)=|{d(q): q≤B prime, q|v²−1}|,
including all short labels even if their landing would be outside the cut. At v>J+H+B+2 every such landing is internal and above the bottom strip. In particular if k_B=1 there are at most 2 distinct prime divisors ≤B of v²−1; if k_B=2 at most 4. Prime powers do not increase this number. k_B=0 means p(v)>B (or full terminal, excluded in G).

## 2. Independent six-form sieve verification

### 2.1 Uniform sieve input with bounded small-factor defects

Take t distinct lattice positions v+a_i, all a_i∈6Z, |a_i|≪w, t fixed. The 2t affine forms v+a_i±1 are pairwise distinct as integer forms: offsets between distinct positions are nonzero multiples of 6, never ±2. Let Δ be the product of all pairwise differences of their constants; Δ is a nonzero integer of magnitude X^O_t(1). For prime ℓ>2t not dividing Δ or the pinned modulus M, exactly 2t distinct residues are excluded. Omit all primes ≤2t (in particular ℓ=5 for six forms, since six distinct residues cannot occur mod5), and any explicitly excepted finitely many primes. The singular-factor increase is bounded by
    ∏_{ℓ|Δ or omitted, ℓ>2t}(1+C_t/ℓ) ≪ (log L)^C
for a fixed number of omitted primes: split at L², use Mertens below and O_t(L/log L) prime divisors above, whose reciprocal sum is o(1). Fixed modulus 6 is harmless. For a pinned AP mod M, with X/M≥X^ε, take a fixed small polynomial sieve level D=X^c, c<ε, and cutoff z=X^η, η small compared with c, γ, β. Standard upper sieve in dimension at most 2t has rounding O(D polylog D) from bounded weights and the squarefree remainder ≤(2t)^ω(d). This is absorbed even compared to X/(M L^(2t)). Thus upper count
    O_t(X (log L)^C/(M L^(2t))).                     (1)
Sieve only primes up to z, not all primes up to H or B; the necessary roughness supplies this test. No lower sieve used here.

We will also use the following explicit "defect" version. Each tested pair may have at most K distinct prime divisors below z, where K is fixed, instead of zero, and the primes are not known in advance. Let E be the union of these exceptions not already dividing M; |E|≤tK. For each r∈E choose one of the 2t forms which it divides and pin v mod r; omit r from the sieve. Distinct r are multiplied once; if a prime occurs in two pairs it is pinned once and extra conditions can be ignored for an upper bound. The new modulus is ≤M z^(tK); choose η small so polynomial room persists. For each pin selection apply (1). The sum over all exception sets and assignments costs at most
    Σ_{j≤tK}(2t Σ_{r≤z}1/r)^j ≪ (log L)^(tK).
Thus (1), with a larger C, holds for bounded-defect pairs. Incompatible CRT conditions only reduce the count. If exceptions are known from chosen displacement classes, it suffices to omit them, without summing. This proof avoids treating unknown exception primes as free omissions for an upper count.

### 2.2 Exactly two short destinations

Discard the O(H+B+1) vertices v≤J+H+B+2 per cut. Suppose v∈G has k_B(v)=2. Choose representative primes q,r≤B with d(q)≠d(r). Their landing sites x=v−d(q), y=v−d(r) are distinct high seeds; both p(x),p(y)>H−1. All small prime factors of v²−1 up to B belong to {d(q)±1,d(r)±1} (retain primes only), at most four. The six forms v±1,x±1,y±1 are therefore sieveable with at most four explicit omitted prime factors at v. CRT pins v≡±1 mod q, v≡±1 mod r, v≡0 mod6. Modulus 6qr≤6B². Both primes may be below the sieve cutoff and are explicitly omitted. The upper estimate for fixed q,r and signs is
    ≪ X (log L)^C/(qr L^6).
Sum the reciprocal prime weights (O(log L)^2), absorb constants into C. Each actual origin appears among the witnesses. If q,r give the same displacement they cannot serve as these representatives and would not give six distinct forms.

### 2.3 Three or more short destinations

Choose three representative primes q,r,s≤B with distinct d. All three landing sites are distinct high seeds. Sieve THEIR six forms, not v±1 (v may have arbitrarily many small factors). CRT pins at v give mod6qrs≤6B³. Since 3γ<1 (indeed γ<1/4 in parent), there is fixed polynomial room X/(6B³)≫X^(1−3γ). The same estimate, with denominator qrs, holds, sum the reciprocal weights. For both cases a vertex v can be a gate only if v≤J+2w+2, by the least edge into A_J; hence each witness v lies in O(w) cut windows. Alternatively use any high seed's crossing-cut length ≤w+1. Since |I|≍X,
    E_J |{v∈G:k_B(v)≥2}|
      ≪ H+B+1 + w (log L)^C/L^6.                    (2)
In D_{J,h} use O(h) windows instead and obtain
    ≪ H+B+1 + h (log L)^C/L^6.                      (3)
These are the requested bounds. No assumption that q,r,s all lie above z. No assumption of independence between the source and landing primality. No six-form bound for the entire original G follows from (2).

## 3. Exact structure of the remaining 0/1-short gates

For k_B=0, v is B-rough, and the least edge into A_J is the only fallback we need count. Outside strip entries, it gives a high seed x=v−d(p(v)), two rough pairs with one prime pin p(v). A four-form upper sieve suffices, with no reason for a third rough pair in this one-step witness.

For k_B=1, let q=p(v)≤B. All short labels have the same d(q), so the only possible small prime factors are q and the other prime at distance 2 giving that same displacement. These can divide the same side or opposite sides; do not assume exactly one label, no prime powers, or no other larger factors. The least landing x=v−d(q) is in A_J. If it is above the bottom strip it is rough. This gives two pairs, one with bounded prime defects. It is not justified to demand six distinct forms at this one step. Some such v have a larger safe edge and are not actual sinks of the free graph; others really are sinks relative to A_J.

Useful exact arithmetic for consecutive least-edge chains: if g=v−d(q) and q|v²−1, then g mod q lies in {0,±2}, never ±1 for q≥5. Hence the least label r at g, if present, is DIFFERENT from q. This remains true when two labels happen to share a displacement. Thus the two pins along a two-edge chain are coprime (except factor 6, already separated), with no repeated-label resonance. All three visited coordinates are distinct and differ by nonzero multiples of6.

## 4. Second trap: remove EVERY original 0/1-short gate

Let D0(J)={v∈G(J):k_B(v)≤1}, and A'_J=A_J∪D0(J). Use all internal prime edges outside A'_J, or keep the old α=1/2 edges there and add all safe q≤B at vertices whose least edge lands in A'_J. This is not truncating the prime alphabet: at a nonterminal outside A'_J, the least edge is still internal, and if it lands in A'_J a short alternative is retained when one exists. Thus every maximal path in the graph stops at a true terminal or in
    G'(J)={v∉A'_J:p(v)≤w, g(v)∈A'_J,
          no q≤B with v−d(q)∈D_J\A'_J and q|v²−1}.
This includes retained old k_B≥2 gates. Actual artificial stops are a subset, not necessarily equal to G'. Any new gate not previously in G with k_B≤1 must have its least landing in D0, since a least landing in A_J would have made it an old 0/1 gate (now deleted). The graph is a finite DAG and therefore has no unclassified pseudo-terminals. All paths may still use medium or large primes. A'_J is a forbidden set, not a sink inventory; no flow through removed vertices is allowed.

Every old D0 vertex lies within J+2w+2. Every new gate is within J+3w+3. Any fixed vertex can appear in O(w) such cut windows. Original W_alpha≪Xw/L³ retained for hybrid: added short edges sourced only where least edge enters A'_J, O(w) possible coordinates, total length O(w B²/log B)=o(w²/L³). The average local base labelled length in J+[0,4w] is O(w²/L³) by W; same holds simultaneously for hybrid. For local strip h, extra length O(h B²/log B)=o(hw/L³). The free graph with all internal labels need not satisfy W_alpha; only the hybrid claims this bound. The graph change can reduce actual rank and cannot be assumed monotone.

### 4.1 Near-bottom cases

If v≤J+H+B+2, O(H+B+1) vertices. If g(v) in the bottom strip, average O(H+1) by each fixed least landing appearing in O(H+1) cuts. If g(v)=u∈D0 with g(u) in bottom strip, average O((H+1)L): each such u can have at most O(L) incoming sources of any prime label ≤w, since q|u(u−2)(u+2), one source u+d(q) per label, and all three integers nonzero macroscopic. Count u by its fixed least landing and multiply by indegree. This is unconditional, includes long jumps into the near strip and avoids a false claim that all v in this case are near J. These errors are negligible compared with h/L^A or w/L^A for every fixed A when H is polynomial of smaller exponent.

### 4.2 New gates with >=2 short destinations

Outside near-bottom cases, each selected short landing lies above J+H and in A'_J. It is either a high seed (rough up to H−1), or an original 0/1 gate (at most 2 distinct small prime factors ≤B). With exactly two distinct short destinations, sieve the source (at most 4 known small factors) and both target pairs (at most 2 unknown small factors each). With at least three, sieve three target pairs (≤2 unknown each). The bounded-defect lemma §2.1 applies with fixed t=3, K at most4, choosing sufficiently small η so the extra exceptional-prime product leaves polynomial room; base modulus ≤6B³. All shifts distinct, nonzero, fixed by selected displacements. Thus global average ≪w(log L)^C/L^6 and local ≪h(log L)^C/L^6. Includes old retained multi gates; counting those separately using (2) or (3) also works.

### 4.3 New gates with 0 or 1 short destination: three-site chain

Except near-bottom cases and retained multi gates, take
    v --q=p(v)--> u∈D0 --r=p(u)--> x∈C_J, x>J+H.
Each of v,u has at most 2 small prime factors ≤B, and these exceptions are KNOWN from d(q),d(r) when the respective short degree is one; if q>B then v is B-rough (same for r,u). x is H−1-rough. Three positions v>u>x, with shifts multiples of6; six forms. q≠r by §3. Both pins are at different sites but after shift they are linear congruences for v modulo q and r; CRT mod6qr. Do not multiply two arbitrary large labels and automatically assert a polynomial AP: q,r can be of order w, so qr can be comparable to X.

In strip h=X^κ, fixed β<κ<1/2, both least edges internal (v,u outside original A_J), hence q,r≤h+1. Product ≤(h+1)² and X/(6qr)≫X^(1−2κ). Apply (1) and sum reciprocal prime weights. Multiply by O(h/X) for cut averaging, since v in a length-h window. Combining with §4.1–4.2 yields:
    E_J |G'∩D_{J,h}|
      ≪ (H+1)L + B+1 + h (log L)^C/L^6.              (4)
For fixed exponents H,B smaller than h, last term dominates asymptotically. All original low-degree gates in this strip have been deleted, not retained at original four-form capacity. This is a full-path separator, not a finite-depth upper bound on reverse reachability.

## 5. Global critical product: a real gain without shrinking the strip

We can handle all q,r≤w in §4.3 without retaining any old 0/1 gate. Set
    s_q=log(w/q), s_r=log(w/r), s=s_q+s_r,
    b=L^(3/5).
Then X/(6qr)≍exp(s). Separate critical s≤b and other pairs.

Critical: both q,r≥w exp(−b)=X^(1/2−o(1)), so for large X q,r>B. Sieve only v±1,u±1 (both polynomially rough since p(v)=q, p(u)=r), using q's pin mod6q. Shift d(q)≠0, old four-form argument has AP length ≳sqrt X. We do NOT sum the unknown r; ignore the third-site condition for an upper bound. By Chebyshev/partial summation,
    Σ_{w exp(−b)≤q≤w, q prime} 1/q ≪ (b+1)/L.
Consequently critical chain origin count ≪X (log L)^C b/L^5.

Noncritical: for dyadic u0 with b≤u0 and u0≤s<2u0, 2u0≤L/4, progression length ≳exp(u0). Use sieve level D=exp(c u0), cutoff z=exp(η u0) for fixed small constants c,η; η sufficiently small for upper fundamental lemma and z≤min(B,H−1). Roundoff D polylog D absorbed since u0→∞. The six pairs of local exclusions are as in §4.3, with finitely many explicit exceptions; singular factor remains ≪(log L)^C uniformly (Δ polynomial in X). The count per (q,r) is
    ≪ X (log L)^C/(qr u0^6).
Since s_q,s_r≥0 and ≤2u0, both primes are in [w exp(−2u0),w]; their harmonic sum is ≪(u0+1)/L, so the double reciprocal sum is ≪u0²/L². This gives a total for that band
    ≪ X (log L)^C/(L² u0^4).
Sum geometrically from b: ≪X(log L)^C/(L² b^4). For s≥L/8, the modulus already has polynomial room X/(qr)≥X^(1/8) up to constants, so ordinary polynomial six-form sieve costs O(X(log L)^C/L^6) summed over all q,r. Overlap of the last dyadic and polynomial regimes only overcounts. The two main contributions balance at b=L^(3/5):
    b/L^5 = 1/(L² b^4)=L^(−22/5).
Transfer all origins to O(w) cut windows and combine the near and multi cases:
    E_J |G'(J)|
      ≪ (H+1)L+B+1 + w (log L)^C/L^(22/5).           (5)
Since β<1/2, the error terms are lower order. This improves the parent full-capacity O(w polyloglog/L^4) by a power L^(2/5), while removing ALL 0/1-short gates. It does not give L^6 globally: near-critical q r products lose polynomial sieve room. Using just a uniform worst-case subpolynomial sieve would give the weaker balanced exponent 30/7; the dyadic harmonic weighting saves more. No Kloosterman/hyperbola input or joint primality conjecture used.

Markov gives a positive fraction of cuts satisfying (2),(4) for a chosen fixed h, (5), old K_src≪w/L³, and hybrid W bounds simultaneously (use sufficiently large constants). A further iteration is not automatic: G' gates of many short destinations need not be rough or bounded-defect, and more marked labels can lose product room. Actual gate count may grow on an individual cut, and paths/flow can be lost. These are new quantitative upper bounds on a different full-path graph, not an assertion of smaller full AND closure or eventual absence of gates.

## 6. From packing to reachable stop sets: strictly less restrictive target

For any of the safe graphs, let T(v) be the set of DISTINCT reachable actual stops (true or artificial). Exactly:
    T(v)={v} at a stop; otherwise T(v)=union_{v→y} T(y).
For preselected S, T(S)=union_{v∈S}T(v). Then
    f(S) ≤ |T(S)|,
    |T(S)| > |G'| ⇒ some genuine twin terminal above J.  (6)
Use actual artificial stop count for the sharp finite version. This criterion needs neither disjoint paths nor independent origins. Shared prefixes and shared interior vertices are allowed. For one starting vertex, f≤1 regardless of number of attainable stops, but |T(v)| can be arbitrarily large. In the absence of true terminals T(S)⊆G'; this makes a new lower-bound target, not a proof that it is met. The original reachability criterion "S has a true terminal reachable" is weaker still; (6) is a quantitative sufficient certificate independent of which endpoints are twins. It is not necessary: one accessible true terminal may coexist with many inaccessible gates.

Global target on simultaneous good cuts: |T(S)|≫w/L^(4+ε), any fixed 0<ε<2/5, suffices by (5). Local strip: |T(S)|≫h/L^(6−ε) for any fixed ε>0 suffices by (4). No lower bound of these orders (with the requisite strict saving over capacity) has been established.

Exact stage connection: fix any cutoff a<w. Exhaust all paths using internal allowed labels≤a until a short-graph sink; collect all reachable endpoints, not a single low repair. At each such endpoint that is NOT a full stop, at least one remaining safe label>a exists. Fire any such label, then allow all short repairs again. This defines a descending macro graph on short-graph sinks; every macro path expands to a genuine path, and all macro sinks are actual full stops. The macro procedure may omit paths that use a higher label before exhausting low labels; its reachable terminal set is a valid LOWER bound for T, not necessarily equality. No medium-only artificial stop is introduced. Shared repair prefixes are no obstacle to (6), and the stage displacement-residue criterion in the parent can be applied to any choice of old endpoint set if the entire local repair is legal in the safe graph. In contrast, vertex-disjoint packing of macro paths requires additional control of interior intersections. This is a constructive alternative to proving global vertex-disjoint rank. A possible continuation is to bound overlaps of reachable endpoint sets across these actual local repairs rather than count all low ancestries. Mere multiplicity of short endpoints or safe q-lift choices does not complete paths; the earlier forward obstruction still applies if higher continuation is artificially forbidden.

## 7. Actual stopped-path and endpoint lower constructions (no twin assumption)

### 7.1 Six-form lower bound of actual full stopped paths

Fix a sufficiently small constant κ>0, h=X^κ, take 0<γ<β<κ (e.g. γ=κ/4, β=κ/2). For integer v in a macroscopic interior subinterval of I require
    v≡0 mod6, v≡−1 mod5, v≡1 mod11, v≡0 mod17.
Let x=v−6, y=v−12, u=v+18. Force p(x),p(y)>2h but ≤w, and require that v²−1 has exactly the distinct prime factors 5,11 up to 2h (not restricting their exponents). These conditions are consistent at the fixed primes: v+1 divisible by5, v−1 by11; x,y neither ±1 mod5 or11; v,x,y neither ±1 mod17. At ℓ≥7 not pinned, the six forms v±1,(v−6)±1,(v−12)±1 have ≤6 forbidden residues, <ℓ. At 2,3 automatic. To ensure p(x),p(y)≤w WITHOUT relying on prime pair estimates, mark a prime a∈[X^(2κ),X^(3κ)] dividing x−1=v−7, and b∈[X^(4κ),X^(5κ)] dividing y+1=v−11. Distinct bands, >2h and ≤w for large X if κ small. CRT pins v mod Pab where P=6·5·11·17=5610, product exponent ≤8κ. Both marks exceed sieve cutoff 2h.

Use the six-dimensional lower fundamental lemma in the macroscopic interval of length ≍X on each marked AP. D=X^(1/4), cutoff 2h, sufficiently small fixed κ makes log D/log(2h) larger than the fixed dimension-six sifting threshold, and the AP has length ≫X^(1−8κ) with rounding O(D polylog D) negligible. Local singular product is a fixed positive constant times L^−6 (fixed shifts, pinned primes either fixed allowed phases or above cutoff). The lower count per pair ≫X/(ab L^6). Sum a,b using positive prime harmonic limits for these broad polynomial bands. Each v counted O_κ(1) times because each marked divisor ≥X^(2κ) and neighbors ≤X+1. Hence a set V of such actual v has
    |V|≫X/L^6, and |V|≪X/L^6
(the upper bound by six-form sieve ignoring marks with fixed shifts). Do NOT try a lower sieve on a length-h interval modulo a b: that interval would have no product room. Use cut averaging below.

For each J with v∈[J+h/2,J+3h/4], both x,y above J+H for large X. Since p(x),p(y)>2h but ≤w, both are high forced crossing sources. v has exactly two internal destinations (q5→x, q11→y); every other label >2h jumps below J. Thus v is an actual artificial sink in both safe graphs, a k_B=2 gate retained after the deletion of 0/1 gates. u=v+18 satisfies 17|u−1. The edge u→v is legal, also allowed by original α=1/2 since 17≤5². u is outside A_J (p(u)≤17 and height≫17), and not in original G since it has a safe short edge to v; therefore it is outside A'_J. The one-edge path u→v is a FULL stopped path, not a prefix with an unhandled medium terminal. Its origin belongs to the preselected sample
    S_J={u∈[J+h/2,J+4h/5]∩6Z: u≡a0+18 mod P},
where a0 is the specified CRT residue of v. For all constructed v in the window, these paths are vertex-disjoint: different v in same phase differ by ≥P>18, so the pairs {v,v+18} do not overlap.

Let N_J=#V∩[J+h/2,J+3h/4]. Every interior v appears in ≍h cut windows, hence E_J N_J≫h/L^6. We can simultaneously choose good cuts, not only rare selected cuts: see next section. In particular f_{G'}(S_J)≥N_J and |T(S_J)|≥N_J are ACTUAL full-stop lower bounds, obtained without knowing any twins. Every constructed endpoint is, however, an artificial gate. This shows the log^−6 order for multi-exit gates in small polynomial strips is real and cannot be turned into a twin witness simply by matching upper and lower orders. The local capacity upper is h polyloglog/L^6, not strictly below this lower bound. The construction would also be a counterexample to an attempted universal o(h/L^6) average for all actual two-exit gates.

### 7.2 Second moment and simultaneous good cuts

Diagonal contribution to E N_J² is O(h/L^6). If distinct v,v'∈V, t=v'−v is a nonzero multiple of P, so |t|≥P and no exact coincidences between the two six-form lists (their fixed offset diameter 14). On macroscopic v, ignore both sets of marks and apply twelve-form upper sieve to the fixed shifts and t-shifts, omitting primes≤12 and the fixed phase primes. Count
    O(X S(t)/L^12)
where S(t)≤C ∏_{ℓ|∏_{c∈F}(t+c)}(1+C'/ℓ), F a fixed finite set of offset differences; none of t+c vanishes on these pairs. The average of S(t) over 0<|t|≤h with |t|≥P is O(1). For completeness, for f(n)=∏_{ℓ|n}(1+C'/ℓ), each fixed positive power is bounded by Σ_{d|n} C''^ω(d)/d over squarefree d. Averaging at n=t+c≠0, |n|≤h+O(1), gives
    ≪ Σ_d C''^ω(d)/d² + h^−1 Σ_{d≤h+O(1)} C''^ω(d)/d = O(1)
by Euler product and Mertens; Hölder over the fixed list F gives the claimed bound. Fixed intra-list collision primes cost a constant. No uniform polyloglog loss necessary here. Each pair appears in at most O(h) cut windows, so
    E_J N_J² ≪ h/L^6 + h²/L^12.
Cauchy–Schwarz / Paley–Zygmund yields a positive proportion of cuts with N_J≫h/L^6, since h polynomial. Taking sufficiently large constants in the upper estimates and using Markov, intersect this set with simultaneous good cuts of §5. Thus at these cuts we have both rigorous f≥c h/L^6 and |G'∩D_{J,h}|≤C h(log L)^C/L^6; no conclusion f>|G'|. This is a genuine rank lower bound of matching logarithmic order in a restricted scale, not an empirical extrapolation. It does not yield a rank lower bound on the far sample J+[3w,4w]; starts here are near J inside the polynomial strip. No asymptotic sample selected on true terminal information.

### 7.3 One source with arbitrarily many distinct FULL stopped outcomes

This is an optional arithmetic endpoint-amplification result, independent of disjoint packing. Fix k≥2. Choose k distinct fixed primes q_i>max(6k+17,50) by Dirichlet in APs, inductively:
    q_i≡1 mod M, M=6 prod_{5≤ℓ≤6k+17}ℓ,
    q_i≡31 mod q_j for j<i,
    q_i>q_{i−1}+20.
All moduli coprime, residues coprime (q_j>50). Define d_i=q_i−1. They are distinct multiples of M with gaps>14. At one origin s impose s≡1 mod every q_i, s≡0 mod6, s≡−1 mod5, s≡1 mod11. For the k targets v_i=s−d_i demand precisely the §7.1 six-form conditions on v_i±1, (v_i−6)±1,(v_i−12)±1, except no need for the mod17 precursor pin. At small primes ℓ≤6k+17 other than 5,11, all shifts d_i equal 0 modℓ so only the six fixed local roots occur, <ℓ for ℓ≥7. At q_i, all six forms of EVERY target are nonzero: for target i, v_i≡2, shifted centers 2−6,2−12, none ±1; for j>i, d_j≡30 mod q_i, centers −29,−35,−41, none ±1 as q_i>50; for j<i, 14<d_j<q_i−14, so 1−d_j and its two shifts are not ±1. At other primes >6k+17 there are at most 6k roots, <ℓ. Exact forms distinct by gaps. Thus fixed CRT pinning and all exclusions locally admissible.

Choose h=X^κ with κ>0 sufficiently small depending on k, H,B smaller powers. Mark 2k distinct primes >2h and ≤w on the high seed forms in 2k disjoint polynomial bands, e.g. jth band [X^((2j+1)κ),X^((2j+2)κ)], 1≤j≤2k. Their product ≤X^(κ(4k²+6k)); take κ small enough for product room and a positive lower fundamental lemma in dimension 6k at cutoff 2h and D=X^1/4. Sum reciprocal marks and use bounded factor multiplicity as before. The fixed-origin phase modulus includes M and all q_i; constants can depend on k. We obtain ≫_k X/L^(6k) actual hubs s. For J with s∈[J+h/2,J+3h/4], every v_i and its two seeds lies above J+H for large X, and their large factors force crossings. Each v_i is a retained actual two-short artificial gate, while s has k safe edges q_i→v_i and is outside A'_J; q_i≤B for sufficiently large X. Hence one predetermined phase start has at least k different complete stopped routes, all sharing s. This works on unbounded X for every fixed k (cut averaging gives mean ≫_k h/L^(6k) such hubs). With fixed k, k is not above the growing gate cap; this is not a proof of (6) exceeding capacity. Constants/exponents not uniform in k. It is not legitimate to set k≈h/L^6 in this sieve. The construction also works in an extended hybrid by retaining the finitely many labels q_i wherever both endpoints safe; their total length O_k(X) globally, O_k(h) locally, negligible compared to original W and its local average. This uses free choice, no obligation to keep original α at the hub.

This explicit example explains why distinct stop multiplicity and vertex-disjoint packing are mathematically different: max flow from a singleton is one even when k is arbitrarily large. It gives a route to study growth of endpoint sets under repeated real repairs, rather than require many disjoint origins. Still no construction of endpoint multiplicity exceeding actual artificial stops on unbounded scales. Artificial stops in §7.1 and §7.3 cannot be counted as true terminals; all are deliberately forced relative to the cut.

## 8. Executed exact audits, counterexamples, priority

Three complete scripts and results JSON in this directory: node audit.mjs (local), node global-audit.mjs (full-cut support), node pattern-audit.mjs (actual one-edge gate patterns, finite local CRT admissibility). Actual V8 execution and complete remote readback. Sieve asymptotics not verified by these finite tests.

Local cuts: 96 each at w401,1009,2003,4001,8009; practical h≈w/2, H24,24,30,42,60; B18,18,22,31,45. These are diagnostics, not fixed exponent h<X^κ asymptotics. Exact old gate strata; new near/chain/two/three cases, p(v)≠p(u) for each chain, short-factor defects, safe graph actual sinks, exact reachable stop sets and vertex-capacity max-flow/residual min-cut verified. Aggregates over the 96 cuts:
|w|old G|old 0/1 removed|old multi retained|new gates excluding retained|actual before|actual after|flow before|flow after|
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|401|178|149|29|147|170|158|180|175|
|1009|279|244|35|219|245|219|429|423|
|2003|352|318|34|306|287|271|790|772|
|4001|404|348|56|284|336|264|1376|1301|
|8009|566|481|85|359|448|346|2132|2024|
Largest local: new near163, chains155, two41, three0; old multi far7 (many small practical near cases). Capacity decrease accompanied by actual flow decrease: no pointwise or aggregate monotonic rank theorem. Counterexamples J=5238,w401 f2→1; J=31818,w1009 actual gates3→4. A single start x=2584380 at J2581236,w8009 reaches 32 distinct stops in peeled graph with 7 actual artificial stops. This is a finite certificate of known twins; singleton f≤1. The finite sample is predefined phase0 mod30 in upper half of strip, filtered to graph domain, not the special asymptotic pattern phase.

Global cuts: 64 per scale, H24,B17, graph truncated at J+4w (all gates lie below J+3w+3 and no path from sample can leave upward). Same strata, critical product test s≤L^.6 and exact product room, actual sink envelope verified. Aggregate w8009 old G458, removed434, retained24, new401 (near113, chain231, multi57); actual gates295→248. All 17088 predefined phase sample starts reach true stops before and after in this finite run. Critical cases genuinely observed at w2003,J162522, v163158→162990→162600 via q167,r389; w4001,J516126, v517170→516708→516222 via q463,r487, product225481. These finite margins are not limiting near-w² products. At w8009,J2004504, one source 2036520 reaches217 distinct full stops (214 true), actual gate count3. Every scale has some cut with gate count increasing after deletion. Largest proof support verified by exact factors, not arbitrary CRT-relaxed edges.

Pattern control: w8009,X8018010, h72,H24,B19, t17, height42, find six actual one-edge stopped paths of the pattern (each on its own cut; not six on one cut); e.g. J2258952, u2259012→v2258994 via17, v's ONLY internal destinations x2258988 and y2258982 via5 and11; p(x)=149,p(y)=113, both forced crossings; v labels 5,11,137,1499. u outside both traps, v actual retained two-exit sink. h96 height54 gives three, h120 t19 gives one. Strict version requiring >2h roughness in h120,t17 has zero examples in this finite scan. These are practical relaxed arithmetic pattern tests, NOT finite verification of the exact broad marked bands of §7.1. Local admissibility verified independently for fixed branch tuples (17,347) and (17,347,2657) with displacement lists (18,348),(18,348,2658), including every relevant small prime and all q_i pins. These smaller tuples differ from the general Dirichlet construction; no actual simultaneous multi-hub lower-sieve realization claimed in finite scans.

Research direction: (2) verified; (4),(5) genuinely remove the 0/1 class in a new full-path graph, no global medium control. Rank target (6) is less restrictive than vertex-disjoint flow. Lower-bound constructions show an actual stop supply at six-form order and arbitrary fixed one-origin multiplicity; these are artificial sinks, not twin witnesses. Further gate deletion alone may again reduce rank. To pursue a real gain, try expanding actual multiple-endpoint sets through short-repair macro edges (with higher-prime fallback) and prove that some fixed-phase origin's union reaches more distinct FULL endpoints than the structured gate capacity, or establish a local continuation certificate yielding a genuinely terminal path while avoiding all gates. The independent stage-safe-displacement route remains valid: one bounded-cost trajectory gives a witness, not a full medium distribution. No proof of an unbounded sequence with f>|G'| or T(S)>|G'| is obtained, and no global superiority over other A166944 routes claimed.

Sources: parent cut-adaptive-prime-bypass-audit README §§2–6 (b3a10d39512bf845158a4a998252559b226d9ac5), original fixed-alpha paper (7a0d97ef0ab5b2be8cb6c135856fe16bc93579a5), local-cut-certificates §8/§10 (08b14642dca5af514152f357e3f3bab1cd27782a), record-greedy stage hazards (e3164b24d8fec19851b8eafca8e254532b24f3eb). Original total edge-length bound, mixed local ingress sieve and cut averaging reused; six-form, bounded-defect, critical product, lower and reachable-set derivations are in this note. No external literature priority claim.
