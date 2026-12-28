# R42: a genuine near-one-log-power saving for a roughness-supported physical graph

A true additional arithmetic density can be brought into the actual physical root moment, not just into an endpoint norm. This uses exact group-count states, the fixed-target Schur count of the tensor approach, and a real joint ordinary-roughness sieve over the distinct positions of each path. No ideal signed contraction is needed for this bound. It treats roughness of the physical position outside the group primes, **not** the full ordinary prime-slot/cofactor profile or the two prime conditions of the original problem.

## 1. Exact-count graph and fixed-target bound

Let L=log x, H=log L. Take fixed disjoint group sets of actual primes in [L^{A_g},L^{B_g}], with fixed 0<A_g<B_g and v_-<=V_g=sum_{p in P_g}1/p<=v_+. Choose fixed ell_g>=1, and shared-list length J=ceil(L^a), where a>0 is small and fixed below. Write M_g=J+ell_g; in a pattern nu the number of free auxiliary labels is c_g<=m with m fixed, and t_g=ell_g+c_g. Use the actual physical graph rules of the companion (def:physical-operator): J-c_g shared labels, c_g free auxiliary labels forbidden from both endpoints, physical motion z'=z+kD, target unshared labels weighted by V_g^{-t_g}, and averages over within-group permutations. Take any pattern coefficients with total absolute supremum L^{o(1)}; in particular the H^C ideal families for fixed probes considered in R40 satisfy this. This result does not require the ideal-family norm hypothesis.

Let P(z) require that every group has exactly M_g distinct prime divisors of z, and its group-prime part is squarefree. On these physical states both endpoint dampings equal one, so the same projected operator can be considered with or without the original damping. Group normalizations still count ordered states with mass prod_g V_g^{-M_g}. Root and shifts are actual integers; use a long coset z=z_0+|k|u if k is of power size. Group primes dividing k may be excluded from the chosen groups prior to this construction. Assume all chosen group primes are coprime to k. For polylog-height primes with minimum exponent >1, thinning the finitely many divisors of power-sized k costs negligible reciprocal mass (but this changes the groups and any additional arithmetic weights must be restored as appropriate).

Given an exact-count source state and any fixed possible target *position*, the displacement determines D uniquely. Since auxiliary labels are forbidden from the source, D intersected with its group mark list determines precisely the shared subset. A uniformly permuted ordered source choice has this subset with probability 1/binom(M_g,t_g). Given the exact-count target position, there are only t_g! ordered target unshared lists per group. The probability mass of auxiliary choices producing the specified D is at most one. Consequently the absolute transition mass to that position, summed over all its physical target lists, is bounded by

    lambda_J := sum_nu sup|K_nu| prod_g
                    [ t_g! / ( V_g^{t_g} binom(M_g,t_g) ) ]
             <= L^{-a sum_g ell_g+o(1)}.                             (1)

The unrestricted absolute row mass on exact-count states is at most L^{o(1)} since the target count, number of slots, normalization and sum of auxiliary probabilities are bounded by constants apart from the assumed pattern mass. Reversal has precisely the same bounds: the shared product and free law are unchanged, and the joint normalization V_g^{-M_g-t_g} is symmetric. Formula (1) also holds in the independent root-residue position model, because an exact-count state determines its group divisors there in exactly the same way, and the physical displacement is tracked, not replaced by a residue-class identity.

The tensor observation on a specified ordinary prime pin is a special consequence of this fixed-position bound. We instead use it to suppress visits to any one of finitely many previously visited positions in a path.

## 2. Actual ordinary joint roughness in a long root cylinder

Take

    R=ceil(J H^2),    N=2R,
    b>1 fixed,        a(b+1)<1,
    W=exp(C J H),     z_cut=exp(L/(NH)^b),

where the fixed C is large enough to dominate every N-step position span **in the coset index**. For log-power k the same can be done in the position coordinate. Indeed D has J primes per group and log D=O(JH); log N=O(H) causes no problem. We assume the root interval length X in the relevant index is between fixed positive powers of x. Then

    log log z_cut - log log W
        = [1-(b+1)a] H - O_b(log H).

Let c_0=1-(b+1)a>0. Use the actual ordinary primes q in (W,z_cut], q∤k. They are all outside the group prime sets. Removing q|k has reciprocal cost o(1) for |k|<=x^C, since these primes exceed W; in the noncoset log-power shift case this is automatic for large x. Define R_ord(z) to require that none of these ordinary primes divides the actual physical integer z. In particular any position having its entire outside-group part x^sigma-rough for fixed sigma>0 satisfies R_ord. This is a genuine subset predicate on physical positions.

