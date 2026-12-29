# R72: a genuine relative prime extraction beyond one half using a broad auxiliary tag palette

R71 reduces the final step to a one-sided upper on the closed preceding AP incidence. For a palette of genuine fixed-proportion low tags this is a very demanding rare-scale estimate: the tag harmonic mass can be smaller than every fixed inverse-logarithmic power. Here we give a **positive extraction for a different final layer**. We retain the genuine rare prescribed source below one half, and add an actual polynomial-height palette of negative Gaussian-history primes with sufficiently large fixed reciprocal mass. A dimension-at-most-two upper sieve makes the closed AP mass strictly smaller than the already known preceding true-prime mass. This produces a relative lower on the same actual rare source for genuinely factorable full moduli **strictly above the square-root range**, with a fixed positive exponent margin. The rare source's fixed-proportion low history, when supplied by R68, is retained. This is not an extraction of a last rare fixed-linear palette, nor a near-full \(X^{1-o(1)}\) fixed-linear root supply.

## 1. A uniform one-sided sieve bound with a broad actual auxiliary palette

Put \(L=\log X,\ H=\log L\). Fix numerical \(\gamma=1/200\) and \(R=X^{1/20}\), and use sieve primes up to \(z=X^\gamma\). We first prove that there is an absolute fixed \(C_0\) with the following property for all sufficiently large \(X\).

Let \(d\) be a six-unit integer with \(d\le\sqrt X\). Let \(\mathcal T\) be a finite collection of genuine primes \(5\le q\le z\), coprime to \(d\), and put \(M=\sum_{q\in\mathcal T}1/q\). Count the actual true parents \(p\in(X,2X]\), \(p\equiv1\bmod6,\ p\equiv2\bmod d\), whose actual integer residual \(a=(p-2)/d\) has no factor in \(\mathcal T\). Then
\[
 \boxed{\quad
 C(d,\mathcal T):=\#\{p\text{ as above}:\ q\nmid a
                                      \text{ for all }q\in\mathcal T\}
          \le C_0\frac{X}{L\phi(d)}e^{-M}.
 \quad}                                                         \tag{1}
\]
We use this with \(M\) bounded independently of \(X\) (it will be a sufficiently large fixed number); the interval error below is uniform for any such fixed upper bound on \(M\). In particular \(C_0\) can be chosen independently of the actual tag subset, its later width ratio, and its rarity within the band.

Here is a direct upper-sieve verification, with no assumed prime-conditioned tag distribution. Parameterize \(a\) in its one reduced class modulo six; the parameter interval has length at most \(X/(6d)+O(1)\). For \(\ell\le z,\ \ell\nmid6d\), primality of \(p=da+2>X\) excludes exactly one parameter residue modulo \(\ell\). At \(q\in\mathcal T\) the additional condition \(q\nmid a\) excludes a second, distinct residue. At prime factors of \(d\) there is no such primality exclusion and none of the designated auxiliary tags occurs. Thus the local root count \(\nu(\ell)\) is one or two for the included primes \(\ell\ge5\), with \(g(\ell)=\nu(\ell)/\ell\). For a squarefree product of included primes the CRT intersection count is the interval length times the corresponding multiplicative \(g\), with error \(O(\nu(h))\).

