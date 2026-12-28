# Physical row leverage, short-block projections and two-point roughness

R32 supplement. These are additional bounds for the real masked pre-Fourier allocation matrix and its positive spectral projection. They apply both to the fixed log-scale allocation and, conditionally on the stated triangle range, to the lead's power-scale allocation. They do not yet bound the global projection of the genuine signed discrepancy vector.

## 1. Notation and actual support

Write \(L=\log x,\ UV\asymp x,\ d\asymp D\), and use a scale parameter \(S\ge1\) with
\[
 E=U/(DS),\qquad E L^{-C_s}\ll e\le E .
\]
For the previous analysis \(S=L^K\) for large fixed \(K\); the same formulas below apply with \(S=x^\varepsilon\) in the power-scale proposal. All log-power constants are independent of \(S\) (and of fixed \(K\)) after the geometry, cutoffs and proxy precision are fixed. Read the original [#011 §5 smooth allocation and Cauchy](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Prime-Predecessors-with-an-Even-Number-of-Prime-Factors-September-17-2026/build/sections/05-type-ii.tex): positivity and the partition of branch weights give, for the actual pre-Fourier matrix \(W_d\),
\[
 \sum_e |W_{d;m,(e,n)}|\ll L^{C_A},\qquad
 \#\{m:W_{d;m,(e,n)}\ne0\}\ll S L^{C_s}.
\]
Here \(C_A,C_s\) are fixed. This is the actual amplitude including the allocation, all assigned-label weights and cutoffs (only \(\alpha_m,\beta_n\) remain outside); no separated Fourier coefficient is substituted into this matrix. All masks and all original row restrictions remain in its support.

Use the R29 definitions
\[
 G_d=W_dW_d^*-\operatorname{diag}(W_dW_d^*),\quad
 G=\sum_{d\asymp D}G_d,\quad H=\sum_{d\asymp D}(I-C_d)G_d(I-C_d)=G-F
\]
where \(C_d\) is the unit-class constant projector on the full \(m\)-dyad. Let \(\mu=\sum_d\|\operatorname{diag}(W_d W_d^*)\|\ll V L^C\). We have \(\lambda_{\min}(H)\ge-\mu\), and \(\|G_d\|,\|G_d\|_1\ll (V/d)S L^C\) from the absolute row/column weights. Here \(\|\cdot\|_1\) denotes the induced column-sum matrix norm; Hermiticity makes the row-sum analogue the same. Thus \(\|G\|,\|H\|,\|G\|_1,\|H\|_1\ll VS L^C\). Fix the actual positive projection \(P\) of \(H\) at threshold \(t=VS L^{-A}\).

Use the strict unbalanced range from the common-\(n\) argument, \(U/(VD^2S^2)\ge x^{c_0}\) for a fixed \(c_0>0\). At a fixed pair \(m\ne m'\) all contributing columns at all \(d\asymp D\) have the same \(n\): their allocations divide \(|m-m'|/2\), therefore the gcd of any two is \(\gg U/(D^2 S^2 L^C)>V\); it divides the difference of the two \(n\)'s after removing a factor of 2 because \(m\) is coprime to it. This is the same actual integer argument as R29.

## 2. Uniform row-squared norm and leverage

For the same matrix, the across-conductor \(n\) uniqueness gives
\[
 |G_{mm'}|\ll L^{2C_A}\tau(mn+2)
\]
on each off-diagonal nonzero entry. Multiply by the corresponding sum of absolute products bounding that entry, and sum over \(m'\) at fixed \(m\). Column count, (1), and the count of possible masks then yield
\[
                \|G\,\mathrm e_m\|_2^2
             \ll S L^{4C_A+C_s}\sum_{n\asymp V}\tau(mn+2)^2 .
\]
Here \(\mathrm e_m\) is the single coordinate vector at a physical row. The divisor moment is uniformly \(\ll V L^C\). The external input is Shiu, *A Brun-Titchmarsh theorem for multiplicative functions*, J. reine angew. Math. 313 (1980), 161–170, Theorem 1, in the explicit form restated by [Pollack, *Nonnegative multiplicative functions on sifted sets*, Theorem A](https://www.pollack-math.net/brunmultiplicative4.pdf), p.1. That form requires a nonnegative multiplicative \(f\), bounds \(f(p^a)\le A_1^a\), \(f(r)\ll_\epsilon r^\epsilon\), a coprime progression, interval length \(y>X^\beta\), and modulus \(q<y^{1-\alpha}\) with fixed positive \(\alpha,\beta<1/2\). Its bound is \(y/(\varphi(q)\log X)\) times \(\exp(\sum_{p\le X,\ p\nmid q}f(p)/p)\). Here \(f=\tau^2\), \(q=m\) is odd, residue 2 is a unit, \(X,y\asymp x\), and \(m\ll x^{1-b_*}\). Thus the exponential factor is \(O(L^4)\) and \(y/\varphi(m)\ll V\log\log x\). This gives
\[
                         \|G\mathrm e_m\|_2^2\ll VS L^C.    \tag{2}
\]

Compression has a uniformly smaller row norm. Each \(G_d\) is block diagonal by unit residue modulo \(d\). Its unit class contains \(N_a\asymp U/d\) full-dyad labels. Hence
\[
 \|C_d G_d\mathrm e_m\|\le
    \frac{\sum_{m'}|(G_d)_{m'm}|}{\sqrt{N_a}}
      \ll \frac{VS}{\sqrt{Ud}}L^C
\]
when \(m\) is a unit, and it is zero otherwise. The same bound holds for \(G_d C_d\mathrm e_m\) and \(C_d G_d C_d\mathrm e_m\) by the operator bound. Summing over \(d\asymp D\) gives \(\|F\mathrm e_m\|\ll VS\sqrt{D/U}L^C\), power-small relative to the square-root of the bound (2). Therefore
\[
                   \|H\mathrm e_m\|^2\ll VS L^C,\qquad
           P_{mm}\le t^{-2}\|H\mathrm e_m\|^2
                         \ll (VS)^{-1}L^{2A+C}.              \tag{3}
\]
This is an actual uniform **leverage** bound on every supported coordinate, not just an average dimension.

In the genuine triangle-saving range, the leverage can be strengthened on all but a power-small fraction of rows. Let
\[
 T_m=\sum_{m',m''}|G_{mm'}G_{m'm''}G_{m''m}|
\]
be the rooted actual absolute triangle sum. The widened holonomy estimate gives \(\sum_m T_m\ll UV^2x^{-c}\), including the power-scale variant when its strict compressed triangle range holds. Thus outside \(O(Ux^{-c/2})\) rows one has \(T_m\ll V^2x^{-c/2}\).

For completeness the local compression error in the cube is power-small under the same quantitative margin as the global cube error. Telescope \(H^3-G^3=-F H^2-G F H-G^2 F\). At the diagonal coordinate \(m\), the first and last terms are at most \(\|F\mathrm e_m\|(\|H\|+\|G\|)(\|H\mathrm e_m\|+\|G\mathrm e_m\|)\). For the middle term use \(F=\sum_d(C_dG_d+G_dC_d-C_dG_dC_d)\). With \(v=G\mathrm e_m,\ w=H\mathrm e_m\), the class-size bound yields
\[
 \|C_d v\|\ll\sqrt{d/U}\,\|v\|_1
       \ll VS\sqrt{d/U}L^C,
\]
and likewise for \(w\). Here the vector \(\ell^1\) bounds follow from the induced matrix norm above. Now expand \(\langle v,Fw\rangle\), use \(\|G_d\|\ll(V/d)S L^C\) and sum. In total,
\[
 |(H^3-G^3)_{mm}|
  \ll V^2\sqrt{VD/U}\,S^{5/2}L^C
                +V^2(VD/U)S^3L^C .
\]
The ratios are power-small in the strict range used by the lead's power-scale triangle extension (and in the log-scale version). Thus, on the good rows above, \(|(H^3)_{mm}|\ll V^2x^{-c'}\) for some \(c'>0\). Negative eigenvalues satisfy \(\lambda\ge-\mu\), so the local spectral decomposition gives
\[
 \begin{split}
 t^3 P_{mm}
 &\le \sum_{\lambda_i>0}\lambda_i^3 |u_i(m)|^2\\
 &\le |(H^3)_{mm}|+\mu(H^2)_{mm}
                         \ll V^2 S L^C .
 \end{split}
\]
Consequently
\[
 \boxed{\qquad P_{mm}\ll (VS^2)^{-1}L^{3A+C}
     \quad\text{outside }O(Ux^{-c/2})\text{ physical rows}.\qquad}     \tag{4}
\]
Since \(\alpha_m\) is bounded, its restriction to the exceptional row set has squared norm \(O(Ux^{-c/2})\), negligible for the projection target. Every unit vector in the high spectral space has coordinate squared magnitude at most (4) on the remaining coordinates. This is a genuine physical nonconcentration estimate; it does not assert independence of these vectors from \(\alpha\).

## 3. Actual short-block projector bound, stronger than pointwise leverage

Each physical off-diagonal edge has \(|m-m'|=2e|k|\ge 2ed\gg U/(S L^{C_s})\). Choose any interval \(I\) in the \(m\)-dyad whose length is a sufficiently small constant times \(U/(S L^{C_s})\), and let \(J_I\) project onto its coordinates. Then \(J_I G J_I=0\) identically, not just in mean. On each class, the entries of \(C_dG_d\), \(G_d C_d\), and \(C_d G_d C_d\) have absolute size at most the row absolute sum of \(G_d\) divided by \(N_a\). There are at most \(|I|/d+1\) rows of a class in \(I\). Schur therefore gives
\[
 \|J_I F J_I\|
 \ll \sum_d (V/d)S L^C\,\frac{|I|+d}{U}
 \ll VS L^C\frac{|I|+D}{U}
 \ll V L^C .
\]
The last step is independent of the size of \(S\), by the length choice and the strict unbalanced range. With \(H_+,H_-\) the positive and negative parts of \(H\), \(tP\le H_+\), \(H_-\le\mu I\); thus
\[
 t J_I P J_I\le J_I H_+ J_I=J_I H J_I+J_I H_-J_I
                                      \le(\|J_I F J_I\|+\mu)J_I.
\]
It follows that
\[
                    \boxed{\ \|P J_I\|^2\ll S^{-1}L^{A+C}.\ } \tag{5}
\]
This is an operator restriction on **every** such actual interval, including arbitrary coherent linear combinations of its rows.

Partition the full dyad into these blocks. Equation (5) gives a strong sum of local projections, \(\sum_I\|P J_I\alpha\|^2\ll S^{-1}L^{A+C}\|\alpha\|^2\); but the number of blocks is \(\asymp S L^{C_s}\). The direct Cauchy bound on \(\|\sum_I P J_I\alpha\|^2\) pays that many blocks and loses the gain. No orthogonality of these actual projected local vectors has been shown. Similarly (4) alone gives \(\|P\alpha\|^2\le O(1/(VS^2))L^C(\sum_m|\alpha_m|)^2\) on good rows, which need not be small compared with \(U\). These are precise limitations of the available physical locality bounds, not counterexamples for the actual prime discrepancy.

## 4. Two-point roughness on the actual long allocation progression

This improves a fixed log-power constant of the squared Hilbert-Schmidt bound when the fixed-power rough proxy is used. Restrict \(m,m'\) to the genuine support, which is \(R=x^\sigma\)-rough for that proxy in its compatible range. Fix a column-edge witness \(n,d,k,h\), with \(k=dr\ne0,\ h'=h+kn\). The actual conditions
\[
                     2eh\equiv-1\bmod n,\qquad
                     2eh\equiv-3\bmod d
\]
select an \(e\)-class modulo \(nd\); all inverses exist since \(n\) is odd and \(h,n,d\) are units where required. Fix a representative \(e_0\) and write \(e=e_0+nd\,t\). Then the actual two integers are affine forms in the same \(t\),
\[
 m(t)=m_0+2hd\,t,\qquad m'(t)=m'_0+2h'd\,t,\qquad
  2hd\,m'_0-2h'd\,m_0=-2dk.
\]
Both forms are primitive individually: \(n m_0-2e_0 h=1\) and the analogous prime-to-neighbor identity for \(m'_0,h'\), with the \(d\)-unit and oddness conditions. At any prime away from \(2dkhh'\) they therefore forbid two distinct residue classes of \(t\).

Subdivide the allowed \(e\)-range into multiplicative dyads \(E_j\asymp E/2^j\), \(j=O(C_s\log L)\). For one such bucket,
\[
 h,h'\ll x/E_j,\quad |r|\ll U/(DE_j),\qquad
                 T_j\asymp E_j/(nd)\asymp U/(VD^2 S\,2^j)
\]
is the length of the actual affine parameter interval. The latter exceeds a positive power of \(x\) by the stated unbalanced range, uniformly over these buckets. Apply the ordinary two-root Brun upper sieve (e.g. Pollack, same PDF, Theorem 1.1 and Remarks (ii),(iii), with \(f=1\), translated \(t\)-interval, and prescribed root sets at primes below a fixed small \(z=x^\eta\le R\)). The prime 2 has no root for these two odd forms. Away from the divisor set of \(2dkhh'\) there are two roots, and the finite-prime singular factor costs only \((\log L)^{O(1)}\), since the product in question is polynomial in \(x\). Thus the number of genuinely rough pairs in this progression is at most
\[
                     \ll T_j L^{-2}(\log L)^C.               \tag{6}
\]
For the former \(W=\exp(\sqrt L)\)-rough support the analogous choice \(z\le W\) gives \(L^{-1}\) instead of \(L^{-2}\). This is a sieve bound for actual rows, not a lower supply of prime pairs.

The weight \(\tau(mn+2)\) relevant to the aggregate Frobenius bound can be included. In this progression, \((mn+2)/d=w_0+2hn t\). Its gcd of constant and slope divides 3: it is a unit modulo \(n\) since \(n\) is odd and \(mn+2\equiv2\bmod n\); its gcd with \(h\) divides 3, and the constant is odd. Divide by this gcd and apply Shiu's bound (Theorem A above) to the resulting coprime progression, with length in value space \(\asymp x/d\), modulus \(\asymp 2hn\), and margin \(U\gg VD^2 S L^C\) verifying the required polynomial gap. Submultiplicativity of the fixed divisor powers yields
\[
 \sum_{t\text{ in bucket}}\tau(mn+2)^2
                     \ll T_j\tau(d)^2 L^3(\log L)^C.
\]
Cauchy with (6) gives
\[
                  \sum_{t:\ m,m'\text{ rough}}\tau(mn+2)
                        \ll T_j\tau(d)L^{1/2}(\log L)^C       \tag{7}
\]
for the fixed-power rough proxy. Without the two-point support condition the corresponding Shiu estimate for \(\tau\) is \(T_j\tau(d)L(\log L)^C\). The old \(W\) option combined with this Hölder argument has exponent 1 rather than \(1/2\), so does not give the same gain.

For a bucket, the number of possible \(n,d,h,r\) times \(T_j\) is bounded by
\[
 V D (x/E_j)(U/(D E_j))(E_j/(VD))\asymp UV S\,2^j .
\]
Summing over the buckets geometrically costs \(L^{C_s}\), not a second such factor. With \(\sum_{d\asymp D}\tau(d)\ll D L\) this bounds the actual weighted edge tuples by
\[
                       \ll UV S\,L^{C_s+3/2}(\log L)^C .
\]
The actual aggregate entry bound \(|G_{mm'}|\ll L^{2C_A}\tau(mn+2)\) and the trivial bound of \(L^{2C_A}\) on a pair of allocation weights then give
\[
                   \|G\|_{\rm F}^2
                         \ll UV S L^{4C_A+C_s+3/2+o(1)}.     \tag{8}
\]
The same parametrization without the support sieve gives exponent \(4C_A+C_s+2+o(1)\). Thus there is a real half-log-power gain in this estimate for the fixed-power rough proxy, with no change to the coefficient of \(S\) (or \(K\) in \(S=L^K\)). The two-affine progression requires \(m\) to vary, and does not establish a uniform row-wise gain with \(m\) fixed. We retain (2) for leverage. We keep the same full-dyad class projectors and extend \(\alpha,W\) by zero off the rough support; hence the prior exact class-average removal is unchanged. No claim is made that this fixed log-power gain resolves the signed projection.

## 5. A common multi-scale comparison and its remaining negative-spectrum barrier

For a finite fixed family of scales \(S_i\) use the same candidate and its original weight, only changing the target \(U/(D S_i)\); write \(G_i\) for the corresponding actual off-diagonal aggregate. Assume uniformly
\[
                  U/(V D^2 S_i S_j)\ge x^{c_0}
\]
for the compared scales. If a pair \(m\ne m'\) occurs at two scales, each allocation divides \(|m-m'|/2\), and their gcd is \(\gg U/(D^2 S_i S_j L^C)>V\), forcing the same \(n\). Thus across scales the entry bound \(L^C\tau(mn+2)\) uses the same \(n\). Expanding the actual product of weights at the smaller scale, and using its column count, exactly the argument of R32 gives
\[
 \sum_{m\ne m'} |(G_i)_{mm'}(G_j)_{mm'}|
                    \ll UV\min(S_i,S_j)L^C .
\]
For the normalized matrices \(\widehat G_i=G_i/S_i\) this yields
\[
 \boxed{\quad |\operatorname{Tr}(\widehat G_i\widehat G_j)|
                 \ll (UV/\max(S_i,S_j))L^C.\quad}            \tag{9}
\]
It is a genuine mixed Hilbert-Schmidt upper bound across actual allocation scales, not a normalized correlation bound (their individual Hilbert-Schmidt norms may be much smaller than the upper bounds).

It need not directly control overlapping high positive eigenspaces. Indeed, for the raw matrices put \(P_i\) equal to the positive projection above \(t_i=V S_i L^{-A}\). With the separately proved lower spectral bound \(-\mu_i I\) and \(\mu_i\ll V L^C\), we have
\[
 P_i\preceq (G_i+\mu_i I)/(t_i+\mu_i).
\]
The raw matrices have zero diagonal, so trace monotonicity for positive semidefinite products and (9) give only
\[
 \operatorname{Tr}(P_iP_j)\ll
       (U/V)\frac{L^{2A+C}}{\max(S_i,S_j)}
             +\frac{U L^{2A+C}}{S_i S_j}.
\]
The second term is the actual required negative-spectrum compensation. In particular this estimate does not prove disjointness or usable projection orthogonality at the log scales; no such claim is made at the power scales either. A stronger mixed positive spectral comparison would need additional information beyond (9). For example the positive polynomial filter \(G_i^2(G_i+\mu_i I)\) dominates \(t_i^3P_i\), but its mixed trace requires new length-four through length-six comparisons, not available from the mixed Hilbert-Schmidt estimate.

**Conclusion.** Equations (3)–(5) quantify the genuine delocalization of high spectral directions, (8) a fixed extra log saving from exact two-point roughness in the redefined proxy, and (9) a mixed-scale physical bound. They leave the central global signed projection estimate \(\|P\alpha\|^2\ll U L^{-B}\) unresolved; no uniform expansion or independence of the arithmetic vector from these spectral subspaces has been assumed.

