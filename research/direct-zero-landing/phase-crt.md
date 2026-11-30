# CRT phase domains, reverse projection and low-height synchronization

2026-11-30 JST. Independent direct-zero lane; continuation of reverse-invariants.md. Paper derivations and finite C++ checks; no Lean verification or proof of twin infinitude.

## Exact CRT domain criterion for timed words

Fix p, even positions x_0>...>x_N=0, q_i=x_(i-1)-x_i+1 an eligible odd prime <=p, waits d_i>=1 and T_i=sum_{j<=i} d_j. For eligible r at x define gate a_r(x)=0 mod 2r if r|x+1, or r+2 mod 2r if r|x-1. These sides are disjoint. With initial clock s, a timed word is actual MIN iff, for every i:
- s=a_(q_i)(x_(i-1))-T_i mod 2q_i;
- for every eligible r and 1<=j<d_i, s != a_r(x_(i-1))-T_(i-1)-j mod 2r;
- for every eligible r<q_i, s != a_r(x_(i-1))-T_i mod 2r.
The last two are exactly the no-earlier-event and tie rules. Fix s mod 2. Each remaining constraint is unary on s mod r. Let U_r be its intersection domain, initially all residues. CRT gives necessity AND sufficiency: at least one parity has every U_r nonempty. The number of full-period starting clocks realizing the word is sum over parities of product_r |U_r|. For canonical s=3-A/2 test membership separately at each prime, not merely nonemptiness.

With normalized coordinate (s-e)/2 mod r for fixed parity e, consecutive forbidden ticks of the correct parity form a cyclic interval. Thus domains of primes not fired are complements of unions of cyclic intervals; a fired prime's domain is a singleton or empty. The whole word needs only interval endpoints or small bitsets, no global period enumeration. A repeated prime's next gate is determined by elapsed time since its previous firing; branching on new phase is necessary only at first firing, though competitor constraints can shrink domains even before first firing. For fixed spatial word, at most 2 product_{distinct fired r} r timing words (each determined by parity and those prime phases, independently of other phases, if feasible).

Explicit phase obstruction for p>=7: 10 --q3,d5--> 8 is possible (s=0, p=11 e.g.). At x=8, q7,d2 is individually possible (s=7, p=11), but cannot follow any q3 landing from 10: first landing clock is 5 mod6, and q3 at 8 has next gate in one tick. Spatial or independently feasible edges do not compose. Both timing and competition matter.

## Exact reverse boxes and marginal closure

CRT state at fixed base clock b mod M_W=2 product_{r<=W}r is the vector of residues of extra primes r>W. A CRT box is a product of domains for these extra coordinates. R_p(0) is a full box for every b. For x>0 and event (q,d), d<=2 times least eligible prime, y=x-q+1, b'=b+d. The exact event constraints factor across primes (and are checked exactly on b). Intersect each successor box coordinate with the gate condition on landing phase t=s+d, then translate back by d. For winning extra q the landing residue equals a_q mod q and parity equals a_q mod2. For each eligible extra competitor r exclude landing residues a_r+j mod r for 1<=j<d with correct parity of j (and j=0 when r<q). The resulting product is exact for this event. Union over events and successor boxes gives an exact representation; subsumed boxes can be discarded.

For efficiency, replace union of boxes at fixed x,b by the product of coordinate unions (marginal hull). This is an overapproximation, but each transition still tests every extra prime's domain for nonemptiness simultaneously, preserves all base phase correlations, and propagates individual extra prime phase constraints. Inductively it contains true R_p(x). It does NOT preserve correlations between extra primes, so acceptance is not proof of reachability. Retaining selected multi-prime clusters, or exact union-of-boxes at selected states, is a possible refinement. Storage of one marginal layer is O(M_W sum_{r>W} r) bits before overhead; only (p+1)/2 even-position slots are required. A run of p-1 empty spatial width above the last nonempty position closes the full abstract set. This upper bound is rigorous if computation completed.

Implementation phase_marginal.cpp, commit f2eca5cb87de225855586034f7d65760557cd715, blob 41bba43ff7b1a0d9d3e6e1445f069ae3d38041f0; local git hash matched and compiled with g++ -O3 -std=c++17 -Wall -Wextra -Werror. Tested prime p<=61 with W=7,11,13 (64-bit masks for extras). Command: ./phase_marginal p W limit. Use closed=1 only for full closure. The code's root_any checks positive 6Z, p(A)=p, A+1>=p^2; root_canonical checks canonical clock against all marginals. For W=11 (M=2310), p=3,5,7,11,13,17,19,23,29,31 upper bounds 4,14,20,40,58,104,106,174,610,872 respectively, all closed and no candidate non-twin roots. Values 17 and19 match earlier exact full-clock maxima.

