# A growing family of labels with many common pivots in one actual cluster

Paper argument, 2026-12-28. Start from tara-sooo/A166944-Lean at e4f788e, round-09/repetitions.md §§1,3–4 and round-07/scale.md. This is a positive simultaneous supply for a selected family of ratios; it is NOT a prime-tuple theorem for two arbitrary ratios prescribed in advance, and does NOT impose a fixed positive macroscopic denominator separation on this growing family.

Use Q=6^n, h=Q², B=2^h, L=log B=h log 2, 0<τ<5/12, and ρ=(log h)/h, as in round 09. Let S consist of r≥4 fixed distinct known upper twin primes. In particular there are 102 checked colours available. Let K=K_S^=(1) be the balanced lattice count of that round. Then K≫_S h^(r−3). For any fixed integers s≥2 and q≥1 with q>s−1, provided

    K ρ^q → ∞,
    ρ² K^(1−(s−1)/q) → ∞,

there is one actual prime cluster C and a selected family of at least

    k ≫_{S,s,q,τ} K ρ^q

distinct reduced labels z>1 such that **every s distinct labels in the family have at least**

    T = floor(c_{S,s,q,τ} ρ² K^(1−(s−1)/q))

**distinct common start primes in C**, all of the associated s target primes also lying in C. Thus their s+1 point stars can also be required to have at least T/(s+1)² root-disjoint occurrences, for each chosen s-subset separately. The common starts may depend on the subset. The entire family and all these starts/targets lie in the SAME cluster for a single fixed n. The height, trace, congruence, interpoint contact conditions are exactly those in round 09 §1.

In the particularly useful s=q=2 case, the 102 known colours give, for all sufficiently large n,

    k ≫ h^97 (log h)^2,
    T ≫ h^(95/2) (log h)^2.                                  (1)

In (1), 95/2=47.5. The power h^97 follows from K≳h^99 and one loses exactly two factors ρ in the family size. Every pair in the family has ≥T distinct common pivots and ≥T/9 pairwise root-disjoint three-point occurrences. This is not merely counting the number of pairs that have a common start; it applies to EVERY pair of the one selected family.

## 1. Use the same small cloud TWICE

Take the cloud U of round-09/repetitions.md §4, shrinking its fixed parameter η sufficiently that every product u∈U has log u≤τ L/4 and the total log spread of U is ≤1/(16Q). For precision: take balanced lattice vectors with bounds on L_± and L(log ratio) multiplied by a small fixed η>0. The box-difference injection of round 07 gives their cardinality N≍_{S,η}K. Add the fixed coordinate offsets floor(η L/log p) at every p∈S to turn the vectors into positive prime-product exponent vectors. Their entries are nonnegative, all have the same total degree and the same residue modulo Q. The product logarithmic heights are ≤(r+1)ηL and their log spread ≤2η log(1+1/Q), so the displayed requirements hold by taking η small. The products are distinct by unique factorization.

Let V=W=U, treating the two copies as separate index sets of cardinality N. For every pair (v,w)∈V×W, the product vw has the same degree, the same residue mod Q, and all prime factors in S. Its log is at most τL/2 and the combined log spread is ≤1/(8Q). Consequently the set of distinct products H=UU meets the hypotheses of the common-factor prime forms of round 09 §3. There, one common affine prime form parameter t is used for all products, with A and x constructed from the whole product set. All prime outputs P(vw) at one fixed t lie in a single cluster, including if the image has multiplicities.

**Multiplicity point.** The map (v,w)↦vw is NOT asserted injective. It need not be. We count edges in the index bipartite graph, which is allowed to represent a single prime in several edges. The single-form bound (4) in round 09 applies separately to every such edge, even if two have identical outputs. For any fixed column w the map v↦vw is injective, which is what is needed in all within-column prime configurations. Likewise for a fixed row v and varying w, the product is injective. The actual cluster is the set of DISTINCT prime outputs, with all pair conditions inherited from H. No lower bound on the number of distinct prime outputs is inferred from the total edge count alone.

For uniform t in the actual interval used in the round-09 construction, the probability of the edge (v,w) is ≳ρ by the SINGLE-form progression estimate, uniformly. This uses fixed smooth S and the exceptional prime in round-08/progressions.md, which eventually avoids S; the A wheel is constructed with the single omitted prime as in round 09. By averaging there is a fixed t for which the bipartite graph E={(v,w):P(vw) is prime} has density d≥cρ. Freeze this t throughout the rest of the argument; C is its cluster. We use no assertion of independent primality of its edges.

