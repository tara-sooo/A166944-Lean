# Record minima and the clock-reset least-prime forest

2026-12-01 JST. Independent research branch from direct-zero checkpoint a60d3b45e50aec5aa30f57428f3edc2ed45b3403. Paper deductions plus executed finite certificates; no Lean kernel verification, no proof of twin-prime infinitude, no claim of literature novelty. The chronological MIN and mass-inflow lanes are unchanged.

## 1. Record reduction, its scope, and why clock freedom matters

For positive A in 6Z write p(A)=min(lpf(A-1),lpf(A+1)). Let M(z) be the least positive multiple of 6 with p(A)>z, z>=3. It exists by primorial. If A=M(z), p=p(A), all positive even x<A have an eligible prime <p: for x in 6Z this follows from minimality, for x=2 or4 mod6 use 3. Thus after the first p jump from A, every actual clock trajectory with cutoff p^- (the previous prime) reaches zero, even with arbitrary initial clock. More generally, every descending choice of an eligible label at each subsequent positive even x reaches zero. This statement is not a bound on the whole zero basin: it is the initial rough-free interval. Conversely the first positive even x where any clock fails to reach zero is M(p^-). The earlier direct-zero lane already noted this first-hole equivalence; the useful additional freedom is to substitute a different valid spatial choice policy rather than estimate the chronological clock.

Polynomial localization: for forms 6k-1,6k+1, the number of roots modulo a squarefree d of primes >=5 is 2^omega(d), hence remainder <=2^omega(d). Dimension 2, Mertens product V(z) comparable to log(z)^-2. The dimension-two lower sieve with any exponent u>4.2665 gives a positive survivor in A<=z^4.27 for large z: choose 4.2665<u<4.27 and sum remainders up to z^u = O(z^u log z). Thus M(z)<=z^4.27 eventually. A non-twin record has p^2<=A+1, so p^2-1<=A<=p^4.27; each neighbor has at most four prime factors with multiplicity eventually. The bound 4.2665 is an upper bound for the general sifting limit, not a known exact value. Source: Kevin Ford, Sieve Methods lecture notes, Spring 2023, p.37 Definition 2 and Table 1, https://ford126.web.illinois.edu/sieve2023.pdf (read and screenshot-checked 2026-12-01 JST). Related earlier literature: Mario Ziller and John F. Morack, Divisibility in paired progressions, Goldbach's conjecture, and the infinitude of prime pairs, arXiv:1706.00317, 2017, https://arxiv.org/abs/1706.00317 . Their conjectural uniform bound on the paired Jacobsthal function is sufficient for twins and other fixed even gaps. This record localization is a much narrower fixed-origin question than that uniform conjecture.

## 2. A different, exactly clock-free choice policy

At every positive multiple of 6 choose the actual smallest prime q=p(x). Define
    d(q)=q-1 if q=1 mod6, and q+1 if q=5 mod6,
    G(x)=x-d(p(x)).
All labels q>=5. This is a spatial version of MIN with freely reset clock: at x choose the smallest eligible prime q and move q-1, then if q=5 mod6 the resulting site is 2 mod6, choose 3 and move 2 more. The result is in 6Z. Every chosen label can win at the very next tick for a suitable clock by CRT, but the clocks may be different at each event, so this is NOT chronological MIN. With cutoff v, use this map when p(x)<=v and otherwise stop. At a record A the fixed cutoff p=p(A) always reaches zero; even after first grouped step the cutoff can be reduced to p^-.

For every x>0, 0<=G(x)<x. Indeed p(x)<=x-1, d(q)<=q+1; d is a positive multiple of 6. G(x)=0 iff x-1 and x+1 are both prime: d(q)=x implies q=x-1, and any composite x+1 has a factor <=sqrt(x+1)<x-1 for x>=6. Conversely a twin center has q=x-1=5 mod6, d=q+1=x.

For any non-twin x, q<=sqrt(x+1) and d(q)<=sqrt(x+1)+1. Remove the edges from twin centers to zero. The remaining directed forest on positive 6Z has roots precisely the twin centers B. Every x belongs to one root C(x)=B reached by repeated G. Interior edges are always strictly decreasing and short (at most sqrt(x+1)+1).

This substitutes a static arithmetic forest for the clock-bound inverse problem. A sufficient theorem for twin infinitude is that every root basin {x:C(x)=B} is finite, or more weakly each fixed basin has zero asymptotic density (or the union of each finite collection misses at least one x). These claims remain unproved.

## 3. Exact reverse recursion and first-high-label equivalence

For a positive y in 6Z, all its immediate predecessors can be obtained by factoring only y, y-2, y+2:
- q=1 mod6: q|y or q|y-2; candidate x=y+q-1.
- q=5 mod6: q|y or q|y+2; candidate x=y+q+1.
Retain a candidate iff p(x)=q. Proof: substitute the proposed x into q|x-1 or q|x+1. This is both necessary and sufficient. Distinct q with equal rounded d cannot both pass the smallest-factor test. There are finitely many candidates at every positive y, with at most omega(y(y-2)(y+2)) distinct q. All nonzero edges obey q^2<=x+1, so y>=q^2-q-2.

