# R68: adaptive known-terminal powers turn an iterlog tilted source into an improved fixed-linear-deficit lower

This is a positive actual-root construction: the deficit is now a fixed proportion of the logarithmic root height, not a sublinear excursion. Its leading rarity remains a positive power, with a strictly favorable subleading exponential gain of every fixed iterlog order. It uses only already known terminal labels for the prescribed powers, and the genuine nonterminal-history source of R67. It does not yield a new terminal lower at the natural \(X/(\log X)^2\) count scale.

Use the fixed compensated observable of R67 with \(W=F_{23}\), positive slope \(c\), and fixed paired cutoff \(Y_0\) containing at least one genuine known terminal pair. Put \(a_0=c/(1-b_{Y_0})>0\), \(B=B_{Y_0}\ge0\) the actual high-terminal logarithmic mass, and
\[
 G=W-a_0(\log-B).
\]
This is slope zero with bounded terminal rewards and bounded local shift error as verified in R60/R67. In particular for every genuine terminal label \(t\le Y_0\) not cut by the paired high-terminal definition, \(F_{23}(t)=0,\ B(t)=0,\ G(t)=-a_0\log t\). All these are identities of actual histories. Fix \(r\ge1\) such distinct already known terminal labels \(t_1,\ldots,t_r>3\), and put \(W_0=\prod_i t_i\). The palette and cutoff are fixed before the height grows, whether or not other terminal labels exist.

We use the R67 routing paper *relative-many-child-deficits-and-conditional-cofactor-variance.md* (the independently audited version in R67). Its inputs are published OpenAI/math family #384 in the Dirichlet GRH prime-AP consequence, R55 (including stated Hughes marked-divisor dependencies) and fixed-dimensional prime upper sieves. Precisely, we need the following two conclusions of R67:

1. For every fixed \(\vartheta<1/2\), \(D_0<\infty\), uniformly over six-unit \(D\le X^\vartheta\) with \(D/\varphi(D)\le D_0\), on the actual primes \(p\sim X,\ p=1\bmod6,\ p=2\bmod D\), write \(a=(p-2)/D\). The count is \(\sim X/(2(\log X)\varphi(D))\) and \(E|G(a)|^2\ll_{\vartheta,D_0,G}\log X\). The latter is the true prime-conditioned cofactor bound, not a Gaussian replacement of that cofactor.
2. For every fixed \(j\ge1\), fixed \(\lambda>0\) and sufficiently large \(z\), there is an actual prime subcohort \(\mathcal B_j(z)\subset(e^z,2e^z]\) with
\[
 -B_j z/\ell_j(z)\le G(q)\le-b_j z/\ell_j(z),\qquad
 \sum_{q\in\mathcal B_j(z)}e^{-\lambda G(q)}
                 \ge \frac{e^z}{z}\exp(\gamma_j z/\ell_j(z)), \tag{1}
\]
where \(\ell_j(z)=\log^{(j)}z\) and \(\gamma_j,b_j,B_j>0\) are fixed constants. The count and weighted conclusion concern the same real prime source. No uniform result as \(j\to\infty\) is used.

## 1. Gain from the actual tilted high-prime product

Put \(v=\log X\), \(z=(\log v)^2\). Fix the desired proportional deficit \(0<\delta<a_0/2\), and let \(\alpha=\delta/a_0\). Choose a fixed \(\beta>0\) with \(\alpha+\beta<1/2\), leaving a strict margin. Apply (1) with \(\lambda=1/a_0\) (not \(1/c\) unless those slopes coincide), a fixed \(j\), and the **single** dyad \(e^z<q\le2e^z\). Define its tilted reciprocal mass
\[
 M_z=\sum_{q\in\mathcal B_j(z)}e^{-G(q)/a_0}/q
           \ge(2z)^{-1}\exp(\gamma_j z/\ell_j(z)).
\]
Let \(K=\lfloor\beta v/z\rfloor\) and select \(K\) distinct actual primes from this one cohort; let \(d\) be their product. For large \(X\) all these q exceed \(Y_0\) and none is one of the prescribed terminals. The maximum tilted reciprocal atom is at most
\(\exp(-z+B_j z/(a_0\ell_j(z)))\). Its product with \(K\) is \(o(M_z)\) since \(z=(\log v)^2\). At each slot we therefore retain at least \(M_z/2\) of the tilted reciprocal mass after excluding previous selections. Division by the exact \(K!\) ordered multiplicity gives
\[
 \begin{split}
 \mathcal H:=\sum_{d}\frac{e^{-G(d)/a_0}}d
     &\ge \frac{(M_z/2)^K}{K!}\\
     &\ge \exp\!\left(k_j\frac{v}{\ell_{j+1}(v)}\right)
       \qquad(k_j>0\text{ fixed}). \tag{2}
 \end{split}
\]
Indeed the positive leading log in this lower is \(K\gamma_j z/\ell_j(z)\), and the entropy costs are \(O(K\log z+K\log K)=O(v/\log v)=o(v/\ell_j(z))\). For fixed \(j\), \(\ell_j(z)\asymp\ell_{j+1}(v)\) (a factor two at \(j=1\), asymptotic equality for \(j\ge2\)). We also have uniformly over these **actual squarefree products**
\[
 \log d=\beta v+O(K+z),\qquad
 G(d)=-\Theta_j(v/\ell_{j+1}(v)),\qquad
 d/\varphi(d)=1+o(1).                                         \tag{3}
\]
The last estimate is from \(\sum_{q\mid d}1/q\le K e^{-z}\). This is a reciprocal count of supplied products, not an independence assumption for prime children of a real root.