For completeness use elementary Selberg upper coefficients supported on squarefree \(h\le R\) from these included primes. Set \(h_0(\ell)=(1-g(\ell))/g(\ell)>0\), multiplicatively on squarefree integers, and
\[
       \mathcal G_R=\sum_{\substack{h\le R\\h\mid P}}\frac1{h_0(h)},
\]
where \(P\) denotes the product of the included sieve primes (summation here is squarefree). The Selberg square has main quadratic minimum \(1/\mathcal G_R\). This follows directly by writing
\[
 g([h,k])=g(h)g(k)\sum_{r\mid(h,k)}h_0(r),\qquad
 y_r=\sum_{h:r\mid h}\mu_h g(h),
\]
where the \(\mu_h\) are the sieve coefficients with \(\mu_1=1\). Then the quadratic is \(\sum_r h_0(r)y_r^2\) and the constraint is \(\sum_r\mu_{\rm M}(r)y_r=1\), with \(\mu_{\rm M}\) the ordinary Möbius function. Choose \(y_r=\mu_{\rm M}(r)/(\mathcal G_R h_0(r))\) for \(r\le R\), zero otherwise, and invert the finite divisor sums to obtain the coefficients. This inversion gives
\[
 |\mu_h|
 \le \frac{1}{g(h)h_0(h)}
       =\prod_{\ell\mid h}(1-g(\ell))^{-1}
 \le \prod_{\ell\mid P}(1-g(\ell))^{-1}\ll L^2.
\]
Indeed the inversion sum over multiples of \(h\), after division by \(\mathcal G_R\), has magnitude at most \(1/h_0(h)\). The last bound follows from \(g(\ell)\le2/\ell\) at included primes at least five and the usual prime reciprocal estimate.

Write \(V=\prod_{\ell\mid P}(1-g(\ell))\). The sum of \(1/h_0(h)\) over all squarefree divisors of \(P\) is \(1/V\). Under the corresponding normalized positive product law, each \(\ell\) is included independently with probability \(g(\ell)\); its expected total log-height is at most
\[
       \sum_{\ell\le z}2\log\ell/\ell
                    \le 2\log z+O(1).
\]
Since \(\log R=10\log z\), Markov's inequality shows \(\mathcal G_R\ge V^{-1}/2\) for large \(X\). Thus the Selberg square upper is at most \(O((X/d)V)\), plus the sum of intersection rounding errors. The latter is
\[
 O\left(\sum_{h,k\le R}|\mu_h\mu_k|\nu([h,k])\right)
                           \ll R^4 L^4 ,
\]
using simply \(\nu([h,k])\le[h,k]\le R^2\). This is power-small relative to \(X/(dL)\) even at \(d=\sqrt X\), and hence also relative to that scale times \(e^{-M}\) for bounded fixed \(M\). All the sifted points have Selberg square value one, so nonnegativity provides the asserted upper.

Finally the local product has the explicit form
\[
 \begin{split}
 V&=\prod_{\substack{5\le\ell\le z\\\ell\nmid d}}(1-1/\ell)
                   \prod_{q\in\mathcal T}(1-1/(q-1))\\
  &\ll \frac{d}{\phi(d)\log z}\exp(-M).
 \end{split}
\]
This proves (1) with a single constant \(C_0\) since \(\gamma\) is fixed. This proof uses ordinary integer AP counts for the Selberg intersections and the elementary usual prime reciprocal estimates, not an input on the desired two-coordinate prime distribution.

## 2. Choose a broad **real negative Gaussian** palette, then cross the half boundary

Use the fixed compensated zero-slope, nondegenerate observable \(G\) from R67--70. Its R55 fixed Gaussian result (with the stated Hughes dependencies) and the positive variance give fixed constants \(c_1,c_2,c_3>0\) such that on every sufficiently large true-prime dyad of logarithmic height \(v\), a subfamily with reciprocal mass at least \(c_1/v\) satisfies
\[
                  -c_2\sqrt v\le G(q)\le-c_3\sqrt v .            \tag{2}
\]
This is the fixed-width negative Gaussian interval used for actual tags in R67, not a growing-deviation limit.

