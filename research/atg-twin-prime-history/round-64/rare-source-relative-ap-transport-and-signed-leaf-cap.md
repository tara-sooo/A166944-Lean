# R64: relative transport of genuine rare genealogy sources, and its linear-deficit budget

This note concerns the actual signed genealogy, not a model in which inverse affine candidates are automatically prime. It adds a positive relative transport theorem for arbitrary (possibly power-sparse) source families, beyond the fixed known terminal-power pin of R54/R56, and identifies exactly its limitation at the pressure exponent. The analytic lower uses the published Dirichlet GRH input of OpenAI/math family 384, and the residual moment input is R55/R56 (with its stated Hughes dependencies). The signed finite-palette cap in section 1 is elementary. Neither result supplies a new terminal label.

## 1. Prior R02 envelope and its signed leaf-count refinement

Let \(N(p)\) be the literal leaf count of the complete stopped tree and \(e(p)\in\{1,-1\}\) the residue of \(p>3\) modulo six. The actual complementary integer is \(D(p)=p-2e(p)\). A nonterminal has a composite D; at a terminal pair the two members have N=1. Suppose the true terminal set E is finite, with largest endpoint \(M\) (necessarily the upper endpoint of its pair). The R02 envelope \(M(p)=\prod_w t_w^+\) already proves the main product inequality and its fibre interpretation (prime-envelope-chen-weight.md §1). For clarity the following direct signed refinement implies the exact leaf-count consequence of that earlier result. For every prime p>3 we have the **simultaneous signed bounds**
\[
       p\le M^{N(p)},\qquad
       p\equiv-1\pmod6\ \Longrightarrow\ p\le M^{N(p)}-2.       \tag{1}
\]
Every nonterminal of positive sign in fact satisfies
\(p\le M^{N(p)}-2M+2\).

Proof by the actual strict descent. The terminal inequalities hold because every lower endpoint has its upper partner at most M. At a negative-sign nonterminal, \(p=D(p)-2\), and the inductive product bound gives the second inequality. At a positive-sign nonterminal \(p=D(p)+2\); since \(D(p)\equiv-1\pmod6\), at least one child q has negative sign. That literal occurrence has bound \(q\le M^{N(q)}-2\), while the other children have product at most \(M^{N(p)-N(q)}\). There is at least one other occurrence because D is composite. Thus
\[
 p\le M^{N(p)}-2M^{N(p)-N(q)}+2
       \le M^{N(p)}-2M+2.
\]
This uses actual residues, including multiplicity, rather than estimating every shift by its absolute log-loss. In fact the same induction refines the original R02 **unconditional in E-size paired-leaf capacity**: put
\[
        C(p)=\prod_{w\ {\rm literal\ terminal\ leaf}} t_w^+,
\]
where \(t_w^+\) is the larger endpoint of that leaf's true terminal pair. Then \(p\le C(p)\), and a negative-sign root has \(p\le C(p)-2\). In the positive-sign nonterminal case the product of all other children's capacities is at least 7, so the same proof even gives \(p\le C(p)-12\). Each subtree capacity is exactly multiplicative under the genuine nonterminal branching, and the terminal bound is the pair relation itself. Thus
\[
     \log p\le\sum_{t\in E}N_t(p)\log t^+ .
\]
For finite E this recovers (1) and \(N(p)\ge\log p/\log M\), a strictly sharper obstruction than the R63 bound with an added fixed constant in the denominator. If \(M_2<M\) is the largest upper endpoint other than M, count \(R(p)\) literal leaves outside the largest pair. Then also
\[
       \log p\le N(p)\log M-R(p)\log(M/M_2).
\]
Near-optimal finite-palette leaf count would therefore require the dominance of the largest actual pair in the same literal frontier. The unrefined paired-capacity inequality and its nonnegative lower-occupation comparison were already established in R02, so no novelty is claimed for them. These deterministic bounds do not themselves supply any such roots, or a new higher label.

## 2. A relative AP transfer for the full actual residual genealogy

