# A trace-rank obstruction to low-cost symmetric coupling of the freed actual prime labels

This is an independent necessary-condition result for proposals to avoid the R90 fixed-carrier Hoeffding lower by changing the **ideal comparison** coefficient so that it sees both freed source and freed target labels. It permits symmetric or otherwise arbitrary coupling of those variables, including continuous separated Fourier representations. It does not assume the original source's asymmetry. A uniform ideal cancellation below the old high-degree raw scale then forces exponentially large conditional separated/nuclear cost, or (in the standard last-mark-independent case) exponentially large pointwise kernel cost. A genuinely actual-endpoint-specific projection is not ruled out. This is not a lower bound for the signed alpha pairing or a new twin-prime theorem.

All probability spaces in the proof are the true original group-prime reciprocal laws of the companion (fixed openai/math source 0364b3e06d1c3b91010358658966a9ae79491f15, Weighted Dilation Graphs §§02--03). The argument concerns the ideal operator at the single frequency \(\Theta=\zeta=0\). Therefore it is a necessary condition for any proposed *uniform* ideal norm estimate that includes zero frequency, irrespective of the arithmetic displacement phases at nonzero frequencies.

## 1. Actual pure degree-J symmetric subspace and raw compression

For a big group g let \(n_g=|\mathcal P_g|\) and
\(d_g=n_g-1\). This d_g is a dimension, not the fixed logarithmic upper-height exponent. Let
\[
        V_g=L^2(\mathcal P_g,\mu_g),\quad
        V_g^0=\{f:\mathbb E_{\mu_g}f=0\},\quad
        \mu_g(p)=1/(p\,\sum_{q\in\mathcal P_g}1/q).
\]
The finite dimension of \(V_g^0\) is exactly \(d_g\) for these nonuniform actual probabilities. Use the source \(M=J+\ell\) active slots in each group, with J shared and ell originally unshared. On the symmetric M-slot space let \(S_g\) be its pure Hoeffding degree-J subspace. More explicitly, there is the following isometric injection of \(\operatorname{Sym}^J(V_g^0)\) into it:
\[
           f\longmapsto
    \binom{M}{J}^{-1/2}\sum_{\substack{S\subset[1,M]\\|S|=J}} f(p_S).
                                                               \tag{1}
\]
Here \(f\) is a symmetric J-tensor of mean-zero coordinate functions, and product measure is used. The terms for distinct S are orthogonal because integration in a coordinate appearing on one side but not the other gives zero. Thus (1) is an isometry by linearity and Fubini; it identifies the entire pure degree-J symmetric subspace. Its dimension is
\[
                   D_g=\binom{d_g+J-1}{J}.
\]
Averaging the last ell coordinates of (1) retains only \(S=[J]\), with factor \(\binom{M}{J}^{-1/2}\).

Put \(S=\bigotimes_{g\in\mathcal B} S_g\), with orthogonal projection \(P_S\), dimension \(D_S=\prod_gD_g\), and \(G=|\mathcal B|\). At zero frequency the raw term copies all first J labels and independently integrates the final ell labels of source and target. Its symmetric compression is therefore
\[
             P_S T_{\rm raw}(0) P_S
                          =\lambda\, I_S,\qquad
                    \lambda=\binom{J+\ell}{\ell}^{-G}.         \tag{2}
\]
This holds for the entire high-dimensional subspace, not merely one special symmetric test. In particular it uses the original true reciprocal-law orthogonality and does not require the prime measures to be uniform.

## 2. Most general coupled comparison allowed by the bound

Consider a nonraw comparison pattern \(\nu\) that frees \(c_{\nu,g}\ge0\) of the first J shared coordinates of group g, with \(\sum_g c_{\nu,g}\ge1\). It retains the original copy relation on the other \(J-c_{\nu,g}\) shared labels. All unshared source and target coordinates have their original independent product prime laws before application of the coefficient. Auxiliary free draws are integrated with the genuine source reciprocal laws; at zero frequency the displacement and Mellin phases are 1.

Allow an arbitrary coefficient depending **jointly on both freed endpoint variables** and on the shared tuple and the auxiliary values. In particular there need not be an absent source freed coordinate, so the exact null-vector argument of the asymmetric lower need not apply. We do not require the source comparison product \(K_A(D_A,X_A)K_B(D_B,X_B)\), and may even permit the coefficient to depend on both sets of the final ell slots. All that is retained in this generalized design is the actual shared-coordinate copying and the independent source/target sampling of the other coordinates, as in the source ideal operator. The group laws themselves do not change.

