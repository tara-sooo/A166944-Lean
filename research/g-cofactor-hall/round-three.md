# G round 3 — first-record saturation at the new scale, sharper spatial injection, actual clock reduction

2026-12-03 JST. Continuation on research/g-cofactor-hall-2026-12-03 from round-two commit 2f0baf2bf9ec14bbb3ebf67af2efcdc1e1a65f3d. Input: [third-round plan](https://github.com/tara-sooo/A166944-Lean/blob/748dbf1840d5905837550f075e3246d077936ba0/research/twin-prime-round-three/README.md), [derivations §3](https://github.com/tara-sooo/A166944-Lean/blob/748dbf1840d5905837550f075e3246d077936ba0/research/twin-prime-round-three/derivations.md). All results below are unconditional, except statements expressly made under finite-twin hypothesis to identify a necessary obstruction. No new external distribution hypothesis; paper proofs and finite audits, not a Lean formalization or a proof of twin infinitude.

## 1. Use the improved record scale without mistaking the supplying center for a twin

Write m(x)=min(lpf(x−1),lpf(x+1)), x∈6Z_{>0}, M_rec(w)=min{x:m(x)>w}. The integrated result (7) gives M_rec(w)≪_ε w^(16/5+ε) by the C1 prime-product distribution/lower linear sieve. Its providing semiprime center is NOT used as a twin witness. Only the upper bound on the minimum is inherited. Under finite twins, for sufficiently large w the actual first record is not twin, and then
    q_+(w)^2−1 ≤ x=M_rec(w) ≪_ε w^(16/5+ε).
Here q_+(w) is the next prime above w. This leaves the old G2 H-c high-position range w^(17/5+δ), but H-a still applies whenever its integer-cofactor length hypothesis holds. We now strengthen the obstruction in the actual record range, with a different band width and with the minimality information explicitly respected.

## 2. Exact 6-lattice injection radius and why simply lowering the cutoff cannot improve a fixed candidate system

For q≥5 prime the solutions of x≡±1 mod q in 6Z are two residue classes modulo 6q. Their two consecutive positive spacings are
    q≡1 mod6: 2q−2, 4q+2;
    q≡5 mod6: 2q+2, 4q−2.
Indeed their difference is a multiple of6 congruent to ±2 mod q, and the listed distances are complementary, sum to6q, and have the requisite congruences; these account for exactly the two solutions per period. The minimum is therefore 2d(q), with d(q)=q−1 or q+1 as in the replay. This improves G2's sufficient injection cutoff by a factor of about two.

For V=(J,J+h]∩6Z, J,h multiples of6, h≥12, diameter h−6. Put w=h/2+1, b=h+1. Every q>w has 2d(q)>h−6, so can hit at most one center in V. It is NOT asserted that q>w cannot add internal edges: only q>b has that property. A_w=(Reach_w(S)\S)∩R_w is a set of first captures rough at w. For a candidate set Q_x containing m(x) for every non-twin x in A_w, the same Hall lower bound as G2 holds with cutoff w instead of b. Thus one may work in windows of length about 2w, without increasing the capacity per actual late prime. If a prime q>w fires an internal edge later, no new coordinate is retroactively counted as a member of A_w.

There is an exact monotonicity obstruction. Fix a common set of candidate labels L_x, independent of cutoff (in particular keep the cofactor bands, wheel and residue tests aligned). For each cutoff c use Q_x(c)=L_x∩(c,∞), with true m(x)∈L_x for all non-twins. For any B⊆A_w partition into D={x∈B:m(x)≤b} and C=B\D⊆A_b by monotonic reach. The distinct actual factors of D belong to ∪Q_x(w) and lie in (w,b]. The set ∪_{x∈C}Q_x(b) is disjoint from those factors and contained in ∪_{x∈B}Q_x(w). Hence
    |B|−|∪_{x∈B}Q_x(w)| ≤ |C|−|∪_{x∈C}Q_x(b)|.
Taking maxima including empty B,C proves that the earlier-cutoff maximum Hall deficiency is no larger than the later-cutoff one. This applies to aligned candidates, not arbitrary cutoff-dependent bands. It also explains why the larger injection radius does not by itself generate a positive survivor deficit. It may still be useful when a physical supply estimate is available at w but not b; that would require controlling the real D loss.

## 3. Stronger common-candidate obstruction in the improved record range, even with minimality and prime cofactors

G2 H-c assumed coarse nonsingleton bands, polylogarithmic modulus and x sufficiently high relative to w; its exponent 5/17 was obtained using only the minimum possible band width. The third-round record upper bound invalidates that particular scale argument. Wider sublinear bands allow a new uniform obstruction that covers records far closer to the quadratic threshold.

### Theorem (record-compatible approximate prime products)

Fix exponents 7/12 < θ < β < 1, and C>0. Let w tend to infinity and suppose x∈6Z is w-rough, with
    w²+w^(1+β) ≤ x ≪_ε w^(16/5+ε).
The upper bound may be omitted if the power relationship is otherwise bounded; here we use exactly the third-round regime. Use any fixed Fermat wheel W of G2. For each candidate prime q, use a band [u,v] containing q, with v−u≍w^θ (uniform constants), and a modulus M≤(log x)^C all of whose prime factors are ≤w. M may vary with x, q, side or band. Choose
    I_w=[w+w^β/10, w+w^β/5].
Then for every prime q∈I_w, and either n=x+s, s=±1, the G2 side-specific deadline F_W(n) is ≥q for all sufficiently large w. Moreover there is a PRIME cofactor r≥q satisfying
    ceil(n/v)≤r≤floor(n/u),    qr≡n mod M,
    qr≠n,
and with y=qr−s∈6Z positive such that either y>x, or y<x and m(y)≤w. Thus the cofactor test supplemented by the necessary first-record property
    y<x ⇒ m(y)≤w
cannot reject these approximate witnesses. Indeed the same statement holds for an arbitrary rough x, without requiring its actual first-record property. This does not assert that n is composite, nor does it replace exact factorization qr=n by a sufficient condition; the witnesses are deliberately false products.

Proof. Since v−u=O(w^θ)=o(w^β), for large w all such bands lie in (w+w^β/20,w+w^β/4), and u,v∼w. For a fixed W the earlier Fermat proof gives F_W(n)≥sqrt(n)−O_W(n^1/4). The lower bound on x implies sqrt(n)−q≫w^β when x≤2w²; since β>1/2, the error is smaller. For x>2w² the gap is ≫sqrt x, so the conclusion also holds. Likewise n/v≥q for large w: at the minimum x, v,q≤w+w^β/4 and vq≤w²+(1/2+o(1))w^(1+β)<n. The cofactor interval contains the exact real value n/q. At least one of the open subintervals on either side of n/q has length ≫ n w^(θ−2), because
    n/u−n/v = n(v−u)/(uv) ≍ n w^(θ−2).
Use an interior subinterval of the longer side, away from n/q and endpoints, of comparable length; this ensures qr≠n. Enlarge M to M0=lcm(6,M) so n,q remain units and y∈6Z. If the chosen interval is above n/q, take the reduced residue a=n q^−1 mod M0. Any r there gives y>x, hence no first-record constraint on y. If below, choose a prime ℓ≥5, ℓ≤w, ℓ∤M0; one may take ℓ=O(log(2M0)+1) by the Chebyshev lower bound on the product of primes (or a fixed sufficiently large constant when M0 is bounded). Since q>w, ℓ≠q. Impose the extra congruence
    r≡2s q^−1 mod ℓ.
It is a nonzero residue. Combine it by CRT with a mod M0, yielding a reduced class mod M0ℓ, still bounded by a fixed power of log x. Any resulting r gives y−s=qr−2s a proper positive multiple of ℓ, hence m(y)≤ℓ≤w. The properness holds since qr∼n→∞.

Now use the unconditional short-interval prime theorem in reduced arithmetic progressions quoted and checked in G2 §4 (Thorner–Zaman, Refinements to the prime number theorem for arithmetic progressions, Math. Z. 306 (2024), arXiv:2108.10878v2 §1.2). It provides primes for modulus polylog(Y) in intervals of length at least Y^(7/12+ε0) times a fixed log power, for fixed ε0>0. Here Y∼n/w; the available length is ≫(n/w)w^(θ−1). Since n/w≥(1+o(1))w, for small ε0>0 with 7/12+ε0<θ,
    (n/w)w^(θ−1) / (n/w)^(7/12+ε0)
       = (n/w)^(5/12−ε0) w^(θ−1)
       ≫ w^(θ−7/12−ε0).
This absorbs every fixed log factor in the record regime. Thus the desired prime r exists uniformly, including in the class with the extra ℓ condition. It is a possible cofactor of the necessary prime/semiprime filter but not an actual cofactor of n. This proves the theorem. The same short-interval theorem with modulus 2 ensures I_w contains primes because β>7/12.

Corollary (scope). The revised first-record position bound alone cannot make this wide-band polylog-modulus test exclude all candidates; even with the explicit condition that the smaller approximate center already has a small factor, a candidate survives whenever the record lies outside the additive strip x<w²+w^(1+β). This is not a proof that records lie in that strip. For the actual first record, composite sides are not assumed semiprime: a PRIME candidate cofactor is an existence witness satisfying the stronger relaxed test, not an assertion that a prime-cofactor restriction is valid for all composites.

For a macroscopic gap x≥(1+δ)w² with fixed δ>0, one can instead take a fixed small εδ>0 with (1+3εδ)^2<1+δ, and all primes in [(1+εδ)w,(1+2εδ)w]. The same proof with θ>7/12 yields ≫_δ w/log w common candidates for every such rough x, by ordinary PNT. In a fixed window of h≈w or 2w, all centers satisfying the size and deadline hypotheses then have a shared block larger than the uniform two-dimensional sieve bound O(h/log²h) for the number of rough centers. Hall deficiency is zero for that relaxed candidate model. In the shrinking-gap theorem above the interval has length w^β, so this cardinality comparison with a whole window is NOT claimed; only nonemptiness on a selected record is proved.

For narrow bands v−u=O(1), this prime theorem does not give the same conclusion in the new scale. For integer-only cofactors, an analogous argument uses the existence of the residue class in the longer half if its length is much larger than lcm(6,M) times ℓ. In particular fixed M and x/w²→∞ still suffice for nonsingleton bands, with minimality-aware completion. Narrowing to exact products would trivially determine primality but gives no existence theorem. Thus the actual open question is an arithmetic exclusion of exact products on selected records, not another use of the same approximate data.

## 4. Switch to actual-clock direct zero: record-to-zero localization with a lower suffix cutoff

Use the fixed-cap canonical Negative MIN from [direct-zero-landing](https://github.com/tara-sooo/A166944-Lean/blob/a60d3b45e50aec5aa30f57428f3edc2ed45b3403/research/direct-zero-landing/README.md), not the static all-edge graph and not chronological increasing-stage MIN. A state (a,t) has a positive even remaining distance; start (x,3−x/2). At each arrival the eligible neighbor prime q fires if its even gate t≡0 mod2q on the a+1 side or odd gate t≡q+2 mod2q on the a−1 side is reached, choosing earliest arrival then least label. The displacement is q−1.

Let x be a first rough record, p=m(x), and R=max(3,max_{0<y<x,6|y}m(y)) be the previous record label (maximum over smaller lattice centers). Then R<p and x=M_rec(R), including the first record with the convention R=3. For every positive even a<x at least one neighbor has a factor ≤R: on 6Z by definition, and otherwise by the factor3. Thus the canonical first event with cutoff p followed by a suffix with cutoff R reaches 0, regardless of the phase at the switch. The original fixed-p path also reaches 0 but is NOT identified with the reduced-cap suffix; later least-winner times can change. The lower suffix cap is an allowed distinct experiment and is not used to claim a theorem about every original direct-zero path.

This localizes the unbounded direct-zero source set much more sharply than the primorial construction: for every ε>0 there is an unbounded sequence of true canonical fixed-p zero landings x with
    R<p,   x≪_ε R^(16/5+ε) ≤ O_ε(p^(16/5+ε)).
Under finite twins all sufficiently large such records satisfy x+1≥p², and the same upper bound gives
    R ≫_ε (p²−1)^(1/(16/5+ε)).
Thus the previous record label cannot be smaller than about p^(5/8−o(1)). The condition that all such localized canonical direct zeros with sufficiently large p satisfy x+1<p² would now suffice, rather than an exclusion for every direct zero regardless of x. This is a localized implication and a shortening of the existing direct-zero search domain, not a new twin lower bound. Excluding just the non-twin first-record subclass is still equivalent to the desired unbounded result (excluding all sufficiently large ones is sufficient but stronger than requiring an unbounded good sequence).

**Exact first-event clock constraint.** At the start only the prime p is eligible (it is the minimum of both neighbors, and p cannot divide both). For p>7 write n=x+s=kp, s=±1, k odd. The first waiting time τ and post-event height H1=2t+a are determined by the side and k mod4:
|side s|k mod4|τ|H1|
|---|---|---|---|
|+1|1|(p−7)/2|0|
|+1|3|(3p−7)/2|2p|
|−1|3|(p−1)/2|6|
|−1|1|(3p−1)/2|2p+6|
Proof: substitute t0=3−(kp−s)/2 into the next permitted arrival in the corresponding congruence class. The change in H is 2τ−(p−1), and initial H=6. Values for p≤7 require the next strictly later tick; they are not covered by the table. Thus the first move gives at most 2p+6 height, and in two classes at most 6, independently of the absolute x.

**Necessary real suffix budget.** Use either the original cap p or the deliberately reduced cap R; denote the suffix cap by c. After the first event the remaining displacement is D=x−p+1. In the subsequent zero-reaching path, classify an event as fast if τ≤(q−1)/4; otherwise slow. For actual events waiting is ≤2q, since that label's own next gate would occur within 2q. Fast height change ≤−(q−1)/2; slow change ≤5(q−1) (q≥3). Nonnegative height at the end implies G_fast≤2H1+10G_slow, where G are actual suffix displacements. Consequently
    G_slow ≥ max(0,(D−2H1)/11),
    #slow suffix events ≥ max(0,(D−2H1)/(11(c−1))).
For the reduced cap c=R, H1≤2p+6 yields #slow≥(x−5p−11)_+/(11(R−1)); in the two low-height classes the numerator strengthens to x−p−11. Under finite twins and x≥p²−1 this gives ≫p²/R actual slow events on the reduced path. Each slow event's source has minimum neighbor factor > (q−1)/8, since any smaller allowed factor would force a strictly earlier gate (the definition uses a strict slow inequality). This is a clock-conditioned necessary arithmetic constraint, not an upper bound on the number of slow events. It avoids postulating a stationary phase or pooling distinct paths. The remaining direct-zero step is to contradict this supply of slow sources/relays in the localized interval or otherwise show a record below p²−1 at unbounded p; no such contradiction was obtained.

## 5. Executed finite checks

Run node round-three-audit.mjs. It constructs an SPF table to 12,000,001 and uses direct low-prime divisibility in graph replay; the independent actual factors are used for validation of candidate membership. The code is finite, not a proof of asymptotic statements.

- Exact lattice spacing: all 301 primes 5≤q≤2000 checked by enumerating one period, two solutions and both gaps.
- 240 windows (48 at each of five fixed bases and widths 240,480,720,1200,1800), with deterministic top-quarter starts. At the earlier cutoff w=h/2+1, 5,910 first captures, 24,850 unreached losses, 104 unreached remaining; 30,864 initial unreached coordinates. A_w has 1,811 incidences, 996 true twins and 815 future deaths. A_b has 1,320 incidences. Every coordinate's once-only conservation verified at every stage through the respective cutoff. Three parameter settings per window, 5,433 candidate membership checks, no real minimum factor omitted; 102/720 earlier-cutoff Hall bounds positive, 0 strictly better than the later b-cutoff bounds. The compared finite bands start at each cutoff, not aligned; the theorem in §2 is independent of this diagnostic. The audit does not re-run the G1 172/whole artificial tree or G2 controls, which remain at their pinned commits.
- Every spatial record through 12,000,000 (69,010 records) is a true twin center, so ordinary canonical p-cap and reduced previous-record cap both land zero. Formula checked for 69,009 records with p>7. 1,190 predetermined non-twin nonrecord controls with p>7 all stop positive and satisfy the first-clock formula. This does not sample the hypothetical large non-twin record paths needed in §4.
- Separate approximate-prime-product diagnostic on 48 predetermined rough nonrecord points (12 each, w=31,61,101,151). For 1,259 eligible side/prime combinations, 947 have a nonexact prime product surviving the simple order/small-factor test; 184 have a smaller approximate center marked with factor 11 on the other side, and 763 have a larger approximate center. These are finite controls, not actual first records; the general minimality-compatible obstruction is §3. The code picks one witness per side/prime combination and prefers a smaller marked one if found. It uses band width ceil(w^0.8), modulus210. Results file retains aggregate counts, representative examples and first/last twelve records, not all 69,010 individual record entries; initial full-output transfer was too large, hence the compact output, reproducible by code.

## 6. Restart point

The third-round improved C1 record location is incorporated but is not a primality certificate. In the record range, the wide-band relaxed cofactor method is now rigorously obstructed even if its fake products are required to obey record minimality. The theorem leaves narrower bands and the additive near-square region, and does not rule out a new exact arithmetic estimate. For the G direct-zero route prioritize the original canonical clock on actual first records: first height in {0,6,2p,2p+6}, localized x≪R^(16/5+ε), lower-cap suffix as a separate controlled experiment, slow displacement budget. A successful result would bound the actual slow-source/relay supply on one unbounded record subsequence below the necessary budget, or establish x+1<p² directly. Merely counting artificial terminal trees, refining exact factor search, or adding finite twin examples does not resolve that residual. No asymptotic positive Hall deficiency, non-twin direct-zero exclusion, unbounded twin witness, or Lean verification was obtained. No claim of new literature priority.

Sources: third-round integrated §3 (above) for the Pascadi/Iwaniec-derived location bound; [G2 §§2,4](README.md) for Fermat and short-interval AP theorem, [G1](../g-first-capture-fermat/README.md) for monotone replay, [old record-greedy §1](https://github.com/tara-sooo/A166944-Lean/blob/8aed7dfdeeb9cf518b43cf9fb6d00c4bc4cc0733/research/record-greedy-basins/README.md) for first-hole zero landing, [direct-zero source](https://github.com/tara-sooo/A166944-Lean/blob/a60d3b45e50aec5aa30f57428f3edc2ed45b3403/research/direct-zero-landing/README.md) for canonical gate and earlier height budget. This round derives the widened-band and record-minimality-compatible application from the already verified short-interval theorem; no new external literature search was performed.
