# A reciprocal history kernel: real independence, local cuts, and their limitation

**Result.** For *every* deterministic legal routing and every set of distinct
physical starts, the matrix below is uniformly close to the identity in operator
norm, even if every start is absorbed at one boundary terminal. We give the
proof, the exact integral first-order features, and a necessary truncated
prime-cut budget for absorption. This does not prove a strict inequality for
the actual global supply of starts and stops. The elementary arithmetic barrier
is kernel-checked in [Slabs.lean](Slabs.lean); the matrix, integral span and
budget arguments below are paper proofs. The independent auditor checked them.

## Setup and anti-wrap

Let a legal outgoing edge at x in 6Z have label p≥5, p prime, x≡±1 mod p,
and displacement d(p)=p−1 if p≡1 mod 6, p+1 if p≡5 mod 6. No use of the
additional least-factor or cut restrictions is needed for this lemma.
A finite deterministic decreasing routing is a forest, whose roots are its
terminal vertices. Choose n distinct marked vertices, possibly including
roots or vertices that are not leaves. In a fixed terminal basin let U_ij
be the set (not multiset) of labels on the unique undirected path between i,j.
This deletes the whole common directed tail. Put c_ij=∏_{p∈U_ij} p.

A p-step cannot leave its half-open slab [6aM,6(a+1)M) when p divides M.
Indeed write r=x mod 6M. We have r∈6Z, r≡±1 mod p; if r<d(p), the only
possible candidates below p+1 are 1 or p−1, neither allowed in that range
on the 6-lattice (when d=p+1, p−1≡4 mod 6). Thus r≥d(p), including when a
step lands exactly on the lower endpoint. Apply this to M=c_ij on both arms.
The starts lie in one slab, hence c_ij≥1+|i−j|/6, where i,j here denote
their physical coordinates. Also c_ij≥5 off the diagonal. The physical distinct-label slab bound was already noted in the parent Round 3 [§6](../../openai-tensor-arithmetic-core-round3/CORE_CHALLENGE.md); we formalize it and apply it to matrices and cut budgets. This is a bound
on the *distinct* primes, no matter how repeatedly any label fires.

## Independence survives complete absorption

Set G_s(i,j)=c_ij^(−s) in the same basin and zero otherwise, s>0.
Deleting *all* edges of label p partitions each basin into p-components;
write E_p(i,j)=1 when the two starts lie in the same component. Within a
basin, G_s is the entrywise product of p^(−s)J+(1−p^(−s))E_p over all
its labels. Each factor is positive semidefinite. The product of all E_p
is I on distinct marked vertices, since a nonempty path uses a label.
Multilinearity and the Schur product theorem therefore give strict positive
definiteness even for arbitrarily small s. This need not use large distinct
edge displacements.

There is a stronger first-order statement. For each basin b put D_ij=log c_ij.
For a real vector u summing to zero in each basin,
  
    −∑_b u_bᵀD_b u_b = ∑_{b,p} log p ∑_{C a p-component of b} (∑_{i∈C}u_i)².

The rows consisting of all these component indicators together with the basin
indicators generate the entire **integer** lattice of the marks. For any edge
e with label p, either side after deleting just e is a union of components
after deleting *all* p edges. Thus the indicator for every rooted descendant
subtree is in their integer span. Subtract the descendant subtree indicators
of all children from that of a marked vertex to obtain its unit row; the
root is handled by the basin indicator. Equivalently there is a unit minor:
in the minimal subtree of a set of at least two remaining marks take a marked
leaf. Deleting the label of its first edge separates it alone on the current
set; induct, using a basin row for the final mark. The restrictions are
successively triangular with 1 on the diagonal. Hence the quadratic form
above is strictly positive for nonzero u of basin sum zero. The apparent
loss of information due to shared endpoints does *not* make these full
first-order history features low rank in any characteristic.

For s=2 the distance estimate is quantitative: in any row there are at most
two other coordinates at distance 6t, and at most 4 shells t=1,2,3,4 where
the bound 5 is sharper than t+1. Thus the off-diagonal row sum is at most

    2(4/25 + ∑_{k=6}^∞ k^(−2)) ≤ 8/25+2/5=18/25.

Every eigenvalue of G_2 lies in [7/25,43/25]. The squared off-diagonal row
sum of squares is at most (1/25)(18/25), giving ||G_2−I||_F ≤√18/25 ·√n.
This is a genuine arithmetic archimedean estimate, not a claim that the
corresponding p-local rank is bounded by the number of terminal vertices.

## What full absorption does force, without charging a common tail

In a basin b of size k_b let m_bp be the largest p-component by number of
marks, with m_bp=k_b if there is no split. For h≥1 define

    A_h = ∑_{b,p} (k_b−m_bp) log min(p,h).

Let b₀ be the number of *occupied* basins. Then

    2 A_h ≥ n log h − 2n − b₀ h/e.                              (1)

Proof. For two independent uniform marks I,J in a basin of size k, their
expected number of p-separations is their separation probability,
1−∑_C (|C|/k)² ≤ 2(1−m_bp/k). On the other hand
∑_{p∈U_IJ} log min(p,h) ≥ log min(c_IJ,h), including empty U_IJ.
Order marks by coordinate and write their ranks i,j∈{1,…,k}; their physical
distance is ≥6|i−j|. Put H=min(h,k). The loss below log H of
log min(h,1+|i−j|) averages at most 2: for t≥0 the probability that
1+|i−j|<He^(−t) is at most 2He^(−t)/k, by counting integer neighbors.
Integrate over t≥0. Summing basin weights gives
2A_h≥∑_b k_b log min(h,k_b)−2n. Finally k log(h/k)≤h/e if k<h.
For b₀≤K known paid terminals this forces the stated lower bound with K
in place of b₀. This supplies a **necessary**, not sufficient, cost to
charge even when no label above h is allowed more than log h.

There is no matching upper bound here. In the branch's actual fixed-size
legal boundary stars (Round 3, §6), each arm, without imposing top-strip protection, with one
distinct label q_i>h reaches the same terminal in one move. Its contribution
to A_h is log h for each arm, so A_h=k log h; no second firing is needed.
The star is not asserted to occur for a positive proportion of top-strip
protected origins. The example explains why the three-or-more-fire screen
alone cannot bound A_h for all starts. In particular it does not contradict
the version of that screen that also flags a star of m sufficiently large
labels at the same landing.

There is also a two-start obstruction to inferring local rank from the terminal
rank: mark the ends of a single actual legal step x→y that stops at y.
Its same-basin block G_2 has diagonal 1 and off diagonal 1/q².
Multiplying by q² gives determinant q⁴−1, a p-adic unit at p=q.
It has full local rank two, not one. There is only one terminal. The supplied
replay locates such an edge at a *boundary* stop, not just at a twin center.
For a large component of size m_bp inside a general basin b, multiplying
by Q², Q the product of the forest's distinct labels, makes its principal
m_bp-square block zero mod p²; the whole block is the sum of a matrix on
the other rows and one on the other columns and thus has a factorization
width at most min(k_b,2(k_b−m_bp)) over Z/p². The example shows why uniform
savings cannot be asserted. This differs from, but is compatible with,
the [adelic square no-go](../audit-square-valuation.md).
