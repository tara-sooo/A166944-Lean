# R68: a near-full actual rare-profile rough stop, and the remaining relative prime extraction

This note explores how far R67's genuine sparse low-history sources can be placed at an almost-full product, rather than the GRH parent-AP restriction below the square-root scale. It gives a positive arithmetic **rough-candidate** result at fixed power, with actual source and residual genealogies, and isolates the exact relative prime-extraction input still needed. It also checks the relevant primary shifted-prime and distribution results. A rough candidate is not a prime root; no independent new terminal supply follows.

## 1. A near-full exact source product with a true-prime residual tag

Use a fixed zero-slope compensated observable G from R67 (e.g. \(G=F_{23}-a_0(\log-B_{Y_0})\), with the fixed cutoff \(Y_0\)), and any fixed positive integer \(j\). Fix also \(\lambda>0\) for a weighted version and \(0<\eta<1/10\). Put \(L=\log X\), \(H=\log L\), \(u=H^2\), and \(\ell_j(v)=\log^{(j)}v\). The actual R67 subcohorts (13)--(14), at every sufficiently large child log-height v, have the two-sided negative G bracket and both ordinary and weighted positive lower:
\[
 \begin{split}
 -C_j v/\ell_j(v)&\le G(q)\le -c_j v/\ell_j(v),\\
 |\mathcal B_j(v)|&\ge e^v/v\ \exp(-C'_j v/\ell_j(v)),\\
 \sum_{q\in\mathcal B_j(v)}e^{-\lambda G(q)}
                   &\ge e^v/v\ \exp(c'_j v/\ell_j(v)).
 \end{split}
\]
Here the same actual prime family is used, with all parameters fixed before X; no terminal-set finiteness is assumed. Take the union \(\mathcal T\) of these families over complete dyads in the logarithmic band
\[
                  u\le\log q\le(1+\eta/4)u .
\]
Its ordinary harmonic mass M is at least \(c\exp(-C u/\ell_j(u))\); the weighted harmonic mass \(M_\lambda=\sum_{\mathcal T}e^{-\lambda G(q)}/q\) is at least \(c\exp(c' u/\ell_j(u))\), by summing the positive relative dyadic counts. The constants may depend on the band-width parameter \(\eta\). Every tag has negative G between fixed multiples of \(-u/\ell_j(u)\).

Choose \(K=\lfloor(1-2\eta)L/u\rfloor\) distinct actual tags from \(\mathcal T\), with product d. Since \(u\gg\log K\), even K times the maximum ordinary term \(e^{-u}\), or weighted term \(\exp(-u+O(u/\ell_j(u)))\), is \(o(M)\) or \(o(M_\lambda)\). Hence the actual family \(\mathcal D_X\) of products has
\[
 \sum_{d\in\mathcal D_X}1/d\ge (M/2)^K/K!,
 \qquad
 \sum_{d\in\mathcal D_X}e^{-\lambda G(d)}/d
                         \ge (M_\lambda/2)^K/K!.                \tag{1}
\]
These are two positive sums over the **same** product family, not two unrelated selections. Each d is coprime to six and has \(d/\phi(d)=1+o(1)\), as all its K different factors exceed \(e^u\). Its log-height is in
\[
          [(1-2\eta)L-u,\ (1-2\eta)(1+\eta/4)L] .
\]
For large X this is contained in \([(1-3\eta)L,\ (1-\eta)L]\). Thus the chosen low-profile tags retain a fraction at least \(1-3\eta\) of the ultimate integer log-height. The G value of d lies between fixed negative multiples of \(L/\ell_j(u)\). The factorial loss has log \(O(K\log K)=O(L/H)=o(L/\ell_j(u))\) for fixed j, so (1) gives
\[
 \boxed{\quad
 \sum_{\mathcal D_X}1/d\ge\exp(-C L/\ell_{j+1}(L)),\qquad
 \sum_{\mathcal D_X}e^{-\lambda G(d)}/d
                               \ge\exp(c L/\ell_{j+1}(L)).
 \quad}                                                            \tag{2}
\]
Here \(\ell_j(u)\asymp\ell_{j+1}(L)\). None of these products are asserted to be divisors of actual prime predecessors yet. In particular for small \(\eta\) their scale is well beyond the individual GRH prime-parent AP range used in R67.

For each d leave a free **true prime** factor r in the interval of scale \(A=X/d\), more precisely take
\[
                X< N=d r+2\le2X,\qquad
                r\equiv -e(d)\pmod6 .
\]
Then \(N\equiv1\pmod6\) is a genuine candidate parent of the actual integer \(n=dr\). The prime tag r is of polynomial height, since \(X^\eta\le A\le X^{3\eta}\). The other tags are of height \(e^{O(H^2)}=X^{o(1)}\), so r is the unique largest prime factor of n and identifies d uniquely. There is no divisor-product multiplicity loss here even though d covers nearly all the log-height.

## 2. Relative power-roughness on the actual candidate and the same residual cost

Fix \(0<b<b_0(\eta)\) sufficiently small. We can require \(N=d r+2\) to be \(X^b\)-rough, while r is genuinely prime and has its ordinary centered G cost. More precisely, uniformly for every d in the family,
\[
 \boxed{\quad
  \#\{r\ {\rm prime}: X<dr+2\le2X,\quad
        r\equiv-e(d)\bmod6,\quad P^-(dr+2)>X^b,\quad
                                    |G(r)|\le L^{3/4}\}
                                 \asymp_{\eta,b,G} X/(d L^2).
 \quad}                                                            \tag{3}
\]
The exponent \(3/4\) is any fixed number strictly between \(1/2\) and 1. Unlike an individual parent prime estimate with modulus d, the **initial rough sieve** can be proved by using the free r as the prime variable.

Indeed for a prime \(5\le\ell<X^b\), if \(\ell\mid d\) it cannot divide N. At every other such prime the forbidden condition is precisely one reduced residue \(r=-2d^{-1}\pmod\ell\); thus the prime-variable local density is \(1/(\ell-1)\). The fixed mod6 sign makes N free of 2 and 3 already. For squarefree h composed of these sieve primes, their joint congruence for the true r variable is one reduced CRT class modulo \(6h\). Crucially no factor d occurs in this modulus: d, however large, only specifies the residue. The published Dirichlet GRH gives the r-prime count in the actual interval
\[
 \frac{\operatorname{Li}(2A+O(1))-\operatorname{Li}(A+O(1))}
                 {2\phi(h)}
                               + O(\sqrt A\,L^C)
\]
uniformly over h in the sieve level \(D=X^{\eta/4}\), since \(A\ge X^\eta\). The \(O(1)\) shifts just reflect the exact bounds on N. Relative to \(A/(L^2)\) the sum of the sieve intersection errors up to D is power-small: even \(X^{o(1)}\) times \(D\sqrt A\,L^C\) has ratio \(O(X^{-\eta/4+o(1)})\) after the fixed polynomial logarithmic costs. The standard dimension-one fundamental lemma (lower and upper) for these reduced classes with cutoff \(X^b\) applies when \(b\) is small enough in terms of \(\eta\), i.e. its fixed parameter \(\log D/(bL)=\eta/(4b)\) is sufficiently large. Its local product obeys
\[
     \prod_{5\le\ell<X^b,\ \ell\nmid d}
                  (1-1/(\ell-1))\asymp_b 1/L .
\]
Removing d-divisors in fact changes the full product by \(1+o(1)\), since \(\sum_{\ell\mid d}1/\ell\le K e^{-u}=o(1)\); for a lower, omitting such primes only helps. Combined with the prime r density in one sign class and \(\log A\asymp_\eta L\), this proves the upper and lower \(\asymp X/(d L^2)\) before the G condition.

For that condition, the fixed high moments of G on genuine prime dyads (R55, since the compensation cutoff is fixed) give
\[
        \#\{r\asymp A,\ r\ {\rm prime}: |G(r)|>L^{3/4}\}
                                \ll_m (A/L)\,L^{-m/4}
\]
for every fixed even m. Take m>8, for instance. This **absolute count inside its own actual residual interval** is \(o(A/L^2)\). Thus we can remove these r independently for each fixed d without any assumption that r's history is independent of the N-sieve condition. This proves (3).

Consequently there is a genuine distinct integer population of \(n=dr\), \(X-2<n\le2X-2\), whose actual eligible neighbor \(N=n+2\equiv1\bmod6\) is \(X^b\)-rough. They have true small-profile forests on the n side:
\[
             -C L/\ell_{j+1}(L)\le G(n)
                                     \le -c L/\ell_{j+1}(L).
\]
The residual bound \(L^{3/4}=o(L/\ell_{j+1}(L))\) preserves both sides. By (2),(3) and the unique large r, the count and its positive weight satisfy
\[
 \boxed{\begin{split}
  \#\{n\text{ in this actual selected population}\}
        &\ge X/L^2\ \exp(-C L/\ell_{j+1}(L)),\\
  \sum_{n\text{ in same population}}e^{-\lambda G(n)}
        &\ge X/L^2\ \exp(c L/\ell_{j+1}(L)).
 \end{split}}                                                       \tag{4}
\]
For the second bound use the weighted harmonic sum in (2), the relative r count, and \(e^{-\lambda G(r)}\ge e^{-\lambda L^{3/4}}\). This loses only a smaller amount in the displayed exponent. The formulas use the actual n forest, not a formal root appended before proving its primality. If \(N\) itself were prime, its eligible D would equal n (composite), giving \(G(N)=G(n)+O(1)\); but \(N\) in (3)--(4) has only been proved rough, so it can have up to \(O_b(1)\) genuine prime factors. The root genealogy cannot be inferred from that of n when its neighbor is composite.

This positive power-rough stop retains almost all of the specified low-source products with true residual control, and avoids even the incidence multiplicity at the last integer stage. It is distinctly more than just a model CRT assignment. But it deliberately does **not** use the parent GRH individual AP outside its range, or assert that fixed-power roughness makes \(N\) prime.

## 3. The exact remaining rare-extraction precision on this family

One way to attach actual prime roots to the same rare-source population is the following precisely posed missing estimate. Write \(w(d)=1\) or the actual \(w(d)=e^{-\lambda G(d)}\). A relative lower adequate for this construction is
\[
 \boxed{\qquad
 \sum_{d\in\mathcal D_X}w(d)
     \sum_{\substack{r\ {\rm prime}\\X<dr+2\le2X\\
                               r\equiv-e(d)\bmod6}}
              1_{\mathbb P}(dr+2)
       \ \gg\ \frac{X}{L^2}\sum_{d\in\mathcal D_X}\frac{w(d)}d .
 \qquad}                                                           \tag{5}
\]
An actual lower with only subpower additional loss could also be useful for some counting goals; (5) is the clean relative natural prime-pair scale with the candidate normalization preserved. It is sufficient here even without a history constraint on r: the same fixed high-moment deletion used in (3) costs \(o(X/L^2\sum w(d)/d)\) after summing the actual d weights. Thus (5) would retain all the actual cost brackets in (4) at true original prime parents, with weight \(e^{-O(\lambda L^{3/4})}\) on the residual. The free prime r is an original tree factor when the parent is prime, and the other low-profile labels are not resampled.

Our proved (3) is exactly the positive preliminary version of (5) with \(1_{\mathbb P}(dr+2)\) replaced by its \(X^b\)-rough indicator. A full sieve extraction might replace that last indicator by genuine primality using a relative composite subtraction, or a finite \(\Omega\) phase since the rough candidate has bounded factor count. But every error would have to be small **relative to this actual rare weighted population**. With
\[
                     M_{\mathcal D}=\sum_d w(d)/d
\]
the normalized target error is \(o(X M_{\mathcal D}/L^2)\), not just \(O(X L^{-A})\) for fixed A. In the unweighted case the proved source lower is only \(M_{\mathcal D}\ge\exp(-C L/\ell_{j+1}(L))\). This scale can be much smaller than every fixed negative power of L; the proof gives no stronger lower that would make a fixed-logarithmic error relative. For the weighted case (2) gives a favorable normalized positive pressure mass, but the individual coefficients may themselves have size \(\exp(O(L/\ell_{j+1}(L)))\), so bounded-coefficient estimates cannot be used without accounting for that normalization. Dividing by a coefficient bound can return the rare unweighted scale. No independent relative improvement is proved here.

Even granting (5), a single fixed j has only an \(o(L)\) compensated negative fraction. Closing the independent fixed-proportion deficit from this route requires more than increasing a single sparse product's retention: a growing-depth construction must control *every* genuine residual cost, or make the fraction of unfilled log-height summably small while retaining relative prime births. The raw partial-AP transport of R67 pins a fixed fraction below \(1/2\); through J such prescribed retained levels the represented bottom log mass is at most that fraction to the Jth power, unless the unpinned forests are themselves subjected to a real lower-tail condition. Our near-full candidate d attains retained fraction \(1-3\eta\) at the arithmetic-candidate level, but precisely has not paid genuine prime births. This is a concrete missing transfer, not merely a different description of a successful real-root deficit.

## 4. Primary theorem checks: scope of currently available extraction and moduli

We checked the following actual publicly available mathematical statements in their indicated primary versions. They help locate the missing quantitative input; none is asserted to be a reproduced formal proof by this note.

**Hughes, _Two-point Chowla and multiplicative functions at shifted primes_, [arXiv:2612.15815v1](https://arxiv.org/pdf/2612.15815v1), Theorems 12, 28, 36, and Corollaries 13, 37.** For fixed \(0<\kappa<\vartheta<1/2\) in the stated admissible relation and fixed \(A\), Theorem 12 averages the absolute inner discrepancy between \(\Lambda(ah-\nu)\) and its sieve model over h, where a is a product of one prime in each of \(K_0\) selected geometric subpower bands. Its upper has the absolute scale \(x(\log x)^{-A}\). Multiplicative slot coefficients in the unit disk are allowed, which is a useful flexibility, but not an arbitrary exponentially large normalization. In §2 the bands start at \(L^\kappa\) on log scale (or Theorem 36 allows \(C_\flat\log L\)) and their maximum log scale is \(O(L^\vartheta)\). The number of bands is \(O(\log L)=O(H)\); even using all their geometric stages gives total available marker log-height \(O(L^\vartheta)\). This is a useful amplifier, not the near-full rare source product carrying log-height \((1-o(1))L\).

The near-full *cofactor h* version is very relevant: Corollaries 13 and 37 obtain prime supply in a fixed reduced residue for all but \(O(H'(\log H')^{-A})\) actual cofactors \(h\le H'\), with a small multiplicative extension (subpower or fixed log-power). But an arbitrary R67-type family of low-history h of subpower density \(\exp(-C L/\ell_j(L))\) could be wholly inside that exceptional set. Thus the statement that the corollary works for almost every modulus is not a relative lower for such rare chosen h.

There is a more explicit throughput issue than unspecified constants. In the proof of Theorem 28 and the parameter ordering of Remark 39, its desired bilinear accuracy \(D_*\) is paid by choosing \(E_*>2D_*+2C+8\), \(A_0>E_*+1\) and \(K_0\ge(2E_*+2)/\kappa\) in that order. Thus obtaining a saving \(L^{-D_*}\) through that argument requires a number of marked bands at least linear in \(D_*\), even before any other constants are examined. Only \(O(H)\) disjoint available bands exist in the stated geometry. To dominate the unweighted rare-source scale of (2), an attempted absolute-error implementation of (5) would require a log-saving exponent comparable to \(L/(H\ell_{j+1}(L))\), much larger than H for every fixed j. One cannot simply substitute this growing precision into the fixed-parameter argument; even its stated band-count requirements would fail. This is a limitation of the published parameter implementation, not a theorem excluding every new rare relative improvement. Likewise repeated applications of a fixed-precision absolute estimate do not multiply their savings without new joint control of the actual exceptional sets.

There is also a precise obstruction even if we retain the most immediate sparsity gain from Cauchy's inequality. In the proof of Theorem 28, just after Lemma 30, splitting the multiplier at scale Y gives \(|T_Y|^2\ll(x/Y)Q_{\xi,Y}\), where the actual cofactor coefficient \(\gamma(h)\) disappears from the second factor. For a cofactor support of relative cardinality \(\rho\) in its interval of scale \(x/Y\), this first factor can instead be bounded by \(\sum_h|\gamma(h)|^2\le O(\rho x/Y)\) for unit-bounded coefficients. But the quoted target for the same unconditioned quadratic quantity is \(Q_{\xi,Y}\ll xY L^{-2D_*-4}\). Hence this immediate refinement alone gives only \(O(x\sqrt\rho\,L^{-D_*})\) (up to the retained fixed logarithmic costs), while a relative main on the sparse cofactor family is of order \(x\rho\) times its ordinary local factor. To make even the refined error relatively small at \(\rho=\exp(-C L/\ell_{j+1}(L))\) still requires \(D_*\) of order \(L/(H\ell_{j+1}(L))\), up to a constant factor two. Uniform \(\gamma\) in the fixed-scale lemma is not a quadratic estimate relative to \(\rho^2\). This identifies a concrete place where a new signed residual/physical pairing estimate would be needed, rather than merely changing the first Cauchy prefactor.

**OpenAI/math family 011, _Weighted dilation graphs, smooth shifted primes and totient fibers_ (24 Sept 2026), [public primary manuscript](https://github.com/openai/math/blob/main/preprints/Weighted-Dilation-Graphs-Smooth-Shifted-Primes-and-Totient-Fibers-September-24-2026/paper.pdf), Theorem 1.2, §6--7.** The theorem is a genuine \(x^{1-o(1)}\) lower for primes with \(P^+(p-1)\le x^\delta\) for each fixed \(\delta>0\); it is not a theorem with arbitrary sparse low-history factor palettes, nor is its statement uniform in shrinking \(\delta\), nor a direct shift-\(\pm2\) or fixed-sign counterpart. Earlier rounds adapt particular Type II steps to other shifts rather than silently changing this statement.

Its actual candidate weight \(A(u)=a_Q(u^*)W_1(u)\) in (7.2)--(7.4) puts a fixed number \(r_0\) of prime slots in each of \(O(H)\) geometric log-height bands, one compulsory long rough-integer slot of fixed positive log-height range from (5.3),(6.2), and marked P-groups of fixed positive harmonic mass separated from those bands. The candidate mass is \(X_A\asymp x H_Q H_P/L\) and \(X_A\gg x L^{-C_A}\), by Proposition 7.1. The product of Q-slot reciprocal masses is of fixed log-power order precisely because every ordinary prime slot has reciprocal mass bounded above and **below** by fixed positive constants. Localizing uses a genuine free largest-band prime slot; the same free slot is used in Proposition 7.2 for Type I congruence. The long rough-integer endpoint factor is used for genuine Mellin cancellation in Lemma 5.4. Its full low-history cost is not tested in the smoothness extraction.

Theorem 6.1 has the error \(xL^{-D_*}\) for fixed accuracy and its prescribed band geometry, endpoint coefficient bounds by fixed log powers, fixed marker/list parameters, and independent rough proxy discrepancy (5.4). Its proof, including the diagonal outside factor from (6.7), pays the actual **fixed** log-power coefficient/Fourier costs in (6.10)--(6.12). Section 7 gets its relative prime main by choosing those errors \(o(X_A/L)\) using the established lower \(X_A\gg xL^{-C_A}\). Restricting a large prime slot to a genuine R67 low-profile family may leave only \(\exp(-C v/\ell_j(v))\) reciprocal mass at a slot of log-height v. The product of such rare slot masses on the physical candidate can thus be subpower-small rather than log-power-large; the given lower no longer supplies the required relative comparison. Renormalizing each slot to unit harmonic mass introduces possibly exponential subpower coefficients, outside the stated endpoint bounds when the slot is at polynomial log-height. The prescribed P-group mass lower and the freely varying long rough factor cannot be replaced with arbitrary rare histories without separate work. The original proof uses \(O(H)\) Q-slots of fixed multiplicities; replacing them by our \(K\asymp L/H^2\) tags, all at log-height \(H^2\), changes that candidate geometry and loses the fixed Fourier/allocation costs as well. Even choosing rare slots in the original admissible geometric geometry leaves the same absolute-to-relative error gap. No relative rare source extraction of (5) is claimed by this paper's stated theorem.

The companion paper _The Poisson--Dirichlet law for prime predecessors_, [public primary manuscript](https://github.com/openai/math/blob/main/preprints/The-Poisson-Dirichlet-Law-for-Prime-Predecessors-September-24-2026/paper.pdf), Theorem 1.1 gives fixed finite joint normalized large-factor distributions, explicitly not recursive independent histories. It supplies fixed positive size-band events, not membership of arbitrary power- or subpower-sparse subsets of the actual factor labels. Its marked comparisons do not by themselves identify the history-conditioned joint law at the precision (5).

**Large-modulus relative coverage.** Pascadi, _On the exponents of distribution of primes and smooth numbers_, [arXiv:2505.00653v2](https://arxiv.org/html/2505.00653v2), Theorem 1.3(i), gives signed weighted prime distribution to level \(x^{5/8-\varepsilon}\) for triply-well-factorable weights (part (ii) handles specified well-factorable linear sieve weights); the error in (1.2) is \(O(x/\log^A x)\) for fixed A. Maynard, [arXiv:2006.07088v1](https://arxiv.org/pdf/2006.07088), Definition 2 and Theorem 1.1 gives the earlier \(3/5-\varepsilon\) for triply-well-factorable weights. Lichtman, _Primes in arithmetic progressions to large moduli, and shifted primes without large prime factors_, [arXiv:2211.09641v1](https://arxiv.org/pdf/2211.09641), Theorem 1.4 allows specified quadrilinear coefficient forms and moduli up to \(x^{17/32-\varepsilon}\) in its application, again with fixed-logarithmic absolute error. Its Theorem 1.1 does give a real shifted smooth prime lower for fixed nonzero shift, but without restricting all prime factors to the present low-history source family.

Those results have two independent limitations here. Their fixed modulus exponents do not reach the desired near-full \(X^{1-\eta}\) product range for small \(\eta\). Also, even for a smaller d scale, the absolute error is not relative to an arbitrary sparse source product weight. Smooth support alone does not imply well-factorability for every prescribed split of the level: for an elementary exact obstruction at the tight level \(Q=\max\{d:\lambda_d\ne0\}\) of a nonempty product family with every factor \(>e^u\), choose \(1<Q_1<e^u\), \(Q_2=1\), \(Q_3=Q/Q_1\). Since no divisor of the maximal supported d=Q except 1 fits below \(Q_1\), any purported triply supported convolution vanishes at Q, contrary to its nonzero weight. Padding the level may remove this particular maximum-support obstruction, but does not supply the required simultaneous convolution identities, and cannot cure the absolute/relative error gap. Smooth-number distribution results with smooth numbers as the counted sequence also do not by themselves give prime values of the shifted low-profile integers in (3).

**Status.** The new positive result (3)--(4) keeps an almost-full actual rare-profile product and a genuine normal prime residual on the very same fixed-power rough candidate, at its relative sparse mass. The precise prime birth (5), or a genuinely comparable sparse-cofactor rare-tail lower at that resolution, is not supplied by these available theorem contracts. The upstream fixed-iterated-log child deficit, the near-full integer candidate, and a genuine prime satisfying that same candidate must not be conflated. No independent fixed-fraction prime-root lower at subpower density or proof of twin-prime infinitude is obtained.
