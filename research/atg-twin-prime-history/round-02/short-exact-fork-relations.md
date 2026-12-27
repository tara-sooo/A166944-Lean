# Exact short multi-mark relations forced by a dense fork core

A strengthening of the bounded-degree conclusion in [the signed fork matrix note](signed-fork-matrix.md). The earlier two signed displacement identities involved the unknown travel after each mark. In the dense **simple-graph** alternative below the post-landing displacements are eliminated altogether. The other two alternatives are explicit physical contacts, not assumptions that the core is simple.

Use the common physical stops and two marked landings of that note. One fixed original successor is used after each landing; each suffix is at most \(h\) moves and \(D'\) in displacement. Two suffixes are equivalent iff they meet. The fork multigraph has one edge per original marked root between the two classes. Assume no marked option reaches a true terminal. Then the graph has \(n\) edges, at most \(B\) vertices. On the full protected good cuts \(n\asymp w/L^2,\ B\ll w/L^3\), where \(L=\log X,\ H=\log L\). Left and right marks can be oriented consistently and \(g_i=d(q_i^1)-d(q_i^0)\) is their observed integer gap. All implied endpoint equivalences in what follows are physically bounded suffix contacts; no equality of artificial time states substitutes for physical intersection.

## Three alternatives

For all sufficiently large such scales at least one of the following is forced:

1. At least \(n/4\) **distinct** origins have two suffixes that meet each other (loops).
2. There are at least \(n/8\) disjoint **pairs of origins** such that each pair's two forks reach the same two *different* equivalence classes, up to interchanging their options. In particular there are two compatible meetings, involving different option pairs and different classes.
3. There are \(\gg nH/L\) mutually origin-disjoint connected configurations, each on at most \(3\lceil3L/H\rceil\) true origins, possessing two linearly independent integer vectors \(c,c'\in\{-2,-1,0,1,2\}^{n}\), supported there, with
\[
 \partial c=\partial c'=0,\qquad
          \sum_i c_i\,g_i=\sum_i c'_i\,g_i=0.
\]
Here \(\partial\) is the incidence boundary with signs according to the fixed orientation. Both are **nonzero linear relations**, not two ways to write a commutator with all net coefficients zero. The equalities hold with zero error at arbitrary post-landing depths inside the common mask.

Proof. If (1) fails, discard the loops. If discarding all but one of the remaining edges per unordered endpoint pair would cost at least \(n/4\), pairing the edges in each class gives (2), since \(\lfloor j/2\rfloor\ge(j-1)/2\). Otherwise at least \(n/2\) edges remain in a simple graph on at most \(B\) vertices. Keep running while at least \(n/4\) edges remain. By the minimum-degree deletion argument there is a subgraph of minimum degree \(d=\lfloor n/(4B)\rfloor\gg L\), where \(\gg\) means a fixed positive constant times \(L\). Fix any of its vertices as start. There are at least \((d/2)^s\) vertex-simple paths of length \(s=\lceil3L/H\rceil<d/2\), since at every step at most \(s\) neighbors are forbidden by prior visits. Distinct such paths give distinct vectors of signed edge traversals in \(\{-1,0,1\}^{n}\): the support of a simple path and its start determine its order.

Group the paths by (endpoint, integer sum of their signed \(g_i\)). There are at most \(T=B(2s(w+1)+1)\) groups. Since \(w=\exp((1/2+o(1))L)\), \(\log B\le(1/2+o(1))L\), and \(\log(d/2)\ge H-O(1)\), one group contains at least four different paths. Four distinct vectors in this ternary cube cannot all lie on an affine line: a nonconstant coordinate identifies the points of that line and has only three possible values. Select three affinely independent path vectors \(v_0,v_1,v_2\) within the group. Their differences \(v_1-v_0,v_2-v_0\) are the two claimed independent signed circulations. They use at most \(3s\) roots. Remove all origins in the three paths and repeat until at least \(n/4\) edges have been removed from the initial simple subgraph, giving \(\gg n/s\) disjoint supports. This uses the simplicity of the chosen paths in an essential way: two arbitrarily ordered closed walks with the same vector would not give a relation.

If desired there is a multiplicity form before deleting edges. In any step with \(N\) simple paths from a fixed start and \(T\) possible buckets, if \(N\ge 6T\), there are \(\gg N^3/T^2\) ordered affinely independent triples in one bucket, summed over the buckets. Within a bucket of size \(j\ge4\), each ordered pair has at most three of the bucket vectors on its affine line, leaving at least \(j(j-1)(j-3)\gg j^3\) triples. Discarding buckets of size at most three loses at most \(3T\) paths; apply convexity to the others. These are combinatorial counts of triples of physical *origin paths in the fork graph*, not independent random integer samples.

## Simultaneous Vinogradov-type systems on both prime marks

More generally attach any fixed integral vector \(H_i\) to each oriented fork edge; signed traversal sums it with the appropriate sign. If \(|H_{ij}|\le M_j\), replace the bucket bound above by
\[
           T\le B\prod_j(2sM_j+1).
\]
Whenever \(s<d/2\) and \((d/2)^s>3T\), the same proof supplies two independent vectors satisfying \(\sum_i c_i H_i=\sum_i c'_iH_i=0\) on each of \(\gg n/s\) disjoint supports, unless alternative (1) or (2) already holds.

For the existing marked ranges \(q_i=q_i^0\in[X^{3\delta},X^{4\delta}]\), \(r_i=q_i^1\in[X^{5\delta},X^{6\delta}]\), take
\[
 H_i=(1,\ e(q_i),e(r_i),\ q_i,q_i^2,\ldots,q_i^k,\ r_i,r_i^2,\ldots,r_i^k).
\]
For every fixed \(k\), or \(k=k(X)\ge1\) growing with \(k^2=o(H)\), take \(s=\lceil C(1+\delta k^2)L/H\rceil\) for a sufficiently large absolute \(C\). Indeed,
\[
 \log T\le \log B+ O(k\log(2s+1))+
            5\delta k(k+1)L,\qquad
 \log(d/2)\ge H-O(1).
\]
Thus the two inequalities hold for sufficiently large scales. In the third alternative one obtains simultaneous, exact equalities of the first \(k\) power sums in **both polynomial prime bands**, with the same two signed circulation vectors. In particular among the \(n\) actual origins, \(\gg nH/((1+\delta k^2)L)\) pairwise disjoint configurations of size \(O((1+\delta k^2)L/H)\) are necessary. The coordinates for the two signs and the degree-one powers also recover the physical gap identities. No uniform sieve bound for this growing system on the selected continuation graph is claimed.

For fixed \(k\), additional fixed polynomial tags of the physical *origin* and of both marks may be included, at the corresponding cost in the bucket logarithm. The equations can be formally diagonal when prime values repeat across different roots; the theorem does not prohibit that or promote a mean-value bound for an unrestricted sample to an estimate for these routes. To exclude complete absorption it would suffice to rule out (1), (2) **and** this packing of two independent relations on the connected, alternating physical configurations on unbounded good cuts. In particular the exact mark-sum conditions alone, without their route realization, are not a contradiction.
