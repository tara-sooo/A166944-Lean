# R52: remove the group-coprimality assumption from the absolute polynomial-shift comparator by palette pruning

The tensor theorem power-shift-full-profile-grh-correlation.md proves the original full-profile absolute arbitrary-log comparison for a fixed polynomial-height k satisfying the stated size margins, assuming k is coprime to every group prime. Here one can remove this latter assumption for the **absolute** comparison, not for a future relative natural 1/|k| estimate. This argument works before any own-whole-tag matching and uses the original raw correlation with its actual ordinary/rough weights. It is distinct from deleting shared primes in the R51 joint true-prime tagged norm.

## 1. Prune all group primes dividing the fixed actual shift

For each group put B_g={p in P_g:p divides k}, R_g=P_g minus B_g and V'_g=sum_(p in R_g)1/p. Let

    eta=sum_g sum_(p in B_g)1/p.

The source group palettes are disjoint, with all p>=exp(L^a), where a>0 is fixed. Since k has polynomial height, eta<=O(L exp(-L^a)). In particular V'_g=V_g(1+O(eta_g)) uniformly, where eta_g=sum_(p in B_g)1/p, and the same positive upper/lower reciprocal constants hold for large x.

Restrict the pattern coefficients of the original ideal family to the new labels, without changing any sharing pattern, and replace each draw mu_g by mu'_g(p)=1/(V'_g p). This is an admissible source geometry with exactly the same size/range and pattern-supremum parameters, and k is a unit at every new group prime. No change in J or ell is necessary.

We must check the small ideal norm, not just the absolute mass. The ideal operator is the one in companion §02 (primary blob 54c369cc5fc46508667b5f54b5cb81221edb46ef, lines 51--96). Embed the new ideal Hilbert space isometrically in the old one by extending by zero outside the event that every active label is retained, and multiplying by the inverse square root of its probability. This probability is the **same constant** for every active list in the new product measure. Compressing the old operator to that event has norm at most its old norm. This compression includes the old-law draws on target unshared and auxiliary labels; the target endpoint projection forces every unshared target label to be retained, because all source shared labels are retained. For the auxiliary labels alone, remove transitions with a deleted prime. The absolute row cost of those events is at most

    O(J+m) eta L^C,

by the bounded per-pattern sum and the product probabilities of its auxiliary draws (at most m per group). The reverse estimate is the same by the symmetric joint ideal measure, since the auxiliary draws have the identical law on reversal; Schur bounds this operator difference by O_J,m(eta L^C). No assumption of independent old/target phases is needed beyond the original independent auxiliary draws. Symmetrization preserves the compression event.

For each retained pattern, now replace the original draw normalizers by their pruned versions. Each draw changes the weight by the deterministic factor V_g/V'_g, so the **product** ratio, including its unshared target draws and free auxiliary draws, is 1+O_J,m(eta). This follows by summing the fixed-per-group number of draws times eta_g, not by a bound on the number of all patterns depending on J. The existing pattern-supremum sum and absolute Schur bound consequently show that the norm of this last change is O_J,m(eta L^C). These operator errors are uniform in the original ideal Mellin and additive parameters, whose phases have modulus one. The same absolute physical bounds apply with the original fixed damping upper and with pruned normalizers. Hence the pruned ideal inequality has the same arbitrary-log-small bound as the old one (increase its initial fixed desired exponent harmlessly). The proof uses exactly the original ideal family as input. It does not infer an ideal spectral bound merely from deleting a small reciprocal mass.

The pruning is per fixed k and depends on no random numerical root or marked list. All changes of reciprocal constants and exponent budgets are uniform over the indicated polynomial-height k. The hypotheses of the R52 tensor power-shift theorem therefore hold for the pruned palette, with slightly relaxed fixed reciprocal constants and the same positive margins. Keep the *actual old* ordinary/rough test profiles F0,G0, including any original group-avoidance condition of their factors. Removing primes from the marked palette does not require enlarging the original endpoint tests. Their mark independence, divisor-moment bound and centered m GRH bound are unchanged. We only use the new palette in the marked group weights and the auxiliary comparison family.