## 2. Use the deficit of each product to reduce its known-terminal pin

For each \(d\) of (2), choose known-terminal powers
\[
 A=\prod_{i=1}^r t_i^{e_i},\qquad e_i\ge1,\qquad
 s_d\le\log A\le s_d+\log t_r,\qquad
 s_d=\frac{\delta v+G(d)+C_0\sqrt v+C_1}{a_0}.                  \tag{4}
\]
Here \(C_0,C_1\) will be fixed large constants from the actual cofactor bound and the bounded shift/log-dyad errors. Crucially the exponent of \(A\) is **adapted to the actual signed deficit \(G(d)\)**, so a more negative \(G(d)\) requires a smaller terminal pin. By (3), \(s_d=\alpha v-o(v)>0\), uniformly. In particular every such total modulus \(D=A d\) satisfies for a fixed \(\vartheta<1/2\)
\[
 D\le X^{\alpha+\beta+o(1)}\le X^\vartheta,\qquad
 D/\varphi(D)\le D_0
 \tag{5}
\]
with a fixed \(D_0\), since the terminal support of \(A\) is fixed and disjoint from \(d\).

There are \(\gg v^{r-1}\) distinct choices of \(A\) for each \(d\), uniformly. If \(r=1\), take the one integer ceiling exponent of \(t_1\). If \(r\ge2\), select each of the first \(r-1\) exponents between 1 and \(\lfloor\alpha v/(4r\log t_i)\rfloor\); then the last is the ceiling of the remaining required logarithmic mass divided by \(\log t_r\), which is positive and places the product in the interval (4). Unique factorization gives distinct \(A\). This is only a count of powers of the already supplied terminal primes, not any procedure for finding prime factors.

Use actual prime roots \(p\in(X,2X],p=1\bmod6,p=2\bmod D\). Since \(A\) contains \(W_0\), the additional condition \(a=(p-2)/D=1\bmod W_0\) is the reduced progression \(p=D+2\bmod D W_0\), together with the original sign. Its residue is a unit at every prime dividing \(D W_0\), and \(\varphi(DW_0)=W_0\varphi(D)\). Uniform GRH with the margin (5) shows that this subclass has relative probability \(1/W_0+o(1)\) in the original progression. The true conditioned residual estimate in R67 (input 1) gives \(\Pr(|G(a)|>C_0\sqrt v)\ll C_0^{-2}\) in the **whole** progression. Choose the fixed \(C_0\) large enough that this is \(<1/(4W_0)\) uniformly. Thus a fixed positive fraction of the actual parent roots have both \(a=1\bmod W_0\) and \(|G(a)|\le C_0\sqrt v\). In particular the number retained for each \(A,d\) is
\[
 \gg \frac{X}{v\varphi(D)}\ \ge c_0\frac{X}{v A d}.
 \tag{6}
\]
The exact small terminal exponents in a retained \(D(p)=A d a\) are exactly those of \(A\): \(d\) is coprime to \(W_0\), and so is \(a\). The positivity of this sub-class lower was proved using GRH and a Markov bound before deduplication, not by presuming residual independence.

At the actual parent the stopped shift is nonterminal, and complete additivity plus the bounded shift discrepancy gives
\[
 G(p)=G(A)+G(d)+G(a)+O(1),\qquad G(A)=-a_0\log A.
\]
By (4) and the retained cofactor bound, this lies in
\[
       -\delta v-O(\sqrt v)\ \le G(p)\ \le-\delta v-a_0\log 2, \tag{7}
\]
provided \(C_1\) exceeds \(a_0\log2\) plus the fixed shift error. Thus this is a two-sided **fixed-proportion** negative bracket for the actual compensated observable. Its physical form is
\[
 F_{23}(p)+a_0 B(p)=a_0\log p+G(p)
                           \le(a_0-\delta)v,                     \tag{8}
\]
with lower bound \((a_0-\delta)v-O(\sqrt v)\) for this compensated cost.

