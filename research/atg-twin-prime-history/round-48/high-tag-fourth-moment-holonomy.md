# R48: a fourth-moment identity for actual-shift high-tag residue maps

This develops R47's partial permutation, without replacing a fixed numerical shift by the fully mixed Cayley model. A nondegenerate closed shift quadrangle cannot return to its starting multiplicative factor. The finite local statement assumes fixed numerical coefficients, not the full position-dependent arithmetic graph.

## 1. Exact four-edge holonomy

For prime q>=5 and nonzero displacement a in F_q, the high-tag map on unit residue pairs is
\[
 (m,z)\longmapsto (m(z+3a)/z,z+a)
\]
on the domain z(z+a)(z+3a) nonzero. Denote its pullback U_a. Fourier in m gives the operator \(T_{a,\chi}g(z)=\chi((z+3a)/z)g(z+a)\), zero on the excluded points. The adjoint translates by -a and uses the conjugate character evaluated at (z+2a)/(z-a) on its genuine inverse domain.

A four-edge word \(T_{a,\chi}T_{b,\chi}^*T_{c,\chi}T_{d,\chi}^*\) has zero trace unless \(a-b+c-d=0\). In the closed case multiplication of the four factors gives the rational holonomy
\[
 R(z)=\frac{(z+3a)(z+a-b+3c)}{(z+a+2b)(z+3d)}.
\]
This cancellation does not restore any points excluded by the original four domains. The two monic quadratics have the same linear coefficient and the constant-term difference is exactly
\[
             6(a-b)(c-b).
\]
Hence either a=b (and c=d), or c=b (and d=a), or R(z) never equals 1 at any point in its domain. In the last case the quadratics have no common root. R cannot be an r-th power up to a constant for any r>1: multiplicities are at most two, and in the quadratic case both quadratics would have to have double roots, whose equal linear coefficients force equality at odd q. Thus for any nonprincipal chi the complete character sum of R is O(sqrt(q)) by the usual Weil rational character-sum bound; at most twelve excluded domain points cost O(1).

## 2. Fixed-coefficient local fourth moment

Let A be any set of distinct nonzero shift residues and w_a arbitrary complex fixed coefficients. Write U=sum_a w_a U_a and T_chi=sum_a w_a T_{a,chi}. There are **no fixed points** in a nondegenerate closed four-edge word of the full residue-pair maps, because its multiplicative coordinate changes by R(z) not equal to 1. Degenerate words have at most q(q-1) fixed points. Consequently
\[
 \operatorname{Tr}((UU^*)^2)\le 2q(q-1)\|w\|_2^4.          \tag{1}
\]
The two degenerate classes contribute sums |w_a|^2|w_c|^2 and |w_a|^2|w_b|^2; counting their overlap twice is harmless. This is an exact local four-cycle rigidity: distinct source vertices have at most one common target for the family of these shifts.

For each nonprincipal character separately the same expansion and character sum bound give
\[
 \operatorname{Tr}((T_\chi T_\chi^*)^2)
 \ll q\|w\|_2^4+\sqrt q\,\|w\|_1^2\|w\|_2^2.              \tag{2}
\]
Indeed the absolute coefficient sum of additive closed words is the squared l2 norm of the convolution of |w| with its reflection, at most \(\|w\|_1^2\|w\|_2^2\) by Young's inequality. The two trivial-return classes give the first term. No bound (2) is claimed for the principal character separately.

For uniform probability on M distinct shifts, (1) is O(q^2/M^2), and (2) is O(q/M^2+sqrt(q)/M). At singular-value threshold M^(-1/2+epsilon), the rank above threshold is O(q^2 M^(-4epsilon)) in the full space and O(q M^(-4epsilon)) on each nonprincipal character if M<=sqrt(q). This is a rank bound, not uniform small operator norm. Distinct genuine subpower numerical shifts stay distinct modulo a fixed-power prime q for large x; their count is also below sqrt(q). But the assumption that the weights are fixed independently of the residue coordinates must still be verified for any intended application.

## 3. Sparse support for restricted factor residues

Suppose m and its target b are restricted to sets of cardinalities U_1,U_2 in F_q^*. For any fixed nonzero a and pair (m,b) the equation b/m=1+3a/z allows at most one z (no solution for b=m). Thus the number of all allowed residue transitions of M shifts between these restricted factor sets is at most M U_1 U_2. The incident source fraction among all (q-1)U_1 positions is at most min(1,M U_2/(q-1)), with the symmetric target bound.

For a fixed compatible physical cylinder with m,D_R units and physical z=D_R m h, h in an interval of length H, each such z residue contains at most H/q+1 remaining integers. If q>>M U_2 and H>>q by fixed power margins, this is genuinely sparse relative to unrestricted integer positions for that one tag. A subpower divisor-weight majorant can be paid if there is a strict power margin. However summing the actual tags q or numerical mark products, and comparing with the correct prime-weighted natural mass rather than all unrestricted positions, are additional tasks.

## 4. Scope

The quadrangle rigidity is genuine finite arithmetic of the high-tag transition, distinct from applying the generic Schur multiplier norm. But (1)--(2) do not permit treating the original position-dependent marked weights as fixed coefficients, or inferring that its actual alpha is orthogonal to the high singular-value space. Nor do they give an aggregate relative comparison over the separate physical tags q. These missing disintegrations and arithmetic correlations remain the proof obstacle; the twin-prime conclusion is not obtained.

## 5. Position-dependent weights on the same finite residue support

The independent auditor noted the following exact extension of the full-torus fourth moment. For any complex matrix B with rows and columns indexed by the two residue coordinates and support contained in the high-tag incidence (1) of the R47 Cayley note, any two distinct rows have at most one common nonzero column. Numerical duplicate transitions are first added into the same matrix entry. Then
\[
 \operatorname{Tr}((BB^*)^2)
  = \sum_r\left(\sum_c |B_{rc}|^2\right)^2
     +\sum_c\left(\sum_r |B_{rc}|^2\right)^2
     -\sum_{r,c}|B_{rc}|^4.                                  \tag{3}
\]
Indeed the r=s terms in the squared row Gram give the first sum; for r≠s there is no interference of two distinct common columns, so one obtains the second sum minus its diagonal contribution. This identity allows arbitrary **position-dependent** complex edge weights on the finite residue incidence, without assuming a fixed coefficient per displacement. If their actual row and column squared masses have small aggregate second moments, (3) gives the corresponding rank bound immediately.

The actual integer graph can have many physical copies and mark states over each residue pair. If those are projected/added into B, the row and column energy after this operation must be controlled; no bound for the projected weights is automatic. If instead those extra coordinates are kept, the finite residue no-four-cycle assertion does not imply at most one common column on the enlarged state space (physical positions with the same residue are different). In particular (3) is not a direct fourth-moment identity for the complete original weighted graph. It identifies the precise further energy estimate needed to exploit the finite support rigidity.
