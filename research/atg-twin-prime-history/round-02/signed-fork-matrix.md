# Common physical stops, short fork bicycles, and a signed arithmetic matrix

Paper proofs on the pinned actual integer graph; no asymptotic contradiction or Lean certificate is claimed. This specializes the [two-route proposal](FORK-CONTRADICTIONS.md) to both fork arms using one common deterministic continuation. It removes a timing caveat, bounds the size of necessary signed structures under absorption, and gives the full local Smith form and the signed exclusion-degree polynomial of a sparse tensor with both fork alternatives. In particular the congruences in its minors require several cycles to agree; entrywise divisibility does not give them.

## A common stopping rule that preserves the two-arm quotient

At each of \(n\) true marked nonterminal origins \(x_i\) choose its two legal first steps, of labels \(q_i^0,q_i^1\); the two distinct protected marks suffice. Write \(l_i^a=x_i-d(q_i^a)\). From every landing onward use the *same*, fixed original legal successor \(f\) at every original non-stop of the slab, independent of the source and the arm. Stops always include the original boundary \(B_0\) and all true terminals. Here \(K=|B_0|\), \(V=|I\cap6\mathbb Z|\) and \(W_I\) is the sum of the lengths of all legal edges with source in \(I\). Focus on large marks inside the slab, as in the protected cohort. To bound post-landing paths simultaneously by \(h\) moves and displacement \(D'\) (a multiple of 6), add the following **two physical masks**. The test never duplicates a vertex for a clock or source.

1. The original \(f\)-forest is finite. Give each vertex its number of remaining moves to its original stop (equivalently any recursively consistent phase modulo \(h\), with arbitrary values at original roots). Mark the least frequent residue class modulo \(h\). At most \(\lfloor V/h\rfloor\) vertices are marked. A path without such a mark cannot continue for \(h\) steps without passing one.
2. Use the parallel grid walls \(t+kD'\), with \(t\) uniform among \(0,6,\dots,D'-6\). Mark each source of a selected \(f\)-edge whose endpoints are in different half-open bins. The probability that an edge of length \(b\in6\mathbb N\) is marked is at most \(b/D'\), including \(b\ge D'\). Thus one choice of shift marks at most \(\lfloor W_I/D'\rfloor\) sources. Stop **before** crossing. The post-landing path then stays in the bin that contained its landing.

At the first hit of either mask or an original stop end the suffix, assigning a true terminal hit to the true class if desired. The number of *distinct* possible paid endings is at most \(B=K+\lfloor V/h\rfloor+\lfloor W_I/D'\rfloor\), regardless of congestion. All suffixes are at most \(h\) steps and at most \(D'\) in displacement. As these are common physical stopping sets and one successor, two suffixes meet iff their endpoints agree: after the first meeting their continuations are identical, and equal endpoints are themselves meetings. The corresponding equivalence can therefore be computed from contact indicators on bounded suffixes without being given the identities or true/paid classification of the endpoints. The choice of the depth mask can use the actual finite \(f\)-forest; this is **not** asserting its phases are independent of the arithmetic. Bounds on a superset of all bounded contact patterns can avoid that choice. A full route consisting of the chosen first step followed by a suffix certainly reaches its endpoint; collisions at bare origins need not be excluded when one is counting **distinct true endpoints**, rather than demanding vertex-disjoint full paths.

With \(D'\asymp w,\ h=\lceil L^3\rceil\), the original positive proportion of good cuts with \(K\ll w/L^3\), \(W_I\ll w^2/L^3\), and \(V\ll w\) gives \(B\ll w/L^3=O(n/L)\) when using the fixed protected cohort \(n\asymp w/L^2\). If the selective small-height cohort from the companion file is used instead then \(B/n\ll m^4/L\), not \(O(1/L)\) uniformly in \(m\).

## A forced family of small signed supports

Build a multigraph \(G\) with a vertex for each equivalence class of option suffixes and an edge for each physical origin \(i\), from \(c_i^0\) to \(c_i^1\). Loops and parallel edges are retained. A set of origins can be assigned distinct suffix endings iff its edges form a pseudoforest (at most one cycle per component): in trees orient away from any root and in single-cycle components orient the cycle consistently and branches away from it; conversely a component with more edges than vertices cannot be assigned distinct endpoints. In particular this formulation does not charge a clique of paths meeting at the same site as many independent obstructions. Each edge is an actual origin; graph vertices are suffix classes, not additional copies of a physical position. Selecting more than \(B\) distinct endings proves existence of a true one, even if the initial single-edge prefixes intersect other routes.

**Quantitative necessity.** If no selected option reaches a true endpoint, \(G\) has at most \(B\) vertices and \(n\) edges. Suppose \(d=\lfloor n/(2B)\rfloor\ge6\), and set
\[
       r=\left\lceil{\log(B+1)\over\log(d-3)}\right\rceil,\qquad s=4r+2.
\]
There are at least \(n/(2s)\) edge-disjoint connected subgraphs with cyclomatic number two, each on at most \(s\) edges. Fractions here mean an integer count at least the stated number; the proof can stop after the first crossing of \(n/2\) removed edges. Indeed, as long as at least \(n/2\) edges remain, repeatedly deleting vertices of degree \(<d\) cannot remove all of them: less than \(d\) edges are removed per deleted vertex, and \(Bd\le n/2\). In the remaining min-degree-\(d\) core form the induced ball of radius \(r\) about any vertex and its BFS tree. All incident edges of interior vertices lie in the ball. If it had at most one non-tree edge, every interior vertex would lose at most two incident half-edges (including a loop), and thus have at least \(d-3\) children in the tree except that the root has at least as many. Its \(r\)-th layer would exceed \(B\). Thus there are at least two non-tree edges. Their four tree paths from the centre together with the two edges have at most \(4r+2\) edges, and exactly two independent cycles. Delete just the edges of this subgraph and repeat until at least \(n/2\) edges have been removed. Tree branches can be pruned to obtain a minimal bicycle, still with at most \(s\) edges. This works with loops or multiple edges. In the fixed full-size cohort this forces \(\gg n\log L/L\) bicycles with mutually disjoint **origin sets**, each involving \(O(L/\log L)\) true origins, since \(\log B\ll L\) and \(d\gg L\). Their physical contact sites may still overlap; no mutual spatial independence is asserted.

For \(k\) independent cycles, the same argument works with \(k\) rather than two surplus edges, replacing \(d-3\) by \(d-2(k-1)-1\) and \(s\) by \(2kr+k\), provided the new branching factor exceeds one. Thus the obstruction is not an unrestricted count of witnesses of every degree: it suffices to rule out the stated *disjoint packing* in a bounded range of numbers of prime marks.

Let \(z_c\) denote the actual stopping coordinate of a suffix class, \(h_i^a=l_i^a-z_{c_i^a}\), \(0\le h_i^a\le D'\), and \(g_i=d(q_i^1)-d(q_i^0)=l_i^0-l_i^1\). Exactly,
\[
        g_i=z_{c_i^0}-z_{c_i^1}+h_i^0-h_i^1 .
\]
For a circulation use coefficient \(+1\) when traversing an edge from its 0 to its 1 endpoint, \(-1\) when traversing oppositely. Every cycle \(C\) then gives \(\sum_C\pm g_i=\sum_C\pm(h_i^0-h_i^1)\). The two fundamental cycles in each forced small bicycle supply two linearly independent vectors of signs on its true origins; their *integer values* need not be independent or nonzero. The graph and these relations do not alone bound their arithmetic count.

## Sparse signed comparison, including all cycles at once

For an indeterminate \(t\) or a nonzero scalar \(u\), put one sparse column per real origin,
\[
         A_i(t)=t^{g_i}e_{c_i^0}-e_{c_i^1}.
\]
It has at most two coordinates, and a self-loop is one entry \(t^{g_i}-1\). Multiplication of row \(c\) by \(t^{-z_c}\) and column \(i\) by \(t^{z_{c_i^1}}\) replaces \(g_i\) by \(h_i^0-h_i^1\). Thus this gauging uses actual positions, not independent artificial coordinates per history. At a place where the scalar is a unit it preserves all local elementary divisors. On the complex unit circle the Gram matrix \(A(t)^*A(t)\) can be built solely from the four signed intersection indicators for each pair of binary choices and the \(g_i\)'s.

**Local normal form.** For a connected component on \(v\) vertices define \(\Gamma\) as the gcd of the absolute signed gain sums on its cycles (zero if all are zero, including trees). Over any local valuation ring where \(u\) is a unit, the nonzero elementary divisors of \(A(u)\) are \(v-1\) units, and one extra \(1-u^\Gamma\) if this last element is nonzero and \(\Gamma>0\). In particular for a non-torsion algebraic \(u\), the characteristic-zero rank is \(v\) if \(\Gamma>0\), else \(v-1\). In a good residue field one loses that extra rank precisely when the residue order of \(u\) divides \(\Gamma>0\).

Indeed root a spanning tree. Scale rows and columns by units along the tree to turn its columns into ordinary oriented incidence differences. The other edge gains are changed to their fundamental cycle sums \(k_e\). Eliminate the tree along its leaves with unit pivots, leaving \(v-1\) unit entries and a single row with elements \(1-u^{k_e}\), up to units. The identities \(t^{a+b}-1=t^b(t^a-1)+(t^b-1)\) and \(t^{-a}-1=-t^{-a}(t^a-1)\) give
\((1-u^{k_e}:e)=(1-u^\Gamma)\) by the integer Euclidean algorithm. This also deals with zero gains, trees, self-loops and multiple edges. In particular, a prime that kills only *one* fundamental cycle need not change the rank at all. Rather than a union or product of premeeting labels, this loss requires the simultaneous balance of **every** independent cycle in a component.

For the torus point \(u=(4+\omega)/(4+\omega^2)\) or the selective \(u_m\), the exceptional denominator primes must be kept. At every other place the Smith formula is exact. The scalar product formula gives the concrete budget
\[
  \sum_{p\text{ good}}\sum_{v\mid p} n_v\,
        v_p(1-u^\Gamma)\log p
        \ \le\ \Gamma h(u)+\log2
  \qquad(\Gamma>0,\ u\ \text{non-torsion}),
\]
where \(v_p(p)=1\) denotes the normalized valuation at \(v\). Indeed \(1-u^\Gamma\) is integral at all good places, and its positive local divisibility has total at most its absolute logarithmic height, itself at most \(\log2+\Gamma h(u)\). This is not an assertion that every marked prime divides \(1-u^\Gamma\); the real example below distinguishes an individual-cycle zero from a genuine whole-component loss.

**Signed exclusion-degree identity.** Over the unit circle one has
\[
 \det(I+y A(t)A(t)^*)=
 \sum_{\substack{F\subset E(G)\\F\;\mathrm{pseudoforest}}}
 y^{|F|}\!
 \prod_{\mathrm{tree\ components}\ T\subset F}|V(T)|
 \prod_{\mathrm{unicyclic\ components}\ U\subset F}
      \left|1-t^{\sum_{C_U}\pm g_i}\right|^2 .
\]
Here isolated vertices contribute one. Cauchy–Binet expresses the coefficient for a column set as the sum of squared moduli of its square row minors. A dense component with more edges than vertices kills the minor. For each tree choose the omitted row in \(|V(T)|\) ways; every resulting determinant is a unit-modulus monomial. Each unicyclic component includes all its rows and leaf elimination gives a unit-modulus monomial times \(1-t^{\sum_{C_U}\pm g_i}\). This also proves the formal identity with star meaning transpose and \(t\mapsto t^{-1}\). Under complete absorption the degree is at most \(B\) for every specialization. A nonzero coefficient at any higher degree would suffice, but is not proved here; the new constraints are the bounded-degree bicycle packing and multiple-cycle local normal form above, not an assumption of such a coefficient.

**Finite separation.** At \(w=160,J=912\), take every top-strip root with at least two distinct legal destinations (17), its least/greatest first labels and the greatest common continuation until the original stop. The component with classes \(930,948,1062,1230\) has six edges:
\[
\begin{array}{r|rr|rr|r}
x&q_0&q_1&c^0&c^1&g\\\hline
1236&5&19&1230&930&12\\
1242&11&113&1230&948&102\\
1248&29&43&930&1062&12\\
1260&13&97&1062&930&84\\
1266&5&23&930&948&18\\
1272&19&67&1062&1062&48
\end{array}
\]
Its cycle rank is three and \(\Gamma=24\). For the stated \(u\), characteristic-zero rank is four. At 11 and 23 both occurring among the actual marks, the rank is three; in both inert residue fields \(u^{24}=1\). At 47, \(u^{48}=1\) but \(u^{24}=-1\): the loop of gain 48 disappears, yet the rank is still four. This selected component is an exact finite algebra check, not asymptotic protected-cohort evidence. Its closure under physical contacts, gains and direct ranks are replayed by the accompanying standard-library script.

**Missing arithmetic step.** It would suffice on unbounded good cuts to upper-bound the maximum number of origin-disjoint short bicycles attainable by the actual two marked suffix families below \(n/(2s)\). Their two independent signed relations with small supports and the determinant above describe what a sieve or an additional adelic height input must see. Neither a one-prime fibre calculation, an endpoint count assumed as input, nor independent random signs on the marks provides that estimate.