Let b=B-1 for a twin root B. Define the lower basin L_B by allowing interior labels <b only, including B as the root but not firing its b. It is finite unconditionally: for any set S of labels q>=5, the multiples of P_S=6 product_{q in S} q are uncrossable downward under G using S. If x=m P_S+h with 0<h<d(q), h is a positive multiple of 6; q|x±1 would require h=q-1 or q+1 (or 1, impossible), but the only multiple of 6 among q±1 is exactly d(q), a contradiction. The boundary itself has no S label. Thus L_B lies below the first such barrier above B, and any uninterrupted S block has displacement <=P_S-6.

**First-high equivalence.** The following two statements are equivalent:
(i) no non-twin positive multiple of 6 reaches zero under the reset-greedy rule with cutoff p(x);
(ii) every twin basin has only interior labels q<B-1.
For (ii)=> (i), the root B fires label B-1, so a cutoff p(x)<B-1 cannot reach zero. For (i)=> (ii), take a path to a root containing an interior label >=B-1; take the first such node encountered while walking upward from the root. Its own label q>=B-1 dominates every label on the path to zero, so that non-twin reaches zero with cutoff q. Under (ii) all basins are finite by the conductor barrier, and infinitely many twin roots follow. Alternatively, (i) alone plus record minima already proves twin infinitude.

**Quadratic one-step criterion.** If max L_B < b^2-b-2, then no interior label >=b can be attached to L_B: any such child x of y has y>=q^2-q-2>=b^2-b-2. Hence the full basin equals L_B. This is a sufficient, not necessary, criterion for no first high. The key analytic target is to bound this *one root's* low-label reverse basin, rather than all possible reverse trajectories from zero. In particular one could prove for all twin roots B (with separately certified small exceptions) max L_B < (B-1)^2-(B-1)-2. No such uniform estimate is proved here.

## 4. Complete finite basins without an initial-value cutoff

Take an integer N in 6Z. Scan every positive x<=N once in increasing order and compute C(x) by C(x)=x if G(x)=0, otherwise C(x)=C(G(x)). For a selected set of twin roots B<=P+1, let M be the greatest scanned x belonging to these roots. If
    (N+6)-sqrt(N+7)-1 > M,
then the scan has completely enumerated every full selected basin over ALL positive integers. Otherwise a first unscanned descendant x>N would have a scanned parent y<=M. Its non-twin edge obeys y>=x-sqrt(x+1)-1>=N+6-sqrt(N+7)-1>M, contradiction. The monotonicity follows, e.g., by subtracting the two square roots or differentiating. The code uses the exact integer test (N+6-M-1)^2>N+7 (the left base is positive).

The executed C++17 program greedy_basin.cpp builds an SPF table through N+2; all multiples of 6 are scanned. Independently check q by literal trial division for the first 10,000 and each 1009th source, and enumerate complete reverse trees for sampled roots by factoring y,y+-2 and independently testing candidate p(x) by trial division. Compile without NDEBUG:
    g++ -O3 -std=c++17 -Wall -Wextra -Werror greedy_basin.cpp -o greedy_basin
    ./greedy_basin 30000000 15000000
    ./greedy_basin 60000000 30000000
Actual outputs:
    N=30000000 P=15000000 roots_scanned=152891 selected_roots=83659 selected_nodes=2500423 max_selected=15004272 all_A_closed=1 individually_closed=83659 non_twin_high_labels=0 roots_with_high_label=0
    max_ratio=1.46809 root=282 descendant=414 max_sqrt_stretch=10.76 root=98910 descendant=102294 max_inner_label=3863 root=14909640
    trial_factor_checks=14946 complete_reverse_audit_roots=289 complete_reverse_audit_nodes=4777
    N=60000000 P=30000000 roots_scanned=280557 selected_roots=152891 selected_nodes=5000650 max_selected=30007002 all_A_closed=1 individually_closed=152891 non_twin_high_labels=0 roots_with_high_label=0
    max_ratio=1.46809 root=282 descendant=414 max_sqrt_stretch=10.76 root=98910 descendant=102294 max_inner_label=5471 root=29968218
    trial_factor_checks=19901 complete_reverse_audit_roots=350 complete_reverse_audit_nodes=7247

The runs are nested, not independent samples. The exact maximum ratio for selected roots in both runs is 414/282; sqrt-stretch is floating-point diagnostic, not used in certification. Every selected full basin was closed by the integer test and every interior label was strictly below its root's B-1. Therefore for the reset-greedy rule, **for every positive A in 6Z with p(A)<=30,000,000 (no bound on A), direct zero with cutoff p(A) implies A is a twin center.** Indeed if a non-twin reached zero its twin root B would satisfy B-1<=p(A)<=P, hence be among the selected full basins, contrary to the interior-label property. For a hypothetical non-twin record with p(A)<=P this would be a contradiction; ordinary known finite twins already exclude such records. This is an all-A theorem for the modified policy only, NOT an extension of the chronological MIN p<=107 certificate. No finite test proves the unbounded version. Source blob 3c4b33cdbca11911175e8cc88ce72293bbbf8def matches the compiled local source.

