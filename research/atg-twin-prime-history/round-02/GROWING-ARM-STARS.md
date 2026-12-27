# Growing legal ladders: multiple arms, self-concentration, and physically separate contact stars

Paper consequences of the actual GROWING_FORK_LADDERS.md supply. The quantitative arithmetic exclusions in (4) below are not proved; neither is twin-prime infinitude. Write L=log X, H=log L, A=L^{1/10} (called B in the ladder document), and n=n_* for the selected roots. The common paid-stop count is denoted b, not A. We use n≫w L^{-2} exp(-C(log H)^2), b=O(w/L³), so n/b≥L^{1-o(1)}≫m≈log H→∞. In particular b may greatly exceed m, and no comparison of one ladder's m leaves with b can prove a terminal.

## 1. The routing test

Choose the first floor(k/2) ladder stages (k=floor(log H)); use just their two side tips, giving m=2 floor(k/2) distinct actual start sites per root. The two high-window exits may be discarded; this is a separate **sufficient** test on the same supplied families. A selected side tip is reached by a specified legal prefix, so any true stop from it is reached legally from the original root. We never require the initial prefixes of different candidate choices at the same root to be disjoint. For the packing below the initial prefixes are forgotten, and all physical paths begin at their respective tips. In particular no provenance-dependent duplication of capacity occurs.

Use the same deterministic legal successor rule f after every tip, stopping at the original boundary source B0 or original terminal. One may also use a common physical stopping set with at most O(w/L³) actual additional vertices and regard each such added stop as adverse. A source-dependent time cutoff, for which merely the *number* of paid paths in a disjoint family is bounded, is insufficient for the class-count arguments in §3,4; it is allowed in §2. Under complete absorption (no true stop), the common-policy system uses at most b distinct stop coordinates. Under a common rule and common stopping set, two tip routes intersect at any physical vertex iff their ultimate stops are the same. Endpoints and starting tips are included; neither property holds for arbitrary path-dependent policies.

All centers below are from physically legal paths. To compute the collision quantities it is not necessary to classify their endpoints as true or paid. At an encountered original vertex with empty degree the path-generation algorithm naturally discovers its terminal status. No assertion that producing full lists of paths is cheap is made. The desired arithmetic upper bounds can instead count supersets of actual meeting configurations directly in the original graph.

## 2. Fixed-dimensional star sufficient condition even for path-dependent rules

Take any m≥r≥1 legal candidate routes per root. They can have independent rules, repeated terminal coordinates or internal contacts. For r distinct arms of a center i, choose one neighboring root j≠i touching each of those arms by at least one of its candidate routes. Count one configuration for this assignment of neighboring roots, not for every choice of the touching arm/meeting vertex. Let C_{r,t} count all such configurations with exactly t distinct chosen neighbors, 1≤t≤r.

Independently retain each root with probability ρ. Call a retained root saturated if all its m arms touch some arm of another retained root. Each saturated root supplies at least binom(m,r) retained configurations. The expected number of retained configurations of type t is exactly ρ^(t+1) C_{r,t}. Remove all saturated roots. Every remaining root has at least one arm untouched by ANY route of any other root remaining, and choosing one such arm per root yields pairwise disjoint physical paths. If any disjoint family has at most b paid endings, then the number Z of distinct true endings achievable satisfies

    Z ≥ ρ n − Σ_{t=1}^r ρ^(t+1) C_{r,t}/binom(m,r) − b.       (1)

No independence of the actual arithmetic trajectories, or of histories after a meeting, has entered: only the independently chosen finite root indicators. For R=n/b→∞, sufficient estimates are C_{r,t}=o(n binom(m,r) R^t) for all t, with fixed r; use ρ=2/R. The condition is substantially better than counting all route contacts when those contacts concentrate on a small fraction of options at each root. But a single neighbor touching all m arms cannot be treated as multiple independent neighbors. The t<r terms are essential in this general rule; (1) can be weaker than the earlier 2-SAT repair for m=2.

## 3. Sharper common-policy condition: only r+1 genuinely different roots matter

For the common-policy setup of §1, write a_{iy} for the number of distinct physical start tips of root i that terminate at stopping coordinate y. The within-root self-contact count is

    F_i=Σ_y binom(a_{iy},2),   F=Σ_i F_i.

