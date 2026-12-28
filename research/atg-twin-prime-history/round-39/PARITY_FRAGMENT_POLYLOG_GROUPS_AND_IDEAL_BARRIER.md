# R39: full signed primitive cancellation at power fragments with polylog prime groups, and a fixed-group ideal-family obstruction

A change of the group prime height does produce a stronger true CRT cylinder statement. It does not preserve the hypotheses of the existing dilation graph theorem or of the original #011 carrier. We give a sharper adaptive first-crossing proof, then an exact lower bound on the original-style residual ideal operator in the proposed low-height regime.

## 1. Adaptive first crossing, including arbitrary prime powers

Use the actual fixed determinant cylinder z=z_0+Qj and F_s of R37/R38, with (Q,s)=1 and free interval length N=Z/Q. All group primes p are disjoint from s. Retain the *actual* group damping and the optional original parity factor W=C_0 prod_{p in P} v_p from R38, including any pins already dividing Q. In that notation v_{p,0}=1, |v_p|,|v_{p,h}|<=1, and v_{p,h}-v_{p,h-1} is supported on at most two specified classes modulo p^h, constant on those classes with coefficient mass <=4. Also |v_p-v_{p,h}| is at most twice the indicators of at most two classes mod p^{h+1}. These facts follow from clipping the active true valuations of the affine coordinates in the base progression; the exact prime-power parity is included.

Fix a product level Y=x^beta. Expand the sequence of primes in any specified order. At a partial branch with selected modulus q<=Y, the next prime p is expanded via the exact identity

    v_p = 1 + sum_{1<=h<=j(q,p)} (v_{p,h}-v_{p,h-1})
                    + (v_p-v_{p,j(q,p)}),
    j(q,p)=floor(log(Y/q)/log p).

Continue expansion of the first terms. On taking the final term, stop the expansion, keeping all subsequent true local factors unexpanded. The finished nonstopping terms are precisely the same finite polynomial P_Y of all selected increment products q<=Y. The stopping error is bounded pointwise by the sum of the absolute prefix coefficients on specified classes, with modulus

    q'=q p^{j(q,p)+1},            Y<q'<=Y P_max,

where P_max=max P. For a given q' the last selected prime specifies the stop, and the coefficient mass is at most 4^omega(q'). The suffix factors have modulus <=1. Thus there is no need for a fixed per-prime exponent cutoff Y_0 from the R38 proof; this argument does **not** discard prime-power events before the signed calculation.

The independent conditional residue scalar is M=prod E_p v_p. With all group primes >=5 it is positive and M>=exp(-C sum_{p in P}1/p), since at each p the local factor equals 1 outside at most two residue classes. Under the Haar measure on the p-adic coordinates the stopping error is bounded by the reciprocal prefix mass. Applying the R37 exact CRT formula to the nonstopping polynomial and its absolute form to the stopping error yields

    sum_j F_s(z) W(j) = C_0 N M / s^2
       + O(|C_0| 2^omega(s) [
             N/s * E_Y + Y P_max (1+log(Y P_max))^3 ]),              (1)

where

    E_Y = sum_{q>Y, p|q => p in P} 4^omega(q)/q.

Here and below constants may depend on fixed parameters. This uses 4^omega(q)<=tau_4(q) to control the absolute counting error; the model tail error N E_Y/s^2 is absorbed. Formula (1) is uniform in the actual root classes of F_s and the genuine compatible fixed prime pins of the determinant. It improves the prime-power rounding level of R38 to Y P_max. For the original subexponential range of group primes it gives the R38 subpower relative result directly.

Now suppose P_max<=L^B for fixed B>0 and total reciprocal mass O(log H+1) (which holds for any subset of such primes). For any fixed 0<theta<min(1,1/B),

    E_Y <= Y^{-theta} prod_{p in P} (1+4/(p^{1-theta}-1))
        <= x^{-beta theta+o(1)}.                                    (2)

Indeed the logarithm of this Euler product is O_theta(sum p^{-1+theta})=O_theta(L^{B theta}(1+log H))=o(L). One can also allow theta>=1 if restricting the primes to a finite set with separate treatment of all powers, but no such extension is used here. With N>=x^nu, squarefree s=x^{xi+o(1)}, xi>0 fixed, (1),(2) prove the actual signed comparison with arbitrary fixed log-power relative accuracy whenever

    xi < beta theta,          beta+2xi < nu.                         (3)