W=13 (M=30030), closed outputs:
p 23 last 174 positions 71 (limit3000)
p 29 last 286 positions 114 root_any0 root_canonical0 (limit4000)
p 31 last 610 positions 260 root_any0 root_canonical0 (limit4000)
p 37 last 1370 positions 595 root_any0 root_canonical0 (limit4000)
p 41 last 2716 positions 1169 root_any2 root_canonical0 (limit4000)
p 43 last 6214 positions 2718 root_any5 root_canonical1 (limit12000)
The p41 arbitrary-clock marginal candidates 2418,2502 are not canonical candidates. p43 candidates 1848,2538,2622,2880,3138; only 3138 survives canonical projection. Exact event simulation gives F(3138)=2802 after 36 firings, so this is a genuine abstraction false positive, not a counterexample. All arbitrary-clock non-twin roots with p(A)<=37 are excluded by these closed bounds and root filtering. For p=37 max1370 exceeds p^2-1=1368 but no qualifying root occurs. For p41/43 arbitrary-clock candidates not resolved exactly; canonical exclusion through43 follows (weaker numerically than prior all-A canonical p<=101 certificate). W13 p47 run timed out; no closure claimed. W7/W11 larger p bounds deteriorate. For p29, new bound286 vs previous674 with M19=9699690, a base conductor 323 times smaller. All these maxima are upper bounds, not exact except when separately confirmed.

## Exact height race and synchronization (paper)

At even x, H=s+x/2. For eligible q put b=x/2-(q-1)/2 (landing half-position). The candidate landing height h_q is the least element of a_q(x)+b+2q Z strictly larger than H-(q-1)/2. Its waiting time d_q=h_q-H+(q-1)/2. The winner minimizes (h_q+(q-1)/2,q). Thus the exact phase race can be expressed in height without a full conductor.

Let Q>5 and 0<=H<=h<(Q-1)/2. For each eligible q>=Q, h_q is independent of H: the unique member of {0,q} for even gate or {3,q+3} for odd gate matching a_q+b mod2q. Indeed H-(q-1)/2<0 while the previous representative <=3-q<-(q-1)/2 for q>5. Hence if all eligible primes >=Q and there is at least one, every clock with H in this band selects the same label and lands at the same (y,H'), independent of H. This is exact low-height synchronization, not a probabilistic estimate. Canonical first heights 0,3 lie in the band for Q sufficiently large; p,p+3 do not. When a high event stays in this band, H' is 0 or3 and d_q >= (q-1)/2-h, so every eligible r >= (q-1)/4-h/2. Expensive candidate h_q>=q needs d_q >=(3q-1)/2-h and consequently r >=(3q-1)/4-h/2 if it wins. High gate order in band is the spatial weighted race on ((q-1)/2+h_q,q); low gate competition still matters. No general proof that height stays in such a band.

## Clock-enhanced CRT repetition (paper)

Take two repeated spatial descriptors (same ordered high labels, same landing epsilons, same intervening spatial displacements). All matched landings differ by the same positive spatial D. Suppose the matched landing heights are in an interval of width <Q for labels >=Q (suffices that each paired height difference has absolute value less than its label). At each matched q, H=0 or3 mod q with the same epsilon, hence the height difference must vanish. The elapsed clock shift between the matched events is then D/2, and same gate residue implies 2q | D/2. Consequently 4 product_{distinct matched high q} q | D. For pair q,r the necessary shift is >=4qr instead of spatial-only 2qr. With Q=sqrt(p), a repeated block with four distinct high labels in a low-height band requires D>=4p^2. This restricts repetition, not the existence of sufficiently diverse long words. Extending to high-height excursions remains open.

## Minimal phase-hole reformulation

For any fixed p>=3, the least positive even x at which some clock fails to land at zero is exactly the least positive p-rough position (no eligible neighbor factors <=p); all smaller x land at zero at every clock by strict spatial descent. More generally, a failing phase at any x<=p^2-1 forces a positive terminal B<=x with both neighbors prime and p(B)>p, since a composite <=p^2 must have a prime factor <=p. Conversely such a twin center itself is a failing state. Thus to prove infinitude it suffices to produce one excluded phase at x<=p^2-1 for unbounded p; bounding the entire direct-zero basin is stronger than necessary. This equivalence does not prove that such a phase exists.

## Open direction

Exact CRT boxes and selected cluster projections can remove spurious combinations (p43 canonical 3138 is a concrete test). More important asymptotic task: show a clock-domain contradiction at one suitable x<=p^2-1 for arbitrarily large p, or bound canonical direct-zero roots with unbounded p. Low-height synchronization and clock-enhanced CRT impose exact constraints but neither controls the p,p+3 birth heights or general height excursions, nor many unrelated high labels. No asymptotic conclusion from finite closure growth. Keep independent of mass-inflow lane.
