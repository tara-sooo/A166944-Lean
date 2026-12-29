# R82: physical n-sector incidence, its sharp sqrt-r separation loss, and relative low-active raw pins

This note examines the proposed slicing of the actual Cauchy square by n modulo the opposite pin product. On the **stripped raw** positions the n residue is indeed uniquely recoverable from either actual endpoint factor in the indicated unit sector; the root-moment pairing admits a no-cardinality-loss family extension. But the original physical graph lift uses its shared dilation D_R, which is not known to a mark-independent endpoint. Eliminating it gives an exact affine line-point incidence matrix. We compute its sharp complete-grid Hilbert separation cost and give a positive bound for the actual lifted residual with that cost. The local centered-incidence decomposition also yields a genuine relative raw estimate for **all low active-prime products**, even when the total opposite pin product is superlogarithmic. High active products, the relative all-pin comparison, nonunit high sectors and twin infinitude remain unproved.

External inputs are the original #011 §03/05 (source 0364b3e06d1c3b91010358658966a9ae79491f15), the companion §02 Local Transference and endpoint pairing corollary, and the fixed-logperiodic extension of R44. No new ideal-family estimate or arbitrary-root conditional graph norm is assumed.

## 1. Exact n slice on a stripped raw edge

Keep the actual +3 offdiagonal
\[
 mn=2eh+3,\quad m'n=2eh'+3,\quad
 m'-m=2ek,\quad z=m'h,\quad z'=mh'=z+3k .
\]
The opposite values are P=mn-2 and P'=m'n-2. Let s,t be squarefree products of selected odd primes >3, coprime to k, with s|P, t|P'. Necessarily (s,t)=1: if p divides both P and P', then p divides 2ekn; but p|P forces e,n units at p. This holds also after the original Cauchy enlargement of the e support. Let r=st. At a fixed n unit residue b modulo r, the two pin conditions are exactly m=2/b modulo s and m'=2/b modulo t. The two live row indicators can therefore be restricted to these reduced classes. The original Type II discrepancy for such a restricted alpha can be maintained at low-log characters under the R78 polynomial-height GRH nonprincipal estimates: the class character expansion has normalized mass one, all nonprincipal terms are sqrt-row-size times x^{o(1)}, and the at-most-one principal term uses the genuine low-frequency discrepancy. Any extra unit deletion at subpower moduli costs at most O(U L/W+L) on the Wrough row. This does not prove a *relative* shifted correlation for those restricted sequences.