For a fixed compatible graph path, the offsets h_i in the root index are now specified (labels, patterns and all auxiliary draws fixed). Let d be the number of distinct physical positions visited, equivalently distinct offsets in the index. For each of these ordinary primes the affine forms z_0+|k|(u+h_i) occupy exactly d distinct nonzero/zero-test residue classes: q∤k and q>the total index displacement span. Thus the independent-root conditional probability of ordinary roughness at all visits is exactly

    prod_{W<q<=z_cut, q∤k}(1-d/q)
       <= exp(-d sum_q 1/q)
       <= L^{-(c_0+o(1))d},                                         (2)

by Mertens. No independence assumption between different actual arithmetic vertices has been inserted: these are the actual CRT roots of their specified affine positions.

We need the root CRT approximation with the **exact** group condition P at every visit, before summing paths. Here are its budgets. Put Q_act equal to the product of all distinct group primes active in any endpoint list of the fixed path. Its logarithm is O(N J H)=O(L^{2a}H^3)=o(L). If an active prime prescribes incompatible root residues, or an unmarked visit lies in its already prescribed active zero residue, the path violates the exact-count condition on both sides and is identically zero. Otherwise the compatible active pins fix one root class modulo Q_act. For each active prime, squarefreeness at all its active visits excludes at most N+1 lifts of this class modulo p^2, equivalently at most N+1 forbidden classes mod p in the remaining progression index. For a group prime never active, exact count forbids at most N+1 usual zero-root classes mod p. Thus, after the active pins, the residual group conditions are factors 1-X_p with 0<=X_p<=1, expectation at most (N+1)/p and total mean O(N) (fixed group reciprocal mass). Choose the minimum group height to exceed N by a positive L-power (A_min>a suffices); then every such local surviving probability is nonzero and the product of their means is >=exp(-O(N)). This is the exact squarefree and absence condition, not the old q_0 damping surrogate.

The ordinary prime conditions add factors of the same type, with d forbidden roots per prime, total mean O(NH) and all individual means o(1). The independent remaining product, including group conditions, is at least exp(-O(NH)). Combine their Bonferroni expansions at a degree h=ceil(C' N H). The independent factorial tail at mean O(NH) can be smaller than exp(-D N H) for any desired fixed D by taking C' sufficiently large. Each selected factor contributes at most one prime to the conditional modulus and at most N+1 classes. The number of terms and their total moduli therefore have logarithmic upper bound

    O(N J H + h(log z_cut + log N + H))
      = O(L^{2a}H^3) + O(L/(NH)^{b-1}) + o(L)
      = o(L).                                                       (3)

The extra active p lifts are modulo p in the conditional progression, so (3) includes the required physical p^2 where applicable. Uniform actual interval rounding, relative to the active root congruence and the remaining product >=exp(-O(NH)), is exp(-gamma L+o(L)) for some fixed gamma>0. Accordingly the actual average over each compatible path's root interval equals its independent group-residue expectation times its ordinary factor in (2), with relative error as small as exp(-D' N H). In incompatible cases both are zero. This verifies a positive relative replacement even with many marked labels and true exact count; the cutoff and active modulus budgets are paid at the same time. No GRH, PNT in AP at a power modulus, or prime-pair distribution is used here.

## 3. Unsigned root moment with a genuine distinct-position cost

Let B be the projected physical operator

    B = P R_ord A R_ord P,

where A is the chosen actual graph. The companion root vector u_n is one on all physical lists with position n and zero elsewhere. Expand <u_n,(B B*)^R u_n> into paths of N alternating steps. Although this moment is nonnegative, some individual terms may be signed or complex; upper bound by taking all transition coefficients in absolute value. Every visited state is required to satisfy exact P and R_ord by the projections. Fixing all lists and transitions gives the genuine CRT calculation of section 2.

After replacing root residues as just justified, the ordinary factor (2) depends only on the number d of distinct visited positions and is independent of all group residue coordinates for this fixed path. We may drop the return-to-root condition in this positive sum. Starting from its initial position, call a step new if it visits a position never before visited, and old otherwise. Each new step increases d by one. Put eta=L^{-c_0+o(1)} as in (2), and ignore the additional initial factor eta<=1. The new transitions have total absolute row mass <=eta L^{o(1)}. At any old step there are at most N candidate previously visited target positions, so their total mass is <=N lambda_J from (1), uniformly given the full past. This is an actual conditional counting bound; independence between step choices is unnecessary. Choose the fixed number of marks/groups large enough that

    a sum_g ell_g > a+c_0.                                          (4)

