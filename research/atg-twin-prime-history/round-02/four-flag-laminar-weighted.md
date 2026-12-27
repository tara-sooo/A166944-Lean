# The finite-terminal Hessenberg carrier: actual four-flag incidences and the weighted-cut normalization

Paper check of the lead's genuine finite-terminal Hessenberg carrier (all leaf indices in DFS order, diagonal bounded by a fixed C_B, superdiagonal 1, one bounded return entry A[b,a] for each actual internal interval [a,b]). Assume its proved identity det A[I_v,I_v]=v for every genuine node, and det A=p. These local calculations do not assert a new four-flag nonflattening comparison or twin infinitude.

## 1. All marked intervals, not just the one principal minor

Let F_r=<e_1,...,e_r>, G_j=<e_(d-j+1),...,e_d>. Away from p, A is invertible over the residue field. For I=[l,r], the actual four-flag incidence

    A(F_r ∩ G_(d-l+1)) ∩ (F_(l-1)+G_(d-r)) ≠ 0

is equivalent to det A[I,I]=0 in that field.

For every contiguous I, partition I into its maximal fully contained genuine tree intervals, including singleton leaves. There is no return edge between these blocks: its two endpoints would determine a genuine interval contained in I, contradicting maximality. Only superdiagonal edges can go forward across blocks. Thus the principal matrix is block upper triangular, and det A[I,I] is exactly the product of the labels on these maximal blocks. For arbitrary subsets of leaf indices, first partition them into their maximal contiguous runs. Across gaps there is no superdiagonal entry; all cross-run entries are lower triangular. So their determinant is again a product of the genuine maximal nodes in those runs. These nodes have mutually disjoint leaf supports. All their log-size masses together are O_B(|S|) for any principal subset S, using the fixed terminal envelope bound v<=B^(#leaves of v).

In particular, for one unique high label q on interval [a,b] with parent [L,R], the number of all contiguous intervals in which that occurrence appears as a maximal block is exactly

    a(d-b+1) - L(d-R+1).

So a node can cause very many true local incidences, not simply one minor vanishing. Other occurrences of the same label, if any outside the depth screen, can further enlarge the incidence set. Any common probability distribution on the actual principal subsets, however, reads at most O_B(d) total logarithmic label mass in expectation, since every individual subset reads an antichain. This concerns those exterior/prefix readings only, not arbitrary four-flag interactions.

## 2. A fixed weighted two-leg comparison: exact undiluted bound including all overlapping minors

A stronger finite-terminal property holds for **any** k-by-k submatrix on row set U and column set V. Put W=U∪V, size <=2k. Return edges appearing in this submatrix have both endpoints in W. Restrict their genuine laminar intervals to W. They remain distinct non-singleton laminar subsets: their minimum and maximum are still their original distinct endpoints. Adding all singleton sets, a laminar forest on |W| leaves has at most |W|-1 non-singleton nodes (each has at least two children). Hence there are <=2k-1 return entries; there are also at most k diagonal and k superdiagonal entries. So every k-minor has at most 4k-1 nonzero entries, each bounded by C_B (enlarge C_B to at least 2). Hadamard and AM-GM of singular values give

    |det M| <= (||M||_F/sqrt(k))^k <= (2 C_B)^k.             (1)

This is independent of d, j, and which endpoints are selected. It uses the actual laminar carrier, not the crude h∞(A)<=.5log d+O_B(1) alone.

Give rows and columns independent arbitrary real Gauss weights, fixed across all places. For k use a single generic nonzero maximizing k-minor under these weights (choose any tie once). Denote log values of maxima a_k^H at trivial coefficient valuation and a_k^q at q with coefficient valuation -lambda v_q times log q. With a_0=0 and Delta_k(q)=a_k^H-a_k^q, integrality and that fixed minor give

    0<=Delta_k(q)<=lambda v_q(det M_k) log q,
    sum_q Delta_k(q)<=lambda k log(2 C_B).

These statements include the case where several maximizing minors/interval marks degenerate together at q. They use the maximum-minor definition of log singular values in the [ATG December 14 source, Definition L-isometry and L3](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/Simultaneous-adelic-comparison-and-arithmetic-tensor-geometry-December-14-2026/build/main.tex). Merely choosing another row/column order or weights is allowed here.

For two sites of distance b>0 write sigma_i^H=a_i^H-a_(i-1)^H and similarly q. They are decreasing. The geometric and local soft singular wire prices are b log sum_i exp(sigma_i^H/b) and b log sum_i exp(sigma_i^q/b). Convexity of logsumexp bounds their difference above by

    sum_i pi_i (sigma_i^H-sigma_i^q)
    = sum_(k<d)(pi_k-pi_(k+1)) Delta_k(q) + pi_d Delta_d(q),

where pi_i=exp(sigma_i^H/b)/sum_j exp(sigma_j^H/b) is decreasing and is the same probability vector at every q. Summing and applying (1) yields the exact normalized comparison ceiling

    sum_q(H_weighted-P_weighted,q) <= lambda log(2C_B),

since sum_(k<d) k(pi_k-pi_(k+1))+d pi_d=1. This is stronger than the arch Frobenius upper bound .5 lambda log d+O_B(lambda). It holds for any such fixed independent row and column weighting, not just a natural nested principal order. Thus a same-weight two-norm/building singular-price reading cannot add one full log budget per genealogical generation. No theorem saying all four-flag functionals are of this form is being used.

## 3. The genuinely four-ended candidate and its current boundary

An exact four-leg tensor on the given carrier is

    T_(i,j,i',j') = A_ij delta_(i,i') delta_(j,j').

All the interval projections above can be made by the flag prefix/suffix projections on the distinct copied row and column legs. Its real Frobenius log norm is exactly the same as the original carrier, <=.5 log d+O_B(1), not the product of every principal determinant. This is one fixed tensor, not a list of determinant scalars. For high q outside the terminal support, 2 and p, every nonzero coefficient is a unit. Its grouped row-pair/column-pair flattening has the nonzero Smith data of A, while each of the two other 2-versus-2 flattenings is diagonal on the edge support, up to row/column permutations and zero padding. Thus all three ordinary flattenings have no unweighted high-q loss. Four arbitrary diagonal weight vectors on the four copied indices reduce to the row weights u_i=u_i^(1)+u_i^(3) and column weights v_j=v_j^(2)+v_j^(4). The first grouped weighted comparison is exactly section 2; the two other flattened supports remain weighted diagonals with the same unit coefficients at high q.

A late frontier block compression has dimension d and det N_h, with high private q loss normalized by 1/d, since one block loses one Smith unit. Taking the direct sum of s such whole-frontier compressions has dimension sd and all high q losses are diluted by 1/(sd); taking separate tensor products pays the s arch costs. These are not substitutes for the common genuine four-site T above. The unproved step is a local **nonflattening** transfer from the four-flag interval incidence to the price of that fixed tensor, outside every weighted flattening just tested. The A3/L3 Euclidean-building midpoint argument proves a determinant-normalized statement under its symmetry hypotheses, not such an arbitrary four-flag transfer. No new strict loss has been established by this candidate; the analysis is restricted to these explicit readings.
