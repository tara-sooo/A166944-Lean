# R49 supplement: retain the low compact tags; exact forced-radius difference and conditional comparison

This supplements routing R49 `compact-prime-tag-model-and-harmonic-envelope.md`, especially its §7 (the complete companion cell test resolves the model central gap). We use the original full #011 parity carrier, fixed R44 class and both R46 measures without modification. The new points are the actual tags below the Selberg radius, the exact forced-radius difference, and the conditional normalization of the outstanding arithmetic test. No new true two-prime comparison is assumed or proved.

## 1. Scale correction and the range that must be kept

Let (L=\log x), (P=2u+1,N=P+2), (R=x^b), (w=L^{A_w}), (a_x=A\Psi), (X_A=\sum a_x), with the same fixed class C of N mod (Q=6M). Use
\[
 dT=a_x1_C1_{N\,\mathrm{prime}}1_{P^-(P)>w},\qquad
 dM=a_x1_C\frac{1_{P^-(N)>w}}{L V(w)}1_{P^-(P)>w}.
\]
Set (\mathcal S=X_A/(\varphi(Q)L^2)), (H'=S_Q K_Q(w)\mathcal S/V(w)\asymp\mathcal S). The genuine prime atom of P in M is ((1+o(1))H'); the corresponding atom in T is the target. Keep the original square (U_R=S_R^2\ge0), with the R46 optimal coefficients (\rho_e) on squarefree e outside Q, restricted to (P^-(e)>w), and its exact signed expansion (U_R(P)=\sum_{E\mid P}\ell_E), (E\le R^2), (P^+(E)\le R), ( |\ell_E|\le3^{\omega(E)}).

**Correction to R46 `PARITY_COMPACT_TAG_SEPARATED_RESIDUAL.md`.** Its first paragraph bounded the logarithmically weighted small-tag tail by (O((\delta^2/b)B_*K_{\rm hi})). This bound does not permit setting \(\delta=b\) and then taking b small at the true prime-atom scale. In fact (B_*K_{\rm hi}\asymp\mathcal S/b) by the ordinary Mertens products (with dependence on b made explicit), so the displayed error is (O(\mathcal S\delta^2/b^2)), not (O(b\mathcal S)) at \(\delta=b\). The exact factor separation for **q>R** in that supplement remains valid. R46's main compact reduction, which takes \(\delta,\epsilon\) sufficiently small *after* b is fixed, is unchanged. One must retain the interval (x^\delta<q\le R) or pay an additional genuine estimate for it.

Fix small b, then (0<\delta,\epsilon\ll_b1). Write (J=1_{P^-(P)>x^\delta}). By R48's actual small-hit bound,
\[
 \sum d i\,U_R(1-J)\ll_b(\delta+o(1))\mathcal S,\qquad i=T,M.
\]
The insertion of J with any bounded phase or log-tag multiplier is therefore paid **once globally**, not once per tag. On J the count \(\Omega(P)\le 2/\delta\) is fixed-bounded and (U_R\le4^{2/\delta}). All repeated-prime rows have total weighted mass (o_\delta(\mathcal S)), including their finitely bounded tag multiplicities, by the ordinary count (O(x^{1-\delta}+\sqrt x)) and the original carrier's fixed-log-power pointwise bound. We may use distinct tags throughout the hard-gated comparison.

## 2. Exact polynomial on a forced actual prime

For an allowed prime q, let (G_q(t)=\sum_{d\le t,(d,q)=1}h(d)) on the original allowed squarefree prime set, (h(p)=1/(p-3)), (g(p)=1/(p-2)). Let (S_t^{(q)}) be the optimal Selberg polynomial with prime q omitted, using
\[
 \rho_e^{(t;q)}=\mu(e)\frac{h(e)}{g(e)}\frac{G_{q,e}(t/e)}{G_q(t)}
\]
and the same restriction (P^-(e)>w) on the polynomial (not on the definition of G). Set (G_q(t)S_t^{(q)}=0) for t<1. These are ordinary coefficient identities, not any new optimum on the actual prime cohort.

On each actual q|P, write (a=P/q) and regard q as omitted from both new polynomials even when q|a. For q∤e, split the full harmonic sum according to the occurrence of q:
\[
 G_e(R/e)=G_{q,e}(R/e)+h(q)G_{q,e}(R/(qe)).
\]
The polynomial terms indexed by qe instead carry the factor (-h(q)/g(q)). Their combination uses (h(q)/g(q)=1+h(q)); this gives the exact physical equality
\[
 \boxed{G(R)S_R(P)=G_q(R)S_R^{(q)}(a)-G_q(R/q)S_{R/q}^{(q)}(a).}                 \tag{1}
\]
The equality holds with the fixed low-rough restriction since q>w and every other divisor is tested in both polynomials at that same restriction. It also holds for q>R, with the second term zero and q automatically absent from the first. Thus a forced q≤R is **not** an unmodified companion square: it is the square of a difference of two normalized optimal polynomials. Squaring the two terms separately loses the conditional forced-hit cancellation. In the independent g model their normalized difference has exactly the harmonic-tail diagonal whose energy is \(G(R)^{-2}\sum_{R/q<r\le R,(r,q)=1}h(r)\) before the low-w condition (R46 and R48); (1) itself needs no independence.

