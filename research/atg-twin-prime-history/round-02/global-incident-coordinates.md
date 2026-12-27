# One low-height rational dictionary for the whole genuine graph

## A constructive local-to-global statement, including non-tree options

Let the finite set of physical vertices be positive 6-multiples >2 in a strip
of diameter W and upper bound X. Use any subset of the genuine labelled
edges, even *all* options of all policies at once. Write e(p)=±1 as p≡±1
mod 6. A p-edge has the form

    x=p k+σ,       y=p(k−1)+(σ+e(p)),       σ∈{−1,+1}.

For a fixed p≥5 the two source classes and the two landing classes are
disjoint, and the displacement p−e(p) is fixed. Thus its edges form a
matching. At both endpoints give that edge the same local colour (σ,k).
Different incident primes at v form a squarefree product M_v dividing

    |F(v)|=|v(v−1)(v+1)(v−2)(v+2)|.

For every integer a≥1 there exist two rational coordinates A(v),C(v), all
with the **same power of two as a denominator**, satisfying simultaneously:

* |A(v)−v|, |C(v)| < 1/4. In particular A is injective and preserves order.
* At every incident prime p, (A(v),C(v))=(σ,k) mod pᵃ.
* Both absolute logarithmic heights are ≤(5a+1)log X+O(a).
* If p^(a+1)>W, these local pairs distinguish *all different p-edges*:
  identical pairs imply first identical σ (p≥5), then identical source mod
  p^(a+1), hence identical physical source. The claim is restricted to
  vertices incident to the indicated p; arbitrary nonincident rows are not
  promised to avoid accidental residue coincidences.

Construction. Take D the **least** power of two greater than twice
max_v |F(v)|ᵃ, hence D≤4 max_v |F(v)|ᵃ. For each vertex solve the congruences
for D A(v), D C(v), with residues Dσ, Dk respectively, over its incident
pᵃ. The moduli are pairwise coprime because the p-edge matching prescribes
one colour per prime. In each of the two classes mod M_vᵃ select the integer
nearest Dv and 0, respectively. Its error is ≤M_vᵃ/2. If M_v=1 simply use
Dv and 0. Division by D gives the archimedean estimates, all local claims
since D is a p-unit, and the height bound since |F(v)|≤(X+2)^5. The same
method works for any local colours, not just the cofactor. Here the second
colour records an actual arithmetic digit of the incident edge, not a
fabricated independent condition at each repeated use of the same prime.

Use the *same* rows (1,A(v),A(v)^2,C(v)) everywhere. Every three distinct
physical rows have rank 3 over Q. Whenever two distinct labelled edges meet,
both pairs of matched rows agree at their respective primes (to precision
pᵃ), including contacts deep on the continuation and alternative first
branches. There is no previously required exponential-in-distance height
from coordinates u^v. This is an actual common adelic input, not a
solution: the matching colours are also interpolable under total absorption.
Writing dense minors per contact neither makes their local savings add
independently nor bounds the global rank by the number of true terminals.
The dyadic denominator is a real cost, not to be discarded from product
comparisons.

There is also a useful *integral* simplification on one deterministic forest:
set ν(z)=z at terminal z and ν(x)=ν(y)+p on each p-edge x→y. Then
ν(x)−x=∑ e(p) on its path to the terminal, hence |ν(x)−x| is bounded by the
path depth. At a true confluence x_p→y←x_q the three values ν(y)+p,
ν(y),ν(y)+q are distinct and their Vandermonde determinant has absolute
value pq|p−q|. There is no assertion of global injectivity on unrelated
vertices or compatibility with non-tree options. See the companion
[twisted-diamond obstruction](twisted-diamonds.md) on when an integral
near-physical scalar extension to the *entire* graph is impossible.
