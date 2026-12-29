# The original ideal high-degree obstruction persists at every translation/Mellin frequency

This is a short extension of the two ideal necessity notes ideal-asymmetric-comparison-hoeffding-lower.md and symmetric-comparison-nuclear-cost-and-actual-projection-necessity.md. It clarifies the relation to the positive actual-row near-rational projection of the preceding round. The uniform ideal obstruction is **not** localized near a rational frequency; it occurs at every real translation and Mellin phase. This is still a lower bound on the actual **ideal** group-prime operator on arbitrary symmetric tuple tests, not on a true alpha pairing or on its actual physical projection.

Keep the genuine big-group measures \(\mu_g(p)=1/(pV_g)\) of the companion source, group sizes \(n_g=|\mathcal P_g|\), J original shared slots and ell final unshared slots. The symmetric pure degree-J subspace of the actual M=J+ell-coordinate space is isometric to
\[
           \mathscr S=\bigotimes_g
                  \operatorname{Sym}^J(L^2_0(\mathcal P_g,\mu_g)),
\]
by the explicit normalized injection (1) of the preceding symmetric-cost note: sum the symmetric J-tensor over all J-coordinate subsets, with coefficient \(\binom{J+\ell}J^{-1/2}\) in each group. Average the last ell coordinates; this becomes its canonical first-J tensor times the same scalar. Let
\[
 \mathscr H_{\rm sh}=\bigotimes_g
                  \operatorname{Sym}^J(L^2(\mathcal P_g,\mu_g)),\quad
 D_S=\dim\mathscr S,\quad D_H=\dim\mathscr H_{\rm sh},\quad
 \lambda=\binom{J+\ell}{\ell}^{-|\mathcal B|}.
\]
The dimension ratio is exactly
\[
             \frac{D_S}{D_H}
                       =\prod_g\frac{n_g-1}{n_g+J-1}=1-o(1), \tag{1}
\]
in R90 and R91's moving ranges, since \(n_g\ge v_-\exp(L^{c_g})\) and \(J|\mathcal B|\) is polynomial in L. This uses the true finite dimensions of the nonuniform reciprocal group-prime spaces.

For the raw pattern the product D_B consists of all J copied shared labels of every big group. Its phase at arbitrary real \(\Theta,\zeta\) is
\[
                \vartheta(p)=e(\Theta D_B)D_B^{i\zeta}.
\]
This is a symmetric, modulus-one multiplication operator \(M_\vartheta\) on \(\mathscr H_{\rm sh}\), hence unitary. Averaging the two independent sets of final ell labels in the exact raw pairing gives, on the pure degree-J compression,
\[
                    \lambda P_{\mathscr S}
                          M_\vartheta|_{\mathscr S}.          \tag{2}
\]
In particular the raw high-degree compression is not necessarily scalar away from zero, but its singular values have a direct dimension lower bound. The space
\(\mathscr S\cap M_\vartheta^{-1}\mathscr S\) has dimension at least \(2D_S-D_H=(1-o(1))D_S\). On that space the compression (2) is exactly lambda times an isometry. Thus it has operator norm lambda and trace norm at least
\[
                    \lambda(2D_S-D_H) .                      \tag{3}
\]
These inequalities are uniform in **all** real phases, since they use only unitarity and symmetry.

For the original asymmetric comparison family the previous exact source-slot null argument holds at every such phase. After averaging the source final ell slots, a pure J test is mean-zero in each first-J coordinate when all the other coordinates are fixed. In a nonraw pattern its A-set supplies a freed source coordinate appearing in neither the target list, the comparison coefficient nor D_B. The original multiplicative/additive phase uses D_B, so it too omits this variable. Its integration kills the bilinear term exactly. Hence the pure-compression of the full original residual is the raw compression (2), and
\[
                   \|\mathcal T(\Theta)\|\ge\lambda
             \quad\text{at every real }\Theta,\zeta.          \tag{4}
\]
Here T includes the same symmetric slot operator and full family of comparison patterns. No special arithmetic of zero frequency is required. A rotating asymmetric family is likewise defeated by choosing the pure J tensor space in every big group.

For a redesigned symmetric coupling retaining the original shared-coordinate copy relation and displacement phase, use the preceding conditional free-kernel nuclear cost \(C_\nu\). The auxiliary D_B phase depends only on the shared and actual independent free auxiliary draws, not on the freed endpoint entries once these draws are fixed. Thus a uniform normalized separated cost bound, including possible integral representations, remains the same after inserting its modulus-one phase and averaging those draws. At each phase the conditional block trace norm is still at most \(C_\nu N_\nu\), where \(N_\nu=\prod_g n_g^{J-c_{\nu,g}}\) counts genuine shared tuples. If a proposed new ideal residual has norm <=lambda/2, its compression trace norm is at most \(D_S\lambda/2\). By (3) and the triangle inequality its comparisons must carry total trace norm at least \(\lambda(3D_S/2-D_H)\), which is \((1/2-o(1))\lambda D_S\). Exactly the same exponential lower on \(\sum_\nu C_\nu\) follows as before, now at all phases. If the last ell endpoint variables are untouched by the coupled coefficient, the pointwise sup/HS-to-nuclear lower also follows with the common lambda factor. No assumption about character orthogonality at that frequency is made. A new displacement depending on both freed endpoint values would need its own exact physical identity and is not covered.

The actual-row projection theorem provides signed cancellation against lifts of group observables and their short Krylov images, including near-rational physical-position phases in the stated capacity range. Formula (4) shows why one cannot identify the previous uniform ideal bad directions with only those near-rational frequencies. Whether the particular actual full ordinary endpoint profile has negligible overlap with the high-degree spectral directions relevant to the true residual at other frequencies is a different, still-open problem. The present lower is only about the actual ideal tuple space, not an identification of its high subspace with physical row state amplitudes. It does not contradict the R90/R91 stronger but limited moving-probe actual correlation results.

