# The complete-prime / Chen mixed transport inequality at a genuine cut

**Status.** New paper reduction and upper sieve, not a twin-prime proof. The two populations use exactly one actual least-factor policy and one physical cut. This is a two-measure transport comparison, not a new condition on a randomly thinned prime set or another count of local fork words. It permits arbitrary merging away from the indicated crossing and landing.

## 1. A particularly small class of genuine crossings

Use the actual square-scale slabs of `chen-boundary-bridge.md`, with `X=6 floor(w²/48)`, `L=log X`, and `w asymp sqrt(X)`. All physical sites are multiples of six, and their two neighbors throughout the strip (including one crossing landing) are between 1 and `w²`. Write

    q(v)=least prime factor of (v−1)(v+1),
    d(q)=q−e(q),   e(q)=±1 according as q=±1 mod 6,
    f(v)=v−d(q(v)) if q(v)≤w.

Stop at an actual twin if there is one; otherwise follow this common genuine least policy until its own move crosses the cut J. Include that actual crossing edge when discussing its landing `f(b)`. Thus the cut positions b have `f(b)≤J<b`; this is the same least-crossing convention as the Chen bridge, not the rule of stopping merely because some different legal edge could cross. Under finite twins, all starts in the strip do have one such crossing. Let `B(J)` be the set of all these potential physical least-crossing sources. The old bound on selected good cuts is `|B(J)|≪w/L³`.

Use the **complete** predicate

    P(v)=1 iff v−1 or v+1 is an actual prime.

Call a crossing b a PP crossing if `P(b)=P(f(b))=1`. No assertion that its upstream starts have maintained their prime side is made. The following bound is stronger than the ordinary boundary-site bound by one logarithm:

    mean_J |B_PP(J)| ≪ w/L⁴.                            (1)

Here the average is over six-lattice cuts in the fixed macroscopic slab, before choosing any cut or paths. To prove this, put `Q=w/L`. For `q(b)<Q` use the already established low-crossing count `O(w/L⁴)` from `chen-boundary-bridge.md` (pin the crossing label; both source neighbors are √q-rough at least, then weight each physical source by O(q) cuts). For `q=q(b)≥Q`, PP implies that one neighbor of b is a genuine prime and the other is `q u` with u prime, since `Q³≫X`. This includes the possible square `u=q`; no need to count it separately. For some signs `σ,τ∈{−1,1}` one has

    b=qu+σ,    b+σ=qu+2σ prime,
    f(b)+τ=q(u−1)+σ+e(q)+τ prime.

Fix q and signs, and use the variable u in an interval of length O(X/q), at least of order √X in this range. Sieve the three genuine prime forms

    u,  qu+2σ,  qu−q+σ+e(q)+τ.

Their rational roots are distinct: 2σ≠0; `−q+σ+e(q)+τ` is nonzero; and the latter two constant terms differ by `q+σ−e(q)−τ≥q−3>0`. Away from q and a fixed small set, forbidden roots only collide at prime factors of `2σ (q−σ−e(q)−τ)(q+σ−e(q)−τ)`. At q the last two forms have nonzero constant terms modulo q. Apply the fixed-dimensional Selberg upper sieve at support `X^c` for sufficiently small fixed c: for each q the count is

    ≪ X F(q)/(q L³) + O(X^{2c} L^C),

where F is the fixed-power singular factor of those nonzero shifts. The three forms are all ≫√X, so prime outputs below the support do not cause exceptions. If a fixed small prime yields a local obstruction there are no admissible outputs here. The same bounded prime-mean lemma for fixed shifts used in round 3 and `CHEN-ATG.md` gives `Σ_{q∼M} F(q) ≪ M/log M` in each dyadic prime box; split e(q) and the signs first. All shifts are fixed integers of size at most 3. This bound does not require distribution of primes in the three moving forms for a lower estimate.

