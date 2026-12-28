# R50: a fixed whole high tag determines the numerical raw edge without fixing e

This sharpens the R46 private-anchor observation. It concerns the exact integer factor/e data on a raw determinant edge, not arbitrary endpoint residues of the unweighted graph.

Let the physical source position z=D a h, target z'=D b h', with raw shared product D and row factors a=m', b=m in [U,2U]. The raw determinant equations are z'-z=kD and a-b=2ek, with fixed nonzero k. The actual neighboring integers are N=2eh+3=bn+2 and N'=2eh'+3=an+2 under the genuine column equations. Assume the original e factors are disjoint from the group palette, so gcd(e,D)=1, and likewise any allowed rough enlargement of e keeps this unit property. Let D<=D_max=x^o(1).

## 1. Source's own high tag

Fix z, the **integer** a, and a high prime q>max(6U,4 U D_max) not dividing kD. Require q dividing N. In particular a,z are units at q on actual rows, as in R47. Exact arithmetic yields
\[
                    (b-a)z\equiv 3ak D\pmod q.
\]
Consider any two genuine edges from the same z,a with this tag q, with targets b_1,b_2 and numerical D_1,D_2. Eliminating the fixed factors gives
\[
 q\mid (b_1-a)D_2-(b_2-a)D_1.
\]
The absolute value is at most 4 U D_max<q, so the two products are equal as integers, not only residues. Substituting \(a-b_i=2 e_i k\) and canceling the nonzero factor gives
\[
                           e_1 D_2=e_2 D_1.
\]
Since each e_i is relatively prime to its own positive denominator D_i, these are equal reduced fractions. Therefore D_1=D_2 and e_1=e_2; then b_1=b_2 and the physical target position is also uniquely determined. This works for a high prime divisor tag, not just for an entire prime neighbor.

## 2. Target's own high tag

Symmetrically, fix the actual target z', integer b, and its own high prime tag q' dividing N'. In the indicated unit sector
\[
                       (a-b)z'\equiv-3bkD\pmod {q'} .
\]
The identical elimination at q'>max(6U,4 U D_max) and reduced-fraction argument gives at most one numeric D,e,a for any compatible incoming edge. Using the **target's own** tag is essential; trying to keep the source q at the target gives a different fractional transformation.

For true neighboring primes both N,N' are themselves high tags. If they are comparable to x, U<=x^{1-v_0} with fixed v_0>0, D_max=x^o(1), and the shifts have no factor q or q', the required strict size bounds are automatic. On nonraw homogeneous virtual edges the analogous statements about a prime divisor of the homogeneous N_C,N'_C follow from the same residue equations, gcd(e,D)=1, and compatible integer reconstruction. They are not automatically statements about literal mn+2 when D_C>1.

## 3. One possible direct sum, and its still missing arithmetic input

In the raw physical graph one can label the source by its own actual high prime q, and the target by its own actual high prime q', without fixing e,n separately. Under the two preceding conditions, at either augmented numerical endpoint there is at most one numerical shift D,e and opposite row factor. Actual mark states and their possible ordered extensions are not thereby unique. However the source/adjoint fixed-numerical-D absolute row atom of R48 gives row and column sums at most C_0/A_omit on this augmented tagged operator (ordinary counting measure on the added integer tags). Thus the Schur norm is at most C_0/A_omit. No averaging over a fictitious independent q-label graph is used.

One must still pay the endpoint embedding into all eligible q labels. For the raw exact-count projection with a fixed physical position and integer Rrough row factor, there are at most A_omit possible numerical shared anchors in the full actual prime-group palette at that position. For each anchor the target position is fixed, and it has only O_sigma(1) possible Rrough divisors of the required dyadic height if every factor of those divisors exceeds x^sigma. If both neighbors are prime, each allowed real factor/e pair gives one own tag at each endpoint. Consequently the squared norm of a mark-independent endpoint expanded into the union of all compatible tags is bounded above by O_sigma(A_omit) times its original squared norm. Eligibility can be defined without an active-list-dependent choice by including all numerical subsets from the exact-count group factors at that integer position. This is only an envelope; no claim is made that each of those tags occurs with the required weights.

The factor A_omit in the norm product can therefore cancel the Schur gain. To get a real relative improvement one needs an **integrated count of eligible prime tags** on the actual source endpoint weight, or a better arithmetic decomposition. For example with the additional target rough-divisor constraint and both affine primes retained one would want an upper estimate much smaller than A_omit times the original endpoint squared norm on each side, at a precision sufficient for the natural post-Cauchy scale. Fixing m,m',D, group factors and the remaining ordinary slots individually may leave insufficient free progression length; a long AP for the actual weighted (in particular squared) ordinary/rough-slot product or another joint bound is needed. No such estimate is proved here.

The old need to fix e,n merely to align whole prime tags on the two numerical endpoints has been removed in this high-tag/gcd regime. The two real affine primality conditions, the actual endpoint norm with its group and ordinary history, the resulting relative aggregate estimate, and the twin-prime conclusion all remain unproved.
