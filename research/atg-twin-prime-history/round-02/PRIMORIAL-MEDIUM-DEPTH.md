# Medium bypasses force polynomial-scale depth, or very many real large jumps on the same path

Paper reduction under the finite-twin hypothesis, on the exact primorial Chen cuts and least-factor dynamics of primorial-chen-gateways.md. This uses the supplied genuine common lower anchors, not an independent copy of a Chen population. It supplies a condition on root mass and a finite-path alternative. It does not prove a small upper bound on the medium-bypass mass.

Write L=log X, H=log L, w comparable to sqrt(X). All coordinates lie in the fixed macroscopic slab, with w taken above the square root of its neighbor coordinates. The lower anchors J are the actual A-centers from that note: multiples of D, p(J)≥X^{1/8}, one prime neighbor, unbalanced semiprime neighbor, unique true first legal least jump, and the stated long actual intermediate-jump continuation. Fix the original common least policy f. Under finite twins, all sufficiently high paths in the slab continue downward until the stated real cut. Use C=J−6 and M=X^{1/3}. By the primorial collar theorem, each crossing either visits J and fires its actual polynomial jump, or misses the whole collar and crosses with label q>T². Call the latter a medium bypass if q≤M; otherwise it is a large bypass. Histories up to the crossing are actual steps of f.

## 1. Deterministic medium capacity and deterministic total fan-in

For an individual prime q≥5 there is at most ONE actual crossing source at any real lattice cut. Indeed q-hit sources in the 6Z lattice have residues ±d(q) modulo 6q. Their consecutive gaps are 2d(q) and 6q−2d(q), both >d(q) (including q=5), whereas a q-edge crossing C has source in the interval (C,C+d(q)] of length d(q). Thus for EVERY cut the number of possible least crossing sources of labels q≤M is at most

    K_M = π(M) = O(X^{1/3}/L).

The medium-bypass sites are a subset. No uniformity of x or J is required for this bound, and no averaging count is used as a root-load bound.

At every true target v the number of physical incoming legal edge symbols is at most ω(v(v−2)(v+2)): an incoming q determines its unique source v+d(q), and q must divide one of v,v−2,v+2. The product of k distinct primes is at least k!, while this nonzero integer has magnitude O(X³). Elementary factorial bounds imply ω=O(L/H). Thus a deterministic bound D_max=O(L/H) is valid on the entire original graph in the slab, without prepaying a rare high-degree set. This weaker cap than O(H) is important: artificial stops cheap on the L-scale could still be far more numerous than K_M on the X-scale.

## 2. Root-weighted deep medium bypasses

Fix one cut and N distinct actual upper A-centers (none on or below the cut). Restrict attention to the roots whose original least paths give a medium bypass there, and take the induced union of their real paths up to their crossing **sources**. Orient toward these true last sites. These start sites need not be an antichain: another chosen route may have traversed an A root. Handle this explicitly. Each physical vertex has at most one root-birth (if one of the selected original roots starts there); count this as one option in addition to its different used incoming physical arrows. At a vertex call it a contact event when it has at least two such options. An event of two actual incoming edges is a physical merger; an incoming edge with a root-birth is an actual visit to another start site. They are not conflated. The cap on total incoming options is Δ=D_max+1=O(L/H).

For each actual end τ, if d(s) counts the contact sites traversed by original root s up to and including its end, induction gives the weighted Kraft inequality

    Σ_{s→τ} Δ^{-d(s)} ≤ 1.

A solo birth contributes 1; a sole incoming branch propagates its sum unchanged; at a site with at least two options the combined sums (including 1 for a birth, if present) are divided by Δ. Thus at every cut

    #{medium-bypass roots with d(s)<j} ≤ K_M Δ^{j−1}.           (2)

This is a root count, not a weighting assumption. For a single shared cut of the parent supply N≥w L^{-O(1)}, take j=floor((1/6−ε)L/H) for fixed 0<ε<1/6. Then (2) is at most X^{1/2−ε+o(1)}=o(N). Consequently any positive medium-bypass root mass must almost entirely consist of paths with ≥j real contact sites. This scale is L/H, not the former H/log H for an undifferentiated paid-stop bound.

There is a second useful distinction inside that depth. If fewer than j/2 of those sites have two distinct physical incoming paths, at least j/2 are actual visits/birth contacts at A-centers. Each such center is itself a real Chen gate, whose true outgoing q is ≥X^{1/8}; and its next ≥η H intermediate jumps in (c_1 L,exp(sqrt L)) are the actual packet of the parent theorem, with arbitrary intervening smaller steps. Different visited A-centers cannot occur during each other's certified packet, since every label used at those points before the next gate is below X^{1/8}, whereas an A-center's true least label is ≥X^{1/8}. Apart from at most one final packet truncated by the chosen cut, all these packets are complete on the same path. Thus the medium-bypass cases with large contact depth force either