## 3. Counting the same genuine parents and the gain over a fixed terminal pin

The adaptive power size (4) implies
\[
 A^{-1}\ge c_1 X^{-\alpha}
            e^{-G(d)/a_0}e^{-C_0\sqrt v/a_0}.
 \tag{9}
\]
This is the central comparison: the tilted mass of real history tags in (2) is now a *saving in the required terminal power size*, not just a favorable soft weight on a typical root. Summing (6) over all \(A,d\) gives at least
\[
 c_2 X^{1-\alpha}v^{r-2}e^{-C_0\sqrt v/a_0}\,\mathcal H
\]
actual labelled incidences. For a fixed physical parent the exact known-terminal exponents determine \(A\) uniquely. There are at most \((v+O(1))/z\) distinct prime factors in its \(d\)-band, hence at most \(2^{O(v/z)}\) possible such products \(d\). Divide by this genuine upper multiplicity. By (2) the loss \(O(v/z+\sqrt v)\) in the exponent is \(o(v/\ell_{j+1}(v))\) for each fixed \(j\). Consequently for some fixed \(\kappa_{j,\delta}>0\), on **every sufficiently large actual dyad**:
\[
 \boxed{\quad
 \#\{p\in P_X:\ (7)\text{ holds, and hence }(8)\}
   \ \gg\ X^{1-\delta/a_0}\,
               v^{r-2}\exp\!\left(\kappa_{j,\delta}
                                   v/\ell_{j+1}(v)\right).
 \quad}                                                        \tag{10}
\]
The constants depend on the fixed input data, including \(j,Y_0,\delta,\beta\), the actual observable and the prescribed finite set; no growing-depth result is used. All q labels, their true history deficits, the terminal power, the prime parent and the residual bound occur on the *same* physical incidence. A fixed terminal pin alone would yield this leading \(X^{1-\delta/a_0}\) exponent but lose at least the square-root safety margin when the conditional cofactor is paid. Formula (10) gives a strictly positive, iterlog-order subleading exponential gain, and a fixed linear deficit rather than R67's sublinear excursion. The gain uses precisely \(\lambda=1/a_0\) in (1); an unweighted tag lower with arbitrary rarity constants in place of its tilted sum would not give (2) and (9) together.

For this actual construction the leading power exponent cannot be improved merely by increasing its labelled multiplicities: all \(A\) in (4) have \(\log A=\alpha v-o(v)\), their support is the fixed finite set of terminals, and there are at most \(O(v^r)\) such exponent vectors overall. Every retained root has \(A\mid p-2\). Counting ordinary multiples across these possibilities gives \(O(v^r X^{1-\alpha+o(1)})=X^{1-\alpha+o(1)}\). Thus (10) improves the genuine lower *within* this power-rate, not a disguised inverse-log-density result.

## 4. Raw history cost and the remaining barrier

Under the finite-terminal alternative choose the fixed paired cutoff beyond every terminal, so \(B=0,\ a_0=c\). For each fixed \(\eta\in(0,c/2)\), take \(\delta=\eta\) in (10). This gives true ordinary prime roots with
\[
 (c-\eta)v-O(\sqrt v)\le F_{23}(p)\le(c-\eta)v
\]
and the actual lower \(X^{1-\eta/c}v^{r-2}\exp(\kappa v/\ell_{j+1}(v))\). This is a valid positive *fixed-proportion* low-tail source even in the hypothetical finite-terminal setting; it is power-sparse, and hence is fully consistent with R66's unconditional natural \(1/v\)-scale tail calibration (and with the smaller finite-terminal tail).

One can also get a raw fixed-proportion upper on the actual \(F_{23}\) **without** assuming the terminal palette finite. Indeed \(B\ge0\) and \(a_0\to c\) as the fixed cutoff is chosen large, because \(b_{Y_0}\ll1/\log Y_0\). Fix \(\eta\in(0,c/2)\), choose a fixed \(Y_0\) sufficiently large that \(a_0/2<c-\eta\), and let \(\delta=a_0-(c-\eta)\in(0,a_0/2)\). Then (8) gives \(F_{23}(p)\le(c-\eta)v\) on all the same roots. Their count satisfies (10) with exponent
\((c-\eta)/a_0=1-\delta/a_0\), as close as desired to \(1-\eta/c\) by the preceding fixed cutoff choice. Here the **two-sided** bracket (7) is for the specified compensated observable, not a two-sided raw \(F_{23}\) claim when high terminals can occur. This distinguishes unconditional-in-terminal-size raw upper supply from the sharper finite-terminal identity.

