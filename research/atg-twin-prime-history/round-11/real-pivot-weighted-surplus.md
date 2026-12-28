# Weighted local extension of the real-pivot geometric surplus

Companion to `real-pivot-geometric-surplus.md`. All actual pivots, labels, forbidden pair masks and branch alphabets are exactly as there. Fix one array of positive integer weights a_(p,i) on actual outgoing labels. They may be intrinsic arithmetic weights (for example reduced denominator u, or |v−u|/Q when the row congruences make it integral), but they must be the SAME weights at all places. Put weight a_(p,i) a_(p,j) on each actual common-pivot cell in each of the two five-site tensors. No additional prime selections are made.

Fix a finite place, parameter lambda, admissible local functional P, valuation nu= lambda v_l log l, and w=2sqrt(2). For each nonempty pivot branch let

    b_i=exp(-nu(a_(p,i))/2), S_p=sum_i b_i, mu_i=b_i/S_p.

The weighted full-grid branch consists of two independent collinear weighted copies and has exact P=4log S_p. The arbitrary central pattern lower bound of centre.md (12) applied to the bad mask yields

    P(Z_bad,p) >= 2log(sum_(ij bad) b_i b_j)
               =4log S_p + 2log Pr_(mu×mu)(bad).

If p is not eligible then the graph of compatible far targets has clique number at most m−2. For any probability vector mu on those targets, the bad mass is at least 1/(m−2). Here is the elementary weighted argument, avoiding a separate graph spectral hypothesis. The ordered far quadratic mass is a sum of mu_i mu_j over distinct adjacent pairs. If two nonadjacent distinct vertices both have positive mass, keep their total mass fixed and shift it all to the one with larger weighted far-neighbour sum (the quadratic is linear in this shift since neither self nor mutual far edges occur). This does not decrease the far mass, and decreases the number of support vertices. Iterate until the remaining support is a clique of size at most m−2. On it the far mass is 1−sum_i mu_i^2 <=1−1/(m−2) by Cauchy. The original far mass therefore also has this bound. This includes zero probability components by omitting them; here all b_i are positive.

Using the exact direct-sum law over physical pivot branches at ALL five sites gives, for every admitted local P:

    exp(P(Z_full(a))/w) = sum_p S_p^sqrt(2),

    S_local := exp(P(Z_full(a))/w)
                − (m−2)^(1/sqrt(2)) exp(P(Z_bad(a))/w)
              <= sum_(eligible p) S_p^sqrt(2) <= sum_(eligible p) k_p^sqrt(2).

The final inequality uses integer weights and the actual nonnegative finite valuations. Thus under finitely many upper twin colours, the positive part of S_local has upper bound B^{1−C_m delta+o(1)} in the same meaningful range as the preceding note. A genuine positive local lower above this exponent at any fixed prime (or one sequence of places and parameters) is sufficient for infinitude; the bound is independent of lambda, the place, and the chosen admissible functional. There is no licence to sum over infinitely many places and count the same physical eligible pivot again. Over the trivial valuation this is exactly the earlier geometric surplus.

An explicit lower certificate for S_local is also available: for each p cover its actual bad mask by rectangles I_(pa)×J_(pa) with labels in R_p, and assign each cell to one rectangle. The weighted rectangle factors and has P=2log S_(I)+2log S_(J), where S_(I)=sum_i∈I b_i. The usual soft sum and true pivot direct sum give

    S_local >= sum_p S_p^sqrt(2)
      − (m−2)^(1/sqrt(2)) sum_(p,a)(S_(I_pa) S_(J_pa))^(1/sqrt(2)).

This is an arithmetic two-label positive comparator in the original geometry. It is distinct from a direct enumeration of m-point shapes, and the weights can test a fixed local statistic on all actual branches. But no present all-prime distribution estimate supplies a strict lower above the finite-colour exponent for this comparator. The existing fixed-colour matching lower is not changed and is not an excess. The geometric/weighted mask inequalities are paper results, not kernel claims about the analytic lower bound.