## 2. Anchor the common starting row on the correct side

Order V by the ordinary numerical value of v. Let W_good consist of the columns with degree at least d N/2. Their total edge count is at least d N²/2, because the excluded columns together account for at most d N²/2 edges.

In each good column w, take as potential pivots the lower half of its actual neighbours in the ordered row set, specifically the first floor(deg(w)/2) of them. Every such neighbour has at least deg(w)/2 larger neighbours in that column. Since dN≫Kρ→∞, the lower half supplies at least deg(w)/3 incidences for sufficiently large n. By averaging there is a single row v0 which is chosen as a potential pivot at ≥d N/6 columns; call these W0. In particular

    |W0| ≫ Nρ,

and every w∈W0 is adjacent to v0 and also to at least dN/4 larger rows. This step ensures all resulting labels are >1 and all their witnesses have the pivot as the minimum; no post hoc reversal of a common endpoint is needed.

Put V_+={v∈V:v>v0}. It can be smaller than V. Each w∈W0 has at least cρ N actual neighbours in V_+.

## 3. Dependent random choice, uniform for every selected subset

Sample q columns of W0 independently and uniformly, with replacement. Let A be their common-neighbour set among V_+. For each v∈V_+, let d(v)=|N(v)∩W0|. Linearity and Jensen give

    E|A| = sum_{v∈V_+} (d(v)/|W0|)^q
       ≥ |V_+| (cρ N/|V_+|)^q
       ≥ c_q N ρ^q,                                           (2)

since |V_+|≤N and q≥1. Thus there is no penalty for potentially restricting the rows to a smaller upper side.

Call an s-element subset of V_+ bad if it has fewer than T common neighbours in W0. Its probability of lying entirely in A is at most (T/|W0|)^q. Hence the expected number b(A) of bad subsets in A is at most

    N^s (T/|W0|)^q
       ≪ N^s (T/(Nρ))^q.

Take

    T = floor(c' ρ² N^(1−(s−1)/q)).

The preceding upper bound is at most C_q (c')^q Nρ^q, at most half of (2) upon choosing c' sufficiently small. There exists one sample with |A|−b(A)≥(c_q/2)Nρ^q. Delete one vertex of every bad subset still present, so the remaining V' has size ≫Nρ^q and EVERY s-element subset of V' has at least T actual common neighbours in W0. (If a subset size smaller than s is also of interest, extend it to size s in V' when |V'|≥s.)

For each v∈V' define the reduced ratio z_v=v/v0>1. These labels are distinct and satisfy all round-09 conditions within the cluster. They depend only on v and not on w. Given any s distinct v_i∈V', every one of their ≥T common columns w∈W0 satisfies simultaneously

    p0(w)=P(v0 w), p_i(w)=P(v_i w) all prime,
    p_i(w)>p0(w),
    (p_i(w)+2)/(p0(w)+2)=v_i/v0.

All are in the actual prime cluster C at the frozen common t. Distinct w give distinct p0(w), so the common pivots are genuine distinct primes even though other outputs may repeat. For a given copy and an intersecting copy, the two positions of their common value give an equation v_i w=v_j w' with both v_i,v_j fixed, hence determine w' uniquely. There are at most (s+1)² choices of positions, including the original copy. Greedy removal gives at least T/(s+1)² pairwise root-disjoint copies for this subset. This is precisely the disjointness distinction in round-09/repetitions.md, not an assumption of product injectivity.

The parameter hypotheses ensure both quantities grow and the floors are harmless. Substituting s=q=2 and K≫h^99 gives (1).

## 4. Scope and the separate fixed-denominator spacing target

This growing family may contain many labels with close denominator profiles. For a fixed finite support, a macroscopic positive separation between ALL denominator profiles permits only a bounded number of labels, because each reduced denominator has weighted log height at most τ log B. Therefore a claim of (1) together with a FIXED positive separation would be false in the finite-support setting. The marker-cloud construction under independent study supplies fixed separated families; the present DRC supplies a growing label family and common-pivot multiplicities without that separation.

Nor do we claim that an arbitrary pair chosen before the construction has a simultaneous prime occurrence. That would require lower bounds for particular triples of linear forms rather than the averaging and selection actually used here. All statements concern actual prime clusters but do not imply new upper twin primes. If the supply of upper twin primes is finite, the use of the given 102 still proves the displayed growth; a fixed s,q with sufficient Kρ powers is allowed without assuming new colours.