Define S_r as follows. Choose a center root i and an unordered set of r of its arms whose full paths are pairwise physically disjoint. Assign to each such arm a different other root which has SOME arm touching that center arm. Count this assignment once, regardless of how many arms of that neighbor touch. All r neighbors are distinct, not the center root. These are exactly the terminal-free local data to be bounded: a self-contact pair in one root; or a star with r+1 distinct roots and r distinct first-contact events. For the latter, take one witnessing foreign arm for each central arm. In the common-rule case each pair shares an endpoint, the r endpoints are different, and no two of the r PAIRS meet one another anywhere. If one of the pairs' entries is a birth symbol at a tip, it is counted as such. At their highest common vertex the incoming symbols of the two individually descending paths differ (otherwise their previous vertex was already common). Consequently the 2r initial paths until their r contacts are physically disjoint except for the r paired meeting points. This stronger requirement can be retained in an arithmetic overcount without estimating hypothetical independent traffic beyond contacts.

**Exact necessary inequality under absorption.** Let integer D≥r+1. If the total available common stops are ≤b, then

    S_r ≥ binom(m,r) (D−r)^r
             [ n−(D−1)b − binom(r,2) F/binom(m,2) ]_+.        (2)

For r=1 interpret the ratio involving F as 0. Proof: count a stop's degree as NUMBER OF DIFFERENT ROOTS having any arm there, not the number of arrival arms. While a nonempty stop has degree <D, remove every root having that stop and the stop itself. At most D−1 roots are discarded per stop, so at least n−(D−1)b roots remain, each of whose stop coordinates has degree ≥D in this remaining core. Multiplicity of one root's own arms never pays for D.

For any core root i, at most F_i binom(m−2,r−2) unordered sets of r arms contain an internal intersecting pair, by the union bound over those pairs. Divide by binom(m,r): the excluded fraction is at most binom(r,2) F_i/binom(m,2). For each surviving internally disjoint r-set, select r **different** foreign roots, one touching the corresponding arm. Its stop's degree ≥D yields at least D−1 possibilities before prohibiting the previously selected neighboring roots. Thus at least (D−r)^r assignments survive. Sum across core roots and use Σ_core F_i≤F. The original S_r includes all these core stars. This proves (2), retaining exactly the original physical coordinates.

Consequently for D=floor(n/(4b)) and fixed r≥2 the following two estimates suffice for true terminals on unbounded scales:

    F=o(n m²),     S_r=o(n binom(m,r) (n/b)^r).                (4)

Indeed the parenthesis in (2) is ≥(3/4−o(1))n and D−r asymptotic to n/(4b). Unlike (1), this test pays no t<r collision pattern: high root-degree at each distinct stop itself guarantees r DIFFERENT neighboring roots, regardless of pathological pairwise overlaps. That argument relies on the common-policy endpoint equivalence and the bound on the total number of paid stopping coordinates. It does not rely on maxflow/Hall sufficiency or compute a deficient set with unknown true endpoints.

For every fixed r, (4) is a bounded-root-count arithmetic target: one polynomially rough relay for the self-pair, and at most r+1 polynomially rough relays for the star. All low ladder pins are their actual physical histories; none can be counted as independent just from the statement above. In particular a six- or eight-form estimate for *short isolated* contacts may not apply to arbitrary long later contacts. The precise two upper bounds (4) on the original common-policy continuations are open.

## 4. A genuinely growing late-star dichotomy

Under complete absorption there are the following two alternatives (on scales in question):

* If F≥c n m² with fixed c>0, then on Ω_c(n) roots one actual stopping coordinate carries Ω_c(m) different arms of that root. Indeed F_i≤m(max_y a_{iy}−1)/2 and F_i≤m²/2. This is a high-multiplicity **self-coalescence** alternative.
* If F=o(nm²), choose integers r→∞ with r=o(m), r F=o(nm²). All except o(n) roots have at least r distinct stop coordinates: with d_i<r stops, Cauchy–Schwarz on multiplicities gives
      F_i ≥ (m²/d_i−m)/2 ≥ m²/(2r)−m/2.
  Discard those bad roots. Whenever more than rb roots remain, peel stop classes of remaining root-degree ≤r together with incident roots. This cannot exhaust more than rb roots in the temporary search, and the surviving core has minimum stop-degree ≥r+1. Choose any core root and r of its disjoint arms. As in §3 choose r distinct other roots meeting these arms, one per arm. Remove only those r+1 roots from the original residual family and repeat. The process finishes with ≤rb=o(n) unassigned roots. Thus n−o(n) roots are covered by Ω(n/r) mutually **root-disjoint stars**, each on r+1 distinct roots, with r physically disjoint pairs of contacting paths inside each individual star. No assertion of physical disjointness BETWEEN the different stars is made.