Consider instead an exact reconstruction of b from either endpoint on the raw **unit sector** z,z',m,m' units modulo r. Direct algebra gives the two possible ratio pins
\[
 \frac{m'}m=\frac z{z+k}\ (p|s),\qquad
 \frac{m'}m=\frac{z+2k}{z+3k}\ (p|t).
                                                               \tag{1}
\]
Undefined or nonunit ratios mean no hit. At p|s, a fixed actual source (z,m') determines the target m=(z+k)m'/z and hence b=2/m; the actual target m determines b directly. At p|t, the source m' determines b directly, and the target (z',m) determines the source m' from the second ratio and then b. At these pins all ratios used are defined and units; if not, omit that candidate. Thus every actual endpoint factorization belongs to **at most one b-sector**, obtained by CRT over p|r; agreement of the two b labels on the raw edge is equivalent to both pinned ratio conditions. This is an exact factorization on the stripped raw edge, not on a graph whose position was multiplied by an unknown shared product.

Let F_b(z),G_b(z') be the actual stripped endpoint contributions assigned to their unique sector b. At each position
\[
             \sum_b |F_b(z)|^2
                     \le \left(\sum_{\rm actual\ factors}
                                        |\text{coefficient}|\right)^2,
                                                               \tag{2}
\]
and likewise for G. Cauchy here uses the disjoint assignment of actual factor contributions, not an assumption that they are statistically independent or evenly spread among b. The raw pinned sum on this sector is exactly the sum over b of the corresponding endpoint pairings.

## 2. A no-cardinality-loss family form of the original root-moment pairing

The companion §02 Local Transference theorem bounds the root moment
\[
 \sum_{n\in I}\langle u_n,(AA^*)^R u_n\rangle
                          \ll |I| L^{-2RE}
\]
for its signed physical residual operator A and mark-constant u_n, R=ceil(L^{0.52}), under the original ideal norm hypothesis and parameter order. The Endpoint Pairing corollary uses mark-independent first vectors. The following family version is an immediate exact extension of its proof.

Let f_j,g_j run over any finite family of pairs, the first mark-independent at each integer position. Suppose the aggregate squared physical norms of both families are <=X L^{C}, and
\[
 \sup_n \left(\sum_j |f_j(n)|^2\right)^{1/2}
                                   \le\exp(O(\sqrt L)).
\]
Both use the same physical residual operator and cutoffs. Then
\[
                \sum_j |\langle f_j,A g_j\rangle|
                                        \ll X L^{-E+C'}
                                                               \tag{3}
\]
with no cardinality factor. To verify, localize to intervals of length comparable to the original maximum graph displacement as in the corollary. For such a block B let d_B be the trace sum of the root moments at its positions. Spectral Holder and the positive semidefinite matrix on its mark-constant position vectors give
\[
 |\langle f_{j,B},A g_{j,B}\rangle|
 \le \|g_{j,B}\|\|f_{j,B}\|^{1-1/R}
       \left(d_B\sum_{n\in B}|f_j(n)|^2\right)^{1/(2R)}.
\]
Sum first over j by Holder with exponents 2,2R/(R-1),2R. This uses only aggregate squared norms and \sum_{n,j}|f_j(n)|^2, not a separate copy of d_B per family member. The latter sum is bounded by the block length times the displayed pointwise squared envelope. Its 1/(2R) power is O(1) by the original displacement estimate. Then sum over blocks by the identical Holder argument and use the single total root trace, with the original bounded overlap of the g-blocks. This proves (3), preserving the original norm and accuracy order. In particular independent extra constant labels can be carried by the operator without adding their count to the trace bound.

If the stripped sector endpoints in §1 could be used as the mark-independent physical family in this theorem, (2) would remove the naive r loss of summing all n residues. Even that would supply only an **absolute** log saving of the sum, not the natural relative 1/r of a pair of opposite divisor pins. Indeed the total conditional support norm is not multiplied by 1/r merely because the mass has been partitioned into r classes.

More importantly the original physical lift in companion §04 and #011 §03 uses
\[
                    N=D_R z,\quad N'=D_R z',\quad
                    z'-z=3kD_C ,
\]
where the shared product D_R is a function of the actual edge's shared active marks and D_C=1 only on the raw pattern. The sector b in (1) requires z, not N: knowing N and m' does not determine z modulo r without D_R mod r. The shared product is not an endpoint-independent extra constant under the actual symmetrized graph (the internal selected shared subset varies). A first endpoint vector whose sector uses that actual subset is mark dependent, outside the original root-moment estimate. This is the precise obstruction to applying (3) directly to the apparently no-loss stripped sector decomposition.

## 3. Exact lifted physical incidence and its sharp finite Hilbert cost

Assume first that r is coprime to the group palette so D_R is a unit, and retain the actual unit endpoint sector. Equivalently the following lifted calculation is valid on a specified D_R-unit sector, not on an unrecognized shared-label overlap. Eliminate the missing D_R from (1) using N'-N=3kD_R on a raw edge. The literal opposite P pin at p|s becomes
\[
                    3N m=m'(2N+N'),
\]
and the opposite P' pin at p|t becomes
\[
                    3m'N'=m(N+2N').
                                                               \tag{4}
\]
Both relations are homogeneous in the two physical integer positions. Hence they can be evaluated with mark-independent endpoint functions of (N,m') and (N',m), no chosen D_R coordinate. In a nonraw pattern, after stripping D_R they are the corresponding homogeneous conditions at w'-w=3kD_C, **not** the literal P,P' tests. We only put these conditions on the comparison patterns to obtain a controlled residual operator; there is no equality with an independent true prime comparison.

For one p>3, p|s, parametrize source (N,m') by nonzero slope and intercept
\[
                       a=3N/m',\qquad b=-2N .
\]
The map is a bijection of the two-dimensional unit grid. The target coordinates (m,N') form a point on its affine line N'=am+b. The incidence matrix K_p on the (p-1)^2 nonzero lines and nonzero points has every row and column degree d_p=p-2. (At p|t it is the corresponding transpose.) Its constant component is
\[
                        c_p=\frac{p-2}{(p-1)^2}<1/p .
\]
We compute the separation budget exactly up to the small factor per prime.

Let N_p=(p-1)^2. Subtract the constant: C_p=K_p-c_p J. This matrix has zero row and column sums. Its Frobenius square is N_p d_p-d_p². Its unnormalized operator norm is <=sqrt p: extend zero-sum point vectors by zero to the full p² affine point grid and use the full line-point incidence operator. On the full grid the nonconstant singular values are <=sqrt p, since different-slope lines intersect once, parallel unequal lines never intersect, and equal lines intersect in p points; equivalently its line Gram matrix is p I+J minus the blockwise all-ones matrices for each slope. Compression to our unit lines does not increase the norm, and subtracting the constant is precisely removing the constant singular direction. Hence the trace norm with normalized unit-grid measures satisfies
\[
 \left\|\frac{K_p}{N_p}\right\|_{S_1}
     \ge\frac{N_p d_p-d_p^2}{N_p\sqrt p}
     =\frac{(p-2)(1-(p-2)/(p-1)^2)}{\sqrt p}
     =\sqrt p\,(1-O(1/p)).                                   \tag{5}
\]
The same lower is true of the centered matrix. On the other hand K_p has the simple Hilbert factorization: the source vector is the indicator of the d_p points on its line and the target vector is its point basis vector. Their norm product is sqrt(d_p). The centered kernel uses the line indicator minus its constant row, and the centered target basis, costing at most sqrt p.

For any representation K(a,b)=<F(a),G(b)> on a complete finite grid with sup norm product C, C is at least the normalized trace norm of K: the two maps from the factor space to the normalized endpoint spaces have Hilbert-Schmidt norms at most the respective sup norms, and the Schatten inequality applies. This is also a lower bound for arbitrary randomized pre-Cauchy factorizations with the corresponding uniform squared norm budget. CRT tensors (5) over s and t. Consequently **any** such lifted complete-grid sector factorization has cost at least
\[
                      \sqrt r\prod_{p|r}(1-O(1/p))
                        \gg\sqrt r/(\log(2r))^{C},
                                                               \tag{6}
\]
for squarefree r=s t, and the elementary line-indicator factorization gives upper cost <=sqrt r. The factors in (5) are explicitly positive at all p>=5; the last comparison follows by Mertens. The centered components obey the same local scale. This is a sharp finite-field obstruction for the physical lifted incidence, not merely a bound on the number of n classes. It is not a lower bound for a particular sparse physical endpoint pair or an impossibility theorem for arithmetic graph cancellation.

## 4. Actual lifted signed residual with the sqrt-r cost

We can indeed implement the upper factorization of §3 in the original physical graph. For each actual factor contribution to F_0(N) with row factor m' and position N, multiply it by its line/point vector (tensor all p|r). On the target do the opposite. For p|s the source is the line indicator and target the point basis; for p|t swap. Set either vector zero on a nonunit endpoint residue. This forms vector-valued actual endpoint cores, independent of the mark list. Their contraction on an edge inserts precisely (4). For a fixed N, different row-factor residues modulo r give disjoint vector supports: at a line coordinate, lines with the same intercept -2N and differing nonzero slopes meet only at input coordinate zero, which the unit grid excludes; at a point coordinate the basis vectors are disjoint. Therefore, if F_a(N) is the sum of actual factor contributions with row residue a,
\[
       \|\boldsymbol F(N)\|^2=\left(\prod_{p|s}(p-2)\right)
                                      \sum_{a\in U_r}|F_a(N)|^2 ,
                                                               \tag{7}
\]
and similarly at the target with t. This is a precise fibre norm identity, not an independent-residue heuristic. It may improve over the triangle-inequality envelope, but need not supply 1/r: an actual endpoint's possible divisors can occupy a sparse residue set.

Divide the source and target norms by their indicated factors sqrt(prod_{p|s}(p-2)) and sqrt(prod_{p|t}(p-2)). The normalized vector-family envelopes and aggregate physical norms then obey the same original divisor-moment bounds (with no exponent depending on r), by (7) or simply (2). They are mark-independent. Apply the family pairing (3) to the original signed raw-plus-comparison physical operator. The existing whole-position/dilation logarithmic Mellin separation of Psi and removal of shared marks goes through with exactly these bounded masks: (4) is invariant under multiplying both positions by the unit D_R, and overlap errors are paid by the old absolute divisor-moment estimates; the sum of vector components is precisely the inserted bounded incidence on each edge. Thus the original lifted residual after stripping is bounded by
\[
                   O_D(\sqrt r L^{-D})
                                                               \tag{8}
\]
in the source's harmonic scale, even for a superlogarithmic r (though then the bound need not be small). All original signed comparison patterns have the corresponding homogeneous predicate at w,w' as stated in §3. The raw term is the literal actual pin correlation on the indicated unit sector. This is a valid physical residual estimate with a quantified sqrt-r factor, not a separate small bound for raw and comparison terms. It is not relative to the natural 1/r pin scale and not a proof of high-conductor arithmetic cancellation. In particular summing (8) absolutely over an entire superlogarithmic divisor family does not solve its relative comparison.

## 5. A relative estimate for the low-active part of the actual raw pin expansion

There is a different and stronger use of the constant/centered decomposition when the *active prime product* is a fixed logarithmic power. It works directly on the raw correlation, without attributing a relative bound to the full lifted residual.

Assume here that all primes of squarefree r=st lie in (3,W] and are coprime to k, with W=exp(sqrt L) as in the source. The selected-modulus family may be subpower; overlap with the group palette is permitted in this subsection. On each prime unit grid use
\[
               K_p=c_p J+C_p, \qquad c_p=(p-2)/(p-1)^2 .
\]
Extend both terms by zero outside the two unit endpoint sets. On the raw positions this is an exact expansion of the literal simultaneous pin indicator intersected with the full unit endpoint sector. For f|r let
\[
 \mathcal K_{f,r}
   =\left(\prod_{p\mid r/f} c_p\right)
     \left(\prod_{p\mid f} C_p\right)
     \mathbf 1_{\text{both endpoints units at }r}.
                                                               \tag{9}
\]
In (9) the matrices are evaluated on (z,m'),(z+3k,m), with the appropriate transpose at t, and the last indicator denotes all four unit tests, including those implicit in C_p. This is the stripped raw expression; it does not contain any physical shared subset. On this sector the full kernel is the sum over f|r of (9). We use the term *active* solely for the centered primes retained in f. It is not a statement identifying f with the primitive conductor of a full multiplicative Fourier expansion.

The scalar at the inactive primes is bounded by
\[
                        \prod_{p|r/f}c_p \le f/r .             \tag{10}
\]
In particular it preserves the natural reciprocal pin scale whenever f is small. If r is outside the group palette, the vector argument of §4 by itself makes the corresponding lifted signed residual term at most
\[
                   O_D(f^{3/2}L^{-D}/r).
                                                               \tag{11}
\]
Indeed, inactive unit tests are bounded endpoint factors, while the active centered incidence has Hilbert norm product at most sqrt f. Formula (11) is not a separate bound on each comparison term.

For the **raw** correlation one may do better in range, by using the actual prime-slot discrepancy theorem with fixed-log-power periodic masks (R44, §2). Suppose f<=L^A with A fixed. Every group prime is eventually larger than f. All matrices C_p in the active product have bounded entries, and the active kernel depends only on the four factor/position residues mod f. Expand the two row residues by unit character orthogonality and the two position residues by finite periodic expansion. The number and absolute coefficient cost are bounded by a fixed power of f (even the naive expansion into residue cells suffices). We explain why the remaining unit restrictions, which may involve a much larger r, do not introduce a modulus-r twist.

* The row factors m,m' are Wrough. The designated polynomial-height prime in each core also exceeds W. Thus each core is automatically unit at these primes in its row and designated prime factors.
* For primes p|r outside the group palette, requiring z,z+3k to be units is exactly the requirement that the residual ordinary integer in each invariant core be coprime to the corresponding product of primes. Multiply its arbitrary bounded coefficient by this indicator. This is allowed by the original #011 §03 core hypothesis without changing the row discrepancy, even if that product is superlogarithmic.
* The remaining group-palette primes dividing r are all inactive and exceed exp(L^a), for the fixed lower group exponent a>0 of #011. They must not silently be treated as units in the lifted graph. For the raw bound they can instead be deleted from the inactive unit tests at a negligible absolute raw error before applying the fixed-log-modulus theorem. The actual raw weight has uniformly bounded fixed divisor moments in the harmonic z interval: the marked weights are L^{O(1)}, each core is bounded by L^{O(1)} tau_3(z) (or tau_3(z+3k)) and fixed moments of this divisor function sum to Z L^{O(1)} for Z comparable to x up to log powers. Cauchy on the sites p|z or p|z+3k therefore costs L^{O(1)}(1/p+1/Z)^{1/2}. There are at most O(log r) selected primes. For a subpower r, the sum over the selected group primes is smaller than every fixed log power, since p>=exp(L^a). This argument is for the actual raw sum with its true coefficients, not for an arbitrary conditional group law. Moreover (10) multiplies this error, so the deletion error is also negligible relative to f/r.

After these operations the surviving low-active kernel is a finite-log-periodic mask on the two stripped positions, with fixed-log-modulus row characters and a genuine invariant core of the original form. The active f expansion may introduce a polynomial-in-L number of terms, but only with exponents depending on A. Both the new character moduli and the extra periodic position moduli are <=L^{O_A(1)}. R44's gauge on the physical graph uses its actual D with N'-N=3kD and the identity e(jD/Q)=e(-jN/(3kQ))e(jN'/(3kQ)); every group prime exceeds Q=L^{O_A(1)}. Its comparison argument partitions the free products by their residues, translates the same rational centers by bounded-log-periodic phases, and leaves the required row discrepancy in exactly the original low-height range after enlarging B. Hence the hypotheses of the original twisted prime-slot correlation (Theorem in #011 §03) and its R44 extension apply uniformly. The order is: fix A and desired accuracy, then choose the original B sufficiently large, then choose its subsequent graph and proxy parameters. We have used the original common signs and actual factorization throughout.

In the source's harmonic scale, for any fixed D, the contribution of each such low-active term to the signed raw correlation is
\[
               O_{D,A}\big((f/r)L^{-D}\big) .                  \tag{12}
\]
This includes the group overlap error just discussed. There is no change to the true first endpoint discrepancy or a substitution of the other live endpoint by a model. Summing (12) over f|r, f<=L^A, trivially costs at most L^{2A}, which is paid by enlarging D. For all squarefree disjoint s,t at the subpower cutoffs, with bounded coefficients (or coefficients bounded by fixed divisor powers), the sum of the reciprocal products is at most L^{O(1)}. Thus the entire low-active raw contribution, after the actual coefficient sum over s,t, is smaller than any prescribed log power in the original harmonic scale. On each separate pin pair it is, more strongly, arbitrary-log-small **relative to 1/(st)**.

This is not a relative estimate for the complement f>L^A. These high centered terms sum exactly to the rest of the true raw pin kernel; they have zero constant marginal on their complete local unit grids but need not have zero weighted marginal on actual endpoints. The finite grid trace-norm budget of §3 gives no arithmetic decay for those terms. Nor does the argument cover any high-prime nonunit incidence (where a genuine slot has absorbed a pin), repeated/common pins at p|k, or full nonlinear rough avoidance on live×live. R80/R81 handle certain such cases for the mixed live–proxy term, not for this full live–live residual.

### Result and remaining problem

The n-class slicing is exact on stripped raw positions and the root pairing can aggregate genuinely endpoint-independent label families without a factor for their size. The actual shared mark D_R prevents using that particular quotient label directly. The homogeneous incidence construction eliminates D_R on the unit sector, but necessarily pays sqrt r/polylog in any complete-grid separated factorization. The low-active expansion removes a real portion of the issue: all fixed-log-power products of centered local incidences have arbitrary-log-small raw contributions **with their 1/r relative normalization**, uniformly even inside very large pin products; group-overlap inactive unit tests are paid at that same relative scale. What survives is the high-active true simultaneous incidence and the omitted live nonunit sectors, and no positive signed main term or twin-prime supply is obtained here.