Let W be N, the actual count \(F_{23}\) of internal occurrences of 23, the R02 lower-side occupation \(Q(p)=\sum_{v:e(v)=-1}\log(1+2/v)\), the actual nonnegative envelope defect \(d_0(p)=\log(M(p)/p)\) of R02, or any fixed nonnegative linear combination of these. These observables all satisfy the fixed local shift bounds and bounded terminal hypotheses of R55/R56. In particular \(Q\) and \(d_0\) use the same physical weight as the original R02--03 target, not a replacement leaf count. Write \(c_W\) for its ordinary log slope. As in R56, for sufficiently large fixed Y the compensated observable
\[
 G_Y=W-\frac{c_W}{1-b_Y}(\log-B_Y)
\]
has zero slope, bounded terminal values and bounded local shift error, and the R55 fixed moments apply both to prime dyads and to the ordinary integer dyads on units modulo six. Here \(B_Y\ge0\) is the actual high-terminal literal log mass and \(b_Y\ll1/\log Y\) is its slope. (For N the value on a high terminal is 1, whereas on a low terminal it is \(1-c_N\log t/(1-b_Y)\); the terminal bound is therefore valid even with infinitely many terminals.) Thus for every fixed \(\epsilon>0\), every fixed \(J>0\), and all sufficiently large Z,
\[
 \#\{Z<a\le2Z:(a,6)=1,\ 
             W(a)>(c_W+\epsilon)\log a\}
        \ll_{\epsilon,J,W} Z/(\log Z)^J .                     \tag{2}
\]
Indeed first choose Y fixed so \(c_W/(1-b_Y)<c_W+\epsilon/2\), then use a sufficiently large fixed R55 moment and \(B_Y\ge0\). Fixed finite lists of W may be imposed simultaneously. Under the finite-terminal hypothesis choose Y past all endpoints and obtain the two-sided version \(|W(a)-c_W\log a|\le\epsilon\log a\) with the same exceptional bound. We do not assert this two-sided error to arbitrary fixed log powers without a terminal-size hypothesis.

Fix \(0<\theta<1/2\), \(L=\log X\), and take **any** set \(\mathcal A\) of actual positive integers d coprime to six, with \(5\le d\le X^\theta\). It may be highly sparse and specified by the complete genuine histories of its prime factors. There is no need for uniform distribution of \(\mathcal A\) in any classes. Choose one parent sign, for definiteness \(p\equiv1\pmod6\). For each d, ask for actual primes
\[
 X<p\le2X,\qquad p\equiv1\pmod6,\qquad
     p\equiv2\pmod d .
\]
This is a single reduced progression modulo \(6d\). Under the published Dirichlet GRH, its prime count is
\[
 \frac{\operatorname{Li}(2X)-\operatorname{Li}(X)}
              {\phi(6d)}+O(\sqrt X\log^C X)
       =(1+o(1))\frac{X}{2L\phi(d)},                           \tag{3}
\]
uniformly over all such d, since \(\theta<1/2\) is fixed. Here we use the ordinary individual prime progression consequence of GRH, not an assertion that the sparse set of moduli is eligible for a relative Bombieri--Vinogradov remainder.

On every one of these primes \(a=(p-2)/d\) is an actual positive unit modulo six, in an interval of scale \(X/d\), and \(D(p)=da\) is composite. The genealogy on the same parent has
\[
              W(p)=W(d)+W(a)+O_W(1/X)
\]
for all sufficiently large X. For N and \(F_{23}\) the equality is exact because the root p itself is not the fixed label 23; for Q it is exact because p has positive sign; for \(d_0\) the remaining term is exactly \(\log((p-2)/p)<0\), hence negligible and in the favorable direction for the upper bound. The cofactor may share factors with d; complete additivity includes multiplicity. In (2) take \(Z\asymp X/d\), splitting the slightly translated interval into finitely many dyads if needed. Its exceptional count is \(O_J(X/(dL^J))\), a vanishing fraction of (3) for \(J>1\); the map from a to p is injective for fixed d. This proves uniformly in every d that
\[
 \boxed{\quad
 \#\{p\text{ in (3)}:\ W(p)\le
       W(d)+(c_W+\epsilon)\log((p-2)/d)\}
       =(1+o(1))\frac{X}{2L\phi(d)} .\quad}                    \tag{4}
