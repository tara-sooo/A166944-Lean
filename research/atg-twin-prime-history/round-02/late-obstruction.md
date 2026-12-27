# If there are no true stops, late two-arm obstructions are widespread

This is a **necessary condition under full absorption**, not an upper bound
on the obstructions. The top-strip origins and conditional estimates below
are in the actual integer graph of the fixed branch. Set L=log X, n asymp
w/L². Use good cuts with at most K≪n/L boundary stops, and one lower and one
upper legal mark per origin i. Run two fixed, possibly different, legal
continuations, starting at each marked **landing**. If they stop naturally,
all possible nontrue stops lie among those K sites. Extra *common physical*
masks are allowed only if the resulting total number of paid stopping sites
B is still O(n/L). Unstated artificial distance cuts are not admissible.

Two option paths of different origins conflict when their sets of physical
vertices intersect; include landings and endpoints, and do not count an
initial formal copy of the origin on both landing paths. Thus four distinct
landing labels are *not* assumed. A chosen set of vertex-disjoint landing
paths gives distinct terminal sites, yielding at least its size minus B
different true terminals. It is not necessary for the two initial marked
edges, preceding these continuations, also to be disjoint.

Let Y=L². A contact is early if the displacement from **each** of its two
landings is at most Y. Let U₂ be the two-origin subsets whose four pairs
of options all conflict. Let T₃ be the distinct three-origin subsets where
for one central origin i, its two options meet respectively an option of j
and an option of a different k. Use U₂^e,T₃^e if all contacts of a witness
must be early. A support that has an early witness is early even if another
witness on those same roots is late.

There are no early two-origin obstructions: one early interval of length
Y cannot meet both early intervals at another origin whose mark displacements
differ by more than 2Y. The two disjoint polynomial prime bands ensure that.
By [SHORT-SWITCH, §2](SHORT-SWITCH.md), T₃^e=O(w(1+Y)²(L^(-6)+X^(-3δ)))=O(n);
the per-cut estimate uses the positive-fraction choice from that paper.
No premise about twin primes enters this estimate.

Call a size-two or size-three support *late* if it belongs to U₂ or T₃ but
not to U₂^e or T₃^e, respectively. Form the hypergraph of these late supports.

**Quantitative alternative.** If no true terminal is attained by these
continuations, every independent set has size O(n/L^(2/3)). In particular
every maximal matching among the late supports covers n−O(n/L^(2/3)) roots
and contains at least (n−O(n/L^(2/3)))/3 supports that share **no origins**.

Indeed on any independent set M the full two/three-origin obstructions
are just early ones, of cardinalities 0 and O(n), respectively. Retain
its roots at random with probability ρ. Delete one variable per surviving
bad support. In any remaining system each i with a free option can use it;
if neither option is free and no open three-root fork remains, both options
can meet only the same single partner. Choose a compatible pair in each
remaining two-root component, possible because no full two-root obstruction
remains. Thus the expected achievable lower bound on the number Z of distinct
true terminal sites is

    Z ≥ ρ |M| − O(n)ρ³ − B.

Set ρ=L^(−1/3) and Z=0. The unmatched set of any maximal matching is
independent, while each edge uses at most three roots. This proves the claim.
More generally, with zero early U₂, early T₃≤t and b paid sites, the bound
on independent-set size under no true stops is O(b+(b²t)^(1/3)) for b≥1
by choosing min(1,(b/t)^(1/3)). If b=0 and any origin exists it must reach
a true stop; t=0 uses ρ=1.

**Why this is relevant, and not a solution.** For each extracted late support,
any witness must have a contact farther than Y from at least one of its
marked landings. Thus one bad family of three exceptional *origins* cannot
explain all full absorption. A single *physical bottleneck* may affect
many of the root-disjoint motifs; there is no disjointness assertion at the
contact points or on their incoming tails. An open three-root fork is not
itself a logical contradiction. The statement does not upper-bound the size
of a late matching; such an arithmetic upper bound would be new information.
The result does not claim a positive lower bound on twins at any scale.

The [signed packing note](FORK-CONTRADICTIONS.md) treats all contradictory
choice-subsets; its abstract deterministic decision step is independently
formalized by `choices_exist` in [ForkPacking.lean](ForkPacking.lean). The
arithmetic bounds, thresholds, probability argument, and true terminal
interpretation above are **paper proofs**, not consequences formalized in
that Lean file.
