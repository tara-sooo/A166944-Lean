# Weighted primitive-conductor removal at the natural physical scale

R37, continuing the exact branch-aware normalization of R35–36 and the actual primitive-column estimates of R34–36. This retains the full unseparated allocation weights. The crucial point is to estimate the **normalized AP Fourier coefficients of the reweighted columns by Parseval**, rather than pay their pointwise inverse-weight bound. The result removes the same intermediate conductor range up to fixed log factors at the natural weighted scale, without a fixed-power loss from the low-band cutoff.

## 1. One physical matrix, one exact right weight

Use the genuine R36 row, column and branch harmonic profiles with n a true prime and the compatible fixed-power rough support of m. Let UV≍x, L=log x, d≍D, E=U/(DS), with S a fixed positive power of x as in the physical allocation. Put
\[
 c_{d,e}=\frac{B_e}{de}\left(\frac d{\varphi(d)}\right)^C,
 \qquad \widetilde W_{d;m,(e,n)}=
                W_{d;m,(e,n)}/\sqrt{c_{d,e}} .
\]
If \(B_e=0\), the actual column is zero by the R35 branch-aware estimate; omit it. The fixed exponent C is sufficiently large for the actual R36 column sieve. All branch, parity, group and cutoff weights remain in \(W\), not in an independently changed coefficient. The genuine row and column estimates of R36, with k=2, or k=3 for the additional actual second-neighbor rough restriction, are
\[
 \sum_m |W_{d;m,(e,n)}|
       \ll (U H_P/L^k)c_{d,e},\qquad
 \sum_{e,n}|W_{d;m,(e,n)}|
       \ll (V H_Q H_P/L^k)\,d^{-1}(d/\varphi(d))^C .
\]
In the k=3 case the rough restriction and the positive mask must of course be compatible; infeasible columns are zero. Define the natural Gram scale
\[
                          T_*=\frac{x H_Q H_P^2}{L^{2k}}.
\]
The absolute Schur test on \(\widetilde W_d\widetilde W_d^*\), using the first inequality to cancel c, gives
\[
 \|\widetilde W_d\|^2\ll T_*\,d^{-1}(d/\varphi(d))^C,
 \qquad \sum_d\|\widetilde W_d\|^2\ll T_* .                   \tag{1}
\]
Recall \(H_Q=L^{O(1)}\) with a fixed inverse-log lower bound and \(1\le H_P\le L^C\). Constants may depend on the fixed geometry and the fixed low-band cut, but none below have a positive power of S hidden in them.

If needed use the R34 physical trim \(\tau(mn+2)\le L^{C_{\rm trim}}\) on actual entries: its deleted **original signed bilinear** mass is arbitrarily logarithmically small, by fixed divisor moments and the branch partition. Choose its accuracy relative to the natural main scale (also x times fixed log powers). We use the original c on the retained matrix, so all positive row/column estimates are still valid. This is not an operator-smallness claim about the trimmed raw entries. It ensures \(\tau(q)\) is log-bounded on every nonempty column, because \(q=2ed\), \(\tau(e)\) is log-bounded from the actual slot count, and \(d\mid mn+2\). The true R-rough support of m is retained and q is R-smooth, as required in the exact character expansion.

## 2. Weighted AP interpolation: no \(x^\kappa\) loss

Each actual column has support on one unit AP modulo \(q=2ed\). Use the R34 discrete interpolation on **all** grid points of that AP in the common m interval, including absent actual points with zero values. There are \(S_c=U/q+O(1)\) such grid points, where
\[
                 c_0 S\le S_c\ll S L^{C_s}
\]
for an absolute \(c_0>0\) and large x, since \(q\ll U/S\). This is the grid length, not the cardinality of its nonzero support. Let \(\widetilde b_{c,\ell}\) be the exact normalized discrete Fourier coefficients interpolating \(\widetilde W_c\) on this grid. Parseval gives
\[
 \begin{split}
 \sum_{\ell<S_c}|\widetilde b_{c,\ell}|^2
 &= S_c^{-1}\sum_{\text{AP grid }m}
                  |W_{m,c}|^2/c_{d,e}\\
 &\le \frac{L^{C_A}}{S_c c_{d,e}}
                        \sum_m |W_{m,c}|\\
 &\ll \frac{U}{S}\frac{H_P}{L^k}L^{C_A}
       \ll \frac US L^C. 
 \end{split}                                                \tag{2}
\]
Here \(|W|\le L^{C_A}\) is the original pointwise candidate bound, independent of the allocation slack; the column harmonic bound in §1 cancels the possibly tiny c **exactly**. The earlier pointwise bound \(|W|/c\ll (U/S)x^\kappa L^C\) remains valid and useful elsewhere, but is not the right estimate for (2). In particular there is no \(x^\kappa\) loss in these conductor coefficient norms.

