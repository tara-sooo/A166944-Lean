# R46: why summing a separately fixed dilation anchor does not automatically carry the coupled residue/count mask

The R44 finite-periodic endpoint gauge is harmless because it is a Fourier expansion in a fixed/log-power residue modulus. A different idea for carrying the genuine N_2-factor mask into the shifted graph is to take the **whole integer shared dilation** as an extra anchor parameter. We record the exact Fourier identity that is available, and the exact multiplicity cost that its naive use incurs. This is an obstruction to that particular proof strategy, not a no-go theorem for all possible new operators.

Use the actual physical dilation graph of the official companion §02, or the R40 fixed-group version, with source and target states at integer positions z,z'=z+kD, k≠0 a fixed actual shift. The group lists each have M=J+ell distinct primes (do not confuse M here with the separate cyclic modulus of R44). Patterns have shared product D_R and free auxiliary-label product D_C, D=D_R D_C. Every free auxiliary label is banned from both actual endpoint lists. Take the mark-independent projection imposing the exact group counts and squarefree group-prime part at each endpoint, as in R40.

## 1. Conditioning the whole dilation value is a legal Fourier gauge

For a fixed positive integer t and mark-independent endpoint tests f_t(z),g_t(z'), consider the part A_{D=t} of the physical pattern operator with the exact numerical condition D=t. The identity
\[
 1_{D=t}=\int_0^1 e(\theta(D-t))\,d\theta,qquad
 e(\theta D)=e(-\theta z/k)e(\theta z'/k)
\]
places this condition inside the usual pairing by unit-modulus factors on each endpoint and an average of total variation one. (The second equality uses the exact integer displacement z'-z=kD and does not require dividing in a finite residue ring.) Thus the same mark-independent endpoint pairing bound, if it holds uniformly for those tests, bounds each individual conditioned pairing. The conditional operator need not have the original ideal-family form; the identity is at the level of the physical pairing.

In particular one can choose f_t(z)=0 unless t|z, with a desired primality or multiplicative test on an actual cross expression of z/t, and similarly at z'. This is mark-independent for each fixed t. On a raw pattern D_C=1, t=D_R, division z/t is exactly the stripped coordinate. On a **nonraw** pattern with D_C nonempty, t=D_R D_C cannot divide z or z' on the exact-count projection: any auxiliary prime in D_C is excluded from both endpoint lists, and those lists exhaust the group prime divisors of z,z'. Thus the inserted divisibility t|z,t|z' kills every such comparison. This observation explains a seeming shortcut to a raw-only inequality. The next step, summing all t, must not be omitted.

## 2. Exact anchor multiplicity

Let each exact-count group at z have its M distinct actual prime divisors. The possible raw anchors t dividing z and composed of exactly J distinct labels in every group are in bijection with their chosen J-subsets, by unique factorization and disjoint groups. Their number is literally
\[
                  \mathscr A=\prod_g\binom{M}{J}
                             =\prod_g\binom{M}{\ell},                  \tag{1}
\]
independent of the numerical label values. It is the same for every exact-count state with that z. For arbitrary mark-independent f(z) and the family of all possible anchors f_t(z)=f(z)1_{t|z}, where the index t runs over the stated product shapes, the identity is exact:
\[
                \sum_t\|f_t\|_{\mathrm{physical}}^2
                         =\mathscr A\|f\|_{\mathrm{physical}}^2.             \tag{2}
\]
The same for g. More complicated quotient-dependent tests are bounded by this identity using their envelope, not by an automatic factor 1. For absolute upper norms with uniform position-localization and norm-floor requirements, a common endpoint bound δ times norm product and Cauchy over t could therefore pay up to
\[
                          \delta\mathscr A\|f\|\|g\|.                       \tag{3}
\]
One must also check the localization factors for all t before making such a summation; (2) shows that even the natural squared-norm arithmetic has this multiplicity. The unscaled raw pairing already averages over source/target permutations in its physical definition. Externally averaging the anchor index by 1/\mathscr A and later undoing that scalar to recover the desired raw pairing does not remove (3).

This same cost can be checked without an operator bound by taking all f_t,g_t positive envelopes: at one exact-count position every raw J-subset is admissible as a potential anchor. Only the real arithmetic dependencies between quotient tests and the anchor can reduce the multiplicity in a particular application.

## 3. Relation to the established graph estimates

The proof of rare transfer in the companion §02 uses the small-group omission number \(\mathcal D_s=\prod_{g\in\mathcal S}\binom{M}{\ell}\), with dirty upper bound \(2L^{C_a}\sqrt{B/\mathcal D_s}\) before the final moments. To guarantee a desired small edge bound δ from this estimate requires \(\mathcal D_s\) sufficiently large (at least on the order of δ^-2 times the displayed positive factors under that method). The total numerical anchor multiplicity \(\mathscr A\ge\mathcal D_s\). Thus one cannot choose the ideal accuracy, then increase J to suppress dirty transitions, and silently count the anchors afterwards as a fixed harmless cost: they depend on that very J, and even a sqrt(\(\mathcal D_s\)) loss can erase the guaranteed dirty gain. In the original many-group palette this is a log-power budget with exponent depending on J; in the growing-J fixed-group redesign it is again a genuine growing quantity.

The raw-only vanishing of nonraw terms from §1 is therefore a correct algebraic observation, but it is not by itself a proof of the desired small arithmetic pairing for the true coupled mask. A successful variant would need an actual joint summation/normalization argument over the numerical anchor index, or a genuinely different ideal operator admitting the needed quotient-dependent test. This is narrower than claiming that affine or vector-valued arithmetic masks are inherently impossible. In particular it gives no restriction on the already successful fixed-unit/log-power periodic gauge of R44, whose cost is independent of J.

For the twin-prime application the coupled functions F_C(N_2) or the finite Ω-phase test are evaluated on actual cross-affine expressions in the stripped coordinate, not arbitrary residue classes of the physical position alone. The above conditioning idea explains one exact information issue in trying to use multiplicative scaling to carry those functions. It does not establish a new signed high-modulus estimate, actual prime comparison, or twin infinitude.