## 5. A sieve constraint on any long greedy branch

This is an analytic partial result, distinct from the finite certificate. Let a descending greedy segment lie in an interval of length D>=p^2/2, with all moving labels q<=p. For each prime q>=5 let N_q be the number of its occurrences. Each source is in one of the two progressions x=0 mod6, x=+-1 modq, and has no smaller eligible prime. On either progression, write x=x0+6qm; m lies in an interval of length D/(6q)+O(1). Sieve primes 5<=r<=q^(1/10), two distinct forbidden residues for every r (r<q), with squarefree remainders <=2^omega(d). Apply the upper-bound fundamental lemma at level floor(q^(1/2)); D_sieve>=z^2 and ratio fixed, main term O((D/q)/log^2 q); remainder O(q^(1/2) log q), absorbed because D/q>=q/2. Uniform constants, absorb finitely many small q. Source: Ford, same notes, Theorem 3.6 p.38 (screenshot-checked 2026-12-01), with dimension-two product. Consequently
    N_q <= C D/(q log^2 q),
    d(q) N_q <= C' D/log^2 q.
In this argument D can be a containing interval; when applying to total displacement take D the segment's displacement, adjusting for the endpoints (O(1)). For any fixed lower threshold w>=5 let B_w=6 product_{5<=q<=w}q - 6. Each uninterrupted low-label block has displacement at most B_w as above. With S the distinct high labels q>w in a full segment of displacement D, partition into low blocks separated by high events. Then
    D <= B_w + sum_{q in S} (d(q)+B_w) N_q
      <= B_w + C'' D sum_{q in S} (1+B_w/q)/log^2 q.
Hence every sufficiently long branch must have this weighted sum bounded below by an absolute positive constant (provided B_w<=D/2). In particular if w is fixed, Q=p^alpha for fixed 0<alpha<1, and all labels outside the low set are in [Q,p], then |S| >= c_alpha log^2 p as p grows. The same conclusion holds if intermediate-label charges sum to at most a fixed fraction <1 of D. Even without block restrictions, any fixed positive fraction of D contributed by q>=p^alpha needs Omega(log^2 p) distinct such labels. This uses roughness of EVERY greedy source (not only long waits). For a non-twin record all labels <=p, root B<=p+1 and D=A-B>=p^2-p-2>=p^2/2 for p>=5. Total first-use gain is at most sum_{q<=p}(q+1)=O(p^2/log p), so almost all gain is repeated. The sieve constraint still allows dense medium/small-support sequences; it does not close the general record case.

## 6. Another useful representation for future work: exact insertion without clock shear

Let G_{<p} be the terminal map of the reset-greedy rule with labels <p. It is an idempotent, translation-equivariant modulo P_{<p}=6 product_{5<=q<p}q on the lifted nonnegative domain. A p-stage on the old sinks consists exactly of edges s -> G_{<p}(s-d(p)) from old sinks with p(s)=p, repeated until a new sink is reached. This follows because before reaching any old sink, the smaller eligible label always wins by definition, and after a p jump the same smaller-label repair can be applied. Unlike chronological insertion, there is no clock shear. In a full p-fold lift of an old period, for any positive old sink type, two of p lifts are p-bad and the old basin mass is identical in each lift (treat the zero residue as translated positive sinks in an interior or cyclic period). On those lifts, the displacement d(p)+L is fixed, where L is the lower repair displacement from the shifted source. A repeated p within the same stage is possible only if this displacement is 0 or +-2 modulo p; because it is a positive multiple of 6 and both p-bad sources are distinct, its minimum is 2p-2 (same side requires 6p). Thus L>=p-3. Exactly two lift types repeat if displacement=0 modp, one if +-2, otherwise none. This gives an exact full-period weighted repeat-mass bound by 2/p times the old sink-type mass with L>=p-3. This is not a finite-slab transport estimate: an upper bound on weighted long lower repair at the shifted sinks remains necessary. It is a candidate simplification of the mass-inflow route using a different choice policy.

## 7. Remaining bottleneck

Try to prove the quadratic one-step criterion, or a weaker zero-density estimate for every fixed root, via the exact predecessor arithmetic, minimum-label source sieve, and shear-free insertion. A counterexample to the first-high exclusion would invalidate that sufficient condition, not disprove the twin conjecture. If an infinite branch exists, it must use unbounded labels (finite-support conductor barrier), and under finitely many twins one basin has an infinite branch by König's lemma (finite branching and infinitely many nodes). The current support constraints cannot preclude such a branch with dense labels or substantial intermediate-label gain. No proof of twin infinitude or of the original A166944 conjecture is claimed.
