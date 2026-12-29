# R87: moving Type II bookkeeping and a superlogarithmic second rough neighbor in the original parity carrier

This note applies the R86 moving-probe full-profile theorem to the **actual** #011 Type II and prime extraction. Its new conclusion is conditional on the R86 quantitative uniform generalization and Dirichlet GRH, with the other original #011 analytic/sieve inputs retained as in R27. It proves a genuine positive second-neighbor roughness supply beyond every fixed log power, not positive-power roughness, primality of the second neighbor, or twin-prime infinitude. If the R86 uniform theorem is withdrawn, the moving conclusion here is not claimed; the original fixed-log R27 result remains unchanged.

Primary sources: #011 Prime Predecessors with an Even Number of Prime Factors §05 (Type II) and §07 (extraction), and its September 24 companion, fixed openai/math commit 0364b3e06d1c3b91010358658966a9ae79491f15. Earlier actual transfer: R27 PARITY_TWOPOINT_LOG_ROUGH_TRANSFER.md, especially (1)--(4), its explicitly specified block polynomials and fixed-parameter order. R86 moving-probe-unlabelled-full-profile-superlog-correlation.md supplies the superlog shifted bound and genuine original Wrough exact-cell discrepancy. This note tracks the remaining outer allocation, cell numerator and sieve costs without extrapolating the fixed-log Type II theorem alone.

Write \(L=\log x,\ T=\log L\). R86 used moving auxiliary probe count \(m_*=\lceil T^\delta\rceil\), \(P=(m_*+1)\log(m_*+2)=T^{\delta+o(1)}\), so \(P/\log T\to\infty\) and \(P=o(T)\). Its actual full-profile raw bound is \(L^{-b_0\log T}\) for a fixed \(b_0>0\), uniformly for all specified subpower phases/character moduli \(\le L^{O(P)}\), arbitrary bounded actual other endpoint, and centered row discrepancy with exponent \(B_P=O(P)\). The original row support is Wrough with \(W=\exp(\sqrt L)\), not fixed-power rough. The original carrier and its genuine ordinary slot conditions stay unchanged.

## 1. Moving Type II for a single multiplicative opposite mask

Retain the original actual parity-selecting weight \(A(u)\Psi(u/x)\), equation \(mn=2u+1\), polynomial-height dyads \(UV\asymp x\), \(x^{b_*}\le U,V\le x^{1-b_*}\) with fixed \(b_*>0\), and actual restricted row sequences. The desired mask is \(d\mid mn+2\), d squarefree with all prime factors >=5. On its support both m,n are units mod d, and the exact normalized identity is
\[
 {\bf1}_{mn=-2\ (d)}
       =\frac1{\varphi(d)}\sum_{\chi\bmod d}
                    \overline{\chi(-2)}\chi(m)\chi(n).
                                                               \tag{1}
\]
Here, as in actual R27, the normalized coefficients have total mass one. There is no integer-factor search. We will permit \(d\le\exp(\xi_0 T\log T)\) for a sufficiently small fixed \(\xi_0>0\). These moduli are \(L^{O(\log T)}\), much smaller than \(L^{P}\). Multiplying the genuine centered row by such a character is allowed by increasing the moving discrepancy constant C_B once; the actual original proxy can supply this stronger discrepancy by R86 §5. The modulus is applied to the coefficients in the **original linear Type II** expression before Cauchy. Thus we need not change the allocation scale separately for each d, nor treat mixed d,d' squares. In the fixed-mask R83 reallocation approach one instead gains a relative single-pin raw bound; here we use the simpler normalized identity (1) together with the stronger moving raw theorem.

We detail the moving Type II parameter choices, to avoid spending the entire superlog gain on its own allocation cutoff.