The same common Taylor interpolation as R34–35 now has
\[
            \sum_{\ell,j}|\widetilde B_{c,\ell,j}|^2
                          \ll (U/S)L^C,\qquad M\ll S L^C .
\]
Indeed the Taylor correction factor has bounded squared coefficient sum; its offsets from integer frequencies are still O(1). Increase the fixed multiple of \(L/\log L\) in the Taylor degree to absorb the polynomial amplitude in (2) and the polynomial number of rows/columns. The resulting operator error can still be made smaller than any prescribed fixed inverse power of x. The exact primitive-character decomposition on the R-rough rows is the same as before, with only the scalar column weights changed. In particular unit masks are not dropped on nonunit rows by this interpolation.

## 3. The full intermediate-conductor cutoff, with the same natural weights

We reproduce the relevant coefficient normalization from the actual high-conductor and full-pairwise-spacing arguments of R34–36, now using (2). For fixed d and primitive f>V, let \(s=(f,d)\). This is the actual type; since d is squarefree and \((e,d)=1\), \((s,f/s)=1\). At that fixed d and n there are \(O(Es/f)\) eligible e with \(f\mid q\). The coefficient vector of the unit-character component is the vector \(\widetilde B_{c,\ell,j}/\varphi(q)\) times the actual unit character at \(c_s^{-1}n\), where \(c_s\equiv-2\bmod s,\ c_s\equiv1\bmod f/s\). Thus
\[
 \sum_{c:\ d,n,\ f\mid q}
       \frac{\sum_{\ell,j}|\widetilde B_{c,\ell,j}|^2}{\varphi(q)^2}
   \ll \frac{E s}{f}\frac US\frac{S^2}{U^2} L^C
   =\frac{s}{D f}L^C .
\]
The distinct n labels are distinct residue classes on f>V for each fixed type. Complete character orthogonality, and Cauchy on the actual columns, give the squared coefficient-map bound \((s/D)L^C\). Stacking over conductors of this same type costs only the log-bounded number of eligible divisors of an actual column modulus, not the number of conductor values.

At fixed d and type \(s\), take **all** actual conductors \(V<f\le F_0\). Their pairwise lcm is at most \(F_0^2/s\). The joint additive-modulation synthesis bound of R35–36 applies without any change to the coefficient weight: its squared norm is \(O((U+F_0^2 M/s)L^C)\), \(M\ll S L^C\). Thus the corresponding weighted component matrix has
\[
       \|\widetilde W_{\text{type }s,d}\|^2
                      \ll (Us/D+F_0^2 M/D)L^C .
\]
Summing the type components at the same actual column costs only its divisor log power, and \(\sum_{s\mid d}s\ll d L^C\). Summing d now gives the exact weighted analogue of the R36 full interval estimate:
\[
 \boxed{\quad \sum_{d\asymp D}
       \|\widetilde W_{(V,F_0],d}\|^2
                       \ll (UD+F_0^2 S)L^C .\quad}           \tag{3}
\]
Return from the common Taylor approximation to the exact components with its power-small error. No row disjointness has been asserted for these dense primitive components.

Since \(D\ll V\) by a fixed power, and \(T_*\) is UV times fixed log factors, (3) is an arbitrarily-log-small part of \(T_*\) when
\[
                   \boxed{F_0\le\sqrt{UV/S}/L^{B}}          \tag{4}
\]
for sufficiently large fixed B after the desired accuracy. There is **no smaller fixed-power cutoff** forced by the low-band cutoff \(\kappa\). If instead one used only the pointwise R35 inverse-weight bound \(|W|/c\le(U/S)x^\kappa L^C\), the coefficient map would unnecessarily lose \(x^\kappa\), and (4) would indeed lose \(x^{\kappa/2}\). Exact normalized AP Parseval in (2) removes that loss.