For a nonnegative bounded factor-count multiplier \(\Phi(k)\in[0,1]\), put
\[
 B_q^i=\sum d i\,J1_{q\mid P},\quad
 \mathbf v_q(a)=G(R)^{-1}\big(G_q(R)S_R^{(q)}(a),\ G_q(R/q)S_{R/q}^{(q)}(a)\big)^T,
\]
\[
 A_q^i=\sum d i\,J1_{q\mid P}\Phi(\Omega(P))\mathbf v_q(a)\mathbf v_q(a)^T,
 \qquad e_q^i=(1,-1)A_q^i(1,-1)^T .
\]
Both matrices are PSD. Their required individual statistic (e_q^i\) is exactly the positive conditional tagged square energy. Unit phases can instead be recovered by separate exact-count nonnegative strata. Only the (1,-1) direction is needed; full matrix-norm comparison is a stronger optional condition, not a necessary one. In particular for q>R the vector reduces to the original one-component companion square.

## 3. The missing below-radius part of the model pin law

For (x^\delta<q\le R), all actual terms of the hard-gated q-pin square expansion have divisor product (D=[q,E]\le R^3). Choose (3b<1/2-\kappa_0) with a fixed \(\kappa_0>0\). We may use the full R48 hard-product model L1 law (reversed to P as in R48 finite-phase §5). In particular, for any fixed j≥1 it gives, with total error (o_\delta(\mathcal S)) summed over those squarefree actual D,
\[
 \sum_{u:\,D\mid P(u)} dM(u)\,1_{P^-(P(u)/D)>x^\delta}1_{\Omega(P(u)/D)=j}
 =\frac{H'}{\varphi(D)}D_{\delta,j}(1-\log D/L)+\text{error}_D.
\]
(D_{\delta,j}) is the ordinary finite product density from R48; the error statement is for the **sum of absolute errors over D**. The actual hard gate J is automatic when both D and its complement have the specified prime support. The ordinary proxy theorem uses Dirichlet GRH and the original #011 Type II on the carrier with the other form N logrough, not N prime.

Group original E by (f=E/q^{1_{q\mid E}}), so (D=qf), (q\nmid f). Extend \(\ell_E\) by zero outside its exact support, including all excluded primes. The coefficient of the grouped term is exactly \(\ell_f+\ell_{qf}\). With (t_q=\log q/L,t_f=\log f/L), define
\[
 M_q^\Phi=\frac{H'}{q-1}\sum_{q\nmid f,\ f\le R^2,\ P^-(f)>x^\delta}
 \frac{\ell_f+\ell_{qf}}{\varphi(f)}
 \sum_{j\ge1}\Phi(1+\omega(f)+j)D_{\delta,j}(1-t_q-t_f).                   \tag{2}
\]
All f are squarefree, the empty-product convention is used, and the inner j range is bounded in terms of \(\delta\). The exact addition of factor counts needs no squarefree assumption on P because \(\Omega(qf\cdot P/(qf))=1+\omega(f)+\Omega(P/(qf))\). The complement height is bounded away from zero.

We obtain the individual model pin law
\[
 \boxed{\sum_{x^\delta<q\le R}|e_q^M-M_q^\Phi|=o_\delta(\mathcal S).}           \tag{3}
\]
Indeed after triangle inequality each D can be represented only by its actual prime divisors q, at most (3b/\delta) choices, and (|\ell_f|+|\ell_{qf}|\le 2\cdot3^{3b/\delta}). The R48 summed absolute error thus pays the entire signed normalized square, without a #q or #f loss. This addresses the exact low-compact sector omitted by the earlier separation. Formula (2) can treat the other three entries of the two-by-two conditional Gram separately by expanding their actual two polynomials, but no such stronger comparison is required.

For (R<q\le x^{1/2-\kappa}) use routing R49 §7 instead: the full companion nonnegative exact-count test (J(a)U_R(a)1_{\Omega(a)=k}\) avoids the BV limit on qE. Its ordinary GRH discrepancy has a direct proof by expanding E, fixing j−1 prime factors B, and performing the last-prime nonprincipal character/Mellin sum of length (Y/(EB)\ge x^\delta). The square-root bound is at most (O((Y/E)x^{-\delta/2} L^C/B)); the reciprocal B mass is fixed-bounded and the coefficient harmonic sum \(\sum_E|\ell_E|/E=O_{b,\delta}(1)\). The principal exact full-cell proxy and the low N positive sandwich are those already written in that §7. Thus (3) and their (8) together cover every hard compact prime tag below a fixed half-height margin. Formula (2) counts q even when it is an original divisor-polynomial prime, whereas the companion formula (8) relies on q>R exactly. Neither is a high-q true-side comparison.

## 4. Which true-side comparison suffices, with no false independence

For every q in the compact band (x^\delta<q\le x^{1-\epsilon}\), the physical pin bounds (R46/R49) give (B_q^i\ll_{\delta,\epsilon}\mathcal S/q) and (e_q^i\ll_{b,\delta,\epsilon}\mathcal S/q), with constants fixed before x tends to infinity. For the first upper one uses routing R49 §5 with the micro assignment and sieve cutoff below (x^\delta) rather than below R, so the actual progression q a=1 mod the assignment product remains prime-to-q. The free length (x/q\ge x^\epsilon\) permits the same elementary positive three-root sieve budget. This includes q≤R; for that square energy on the original R46 forced-pin budget (in particular b≤δ_0 if using the entire q≤R range), one moreover has by R46 (1)
\[
 e_q^i\ll_b \frac{\mathcal S}{q}\frac{1+\log q}{\log R}.
\]
The normalizations here do not drop the restriction to the hard gate. No pointwise q envelope before that gate is inferred for arbitrary q above R.

Put \(\nu_q^i=e_q^i/B_q^i\), zero when mass is zero. It is the actual square-and-phase mean conditional on the prime tag, the hard gate and the corresponding true or model N test. It is uniformly bounded for fixed \(\delta\). For (q\le x^{1/2-\kappa}) the **unweighted model tag** has also a known nonzero-scale summed L1 main
\[
 B_q^M\sim_{L^1}\frac{H'}{q-1}D_\delta(1-t_q).
\]
Here the notation is additive: the sum of absolute deviations is (o_\delta(\mathcal S)). The displayed ordinary density includes the prime complement (1/(1-t_q)), so the main itself is \(\gg\mathcal S/q\), even for q≤R. This is R48 with D=q. It is not a lower bound for B_q^T.

Disintegrating the desired signed difference gives a useful one-sided inequality, valid even at zero mass:
\[
 (e_q^T-e_q^M)_+
 \le \nu_q^M(B_q^T-B_q^M)_+ + B_q^T(\nu_q^T-\nu_q^M)_+ .                   \tag{4}
\]
Thus, for a prescribed small fixed \(\eta\), it suffices to bound the two **upper** errors in (4), weighted by (t_q\), in aggregate by \(\eta\mathcal S\). For example harmonic-measure convergence of the scaled positive base-mass discrepancies (q(B_q^T-B_q^M)_+/\mathcal S) and the positive conditional-mean discrepancies suffices by the uniform envelope; a uniform relative bound outside a set of reciprocal prime mass o(1) is enough. This is a sufficient condition, not an asserted necessity; cancellations between q and between the terms of (4) may permit weaker one-sided tests, and the single signed sum \(\sum_q t_q(e_q^T-e_q^M)\) is the actual target. A quantitative alternative is
\[
        \sum_q t_q q\,(e_q^T-e_q^M)_+^2\le\eta^2\mathcal S^2
\]
up to the fixed factor \((\sum_q t_q/q)^{1/2}\) in Cauchy. Neither a per-q absolute inverse-log estimate without the 1/q, nor the old R45 true polylog pin law with only (o(B_*)) total absolute precision before J,U, pays (4). In particular the latter law does not identify a hard-conditioned quadratic mean on the true cohort.

For (q>x^{1/2+\kappa}\), reverse the index: the true cofactor a=P/q is unique and lies in a fixed compact range below the half-height margin. Omit repeated factors on J as above. Since q>R, the energy multiplier (U_R(a)\Phi(1+\Omega(a))\) is now completely determined by a, and (t_q=1-\log a/L+O(1/L)\). Define the actual and model masses (B_a^{i,\mathrm{prime}}=\sum_{a\mid P}d i\,J1_{P/a\,\mathrm{prime}}) over the indicated physical rows. The true and model upper is \(O_{\delta,\epsilon}(\mathcal S/a)\) throughout this compact cofactor range. R48's Eq. (4) by itself only supplies this for a below the small designated-slot pin budget. To extend it use routing R49 §5's **positive assignment/cofactor progression** with the roles reversed: leave the actual prime q in an interval of length \(Y\asymp x/a\ge x^{1/2+\kappa+o(1)}\), pin \(a q=1\pmod {D_1}\) and the fixed class. Choose the micro assignment primes and cutoff below \(x^\delta\), so a is coprime to the assignment product and all free sieve primes. Sieve q itself and the form \(a q+2\) to a small fixed power in T (q to the same power and \(a q+2\) to w in M). The extra banned-u root is \(a q=1\); the three free roots are distinct outside the fixed small primes handled in the class. The actual assigned-prime pins pass the other two tests. The same assignment sum, group random-mask factor and small-level rounding as routing §5 give \(Y H_QH_P/(\varphi(Q)L^3)\), and the explicit model normalizer restores this order in M. This is \(O(\mathcal S/a)\). Constants can depend on the compact cutoffs but not a. The model L1 main is
\[
 \frac{H'}{\varphi(a)(1-\log a/L)}
\]
by R48 with D=a and j=1. Thus the high sector asks only for the **positive excess of this base mass** against the one explicit nonnegative multiplier
\[
 (1-\log a/L)U_R(a)\Phi(1+\Omega(a)).
\]
There is no second varying conditional square mean in this orientation. In particular the actual harmonic measure of exceptional *cofactors* controls this sector, rather than a missing individual high q model law above the BV margin. The total reciprocal mass on the hard a product range is bounded by \(\prod_{x^\delta<p\le x^{1/2}}(1+1/p)=O_\delta(1)\). Boundary windows use the actual prime-q envelope R49 §5 (small exponent change O(1/L)). The balanced strip \(|t_q-1/2|\le\kappa\) costs (O_{\delta,b,\epsilon}(\kappa+o(1))\mathcal S\) in either population. Choose \(\kappa\) last. No true mass main in this reversed prime-complement sector has been proved.

## 5. Connection to R48 finite phases; one endpoint is not two

Let (G_d=1_{\Omega(P)\equiv1\pmod d}\) with d chosen by R48 finite-phase isolation, and choose the nonnegative complement \(\Phi=1-G_d\). Put (T_i=\sum d i\,U_R\) and (Z_i=\sum d i\,U_RG_d\). The R48 small-hit and high-count estimates give (Z_i=\Pi_i+O_b((\delta+o(1))\mathcal S)\) with any previously required small tolerance (choice of d after \(\delta\)). The complement contains no prime row. Exact log conservation, R46's composite near-top bound, and the global hard-gate deletion then give
\[
 T_i-Z_i=\sum_{x^\delta<q\le x^{1-\epsilon}}t_q e_q^i
      +O_b((\delta+\epsilon^2+o(1))\mathcal S)
\]
with constants depending on fixed b (replace log P by L at o(\mathcal S) cost by the actual square upper). The near-top estimate is composite-only, as required. Consequently a lower full-square comparison together with an upper comparison of this **complement** compact statistic and charged errors smaller than the model prime atom suffices. Comparing only compact tags selected by G_d would not recover the prime atom: these are composite tags and their mass was already paid by R48. The two comparisons can also be replaced by the one corresponding adverse signed combination. These are sufficient tests; none is proved by (2)--(4).

Finally a fixed-q one-endpoint contraction of R48 is not a bound for the pure tagged Cauchy energy. In the physical shifted factorization (N=mn), (P=mn-2=2eh+1); on two rows with the same e,n and q dividing **both** neighbors, n and e are units mod q (q>2). Hence (m'\equiv m\pmod q\), and (m'-m=2ek\) implies q|k. The primitive q²-type is precisely the old determinant difficulty, not the q∤k one-endpoint shift. Even at an abstract Gram level a mixed inner product is no upper for the pure tagged diagonal: (W=(1,1), W_q=(1,0), \alpha=(1,-1)\) give \(\langle W,\alpha\rangle\langle W_q,\alpha\rangle=0\) but \(|\langle W_q,\alpha\rangle|^2=1\). One-sided decomposition of a full bilinear Gram may legitimately use the conserved sum of tag weights on one endpoint, but requires a new joint two-row relative arithmetic bound on that same decomposition. The positive one-row pin envelope by itself does not yield such orthogonality or a relative Cauchy factor.

**Status:** the below-radius model L1 law, exact forced-radius square difference, and orientation-specific conditional normalization retain the entire compact band at a charged arbitrarily small fixed relative error. They use the stated R48/R49 model, coefficient, actual positive and ordinary GRH inputs; no positive twin atom, no actual high-q signed conditional comparison, and no equivalence with any stronger full-conductor L1 statement has been claimed.
