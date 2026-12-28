# R38 supplement: undamped raw mark polynomials on the primitive cylinder

This is a separate positive finite-polynomial comparison, and a concrete reason it cannot simply replace the original #011 damping. Use the same notation and fixed true determinant cylinder as `PARITY_FRAGMENT_SIGNED_DAMPING_CYLINDER.md`. Set q_0=1 and use only the untwisted choice epsilon=1. This is a new weight, not an assertion about the original q_0=1/2 candidate.

For each group take fixed bounded numbers t_g,t'_g of ordered distinct prime marks at the two endpoints. The union contains O(H) groups and all mark primes are <=exp(L^b_*) with b_*<1/2 and disjoint from s. The raw undamped weight is the sum over actual ordered mark lists, with fixed factors prod V_g^{-t_g-t'_g}, of their divisibility indicators. Arbitrary list-dependent coefficients bounded by a fixed logarithmic power may also be used, in which case a nonzero signed main is not assumed. 

For each compatible pair of specified lists, all their new pins fix one residue of j mod q, where q is the product of their distinct primes not already dividing Q. Reject incompatible pins at the already fixed coordinates. If a prime occurs in both lists, its two classes are compatible only when p|Delta. Apply the exact signed CRT formula (1) in the preceding note. Writing c(list) for the fixed coefficients (including normalizers), one obtains

    sum_j F_s(z) W_raw(z,z+Delta)
      = (N/s^2) sum_{compatible lists} c(list)/q
            + O(2^omega(s) exp(O(H L^b_*))).                         (1)

Indeed the number of tuples is bounded by exp(O(H L^b_*)), and the normalizer/individual coefficients cost at most L^C; there is no uncontrolled list-sum tail. This remains valid with fixed disjoint auxiliary labels in the base data and independently bounded list coefficients. The total modulus of any such list is x^{o(1)}. At s=x^{xi+o(1)}, N>=x^nu, (1) is a log-power accurate comparison at scale N/s^2 whenever 2xi<nu. In the adaptive smaller-factor example this means xi<1-2u-2tau, with extra base pins paid from the indicated margin.

For the genuine raw coefficient c=prod V_g^{-t_g-t'_g}, when the base Q has no group primes, the local scalar in (1) is 1+o(1). To see the lower bound, use only the lists with all labels distinct across both endpoints within each group. Their harmonic normalized mass is the probability of distinct draws of the requisite fixed number of labels under 1/(p V_g); the collision probability summed over all groups is O(H exp(-L^a)). All these lists are compatible. The additional shared-label tuples can occur only at p|Delta. For each group, specifying j>=1 such coincidences, the unnormalized reciprocal factor for each shared prime is 1/p rather than 1/p^2, and the remaining distinct labels can be summed freely. Because the number of marks per group is bounded and V_g bounded away from zero, the normalized sum over all such tuples is O(sum_{p|Delta,p in P_g}1/p), with the constant uniform for each group once this sum is small. Product over groups gives an overall correction 1+O(sum_{p|Delta,p in P}1/p)=1+o(1), since log|Delta|=O(L) and all group primes are >=exp(L^a). Thus the full mark polynomial has actual signed leading scale N/s^2 even for a positive-power fragment. If Q already fixes group coordinates the compatible-list scalar in (1) is the correct conditional main instead. A signed list coefficient can have exact cancellations; the error in (1) is absolute, not relative to an arbitrarily tiny signed scalar.

## The original transference input cannot just be set to q_0=1

The value q_0=1 lies outside the printed assumptions of #011 Section 4.1. More concretely the absolute physical row-sum estimate in Proposition 4.2 is false for the resulting undamped graph as defined by (4.8). Here is an actual physical-state construction for the original raw pattern, with k a fixed nonzero integer or of fixed logarithmic-power size and positive fixed J, ell.

In each group choose disjoint sets of J shared labels, ell source final labels, and

    r=floor(c L^{1-b_*}/H)

target candidates, with c>0 sufficiently small. All these primes exist: each group has reciprocal mass bounded below, and its primes are >=exp(L^a), so its cardinality is much greater than r+J+ell. Choose them coprime to k. Let D be the product of the J shared labels in all groups. Prescribe the physical target position n' to be zero modulo every shared and candidate target prime, and to be kD modulo every source final prime. These are consistent CRT prescriptions, because all chosen labels are distinct across the roles and across groups. Their common modulus has logarithm <=O((r+J+ell)H L^b_*) <= gamma L/2 by taking c small for a fixed gamma>0. Therefore one may take n' of size x^gamma, and n=n'-kD is positive and of the same size since D=x^{o(1)}.

At n take the actual source state consisting of the shared and source labels. The raw shift is exactly n'=n+kD. Its target list at n' can include the shared labels and any ordered ell-tuple of distinct target candidates from each group. If q_0=1 there is no damping in (4.8). The raw pattern's absolute row sum is therefore at least

    prod_g V_g^{-ell} (r)_ell >= exp(c' H^2),                         (2)

for some c'>0, using #groups>=c_0 H, ell>=1 and V_g<=v_+. This grows faster than L^C for every fixed C. Symmetrization does not remove this obstruction: retaining the chosen shared positions costs at worst a fixed positive fraction per group, hence exp(-O(H)), which is negligible against (2). Adding signed comparison patterns does not reduce the operator formed by taking absolute values of all transition coefficients. One may also choose a root in any appropriate enlarged dyadic position range for the physical statement.

Thus (1) is a useful true finite arithmetic comparison for an undamped symmetric mark polynomial; it is **not** a proof of the original undamped-version graph transference. The required absolute row bound fails outright rather than merely lacking a citation. A modified weighted norm/renormalization or a different transference theorem would have to be justified. Furthermore the original epsilon=(-1)^{sum v_p} choice does not become a finite degree-one polynomial when q_0=1: the valuation parity still depends on all prime powers. The preceding note treats that actual twist for growing subpower s, not for power s with the full undiscarded twist. The positive-power comparison (1) leaves the actual arbitrary ordinary-cofactor weights untouched. It gives no fixed-power switched comparison or twin-prime infinitude.