\]
For finite E the same estimate imposes the corresponding two-sided inequality. This does not assume independence between primality of p and the actual history of a; it removes the bad a by their ordinary integer absolute count **inside each progression's own residual population**.

Consequently the number of good labelled incidences \((d,p)\) is \((1+o(1))X/(2L)\sum_{d\in\mathcal A}1/\phi(d)\). For distinct primes p the multiplicity of labels is at most \(\tau(D(p))=X^{o(1)}\), uniformly by the elementary divisor bound; if all d are prime in a fixed polynomial-height shell, it is at most a fixed constant. In particular, for a fixed \(0<\vartheta<1/2\), suppose an actual source shell \(\mathcal A\subset[X^\vartheta,2X^\vartheta]\) consists of values with \(W(d)\le a_0\log d\) and has cardinality \(X^{\vartheta\sigma+o(1)}\) for \(0\le\sigma\le1\). Using a slightly larger fixed \(\theta<1/2\) in (3), the resulting distinct actual parent cohort has
\[
 \begin{split}
 \#\mathcal P_{\mathcal A}&=X^{1-\vartheta+\vartheta\sigma+o(1)},\\
 W(p)/L&\le (1-\vartheta)c_W+\vartheta a_0+O(\epsilon)+o(1).
 \end{split}                                                   \tag{5}
\]
The upper bound for the count is just the full sum of (3), since
\(\phi(d)=d X^{o(1)}\). The actual positive lower and matching source-incidence exponent remain valid if \(\mathcal A\) is a power-sparse set defined by an arbitrary number of exact descendant constraints. They are not a product of separately resampled prime events.

For example, for any one genuinely known terminal t, choose \(d=t^k\) with \(k=\lfloor\vartheta L/\log t\rfloor\); its scale is \(X^\vartheta\) up to a bounded factor. Then there are \(\asymp_t X^{1-\vartheta}/L\) genuine nonterminal roots, with joint bounds
\[
 \frac{N(p)}L\le (1-\vartheta)c_N+\frac{\vartheta}{\log t}+\epsilon+o(1),
 \qquad
 \frac{F_{23}(p)}L\le (1-\vartheta)c_F+\epsilon+o(1).
                                                                    \tag{6}
\]
The \(F_{23}\) bound gives a fixed proportional linear deficit for sufficiently small \(\epsilon\), genuinely supplied without a new twin. This special fixed-power mechanism is already present in R54/R56; (4)--(5) are its relative full-source generalization. Even with finite E, (6) cannot beat the deterministic cap (1). The count of (6) is power-sparse, not an inverse-log-density family, so the R56 high-terminal compensation cannot be transferred to it at the original root height.

A particularly direct use of (4) is a **relative finite-root terminal-label lower with no additive inverse-log error** in the one-step AP range. Let \(T\subset E\cap[X^\vartheta,2X^\vartheta]\) be any actual terminal subset, \(0<\vartheta<1/2\) fixed. Use d=t for t in T, and \(W=F_{23}\). Every parent in (4) has the literal terminal t as a child of the actual root, and \(F_{23}(p)\le(1-\vartheta)c_F L+\epsilon L+O(1)\). Such a parent has at most \(O_\vartheta(1)\) distinct t from the shell. Consequently there are
\[
     \gg_\vartheta \frac X L \sum_{t\in T}\frac1t
\]
distinct true nonterminal parents in the same root dyad with this genuine low-F bound and a literal high terminal child (empty T gives zero). For a singleton t, even if the mass is much smaller than any fixed log-power error, the parent count in the selected sign is \((1+o(1))X/(2L(t-1))\). The actual log-size path probability of reaching that literal occurrence in one step is \(\log t/\log D(p)=\vartheta+o(1)\). Averaging on all actual primes in the dyad therefore gives \(E h_{\{t\}}(p)\ge(\vartheta/2+o(1))/t\); the same argument in the opposite sign doubles the coefficient, since its root progression is disjoint and its local charge error is \(O(1/X)\) for Q and \(d_0\) (and zero for \(F_{23}\)). This is a uniform true finite-root pointwise lower, not a claim of a \((1+o(1))/t\) full stopped-path asymptotic. It localizes the known terminal supply without presuming any new terminal: the statement is conditional on the actual subset T and cannot make T nonempty.


