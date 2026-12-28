# A conditional bounded high-energy test vector under all prescribed log-scale discrepancies

R38. This note tests the logical boundary of the remaining projection problem on the actual R35–37 weighted matrix. It uses the real allocation support and derives the needed weighted leverage from it. Its high-energy vector, when the stated dimension premise holds, is an artificial bounded arithmetic test vector. **It is not a counterexample involving the true prime/rough discrepancy \(\alpha\)**, and the dimension premise is not currently proved. The purpose is to quantify why a finite collection of log-height discrepancy tests can be insufficient, and what additional information is needed after the actual low-conductor removal.

## 1. Actual weighted high operator and local leverage

Use the natural normalized W̃ of R36–37: \(c_{d,e}=B_e(de)^{-1}(d/\varphi(d))^C\), \(\widetilde W_c=W_c/\sqrt{c_{d,e}}\) on the actual R-rough row labels, with the true prime n cohort. Let
\[
  T_* = UV H_Q H_P^2/L^{2k},\qquad k=2\text{ or }3,
\]
with the compatible rough mask when k=3. Work in the strict power-slack triangle-saving range of R32, \(S=x^\varepsilon,\ U\ge V^{3/2}(DS)^{9/2}x^{\epsilon_0}\), and use the R35 low-band cut with \(\kappa\) sufficiently small after the triangle margin, \(\kappa<\varepsilon/4\). All fixed log powers are paid after the geometry is fixed.

Put \(G_w=\sum_d(\widetilde W_d\widetilde W_d^*
 -\operatorname{diag}(\widetilde W_d\widetilde W_d^*))\) and use the original separate class compression \(H_w=\sum_d(I-C_d)G_{w,d}(I-C_d)\). For a test vector supported on the R-rough positions, compress once more onto that actual coordinate space, obtaining \(H_R=P_R H_w P_R\) acting on that space. Its quadratic form on such a test is unchanged. The raw \(G_w\) is already zero away from this support. The matrices are real Hermitian (use the physical real weights before any conductor decomposition). The earlier norm and negative-spectrum bounds give
\[
  \|H_R\|\ll T_*,\qquad H_R\ge-\mu_w I,\qquad
          \mu_w\ll (x^\kappa/S) T_* L^C .
\]
Fix a high threshold \(t=T_* L^{-A_0}\) with fixed \(A_0>0\), and let \(P\) be the spectral projection of \(H_R\) above t, with rank r. The earlier fourth/cubic estimates gave an upper bound \(r\ll (U/V)x^{2\kappa}S^{-2}L^C\) in this setting. We will not assume a corresponding lower bound except explicitly in the conditional result.