* at least j/2 actual two-incoming physical merger sites, or
* at least j/2 different actual A-center visits/birth events, each firing its genuine polynomial jump (count the original crossing edge too if it occurs at the final source), and Ω(jH)=Ω(L) actual intermediate jumps from the disjoint successive restarted packets.

In the second case the real path has already spent at least (j/2)(X^{1/8}−1) displacement on just the polynomial jumps. Birth contacts are counted as actual root arrivals at their physical coordinates, not automatically as two-incoming-edge mergers.

For comparison with the earlier comb result, using this same Δ-cap and births one can extract pointwise disjoint medium-bypass combs (allowing length-zero teeth at birth sites): choose the highest-coordinate branch site of contact-height at least j, choose the j successive contacts and one other real start via an incoming branch or birth at each, then delete ALL original root births in its full upstream subtree. The subtree contains at most Δ^j births; its physical sites cannot be visited by any remaining route, because its path onward is common. Upon exhaustion at most K_M Δ^{j−1} roots remain. Thus with actual medium mass N_M, there are at least max(0,(N_M−K_M Δ^{j−1})/Δ^j) pointwise disjoint such combs. If N_M≫N for the single cut this is ≥X^{1/3+ε−o(1)} combs, each with j+1 distinct actual roots. No artificial high-fan-in stops are inserted. A length-zero side tooth is only an actual root birth, not an extra physical edge.

## 3. Many common anchors on the same history, with no repeated charging of old merges

Use the parent's long-box supply for t growing, tw=o(X), taking t=floor(X^γ) with fixed 0<γ<1/2. In a selected box of length Ktw there are ≫twρ actual A-centers, where ρ=(log T)²/(D L²)=L^{-O(1)} in the T≈H/8 construction. In the upper portion take N≫twρ centers as original roots, in the lower portion ≫twρ anchors. The uniform local bound O(wρ) permits discarding a width-2w buffer between them, losing o(twρ). All these pairs are now well-separated.

For any fixed upper root path, it visits at most O(tw/X^{1/8}+1) actual lower A-centers along the corridor: visits launch distinct real jumps of length ≥X^{1/8}−1. Hence the overall root-anchor visit count is at most N O(tw/X^{1/8}+1)=o(N twρ). Remove anchors whose visit count over all N roots is above δ N for δ→0 sufficiently slowly; this discards o(twρ) anchors. Greedy selection using the same uniform width-w upper bound leaves m=Ω(t) mutually separated by >2w, each visited by o(N) of the same upper roots. As stated in the parent note no short-interval *lower* Chen count has been used. This selection is made once for the entire cohort; paths are not permitted to pick their own most convenient anchors.

Take the global union of f paths from ALL N original roots down to the lowest selected cut. At every physical vertex define the same real incoming/birth contact event as above. For each root x let d_i(x) count its cumulative global contact events from its start up to the crossing source of lower anchor J_i, ordered from highest to lowest. This is monotone nondecreasing in i. Indeed the path descends through the successive cuts; at the stated separation the crossing sources are distinct. If a root gives a medium bypass at J_i with d_i(x)<j, its induced-medium-forest depth at that cut is also <j: restricting to only those roots and stopping earlier can remove incoming arrows and births, never create a contact event. Apply (2) at each cut.

Now N≥X^{1/2+γ-o(1)}. Choose

    j = floor((1/6+γ−ε)L/H)

with fixed 0<ε<1/6+γ. Uniformly for each of the m selected anchors, the number of medium-bypass/shallow-global-contact roots is at most K_M Δ^{j−1}=X^{1/2+γ−ε+o(1)}=o(N). Summing, the number of such actual ordered root-anchor pairs is o(Nm), regardless of later correlations. Actual visits contribute another o(Nm) by the preceding common selection. Every remaining PAIR with d_i(x)<j must be a large bypass q>X^{1/3}.

For clarity define ℓ(x) as the number of selected anchors crossed by root x before its j-th cumulative global contact (possibly zero or m). For all but o(N) roots, the total number of exceptional pairs just described on their whole path is o(m), by Markov's inequality. Each such root therefore fires at least

    ℓ(x) − o(m) DIFFERENT physical labels-edges > M before
    reaching its j-th real contact event,