## 3. Positive weighted transport, and the convex exponent obstruction

One can keep the physical exponential weight all the way through (4). For any fixed \(\lambda>0\), sum \(e^{-\lambda W(p)}\) on the good incidences then divide by the maximal divisor multiplicity. We obtain the genuinely positive estimate
\[
 \sum_{\substack{X<p\le2X\\p\equiv1\bmod6}} e^{-\lambda W(p)}
 \ \ge\
 \frac{X^{\,1-\lambda(c_W+\epsilon)-o(1)}}{L}
     \sum_{d\in\mathcal A}
       \frac{e^{-\lambda W(d)}\,d^{\lambda(c_W+\epsilon)}}{\phi(d)} .
                                                                  \tag{7}
\]
The fixed implied factors absorb p/X in [1,2]. Under finite E, for the same good incidences with two-sided residual bounds, one has a matching exponent with \(c_W-\epsilon\) on the upper side, since a divisor label is always an actual divisor and the full incidence upper from (3) is available. Thus the exponent of this **specified typical-residual family** is exactly the following convex interpolation, up to \(O(\epsilon)+o(1)\). If
\(\sum_{d\in\mathcal A}e^{-\lambda W(d)}
    =X^{\vartheta\sigma_\lambda+o(1)}\)
on a shell of scale \(X^\vartheta\), it is
\[
        (1-\vartheta)(1-\lambda c_W)+\vartheta\sigma_\lambda .
                                                                  \tag{8}
\]
This cannot exceed the greater of the ordinary typical-residual exponent and the exponent already supplied by the low-history source family. Under finite E the bound (8) is two-sided for that family, but not for all primes (exceptional residuals could supply a stronger pressure).

Nor can the positive exponent of an integer source shell beat that of its own prime sources just by being a multiplicative monoid. In fact \(f(d)=e^{-\lambda W(d)}\le1\) is completely multiplicative in the units modulo six. For every s>0 the Euler product \(\sum f(d)d^{-s}\) converges iff \(\sum_q f(q)q^{-s}\) converges, by its positive factors and comparison of \(-\log(1-f(q)q^{-s})\) with \(f(q)q^{-s}\) at large q. The nonnegative abscissae are therefore identical. Equivalently, the upper positive counting exponents including the \(1+\) convention are identical (partial summation or summation over dyads). This applies to each stated W regardless of the size of E. Selecting otherwise unrestricted composite source shells cannot create a better positive weighted exponent by this Euler amplification alone. It does not rule out a stronger arithmetic selection that exploits a non-typical cofactor or genuinely changes the weight itself.

In particular the strategy of propagating an already attained low W/log value through a succession of such normal-residual AP embeddings pays a height fraction of the old counting-rate loss for the same height fraction of the old deficit. Equations (5) and (8) are the precise one-step budget; repeated convex combinations cannot improve the best exponent supplied by their starting sources and the ordinary typical residual. They are not a proof of an upper bound for arbitrary, unprescribed genealogical shapes. To use this relative AP construction to force a new terminal would still require a genuinely stronger low-history source exponent, or a new positive correlation that places a lower-than-typical cofactor on the same root without paying the full source loss.

## 4. What the three published inputs do and do not supply

We rechecked the official OpenAI/math primary PDFs (public main branch retrieved 2026-12-29; paper dates below), rather than interpreting their titles as genealogy claims. These are scope observations, not a new formal replay of the official results.

