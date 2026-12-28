# R49: common-divisor flat gauge and exclusive-tag fibre can be separated without a common-label norm cost

This combines the R27 exact common-divisor coboundary with the R48 actual fixed-tag path method and the two exclusive orientations. It gives an exact fixed-modulus reduction and a vector-valued norm observation. It does not replace the relative aggregate divisor estimate.

## 1. Fixed simultaneous common and exclusive masks

Use the previous mixed divisor split, with g squarefree supported on the primes dividing k, s=s_L s_R squarefree coprime to k, g and the group palette, and the two exclusive parts coprime. For the joint graph estimate assume g also avoids the group palette, so that shared lifts cannot introduce a new g-nonunit. If g collides with an actual group label, an additional state-dependent compatibility argument is needed. Here g, s and k are fixed in the operator; they are not chosen inside a path from its unknown arithmetic factors. We use the physical lifted homogeneous neighbor expressions on compatible rows, and the raw expression when D_C=1.

Let K_g be the part of |k| supported on the primes dividing g, including their full exponents in k, and Q_g=K_g g. On the g-unit sector q dividing g forces both physical homogeneous neighbors to be divisible by q when the shift is kD (and the same for true raw neighbors). Together with the original row congruence \(b=a\bmod |k|\), the gcd-supported portion is
\[
 (b-a)z\equiv 3a(z'-z)\pmod {Q_g}.
\]
This equivalence uses the genuine divisibility test with denominator k, the supplied unit conditions on the row factors and positions at g, and the coprime shared group product D_R. Since g divides k and hence Q_g divides k^2, the actual displacement delta=z'-z=kD satisfies delta^2≡0 modulo Q_g. Therefore the displayed congruence is exactly
\[
             b/a=(z'/z)^3\pmod {Q_g}.
\]
The common fibre label
\[
                         \nu_g=a z^{-3}\pmod {Q_g}
\]
is preserved on every edge and its adjoint. All non-g parts of the original congruence b=a mod 2|k| may be retained as an additional invariant label on the appropriate coprime modulus. The split on the 2-primary part is just that congruence, not a claim that z is a unit at 2 when this is not required. Row factors are units on the components where character inversion is used. These are the exact finite gauge identities from R27, with the old even-lift restriction included in the remaining row congruence. A g-nonunit position can simply be excluded from the endpoints: delta is divisible by g, so this is an invariant position condition, not a new path-dependent mask.

The exclusive s components are **different**: at each prime p dividing s_L the fibre evolves by
\(b=a(z+3\delta)/z\), and at each p dividing s_R by
\(b=a(z+\delta)/(z-2\delta)\), with their actual domains. By CRT, the row-factor fibre for the fixed simultaneous residue conditions is the product of the common invariant label nu (including the remaining congruence labels) and the evolving s fibre. After the position-dependent but unitary relabelling a_g -> nu_g, the common part has become an identity operator. In particular it is not a fresh nonprincipal character-root source: the common cubic phase telescopes on every closed path, whereas the exclusive affine roots need not.

This is a statement about the chosen homogeneous comparison masks. It does not identify them with literal mn+2 on nonraw D_C>1, or establish that arbitrary moduli arising from the full signed divisor sum can be frozen without a summation cost.

## 2. Common invariant label dimension does not enter the fixed-pair norm bound

Let A_chi be a scalar marked-state operator in the exclusive character fibre whose root moment estimate, in the precise R48 set-up, is
\[
 \sum_{z\in I}\langle u_z,(A_\chi A_\chi^*)^R u_z\rangle
       \le X\Delta^{2R}.
\]
Assume physical mark-independent endpoints F_chi(z,nu),G_chi(z,nu) that have been relabelled as above, so nu is invariant. The extra common invariant coordinate may be arbitrarily large finite; it is not summed by a naive triangle inequality over separate fixed-label bounds.

For each position block in the standard k-coset locality partition, let H_j be the compression of the positive matrix with entries
\(\langle u_z,(A_\chi A_\chi^*)^R u_w\rangle\), with trace d_j. On the extra label fibre the compressed positive matrix is H_j tensor the identity. Its operator norm is exactly the norm of H_j and hence at most d_j, not d_j times the number of labels. Thus
\[
 \sum_\nu \langle F_{\chi,\nu},
                 (A_\chi A_\chi^*)^R F_{\chi,\nu}\rangle_{\text{block}}
 \le d_j\sum_{z\in j}\sum_\nu |F_\chi(z,\nu)|^2.
\]
Apply spectral Hölder to the entire vector on the block and sum the physical blocks by Hölder with the sum of d_j bounded by the one global scalar trace. If the maximum pointwise l2 norm in nu is B_chi, the resulting upper bound for the total pairing at this chi is
\[
 \ll \Delta\|G_\chi\|\|F_\chi\|^{1-1/R}
                 (X D_{\max} B_\chi^2)^{1/(2R)}.
\]
In particular no factor equal to the number of numerical common labels occurs. The norm floor, locality and envelope hypotheses are the same as for the scalar root-moment argument.

The exclusive character sum is also treated without a common-label loss. If F(z,u,nu) denotes the source vector before unitary Fourier in the unit s coordinate u, then by Cauchy and the triangle inequality for the nu-vector,
\[
 \sup_{\chi,z}\left(\sum_\nu|F_\chi(z,\nu)|^2\right)^{1/2}
   \le \varphi(s)^{-1/2}
      \sup_z \sum_{u\in(\mathbb Z/s)^*}
                      \left(\sum_\nu|F(z,u,\nu)|^2\right)^{1/2}.
\]
Use Parseval summed over both chi and nu. The same Hölder cardinality factor \(\varphi(s)^{1/(2R)}\) cancels the Fourier supremum factor exactly, including for a subfamily of characters on which one has the needed uniform moments. Thus any established scalar exclusive large-nonprincipal-core moment gives a corresponding **absolute fixed-(g,s_L,s_R,k) pairing bound** on the genuine full fibre, with endpoint norms and the usual pointwise l2-envelope, without an extra count of common invariant residue labels.

For the genuine divisor convolution endpoints, a pointwise bound of the form \(\sum_{\text{actual }m}|F_m(z)|\) controls this envelope because each row factor has one actual residue in the relabelled coordinates. It neither assumes the endpoint vectors are uniform in those residues nor incurs a factor counting all abstract label values. No assertion of a new uniform signed graph theorem outside the already established scalar moment ranges is made.

## 3. Remaining cost

This reduction removes a norm bookkeeping obstacle for combining fixed shared pins with fixed exclusive tags. It does not create a power of 1/g or 1/s in the nonprincipal bound: the common invariant label arithmetic is an identity fibre, and for the exclusive large-core sector the available contraction is still at the absolute log scale. The all-principal or small-core sectors need their own reciprocal-density and original signed-comparison analysis. The aggregate over actual mixed d,d' with numerical coefficients, the repeated q sum at fixed-power sizes, and the homogeneous/literal mask issue remain. In particular neither a fixed modulus character identity nor an identity fibre is an independent proof of the twin-prime comparison.
