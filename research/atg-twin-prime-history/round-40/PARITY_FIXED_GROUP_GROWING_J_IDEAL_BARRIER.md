# R40 supplement: a fixed-probe ideal-family obstruction uniform in the shared-list length

R39 proved a norm lower bound in the original-style comparison family when J and ell are fixed. Here the bound survives even increasing J. It does not conflict with the genuinely small *constant* norm in the new R40 graph theorem.

Retain the two-block asymmetric comparison family of companion Section 4. Each group has M=J+ell ordered labels with independent probability law mu_g; at least two labels are available. Write G for the total number of big groups. Raw retains J shared coordinates and refreshes ell. A comparison frees c_g<=m of the J coordinates in group g, with at least one free coordinate in each block. Its multiplier has no shared-label dependence. In the first block it does not depend on the freed **source** labels, and in the second block it does not depend on the freed **target** labels; neither final ell list appears in it. These are exactly the unused-coordinate properties of (eq:ideal-comparison-coefficient), and hold for arbitrary signed comparison coefficients with that dependence, not just the displayed character kernels.

Set both frequencies Theta=zeta=0. For every group g take a real one-label function psi_g with mean zero and L^2 norm one. For 0<=j<=J use the same normalized symmetric unit vector at the two endpoints,

    f^{(j)} = product over g of
        binom(M,j)^{-1/2} sum_{|I|=j} prod_{i in I} psi_g(p_i).

Symmetry and unit norm follow from the independent-coordinate orthogonal decomposition. In one first-block group, integrating the source unshared coordinates forces its selected degree-j subset I to lie entirely within the J-c_g shared slots. At the target, any term whose shared subset differs from I integrates to zero against the source term, since the comparison coefficient is independent of **all shared labels**. If a target term uses any fresh coordinate, it has fewer than j shared coordinates and hence cannot match I. The same argument in reverse applies to every second-block group. Thus the two chosen subsets must be identical subsets of the shared coordinates in every group. Their products contribute exactly one in integration. The remaining coefficient integral is simply E K_nu, including the auxiliary free laws. This proves the exact scalar pairing

    <f^{(j)}, T_nu f^{(j)}>
       = (E K_nu) product_g binom(J-c_g,j)/binom(M,j).

It includes raw, with c_g=0, K=1. Endpoint symmetrizations do not alter the result because the tests are already symmetric. The statement uses only the original dependence of the coefficient, not a sign or an upper bound on it.

Put a=J-j, k=mG, and

    A_j= [binom(J,j)/binom(M,j)]^G,
    P(a)=1+sum_{nu comparison} (E K_nu) product_g (a)_{c_g}/(J)_{c_g}.

The falling factorial ratios have their usual polynomial meaning, with denominator nonzero since c_g<=J. Then exactly

    <f^{(j)}, T f^{(j)}> = A_j P(J-j).

P is a polynomial of degree <=k, possibly complex-valued, and P(0)=1 because every comparison frees at least one slot. On the integers a in [ceil(J/2),J] one has A_{J-a}>=2^{-ell G}: this follows directly from the ell factors (J-j+h)/(J+h), h=1,...,ell.

If J>=4k, select k+1 integers a_0,...,a_k evenly spaced in [ceil(J/2),J] (round down the spacing, with endpoints included). They can be taken with distances |a_i-a_j|>=|i-j| J/(8k). By Lagrange interpolation at zero, each absolute interpolation coefficient is at most

    J^k / ((J/(8k))^k i!(k-i)!),
    
so the sum of their absolute values is <=(8k)^k 2^k/k! <=(16e)^k. Since P(0)=1, some selected a has |P(a)|>=(16e)^{-k}. Hence

    ||T(0)|| >= 2^{-ell G}(16e)^{-mG}.                              (1)

This bound is independent of J, and holds for any coefficient sizes satisfying the specified dependence. If m=0 there are no such comparisons and the raw norm is one.

When J<4mG, the degree-J test of R39 already gives

    ||T(0)|| >= binom(J+ell,ell)^{-|B_1|},

where B_1 is the first big block, by taking the degree-J test in that block and constant tests in the second. Thus for any growing shared-list length J, fixed m,ell and G=O(log H) (in particular the forced group count of any fixed polylog-height palette with V_g bounded below), these bounds imply

    ||T(0)|| >= exp(-O(G(1+log(G+1)))) = L^{-o(1)}.

The required arbitrary inverse log-power L^{-E_id} is impossible within this fixed-probe family, even if one attempts to cure low group supply by enlarging J. A new family with growing probe count (or different coordinate dependence) is not excluded. In fact (1) already requires mG+ell G of order at least H for an L^{-E_id} norm upper bound in its J>=4mG regime. This statement concerns only the actual ideal comparison family at zero frequency; it makes no general lower claim on other physical graph pairings or on the true arithmetic cores.

The constant accuracy target of R40 is consistent with the obstruction, since a sufficiently large but fixed m and fixed G can give an arbitrarily small constant upper bound via the original Hoeffding estimate. No prime-pair existence or fixed-power switched comparison follows from either result.
