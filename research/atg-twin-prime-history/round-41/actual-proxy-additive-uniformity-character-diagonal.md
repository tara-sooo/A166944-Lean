# R41: true fixed-rough proxy additive uniformity pays the full character diagonal

This is a distinct continuation of R37's actual weighted character moment, not a claim about arbitrary vectors in the R39 far column Gram. We assume the previously stated **Dirichlet GRH** input for the R31 fixed-power rough proxy, and use the classical prime exponential-sum estimate of Vaughan. There is no replacement of the actual ordinary/group-prime histories, parity, second-neighbor mask, right prime n labels or short-grid DFT values by independent distributions.

Keep the R37 natural normalization \(UV\asymp x,\ L=\log x,\ R=x^\sigma,\ q=2ed\asymp U/(S L^{O(1)})\), \(S=x^\epsilon\). In the compatible lower-middle extraction \(0<\sigma<\gamma\le1/3,\ w=\log U/L\ge2/3\), with fixed exponent margins. Every actual modulus \(q\) is R-smooth; the \(m\) support is R-rough, and true \(n\asymp V\) are prime above R. We retain the same physical divisor trim (\(\tau(q)\le L^C\) on nonempty columns) and \(O(U/S)\) choices of \(d,e\), up to fixed log factors. The normalized column \(W_c/\sqrt{c_{d,e}}\) has exact full-grid interpolant
\[
 \widetilde g_c(m)=\sum_{\ell<N_c}\widetilde b_{c,\ell}e(\ell m/(qN_c)),
 \quad N_c=U/q+O(1),\qquad
 \sum_\ell|\widetilde b_{c,\ell}|^2\ll (U/S)L^C .                         \tag{1}
\]
Here \(c=(d,e,n)\); the physical grid includes its zero values. All log exponents below depend only on the fixed geometry and permitted log trims. In the new assertion the positive polynomial slack \(\epsilon\) is chosen sufficiently small *after* \(\sigma,\gamma\), retaining the earlier strict physical range. The natural Gram scale is \(T_*=UVH_QH_P^2/L^{2k}\), \(k=2,3\); the energy scale for the tested comparison is \(UT_*/L\).

## 1. A continuous-ratio version of the true proxy, with a justified tested replacement

Write \(I_t(m)=1_{P^-(m)>x^t}\), \(t=\sigma,\gamma\). The existing fixed-power rough count (R31, equation (4)) is uniform on every subinterval \(J\) of the fixed m scale:
\[
 \sum_{m\in J}I_t(m)=L^{-1}\int_J D_t(\log u/L)\,du+
                           O_t(Ux^{-t/2}L^C).
\]
Its proof uses finite ordered prime-factor tuples, GRH prime-count replacement one coordinate at a time, and the fixed harmonic masses; the repeated-prime error is smaller. The finite densities \(D_t\) are Lipschitz on the fixed compact height range and \(D_\sigma\) is bounded below there. Use their true continuous ratio
\[
 r(u)=\frac{D_\gamma(\log u/L)}{D_\sigma(\log u/L)},\qquad
 a(m)=I_\gamma(m)-r(m)I_\sigma(m)\quad(m\in I),
\]
extended by zero outside the actual m interval \(I\). It is bounded, \(\|a\|_2^2\ll U/L\), and \(r\) has bounded sup norm and total variation (in fact \(O(1/L)\) variation on this scale). Partial summation in the displayed fixed-rough count now cancels the two continuous main terms *exactly*, so
\[
 \sup_{J\subset I}\left|\sum_{m\in J}a(m)\right|
                  \ll U x^{-\sigma/2}L^C.                              \tag{2}
\]
Likewise for every nonprincipal character of polynomial conductor the R31 log-sharp character bound and partial summation with \(r\) give \(O(\sqrt U L^C)\) for all such partial sums. No character-sum estimate for a general unrelated weight is assumed.

