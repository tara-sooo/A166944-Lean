# Integrating the fixed merger kernel and measuring long-distance ancestry

2026-12-01 JST. Builds on [XVII's fixed ancestry](fixed-ancestry-occupancy-and-grh-kernel-transfer.md), [birth blocks](birth-block-ancestry-localization.md) and [the short-segment GRH estimate](short-segment-grh-ancestry-mesh.md). All logarithms are natural. These are paper arguments about the actual forest. No twin-prime lower bound is assumed.

## From one sampling rate to a scale-free identity

Resolve each actual vertex into binary joins in its fixed incoming order: combine the previously accumulated children with the next child. This gives a laminar tree under each fixed terminal; virtual joins have the same physical location as the vertex. Unused/empty rough sides can be omitted. The rough origin universe has size R, the true prime subset size N. At a node v write r_v and n_v for their counts. Zero-count summands are zero. The two children at a join have disjoint origin sets. A root that is already an origin is a singleton terminal if it has no positive parents.

For a,b>=0 set h(a,b)=(a+b)log(a+b)-a log a-b log b, with 0 log 0=0. Then

    integral_0^infinity (1-exp(-ta))(1-exp(-tb)) dt/t² = h(a,b).       (1)

Indeed the integrand before division by t² is O(t²) at zero and bounded at infinity. Integration by parts followed by integral (exp(-ut)-exp(-vt))dt/t=log(v/u) gives the formula for positive a,b; the zero case is immediate. Taking Bernoulli retention probability 1-exp(-t) gives exactly the local saturated loss in XVII. Summing (1) on any fixed selection of joins is legitimate by positivity. Summing the whole forest gives sum_T n_T log n_T. In particular the part of the integral from t>=L^(-A), any fixed A>0, is O_A(N log L): total loss is bounded by N min(t,1). A single logarithmic sampling scale cannot account for a forced order-N log X entropy cost.

## A prime-linear observable with a uniform error at arbitrary joins

At a binary join with rough child shares R_i=r_i/r_v and true child shares P_i=n_i/n_v, replace its true entropy h(n_1,n_2) by the linear score

    sum_i n_i log(r_v/r_i).

The excess is exactly n_v KL(P||R), where KL(p||q)=sum p_i log(p_i/q_i). It is nonnegative. Across the entire forest the squares of local counts are unnecessary: summing the excess telescopes to sum_T n_T log(r_T/n_T), which is at most N log(R/N) by Jensen (terminals with n_T=0 contribute zero). Consequently for any subset of joins, or any fixed weights 0<=w_v<=1, the linear replacement error lies in [0,N log(R/N)]. The coefficients now depend only on the rough geometry and the selected joins. The same proof works if the forest is cut at any collection of stopping boundaries. With the dense leaves, log(R/N)=(.95+o(1))log L. No cell-purity hypothesis is required.

For significance in space, retain alternate birth blocks of width H, discarding clipped blocks at the endpoints, and restrict R and C to these origins for the rest of this note. Distinct retained blocks are separated by at least H. The preceding mesh gives comparable total populations and bounded mass per block; the exponents in R/N persist. Let j=j(x) be an origin's retained birth block. At v define r_(v,j), n_(v,j). The true entropy at this join due to **mixing distinct birth blocks** is

    M_v = h(n_1,n_2) - sum_j h(n_(1,j),n_(2,j))
        = n_v I(child; birth block | v) >= 0.                          (2)

Here I is the mutual information in a uniform true origin at v. In particular M_v=0 if all origins are from the same block, or if both branches have identical block distributions. Its scale is at most n_v log 2. Unlike the orientation-dependent entropy at a single virtual join, the sum over the joins resolving the same physical vertex does not depend on their order.

For each fixed weight w_v in [0,1], define a score of ONE origin by

    Phi_w(x)=sum_{v on x's path} w_v
       [log(r_v/r_child)-log(r_(v,j(x))/r_(child,j(x)))].

Each ratio used on that path is defined. Each of the two separate nonnegative log expansions sums to at most log R, so |Phi_w|<=log R. Applying the preceding KL identity to the whole population and separately within each block shows

    |sum_v w_v M_v - sum_{x in C} Phi_w(x)| <= N log(R/N).             (3)

Indeed the two nonnegative errors are each <=N log(R/N), the within-block error by sum_j n_j log(r_j/n_j)<=N log(R/N). For disjoint groups of joins the sum of absolute errors of their replacements is <=2N log(R/N). For all joins Phi_1(x)=log(r_T/r_(T,j(x))) and sum_v M_v=sum_T n_T Ent(j|T), where Ent is Shannon entropy under the prime-origin distribution. This reduces a multiscale first-merger statistic to one linear prime test at the scale of interest. It does not give the analogous approximation, with small relative error, for the single thinning rate of XVII.

## Applying the score at two cut heights

Work first at the original positive cut X. The number J of distinct exit sinks is O(sqrt X); record local-block ports separately only in the preceding localization theorem. For the global cut, group paths that have the same first endpoint below X, as in XVII. If there are no high twin roots, Ent(T)<=log J. For B_* comparable to X/H retained blocks, Ent(j)>=log B_*-O(1). The latter assertion follows already from max_j n_j/N << 1/B_* by the interval upper sieve: H=sqrt X exp(-L^.6)>X^.49 for large X, and the spatial comparison of total mass holds after the guard selection. Thus under finite twins

    sum_v M_v / N = Ent(j|T) >= log(B_*/J)-O(1)
                   >= L^.6 - O(1).                                    (4)

For the variant that follows the raw positive forest to a integer cut floor(Y)+2 with Y=sqrt(2X+1), any non-twin edge crossing that height has source within O(sqrt Y) above it. Distinct exit endpoints are O(X^(.25)). A root above this cut makes a genuine record >Y (its smaller prime is >Y). At this lower cut the same proof forces

    sum_v M_v / N >= L/4 + L^.6 - O(1).                               (5)

The raw edges avoid making any uniform macro-repair assumption below the slab. Along a path all non-twin labels are <=Y. To see the consequence without assuming finite twins, let epsilon_root be the mass fraction terminating at a root above the chosen cut. Then Ent(T)<=log 2 + (1-epsilon_root)log J + epsilon_root log(2X), using the two types of sinks and their elementary cardinalities. With (3) this gives a quantitative sufficient gap in the **mean fixed score**. For instance at the square-root cut, an upper bound below the right-hand side of (5) by cL, fixed c>0, implies a positive root fraction. Smaller deficits exceeding the O(log L) comparison error also give some roots. No upper of this kind has been obtained.

Taken together with the birth-block result, (4) makes a distinction important for future work. At t=1/L, stopping every path inside its own H-block reproduces the aggregate far-medium *count* to relative o(1). But if twins were finite, information about the H-separated birth blocks lost in the full forest would be at least N L^.6. Agreement of the local and global scalar at that one sampling rate cannot exclude long-distance ancestral concentration.

## Two parts of the forced mixing can be bounded

The following are deterministic estimates on the fixed tree. First, the true entropy over all joins with rough subtree size <=S is <=N log S: the maximal such subtrees are disjoint, and their entire true entropy telescopes. This bounds their contribution to (2) as well. Second, at any join whose true and rough binary splits differ in total variation by >a, Pinsker's inequality gives n_v a² <= n_v KL(P||R)/2. Hence its class contributes in total at most (log 2) N log(R/N)/(2 a²) to (2). One can also verify Pinsker in the binary case by the second derivative of relative entropy in its first argument, >=4, with minimum at the second argument. For S=exp(L^.4), a=L^(-.1), these two classes cost o(N L^.6), including under finite twins. Thus the forced mixing persists at large fixed ancestral sets whose actual prime split already agrees closely with the rough split. This conclusion bounds real portions of the entropy, without comparing the complete sparse prime indicator in l2.

There is a directional refinement for very unequal rough branches. At a join with larger/smaller rough size ratio >=K>=2 let r be the smaller rough share and p its prime share. The contribution of the large-child tags to the linear total-entropy score is n_v(1-p)log(1/(1-r))<=2n_v r. The elementary bound r<=2p+2(√r-√p)^2 and the Hellinger bound sum_i(√P_i-√R_i)^2<=KL(P||R) (apply -log u>=1-u to sqrt(R_i/P_i)) show that these contributions over all such joins are

    << N log R/log(1+K) + N log(R/N).

Indeed sum_v n_v p counts prime tags entering via the small rough child. Every such passage grows that tag's rough subtree size by >=1+K, so a tag makes at most log R/log(1+K) passages. For K=exp(L^.5) the large-child term is o(N L^.6). Since M_v<=h(n_1,n_2)<=the linear total-entropy score, the lower bounds after the two exclusions above can only be met by (i) mixing at joins of rough size ratio <K, or (ii) small-child tags charged log(r_v/r_small) at the more unequal joins. In case (ii) those tags are being incorporated into a much larger ancestral set. The sum of these two remaining terms (using M_v itself in (i)) must be >=(1-o(1))N L^.6 at the macroscopic cut under finite twins. No estimate ruling it out follows merely from close agreement of the child shares.
