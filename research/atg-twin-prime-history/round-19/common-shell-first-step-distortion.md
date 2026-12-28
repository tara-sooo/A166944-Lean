# Actual common-shell first-step distortion and the limit of fixed AP gap ratios

Paper supplement to Round 18. This uses the same actual high-temperature shell, not independently chosen terminal labels. It provides a necessary real expansion before the common stable profile, and an obstruction to using fixed product finite differences of the original gap-two ratios. It does not prove twin infinitude.

## 1. Conventions and hypotheses

Put \(e(q)=+1\) for \(q=1\bmod6\) and \(-1\) otherwise on primes \(q>3\), \(D(q)=q-2e(q)\), and let \(F(q)=D(q)\), extended completely multiplicatively to positive rationals supported on primes greater than 3 (by taking the quotient). Let \(E\) be the additive, fully oriented terminal vector of Round 17, also extended by differences to these rationals. Thus \(E(F(z))=I E(z)\), where \(I\) exchanges the two endpoints of every genuine pair. If \(E(z)=0\), a sufficiently deep even iterate of \(z\) is exactly 1.

Fix one actual denominator \(A=B^{s+o(1)}\), \(0<s<1/2\), supported on the supplied genuine terminal palette. Consider distinct actual primes
\[
p_i=A u_i-2\in(B/2,B],\qquad p_i=23\bmod30,\qquad i=1,\ldots,N .
\]
The \(u_i\) are positive units of six, of size \(U=B/A\) up to absolute factors. Assume all their prime factors exceed \(B^\xi\), where \(\xi>0\) is fixed. The contemplated short AP also has pairwise coprime cofactors, but this assumption is not needed for the first-step result. All the \(p_i\) are larger than all the prime factors of the \(u_j\). In particular they are disjoint from that support.

The conclusions below regarding equal stable profiles require the **exact** common vector \(E(p_i)\), not just its image in a fixed quotient. Under a finite complete terminal set \(S\), there are only \(O_S((\log B)^{|S|})\) possible vectors in this dyad: the leaf count is \(O(\log p)\) as proved in Round 02, ALL-PRIME-GENEALOGY-TRANSPORT.md. From \(F(p_i)=Au_i\) one gets
\[
 E(A)+E(u_i)=I E(p_i).
\]
Hence the same selection of actual roots also has one common \(E(u_i)\). No separate sampling of the \(u_i\) by terminal type is performed.

The existence of a rough cofactor supply on a prescribed moving shell is a separate sieve input. We use it only where it has been established; this paper does not infer such a supply from the prime count alone.

## 2. Positive first-step separation, before eventual collapse

Define two real rational coordinates on exactly the same physical roots:
\[
 x_i={p_i\over Au_i}=1-{2\over Au_i},\qquad
 y_i={u_i\over F(u_i)}={F(A)\over A}F(x_i).
\]
The latter identity uses the true prime input \(p_i\), not an affine rule for composite \(u_i\). The normalization is a single constant shared by the whole shell. If the stable vector of the \(p_i\) is common, then for all \(i,j\)
\[
 E(x_i/x_j)=0,\quad E(y_i/y_j)=0,\qquad
 F^{2k}(x_i/x_j)=F^{2k}(y_i/y_j)=1
\]
for sufficiently large \(k\) (depending on the actual finite rows).

Assume that no prime factor of the \(u_i\) is terminal. This is the case for all sufficiently large B under finite twins. Then the \(y_i\) are pairwise distinct. To see it, take the greatest prime \(q\) in the support of the reduced rational \(u_i/u_j\). Its signed valuation there is nonzero. Every prime factor of \(D(r)\) for a nonterminal \(r\) is strictly smaller than \(r\), and every prime \(r\) in the support of that rational is at most \(q\). Thus \(q\) does not occur in \(F(u_i/u_j)\). Its valuation in \(y_i/y_j\) is nonzero. Common factors of the two u-cofactors have canceled exactly before this argument, so pairwise coprimality is not needed. This uses one real greatest prime, not a count of alternative local cuts.

Since \(\Omega(u_i)\le \log U/\log(B^\xi)+O(1)=O_\xi(1)\), we have uniformly
\[
 F(u_i)=u_i(1+O_\xi(B^{-\xi})).
\]
Both reduced numerators and denominators of \(y_i\) are therefore \(O(U)\). Distinctness gives the quantitative gap
\[
 |y_i-y_j|\gg U^{-2} \quad(i\ne j).
\]
By contrast, the original ratios satisfy the exact equality
\[
 |x_i-x_j|={2|u_i-u_j|\over A u_i u_j}
 \asymp {|u_i-u_j|\over A U^2}.
\]
It follows for every pair in an interval of width \(W\) that
\[
 {|y_i-y_j|\over |x_i-x_j|}\gg {A\over |u_i-u_j|}
 \ge c\,{A\over W}.                                      \tag{1}
\]
In particular, a fixed AP of step \(d<A\) forces an actual first-step expansion at each adjacent pair, by at least \(cA/d\).

There is a stronger collective statement not requiring an AP. Use the ordinary population standard deviation, with equal weights on these same \(N\) rows. The sorted \(y_i\) have adjacent gaps \(\gg U^{-2}\); the pairwise formula for variance therefore gives
\[
 \operatorname{sd}(y)\gg {\sqrt{N^2-1}\over U^2},\qquad
 \operatorname{sd}(x)\ll {W\over AU^2}.
\]
For \(N\ge2\),
\[
 {\operatorname{sd}(y)\over\operatorname{sd}(x)}
      \gg {A N\over W}.                                    \tag{2}
\]
This is a genuine positive archimedean transfer along one specified step, followed eventually by exact collapse of the same relative ratios. It does not flatten the terminal contribution into a sum over differently selected branches.