The first inequality absorbs the absolute tail loss s 2^omega(s); the second absorbs rounding since P_max is polylogarithmic, 2^omega(s)=x^{o(1)}, and M>=H^{-C}. For B>=1 one can choose theta just below 1/B and beta just below nu-2xi. Thus every strict range **(B+2)xi<nu** is allowed. More generally replace B by max(B,1) in this sufficient criterion. This is a positive-power, full valuation-parity and damping result for the free integer cylinder with polylog-height group primes, not just a finite polynomial result.

In the adaptive determinant Z~xD L^O(1), D~s t, with both true chosen prime-slot heights <=x^{tau+o(1)}, fixed m,m'<=x^{u+o(1)} and all other base pin products x^{o(1)}, one can take nu just below 1+xi-2u-2tau. For B>=1 the feasible strict margin is (B+1)xi<1-2u-2tau. In particular sufficiently small fixed-power xi is permitted in this smaller-factor orientation. Neither the ordinary residual c_r nor the large-factor U^2>Z regime is treated. For any fixed small number of polylog groups with bounded number of mark slots, their finite list sum can also be restored (with actual compatible positive pins), as in R38: the number and total absolute coefficient mass of these lists is x^{o(1)}, and all base modulus changes are x^{o(1)}. This retains power margin in (3). Summing signed endpoint coefficients does not imply relative accuracy to a cancelling net main.

## 2. The actual available groups at polylog prime heights

Write H=log L, and take all groups pairwise disjoint as in the original graph. If every prime lies in [L^A,L^B] for constants 0<A<B, then Mertens gives total reciprocal mass <=log(B/A)+o(1). Even allowing all primes <=L^B gives only log H+O_B(1). Consequently the original lower group mass v_->0 forces O(1) groups in the first case and at most O(log H) in the second, not the original Omega(H) small and big groups separately.

Trying to retain G>=cH disjoint groups by letting their harmonic masses V_g shrink has another concrete consequence for the real carrier. The integers in a dyad of size x having at least one actual prime divisor from *each* of these groups number at most

    O(x prod_g V_g) + exp(O(G B H)).

This is just a union over one selected prime per group and ordinary CRT counting; all selected primes are distinct, their product and the number of selections are exp(O(H^2)) when G=O(H). AM-GM bounds prod V_g by (C(1+log H)/G)^G=exp(-Omega(H log H)). Hence any nonnegative actual weight bounded pointwise by L^C on this all-group support has total mass smaller than x/L^A' for every fixed A'. This contrasts with the original fixed log-power main scale. The normalizers V_g^{-1} can mathematically compensate for rare group hits, but then the original fixed-log-power weight bound is no longer automatic. Indeed the original mark weight on an integer formed from one prime of each such group has magnitude prod V_g^{-1}, which exceeds every fixed power of L. This is a true physical support calculation, not a claim that every possible renormalized sparse carrier is useless.

## 3. A lower bound on the proposed residual ideal operator itself

There is a stronger obstruction than the mere lower group count. Use the *same comparison pattern family* as the companion construction: M_slots=J+ell, J,ell>=1 fixed; raw keeps the first J slots shared and refreshes the last ell. Split the big groups into two blocks. Every comparison frees a nonempty set A of first-block probe slots and a nonempty set B of second-block probe slots. The comparison coefficients do not use the source labels in A or any source final ell labels. This is the deliberate asymmetry of the original kernels. Allow arbitrary coefficients with that dependence, even without a Fourier estimate.

Set Theta=zeta=0. For every group g in the first block, choose a mean-zero real function psi_g of one label of L^2 norm 1 under its normalized reciprocal prime law; the group must have at least two labels. Define the symmetric unit vector

    f_g(p_1,...,p_{M_slots}) =
        binom(M_slots,J)^{-1/2}
          sum_{I subset [M_slots], |I|=J} prod_{i in I} psi_g(p_i).

Different I terms are orthogonal by independence and mean zero, hence ||f_g||_2=1. Take f equal to the tensor of these f_g over the first block, constant in the remaining groups, and use the same f at both endpoints. It is already symmetric, so both endpoint symmetrizations have no effect on the pairing.

In the raw term, conditional integration over the unshared ell labels at each endpoint leaves exactly the term using all first J slots in each such group. Its pairing is binom(M_slots,J)^{-1} per group. In every comparison, at least one first-block source probe is freed. Its label and the last ell source labels do not appear in the multiplier nor in the target. At most J-1 source coordinates in that group remain available to support a degree-J mean-zero product. Thus every component of f_g integrates to zero there, and **every comparison pairing is exactly zero**. Consequently the entire residual ideal operator in this family satisfies

    ||T(Theta=0,zeta=0)|| >= |<f,Tf>|
                      = binom(J+ell,ell)^{-|B_1|}.                   (4)