These conclusions are not claims that one origin has >b distinct terminal slots. The large-cohort ratio n/b≫m is what permits the repeated extraction even for r tending to infinity. The fixed-r version (2) also forces ≫n(m n/b)^r distinct assignments when F is small; it is the version that does not require increasing the number of polynomially rough centers in a sieve.

### Genuine spatial depth for the actual ladders

This can be attached to the existing supply by one further classical screen. Fix ε∈(0,1) and Y=L^{2−ε}. All selected low tips are within 3A²=o(Y) of their unique y=X^{3δ}-rough relay. Count and discard pairs of relays within 10Y by the two-center upper sieve and the mean singular-factor lemma for nonzero lattice gaps (the same as in GROWING_FORK_LADDERS.md §3). In the macroscopic region the number is O(XY/L⁴), because the two real rough centers cost L^{-4}; after averaging over cuts it is O(wY/L⁴)=o(n) even with the loss exp(-C(log H)^2). The lower supply still holds on a positive proportion of good cuts. Thus initial tips of different retained roots have separation >9Y eventually. Any two of their descending paths that physically meet must have at least one path descend >Y from its own tip before that meeting. This applies to every one of the r separate contacts in each extracted star, not just to one exceptional arm of a star. In contrast, internal collision of two tips cannot be charged to this inter-root screen.

For internal self-coalescences, our choice of the first floor(k/2) stages guarantees every pair of those 2floor(k/2) tips is separated by ≫A^{3/2}: their absolute offsets from u have pairwise distinct leading labels c_i or d_i in multiplicatively separated bands, all with lower exponent ≥3/2. Hence even within each high-self-concentration root, every pair in the common-stop group physically meets only after at least one arm descends ≫A^{3/2}. This lower bound is much smaller than Y; we deliberately do not claim that the self contacts occur at the same high scale as the cross-root contacts. A different route that allows fewer than m candidates to merge locally might improve F, but no estimate for complete F is supplied here.

Later clocking/truncation is optional only if a COMMON additional stop set of bounded total size is used. A source-dependent cut after Y would cost too much, and inspecting arbitrarily many actual local stars is not itself proof that their endpoints are true. The open target, now attached to the growing legal ladder supply, is to bound the deep self-concentration or the physically disjoint multi-contact stars by the strict margins (4).

## 5. Exact finite controls and quantitative distinction

A direct same-policy control at w=187, J=1278 takes top-strip roots in increasing order, having at least 3 distinct legal first destinations. Use the first three distinct destinations in ascending displacement order, and skip a root if any of those tips is already used in an earlier chosen root. The roots are 1680,1728,1770,1806 with twelve distinct tips, and the common continuation takes the greatest legal label. There is one boundary source, 1284. The full contact count is F=5, S_2=0 (in particular all three-root distinct-arm/foreign-root stars are absent). In (2) use D=3, r=2, m=3, b=1: absorption would require

    S_2 ≥ 3(4−2)−5=1,

so the test certifies a true endpoint without any endpoint-kind input. Afterward direct trial division confirms the five actual twin centers 1290,1608,1698,1722,1788. These are ordinary finite 3-choice origins, NOT realizations of the asymptotic protected growing ladder parameters. The exact script check_arm_stars.py independently counts actual path intersections and the endpoint-group version, confirms their equality even on paths of different lengths, and verifies that the separate contact pairs of any star are mutually disjoint. It also checks 3538 inequalities (2) and 216 extracted stars in 300 independently generated ABSTRACT endpoint tables; this is a test of the finite counting, not a sample of primes.

A separate abstract comparison explains why using all m options rather than predetermining two matters. Let b≫m, n≫b, and each root's first two arms have one common adverse endpoint across all roots; give every remaining arm its own endpoint unique globally. With m→∞, F=n=o(nm²) and S_r=0 for every r≥2, since at most one of any root's distinct stop categories has any competitor. In contrast the fixed first-two rule has every one of the four combinations forbidden between every pair of roots, so U₂=binom(n,2). No assumption that these endpoint tables themselves are actual integer graphs is made. A posteriori optimizing the two-option choice after seeing all endpoint classes can of course choose good arms there. The advantage of (2) is a concrete criterion using the full preassigned family that doesn't require finding the good pair, not an asserted logical separation from the *existential* optimum over all possible choices.

Verification command: python3 -B check_arm_stars.py (with fork_certificate.py from the same directory). Actual exit 0 and saved JSONL. All proofs in this note are paper deductions; no Lean claim for (1)-(4). The full stop system of the actual protected ladders remains uncontrolled.
