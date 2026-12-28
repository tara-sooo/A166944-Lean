# R41: fixed-denominator ideal comparison with constant integrated absolute kernel cost

This is a strengthening of the *ideal single-comparison* estimate in the fixed polylog group design of R40. It does not close the real signed arithmetic comparison. The point is to remove a factor growing with the precision height from the **integrated absolute** comparison coefficients; individual cell coefficients may still have polylogarithmic supremum in H.

Primary comparison and bilinear identities: [Weighted Dilation Graphs, §03](https://raw.githubusercontent.com/openai/math/main/preprints/Weighted-Dilation-Graphs-Smooth-Shifted-Primes-and-Totient-Fibers-September-24-2026/build/sections/03-ideal-kernels.tex), in particular ideal-product-atom, ideal-probability-bilinear, ideal-cell-kernel, ideal-rational-expansion. We keep its two nonempty probe sets and normalized independent slot sampling. We give the change of parameters and the additional intermediate-denominator argument.

## 1. Statement

Write L=log x, H=log L, and let the fixed group palette lie in [L^A,L^B], with fixed A>0 and B finite, each group an interval of primes of reciprocal mass bounded above and below by positive constants (or remove a set of reciprocal mass smaller than every inverse fixed power of H). The number of groups and the number of selected probe slots from each group are fixed. Select independently with probabilities 1/(V_g p) in group g. Let X and Y be the products of the two nonempty selected probe sets, independently. Denote their distributions by mu,nu. Repetitions are allowed in this ideal model. Their supports are in [L^A,L^{B0}] for fixed B0, and by unique factorization each product atom is bounded C/n with a fixed C, including repetitions.

For every prescribed epsilon>0 there exist kernels K_X(D,X), K_Y(E,Y), depending only on the respective selected products, with D,E independent copies of X,Y, and the following properties.

* The integral operators T_X,T_Y, after transposition if needed, are norm<=1 on the probability L² spaces, and
\[
 \sup_X \mathbb E_D|K_X(D,X)| + \sup_Y \mathbb E_E|K_Y(E,Y)| \le C_\epsilon,       \tag{1}
\]
with C_epsilon independent of x. The absolute column bounds also hold in the reverse direction. Pointwise supremum is <=H^{C'}.
* For arbitrary real alpha, real zeta, and arbitrary L² tests f(Y-labels), g(X-labels), we can use zeta-dependent kernels K^zeta(D,X)=(X/D)^{i zeta}K_X(D,X) (and analogous Y), which preserve (1) and the operator norm. Then
\[
 \left|\mathbb E\overline f g\left[
 (XY)^{i\zeta} e(\alpha XY)
 - K_X^\zeta(D,X)K_Y^\zeta(E,Y)(DE)^{i\zeta}e(\alpha DE)\right]\right|
 \le \epsilon\|f\|_2\|g\|_2.                                                     \tag{2}
\]
Here the second expectation is over all four selected label blocks. In particular the ideal comparison can be taken with a *fixed* rational character cutoff Q=Q(epsilon,slot geometry), not a power of H. The kernels may depend on each frequency zeta; reconstruction with a common kernel through a later Fourier integral is not asserted.

As in the primary paper, first collapse any arbitrary tuple test to its conditional mean given its product; this does not increase its L² norm. All kernels, phases, and marginal probabilities in (2) depend only on products. It suffices to prove the product assertion.

## 2. Retained cells and the fixed character frame

Partition the logarithm of each product into dyads (intervals [U,2U)) and refine each dyad into cells of log-length at most h=H^-b, specified below. There are O(H) dyads and O(H/h+H) cells. Discard dyads of probability <H^-4 for their own product measure. After h has been chosen, discard cells of probability <H^-b1 with b1>b+5. Their total discarded mass is o(1). For any test carried on a discarded set, its raw pairing with a bounded phase is <=sqrt(discarded mass) times the product of L² norms. The comparison kernels are defined to be zero on discarded cells. We may restrict both tests to retained cells at o(1) cost.

For every q<=H^K fixed power (K will be fixed below), all selected label primes exceed q for sufficiently large x. By the classical Siegel–Walfisz theorem at the scale L^A (whose logarithm is A H), each product distribution is equidistributed over (Z/qZ)^* inside every log cell, with absolute error O_T(H^-T) per residue for every fixed T. Indeed fix all but one label; the varying prime lies in an arbitrary interval of its own group defined by the given product-log cell. Partial summation of SW estimates in that interval gives weighted reciprocal probability for each unit class equal to 1/phi(q) times its unrestricted mass plus the stated error. Averaging the other labels preserves the estimate. Uniformity in interval endpoints, including tiny intervals, follows by taking the difference of two prefix sums. The stated optional thinning costs an arbitrarily inverse fixed power of H as well. Taking T large after K and b1 shows that on each retained cell, the **conditional** residue probabilities are (1+o(1))/phi(q) uniformly over all q<=H^K. No claim is made when q exceeds a fixed H-power in this step.

Choose an integer Q fixed (large depending on epsilon), and use the finite primitive characters of conductor <=Q. On each retained cell of positive mass c, let phi(X) be the vector of these character values. Distinct primitive characters have nonprincipal quotient modulo the lcm of their conductors; the same conditional SW estimate for the fixed lcm gives the conditional Gram G_c=E[phi phi*|cell]=I+o(1). Thus G_c is invertible with norm of inverse at most 2. Define on that cell
\[
 K(D,X)=c^{-1}\phi(D)^* G_c^{-1}\phi(X),
\]
and zero when D,X are not in the same retained cell. This kernel is the conditional orthogonal projection onto the span of the (conjugated, according to orientation) character vectors in each cell. In the integral orientation E_D K(D,X) psi(D) it reproduces each character psi in that span exactly on retained X; both operator norms are <=1. Its absolute value is at most 2 n_Q/c, where n_Q is the fixed number of characters. Integrating on either variable gives <=2 n_Q. This proves (1); retained cell mass is at least H^-b1. The Mellin compensation is multiplication by unitary factors on the two variables and does not change these bounds.

For (2) it is enough to treat zeta=0: after the compensation, both terms have the same factor (XY)^{i zeta}, absorbed into the two input tests. This reduction uses kernels separately for each zeta.

## 3. Intermediate denominators: a conditional unit-space bound

For each pair of retained **dyads** U,V, use Dirichlet approximation
\[
 \alpha=u/r+\beta,\quad (u,r)=1,\quad r\le UV/S,\quad
                |\beta|UV\ll S/r,                                      \tag{3}
\]
where S=H^s fixed large power, with integer cutoff rounding harmless since U,V>=L^A. Select fixed K,s as below; all dyad pairs may have different approximants. On every pair of refined log cells in these dyads, the factor e(beta XY) changes by O(S h) from a unit constant, using max XY<=4UV. Choose b>s+3. This error can be summed with normalized mass, not with the pointwise bound on a kernel.

For Q<r<=H^K, the conditional bilinear operator on any retained pair of refined cells with phase e(uXY/r) has norm
\[
 \le(1+o(1))\frac{\sqrt r}{\phi(r)}.                                 \tag{4}
\]
To justify this, collapse a cell test to the conditional means on residue classes; Jensen bounds its conditional L² norm. Its conditional residue measure is 1+o(1) times uniform on units, uniformly by §2. The unnormalized additive Fourier matrix (e(u ab/r)) on the full cyclic group has norm sqrt(r), since u is a unit. Restrict rows and columns to units; dividing by phi(r) is precisely the probability-space bilinear normalization in the uniform unit measure. The (1+o(1)) factors convert the two probability measures. For all r>Q the right side can be made as small as desired choosing fixed Q first, using phi(r)>>_delta r^{1-delta}, say delta=1/4. This is a bound in the two actual conditional product measures, not the looser completely arbitrary integer-density dyadic bound.

For the comparison term first apply the cellwise projections to the input tests; all cell and dyad indicators commute with them, and there is no norm enlargement. Thus (4) applies also to its two new tests. The error O(S h) from replacing the beta-phase by a cell constant is bounded by O(S h) times the product of the two conditional L² norms, as the kernel has already been absorbed into the projected tests. For each cell pair one obtains a bound <=delta times the product of the **restricted** L² norms times sqrt(mu(cell) nu(cell)). Summing over all cells within a dyad, use
\[
 \sum_{C\subset[U,2U)}\sqrt{\mu(C)}\|1_C g\|_2
      \le\sqrt{\mu([U,2U))}\|1_{[U,2U)}g\|_2
\]
and analogous Y. This removes all factors counting cells. In particular there is no need to use Q growing with H to dominate their count.

## 4. Large and small denominators

When r>H^K use the primary integer bilinear estimate (ideal-probability-bilinear), on the two **conditional dyad distributions**. Their atom bounds are <=C H^4/n because every retained dyad has mass >=H^-4. Its resulting coefficient can be bounded by H^C1, with a fixed C1, times
\[
 (V^{-1}+r^{-1}+\log(2r)/U+r\log(2r)/(UV))^{1/2}.
\]
Here U,V>=L^A, log(2r)=O(H), and the last term is O(H/S) by (3). Choose K,s sufficiently large after C1 to make this o(1). These choices do not depend on the subsequent cell width or mass threshold. Apply it to both the raw tests and the projected tests on the two dyads, all of whose norms are controlled. The error records sqrt of the two dyad masses times the two restricted L² norms when returned to the original product measures.

When r<=Q, all characters modulo r induced by primitive characters lie in the chosen frame (products are units there). The rational additive kernel e(u XY/r) on units is a linear combination of separable products of those character vectors. Each log cell projection reproduces the needed vectors **exactly**. Hence on each retained pair of refined cells the rational term with beta-phase fixed at a central unit scalar is identical in the raw and comparison bilinear forms. Only an O(S h) times product conditional L² error remains, with projections again having norm<=1. The cell summation described in §3 applies.

The order of choices is consistent: Q fixed by target accuracy; discard dyads at H^-4; choose K,s large fixed from the conditional atom bilinear bound; then b>s+3,b1>b+5; finally choose SW precision after all these exponents. Summing the three cases over the retained dyad pairs costs no factor counting dyads: Cauchy on the probability masses and restricted test norms as in §3. Together with discarded-set errors o(1), this proves (2) with any desired epsilon, by allowing a smaller intermediate delta.

## 5. What this permits and what it does not

For a fixed finite probe pattern family (fixed m,ell,G), the two independent kernels in a term have pointwise supremum H^{C'}, but the integrated absolute bound conditional on the target probe products is at most the product of two fixed constants from (1). Thus the total integrated absolute mass of the finite pattern family is bounded independently of x. The graph moment proof of R40 may still require pointwise H-power budgets, which have not been reduced to constant; this new fact concerns the actual ideal label integrations. It avoids assuming that a sum of H^C cell suprema is a genuine cost when integrating over their own normalized label measure.

One possible use is to replace a true free-interval roughness count by a fundamental-lemma approximation with sufficiently small fixed relative error **uniformly at fixed all-label and fixed ordinary-pin data**. If this replacement has the corresponding reciprocal pin measure as main, (1) pays the integrated pattern coefficients with a fixed constant. However the true joint ordinary-pin congruence, physical cutoffs and primitive high-modulus signed cylinders must be verified before making that replacement. The present result does not show that an arbitrary actual two-prime or alpha correlation enjoys this uniform relative error. It supplies no new twin-prime lower bound, and the H-to-L density gap of the generic endpoint estimate alone is not resolved.