* Family [021, A quadratic bound for Jacobsthal's function](https://github.com/openai/math/blob/main/preprints/A-quadratic-bound-for-Jacobsthals-function-September-25-2026/paper.pdf), Theorem 1.1, 25 Sept 2026, proves the stronger \(h(k)\ll k^2/(\log\log(3k))^2\). Its equivalent covering statement in the introduction permits precisely **one** prescribed residue at each prime (by CRT), in an ordinary consecutive interval. This can make one genuine affine form free of small divisors. It does not make both \(p\) and \(D(p)\) free of their respective divisors on the same point, where at an odd prime >3 the two excluded residues differ. It does not select a point from the actual prime subset of an interval. Applying it separately to the two affine forms or to two separately translated intervals does not preserve their intersection. No quadratic two-root covering bound is asserted in that theorem. In particular it provides no relative prime-conditioned low-history source in (4).

* Family [029, Primitive roots for every admissible integer base](https://github.com/openai/math/blob/main/preprints/Primitive-roots-for-every-admissible-integer-base-October-4-2026/primitive-roots-all-integer-bases.pdf), Theorem 1.1 and Proposition 2.1, 4 Oct 2026, has a true positive \(x/\log^2x\) lower for each fixed admissible integer base. Its explicit controlled-predecessor construction in §1.3/§2 concerns primes \(p=crQ+1\) with c=2 or 4, a true prime Q above \(x^{.9}\), and prime divisors of r in the single interval \((\exp(L^{.1}),\exp(L^{.3}))\); it permits fixed progression data subject to its local conditions. This controls \(p-1\), not the full prime factorization of \(p-2e(p)\), and its primitive-root condition does not imply that Q or a true divisor of D(p) has low N or F. The earlier R59/R61 use of the primitive-root lower as a finite-residue witness remains valid; no upgraded low-history source exponent for use in (5) is given by that witness alone.

* Family [011, The Poisson--Dirichlet law for prime predecessors](https://github.com/openai/math/blob/main/preprints/The-Poisson-Dirichlet-Law-for-Prime-Predecessors-September-24-2026/paper.pdf), Theorem 1.1, 24 Sept 2026, states fixed finite joint distributions of the ranked log factors of \(p-1\). The introduction expressly separates later recursive independence from this proved root law. Theorem 3.1 is the one-sided marked Type II input with arbitrarily strong **fixed logarithmic** precision; §6 extends marks to both endpoints. The earlier R55/R57 application works with the actual D forms through its specified Hughes-type transfers, not by asserting that the Theorem 1.1 shift is ±2. Even a valid size law on D(p) contains no guarantee that its large pieces lie in a power-sparse set of good-history labels. In a product-shell configuration with total pinned log-height \(\vartheta L\), (3) is an independent individual relative estimate only for \(\vartheta<1/2\). When requiring a substantially larger product of rare labels, an error \(O(X/L^A)\) for every *fixed* A is larger than a proposed model mass \(X^{1-\delta}\) with fixed \(\delta>0\). Thus the positive finite-factor law or the fixed marked relative estimates at inverse-log rarity are not automatically a relative lower at this new sparsity. Extending (4) to nearly full product mass without additional AP or genuinely marked relative input is not justified.

The same distinction applies to the earlier comparison with Banthia's Collatz finite-word routing. A congruence-valid Collatz inverse word gives an actual integer inverse continuation, whereas a congruence-valid arithmetic inverse candidate here still requires genuine primality of every proposed parent. Equation (4) now recovers that relative primality for one AP step with a normal arithmetic residual; it makes no claim about a chain of several simultaneous affine prime values or that the residual itself is a low-history seed. This is a positive limited transfer, not merely a finite-congruence countermodel.

**Conclusion.** We have the signed refinement and finite-palette leaf-count consequence (1) of the prior R02 envelope, a genuine relative rare-source transport (4)--(5) with a matching prime-conditioned cofactor estimate, and the weighted exponent interpolation (7)--(8). This isolates the budget of the transfer at polynomial rarity and prevents counting its propagation as independent source amplification. No independent \(N=o(\log p)\) or inverse-log-dense fixed proportional F deficit is obtained. The required new arithmetic positivity remains distinct from these proved consequences.