Then since N=L^{a+o(1)}, both row costs are <=L^{-c_0+o(1)} (adding the two options costs only a fixed factor). The initial physical list probability mass in the group-residue model is <=1, as is seen by summing each ordered distinct initial list with weight V_g^{-M_g}/prod p. Requiring exact P only decreases that mass. Iterating the conditional row bound proves

    (1/|I|) sum_{n in I} <u_n,(B B*)^R u_n>
          <= L^{-(c_0-o(1)) 2R}.                                   (5)

The uniform relative root replacement error from section 2 is harmless in this positive path sum. No signed cancellation, memory contraction or distinct-birth graph theorem is needed for (5). The rare-visit penalty comes instead from the fixed actual target count. This is distinct from multiplying a generic endpoint norm by an assumed density.

Apply the original localized spectral Holder/trace argument to (5): f must be mark-independent and supported on the actual exact-count roughness projection; g is any vector in that projection. Truncate the divisor-bounded endpoint to sup |f|<=L^C at negligible norm cost as in R40, if needed. The absolute B norm before this truncation is <=L^{o(1)} by ordinary Schur, and the same fixed moment argument works since marked products have size x^{o(1)}. In the coset index the log step is O(JH), absorbed by R=JH^2. With natural upper bounds N_f,N_g and N_f>=X^{1/2}L^{-C}, the actual pairing is

    |<f,A g>| = |<f,B g>| <= L^{-c_0+o(1)} N_f N_g.                 (6)

As in R40, cosets of suitable length can be treated and their Holder estimates summed using the global squared norms and root lengths. For every fixed epsilon>0 one can choose small a and fixed b>1, then the fixed group mark count in (4), to obtain a saving L^{-1+epsilon}. This is a genuine additional ordinary roughness density, not an arbitrary endpoint norm assumption. It works for any of the stated bounded-slot graph families that preserve the exact-count subspace, regardless of their signed ideal norm.

## 4. Optional fixed affine roughness extension (not the present two prime test)

The proof identifies a precise setting for a second or more roughness layers. Suppose one has, at every physical position z, roughness of r fixed affine forms A_j z+B_j, with A_j nonzero and all coefficient magnitudes at most x^C, r fixed. In a root coset with shift multiple of k, require the rational numbers B_j/A_j to be pairwise incongruent modulo k Z; then their translated root literals at all distinct positions are distinct as rational numbers. The single form z is the case r=1. Assume all forms are nonzero on the interval under examination. 

In a fixed path, exclude ordinary q dividing k or one of the A_j, or any of the nonzero root-difference numerators between two forms at two positions. Each numerator has log magnitude O(L), there are O_r(N^2) of them, and every used q>W is extremely large. Thus the total reciprocal mass removed is O_r(N^2 L/(W log W))=o(1). At the remaining primes all r d literal roots are distinct, making (2) at most L^{-(r c_0+o(1))d}; ignoring the additional forbidden primes only increases the upper count. The CRT proof is unchanged at degree O(r N H), and the revisit threshold (4) becomes a sum_g ell_g>a+r c_0. Hence the supported operator bound (6) has L^{-r c_0+o(1)} instead. This is an exact **conditional fixed-affine-family** result and could pay multiple roughness factors if the real endpoints obeyed these predicates.

The actual switched high-semiprime endpoint has one such ordinary roughness predicate (its outside-group part). Its additional ordinary-profile prime conditions are not two fixed affine forms of the graph position. In particular the reconstructed original n in the off-diagonal determinant involves the moving factors m,m' and k; conditioning on those factors determines an affine form in z, but not one common form on the entire physical graph with arbitrary factor endpoints. We therefore do **not** apply the optional extension to the actual two prime problem or assert that it realizes its r=2 hypothesis.

## 5. Scope and current numerical gap

The physical endpoint must really lie in the exact-count and ordinary-roughness projection. In the fixed positive-exponent ordinary-band redesign of R40/41, all ordinary factors exceed z_cut except the group factors (which are excluded from R_ord), provided the remaining rough core also satisfies that cutoff. This checks support, but not the remaining joint ordinary allocation or simultaneous prime extraction. The unprojected raw/compared correlation does not acquire the new density factor for free.

The independently obtained natural weighted endpoint product in the actual switched problem has a further joint-density ratio sqrt(H_h H_h')/L^2 from its two ordinary profiles. In the regime where this represents about two negative L-powers, (6) saves almost one such power, not both. Primitive mask, actual shift/e support, and any required primality still cost additional factors. The proof uses only actual outside-group roughness, not the full ordinary marked profile; no independence from arbitrary cofactor labels is claimed. A second fixed-affine test is proved only under the explicit conditions in section 4, not assumed for the real determinant. Therefore this is strict progress on a supported physical operator, not a full relative signed switched comparison and not a proof of twin-prime infinitude.