For example suppose the prescribed \(A\) has an actual rough-prime-cofactor supply of at least \(cU/(\log B)^C\) across the full dyad, with fixed \(C\). Under finite S, subdivide the full dyad by exact oriented profile. Some resulting class has \(N/W\gg_S(\log B)^{-C-|S|}\) for \(W\asymp U\), and \(N\to\infty\), by the preceding bound on the number of profiles. Alternatively partition into shorter boxes of any fixed positive power width up to U before subdividing; the same conclusion holds for at least one such box. The same class obeys (2), so the relative standard deviation expands by at least
\[
 B^{s+o(1)}/(\log B)^{C+|S|}.
\]
There is no need to invoke Szemerédi or pairwise coprimality for this collective version. Since all x and y tend uniformly to 1, their standard deviations are comparable to those of their logarithms. On the logarithmic scale the common factor \(F(A)/A\) is a translation, so (2) is also an expansion of the actual archimedean log readout by F, independent of the magnitude of this factor.

The profile collapse at the end does not imply a violation of (2), since \(F\) is not a continuous map of real rationals and the earlier common-matrix bounds do not upper-bound the Lipschitz constant of this nonlinear prime-specific operation. The elementary bound \(|y_i-1|\ll_\xi B^{-\xi}\) is also compatible with the lower dispersion \(N/U^2\). For prime \(u_i\) of a common sign, the actual formula \(y_i=u_i/(u_i-2e(u_i))\) gives precisely an archimedean derivative ratio of order \(A\) compared with \(x_i\); no bound uniformly much smaller than \(A\) follows merely from the first-step formula. This last observation is conditional on those prime rows, not a simultaneous prime supply theorem. New arithmetic input would have to control the expansion and final contraction together, or bound the above physical separation on the same high-cofactor class.

## 3. Why fixed AP product differences still do not overcome the true prime places

Now take an actual AP of \(h\ge2\) cofactors
\[
 u_i=u_0+i d,\quad 0\le i<h,\qquad d\ge1,\quad hd=o(U).
\]
Fix any nonzero integer vector \(c=(c_i)\) with \(\sum c_i=0\), independent of \(B\). Let \(t=\#\{i:c_i\ne0\}\ge2\). The same rational contrast
\[
 Z=\prod_i x_i^{c_i}=\prod_i p_i^{c_i} u_i^{-c_i}
\]
has stable vector zero when the chosen profile is common, and the shared \(A\) cancels exactly. There are no newly introduced factors in this rational.

Let \(m\) be the first nonzero integer moment \(\sum_i c_i i^m\). A Vandermonde determinant on the support gives \(1\le m\le t-1\). Taylor expansion at \(u_0\) yields
\[
 |\log Z|\asymp_{h,c} {1\over B}(d/U)^m,\qquad
 |Z-1|\asymp_{h,c} {1\over B}(d/U)^m.                        \tag{3}
\]
For precision, use \(g(u)=\log(1-2/(Au))\). Its convergent expansion on the dyad is
\(g(u)=-\sum_{\ell\ge1}(2/Au)^\ell/\ell\).
The mth Taylor derivative satisfies
\(g^{(m)}(u)/m!=(-1)^{m+1}(2/A)u^{-m-1}(1+O_m(B^{-1}))\).
The lower moments vanish identically. The remaining Taylor terms, bounded by the next derivative on the short interval, cost a relative \(O_{h,c}(d/U)\), proving (3) with a nonzero leading term. In particular the true gap two improves the proximity by an extra \(B^{-1}\) compared to ordinary finite differences of \(\log u_i\).

Nevertheless every actual prime \(p_i\) with \(c_i\ne0\) remains in the reduced numerator or denominator of \(Z\), of valuation exactly \(c_i\). Indeed \(A\) is canceled, \(p_i\) exceeds all u-factors and the other \(p_j\) are distinct. Thus, writing \(\operatorname{rad}(Z)\) for the radical of the product of its coprime numerator and denominator,
\[
 \log\operatorname{rad}(Z)\ge t\log B-O_h(1).
\]
On the other hand \(d\ge1,\ U=B^{1-s+o(1)}\), so (3) gives
\[
 \log {1\over |Z-1|}\le
 [1+(t-1)(1-s)+o(1)]\log B .
\]
The direct high-place radical cost from the true prime sides alone strictly exceeds this proximity by at least \([(t-1)s+o(1)]\log B\). The u-side high places further increase the cost.

For example write \(Z=a/b\) in positive lowest terms, \(a\ne b\). The elementary radical upper \(\operatorname{rad}(|a-b|)\le |a-b|\) gives
\[
 \log{\operatorname{rad}(ab)|a-b|\over\max(a,b)}
 =\log\operatorname{rad}(Z)-\log(1/|Z-1|)+O(1)
 \ge[(t-1)s+o(1)]\log B.
\]
Consequently the usual abc sufficient contradiction based on this upper for the third radical fails by a positive power of B even before accounting for the other genuine high primes. We do not claim a lower bound on \(\operatorname{rad}(|a-b|)\), or exclude a separate powerful-number argument about that integer. Likewise the estimates concern fixed contrasts \(c\); no claim is made for B-dependent coefficients with growing heights.

Thus the AP, the same real prime-gap identities, the common terminal profile and the disjoint high cofactor places do not eliminate the private original primes in any fixed multiplicative finite-difference contrast. The positive first-step dispersion (2) is a different statement; it gives a specific real effect to control in a later coupled comparison, not another criterion asserted to force the desired infinitude.