The original actual \(\alpha=I_\gamma-c_K I_\sigma\) uses exact cell ratios \(c_K\) on cells of fixed log width \(\Delta=L^{-B}\). By R31 (5), uniformly on each cell, including the relevant endpoints,
\[
 |c_K-r(m)|\ll \Delta/L+x^{-\sigma/2}L^{B+C}
                  =:\delta_B .
\]
Consequently \(\|\alpha-a\|^2\ll (U/L)\delta_B^2\), since both vectors have the same true rough support. Using the true full weighted Schur bound \(\|\widetilde W\|^2\ll T_*\),
\[
 \|\widetilde W^*(\alpha-a)\|^2\ll (UT_*/L)\delta_B^2,
\]
which is arbitrarily log-small by fixing \(B\) after the intended accuracy. A previously retained high operator with bound \(T_* L^{C_1}\) costs only a fixed extra log power here, as does a separate legitimate centered comparison (its class projection is contractive). Thus one may perform the tested comparison on \(a\) without changing any physical candidate weight. The true \(\alpha\) is not itself asserted power-uniform for a single fixed choice of log cells.

For clarity, the character-diagonal replacement also follows independently of the full operator. The R37 complete-character estimate valid for any vector \(v\) on the rough rows gives
\[
 \mathcal D_{\rm all}(v)
 :=\sum_c\frac1{\varphi(q)^2}\sum_{\chi\bmod q}|Z_{c,\chi}(v)|^2
 \ \ll\ \|v\|^2\sum_c\frac1{\varphi(q)}
                         \sum_m |W_c(m)|^2/c_{d,e},
 \quad
 Z_{c,\chi}(v)=\sum_m\overline{v(m)}\chi(m)\widetilde g_c(m).
\]
This follows from grid Parseval and Cauchy (the at most one extra wrap position costs a factor 2). The actual column sieve and original weight sup give \(\sum_m |W_c|^2/c_{d,e}\ll U L^C\); there are \(O(UV/S)\) columns up to logs and \(\varphi(q)^{-1}\ll S L^C/U\). Hence \(\mathcal D_{\rm all}(\alpha-a)\ll U^2V\delta_B^2 L^C\). It is also arbitrarily log-small at \(UT_*/L\). Thus a power-saving result for \(\mathcal D_{\rm all}(a)\) implies the required arbitrarily-log saving for the original \(\alpha\). One may either compare the whole true tested form with \(a\), or separately use this precise diagonal replacement.

## 2. Uniform additive Fourier power saving on this same arithmetic proxy

There is a fixed \(c>0\), for example \(c=\sigma/64\) in the displayed compact range (decreasing it if necessary to absorb fixed endpoint powers), such that
\[
 \boxed{\quad
   \sup_{\theta\in\mathbb R}\sup_{J\subset I}
         \left|\sum_{m\in J}a(m)e(\theta m)\right|\ll U x^{-c}.
       \quad}                                                            \tag{3}
\]
To see this, set \(\eta=\sigma/16\) and use Dirichlet approximation
\(\theta=b/q_0+\beta,\ (b,q_0)=1,\ 1\le q_0\le U/x^\eta\),
\(|\beta|\le O(x^\eta/(q_0U))\). Harmless integer roundings only change constants.

**Major denominators \(q_0\le x^\eta\).** All prime divisors of \(q_0\) lie below R, so every supported m is a unit on \(q_0\). Expand \(e(bm/q_0)\) on this unit group in multiplicative characters. Its normalized character coefficient vector has squared norm one, hence absolute sum at most \(\sqrt{\varphi(q_0)}\). The principal coefficient has modulus at most one. Apply (2) to the principal contribution and the R31 nonprincipal partial-sum bound to the other contributions. Partial summation for the remaining phase \(e(\beta m)\) costs at most \(O(1+U|\beta|)\ll x^\eta\). The result is
\[
  \ll L^C\big(U x^{-\sigma/2+\eta}+\sqrt U x^{3\eta/2}\big)
  \ll U x^{-c}.
\]
The same estimate holds on every subinterval \(J\). The exponent margin is uniform since \(w\ge2/3\) and \(\eta\le1/48\).

