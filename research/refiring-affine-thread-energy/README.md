# Single-orbit prime refiring: affine threads, intersection energy, and batched cofactors

2026-12-02 JST. Independent branch from 08b14642dca5af514152f357e3f3bab1cd27782a (local-cut-certificates). All previous branches preserved. Paper-level deductions; no Lean certification or completed twin-prime proof. No claim of literature priority. The new spatial inequalities are unconditional; the five authorized conjectures are not used. Statements assuming finitely many twins are explicitly indicated.

## 0. Pinned inputs and model boundaries

- [Independent route shortening / proof dependency audit](https://github.com/tara-sooo/A166944-Lean/blob/30100960f2072618db11099e8567a8cc40277dd8/research/independent-route-shortening/README.md), §§1–3. Final physical repeat current, first-use budget, far cut.
- [Five-assumption cross-route study](https://github.com/tara-sooo/A166944-Lean/blob/d38d9dcc455625346888802db675024616bdf0ec/research/five-assumptions-unconditional-routes/README.md), §§5,6,8,9. Stage-new current, cofactor roughness at slow events, finite-twin spacing. Authorized assumptions: Dirichlet GRH, ordinary fixed-shift two-point Chowla, corrected ordinary two-point Elliott under uniform strong nonpretentiousness, Erdős–Pomerance joint Dickman at fixed exponents, Jacobsthal h(k) << k²/(log log(3k))². None used below.
- [Local cuts and protection](https://github.com/tara-sooo/A166944-Lean/blob/08b14642dca5af514152f357e3f3bab1cd27782a/research/local-cut-certificates/README.md), §§5–6,8,10. Local single-path repeated displacement, high incoming source-sieve, short strip stopping.
- [Critical transport recurrence](https://github.com/tara-sooo/A166944-Lean/blob/bcc656c95c51cfaa0b720931d65350363e876e4f/research/critical-displacement-current/transport-recurrence.md), §§1,3,5–7. W0, S_w, disjoint same-label gaps and weighted overlap across bands.
- [Chronological direct zero](https://github.com/tara-sooo/A166944-Lean/blob/ec323b9a95d64172aa4ace93dfacc3820ee8da88/research/direct-zero-landing/README.md) and [tier supply](https://github.com/tara-sooo/A166944-Lean/blob/a60d3b445e50aec5aa30f57428f3edc2ed45b3403/research/direct-zero-landing/tier-supply.md). Actual clock race, direct-zero gateway, low-only barriers, slow displacement lower bound.
- Prior original GCD recurrence research (retrieved on research/prime-power-refiring-cell-charge-2026-11-23): [reuse word congruence](https://github.com/tara-sooo/A166944-Lean/blob/research/prime-power-refiring-cell-charge-2026-11-23/research/2026-11-22-reuse-word-congruence-obstruction.md), [return-span CRT](https://github.com/tara-sooo/A166944-Lean/blob/research/prime-power-refiring-cell-charge-2026-11-23/research/2026-11-22-return-span-entropy-permutation-lattice.md), [overlap permutation energy](https://github.com/tara-sooo/A166944-Lean/blob/research/prime-power-refiring-cell-charge-2026-11-23/research/2026-11-22-return-overlap-CRT-energy.md), [prime-power cell charge](https://github.com/tara-sooo/A166944-Lean/blob/research/prime-power-refiring-cell-charge-2026-11-23/research/2026-11-23-prime-power-refiring-cell-charge.md). The new invariant does not require two permutation blocks or an identical repeated word. The prime-power charge theorem is not a bound on prime-only spatial events here.
- Context proof-strategy policy (canonical GRH lane, 2026-12-01): minimize mathematical difficulty, not assumption count. The dependency audit above was read. Inherited analytic estimates used as premises; not a fresh independent audit of their sieve proofs.

Greedy: positive x in 6Z, p(x)=min(lpf(x−1),lpf(x+1)), d(p)=p−eps(p), eps=+1 for p=1 mod6, −1 for p=5 mod6. Only edges p≤w. Critical X=6 floor(w²/48), L=log X, S_w=sum_{5≤p≤w}d(p)=O(X/L). Positive terminal above w within X is twin, since X+1<w². Single decreasing path; no mass estimates below.

Chronological MIN: at positive even x with current time n, select least prime q≤cutoff firing at first eligible t>n, even t with q|t and q|x+1, or odd t with q|t−2 and q|x−1. x decreases by q−1. For own cutoff p(A) start A∈6Z, n=3−A/2, hold p(A) throughout. Slow means wait tau>(q−1)/4 and gives p(x)>(q−1)/8; NOT every chronological winner has this roughness. A composite direct zero from A has p(A)≤sqrt(A+1); slow displacement above A/22 is ≥A/22−O(1), inherited. Unbounded direct-zero retirement prime follows from the primorial reset argument, not from a greedy equivalence.

## 1. A single-path transfer between insertion reuse and physical repeats

For each tagged greedy final path the stage of an elementary traversal equals the running maximum label of the prefix ending at that traversal. Indeed a prefix cannot be reached until every edge in it is inserted, and at the stage of its maximum label each lower edge is already present; equal-max edges are inserted in descending source order, which is their order along the decreasing prefix. Thus the tag traverses the prefix by that stage, and not before. Insertion-new events are those at the current running maximum (including ties). Stage-reused events are strictly below it.

For one path, or a contiguous segment of it, write D=total displacement, J=stage-new displacement, U=stage-reused displacement, F=physical first-label displacement, R=physical repeated-label displacement. First/record status may refer to the whole preceding path. Then D=J+U=F+R, R−U=J−F. More strongly the displacement-weighted symmetric difference of the stage-reused and physically repeated events is at most J+F: a repeat not reused is new-stage, a reused event not repeated is a first-label event.

Here is a uniform *local* error bound on these two kinds of status, with no ancestry weights. On a segment restart both records and first-use accounting for an upper bound on J,F (the real J,F are subsets of the restarted ones). Set B≥2, z=B^(1/20). Each block of constant running max p has displacement H_p; different max blocks are disjoint. Its p-source cofactors m=(x±1)/p are distinct (same m implies sources at distance ≤2, impossible on 6Z) and lie in an interval of length H_p/p+O(1). For p>z, they avoid primes <z. The standard dimension-one upper sieve on blocks of length B gives O(B/log B) such m uniformly in block position, using sieve level B^1/2, and hence J_p << (H_p+B d(p))/log B. All running maxima ≤z occur in the initial low-only segment. The primorial barriers at multiples of P_z=6 prod_{5≤r≤z}r cannot be crossed by such edges: subtract the multiple, the nonzero residual center is a positive multiple of 6 and its eligible q has q≤residual+1, so d(q)≤residual. At the multiple no low label exists. Thus
    J ≤ P_z + C(D+B S_w)/log B,   F≤S_w.          (1)
The constant is independent of the path and segment. This is the local form of the earlier total stage estimate. With D≤X, B= floor L, (1) gives uniform O(X/log L) symmetric difference. More locally, let h=X/L^theta, 0<theta<1, D≤h+O(w), and take B=floor L^a with 0<a<1−theta. Then P_z=X^o(1), B S_w=o(h), F=o(h), and the weighted symmetric difference is o(h). Hence a margin of order h in either stage-reused or physical-repeat displacement is actually transferable to the other on a single local path. This does NOT transfer pointwise label identity, stage-conditional law, heavy-edge weight, or any clocked event.

## 2. Common spatial framework and affine thread invariant

Take any strictly descending even-coordinate word, retain events i=0,...,n−1. Let their source x_i, selected odd prime p_i≥Y>5, and selected displacement d_i=p_i−eps_i, eps_i∈{−1,+1}. Assume p_i divides x_i−s_i, s_i∈{−1,+1}. All omitted actual displacements between i and i+1 are
    e_i=x_i−x_(i+1)−d_i ≥0, even.
Let m=n−1, E=sum e_i, S_i=x_0−x_i. This is a subsequence of actual events, not a fictitious least-label trajectory. Both greedy and chronological MIN satisfy these hypotheses, including ANY selected subset of slow MIN events (then eps_i=+1). For the original increasing horizon gcd recurrence restricted to events whose actual increment equals an odd prime, apply x=−C and flip s; composite increments are omitted relay displacements. An event merely divisible by a prime is not covered by its d=p±1 rule.

For consecutive occurrences i<j of a fixed p, put N=j−i and D=S_j−S_i. Divisibility gives
    D−N p−(s_i−s_j) ∈ p Z.                        (2)
Call the return coherent when this integer is zero; otherwise a wrap. A sufficient no-wrap condition is N(W+1)+sum_[i,j)e_l+2<p when all selected p lie in [Y,Y+W]. In the coherent case N is EVEN (D and s_i−s_j even, p odd).

Split each label's chronological list at wraps. Each resulting thread a has fixed prime p_a and a single affine line in event-index coordinate:
    L_a(t)=p_a t+b_a,   b_a=S_i+s_i−i p_a
for ALL occurrences i belonging to a. This follows exactly from (2); no stochastic assumption, conductor bound or prescribed return order. A thread can span arbitrarily many events and other threads. Its closed active index interval is [first index,last index+1]. Distinct same-prime threads have disjoint interiors, possibly meet at one endpoint. This is different from disjoint same-prime spatial return intervals, but follows from the same consecutivity rule.

For adjacent selected events i,i+1 in different-label threads a,b, evaluate both lines at i+1:
    L_b(i+1)−L_a(i+1)= e_i−eps_i+s_(i+1)−s_i,
    |L_b(i+1)−L_a(i+1)|≤e_i+3.                   (3)
Both active index intervals contain i+1. If adjacent labels are the same, they cannot be coherent (N=1), so (2) and e_i≥0 give e_i≥p_i−3≥Y−3. Consequently the number M_same of equal-label transitions is ≤E/(Y−3). This proves, rather than presumes, that chronological slow and greedy returns share the line geometry even when omitted events differ.

## 3. The pair-intersection energy (new deterministic inequality)

For unordered different-slope thread pair a,b let M_ab be the number of actual adjacent selected-event transitions between them, in either direction. The integer indices i+1 of those transitions are distinct. Two lines differ by (p_b−p_a)(t−t0); for any M distinct integer times the sum of |t−t0| is ≥floor(M²/4). Proof: sort times and pair the two extremes, then the next two, etc.; the pair difference is at least M−1, M−3,..., summing to floor(M²/4). Therefore
    sum_{a<b,p_a!=p_b} |p_a−p_b| floor(M_ab²/4) ≤ E+3m.        (4)
Each actual transition is charged ONCE. No double charge of a relay by its enclosing return intervals is needed in (4). Contrast earlier permutation-block inversion energy: (4) applies to any retained word, with branching return intervals, no permutation pairing.

Let T be number of threads, k number of distinct labels, c=max number of older different-slope threads whose active interval overlaps a newly starting thread at its start. c≤k−1: two older threads of the same prime cannot overlap at a start belonging to a different prime, since their only possible common endpoint is the later thread's own start. Set H_c=sum_{j=1}^c 1/j, H_0=0. Among intersecting unordered different-slope pairs, P≤c T and sum 1/|p_a−p_b|≤T H_c: for a newly starting thread the jth label on either side has difference≥2j. All transitions in (4) belong to these pairs. Since M−1≤2 sqrt(floor(M²/4)) for M≥1, Cauchy gives
    m−M_same ≤ c T+2 sqrt(T H_c (E+3m)).           (5)
This controls overlap by actual relay, not just the number of overlapping return intervals. For E≤B m and B≤(Y−3)/4, use 2 sqrt(T H_c (B+3)m)≤m/4+4 T H_c(B+3), and M_same≤m/4, to get
    m≤2 C T,  C=c+4(B+3)H_c.                     (6)
The c=0 case implies m=0 under these conditions.

## 4. Paying for line wraps: variation, overlap and contraction

For a broken return interval I=[i,j) of label p, (2) implies the following nontrivial local cost:
    p−2 ≤ sum_{l∈I} (|p_l−p|+1+e_l).             (7)
Indeed D−N p=sum(p_l−p−eps_l+e_l); subtract s_i−s_j, take absolute values, use that a nonzero multiple of p has magnitude≥p. Define normalized broken-return variation
    V=sum_{I broken return of p} [sum_{l∈I}(|p_l−p|+1+e_l)]/(p−2).
Then T−k≤V. This is an exact arithmetic charge, in general WITH overlap; do not regard V as disjoint relay. From (6),
    m≤2 C(k+V).                                  (8)
In particular, for m≥4 C k, V≥m/(4 C). This applies even with broad label support, and forces either true wrap variation or intersection capacity, not merely a repeat count.

When p_i∈[Y,Y+W], let h be the maximal depth of the broken return intervals [i,j) in index coordinate. For each fixed label these intervals are disjoint, so h≤k. Sum (7) with denominator≥Y−2 and depth h:
    T≤k + h((W+1)m+E)/(Y−2).                      (9)
This uses the actual overlap multiplicity h rather than erroneously adding nested relay costs as disjoint. Combining (6) and (9) gives a closed contraction:
    if B≤(Y−3)/4 and 4 C h(W+1+B)≤Y−2,
    then m≤4 C k.                                (10)
For no-wrap words h=0, T=k, and m≤2 C k. The estimates are valid with arbitrary per-transition relays, requiring only the average E≤Bm over the word. No fixed bound on the number of repeats per label or word length. The maximum h and c are determined by the actual return/thread intervals; upper bounds may be substituted in C and (10). This is a genuine uniform exclusion theorem for long narrow-band words. It is not a theorem that every full greedy path or direct zero has narrow-band support.

## 5. A subquadratic two-tier barrier (unconditional)

Let all events in a contiguous actual segment belong either to primes ≤u or to [Y,Y+W], and assume u<Y. Low-only consecutive segments have displacement ≤P_u, where P_u=6 prod_{5≤r≤u}r in greedy, 2 prod_{3≤r≤u}r in chronological MIN; low primes cannot cross these multiples. For the latter, subtract the even multiple: residual even y>0, eligible q≤y+1 and d=q−1≤y, while at y=0 no eligible factor. This does not need a clock reset or any equality to a greedy low trajectory. All relays between high events and both outside low tails are bounded by B=P_u. If there are k high labels, take c≤k−1,h≤k. From (10), when
    B≤(Y−3)/4,  4 k [k−1+4(B+3)H_(k−1)](W+1+B)≤Y−2,
the full displacement is at most
    D ≤ 2B + (Y+W+1+B)(1+4 k [k−1+4(B+3)H_(k−1)]).       (11)
If there are no high events D≤B.

For example any fixed 0<alpha<1/3, W≤Y^alpha, B≤Y^alpha/log² Y gives k≤W/2+1, C=O(Y^alpha), 4 C h(W+1+B)=O(Y^(3alpha))=o(Y). Thus D=O(Y^(1+2alpha))=o(Y²). Can choose u=c0 log Y with sufficiently small c0 and primorial upper bound to satisfy B. For sparse support the explicit k condition is better than the worst-case width count. This applies to *all* spatial words generated by either of the actual dynamics on that two-tier support, not only a particular repeated motif.

Twin consequences:
- Greedy: in the critical slab Y comparable to w, h0=X/(log X)^theta, 0<theta<1. A fresh path from B0+h0 above macroscopic cut B0, restricted to such two-tier support until stop or crossing, cannot cross because (11)=o(h0). Hence it terminates at a positive twin center. If on unbounded slabs one can find such a path, twin infinitude follows.
- Chronological: own-cutoff direct zero with retirement p comparable to Y and all labels either ≤u or in [Y,Y+W] is impossible for a non-twin at large Y, since A=D=o(Y²) while A+1≥p². More generally (10) excludes a long local selected-prime subword if its omitted relay average and actual wrap depth are small, even when labels elsewhere are arbitrary. No assertion that a general direct-zero has two-tier support, or that most slow displacement occurs in one such band.

## 6. A clock-specific lift (not a greedy transfer)

For chronological selected prime events, let t_i be actual arrival time, with s_i=+1 for x_i−1 divisible by p_i (odd arrival t_i=2 mod p_i), and s_i=−1 for x_i+1 divisible by p_i (even arrival t_i=0 mod p_i). Since p_i≥5 cannot divide both, this is well defined. Then t_i−s_i−1 is divisible by p_i. Define corrected doubled height Q_i=2t_i+x_i−3s_i−2, an odd multiple of p_i. For a coherent return i<j of p with N=j−i even, write t_j−t_i=ell p+s_j−s_i. Exact identity:
    Q_j−Q_i=(2 ell−N)p.                           (12)
Thus if |Q_j−Q_i|<2p, then ell=N/2 and the corrected time also lies on an affine line of slope p/2 along that return. This uses actual clock congruences, not a comparison of greedy and MIN histories.

For fixed delta>0, retain only strong-slow events tau≥(1/2+delta)(p−1) in [Y,Y+W]. Assume the Q-values of retained events lie in an interval of length <2Y, and (1/2+delta)(Y−1)>(Y+W)/2+1. In a coherent return N≥2, the total elapsed time is at least the sum of the N actual waits at the next N retained events, even with omitted events. This exceeds N p/2+2, contradicting (12). Hence every return in this selected word is a wrap; T=n. With E≤Bm, (9) yields n≤k+h(W+1+B)(n−1)/(Y−2). In particular if h(W+1+B)≤(Y−2)/2 then n≤2k (indeed n≤2k−1). This is a sharper clock-specific restricted theorem. The standard slow threshold tau>(q−1)/4 does not imply strong-slow, and general direct-zero height is not known to stay in a narrow band. These limitations are essential.

## 7. Batched cofactor packing: a different way to force genuine high multiplicity

Now use the roughness hypotheses that were NOT required for (2)–(12). Consider one actual greedy path in a critical slab X, or the slow-event subsequence of a chronological path in an interval of length ≤X with cutoff w=O(sqrt X). The chosen events have q≤w and d=q±1. In a greedy event p(x)=q; in a slow MIN event p(x)>(q−1)/8. For a fixed q and either source side s, x=qm+s, both m and qm+2s avoid primes <(q−1)/8 (m=1 allowed). Distinct occurrences have distinct m: equal cofactors would imply source difference≤2, but any two q occurrences are separated by at least q−1. Use only q≥K with K→infinity. Group the consecutive same-q return gaps into batches of K gaps; each batch has K+1 occurrences (adjacent batches share the boundary occurrence). Charge the K repeated events to the batch interval from its first to last source, length G. First occurrences and incomplete final batches total at most K S'_w, S'_w=sum_{q≤w}(q+1)=O(X/log X).

Uniform dimension-two upper sieve in m for the forms m,qm+2s, excluding 2 and sieving by odd primes r≤K^(1/20), gives O(M/log² K+K^1/2) candidates in any interval of length M, via level K^1/2 and the two distinct roots for r≠2,q (q≥K). Singular factors uniform because q is outside the sieve and the fixed difference is 2. Apply to each sign; M≤G/q+O(1), M≳K by distinct cofactors. Hence
    G ≥ c q K log² K,    K d/G ≤ C/log² K.        (13)
This does not require prime cofactors or the absence of twins. If additionally q>C0 X^(1/3), sources macroscopic, finite twins force prime cofactors and successive same-label spacing ≥4q−2 by the earlier lemma; that lower bound alone is weaker than (13) for growing K. Do not assume all chronological winners are rough.

Allocate the batch charge K d uniformly over its realized spatial interval. Per q batch intervals have disjoint interiors, so density at any point is at most C/log² K per active q. Let H=X/L^theta and K=floor L^a, 0<theta<1, 0<a<1−theta. Long batches G>H have pointwise total density ≤K S'_w/H, hence integrated total ≤X K S'_w/H=o(X). First/incomplete total o(X). Thus if the chosen q≥K events carry ≥eta X displacement for fixed eta>0, then short full batches carry ≥eta X−o(X). On the region where at most eta log² K/(4C) distinct batch labels are active, at most eta X/4 is charged. For large X at least eta X/2 of actual batch charge is allocated where ≥c eta log² K distinct labels each have K+1 same-label occurrences within a spatial window of width ≤2H. This is a local high MULTIPLICITY requirement on one path, including many individually short returns, not the previous two-endpoint dense-overlap condition. The depth threshold is weaker than the previous L^1.5 intermediate-gap-only threshold, but each active label now has growing multiplicity. No arbitrary ancestral density enters.

Combine with the affine contraction: on a selected word consisting of any one narrow band, all omitted events counted in E, if (10) holds then n≤1+4Ck, regardless of K. In particular such a word cannot contain k distinct complete K-gap batches for K>4C+1. More generally if k_b of k labels carry complete batches, (10) implies K k_b≤4C k (since n−k≥K k_b). This is an actual arithmetic limitation on batch overlap, not a proof that the dense batches in (13) satisfy narrow-band width, small E, or small h,c. When B=O(1) and k_b comparable to k, growing K forces C≫K, hence c grows (or wrap contraction fails). On broad bands, large wrap variation is another possible obstruction.

## 8. Incoming protection is complementary, not a path-equality principle

The unconditional prior source-sieve bounds incoming high labels q≥T at a phase-determined position y, for a low wheel P=6 prod_{q≤U}q≤X^c, U≤C log X, T^eta>U. Fraction of exceptions O((log(2U)/log T)^2) in the true phase translate, and the union bound extends to R phase-determined positions. For chronological MIN the same argument applies to incoming SLOW high labels because their sources are q/8-rough; it cannot cover arbitrary chronological winners. No transfer to an adaptively chosen late root is used here.

A simple deterministic application: every retained high edge whose landing is inside a protected-position set would be a counterexample to protection, and all landings along the descending path are distinct. Thus an interval containing b unprotected positions can have at most b retained high edges landing inside it, plus at most one exiting edge. This can exclude complete K-return batches within a genuinely protected short strip, without any independence. If an entire strip of width h0 is protected for all q>u and h0>w+1+P_u, a greedy path freshly started at its top cannot cross: before its first high edge (which cannot land inside) the low block has length≤P_u, and the high edge cannot exit from that height with length≤w+1. A terminal above the cut is a twin. The existing sieve union bound supplies protection on short, typically polylogarithmic, strips for much higher T, NOT this macroscopic strip with h0>w+1+P_u. It does not prove this certificate feasible or control later relays. This is why protection is not silently turned into an upper bound for the affine wrap or batch statistics.

## 9. Status and next concrete tasks

Unconditional: (1) is an actual single-segment implication between stage reuse and physical repeats at h=X/L^theta. (2)–(11) are purely spatial, cross-model exact implications and a subquadratic two-tier exclusion. (12) is a clock-specific strengthened restricted theorem. (13) is a uniform cofactor sieve on one path, conditional only on the inherited standard sieve method/roughness lemma, no conjecture. Finite-twin contradiction is used only for the prior enhanced spacing or interpreting witness scales. Five conjectures available but not used. No entropy or distribution of ancestor masses, no invented quantitative rates.

To obtain a twin proof still need a way to select an unbounded fresh path whose local displacement is prohibited, or force a general large composite direct zero into one of the restricted exclusions. The new obstruction is quantitative: substantial repeated transport that avoids the contraction must have high thread intersection degree, large omitted relay, or high normalized wrap variation (7)–(10); batched roughness also demands many repeatedly occupied labels when high displacement is macroscopic. Wide and multiscale support, small-label slow displacement, high clock winding, and arbitrary late visits remain uncontrolled. Current five assumptions supply fixed/phase laws, not an estimate of actual wrap variation in adaptive words. Nothing in these deductions proves the full residual is small. In particular it would be invalid to sum a narrow-band bound over all labels without charging cross-band relay; E may count almost the whole path for each band. Investigate an overlap-safe cross-band decomposition of the normalized variation V and whether non-wrap chains can be forced by actual arithmetic of high cofactor intervals. Full twin-prime infinitude remains open.

Finite audit: see audit.mjs, executable with Node; tests exact identities on real greedy and own-cutoff MIN paths and separately labelled arithmetic-only controls. The sieve asymptotics are paper arguments, not numerical results or Lean theorems.


## Cofactor-spacing refinement under the finite-twin hypothesis

Restrict the selected word to sources in a macroscopic interval [cX,CX], with
C0 X^(1/3) <= q <= C1 sqrt(X), for sufficiently large fixed C0, on a greedy
path or the slow-event subsequence of chronological MIN. The earlier
cofactor lemma applies: the cofactor of x±1 divisible by q is prime, tends
to infinity, and distinct same-q sources have distinct cofactors. Under
finitely many twin primes their difference is at least 4 (for sufficiently
large X), so same-q sources are separated by at least 4q−2. The selected
distinct prime labels themselves are also separated by at least 4.
These are deductions under the finite-twin hypothesis, not unconditional
prime-spacing statements.

A coherent same-q repeat has even index gap N and source gap
Nq+s_i−s_j. N=2 is impossible by the cofactor spacing; hence N>=4.
In particular the same unordered pair of different-slope threads cannot
be traversed on successive transitions: an ABA pattern would repeat A
coherently at index gap 2. Its transition times are therefore spaced at
least 2. The median-distance argument in the intersection-energy proof
doubles, giving

    2 sum_{a<b, p_a!=p_b} |p_a−p_b| floor(M_ab^2/4) <= E+3m.

Pair by pair, the absolute line separation is bounded above by its
allocated relay sum plus 3M_ab. Each pair with M_ab>=2 thus consumes
at least max(0, 2|p_a−p_b|floor(M_ab^2/4)−3M_ab) relay, which is at
least 2(M_ab−1) because |p_a−p_b|>=4. The sums are over disjoint
transition sets; in particular

    E >= 2 sum_{a<b, p_a!=p_b} max(0,M_ab−1).

For E=0 there are also no same-label consecutive selected events, so
the thread sequence is a trail without a repeated unordered edge and
m<=P<=cT. In the no-wrap case T=k, giving m<=k(k−1)/2; a single label
has at most k−1 incident transitions. With wraps, use the earlier bound
T<=k+h(W+1)m/(Y−2). If 2ch(W+1)<=Y−2, then m<=2ck.
This uses actual cofactor spacing to constrain cross-prime interval
overlap, and does not identify the three models' repeated-event statistics.
It does not exclude trails of many labels, nonzero relay, or large wrap
variation in general.

## Slightly wider unconditional narrow-band regime

For W tending to infinity the ordinary uniform upper-bound sieve for
prime counts in an interval of length W gives k=O(W/log W), independently
of Y. If B<=W/(log W)^2, c,h<=k and H_c=O(log W), then the previous
C is O(W/log W). The contraction therefore applies when
W^3/(log W)^2=o(Y), for example W=Y^(1/3)(log Y)^(2/3−epsilon)
with fixed epsilon>0. Low primorial <= B, high-band support and two
bounded outside tails give D=O(Y W^2/(log W)^2)=o(Y^2).
The use of the standard sieve here is paper-level, not a new sieve proof.

## Reproducible finite checks and limitations

audit.mjs was executed in V8 before committing its identical source;
the original test run reported:
```json
{"greedyRoots":2353,"chronRoots":1579,"greedyEvents":27781,"chronEvents":6174,"literalTickRoots":44,"stageChecks":27781,"stageDiff":275370,"repeatEvents":13978,"words":16539,"wordEvents":116053,"returns":47583,"coherent":12844,"wraps":34739,"transitions":99514,"sameTransitions":3535,"pairMultiTransitions":7911,"energyPositive":5454,"contractions":3434,"contractionsWithRepeat":382,"clockChecks":1984,"clockLocked":275,"strongSlowEligible":25,"strongSlowReturns":0,"roughChecks":31102,"batches":9840,"batchGapChecks":26279,"arithmeticWords":602,"arithmeticCoherent":40,"arithmeticWraps":1465}
```
Word incidences include subsampling and 602 separately generated
arithmetic-only controls; they are not independent actual trajectories.
The strong-slow selection had no repeats, so its exclusion has no
nontrivial positive-repeat test in this sample. The two refinements
above were derived after this audit and are paper deductions, not
separately executed tests. No Lean kernel check or new asymptotic sieve
verification was performed. No proof of twin prime infinitude or
literature-wide priority is claimed.

The exact Context proof strategy audit was additionally consulted:
https://github.com/tara-sooo/ChatGPT-Context/blob/main/context/projects/ai-math-lean--proof-strategy-audit.md
(blob 6c33663ab79b926c7b9a9de59946f8959c50614e at retrieval).
The restrictions of the new certificates are explicit: no general
bound on relay or wrap variation, no demonstrated unbounded supply
of actual trajectories obeying the support hypothesis, and no
identification of finite checks with asymptotics.
