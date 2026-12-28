# R45: fixed-class relative blocks and true false-mask energy from a multi-slot GRH remainder

The full actual #011 candidate, its parity, and the R45 nonnegative comparator are retained. R44 supplies the model \(N=2u+3\)-prime atom from its separately audited extraction. The present estimates use **Dirichlet GRH** and the true bounded rough proxy of R41–43. They do not transfer that atom to true twins.

Write \(p=mn=2eh+1,\ N=p+2\), \(UV\asymp X,\ n\asymp V\) true prime, \(m\asymp U\) supported on \(R=X^\sigma\)-rough integers, in the compatible compact lower-middle range \(0<\sigma<v=\log V/\log X\le1/3\). All source ordinary/group prime factors are below R. Put \(L=\log X,\ S=X^s,\ e\asymp U/(DS)\) up to fixed log powers. Use \(Q=6M,\ C_0=Q/2=3M\), M sufficiently large fixed prime, primitive \(a\bmod M\) not 2 or 3, \(m_0=M-1\), \(C=\{p'>3:p'\equiv a\bmod M,\ p'\text{ prime}\}\). The fixed class of N is \(1\bmod6,\ a\bmod M\). Set \(\tau=(1-\xi)/(m_0+1)\), \(0<\xi<1/2\), and retain the actual nonnegative coupled mask \(F_C(N)J_\tau(N)\), where \(F_C\) requires every prime factor in C and \(J_\tau=1_{P^-(N)>X^\tau}\).

## 1. Fixed class on the genuine weighted grid

Since N and p are both units mod Q, m,n are units there, and the source e,h are units at Q (all their prime labels eventually exceed Q). If a divisor mask \(d\mid N\) is present, \(d\) is unit at Q. With \(q=2ed\), \((q,C_0)=1\), each actual column is therefore one unit class modulo
\[
                              q^\#=qC_0.
\]
Its grid length is \(N_c^\#=U/q^\#+O(1)\), of order \(S/C_0\) up to logs. In the original determinant \(m'-m=2ek\), the fixed class forces \(C_0\mid k\), and with a d mask the physical shift is a multiple of \(q^\#\). This is an exact thinning of the actual row support.

With the R36 scalar \(c_{d,e}=B_e(de)^{-1}(d/\varphi(d))^{C_1}\), its branch-aware row/column upper sieves gain the fixed class factor on both sides:
\[
 \sum_m|W_c|\ll c_{d,e}\frac{UH_P}{\varphi(Q)L^k},\qquad
 \sum_{e,n}|W_{d;m,(e,n)}|\ll
 \frac1d(d/\varphi(d))^{C_1}\frac{VH_QH_P}{\varphi(Q)L^k}.
\]
Here \(k=3\) with the actual N rough-class mask. At fixed m the n progression has the additional unit class mod Q; at fixed e,n the m progression is thinned by \(C_0\). The same original low pins are prime-to-Q. Removing the fixed local factors costs bounded constants since \(Q/\varphi(Q)\asymp1\). These estimates initially allow dependence on the fixed rough cutoff \(\tau\); the true F_C mask gives uniform-in-large-fixed-M constants, as detailed in §3. Thus the natural scales are
\[
 T_{*,Q}=\frac{UVH_QH_P^2}{\varphi(Q)^2 L^{2k}},
 \qquad M_{*,Q}=\frac{UVH_QH_P}{\varphi(Q)L^{k+1}}.
\]
The outer Cauchy factor remains \(O(VH_Q/L)\); the energy target is \(UT_{*,Q}/L\). For \(k=3\), the log p factor and \(O(L)\) factor dyads give the desired overall scale \(X_A/(\varphi(Q)L)\).

Recalculate the actual weighted grid DFT, including the **bounded coupled mask** before interpolation:
\[
 g_c(m)=\sum_{\ell<N_c^\#}b_{c\ell}e(\ell m/(q^\# N_c^\#)),
 \qquad \sum_\ell|b_{c\ell}|^2
   \ll (U/(S/C_0))\varphi(Q)^{-1} L^C\ll(U/S)L^C.
\]
No independent phase profile or character factorization of \(F_C(N)\) is claimed.

In the complete \(q^\#\)-character expansion group the fixed \(C_0\) component coherently by CRT. Equivalently expand only characters modulo the variable q, leaving \(m\equiv\nu_n^{(0)}\bmod C_0\) inside the actual endpoint transforms. R42 relative subgroup/Möbius grouping now restricts the pair transform to a class modulo \(rC_0\), \(r\mid f\mid q\), with shifts multiples of \(q^\#\). An exact relative conductor f in the variable component includes **all** its fixed-factor character pairs, not an assumed sparse family.

Use the R43 exact lag-coefficient Parseval and genuine separated sampling. Its DFT lag coefficient squared sum is \(\ll U^2/(SC_0)L^C\). After the subgroup multiplier \(\varphi(r)/\varphi(q)\), the per-column nonzero-shift Cauchy factor is \(r\sqrt{S/C_0}L^C\). The restricted true pair transform on \(rC_0\) has h-Plancherel bound \(U^3 x^{-2c}/(rC_0)\), \(c<\sigma/6\), and derivative bound with \(U^2\) more. Sampling the actual separated grids in their short band of width \(O(S L^C/(C_0 U))\), paying the divisor multiplicity \(q^\#\mid h'\), gives squared sum \(\ll x^{o(1)}VS U^3 x^{-2c}/(rC_0^2)\) over true columns with \(f\mid q\). Here fixed r-type and n determine the class, independently of q. There are \(O(UV/(Sf))\) such columns up to logs.

The nonzero-shift aggregate is therefore \(\ll U^2V x^{o(1)}\sqrt S C_0^{-3/2} x^{-c}\sqrt{r/f}\). The diagonal's rC_0-lattice full-period bound is \(O(U^2/(SrC_0)L^C)\) before its character multiplier, giving aggregate \(O(U^2V/(C_0 S f)L^C)\). Short-grid Cauchy also gives \(O(U^2V/(C_0^2 f)L^C)\) for the entire positive subgroup. Möbius inversion over \(r\mid f\) only costs the retained log divisor count. Thus the exact variable-part relative group satisfies
\[
 \boxed{
 \sum_{c:f\mid q}|K_c^{(Q)}(f)|
 \ll \frac{U^2V}{C_0^2}x^{o(1)}
       \min\left\{\frac1f,\frac{C_0}{Sf}+\sqrt{C_0 S}\,x^{-c}\right\}.
 }                                                                      \tag{1}
\]
This pays every selected family with the corresponding sum budget, including all \(f\le x^{c-s/2-\delta}\) with a fixed margin, and all their fixed CRT components. It does not pay all top f near q. Fixed M changes constants and thins the grid but does not change the power cutoffs; the natural target is itself class-normalized. The original fixed-log-cell alpha may be replaced by the continuous-ratio proxy at arbitrary log precision as before, using the actual class-normalized operator. No arbitrary post-Cauchy off-diagonal mask is asserted.

## 2. A real multi-slot product AP remainder

A **single** free Q0 ordinary prime cannot pin the small N1 factor n in the compatible geometry, since its exponent lies below \(\sigma<v\). But a fixed finite block of genuine upper ordinary slots can be used jointly, with GRH on each prime polynomial.

Free all ordered slots in bands \(0\le j\le J_0\), \(J_0\) fixed sufficiently large. Their lower total logarithmic exponent is
\[
             2c_1(1-2^{-(J_0+1)})/(c_1+c_2),
\]
approaching \(10/11\). Choose fixed \(\beta>2/3\) strictly below this bound. Each free slot prime has a fixed positive lower exponent \(\eta_{\min}\); their number K is fixed before X increases, and all remain below R. Fix every other actual ordinary label and the entire real group-supported integer, with their original weights. Write their product \(V_0\), the ordered free product t, \(u=V_0t\), \(Y=X/V_0\). On effective support \(Y\ge X^\beta\) with fixed-scale slack.

For a polynomial modulus \(q_1\) all of whose prime factors are disjoint from these free prime ranges, set
\[
 \mathcal T=\sum_{\text{free ordered labels}}\Psi(V_0t/x).
\]
For each reduced b we have the uniform tuple law
\[
 \sum_{\substack{\text{free ordered labels}\\t\equiv b\ (q_1)}}
          \Psi(V_0t/x)
       =\frac{\mathcal T}{\varphi(q_1)}+O(\sqrt Y L^{C_K}).              \tag{2}
\]
All free tuples are genuine units of \(q_1\), so the principal count is exactly \(\mathcal T\). To prove its error, split the K true prime intervals into dyadic boxes \(p_i\asymp P_i\); on a box meeting support \(\prod P_i\asymp Y\) up to fixed factors. There are only \(O(L^K)\) boxes. Mellin inversion separates the smooth function of their product into the phase \(p_i^{it}\) in each prime factor. For every nonprincipal character GRH gives \(O(\sqrt{P_i}L^C)\) for the actual prime polynomial on this dyad, uniformly at polynomial heights, by the log-sharp R31 Perron estimate. Multiplication gives \(O(\sqrt Y L^{C_K})\); smooth cutoff tails beyond polynomial heights are negligible by the trivial product tuple count \(O_K(Y)\). Summing boxes and the normalized character expansion proves (2). No independence of factorization histories is assumed: this is the exact source's factorial-normalized ordered-slot sum before its factorial denominator, and repetitions are permitted.

With one designated free slot \(i_0\) in Q0 held free last, the principal upper is
\[
       \mathcal T\ll (Y/L)
                         \prod_{i\ \mathrm{free},\,i\ne i_0} V_{Q_{j(i)}}.
                                                                         \tag{3}
\]
Indeed fix all other free primes; the designated prime lies in a fixed-ratio interval of conditional height comparable to \(Y/\prod_{i\ne i_0}p_i\), with log height \(\asymp L\) on nonempty support. Use the elementary PNT upper there and then sum the actual reciprocals.

## 3. The false mask is small at the genuine Type II **energy** scale

This section takes \(d=1\). Every false composite N on the hard mask has \(\Omega(N)\equiv1\bmod m_0\), hence at least \(m_0+1\) factors, and its actual least prime r is in C with \(X^\tau<r\le(2X+2)^{1/(m_0+1)}\). Pin such an r, and simultaneously pin the actual true prime n dividing p from the factor dyad. Their coincidence is impossible. Choose M sufficiently large after the fixed free block so that \(1/(m_0+1)<\eta_{\min}\) and \(\beta/2>1/3+1/(m_0+1)\) with margin. Then both n and r are disjoint from all free-slot primes (n is above R). If a pin shares a factor of \(V_0\) its incidence is impossible, since \(p=2V_0t+1,\ N=2V_0t+3\).

The actual fixed Q class, n pin on p and r pin on N impose one unit class of t modulo Qnr. On this progression the true affine values
\[
                   m=(2V_0t+1)/n,\qquad b=(2V_0t+3)/r
\]
satisfy the genuine \(R\)-roughness of m and C-support and \(X^\tau\)-roughness of b; repeated r is permitted. Choose a small fixed sieve cutoff \(y=X^\zeta\) below R and the minimum of the free prime ranges, and fixed divisor-square support \(\mathfrak D=X^{\delta_s}\) with
\[
                    Qnr\mathfrak D\le\sqrt Y X^{-c_1}
\]
for a fixed margin. These small-power exponents can be fixed from the source geometry and compact v-range, then M chosen large enough also that \(X^\tau<y\). All free primes are units at every resulting sieve modulus.

At \(\ell\le y,\ \ell\nmid Qnr V_0\), the two affine bad roots are distinct and nonzero in the unit t variable. Exclude the m-root always and the b-root if \(\ell\notin C\) or \(\ell\le X^\tau\). For each squarefree sieve pin g the bad-root count \(\nu(g)\) is multiplicative, with \(\nu(\ell)\le2\). The actual tuple law (2) gives
\[
       \frac{\mathcal T}{\varphi(Qnr)}
       \prod_{\ell\mid g}\frac{\nu(\ell)}{\ell-1}
                   + O(\nu(g)\sqrt Y L^{C_K})
\]
for these genuine reduced classes. Its principal tuple mass is independent of g. Apply the elementary dimension-at-most-two upper Selberg sieve as in R36/R43, with sufficiently small \(\zeta\) relative to \(\delta_s\); its denominator bound follows from the expected log modulus \(O(\log y)\), and its fixed divisor moments on coefficients pay a total remainder \(O(\sqrt Y\,\mathfrak D L^C)\). The displayed power margin makes this smaller than \(Y/(QnrL^3)\). The argument requires only these upper-sieve bounds, not an asymptotic for a pair of primes.

The Euler upper product for m costs \(O(L^{-1})\); for b it costs
\[
  O(L^{-1})\prod_{\substack{X^\tau<\ell\le y\\\ell\in C}}
                     (1-1/(\ell-1))^{-1}
                    \ll L^{-1}(\zeta/\tau)^{1/m_0}.
\]
The last factor is bounded absolutely for sufficiently large fixed M, \(0<\xi<1/2\), by the fixed-class Mertens endpoint ratio (threshold may depend on M). The omitted V0 prime factors cost \(1+o(1)\) since they exceed \(L^{20}\) and V0 has polynomial height. All fixed Q and n,r factors are harmless. From (3) the actual free tuple upper for fixed V0,n,r is therefore
\[
      \ll \frac{X}{V_0\varphi(Q)nrL^3}
                     \prod_{i\ \mathrm{free},\,i\ne i_0}V_{Q_{j(i)}} .
\]
Sum the exact remaining ordered label factors and the full actual group integer weight \(W_1\), dropping only parity for an upper bound. With the original factorial denominators this reciprocal sum gives \(H_QH_P/V_{Q_0}\); this is the actual source harmonic product, not an independent approximation. Finally \(\sum_{n\asymp V,\ n\ {\rm prime}}1/n\ll 1/L\) and the true narrow C-band r reciprocal sum is \(\ll\xi/m_0+o_M(1)\) by the R45 least-prime calculation. Hence
\[
 \boxed{
 \sum_{\substack{u:\,N\ \mathrm{false\ composite,\ mask}\\
            n\asymp V\ \mathrm{prime},\ n\mid p,\ P^-(p/n)>R}}
           A_0(u)\Psi(u/x)
   \ll (\xi/m_0+o_M(1))\frac{XH_QH_P}{\varphi(Q)L^4}.
 }                                                                        \tag{5}
\]
This counts the true n incidences, and summing extra admissible r pins was legitimate only for this nonnegative upper. All constants are uniform in sufficiently large fixed M after the source geometry (its X threshold depends on M). This is a genuine per-factor-dyad false mass, improving the earlier global model/prime-weight false estimate for this purpose. In particular it is within the original compatible palette-height-below-R geometry, not a replacement by a design with one large ordinary prime.

For the actual weighted matrix let \(W^{\rm false}\) be the subset of physical entries with false N, retaining the same original \(c_{1,e}=B_e/e\). Its total absolute mass over m,e,n is bounded by (5), because the real nonnegative allocation branch partition sums at most one per original product and true n incidence, even if we upper bound either split parity sign by \(A_0\). Cauchy in each column using its true absolute mass bound in §1 gives
\[
 \sum_c c_{1,e}^{-1}
       \left|\sum_m a_{\rm pr}(m)W_c^{\rm false}(m)\right|^2
 \ll \frac{UH_P}{\varphi(Q)L^3}\sum_{m,c}|W^{\rm false}_{m,c}|
 \ll(\xi/m_0+o_M(1))\frac{U^2VH_QH_P^2}{\varphi(Q)^2L^7}.               \tag{6}
\]
To obtain a constant in this statement independent of large fixed M, it is important not to use only \(J_\tau\) in the original column sieve: that could lose \(1/\tau\). Instead use the true \(F_C\) gate as well. In the R36 real column progression, retain the m roughness and the macro h residual exclusion, and for the N-root exclude all non-C primes up to a sufficiently small **fixed** power of the column interval and C-primes up to \(X^\tau\). The N root is still distinct from the other two outside the original slope/pin exceptions and Q; the Euler bound \(O(L^{-1})(\zeta'/\tau)^{1/m_0}=O(L^{-1})\) is uniform by the same endpoint ratio. Choose \(\zeta'>0\) from the fixed column height margin and low-pin budget, then M large so \(\tau<\zeta'\). Group-mask averaging and the factor \(B_e\) are unchanged. The same replacement works in the real row sieve. Consequently the class-normalized column constant used in (6) is uniform under these choices. This check is essential for a genuine small relative constant as M increases.

For \(k=3\), the right side of (6) is \(O((\xi/m_0+o_M(1))UT_{*,Q}/L)\). Thus one may remove the false subset at arbitrarily small **fixed relative** tested-energy cost by choosing M large after the geometry. In linear Cauchy the corresponding error is its square root. This is a real same-matrix pruning of the false masked rows, not a power-saving assertion, and not an assertion for an additional positive-power divisor polynomial (here \(d=1\)). It applies on the stated lower-middle true-prime-n factor range only.

## 4. The actual prime-mask residual

After this pruning the remaining mask is \(1_{N\ {\rm prime}}\) in the prescribed class. Formula (1) again holds with its actual DFT recomputed. The large mixed relative part remains unresolved.

In the original determinant variables \(w=m'h,\ w'=mh'=w+k\), the two values are exactly
\[
       N=\frac{(m'-m)w}{k m'}+3,\qquad
       N'=\frac{(m'-m)w'}{k m}+3 .
\]
The true prime restriction on N,N' is a condition on *both* endpoint factorizations together, not a fixed-periodic function of the stripped positions, and not a prime slot dividing either core. Its size is order X, not the designated small long-prime slot of #011. Thus neither the R44 periodic-mask graph gauge nor the genuine product AP estimate (2) by itself turns this remaining mask into the source shifted theorem. The latter only evaluates simultaneous congruences of the free product, not primality of both affine neighbors.

The new progress is (1), which groups the entire actual fixed CRT coordinate, and (5)–(6), which remove false composite N at the correct per-dyad true energy scale using the whole real ordinary-slot structure. The true prime N high mixed term, full positive comparator and twin-prime infinitude are still unproved.