Let \(Z_d=\widetilde W_{(V,F_0],d}\) be those exact components and \(\widetilde W'_d=\widetilde W_d-Z_d\). The physical Gram correction satisfies
\[
 \sum_d\|\widetilde W_d\widetilde W_d^*
                  -\widetilde W'_d\widetilde W_d^{\prime *}\|
 \le 2\sqrt{\sum_d\|\widetilde W_d\|^2
                     \sum_d\|Z_d\|^2}+\sum_d\|Z_d\|^2
 \ll_A T_* L^{-A}
\]
by (1) and (3)–(4), with B chosen accordingly. Removing the diagonal costs at most the same norm again, and the separate original class compression \(Q_d=I-C_d\) is contractive. Thus the actual separately compressed weighted Hermitian matrix has this same operator-small change. This is a result about the original weighted matrix and its prescribed components, not a projection assumption.

The same normalization also gives for a specified complementary-divisor block \(b=q/f\) the weighted analogue of R36's bound: \(\sum_d\|\widetilde W^{[b]}_d\|^2\ll (UD/b+U^2/(S b^3))L^C\). Its natural ratios to \(T_*\) are \(D/(Vb)\) and \(U/(VS b^3)\), up to logs. The complementary-block estimates can therefore retain their existing cutoff powers under this weight as well.

## 4. The low conductors: actual tested energy, principal contribution, and trace

This paragraph uses the R31 fixed-power proxy and its stated Dirichlet GRH Mellin/character input, together with the common-phase Bessel estimate of R33. It does not apply that analytic input to an arbitrary high spectral subspace.

Let T≤V be a low-conductor cutoff. For fixed d,e, write the exact weighted AP expansion of the preceding section. The unit-character component of \(\langle\alpha,\widetilde W_{\le T,c}\rangle\) is \(1/\varphi(q)\) times a common character polynomial in the true n label, with coefficient grids \(A_{\chi,\ell}=\langle\alpha,\chi(m)e(\lambda_\ell t)\rangle\) independent of n for each of the two possible AP grid lengths. Cauchy over the phase indices uses exactly the coefficient bound (2); thus the R33 energy proof multiplies its estimates by at most \((U/S)L^C\), not by an inverse minimal column weight.

For clarity, its nonprincipal grid energy is \(US L^C\) by the actual log-sharp GRH Mellin-Bessel bound; its principal energy is \(US L^C+U^2 L^{-A'}\), using the large-height damping and the independently chosen low-height exact-cell precision. The true-prime n Gram is bounded by \(V+N_T(q)\sqrt V L^C\), alternatively by \(\varphi(q)\) through enlargement to complete unit residues; \(N_T(q)\le T L^C,\ \varphi(q)^{-1}\ll S L^C/U\), and there are \(O(U/S)\) actual (d,e) pairs. Substituting the weighted coefficient factor gives
\[
 \boxed{\begin{split}
 \sum_{d,e,n}
   |\langle\alpha,\widetilde W_{\le T,(d,e,n)}\rangle|^2
 \ll_A {}& U^2 V L^{-A}+ UVS L^C\\
         &+L^C\min\{US(TV+T^2\sqrt V),\, U^2 T\}.
 \end{split}}                                               \tag{5}
\]
This is at the natural tested scale \(U T_*=U^2V\) times known log factors. In particular \(T\le V/L^B\) permits arbitrary fixed log saving; one may also use the other R33 branch \(\sqrt{U/S}\,V^{1/4}/L^B\) when its independent margins hold. The principal \(UVS\) term is power-small since \(S/U\) is power-small. No arbitrary-log principal saving has been asserted pointwise at all intermediate Mellin heights; (5) uses the integrated grid energy. The nonprincipal exponents are independent of the cell precision by R31's bounded variation of its actual proxy coefficient.

Here is the trace normalization needed for the diagonal subtraction. On one complete unit-character period, the exact squared norm of the truncated AP indicator is \(N_T(q)/\varphi(q)\), using the induced characters mod q. To enlarge the interval for this estimate one retains these induced characters' zero values at nonunits, not a fictitious primitive extension there. The weighted interpolant has squared sup norm \(\le S_c\sum|\widetilde b|^2\ll U L^C\). There are \(O(1+U/q)\ll S L^C\) periods. Thus the actual low weighted trace satisfies
\[
       \sum_d\|\widetilde W_{\le T,d}\|_{\rm F}^2
                         \ll UVTS L^C .                     \tag{6}
\]
For the full weighted matrix its column squared norm is at most
\(L^{C_A}\sum_m|W|/c\ll U L^C\); summing over \(O(UV/S)\) columns gives the simple trace bound \(\sum_d\|\widetilde W_d\|_{\rm F}^2\ll U^2 V S^{-1} L^C\). The diagonal difference from subtracting the low components is then bounded by Frobenius Cauchy and the bounded test entries, with cross term \(\ll U^{3/2}V\sqrt{T}\,L^C\); relative to \(UT_*\) its power factor is \(\sqrt{T/U}\). The low trace itself has relative factor \(TS/U\). Both are power-small at the stated cutoffs and unbalanced height margins.

Finally the separate d class compression remains legitimate for this tested low removal. Let \(C_d\) denote exactly the original full-dyad unit-class constant projection, not a new rough-space Fourier projection, and \(b_d=(I-C_d)\alpha\). The earlier uniform GRH class-mean estimate gives \(\max_d\|C_d\alpha\|^2\ll_A U L^{-A}\); the weighted matrix is still zero on the non-rough rows. We can avoid making a new Mellin-Bessel assertion about \(b_d\). Indeed the fixed-f weighted synthesis argument of §3 extends to \(f\le V\): the n-residue multiplicity is \(O(1+V/f)\) at fixed type. It gives
\[
 \|\widetilde W^{(f)}_d\|^2
       \ll U\, (f,d)/D\,(1+V/f)L^C .
\]
Sum component supports by Cauchy at each actual column and then sum the original d's using \(\sum_{d\asymp D}(f,d)\ll D\tau(f)\). Since only actual conductors enter and the divisor counts are log bounded on the retained matrix, this gives
\[
              \sum_d\|\widetilde W_{\le V,d}\|^2
                    \ll UV L^C\ll T_* L^C
\]
(and the same bound for any specified subset therein). Consequently \(\sum_d\|\widetilde W_{\le T,d}^* C_d\alpha\|^2\ll_A U T_* L^{-A}\), using the actual original class means. Combine with (5) to get the same low-energy saving for the separate \(b_d\) tests. Because \(\|b_d\|_\infty\le 2\|\alpha\|_\infty\), the trace argument (6) also applies to them. The full \(\sum_d\|\widetilde W_d^* b_d\|^2\ll UT_*\) follows from (1). Column-space Cauchy thus removes the low components from the **actual centered signed quadratic form** to arbitrary fixed logarithmic accuracy, with its diagonal terms included. The low operator itself has not been asserted small in operator norm; the stronger statement (3)–(4) is for the intermediate range.

## 5. Scope and residual question

Equations (2)–(4) show that branch-aware harmonic normalization and the full intermediate-conductor cutoff genuinely coexist on one fixed physical matrix with the natural Gram scale \(T_*\). Equations (5)–(6) similarly preserve the earlier low-conductor tested conclusion, including its principal and diagonal terms. For a common cutoff \(T=V/L^B\), a small gap \((T,V]\) is still included in the remaining modes unless another stated estimate removes it; we do not claim every low mode through V is operator-small. The genuine high-conductor remainder above (4), and any such residual transition modes, still require an independent signed comparison. Removing dense character components changes the literal sparse AP support; the original weighted triangle/rank proof cannot simply be reapplied to the remaining dense matrix. Intermediate removal is operator-small and can be used with spectral perturbation; low removal here is only small on the true tested quadratic form. No high-exceptional projection estimate or completed Type II or twin-prime proof follows from this compatibility calculation alone.

