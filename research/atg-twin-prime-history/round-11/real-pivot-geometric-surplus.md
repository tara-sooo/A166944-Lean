# A two-label geometric surplus for many distinct real eligible pivots

Paper criterion, not a proof of infinitely many upper twins. Uses the published direct-sum law and mean width ([Eto, Definitions 2.11 and 5.12](https://arxiv.org/html/2612.39031v1)), the exact full-grid price and arbitrary-pattern lower bound of Round 09 centre.md, and the lead's sharp finite-colour pivot mass bound. It tests only actual pairs of outgoing labels from a common physical prime, rather than directly enumerating all m-point shapes. No new prime correlation estimate is asserted.

## 1. Actual population and forbidden mask

Use the Round 09 window, Q=6^n, h=Q^2, B=2^h, L=log B, height cap B^tau. A pivot is an actual prime p in the window. Let R_p be the distinct increasing ratios (q+2)/(p+2)=v/u of actual q>p satisfying the full row test with p (prime/residue/contact/history/height), and additionally log u≥delta L. Each ratio determines its unique actual q for this pivot. Write k_p=|R_p|. Empty pivots are omitted from tensors.

For this same p define its **bad** ordered pair mask E_p^bad ⊆ R_p×R_p: a pair is bad if the two reduced denominators fail delta separation, OR the two physical target primes are not themselves a full cluster-compatible pair. Include the diagonal. Thus the complement is a simple graph of compatible, far pairs on real target primes, with no loops. This permits the original height cap tau; one need not artificially narrow the outgoing height to tau/2. (If one chooses the narrower cap, target-pair compatibility is automatic by multiplication of the height bounds and the common history/contact tests.)

For m≥3, an (m−1)-clique in this complement gives the genuine eligible m-point family including its physical pivot. Every pair is tested on actual roots, and every target denominator is already far from the pivot denominator 1. If there is no such clique, Turán's theorem gives, with C_p=|E_p^bad|,

    C_p >= k_p^2/(m−2).                                   (1)

In particular the elementary positive two-body surplus k_p^2−(m−2) C_p implies eligibility whenever it is positive. Under finitely many actual upper colours, max_p k_p=B^{o(1)}: both reduced numerator and denominator are supported on the fixed set and have log height O(L). The same hypothesis gives the lead's bound B^{1−C_m delta+o(1)} on the number of eligible physical pivots, C_m=binom(m,2)/floor(m^2/4), in the meaningful range 0<C_m delta<1. Consequently

    sum_p k_p^2−(m−2) sum_p C_p >= B^{1−C_m delta+epsilon} 

on arbitrarily large indices for fixed epsilon>0 would suffice for infinitude. This is a paired-incidence criterion on the whole prime input, not a count of m-point tuples, though it still requires a new arithmetic lower bound.

## 2. A genuine five-site geometric comparison retaining every physical pivot

Use exactly the original positions: centre 0, outer (±1,0),(0,±1), whose mean width w=2sqrt(2). At all five sites put **disjoint branches indexed by the physical pivot p**, not just a central pivot tag. In the p-branch the horizontal alphabets are i∈R_p and the vertical alphabets j∈R_p; the centre tags (p,i,j) are actual pairs of outgoing rows from the SAME starting prime. Define

    Z_full = direct sum_p Z_(R_p×R_p)(1),
    Z_bad  = direct sum_p Z_(E_p^bad)(1).

All branches occur in the same physical geometry; branch labels are copied in every outer leg, so distinct starting primes cannot disappear by centre-only gcd compression. Equivalently at the outer sites use basis vectors e_(p,i); to retain the original ratio vectors within a branch, append p as a separate orthogonal index and use the corresponding monomial Vandermonde maps to that branch. At trivial valuation these are exact changes on the retained spans, not a claim of integral reversibility at each finite place. Both masks use the same original real population. Empty sums are assigned zero only in the diagnostic exp(H/w), not evaluators on zero tensors.

The complete grid has exact value 4 log k_p, since it factors into the two width-2 collinear copy tensors. By the direct-sum law,

    A_H := exp(H(Z_full)/w) = sum_p k_p^(sqrt(2)).         (2)

The arbitrary central pattern bound from Round 09 is H(Z_E)≥2 log |E|. For each noneligible p, (1) therefore gives

    H(Z_(E_p^bad)) >= 4 log k_p - 2 log(m−2).

Applying the same direct-sum law on the bad mask and retaining only noneligible branches yields the **positive real-pivot geometric surplus**

    S_H := A_H - (m−2)^(1/sqrt(2)) exp(H(Z_bad)/w)
         <= sum_(eligible p) k_p^(sqrt(2)).              (3)

In particular sup(S_H,0) has finite-colour upper B^{1−C_m delta+o(1)}. An unconditional lower exceeding this exponent for the exact same two-label branch tensors would imply infinitely many upper twins. This is an actual geometric sufficient condition using only two outgoing labels, even for m large, not an identity that simply renames the count of eligible m-tuples. It is one-sided: eligibility need not give a positive surplus at that pivot.

## 3. An explicit bad-mask upper readout and the scale of the remaining gap

For each p let rectangles I_pa×J_pa⊆R_p×R_p cover E_p^bad. Assign each bad cell to the first rectangle containing it. Each resulting subpattern is a centre projection of the rectangle's independent full grid. Soft addition at the same five sites and then the direct sum over actual p give

    exp(H(Z_bad)/w) <= sum_(p,a) (|I_pa| |J_pa|)^(1/sqrt(2)).

Consequently the following completely explicit, real-incidence **lower** for (3) is available without knowing an exact arbitrary-pattern value:

    S_H >= sum_p k_p^sqrt(2)
           -(m−2)^(1/sqrt(2)) sum_(p,a)(|I_pa| |J_pa|)^(1/sqrt(2)).    (4)

For example, if a bad mask consists of disjoint complete close groups of sizes k_pa, its rectangle cost is exactly sum_a k_pa^sqrt(2), with equality from the direct-sum law. For a generic cover it is only an upper cost. The positive comparison in a single disjoint-group case is a Rényi occupancy condition:

    sum_a (k_pa/k_p)^sqrt(2) < (m−2)^(-1/sqrt(2)),

or entropy of order sqrt(2) greater than (1+1/sqrt(2)) log(m−2). This is a sample of a concrete geometrically testable condition on the pair mask, not a claim that the real prime masks always have this form.

In the parameter range where the already established m=2 sharp pivot-mass lower gives at least B^{1−delta+o(1)} nonempty pivot branches (or the matching lower with arbitrarily small fixed exponent loss), (2) already has the stronger exponent 1−delta than the target 1−C_m delta for m≥3. Therefore the missing geometric quantity is specifically a **positive difference** in prices across the bad mask, not simply a large value of the full tensor. For any sufficiently small fixed eta>0, a gap

    H(Z_full) - H(Z_bad) >= 2 log(m−2) + B^(-(C_m−1)delta+eta)

along arbitrarily large indices would give S_H >= B^{1−C_m delta+eta-o(1)} by 1-exp(-t/w) comparable to t as t↓0. Allow the corresponding small exponent loss in the full-mass premise if needed. This is a potentially tiny geometric excess on the already available large input. The previous monomial local upper estimates do not prove this difference: they bound values on the ratio carrier, not the conditional bad-mask loss across real branches. No current argument has supplied the required positive surplus in (3) or (4), or the price gap above. In particular the fixed-colour matching construction is neither repeated here nor misrepresented as a strict excess.