**Minor denominators \(x^\eta<q_0\le U/x^\eta\).** First estimate each unweighted rough indicator \(I_t\) against \(e(\theta m)\) on every \(J\subset I\). The single-prime contribution is bounded, by the classical Vaughan prime exponential-sum estimate (the \(\Lambda\) bound \((Uq_0^{-1/2}+U^{4/5}+\sqrt{Uq_0})L^C\) for \(|\theta-b/q_0|\le q_0^{-2}\), followed by partial summation and removal of prime powers), by \(U x^{-\eta/2}L^C+U^{4/5}L^C\). This is the standard estimate from Vaughan's identity, as in R. C. Vaughan, [*On the distribution of αp modulo 1*](https://personal.science.psu.edu/rcv4/personal/Publications/on_the_distribution_of_p_modulo_1.pdf), Mathematika 24 (1977), 135–141, Theorem 1 with \(H=1\) (its \(U^{3/4}\) term is absorbed by \(U^{4/5}\)). It applies to subintervals by subtraction of prefix estimates at comparable endpoints. Dirichlet's bound here implies \(|\beta|\le O(q_0^{-2})\); one may take the integer approximation parameter \(\lfloor U/x^\eta\rfloor\) and then the usual \(1/q_0^2\) bound exactly.

For the other terms, \(I_t\) is the finite sum over ordered \(j\)-prime tuples, all factors \(>x^t\), with coefficient \(1/j!\), \(2\le j\le K_t\) fixed, apart from repeated prime powers. The number of integers in the dyad with a prime-square divisor \(p^2\), \(p>x^t\), is \(O(U x^{-t})\); the tuple overcount of each is bounded by a constant depending only on \(K_t\). Thus it is safe to include repeats in these ordered sums and pay this explicit negligible error. In each ordered sum take its first prime as \(a_1\) and the product of the remaining prime factors as \(b_1\). The number of ordered representations of \(b_1\) is at most \((j-1)!\), giving bounded coefficients. This is an exact product-variable separation before the product interval \(a_1b_1\in J\). Both factors are at least \(x^t\).