No current relative comparison used here reaches the natural probability \(1/v\) for this fixed-proportion tail. Indeed the positive construction (10) has leading rarity \(X^{-\delta/a_0}\). To force the arbitrary fixed positive deficit by the **pin and typical residual method** with only individual GRH at (5), the total selected log mass is \(<v/2\); since \(F+a_0 B\ge0\), its most negative possible \(G\) per log mass is \(-a_0\). Thus a typical \(O(\sqrt v)\) residual cannot by this mechanism supply a deficit \(\delta\ge a_0/2\). A different relative residual selection or near-full pin estimate is needed.

The relevant direct Hughes input also does not by itself cover this rarity: [Theorem 12, arXiv:2612.15815v1](https://arxiv.org/html/2612.15815v1) gives arbitrary **fixed** logarithmic error \(X(\log X)^{-A}\) for a fixed-size set of marked prime bands, with bounded product weights and the absolute sum over cofactors. It does not give a relative error on a cofactor set of density \(\exp(-C v/\ell_j(v))\), or on a growing product of K rare prime labels with that mass. The lower-start version (Theorem 36 and Remark 39) keeps fixed exponent parameters, choosing its lower-start constant last after the accuracy; it is not a growing-accuracy relative estimate. Our use of GRH up to the strict half-power modulus and the actual conditioned residual avoids this extrapolation. Neither it nor the genuine positive source (10) establishes a new terminal count. This is a paper proof with the stated R67 analytic inputs; no new Lean theorem is asserted.

## 5. A cold-temperature leading-power improvement

This same fixed-linear-deficit source also improves the leading weighted power at sufficiently cold **fixed** temperature, not only the subleading exponent. For every fixed \(\lambda>0\), (8),(10) give
\[
 \sum_{X<p\le2X}e^{-\lambda(F(p)+a_0 B(p))}
 \gg X^{(1-\alpha)(1-\lambda a_0)}
       v^{r-2}\exp(\kappa_{j,\delta}v/\ell_{j+1}(v)),
 \qquad 0<\alpha=\delta/a_0<1/2 . \tag{11}
\]
The exponent equals \(1-\lambda a_0+\alpha(\lambda a_0-1)\), and hence is strictly larger than the R67 typical-scale pressure exponent \(1-\lambda a_0\) when \(\lambda a_0>1\). At \(\lambda a_0=1\), this says that the positive tilted iterlog surplus is supplied by an actual **fixed proportional deficit** cohort, not just the sublinear cohort of R67. The leading cold-power advantage itself comes from the known-terminal pin, while its strictly positive boundary surplus is the new adaptive gain.

In the R59 notation \(b(\lambda)=\sup\{b\ge0:\sum_p e^{-\lambda F(p)}p^{-1+b}<\infty\}\) for the raw 23 count, the raw weight is at least the compensated weight. On the dyad in (11), multiplication by \(p^{-1+b}\) gives a lower of fixed logarithmic factor and positive iterlog surplus times \(X^{b-\alpha-(1-\alpha)\lambda a_0}\). In particular the sum diverges at and above \(b=\alpha+(1-\alpha)\lambda a_0\) for every such fixed \(\alpha,Y_0\). This proves \(b(\lambda)\le\alpha+(1-\alpha)\lambda a_0\). If \(\lambda c>1\), first let \(\alpha\uparrow1/2\) through fixed choices, then choose larger and larger fixed paired cutoffs \(Y_0\) so that \(a_0\to c\). No growing-parameter estimate is needed. Thus, unconditionally in the size of the terminal set,
\[
 \boxed{\qquad b(\lambda)\le(1+\lambda c)/2<c\lambda,
                     \qquad \lambda c>1.\qquad} \tag{12}
\]
For each fixed cutoff and \(\alpha<1/2\) the boundary divergence in its own bound follows from the positive surplus in (11). We do **not** assert boundary divergence at the limiting half-power exponent of (12). The raw exponent improvement over \(1-\lambda c\) can likewise be seen at a sufficiently large fixed cutoff when \(\lambda c>1\). This gives a genuine quantitative restriction on the cold convergence abscissa; it does not control its derivative at \(\lambda=0\), or force a lower for the endpoint atom. In particular the relatively small fixed Ford convergence exponents considered in earlier rounds are compatible with (12).