Choose a fixed ratio \(\mathcal R>1\) sufficiently large in terms of these constants and \(C_0\), and then choose a fixed \(\epsilon>0\) sufficiently small that \(\mathcal R\epsilon<\gamma/2\). In particular we can require \(\epsilon<1/100\). Let \(\mathcal T_X\) be the union of the actual prime families (2) over the complete dyads in
\[
                         X^\epsilon \le q\le X^{\mathcal R\epsilon}.
\]
Summing their positive dyadic harmonic masses and the ordinary prime upper gives
\[
 c_4\log\mathcal R\ \le M_X=\sum_{q\in\mathcal T_X}1/q
                     \le O(1+\log\mathcal R).
\]
The lower follows by summing \(c_1/v\) across the logarithmic height interval \([\epsilon L,\mathcal R\epsilon L]\), whose dyad mesh is the fixed \(\log2\); harmless endpoints are absorbed for large \(X\). Choose \(\mathcal R\) large enough that \(C_0 e^{-M_X}<1/8\) for large \(X\), decreasing \(\epsilon\) afterwards as above. The upper on \(M_X\) is still a fixed constant, however large. These are real prime labels with actual negative history values \(G(q)\); their negative value per unit log-height is going to zero. They are not asserted to be a fixed-proportion rare deficit family.

Let \(\theta=1/2-\epsilon/2\). Let \(\mathcal D_X\) be **any** collection of six-unit integer moduli with all prime factors of subpower height below \(X^\epsilon\), and
\[
                            \log d=\theta L+o(L)               \tag{3}
\]
uniformly. Let their nonnegative weights \(a_d\) be arbitrary. For the concrete applications they will be precisely the genuine rare low-history products, with the normalized factorable coefficients of R70.

For each \(d\), published Dirichlet GRH on the actual reduced mod-\(6d\) class gives
\[
 B(d):=\#\{p\text{ prime}:X<p\le2X,\ p\equiv1\bmod6,\ p\equiv2\bmod d\}
                 =(1+o(1))X/(2L\phi(d))                        \tag{4}
\]
uniformly. Indeed (3) is below one half by a fixed margin. The auxiliary palette is disjoint from the prime factors of \(d\). Applying (1) gives a **strict upper on its actual closed preceding incidence**:
\[
            C(d,\mathcal T_X)\le B(d)/2
\]
for large \(X\). Every retained nonclosed prime root has at least one genuine \(q\in\mathcal T_X\) dividing its actual residual \((p-2)/d\). Consequently
\[
                \sum_{q\in\mathcal T_X}B(dq)
                            \ge B(d)-C(d,\mathcal T_X)
                            \gg X/(L\phi(d)).                   \tag{5}
\]
The sum is an incidence count, and may count a true parent more than once. There is no assumption that the factors of its residual are independent. Every resulting **full** modulus in (5) has
\[
             X^{1/2+\epsilon/3}\le dq
                                  \le X^{1/2+\gamma/2}           \tag{6}
\]
for large \(X\), by (3) and the auxiliary band endpoints. Thus the lower in (5) lives strictly above the square-root range by a fixed positive exponent margin, not on an exceptional subset of individually accessible moduli.

There is a genuine relative normalization on the same selected weights. Put \(\widetilde a_D=\sum_{dq=D}a_d 1_{\mathcal T_X}(q)\). Each \(D\) has a unique such decomposition, since \(d\) uses only lower labels and \(q\) lies in the polynomial-height auxiliary band; in particular \(\widetilde a_D\le1\) if \(a_d\le1\). Coprimality and the fixed upper harmonic bound give
\[
 \sum_D\frac{\widetilde a_D}{\phi(D)}
      =\left(\sum_d\frac{a_d}{\phi(d)}\right)
                      \sum_{q\in\mathcal T_X}\frac1{q-1}
      \asymp_{\mathcal R,G}\sum_d\frac{a_d}{\phi(d)}.
\]
Multiply (5) by \(a_d\) and sum. We obtain the **actual** one-sided relative weighted prime AP estimate
\[
 \boxed{\quad
     \sum_D \widetilde a_D B(D)
                         \gg_{\mathcal R,G}
                            \frac X L\sum_D\frac{\widetilde a_D}{\phi(D)} .
 \quad}                                                        \tag{7}
\]
The weights may have exponentially small normalized mass. All prior estimates were relative for each preceding \(d\), so (7) does not rely on a fixed-logarithmic absolute distribution theorem at the rare mass. For this same full modulus range a matching upper of the form \(\ll(X/L)\sum_D\widetilde a_D/\phi(D)\) follows from ordinary Brun--Titchmarsh, although the pointwise lower at each \(D\) is not proved. The strict gain is specific to the additional broad palette: its large fixed reciprocal mass makes the elementary closed upper smaller than the already known true prime main. This does not provide R71's desired small-\(M\) saving for a rare last palette.