Split into \(O(L^2)\) dyadic boxes \(a_1\asymp A,b_1\asymp B_2\), where \(A B_2\asymp U\) if the box meets the product interval, and \(A,B_2\gg x^\sigma\). (The notation \(B_2\) here is unrelated to the cell precision.) For arbitrary bounded coefficients in such a box Cauchy on the \(a_1\) variable, followed by geometric-sum bounds, gives
\[
 \begin{split}
 |\mathscr S|^2
 &\ll A B_2\left(A+\sum_{1\le h\ll B_2}
                        \min(A,\|\theta h\|^{-1})\right)\\
 &\ll (AB_2)^2 L^C
       \left(\frac1A+\frac1{B_2}+\frac1{q_0}+
                                    \frac{q_0}{AB_2}\right).
 \end{split}                                                              \tag{4}
\]
The product interval is retained: for fixed \(b_1,b'_1\) the intersection of the two allowed \(a_1\) ranges is an integer interval, to which the geometric-sum bound applies. For the last estimate, divide the h range into blocks of length at most \(q_0/2\); distinct phase points in each block are \(1/(2q_0)\)-separated since \(|\theta-b/q_0|\le q_0^{-2}\). Their truncated reciprocal sum is \(O(A+q_0\log(2q_0))\) per block. This proves the displayed bound including its \(q_0/(AB_2)\) term. The minor arc and the two genuine factor-size margins make (4) a power saving, even after the fixed number of tuple terms and log boxes. There is no requirement of independent primality of the two factors.

We have proved the unweighted rough exponential sum bound uniformly on every subinterval. The continuous ratio \(r(m)\) is then introduced by one-dimensional partial summation on the product value \(m=a_1b_1\), using its bounded variation. We do NOT assume that \(r(a_1b_1)\) factors into weights of the two variables. Combining the two \(t\)'s now proves (3), with \(c=\eta/4\) after absorbing log factors. It is ordinary additive Fourier cancellation on a signed difference of the two *real* rough counts. In particular it does not state a pointwise small relative discrepancy in all short arithmetic progressions near modulus \(U/S\).

## 3. Averaged true pair correlations with the actual short phase interval

For each integer \(h\) define the actual shifted product transform
\[
 F_h(\theta)=\sum_m a(m)\overline{a(m+h)}\,e(\theta m).
\]
As a function of h, this is a discrete correlation of \(a(m)e(\theta m)\) and \(a(m)\). Write \(\widehat a(\xi)=\sum_m a(m)e(\xi m)\). Plancherel in h and (3) imply, for every real \(\theta\),
\[
 \sum_h|F_h(\theta)|^2
  =\int_0^1|\widehat a(\xi+\theta)|^2|\widehat a(\xi)|^2\,d\xi
  \ll U^3 x^{-2c}.
\]
The analogous derivative estimate follows by putting \(2\pi i m a(m)\) in the first factor of the correlation, keeping the \(\widehat a\) supremum bound on the unchanged second factor. Since \(m=O(U)\) on the support,
\[
       \sum_h |F_h'(\theta)|^2\ll U^5 x^{-2c}.
\]
We use only a very short additive-frequency interval. Put \(M_0=S L^{C_0}\) with fixed \(C_0\) sufficiently large to cover \(|\theta|\le1/q\) for every genuine column. For any \(C^1\) function, its value at a point is bounded in square by
\(O(U\int_J|f|^2+U^{-1}\int_J|f'|^2)\), on an interval \(J\) of length \(\asymp U^{-1}\) containing the point (by the fundamental theorem of calculus and Cauchy). Enlarge the frequency interval by \(O(U^{-1})\), and use this pointwise bound with the integral over the entire enlarged interval. Summing over h gives the useful actual averaged estimate
\[
 \boxed{\quad \sum_h \sup_{|\theta|\le M_0/U}|F_h(\theta)|^2
             \ll M_0 U^3 x^{-2c}.\quad}                                  \tag{5}
\]
The loss \(M_0\) is explicit; no independent short-phase grid is assumed. This is an averaged shift bound, not a pointwise Hardy–Littlewood asymptotic, nor a bound for a general second rough-prime product with unrelated factors.

## 4. Apply (5) to the actual complete-character diagonal

For a fixed actual column use the exact \(Z_{c,\chi}(a)\) defined in §1. On its unit rows complete character orthogonality gives
\[
 \frac{1}{\varphi(q)^2}\sum_{\chi\bmod q}|Z_{c,\chi}(a)|^2
 =\frac{1}{\varphi(q)}
   \sum_{k'\in\mathbb Z}\ \sum_{m,m+k'q\in I}
    \overline{a(m)}a(m+k'q)\widetilde g_c(m)
                      \overline{\widetilde g_c(m+k'q)}.                   \tag{6}
\]
We use \(k'\) to distinguish the shift from the fixed sieve dimension \(k\). Every term uses the same original DFT interpolation; the enlargement to the complete character group is legitimate because the diagonal consists of nonnegative squares and every primitive component at a given q induces a distinct character on that group. In particular the sum of diagonal terms over *all* retained primitive complements is bounded by (6), not just \(q/f=2\).

For \(k'=0\), (1) and exact full-period Fourier orthogonality give
\(\sum_{m\in I}|\widetilde g_c(m)|^2\ll U^2L^C/S\). Indeed its integer period is \(qN_c\asymp U\) and the interval fits in at most a bounded number of such periods. Since \(a\) is bounded and \(\varphi(q)^{-1}\ll S L^C/U\), this costs \(O(UL^C)\) per column. There are \(O(UV/S)\) columns up to logs; the total physical diagonal in (6) is therefore \(O(U^2 V L^C/S)\).

For \(k'\ne0\), set \(h=k'q\). Expanding the two actual interpolants yields precisely phases \(e((\ell-\ell')m/(qN_c))\); the factor \(e(-\ell'h/(qN_c))\) is constant in m. Their coefficient absolute sum is
\[
 \left(\sum_\ell|\widetilde b_{c,\ell}|\right)^2
 \le N_c\sum_\ell|\widetilde b_{c,\ell}|^2
 \ll U L^C .
\]
All these frequencies lie in \(|\theta|\le1/q\le M_0/U\). Thus the absolute remaining contribution in (6) at column c is bounded by
\[
          S L^C\sum_{k'\ne0}\sup_{|\theta|\le M_0/U}|F_{k'q}(\theta)|.
\]
Here \(a\) is real, so the choice of conjugation in \(F_h\) is immaterial. The crucial summation is over the true modulus values: a fixed \(q=2ed\) has at most \(\tau(q)\) possible decompositions \(d,e\), and \(O(V)\) true n labels at most (we may safely enlarge to all integers for this upper bound). Every actual \(h=k'q\ne0\) has \(|h|\ll U\); each has at most \(\tau(|h|)\) divisor choices of q, independently of the short-grid shape. Consequently by Cauchy and (5),
\[
 \begin{split}
 \sum_{q\ {\rm actual}}\sum_{k'\ne0}\sup_{|\theta|\le M_0/U}|F_{k'q}(\theta)|
 &\le\sum_{0<|h|\ll U}\tau(|h|)\sup_{|\theta|\le M_0/U}|F_h(\theta)|\\
 &\ll (UL^C)^{1/2}(M_0 U^3x^{-2c})^{1/2}\\
 &\ll U^2 S^{1/2} x^{-c}L^C .
 \end{split}
\]
The first factor uses the ordinary fixed divisor moment \(\sum_{h\le U}\tau(h)^2\ll U(\log U)^3\); no assumption about a typical actual h or q is used. Multiplying by the column factor \(VS L^C\) proves the new bound
\[
 \boxed{\qquad
 \mathcal D_{\rm all}(a)
       \ll U^2 V L^C\big(S^{-1}+S^{3/2}x^{-c}\big).
 \qquad}                                                                   \tag{7}
\]
In particular, for every fixed \(0<\epsilon<2c/3\), both terms are power-small relative to \(UT_*/L=U^2 V\) times fixed log factors; the strict earlier height inequalities can be imposed simultaneously by choosing \(\epsilon\) smaller. Section 1 then proves that the **actual original** R37 diagonal character budget (12), and the analogous complete retained diagonal, are arbitrarily log-small at their natural scale. This is more than the earlier uncontracted phase-energy bound: the contraction with each actual \(n\)-dependent phase vector is kept. It also explains why (R40) most uncontracted energy can remain at high conductors while this averaged, contracted character-diagonal energy is small.

There is a further direct cross-family corollary on the same true tested comparison using a. For each c specify a subset \(\mathcal F_c\) of characters of q of cardinal at most \(J_0\). In the exact retained energy expand the modulus square; every character has a unit phase of modulus one from the actual n and type label. Restrict the pairs \(\chi,\psi\) to \(\chi\bar\psi\in\mathcal F_c\), including any retained complement mixture. The absolute sum over pairs with a fixed ratio \(\eta\) is bounded by \(\sum_{\chi\bmod q}|Z_{c,\chi}(a)|^2\) by Cauchy and the permutation \(\chi\mapsto\chi\eta\). Therefore this selected cross-family total is bounded by \(J_0\mathcal D_{\rm all}(a)\), including its \(1/\varphi(q)^2\) factors. With any fixed
\[
        0<\kappa<\min(\epsilon,c-3\epsilon/2)
\]
and \(J_0\le x^{\kappa/2}\), it too is power-small at the natural tested scale. In particular one may pay **all ratios of relative primitive conductor \(\le x^{\kappa/3}\)**, since the actual \(\tau(q)\) multiplier in the character count is only a log power. This is a removal of selected relative character ratios, not a statement about the operator or all high primitive possibilities. For polynomial \(J_0\) use the replacement of the *whole* original tested comparison by a; for the original fixed-log-cell vector \(\alpha\) separately, the same partial-cross assertion with log-small accuracy follows for log-power \(J_0\). Its diagonal budget itself is already handled unconditionally with respect to this extra ratio count, conditional only on the stated analytic inputs.

The remaining terms are the large relative-character-ratio contractions of the actual coefficients, or equivalently the corresponding residue-sensitive correlations not averaged in (6). No individual short-column bound or relative \(q^{-1}\) estimate for them follows from (3) or (7). The complete-character average in (6) is crucial: the original physical column picks a specific residue determined by the true n and mask, and its cross-character terms cannot be replaced by that average. Thus (7) supplies a real missing part of R37's character moment, with the indicated additional cross-family removal, but no full far comparison of R40, fixed-power Type II theorem, or twin-prime infinitude proof.