Set \(K_0=\kappa_0\log T\) with a small fixed \(\kappa_0>0\) to be chosen after the fixed cutoff constants, and
\[
                              E=U L^{-K_0}.
\]
The genuine original #011 §05 allocation assigns the whole group part and one actual designated polynomial-height prime to h, followed by its smooth ordinary slot assignments. The excluded large group-part tail is unchanged: the original power-small cutoff gives an error exp(-c L^0.6+O(sqrt L)) times the ordinary harmonic mass, smaller than any required moving log precision. The available logarithm inequality holds for this E because \(K_0=O(\log T)\) is negligible compared to L and the original fixed b_* margin. Its branch invariant and final residual (e range \(E L^{-C_s}\le e\le E\)) have the same proof, with C_s fixed independently of K_0. The dependence on log E in the smooth Fourier separation is still scalar only, of modulus one. Number of branches and total Fourier L1 variation \(L^{C_f}\) remain fixed log powers: the number of original ordinary slots is O(T), not the growing auxiliary probe count of R86.

Choose moving per-variable Fourier truncation at \(L^{C_T P}\) (fixed sufficiently large C_T). A fixed large integration-by-parts order bounds the omitted smooth tails by \(L^{-A P}\) for any fixed required A; the product Fourier norms and number of slots cost only \(L^{O(1)}\). The genuine separated slot frequencies are then \(\le L^{O(P)}\), as allowed by R86. The true original pre-Cauchy divisor-moment bound on the positive candidate mass and its actual factor pair multiplicities bounds those tails by \(xL^{-A'P}\). The same applies to the factor \(\Psi(eh/x)\) separated in its log. In particular no moving-order derivative bound is presumed. The original endpoint coefficient magnitude exponents (from the labelled slot factorials, fixed original mark counts and the sums over designated prime divisors) are fixed independently of K_0 and the moving auxiliary graph parameters.

After separation the branch sum is the actual
\[
            \sum_{e,n} a_e(e)\beta_n
                      \sum_{mn=2eh+1}\alpha_m a_h(h)
\]
with the normalized mask characters incorporated into alpha,beta. With the original bounded nonnegative smooth cutoffs, Cauchy gives
\[
   |B'|^2\ll EVL^{C_p}\mathcal N,\qquad
   \mathcal N=\sum_{e,n}\eta_e(e/E)\eta_n(n/V)
                  \left|\sum_{mn=2eh+1}\alpha_m a_h(h)\right|^2 .
\]
C_p is fixed. The original positive diagonal estimate
\(\mathcal N_{\rm diag}\ll x L^{C_d'}\) has fixed C_d' independent of K_0 (enlarge the e-divisor set), so the diagonal contributes at most
\[
                            x^2 L^{-\kappa_0\log T+C}           \tag{2}
\]
to the square. This is a moving superlog gain.

The off-diagonal change of variables is the true source determinant, with \(k\ne0,\ |k|\ll L^{K_0+C_s}\), \(z=m'h,\ z+k=mh'\). Since the original rows are Wrough and k is far smaller than W, the normalized row-character congruence modulo \(2|k|\) exactly recovers e integrality; all its terms are within the moving row-character hypotheses of R86. There is no additional factor equal to this modulus. The genuine Z dyad of z has size \(x L^{K_0+O(1)}\), polynomial height, and the number of possible k and Z dyads costs at most \(L^{K_0+O(1)}\).

For the smooth pulled-back e and n majorants in the original proof, write the fixed compact log coordinates \(t_1=\log(m/U),t_2=\log(m'/U),t_3=\log(z/Z)\). Their exact arguments are
\[
 \frac eE=\frac{U}{2kE}(e^{t_2}-e^{t_1}),\qquad
 \frac nV=\frac{Z}{kUV}e^{t_3}(e^{-t_1}-e^{-t_2})
                       +\frac1{UV}e^{-t_1}.
\]
The derivative of each of every fixed order has bound \(O_r(L^{K_0+C})\). The original e,n majorant derivatives have fixed-log bounds, since their normalized support interval has the same lower endpoint \(L^{-C_s}\) as before. Chain rule in the fixed-dimensional log coordinates and the fixed compact buffers gives
\[
                  |\partial^\nu b_{k,Z}|
                            \ll_\nu L^{C_2(K_0+1)(|\nu|+1)} .
\]
Here C_2 is independent of moving K_0. Fixed-order integration by parts greater than the dimension gives an L1 Fourier separation cost \(L^{C_3(K_0+1)}\) for a fixed C_3. Truncate at moving frequency \(L^{C_4P}\) with a further fixed derivative order: because \(K_0=O(\log T)=o(P)\), the resulting tails are \(L^{-A P}\) for any fixed required A, with the same support restrictions. Costs in the original positive divisor-moment bound on the unseparated or expanded tails have only \(L^{O(K_0+1)}\) additional powers. Thus post-Cauchy truncated tails are negligible even after summing all chosen shifts. This specifically pays the post-Cauchy-tail issue left open in R83 for that older fixed-exponent proof.

Each retained three-variable Mellin term is now exactly a true raw shifted-correlation test of R86 with fixed derivative raw dyadic cutoff (the factor z/Z supplies the harmonic normalization), actual original h profile, shifted character/row phases up to \(L^{O(P)}\), and the original common parity. The outer L1 cost was just \(L^{C_3(K_0+1)}\); it is not hidden in the raw theorem's fixed-cutoff norm assumption. The raw harmonic correlation bound \(L^{-b_0\log T}\) therefore gives its counting sum \(ZL^{-b_0\log T}\). On summing k, Z, the Fourier integrals and the normalized characters, and multiplying the factor EV, the off-diagonal contribution to the square is at most
\[
                  x^2 L^{-b_0\log T+C_5 K_0+C_6}             \tag{3}
\]
with fixed constants C_5,C_6. Take \(\kappa_0>0\) sufficiently small that \(C_5\kappa_0<b_0/2\). Combining (2),(3), taking square roots and paying the original fixed-log outer allocation costs proves the genuine Type II estimate
\[
   \left|\sum_{mn=2u+1}
             \alpha_m\beta_n A(u)\Psi(u/x)\,{\bf1}_{d\mid mn+2}\right|
                      \ll x\exp(-b_{\rm II}T\log T)            \tag{4}
\]
for some fixed \(b_{\rm II}>0\), uniformly in the allowed d, true factor ranges and coefficients, with the same centered row hypotheses. This is a superlog **absolute** Type II estimate; it is not asserted uniformly up to positive-power d. For example any fixed \(\xi_0<b_{\rm II}/4\) may be used above. If the final output contains a bounded signed polynomial \(\sum_d\lambda_d{\bf1}_{d\mid N_2}\) with support \(d\le\exp(\xi_0T\log T)\), sum (4) with absolute coefficients. The count of d is \(\le\exp(\xi_0T\log T)\), so this sum is smaller than every fixed negative log power times x. Fixed divisor-polynomial coefficient powers or finitely many extra dyads are also harmless at these heights.

This step is not a deduction from a fixed-log Type II theorem by a moving accuracy assertion; it uses the R86 moving shifted result, the explicit K_0 accounting and subpower post-Cauchy Fourier tails above. The only source arithmetic change in the prime extraction is the moving precision of its already actual cell ratio and the multiplicative mask; the parity carrier A and its ordinary slots stay unchanged.

## 2. Moving-cell numerator densities for the actual original proxies

R86 established moving discrepancy for the original Wrough proxy and its positive denominator, with actual logarithmic full-cell width \(\Delta=L^{-S_1}\), \(S_1=O(P)\). We verify here the ordinary numerator density estimates corresponding to actual #011's imported (prime-density) and (rough-proxy-bound). This is needed for the actual extraction and is not implied just by centered discrepancy.

For \(I_{\rm pr}\), GRH gives uniformly on the full cell at \(Y=x^w\) in the original factor ranges
\[
        \#\{p\in(Y,e^\Delta Y]\}
                  =\frac{\Delta Y}{wL}(1+o(1)).
\]
Indeed the main is the logarithmic integral on that interval and the error \(O(\sqrt Y L^C)\) is negligible relative to \(\Delta Y/L\), since \(\Delta=x^{-o(1)}\). Dividing by \((1+o(1))\Delta Y V(W)\) from R86 yields the original bound with a fixed absolute constant in the balanced range. The small o is uniform along the moving S_1 schedule, after fixed ambient ranges are chosen.

For \(I_\gamma={\bf1}_{P^-(m)>x^\gamma}\), the fixed extraction bins have \(w>\gamma\) by a uniform fixed margin, and gamma is bounded below by fixed \(b_1>0\). Every such m has at most a fixed number of prime factors. The count of m having a repeated prime \(>x^\gamma\) in the full cell is bounded by the total \(O(Yx^{-\gamma})\) up to 2Y (sum \(2Y/p^2\)), hence negligible relative to \(\Delta Y/L\). Split the squarefree count into its fixed number l of prime factors and use ordered l-tuples divided by l!. Fix the product a of the first l-1 primes. The actual last prime lies in
\[
                     (Y/a,e^\Delta Y/a]\cap(x^\gamma,\infty).
\]
By GRH its interval count has main integral \(dt/\log t\) and absolute error \(O(\sqrt{Y/a}L^C)\). Summing this error over the actual ordered choices of a uses only bounded multiplicity of representations (fixed l prime factors) and a<=2Y/x^\gamma. Thus total error is \(O(Yx^{-\gamma/2}L^C)=o(\Delta Y/L)\), uniformly. Using the same integral for all ordered tuples counts repeated-prime cases at most a fixed extra multiplicity, already negligible.

For a away from the lower last-prime boundary, its main integral equals
\[
       (1+O(\Delta))\,\frac{\Delta Y}{aL(w-\sum_{i<l} t_i)},
       \qquad t_i=\log p_i/L .
\]
The prime reciprocal measures on the compact exponent ranges \(t_i\ge\gamma\) converge to \(dt_i/t_i\), uniformly on fixed subintervals by the usual reciprocal-prime estimate (also follows from GRH). Their finitely many products therefore converge to the product measures, uniformly for the moving threshold \(w\) in the fixed compact range: approximate the continuous bounded integrand on the compact \(w-\sum t_i\ge\gamma\) by a sufficiently fine fixed partition, and the boundary slabs of thickness of that mesh have arbitrarily small measure. The boundary \(Y/x^\gamma<a\le e^\Delta Y/x^\gamma\) is such a slab of thickness \(\Delta/L=o(1)\), with main bounded by \(C\Delta Y/(aL)\). For l>=2 its reciprocal measure is uniformly o(1) (choose one of the finitely many coordinates in the boundary slab after the others, or use the fixed mesh product argument); for l=1 the separate ordinary prime estimate already applies. This gives the same continuous expression at the thresholds \(w=l\gamma\), with no point-mass error.

Consequently
\[
       \sum_{m\in C_Y} I_\gamma(m)
         =\frac{\Delta Y}{L}
              \left(\frac1w+
               \sum_{l\ge2}\frac1{l!}
                   \int_{\substack{t_i\ge\gamma,\ i<l\\
                                    \sum t_i\le w-\gamma}}
                    \frac{\prod_{i<l}dt_i/t_i}{w-\sum t_i}
                 +o(1)\right) .                              \tag{5}
\]
The finite sum and its uniform error use the original fixed gamma margins, not gamma tending to zero with x. This is the original \(D_\gamma(w)\) density with a moving short log cell. Dividing by the genuine Wrough denominator proves \(c_\gamma=(D_\gamma(w)+o(1))/(LV(W))\) in the relevant cell; taking the compact supremum over the bin gives exactly the original proxy bound. The density integral and Dickman-type upper identity used in extraction involve this same fixed-parameter function; their original statements are unchanged and used as external/source inputs. This numerator proof does not presume that the printed fixed-S_1 density asymptotic is already uniform for a moving S_1.

## 3. Transfer a growing second roughness cutoff into the same parity carrier

Return now to the positive actual carrier \(a_x(u)=A(u)\Psi(u/x)\), \(X_A=\sum a_x(u)\gg x L^{-C_A}\) of #011. The supported u is odd and coprime to 6, all its prime factors at least \(L^{20}\), and it has the original even \(\Omega(2u)\) condition. Write \(N_1=2u+1,\ N_2=2u+3\), as in R27. The goal in this section is
\[
             y=\exp(\xi T\log T),\quad \xi>0\text{ fixed small},
\]
so \(y\) exceeds every fixed power of L as x tends to infinity. We will choose xi only after the original fixed extraction parameters and the fixed degree of the second upper polynomial; its support will be within the type-II range of §1.

Let \(K_2(y)=\prod_{5\le p\le y}(1-1/(p-2))\asymp1/\log y\). Use the same explicit positive upper block polynomial \(U_2\ge{\bf1}_{P^-(N_2)>y}\) as R27: partition the primes into multiplicative log-halving blocks \((y^{2^{-j-1}},y^{2^{-j}}]\), in block j use the even Bonferroni sum of degree \(2(h_2+j)\), and multiply. For fixed sufficiently large h_2, its squarefree divisor support is at most \(y^{4h_2+4}\) (as verified in R27), coefficients have absolute value at most one, and its expectation in the original local models with bad densities at most \(1/(p-2)\) is at most \((1+O(e^{-h_2}))\) times their exact survival. These conclusions are uniform in y, since every block has bounded reciprocal mass, the maximum bad probability is <=1/3, and the sum of relative factorial errors over j converges. The number of high-level terms or a crude supremum of U2 is now bounded by
\[
                y^{4h_2+4}=\exp((4h_2+4)\xi T\log T).
\]
Choose \(\xi\) so small that \((4h_2+4)\xi<\xi_0\) of §1. All replacements of the actual I_pr or I_gamma by the same moving B_I, also the two consecutive replacements in the balanced composite pair sum, are valid with U2 inserted by (4) and summing its terms. Their total error is smaller than \(xL^{-D}\) for any fixed D, hence \(o(X_A/(L\log y))\). This is the specific new analytic use of the moving full-profile theorem.

The remaining transfer uses the established actual local/lattice bounds of R27 and the original #011 extraction. We check each place where the growth of y changes its error budget:

* **Initial positive sifted mass.** The original Type I unit-class remainder with fixed divisor multiplicities (R27 (1)) is \(O(xL^{-D}+X_A L^{-17})\) up to every fixed level \(x^\vartheta\), \(\vartheta<1/2\). It is unchanged; it is not a moving-character/probe claim. At p>=5 the two forbidden classes \(N_1=0,N_2=0\) among units are distinct, and at 3 the second condition is redundant. The original initial cutoff \(z=x^{b_1}\) with fixed b_1 still dominates y. The joint local product is exactly \(V_1(z)K_2(y)\). A fixed-depth initial sieve and its unit-class expansions retain the same power-level support and the same error estimates (the second exclusion adds at most the fixed divisor multiplicity already in (1)). Thus the lower analogue of R27 (2) survives at scale \(X_A/(L\log y)\).

* **Unbalanced prime/rough composite subtraction.** Use the original \(W=\exp(\sqrt L)\) cutoff, and \(U_W\) at block depth of order \(T^2\). The additional U2 support is \(\exp(O(T\log T))=x^{o(1)}\), and the combined divisor moduli \(n W^{O(T^2)}y^{4h_2+4}\) remain below the same fixed \(x^\vartheta\) in the strict unbalanced bins. Nonzero two-predicate terms still have disjoint zero classes and only fixed divisor multiplicity, exactly as in R27. In the model the error replacing U_W by exact W-avoidance is now multiplied by at most
\(\exp(O(T\log T))\), the supremum of U2. This is beaten by its original \(e^{-c T^2}\) relative gap. Conditional on exact W-avoidance, the true second zero class has local density \(1/(p-2)\) for p<=y, and the U2 model expectation is at most \((1+O(e^{-h_2}))K_2(y)\). Thus R27 (3) remains true at the new cutoff, with the same fixed-parameter constants. The moving numerator density (5) supplies exactly the original \(D_\gamma\) factors for this subtraction; the fixed-bin integral bound and positive remainder are unchanged.

* **Balanced pairs.** Keep the actual original assignments, e.g. \(D_1\) prime-mark product, true box constraints and local densities. Use \(U_{\rm low}\) to upper bound original box exclusions at p<=y with depth of order \(T^2\), and the same original upper \(U_{\rm high}\) for larger primes. The low support is now \(y^{O(T^2)}=\exp(O(T^3\log T))=x^{o(1)}\), still subpower. Multiplying by U2 gives the same \(x^{10\vartheta_{\rm box}+o(1)}\) lattice level as in R27 (4). The actual strict powers in the original box remainder therefore remain negligible, also after the extra inverse-log \(\log y\) factor. In the model the error on replacing U_low by its exact local exclusions is again at most \(\exp(O(T\log T)-cT^2)\) times the original low survival. At p<=y no group prime occurs for all large x (our y is much smaller than \(\exp(L^a)\)), and the exact local conditional fourth product class gives density \(1/(p-2)\) unless p divides the prescribed assignment \(D_1\), in which case its second bad class is absent. This is the same genuine finite CRT calculation as R27 §4; its bounded factor over the prescribed assignment primes (all >=\(L^{20}\)) is unchanged. Consequently the balanced upper constant and its factor \(K_2(y)\) are as before.

The positive extraction order is unchanged except for inserting the auxiliary moving precision. First choose the original balanced margin kappa sufficiently small using its existing fixed upper coefficient; then b_1 fixed small for the unbalanced subtraction; then h_2 fixed sufficiently large in terms of b_1 to make the extra U2 model error a small fixed fraction. These choices precede the Type II fixed constants (including the fixed exponent b_* margin). Apply the R86/R87 moving theorem with those fixed data and choose \(\xi>0\) only after obtaining b_II and the U2 exponent \(4h_2+4\). Finally choose S_1=O(P) to ensure the moving centered-poxy estimates, which do not alter the original bounded coefficient exponents. The moving-cell widths give the same density constants by §2. There is no circular use of a later asymptotic precision to choose a fixed earlier parameter.

The same subtraction of unbalanced and balanced composite N1 sectors now leaves
\[
 \boxed{\displaystyle
  \sum_{\substack{u:N_1=2u+1\ {\rm prime}\\
                  P^-(N_2)> \exp(\xi T\log T)\\
                  2u\ {\rm squarefree}}}
                   a_x(u)
       \ \gg\ \frac{X_A}{L\,\log y} .}                        \tag{6}
\]
The original squareful loss \(O(X_A T L^{-19})\) is negligible at this scale, since \(\log y=\xi T\log T\). The bound (6) is on the same actual weight, not merely a distributional proxy or a redesigned carrier. As in R27, its implied number of distinct genuine N1 primes follows from the original fixed-log upper bound on A(u).

This superlogarithmic second roughness threshold is still vastly below every fixed positive power of x. The weighted ordinary two-prime upper bound \(O(X_A/L^2)\) from the same actual candidate upper sieve is \(o(X_A/(L\log y))\). Thus even after removing all true twin-prime rows the newly surviving weight can, and by that bound must to leading order, be on composite second neighbors. It is a quantitatively higher genuine roughness supply, not twin infinitude.

## Conclusion

R86 moving-probe relative shifted cancellation, used with the original actual exact-cell Wrough proxies and the moving outer parameter audit above, pays the actual high-mask complete ordinary profile for explicit \(d\le\exp(cT\log T)\). Together with the pre-existing positive extraction it yields a genuine superlog rough second neighbor in (6), conditional on the R86 theorem and external GRH and the stated original sieve estimates. This is a limited analytic progress beyond all fixed log-power cutoffs, not a polynomial-level signed comparison. The proof uses an unlabelled physical contraction; it does not contradict the R84 actual obstruction to the normalized row-labelled positive root moments. It also does not infer prime N2 from the rare high-history certificates of other branches. The full positive-power comparison remains open.