## 3. The full above-half weights can still genuinely be triply well-factorable

For concreteness in (3), let \(u_0=H^2\), restrict the base labels to one dyad \((e^{u_0},2e^{u_0}]\), and give them normalized \(0\le f(q)\le1\) weights. Put \(k_0=\lfloor\theta L/u_0\rfloor\), \(U_0=u_0+\log2\), and
\[
                   a_d=f^{*k_0}(d)/k_0!.
\]
All such integers have (3), with error \(O(k_0+u_0)=o(L)\); repetitions are allowed exactly. R70's padded-factorability argument gives an \(m\)-fold well-factorable weight of level \(Q_0=\exp((k_0+m-1)U_0)\) for each separately fixed \(m\). Put \(Q_T=X^{\mathcal R\epsilon}\). For \(m=3\), and more generally each fixed \(m\) with \((m-1)\mathcal R\epsilon<\theta\), the new weight \(a*1_{\mathcal T_X}\) is \(m\)-fold well-factorable at level \(Q=Q_0Q_T\). Indeed in any prescribed split \(Q=\prod_i Q_i\) at least one \(Q_i\ge Q_T\) (use \(Q\ge Q_T^m\)). Allocate the auxiliary prime slot to that factor, and apply the exact base factorization to the remaining capacities, replacing this \(Q_i\) by \(Q_i/Q_T\). Convolve the base factor in that position with \(1_{\mathcal T_X}\). The resulting coefficients remain 1-bounded because a product thus represented has a unique factor \(q\) from the auxiliary high band, and all its other factors lie in the disjoint base band. This verifies the well-factorability definition for every split. In particular (7) concerns genuine triply well-factorable weights, not just a collection of conveniently splittable moduli.

The total level is \(X^{\theta+\mathcal R\epsilon+o(1)}\); by (6) it exceeds one half at its entire support, albeit still only a small fixed amount beyond it. Despite well-factorability, we did not invoke a large-modulus theorem with a fixed-log absolute remainder to get the lower.

## 4. Actual rare-history consequences and their exact limitation