There is a local weighted analogue of R32's leverage bound. As proved in R35–36, the actual inverse-weight bound and column bound are
\[
 \frac{|W_{m,c}|}{c_{d,e}}\ll R_*:=(U/S)x^\kappa L^C,
 \qquad \sum_m |W_{m,c}|/c_{d,e}\ll UH_P/L^k .
\]
The actual across-d common n for each distinct row pair gives
\[
 |(G_w)_{mm'}|\ll R_* L^C\tau(mn+2).
\]
Use this entrywise bound times the same absolute weighted product sum and sum over the other row at fixed m. The weighted column estimate, actual branch partition and divisor count then give
\[
 \|G_w\mathrm e_m\|^2
 \ll R_* U L^C\sum_{n\asymp V}\tau(mn+2)^2
 \ll U^2V x^\kappa S^{-1}L^C .                               \tag{1}
\]
Here the last inequality is the same uniform Shiu progression estimate as in R32's physical leverage proof: m is odd, mn+2 runs in residue 2 mod m, and the modulus has a fixed power gap below x; the fixed divisor moment is \(\ll V L^C\). This estimates only actual retained rows.

For the class-correction \(F=G_w-H_w\), the original d-block row sums are \(\ll T_* d^{-1}(d/\varphi(d))^C\). The class of a unit row contains \(\asymp U/d\) full-dyad coordinates. Exactly as in R32 this yields
\[
     \|P_R F P_R\mathrm e_m\|\ll T_*\sqrt{D/U}\,L^C .
\]
It is power-small relative to the square-root bound in (1) in the stated strict range. Thus
\[
          P_{mm}\le t^{-2}\|H_R\mathrm e_m\|^2
                 \ll \frac{x^\kappa}{VS} L^C .              \tag{2}
\]

For most rows a stronger cubic leverage bound holds. The weighted absolute triangle-product sum is at most
\(R_*^3 U V^2 x^{-c_1}\), by the actual vertex-tuple count and the weighted entry bound, with fixed \(c_1>0\) (decrease it to absorb subpower factors). Thus outside a bad row set \(\mathcal B\) of size
\[
             |\mathcal B|\ll U x^{-c_1/2}
\]
the rooted absolute triangle sum of \(G_w\) is \(O(R_*^3 V^2x^{-c_1/2})\). The same local cube correction as in R32 applies after \(P_R\) restriction: telescope the difference of cubes, use (1) and the correction row bound for the first and last terms; for the middle term use
\(\|C_d v\|\ll\sqrt{d/U}\|v\|_1\) and the absolute row norms \(\ll T_*\) times log powers. It follows that
\[
 |(H_R^3-G_w^3)_{mm}|
 \ll T_*^2\,(U\sqrt{V/S}x^{\kappa/2})\sqrt{D/U}\,L^C
                +T_*^3(D/U)L^C .
\]
Relative to \(\mu_w\) times the row-squared upper bound in (1), these are smaller by the power factors
\(\sqrt{VD/U}S^{3/2}x^{-3\kappa/2}\) and \((VD/U)S^2 x^{-2\kappa}\), up to fixed log powers. They are power-small in the actual strict range. The good-root triangle term divided by that same upper scale is \(x^{\kappa-c_1/2}/S\) times logs; choose the low-band cut with \(\kappa<c_1/2\). Negative-spectrum compensation at the single coordinate now gives
\[
 \begin{split}
 t^3 P_{mm}
 &\le |(H_R^3)_{mm}|+
                            \mu_w(H_R^2)_{mm}\\
 &\ll U^3 V^2 x^{2\kappa} S^{-2} L^C ,
 \end{split}
\]
so, with another fixed log exponent,
\[
 \boxed{\quad P_{mm}\ll\ell_g:=\frac{x^{2\kappa}}{VS^2}L^C
             \quad(m\notin\mathcal B),\qquad
        P_{mm}\ll\ell_b:=\frac{x^\kappa}{VS}L^C
             \quad(m\in\mathcal B).\quad}                    \tag{3}
\]
All of these are bounds on the same actual weighted matrix and its physical coordinates. The small \(x^\kappa\) factors from the true inverse column-weight estimate have not been dropped. No claim about a generic residual dense matrix's leverage is made here.

## 2. A finite collection of prescribed log-scale tests

Fix arbitrary positive log precision exponents B,A. Take all characters modulo q≤L^B (with unit-zero convention), and subdivide the full m dyad into cells of integer width at most \(U L^{-P_0}+1\), with fixed \(P_0>A+B+2\). Impose on a real vector z on the actual R-rough coordinates the linear conditions
\[
                  \sum_{m\ {\rm in\ cell}} z_m\chi(m)=0
\]
for every such cell and every such character, taking real and imaginary parts. This is at most \(M\ll L^{P_0+2B}\) real constraints. The family could instead consist of any specified polylogarithmic number of tests, with the same argument. We extend vectors by zero on non-rough rows. These are exactly cell tests strong enough for the usual prescribed log-scale reciprocal interval discrepancy; they are not the full polynomial-conductor GRH assertions used elsewhere.

If \(E_0=\operatorname{Ran}P\cap\ker(\text{these tests})\), then
\[
                           r_0:=\dim E_0\ge r-M .            \tag{4}
\]
An optional second spectral constraint to remove the actual low components is treated in §4 below; its dimension is simply subtracted as well.

## 3. A bounded test in the high space, conditional on its actual dimension

Here is the underlying elementary concentration argument, written to specify the necessary dimension and leverage hypotheses. Let \(P_0\) be the orthogonal projector onto \(E_0\), of positive dimension r0. Use a real orthonormal basis \(u_1,\ldots,u_{r_0}\) of this particular subspace. Choose independent random signs \(\epsilon_j\) and put \(v=r_0^{-1/2}\sum_j\epsilon_j u_j\). It is exactly a unit vector in \(E_0\). At each coordinate its sum of squares of sign coefficients is \(P_{0,mm}/r_0\le P_{mm}/r_0\). The elementary sign tail bound (exponential Markov, \(\cosh t\le e^{t^2/2}\)) and a union bound show with probability at least \(3/4\) that
\[
             |v_m|\ll\sqrt{\ell_g\,L/r_0}
                          \qquad(m\notin\mathcal B).
\]
Also
\[
 \mathbb E\|\mathbf1_\mathcal B v\|^2
 =r_0^{-1}\operatorname{Tr}(\mathbf1_\mathcal B P_0)
 \le r_0^{-1}\sum_{m\in\mathcal B}P_{mm}
 \ll |\mathcal B|\ell_b/r_0.
\]
By Markov there exists a single choice with the displayed coordinate bound and \(\|\mathbf1_\mathcal B v\|^2\ll\eta\), where \(\eta=|\mathcal B|\ell_b/r_0\) (zero if the sum is zero). This is only a probabilistic existence proof for a bounded test vector, not a randomization of any actual rows, weights or prime history.

Scale and truncate on the bad rows:
\[
  a^2=\min\{c\, r_0/(\ell_g L),\, U/L\},\qquad
  z=a\,\mathbf1_{\mathcal B^c}v ,
\]
where c is a sufficiently small fixed positive constant. Then \(\|z\|_\infty\le1,\ \|z\|_2^2=a^2(1-O(\eta))\), and \(\|Pz\|^2\ge a^2(1-O(\sqrt\eta))\). The upper scale \(U/L\) keeps even the genuine proxy's norm upper bound. By the operator bound, the quadratic energy lost in truncation is at most \(O(a^2T_*(\sqrt\eta+\eta))\), while the initial vector had energy at least \(a^2t\). Thus if \(\eta\ll L^{-2A_0}\) with sufficient margin,
\[
                          z^*H_R z\ge \tfrac12 a^2 t .      \tag{5}
\]
The bad-row deletion changes the cell tests by the erased vector \(a\mathbf1_\mathcal B v\), of \(\ell^1\) norm at most \(a\sqrt{|\mathcal B|\,O(\eta)}\). If \(\eta\) is power-small this is power-small relative to U. To get the prescribed reciprocal discrepancy on an arbitrary interval, use the cell cancellation for the untruncated vector: on each full cell subtract the constant value of \(m^{-1+it}\) at one point, using the bounded truncated vector and paying its variation \(O((1+|t|)L^{-P_0}/U)\) per unit. The residual constant parts are bounded by the erased \(\ell^1\) norm divided by U. At most two incomplete cells cost \(O(L^{-P_0}+U^{-1})\). Thus uniformly in q≤L^B, \(|t|\le L^B\) and the interval,
\[
 \left|\sum_{m\ {\rm in\ interval}}
                      z_m\chi(m)m^{-1+it}\right|
 \ll (1+|t|)L^{-P_0}
       + a\sqrt{|\mathcal B|\,O(\eta)}/U+O(U^{-1})
 \ll L^{-A}.                                                \tag{6}
\]
This uses exact log tests before truncation, not any prime distribution of z.

In our actual weighted setting a transparent sufficient **conditional dimension premise** is
\[
 r_0\gg (U/V)x^{2\kappa} S^{-2} L^{-B_0}                    \tag{7}
\]
for fixed \(B_0\), i.e. the remaining dimension is within a fixed log factor of the currently proved weighted rank upper (up to its fixed log constants). Assume it exceeds the imposed number M adequately; nothing in the rank upper proves this. By (3),
\[
       \eta\ll S x^{-\kappa-c_1/2} L^{C+B_0},
            \qquad a^2\gg U L^{-C-B_0-1}.
\]
Choose the fixed polynomial slack sufficiently small relative to the actual triangle margin (e.g. \(\varepsilon<c_1/4\) with the low cut already chosen sufficiently small). Then \(\eta\) is power-small. Equations (5)–(6) give a bounded test of norm at most the actual \(U/L\) scale, on the genuine rough support, satisfying every prescribed log-scale interval discrepancy but with
\[
                \|Pz\|^2\gg U L^{-C-B_0-1},\qquad
                z^*H_R z\gg UT_* L^{-A_0-C-B_0-1}.
\]
In particular an arbitrary-log projection estimate cannot follow from those log tests **alone** in the conditional rank regime (7). More generally the relevant quantitative boundary is \(r_0/\ell_g\) and the exceptional leverage sum \(r_0^{-1}\sum_{m\in\mathcal B}P_{mm}\); they need not attain the displayed rank-upper scale. If the true rank is small enough that the proposed constraints span its entire high space, this construction says nothing. It is not a lower bound for the actual rank.

## 4. What can legitimately be said after low and intermediate removal

The R37 intermediate deletion is operator-small on the same weighted matrix at any required log precision. Thus (5) survives removing those components, choosing that precision after \(A_0\). The R37 **low** deletion is different: its arbitrarily-log-small bound is tested on the prescribed true \(\alpha\) and uses its GRH polynomial-conductor and polynomial-height estimates. A synthetic z satisfying (6) does not automatically satisfy those stronger assertions. We must not infer that the low part of z is small simply because it satisfies all specified log tests.

There is a rigorous stronger conditional result even for the fully kept high residual. Let \(W_{L,d}=\widetilde W_{\le T,d}\) be the exact low-conductor matrix in R37 (one may take T=V in the strict triangle regime). On the common R-rough space define the PSD low energy
\[
                       L_0=P_R\sum_d Q_d W_{L,d}W_{L,d}^*Q_dP_R,
                       \quad Q_d=I-C_d .
\]
Its trace is \(\ll UVTS L^C\) by the weighted low trace theorem, and \(\|L_0\|\ll T_* L^C\) by its weighted low operator upper bound. Set
\[
                          \lambda_0=T_*L^{-2A_0-B_1}
\]
with \(B_1\) sufficiently large. The projection onto low-energy eigenvalues of \(L_0\) at least \(\lambda_0\) has rank \(\ll TS L^{C+2A_0+B_1}\) by the trace bound. Add the orthogonal complement of that projection to the definition of \(E_0\) in (4). Its dimension now is at least
\[
             r_0\ge r-M-O(TS L^{C+2A_0+B_1}).
\]
If this remaining dimension satisfies the conditional premise (7), all of §3 applies. Before truncation \(v^*L_0 v\le\lambda_0\). The bad-row deletion error remains power-small after applying \(L_0^{1/2}\) because \(\|L_0\|\ll T_* L^C\). Therefore the actual squared low pairing of z is \(O(a^2\lambda_0)\) up to power-small errors. Comparing column-space squared norms, its mixed Gram error is \(O(a^2\sqrt{T_*\lambda_0})=O(a^2 t L^{-B_1/2})\). The diagonal deletion error is also negligible: the R37 trace bounds \(\sum_d\|\widetilde W_d\|_{\rm F}^2\ll U^2 V/S\,L^C\), \(\sum_d\|W_{L,d}\|_{\rm F}^2\ll UVTS L^C\), and the bounded \(Q_d z\) give cross diagonal error \(O(UV\sqrt{UT}\,L^C)\). Relative to \(a^2t\gg U T_* L^{-C'}\) from (7) this saves a fixed power because \(T\le V\ll U\). Removing the intermediate block as well is harmless: its norm error is arbitrarily log-small, and when combined with the low block one may use the same log-bounded low operator estimate to control their mixed cross term. It does not require a new rank estimate on the resulting dense matrix.

Therefore under this **stronger dimension premise** the actual fully retained high-conductor quadratic form also has a bounded synthetic rough-support test satisfying all log discrepancies (6) but with energy \(\gg U T_* L^{-C'}\). For T=V the additional rank cost is \(VS\) times log powers. Comparing with the conditional rank scale (7), this can be much smaller in the stronger extreme-unbalanced regime \(U\gg V^2 S^3\) with a fixed power margin, but need not be smaller in the widened triangle region \(v>1/3\). No such dimension assertion is currently proved on the actual matrix, and no construction of this kind is claimed in that broader region without the premise.

**Conclusion.** The available actual weighted leverage and a sufficiently populated high eigenspace would admit bounded rough-support discrepancy tests with substantial high energy even under all prescribed log-scale character/cell constraints; with additional room in the eigenspace this is true even after the exact low and intermediate removals. The precise conditional dependence is (3),(4),(7) and, for the fully kept residual, the \(TS\) low-trace rank cost. These are not counterexamples involving the true prime vector \(\alpha\): its two-valued cell structure, prime arithmetic and polynomial-conductor estimates are additional information absent from the constructed z. Nor does the current upper rank bound imply the required lower dimension premise. A genuine proof for \(\alpha\) must exploit that additional arithmetic (or show a sufficiently different actual high-space structure), rather than infer projection merely from log discrepancies plus a small rank.