This remains true with any selected number of probes m<=J and any coefficients having the original unused-label property. It is an exact lower bound on the candidate operator, not merely a weakness of an estimate for its norm. With J,ell fixed and |B_1|=o(H), the right side is exp(-o(H))=L^{-o(1)}. Therefore the required L^{-E_id} for any fixed E_id>0 **cannot hold for this family** on the proposed polylog group palette. In particular merely enlarging the fixed J or m once does not fix the loss. This does not forbid a new family with different dependence or growing J or ell and newly established estimates.

## 4. Primary transference audit

The primary companion is [Weighted Dilation Graphs, Smooth Shifted Primes, and Totient Fibers (24 September 2026), Section 3](https://raw.githubusercontent.com/openai/math/main/preprints/Weighted-Dilation-Graphs-Smooth-Shifted-Primes-and-Totient-Fibers-September-24-2026/build/sections/02-transference.tex) and [Section 4](https://raw.githubusercontent.com/openai/math/main/preprints/Weighted-Dilation-Graphs-Smooth-Shifted-Primes-and-Totient-Fibers-September-24-2026/build/sections/03-ideal-kernels.tex), imported by #011 Section 4.2. Exact source anchors for the following are the TeX labels indicated.

* `def:prime-groups` has fixed v_->0, fixed subexponential group exponents, and Omega(H) small and big groups. `eq:ideal-full-component` gives the upper contraction theta_m^{|B_i|/2} at fixed m; (4) shows a genuine matching *type* of limitation for a low group count, without claiming equality of constants.
* In `lem:rare-transfer`, memory is truncated at B_mem=ceil(L^2). Omission choices have number D_omit=binom(J+ell,ell)^{|S|}; distinct omitted small-prime products must be smaller than every eligible big prime, to turn distinct positive integers into distinct residues in the promotion congruence. At polylog prime heights, with Omega(H) groups and fixed ell, that product can exceed any fixed power of L (indeed if p>=L^A, it has log >=A ell |S| H). With O(log H) groups it is already too large if their count tends to infinity. A fixed few small groups could be separated by suitably separated fixed powers, restoring this size comparison alone, but then D_omit is constant and the bound L^{C_a} sqrt(B_mem/D_omit) yields no saving. More generally |S|=o(H) gives D_omit=L^{o(1)}, still inadequate with the stated truncation. No improved rare promotion bound is proved here.
* In `eq:ideal-character-cell`, each nonempty freed tuple can have only one big prime slot; one-slot SW is used for arbitrary fixed log powers of x in the character modulus, using log p >= L^c. At p=L^B, log p=O(H), so the usual permitted SW conductor is a fixed power of H, not a power of L. If the modulus is allowed to include a prime from the group, the printed unit hypothesis in the rational phase step also fails. Choosing the fixed lower prime exponent to exceed a prescribed modulus exponent could avoid the latter failure, but does not restore SW. Even with a new stronger AP input, (4) remains an obstruction to this fixed comparison family.
* In `eq:ideal-minor-error`, both selected product scales must exceed every fixed power of L uniformly over nonempty selected tuples. A singleton product at the new height has size at most L^B. The dyadic bilinear proof cannot give unlimited precision at fixed B through the displayed 1/V and log(2r)/U terms. This is a limitation of that bound, distinct from the exact norm lower bound (4).
* In `eq:rank-threshold` and the low-rank summation, r_0/N=O(H/log P_*)=o(1) uses P_*=exp(L^c), N~L^.52. At P_*=L^A this is only O(1/A), and suitably large fixed A might still suffice to retain a prescribed positive fraction of clean edges if all other constants were redesigned. It is not by itself an impossibility proof. Likewise the root CRT replacement and maximum-step budget become easier at lower primes. The failures concern group supply, the actual comparison-family contraction, and the associated rare-memory and prime-slot estimates, not simply CRT rounding.

All these checks refer to the real low-height redesign, not to a claim that the original companion theorem is false. The positive arithmetic result (1)-(3) is useful on actual free integer cylinders. It does not supply the required residual comparison of the original weighted high semiprime cohort. Neither replacing its real carrier by the sparse low-height one nor extending transference to a growing-slot family has been justified. Twin-prime infinitude remains unproved.