For a fixed actual shared tuple u, integrate the auxiliary law at zero frequency. This gives an effective free-coordinate kernel \(K_{\nu,u}(x,y)\) and its integral operator \(T_{\nu,u}\) between the corresponding free-coordinate product probability spaces. The same argument applies if support restrictions (e.g. a free/active ban) are inserted, but its cost bound must concern the resulting **actual** kernel. Let
\[
                          N_\nu=\prod_g n_g^{J-c_{\nu,g}} .
\]
There are exactly \(N_\nu\) ordered possibilities for the shared tuple in the original unrestricted ideal space. By fixing u the whole unsymmetrized comparison operator decomposes into a direct sum of these free-response operators. The actual shared measures are generally nonuniform, but on each finite block the constant weight of u is a scalar Hilbert-space rescaling and does not change that block's singular values. Therefore if there is a uniform conditional nuclear/trace norm bound
\[
                       \|T_{\nu,u}\|_{S_1}\le C_\nu
                                \quad\text{for every }u,      \tag{3}
\]
then
\[
                             \|T_\nu\|_{S_1}\le N_\nu C_\nu .
                                                               \tag{4}
\]
Composing on either side with the original symmetrization projections cannot increase the trace norm. The same applies to compression onto S.

For example, any actual paired separated representation
\[
 K_{\nu,u}(x,y)=\int a_{\nu,u,t}(x)\,
                          \overline{b_{\nu,u,t}(y)}\,d\lambda_{\nu,u}(t)
\]
has the bound (3) with
\[
 C_\nu\ge \sup_u\int \|a_{\nu,u,t}\|_{L^2}\,
                         \|b_{\nu,u,t}\|_{L^2}\,|d\lambda_{\nu,u}(t)| .
                                                               \tag{5}
\]
Averaging a representation over independent auxiliary draws just adds their true probabilities in this cost. Formula (5) follows by the trace norm of a rank-one operator and the triangle inequality; it covers continuous normalized Fourier decompositions as well as finite-rank decompositions. In particular a representation of small separated cost cannot evade (3) merely by having infinitely many Fourier terms. If a designer can retain useful cancellation despite a genuinely enormous nuclear cost, the present lower does not rule out that *different* approach.

## 3. Necessary exponential cost for a uniform ideal cancellation

Write \(T=T_{\rm raw}+\sum_\nu T_\nu\), with any desired signs embedded in \(T_\nu\). If the new uniform ideal comparison succeeds in making \(\|T(0)\|\le\lambda/2\), take traces on S in (2):
\[
 \begin{split}
   \lambda D_S/2
       &\le \left|\sum_\nu \operatorname{tr}(P_ST_\nu P_S)\right|\\
       &\le\sum_\nu \|P_ST_\nu P_S\|_{S_1}
        \le\sum_\nu N_\nu C_\nu .
 \end{split}
\]
Here \(|\operatorname{tr}(P_STP_S)|\le D_S\|T(0)\|\); the other inequalities are the trace norm and (4). Therefore every such comparison must satisfy
\[
         \boxed{\displaystyle
              \sum_\nu C_\nu\ \ge\
                 \frac{\lambda D_S}{2\max_\nu N_\nu}.}        \tag{6}
\]
No restriction on whether the freed source and target tests share an exact label, depend on each other, or use signs has been used. Formula (6) is a dimension/trace necessary condition, in contrast to the earlier exact null-vector test for the asymmetric family.

To evaluate it in the actual moving graph ranges R90/R91, note that the genuine group harmonic masses satisfy \(V_g\ge v_->0\) and all group primes are at least \(\exp(L^{c_g})\), where now c_g denotes the fixed lower big-prime exponent. Hence
\(n_{\min}=\min_g n_g \ge v_-\exp(L^{c_g})\)
by a simple reciprocal sum upper per atom. Also
\[
 \frac{D_S}{N_\nu}
       \ge \frac{\prod_g n_g^{c_{\nu,g}}}{(J!)^G}
                 \prod_g(1-1/n_g)^J
       \ge \frac{n_{\min}}{(J!)^G}(1-o(1)).
\]
The actual source moving choices have G=O(H), \(J=L^{3\omega+o(1)}\), \(\ell=L^\beta\) or fixed, with \(3\omega<a<c_g\), \(\beta<c_g\). Thus
\(\log((J!)^G)=O(J\log J\,H)=o(L^{c_g})\),
\(\log\lambda^{-1}=O(\ell H\log(J+\ell))=o(L^{c_g})\),
and the product correction tends to one. It follows from (6) that
\[
                \boxed{\displaystyle
                 \sum_\nu C_\nu
                    \ge\exp\big((1-o(1))L^{c_g}\big).}        \tag{7}
\]
The old moving comparison family has separated log costs only \(O(m\log m\,H)=L^{\omega+o(1)}=o(L^{c_g})\). Hence **even a genuinely symmetric coupling of both freed endpoint tests of that cost class cannot remove the high-degree uniform ideal lower**.