Each actual source/label can cross for at most O(q) cuts. Thus after division by the ≍X cuts, the main term in a q-box is O(M/L⁴) and summing boxes geometrically over `[Q,w]` costs O(w/L⁴). Summed rounding is polynomially smaller than this, e.g. `O(X^{2c} L^C)` with c<1/10 (use at most O(w) q and O(w) possible cuts per term). This proves (1). In particular no restriction to normal/fresh exits, no repeat-label test, and no large-reverse-degree screen are needed for the PP exception. All other crossings have at least one **physically non-prime-bearing** endpoint, not merely an endpoint omitted by a sample.

## 2. Fix the same real population and cut

Under the finite-twins hypothesis, retain the unbalanced genuine Chen starts C in `chen-boundary-bridge.md`: `x−1` prime, `x+1=st` with `s,t` prime, `cX^(3/11)<s<X^(1/2−ε₀)`, and `t>w`. Any positive-density subcohort already proved to persist, such as a split-only input, can also be used; no intersection of distinct lower bounds is required. In the selected macroscopic scale there are a positive proportion of cuts with `n_C=|C|≍w/L²` in the upper strip `J+[2w,3w]` and with the other known average upper bounds. Use this same upper strip to define the **entire** population A of sites with either true prime neighbor. Under finite twins there is exactly one prime incidence per site. Then `C⊂A`; no one is added by a product-model argument. On almost all these cuts `n_A=|A|≍w/L`. One can use the standard unconditional almost-all short-interval PNT in the much wider range than X^(1/6+ε), e.g. Zaccagnini, [Primes in almost all short intervals, §3, (6)–(7), Theorem 3.1](https://people.dmi.unipr.it/alessandro.zaccagnini/psfiles/papers/Q429.pdf#page=4). For a fixed width w it suffices to bracket a fixed positive fraction of w by a multiplicative interval `[t−θt,t]` with θ comparable to w/X, and use Brun–Titchmarsh above; a shift of the interval endpoints by at most one changes prime-center counts by O(1). Markov applied to (1) simultaneously with the ordinary crossing count, using large fixed factors, retains a positive proportion of the original Chen-rich cuts on which

    B=|B(J)|≪w/L³,    B_PP=|B_PP(J)|≪w/L⁴,    n_A≍w/L,    n_C≍w/L².   (2)

This is a good-subsequence statement, not pointwise prime lower bounds on every chosen short interval. On any of these cuts, under no true stop, let `a_b` and `c_b` be the numbers of original A- and C-origins whose common history crosses by that physical b. We have

    0≤c_b≤a_b,  Σ_b a_b=n_A,  Σ_b c_b=n_C.

In particular these measure actual paths, not merely distinct preselected leaves, integer residue records or independent paths after their first meeting. The normalizations refer to the SAME origins and are not reset as they pass a new site. At either physical endpoint of the crossing edge, its A-load (number of histories that visit that vertex after including the crossing edge) is at least `a_b`. This observation matters for the non-PP class.

## 3. A two-measure sufficient transport criterion

Define the normalized mixed quadratic mass

    R = n_A/n_C² · Σ_{b:a_b>0} c_b²/a_b.

This is exactly `1+χ²(μ_C||μ_A)` on the crossing alphabet, where `μ_A(b)=a_b/n_A` and `μ_C(b)=c_b/n_C`. It records **enrichment of actual Chen roots within the transported complete-prime population**. Always `1≤R≤n_A/n_C≍L`. A small R does not assert small absolute collision counts: even if all origins flow to one physical edge, R=1. Conversely R close to L describes strong statistical segregation of the C-subset from other true prime starts, not merely convergence of its own paths.

For arbitrary positive thresholds `t,t'`, let `M(t,t')` be the C-origins whose actual crossing satisfies

    (b not PP and a_b≤t) OR (b PP and a_b≤t').

Cauchy–Schwarz on precisely that subcollection of actual edges gives

    |M(t,t')|/n_C ≤ √[ R (t B + t' B_PP)/n_A ]
                 ≪ √[ R (t/L² + t'/L³) ].                    (3)

Indeed for any set S of crossings, `Σ_S c_b ≤ (Σ_b c_b²/a_b)^{1/2}(Σ_S a_b)^{1/2}`; zero a_b terms have no c_b. No assumptions on different-edge dependencies, individual path lengths, prime labels later in the trajectory, or collisions at all the other gates occur in (3). A non-PP edge has a genuinely prime-free endpoint whose full A-load is at least a_b, so one may **replace** the non-PP low-crossing-load condition by the stronger test of low full A-load at that endpoint; this is often more useful when analyzing prime-free physical histories. A PP edge has no such endpoint, which is why it is charged against the sharper exceptional count.

For example, fix 0<δ<1 and take `t=L^(2−δ)`, `t'=L^(3−δ)`. If R=o(L^δ), then under finite twins all but o(n_C) of the *same* genuine Chen starts must either cross at a real edge with a non-prime-bearing endpoint of complete-prime load at least `L^(2−δ)`, or use one of the smaller PP set with edge load at least `L^(3−δ)`. In particular any fixed positive fraction of these Chen origins satisfying the low-traffic tests would force true twins along an unbounded sequence of such cuts. The new allowable loads are one power of L larger than the respective direct per-Chen-traffic thresholds `L^(1−δ)` and `L^(2−δ)`; the price is the explicit weaker statistical input of population mixing. There is no requirement to keep all the normal paths separate. In fact (3) is an exact tradeoff: for a positive low-traffic C-fraction, the finite-twins hypothesis forces R≳L^δ. We have not proved the desired R estimate or a positive low-traffic fraction.

Even without R, (2) gives a stronger true-prime-population necessity: apart from o(n_A) original complete-prime origins their crossing has a dry endpoint carrying at least `L^(2−δ)` actual A-origins, or is a PP crossing carrying at least `L^(3−δ)` actual A-origins. This direct conclusion follows by summing the small edge loads. It does not substitute A for C in (3); the latter specifies exactly how strong the bias of C relative to A must be to avoid the complete-prime traffic alternatives.

## 4. Why this is not just a terminal conjecture about mixing

There is a positive monotone transport for R itself. Fix the original A,C and all full least paths, not a fresh population on each cut. View them as a common descending forest with births: each A root has one birth of weight (1,0) or (1,1) according as it is outside C or in C. At any complete frontier (partition into packets of original paths) take the charge sum `E=Σ c²/a`, retaining each not-yet-arrived birth as its separate singleton packet. Whenever packets `(a_i,c_i)` coalesce to `(a,c)=(Σa_i,Σc_i)`, with all a_i>0,

    Σ c_i²/a_i − c²/a = Σ a_i (c_i/a_i − c/a)² ≥ 0.       (4)

The right side is an exact nonnegative dissipation at physical mergers and at births on a preexisting common history. There is no cost at mere propagation, or at a merger of identical compositions. Thus at every lower frontier `E` and `R=n_A E/n_C²` can only decrease. For cuts below the entire upper birth strip, this follows just because crossing partitions are nested; (4) also covers any intermediate physical frontier with pending births. A future cut, or a later chosen common mask only terminating packets but not splitting them, cannot lose this mixing benefit by coalescing more paths.

This makes an **earlier** finite-geographic mixing statistic sufficient, with no prediction of the deep crossing. In particular take any fixed retained subcohort C' of positive fraction of C, set its own birth labels (the A-population remains complete), and find a physically compatible frontier at which `a_i≥m c_i` on each packet carrying C', where m=m(X)→∞ (or merely a comparable aggregate estimate). Then `E≤|C'|/m`, `R≤n_A/(m |C'|)≪L/m` for all later cuts. This demands only actual overlaps with other genuine prime starts at that frontier, possibly after different depths, not a lower bound for primality at the final boundary. For example take thresholds `t=L √m`, `t'=L² √m`; (3) shows the low-traffic fraction of C' is O(m^(−1/4)). A physically measured positive low-traffic fraction with such thresholds, together with this early mixing, would therefore suffice; even an arbitrarily slowly growing m helps. A proposed collection of prime-bearing leaves without an actual shared physical continuation is not an instance of the hypothesis. Mixing for only o(n_C) unrelated starts does not transfer to this positive subcohort.

The full-prime sample is essential both in the upper sieve (a PP edge genuinely has two prime incidences at distinct coordinates, and a non-PP endpoint has neither prime neighbor) and in assigning exact births at retained prime-bearing vertices. A deletion of density zero from all primes can delete the entire Chen population of relative density O(1/L), or change the PP/non-PP classification, so cannot be freely substituted. Formula (4) is valid for any nonnegative two-measure subset transport, but the arithmetic capacities, population counts and the meaning of a truly dry endpoint here are specific to the genuine complete set.

**Residual.** No currently proved short-prefix property ensures positive-mass growth of these same mixed packets to m→∞. Sparse local examples with many true prime leaves and shared endpoints do not prove it. The old direct Chen-only approach bounded all exceptional/normal Chen traffic; the new alternative permits much more total prime traffic on each individual tested packet, conditional on quantified common-population mixing and on a positive mass of easy crossings. The meaningful next step is to prove actual dissipation (4) on a positive fraction of the dense Chen cohort or to obtain a bound for the dry complete-prime traffic on those same histories. Neither step is implied by a full-prime row moment alone, nor by the mere scarcity of PP sites. No claim of infinitely many twin primes is made.

## 5. A checkable earlier incidence criterion for actual full-prime mixing

The sufficient early mixing condition in §4 can be reduced to a finite **prime-visit incidence** count, rather than demanding disjoint prefixes. This formulation may be more directly compatible with an arithmetic moment estimate. Keep the same fixed upper-strip A, and a positive-fraction collection C₀ of the original Chen roots. On every true prefix from i∈C₀ select k **distinct actual A-vertices visited** before a common later cut (the prefix can end at a different depth for each i, but every selected site must lie above that cut). These may be later prime-bearing centers; the original Chen site's inclusion contributes only one. Any such A-vertex is itself one of the original full-prime births. Its continuation is literally the same as the Chen history from that site, since f is shared.

Write `g_a=# {i∈C₀ : a selected on i's prefix}`. Suppose, for some m=m(X)→∞, the following incidence moment holds:

    Σ_{a∈A} g_a² ≤ |C₀| k²/m .                            (5)

Necessarily m≤k, since Σg_a=|C₀|k. This is an actual count of overlap **at visited prime birth sites**, not of all intersections, terminal labels, or potential alternative histories. It tolerates overlap of many prefixes. To see its effect, compute for each original i the cost `h_i=Σ_{a selected by i} g_a`. Its sum over C₀ is exactly Σg_a². Retain at least half of C₀ as C' by requiring `h_i≤2k²/m` (these are the new fixed C' birth labels, not a new A sample). At any common complete frontier below the selected visits, let c be its C' load. All k selected A-births for each of those c roots must lie in that very packet. With `g'_a` their local retained selected multiplicities,

    Σ_a g'_a = kc,
    Σ_a (g'_a)² = Σ_{i in this packet} Σ_{a selected by i} g'_a
                  ≤ 2 k² c/m.

Consequently their distinct A-birth count, and hence the full A-load a of that packet, is at least `(kc)²/(2k²c/m)=mc/2` by Cauchy–Schwarz. This yields `R(C',A)≪L/m` on every subsequent original cut. Combined with (3), one may test for a positive low-traffic fraction of these retained roots at thresholds `L√m` and `L²√m` (actual dry endpoint / exceptional PP respectively). It would suffice to prove k→∞ real prime-birth encounters for the given roots together with a second moment of shared prime visits smaller than the unrestricted quadratic scale by any growing factor. Neither physical disjointness of the full prefix nor control of mergers after the selected visits is required.

There is no established positive count of these selected true-prime encounters on dense Chen routes at present. In particular the short adaptive residue tests for unspecified large prime divisors are not a lower count of actual prime sides, and lower bounds for Maynard prime leaves on another sparse family are not substituted for (5). The virtue here is that the target involves only genuine early encounters with the **same complete prime births** and their overlap; the later deeply absorbed boundary is not used to establish the mixing statistic.