where a negative right side is interpreted as zero. Distinct anchor crossings require distinct physical edges since the anchors are >2w apart and every step has length ≤w+1. In particular a root remaining below the mixing threshold through a positive fraction of these common cuts executes Ω(t) genuine jumps of size >X^{1/3}, with corresponding displacement at least (M−1) times that number. A root switching into medium bypass sooner instead requires the stated polynomial-scale mixing depth (or visits one of the genuinely restarting J gates). The depth scale can approach (2/3)L/H by fixed γ approaching 1/2 from below.

This is a genuine alternative for serial shared cuts. It does NOT charge j new contacts every time an already-coalesced route crosses another cut. The contact count is cumulative on one fixed forest and we only assert the high-label requirement before its j-th event. It also does not assert every root has many large jumps if it has already joined a deep shared branch. Complete absorption plus these restrictions is still compatible with mass merging early into a small number of actual routes. Ruling out that very deep concentration, or giving a weighted upper bound on the medium-bypass alternatives, remains open.

## 4. Convert the deep-mixing alternative into a large real high-clock requirement

For the actual primorial Chen choice T≈H/8, D=L^{1/8+o(1)}. A q≤T real edge preserves its D-block: its lattice source residue modulo D cannot be below d(q), as in the exact low-map proof. A prefix with j distinct physical contact positions therefore visits at least ceil(6j/D) half-open D-blocks. Every transition between different blocks uses a real q>T edge, regardless of length or repetition of the intervening low subwalks. In particular every root in the deep medium-bypass alternative has at least

    ceil(6j/D)−1 ≫ L^{7/8-o(1)}/H

genuine >T jumps before the stated cut (this conclusion holds whether its contact events are births or true two-incoming merges). One can also apply the same elementary palette bound with any cutoff U satisfying log primorial(U)≈aH, fixed 0<a<1. This is a pathwise lower bound on number of higher moves, not evidence of a corresponding upper bound by the short-word sieve.

There is a complementary T² threshold statement over this same **actual contact span**, not just the full macroscopic corridor. The j different contact sites on a strictly decreasing trajectory span physical length S≥6(j−1). Within this span there are ≫j/D consecutive D-multiples J'. A positive fraction have p(J')>T² by the parent's elementary low-range lower sieve, now uniformly on this interval of D-indices: an odd fixed-order Bonferroni truncation for the primes T<p≤T² has product bounded below, and its total rounding loss is T^{O(1)}, negligible compared with j/D≫L^{7/8-o(1)}/H. Remove O(1) endpoint cells to ensure the shifted cuts J'−6 are truly crossed in the segment. Under finite twins, all these shifted cuts require q>T². An individual such edge covers at most 1+d(q)/D of these sites. Hence on the same segment

    Σ_{actual edges q>T²} (1+d(q)/D) ≫ S/D.

This says that the real high-label displacement or the number of such events on the contact span must pay for the many good primorial borders within it; it does not charge all skipped borders as separate moves. For fixed threshold V≥D, either some such jump has q>V or there are ≫S/(D+V) actual >T² moves on the segment. The exact depth alternative in §§2–3 thus forces a power of L many high-clock moves at this specific low palette T≈H/8, not just a count of small elementary steps. It does NOT imply the same number of moves beyond the larger c_1 L cutoff of the earlier periodic root-weight theorem. The original unbounded high-word mass estimate at that cutoff nevertheless remains unproved.

## 5. Incorporate the later adaptive positive-history theorem

The later independently established paper result adaptive-chen-conductor.md strengthens the supplied actual A population by discarding only o(Xρ) roots. Choose A subject to that stronger condition as well: each A visit launches its actual forced polynomial jump and then at least floor(c L/H) genuine further jumps with labels in (κL,B), B=exp(sqrt(L) H), interspersed with all original low moves. The sum of log labels of those medium jumps, **with repetitions**, is ≥(c+o(1))L. For large X, B<X^(1/8), so none of the subsequent A-center visits can take place inside that packet, by its true least-label condition. Thus the high-birth alternative in §2 now requires Ω((L/H)^2) actual >κL intermediate jumps (apart from the last cut-truncated packet), and their total logarithmic label budget counting repeats is Ω(L²/H). This is an actual history-length statement at the stronger cutoff, unlike the elementary palette conclusion of §4. It does not imply a support conductor of the same size: repeated prime labels cannot be treated as distinct independent pins. The proof of §§1–4 was independently audited; this extension uses exactly the strengthened existing A theorem's packet statement, not a new prime or sieve estimate.