The additional auxiliary label has \(G(q)<0\) and \(|G(q)|=O(\sqrt L)\) by (2). At the true root counted in (7), write \(D=dq\), and its actual remaining integer cofactor \(a'=(p-2)/D\). All moduli in (6) leave cofactors of polynomial height. The ordinary fixed high moments of the fixed compensated \(G\) from R55 allow deletion of \(|G(a')|>L^{3/4}\): the number of all bad six-unit integers in its own interval is \(O_m((X/D)L^{-m/4})\) for each fixed even \(m\). Multiply by \(\widetilde a_D\) and sum. Taking \(m>4\), this costs \(o((X/L)\sum_D \widetilde a_D/D)\) and so keeps a fixed positive fraction of the relative mass in (7). It makes no independence assumption between the tag and the actual quotient. The eligible prime parent is nonterminal and satisfies
\[
                    G(p)=G(d)+G(q)+G(a')+O(1).
\]
The repeated-factor base product \(d\) can be read off the actual prime predecessor in at most \(2^{O(L/u_0)}\) ways, by the literal count of labels above \(e^{u_0}\) in \(p-2\). The extra polynomial-height factor has at most \(O_\epsilon(1)\) choices. Thus deduplication is again only \(\exp(O(L/u_0))\).

**Sublinear genuine rare source.** Choose the actual R67 dyadic low-profile family \(\mathcal B_j(u_0)\) for the base labels. Its deficit has negative size \(u_0/\ell_j(u_0)\) per tag, ordinary reciprocal mass at least \(u_0^{-1}\exp(-C u_0/\ell_j(u_0))\), and actual tilted mass at least \(u_0^{-1}\exp(c u_0/\ell_j(u_0))\). The exact R70 normalization \(f(q)=1_{\mathcal B_j}\) or \(1_{\mathcal B_j}e^{-\lambda G(q)}/T\) and factorial product formula imply the same count and restored pressure lower of order
\[
             X/L\cdot e^{-C' L/\ell_{j+1}(L)},\qquad
             X/L\cdot e^{c' L/\ell_{j+1}(L)}
\]
on actual distinct primes supported by the **full above-half moduli** just constructed. Here the exponent costs \(k_0\log k_0=O(L/H)\), the deduplication \(O(L/u_0)\), and the residual \(O(L^{3/4})\) are smaller than \(L/\ell_{j+1}(L)\). In the tilted case multiply incidence weights by \(T^{k_0}\); per retained incidence the true \(e^{-\lambda G(p)}\) is at least the restored weight times \(e^{-O_\lambda(L^{3/4})}\), since \(G(q)\le0\). This recovers the tilted conclusion exactly as in R70, now using an established (7) for the modified final slot rather than a hypothetical relative AP input. The negative bracket itself remains of order \(-L/\ell_{j+1}(L)\), not a fixed proportional deficit.

**Fixed-proportion genuine rare source.** Alternatively take the base labels from the actual R68 adaptive terminal-pin family for the same fixed compensated \(G\), with some fixed \(0<\delta<a_0/2\). On its dyad \(u_0\) the actual negative bracket is \(G(q)=-\delta u_0+O(\sqrt{u_0})\). Writing \(\alpha_0=\delta/a_0\), R68 supplies there the positive reciprocal lower
\[
             \sum_{q\ {\rm in\ this\ family}}1/q
                   \ge\exp(-\alpha_0 u_0+
                              c u_0/\ell_{j+1}(u_0))
\]
for fixed \(j\), with logarithmic factors absorbed into a smaller \(c>0\). Here use the unweighted base coefficients \(f=1\) on that true family. Their factorial product reciprocal mass is at least
\[
        \frac1{k_0!}\left(\sum_q1/q\right)^{k_0}
          \ge \exp(-\alpha_0\theta L+c' L/\ell_{j+2}(L)),
\]
where \(k_0=\theta L/u_0+O(1)\), \(\ell_{j+1}(H^2)\asymp\ell_{j+2}(L)\), and Stirling cost \(O(L/H)\) is lower order. The same (7), residual deletion and multiplicity bound give at least
\[
             X^{1-\alpha_0\theta} L^{-1}
                     \exp(c'' L/\ell_{j+2}(L))
\]
actual distinct prime parents with the true fixed negative bracket
\[
                         G(p)=-\delta\theta L+o(L).
\]
Indeed the base deficit sums to \(-\delta\theta L+O(L/\sqrt{u_0}+u_0)\), and the auxiliary and residual errors are \(o(L)\). The full marked product \(D=dq\) is still strictly above one half, and itself has fixed-proportion low cost (the original base carries a fixed fraction of its height). The actual parent population is power-sparse, as it was for R68's fixed-linear rare supply; no improved leading rarity exponent or natural twin-scale count is asserted.

The new positive theorem resolves a restricted version of R70--71: there **is** a relative above-half weighted prime lower for a rare prescribed preceding source if we choose a broad additional palette of actual negative Gaussian labels with sufficiently large fixed harmonic mass. The full weights may remain padded triply well-factorable, and the entire cost is evaluated at the same true root. But this does not establish the missing relative extraction for a final rare fixed-linear tag palette, whose harmonic mass is necessarily much smaller. Nor does it push the marked fraction near one, or supply a fixed-linear low-history cohort at inverse-logarithmic or \(X^{1-o(1)}\) density. The large auxiliary palette is a substantive change of the final factor condition, not a proof of the original small-\(M_f\) soft-closed bound. No new twin endpoint is certified. The proof is paper-level using the indicated R55/R67--68 and published Dirichlet GRH inputs; no new Lean theorem or independent re-verification of those external inputs is claimed.