This shows why simply replacing the old asymmetric kernel by a low-rank character frame for both endpoint products is insufficient. To reproduce the identity for an arbitrary function of a genuine finite prime label in a probability space, the exact equality kernel is \({\bf1}_{x=y}/\mu_g(x)\), not just the unweighted equality indicator. Its nuclear trace is the full number of possible prime labels, of exponential size here. A normalized additive equality Fourier integral by itself supplies the indicator, not the required reciprocal probability. A designer may exploit cancellation peculiar to actual endpoint tests to avoid reproducing the identity on the entire space; (7) is a barrier only to uniform reproduction at low separated cost.

## 4. Pointwise bounded symmetric kernels in the usual last-slot-independent design

A stronger conclusion is available if the replacement coefficient remains independent of the final ell source and target unshared slots, as in the original graph comparisons. No separation or finite-rank assumption is needed in this subcase: coupling every freed first-J source and target variable is still allowed.

After averaging the final ell coordinates in (1), compression onto S has the common factor \(\lambda\) of (2) multiplying the free/shared first-J comparison operator. On a shared-tuple block the free source and target coordinate spaces have equal finite dimension
\[
                       N_{\rm free,\nu}=\prod_g n_g^{c_{\nu,g}} .
\]
A pointwise bound \(H_\nu\) on the effective free kernel gives normalized Hilbert-Schmidt norm at most \(H_\nu\), because the two free-coordinate laws are probability measures. Its nuclear norm is consequently at most \(H_\nu\sqrt{N_{\rm free,\nu}}\) by Cauchy over singular values. This covers full-rank kernels. Summing over shared tuples and applying the common compression factor gives
\[
   \|P_ST_\nu P_S\|_{S_1}
                      \le \lambda N_\nu H_\nu
                                      \sqrt{N_{\rm free,\nu}} .
\]
If \(\|T(0)\|\le\lambda/2\), cancel \(\lambda\) from the trace argument to deduce
\[
 \sum_\nu H_\nu\ge
       \frac{D_S}{2\max_\nu
                         N_\nu\sqrt{N_{\rm free,\nu}}}
       \ge \exp\big((\tfrac12-o(1))L^{c_g}\big).              \tag{8}
\]
An absolute supremum of the original coefficient before auxiliary integration is also a pointwise bound on the effective kernel, so (8) directly contradicts the original small pattern-supremum budget for this generalized bounded design. It does not need any assumption that a coupled kernel has small rank. The last-slot-independence hypothesis here is essential; if arbitrary final slots are coupled as well, (7) remains available for a nuclear/paired-separation cost but (8) as stated is not claimed.

## 5. Actual arithmetic relevance and scope

An enlargement coupling both freed endpoint labels can make the earlier asymmetric *null-vector* test nonzero, but the entire high-dimensional subspace remains in the true ideal space. With ordinary copied shared labels and a low-cost separated comparison, it is impossible to approximate its raw scalar uniformly. In particular, a proposed new kernel should be checked for (7) before trying to integrate its physical shifts against the same actual two endpoint factors. Simply paying exponential reciprocal-label weights in its absolute comparison cost would exceed the original free-product bilinear/CRT error budget; that would require a new signed analysis rather than the old separated proof.

The lower is solely at the ideal level on all symmetric tuple functions. The actual marked invariant core is a particular arithmetic sequence, not an arbitrary function on this high-dimensional symmetric pure-degree-J space. A proved **actual-specific projection** with a small overlap with that subspace, or a new comparison design changing the copying/conditioning structure (with its own exact physical identity), could pass this necessary test. No such projection or new physical equality is furnished here. In particular the R90/R91 positive rough-neighbor results are not contradicted, and no conclusion about the final twin-prime conjecture follows from this uniform ideal barrier.