## 2. Compare the genuine raw scalar on the original and pruned palettes

Use the absolute arbitrary-log normalization of the R52 tensor theorem (5), w comparable to Z, endpoints w,w+k positive polynomial heights and k/Z power-small. Write its old endpoint raw weights W_ell(w),W_ell(w+k) for the actual group factorial normalization and damping, and W'_ell for the pruned palette. For w not divisible by any removed prime, the distinct group counts coincide on both palettes and so do all actual lists. Because p divides k, such a w has also w+k not divisible by any removed prime. The only difference in their group weights is the product of the reciprocal normalizer ratios, each with fixed exponent. It is 1+O_J,ell(eta). This assertion includes the exact-count limit q_gbl=0: if a row fails the count then both weights are zero on this common event, and otherwise only the deterministic reciprocal normalizers change.

The exceptional integers w have at least one removed prime divisor. Their proportion in the physical interval is

    O(sum_(p in union B_g) (1/p+1/Z))
      = O(eta+L/Z).

This estimates a true union of **integer** progressions, not the active list model. The original endpoint product, with either group palette and the same actual ordinary/rough profiles, satisfies the ordinary unconditioned second moment bound

    sum_(w~Z) |F0(w)G0(w+k) W_ell(w) W_ell(w+k)|^2
                  <= Z exp(O((log L)^2)).

Indeed the original raw-factor convolution bounds of companion §04, used in R52, or their slightly weaker near-disjoint variant, bound each endpoint by exp(O((log L)^2)) tau(w)^C times its group factorial weight. The latter is bounded by a fixed log power on the exact-count projection: per group V_g^{-ell} ell! and other fixed normalizations, with O(log L) groups and reciprocal constants bounded below. For general 0<=q_gbl<=q_ref<1 it is bounded in the same way by the per-group falling polynomial times a fixed damping, whose supremum is finite. The bound also holds with V'_g, using the same constants. Cauchy in the two endpoints and the elementary fixed-order divisor moment on each polynomial-height interval give the displayed second moment; all separated bounded phases or fixed-log periodic masks can only cost a fixed log factor. The proof needs these same unconditioned moment hypotheses for any version of the raw scalar to which it is applied, not estimates on arbitrary new high-prime weights.

Thus Cauchy on the literal exceptional integer set bounds its absolute contribution after division by w~Z by

    exp(O((log L)^2)) (eta+L/Z)^(1/2),

which is smaller than every fixed negative power of L. On the common event the normalizer error O_J,ell(eta) times the full absolute first moment is equally negligible, by the same second moment. All smooth fixed-log weights in (5) can be retained. This also pays the extra states that could appear if an originally oversized exact count becomes an exact count after deleting a prime: they necessarily belong to the exceptional integer set, on which both old and new scalar terms were bounded separately. It is not legitimate to treat the two exact-count projections as identical everywhere.

Combine this scalar difference, the pruned ideal bound in §1 and the R52 fixed-k theorem with its stated other size margins. We obtain the same **absolute arbitrary-log** bound for the original full-profile raw scalar for every shift of the indicated polynomial size, even if it contains group primes. The normalized-character method for real e-integrality and fixed-log periodic gates is unaffected by this pruning: all endpoint tests can remain the original ones, and their expansion cost is fixed-log. One may choose the original ideal precision and J before pruning, since eta is super-log-small uniformly for polynomial-height k and any fixed J.

The error here is exp(-c L^a) times a sublog-exponential factor, not a fixed power x^-c. In particular it cannot be asserted to be o(1/|k|) for polynomial |k|. Nor does this argument carry a true whole N-prime mask, repair the homogeneous/literal discrepancy, or estimate the full sum over k at the natural scale. In the actual tagged norm on the more restricted R51 dyad, the stronger normalized group-pin counting of the previous note can delete shared primes at that norm's scale. The present result only removes the explicit coprimality restriction in the **absolute, pretagged** polynomial-shift comparison at its own scale.
