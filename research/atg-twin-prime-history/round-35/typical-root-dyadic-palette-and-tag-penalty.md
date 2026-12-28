# Dense moving prime palettes in one true root, and the root-tag penalty

R35 supplement to [R34 quantitative visit weights](../round-34/support-to-quantitative-visit-weight.md). It changes the quantifier from **all labels** below a moving cutoff to **a fraction tending to one of the labels in one dyad**. This reaches every fixed exponent \(c<1\), while retaining the individual visit-weight and literal multiplicity lower on that fraction. We also track the actual dyadic antichain budget and the cost of conditioning the starting prime on a thin true root tag. All statements retain the same R21/R22 external Hughes input. No new endpoint prime is proved to exist.

Write \(L=\log X\) and let \(\nu_X\) be the log-weighted actual prime roots in \((X,2X]\). As in R34, \(h_t(p)\) is the genuine size-biased hitting probability of the actual prime label t in the full stopped tree rooted at p, with \(N_t(p)\) the literal number of t occurrences. For a finite A of true labels let \(h_A(p)\) be the genuine probability of ever visiting some t in A. All these variables are for the original actual factors of \(D(p)=p-2e(p)\), stopped at the first genuine terminal, not for an independently sampled tree.

## 1. Most labels of a moving dyad, in the same individual root

Fix \(0<c<1\), take \(T=L^c\), and choose fixed \(0<\sigma<1\) with \(c(1+\sigma)<1\). Fix \(0<b<1/2\), \(0<s<1\), and set
\[
        \varepsilon_L=L^{-b}+(T^{1+\sigma}/L)^s=o(1).
\]
The scalar argument of R34 §§1--3, before applying its all-label union bound, gives a uniform constant \(a_0>0\) such that for any actual prime \(T\le t<2T\),
\[
 \Pr_{p\sim\nu_X}\!\left(h_t(p)<
            a_0\,\frac{\log t}{t^{1+\sigma}}\right)
            \ll_{b,s,\sigma}\varepsilon_L.                    \tag{1}
\]
Indeed R34 chooses \(M_t=C_{b,\sigma}t^{1+\sigma}\); it is \(o(L)\) uniformly in this dyad, so the threshold variance and Chebyshev bound there apply individually. The restriction \(c<1/2\) in R34's simultaneous theorem was due to summing the failure probabilities over *every* label, not to a failure of its scalar proof when \(1/2\le c<1\).

For any fixed nonempty actual tag \(A\subset\{t\ {\rm prime}:T\le t<2T\}\), define its good-label subset in the particular root p by
\[
          A_p^+=\left\{t\in A:
             h_t(p)\ge a_0\,\frac{\log t}{t^{1+\sigma}}\right\}.
\]
It is a deterministic subset of the same A in that root, not a different choice of starting prime for each t. For any prescribed nonnegative weights \(\omega(t)\) on A with \(\sum_{t\in A}\omega(t)=1\), finite Fubini and (1) give
\[
 \boxed{\quad
 {\mathbb E}_{p\sim\nu_X}\sum_{t\in A\setminus A_p^+}\omega(t)
             \ll_{b,s,\sigma}\varepsilon_L,\qquad
 \Pr\!\left(\sum_{t\in A\setminus A_p^+}\omega(t)>\xi\right)
             \ll_{b,s,\sigma}\varepsilon_L/\xi .
 \quad}                                                        \tag{2}
\]
Here \(\xi>0\) can vary with L. In particular choose \(\xi=\sqrt{\varepsilon_L}\). With probability \(1-O(\sqrt{\varepsilon_L})\), the same actual full tree has the individual lower
\[
       h_t(p)\gg\log t/t^{1+\sigma},\qquad
       N_t(p)\gg L/t^{1+\sigma}                                \tag{3}
\]
for a \(1-o(1)\) fraction of A. Use uniform counting weights for a fraction by cardinality, or normalized reciprocal weights \(\omega(t)=(1/t)/w(A)\) for a fraction of its actual harmonic mass. The two fractions are comparable in one dyad. The literal lower in (3) follows by the telescoping upper on the probability of an occurrence from R34 (8), summed over occurrences of t.

In particular take the whole true prime dyad \(A=\{T\le t<2T:t\ {\rm prime}\}\). Its cardinality is \((1+o(1))T/\log T\) by PNT. On one typical-root set, almost all of these labels satisfy (3), and in particular have distinct actual occurrences in the real tree. Since \(L/T^{1+\sigma}\to\infty\), the guaranteed multiplicity of each good label also tends to infinity. The same conclusion for a fraction of labels is available for every \(c<1\), unlike R34's guarantee for *all* labels simultaneously.

## 2. Real antichain budget, and a stronger good-label mass

Any two distinct literal occurrences whose labels lie in \([T,2T)\) form an ancestor antichain, for sufficiently large T. Indeed if x in this range is nonterminal, every child is at most \((x+2)/5<T\), and all further children descend; if x is terminal there is no child. Thus no one genuine branch can visit two such occurrences, even when their label happens to be the same.

For a particular literal t occurrence in a tree rooted at p, the actual path probability is
\[
       \frac{\log t}{\log p}
       \prod_{\text{nonterminal ancestors }r}
                               \frac{\log r}{\log D(r)} .
\]
As all the ancestors here lie above \(T\) and grow at least geometrically backwards, the product is uniformly \(1+O(1/(T\log T))\), by summing the actual logarithmic displacement \(O(1/(r\log r))\). The antichain occurrence events are disjoint. Accordingly for every subset \(B\subset A\) in this dyad, even one selected after fixing the full root tree,
\[
 \begin{split}
 h_B(p)&=\sum_{t\in B}h_t(p)
       =\frac{1+O(1/(T\log T))}{\log p}
                     \sum_{t\in B}(\log t)N_t(p),\\
 \sum_{t\in B}(\log t)N_t(p)&\le
              (1+O(1/(T\log T)))\log p .
 \end{split}                                                    \tag{4}
\]
The equality with multiplicative error means the two positive sides are within that relative factor; it holds trivially when both are zero. It is a genuine one-dyad antichain budget, not an upper obtained by summing arbitrary overlapping height cuts.

For the complete prime dyad A, (2)--(3) and the PNT directly give
\[
 \sum_{t\in A_p^+}(\log t)N_t(p)
       \gg L T^{-\sigma},
 \qquad
          \sum_{t\in A}(\log t)N_t(p)\le(1+o(1))L              \tag{5}
\]
on the same typical-root set. For any nonempty A in this dyad of actual reciprocal mass \(m=w(A)\), use reciprocal weights in (2): the same individual lower gives \(\sum_{t\in A_p^+}(\log t)N_t(p)\gg L(\log T)T^{-\sigma}m\) on a set of probability \(1-o(1)\). This depends only on the actual mass of A; for the complete dyad \(m\sim(\log2)/\log T\) it reduces to (5).

There is a larger total mass lower on the good labels when A has an inverse-log actual mass. Suppose now that \(m\gg(\log T)^{-B_0}\) for some fixed \(B_0>0\). By R34's actual cohort theorem §4, its support threshold can be taken with
\(V_A\asymp(\log T)/m\) (choose a separate fixed anchor exponent \(<1/B_0\) in R33). As \(T=L^c\), this is \(O((\log L)^{1+B_0})=o(L)\). On a root set with failure at most
\[
      O\!\left(L^{-b}+\big(\log T/(mL)\big)^s\right)
         =O(\varepsilon_L),                                  \tag{6}
\]
the genuine \(h_A(p)\gg m\). The final comparison to \(\varepsilon_L\) holds for fixed \(c>0,B_0,\sigma>0\), since every fixed power of \(\log L\) is smaller than \(T^{1+\sigma}\) for large L. Constants may depend on the fixed cohort lower-power parameters.

Crucially, the bad labels were defined by failure of the actual h lower, rather than by failure of the auxiliary frontier test. The total h-mass on them is therefore at most
\[
   \sum_{t\in A\setminus A_p^+}h_t(p)
      \le a_0\sum_{t\in A}\frac{\log t}{t^{1+\sigma}}
      \ll_\sigma (\log T)T^{-\sigma}\,m=o(m).                 \tag{7}
\]
This uses the genuine actual harmonic mass m and no assumption about the density of A within the dyad. Combining (6), (7), and the true antichain (4) gives on the common set
\[
 \boxed{\quad
 h_{A_p^+}(p)\gg m,\qquad
 \sum_{t\in A_p^+}(\log t)N_t(p)\gg Lm ,
 \quad}                                                        \tag{8}
\]
as well as the individual bounds (3) on a \(1-o(1)\) fraction by (2). The failure bound is \(O(\sqrt{\varepsilon_L})\) when taking \(\xi=\sqrt{\varepsilon_L}\) and intersecting the two actual good-root sets.

For the complete prime dyad, (8) improves the direct mass lower \(L T^{-\sigma}\) in (5) to \(L/\log T\), carried by those labels that individually satisfy (3). For an actual terminal dyad subset A with natural reciprocal mass \(m\gg(\log T)^{-2}\), it gives simultaneously a \(1-o(1)\) fraction of its real terminal labels individually covered with (3), a good-terminal h-mass \(\gg m\), and a good-terminal logarithmic occurrence mass \(\gg Lm\). The total count and mass are from the same actual root. This natural-scale conclusion requires the stated positive mass of an already existing A; it is empty of new-endpoint information when there is no such A. Even if A is very small or singleton, the fraction statement (2) remains valid, though (6)--(8) then need not be available.

## 3. Thin actual root tags and the natural-terminal-scale penalty

An actual mixed selection of roots can be represented by any fixed nonnegative weight \(g_X(p)\le1\) on the true primes in \((X,2X]\). It may be the indicator of a physical subgroup, or a weight defined using each root's own true tree; no statistical independence is assumed. Put
\[
       m_R=\sum_{X<p\le2X}\frac{g_X(p)}p,\qquad
       d_R={\mathbb E}_{\nu_X}g_X(p)>0 .
\]
The selected root law is \(d\nu_X^g=(g_X/d_R)d\nu_X\). Since \(p\asymp X\), \(\log p\asymp L\), and \(\sum_{X<p\le2X}\log p\sim X\), we have uniformly
\[
                   d_R\asymp L m_R .                          \tag{9}
\]
For nonnegative functions \(\Phi\) of the same actual root, \({\mathbb E}_{\nu_X^g}\Phi\le {\mathbb E}_{\nu_X}\Phi/d_R\). In particular (2) on that mixed law becomes
\[
  {\mathbb E}_{\nu_X^g}\!\sum_{t\in A\setminus A_p^+}\omega(t)
                           \ll\varepsilon_L/d_R,\qquad
  \Pr_{\nu_X^g}\!\left(\sum_{t\in A\setminus A_p^+}\omega(t)>\xi\right)
                           \ll\varepsilon_L/(d_R\xi).         \tag{10}
\]
The cohort lower event in (6) also incurs a factor \(1/d_R\). Therefore if \(d_R\gg\varepsilon_L\) in the asymptotically stronger sense \(\varepsilon_L/d_R\to0\), choose \(\xi=\sqrt{\varepsilon_L/d_R}\). On a set of measure \(1-o(1)\) for the **selected** true-root law, it still has a \(1-o(1)\) good fraction of A as in (3), and when the inverse-log cohort mass condition holds, (8) retains its same quantitative lower. This is a loss \(O((L m_R)^{-1})\) in the averaged bad-root estimates, not an assumed relative accuracy on an arbitrary rare selection.

More generally for a single actual terminal cohort \(A\subset[Z/2,Z]\) of natural mass \(m_A=w(A)\gg(\log Z)^{-2}\), allow Z to be much larger than a polynomial of L. R34 provides \(h_A(p)\gg m_A,\ N_A(p)\gg Lm_A/\log Z\) with its uniform failure bound \(O(L^{-b}+((\log Z)^3/L)^s)\) as long as the boundary threshold \(M_A=O((\log Z)^3)\le L\). Thus under the selected true-root law these bounds have failure at most
\[
 \boxed{\quad
 O_{b,s}\!\left(\min\left\{1,\
     \frac{L^{-b}+((\log Z)^3/L)^s}{L m_R}\right\}\right).
 \quad}                                                        \tag{11}
\]
Here \(m_A\) is the actual **target** terminal mass, distinct from the root-selection mass \(m_R\). For a broad genuine terminal cohort of actual mass \(\gg(\log Z)^{-1}\), replace \((\log Z)^3\) by \((\log Z)^2\). These statements concern properties of the entire actual tree and its original unconditioned hitting probabilities once p is fixed. If \(g_X(p)\) is itself the probability of some trajectory event, it does not follow that the same branch conditioned on that event has the same hitting law; only the distribution of roots has been changed here.

For example if \(d_R\gg L^{-\gamma}\) with a fixed \(0\le\gamma<1/2\), one can choose \(b>\gamma\), \(s<1\) sufficiently near one, and \(\sigma>0\) small so that (10) is asymptotically useful for any fixed \(c<1-\gamma\). For (11), when \(\log Z\asymp L^a\), the sufficient conditions are \(a<(1-\gamma)/3\) for a natural terminal dyad (or \(a<(1-\gamma)/2\) for the broad cohort). These are ordinary upper bounds on the cost of a rare actual root selection; no special arithmetic mixing theorem for g_X was used.

A significant obstruction is the choice of the root selection itself as an actual natural-mass terminal dyad: here \(m_R\asymp L^{-2}\), so \(d_R\asymp L^{-1}\), and the above penalty is of order L, exhausting the uniform errors in (10)--(11). This is not just a technical loss. Each such selected root p is itself an actual terminal, so its tree stops immediately, and every other lower label t has \(h_t(p)=0\). Thus a typical-root lower for ordinary roots truly cannot be transferred to this selection. A natural terminal dyad of *target* labels is quite different from a natural terminal dyad used as the *source*. The example is conditioned on the existence of such actual source cohorts; it is not a claim of infinitely many of them.

There is also a broad-box variant of (9)--(11). On a fixed log-height range \([X^{a_1},X^{a_2}]\), \(0<a_1<a_2\) fixed, let the mixed root law be proportional to \(g(p)/p\) on those physical primes. Put \(m_R=\sum_{p}g(p)/p\) on this broad range. Its ordinary whole-box reciprocal mass is \(O(1)\), so the penalty is \(O(m_R^{-1})\) instead of \(O((Lm_R)^{-1})\). Indeed split the true range into ordinary dyads (including enlarged endpoint dyads for an upper); on each, with left log-height \(u\asymp L\), the reciprocal mass of a bad event is at most \(O(u^{-1})\) times its log-weighted dyad probability. Sum over \(O(L)\) such dyads and divide by the true m_R. The same holds for the nonnegative weighted fraction in (10) by Fubini, and the per-t or cohort errors are uniform since \(u\asymp L\) (for a moving target cohort require its threshold \(M_A\) below the lower root-scale logarithm, as is automatic in the useful regime \(V_A=o(L)\)). No theorem for arbitrary small partial prime intervals is required. The penalties become vacuous for a broad source of actual terminal labels with natural reciprocal mass of order \(L^{-1}\), for the same genuine-stopping obstruction.

## Scope

The gain to almost every label of a polynomial-log dyad with any exponent \(c<1\) is a common-root statement about true existing prime labels; it is not the \(c<1/2\) all-label guarantee with the quantifier silently changed. The larger mass lower (8) is genuinely on labels meeting the quantitative individual test and pays its actual cohort mass. Under a finite terminal palette, ordinary nonterminal prime labels still exist in every large dyad and may occupy large branching antichains before their descendants merge into the finite terminal endpoints. None of these support/weight/conditioning estimates forbids that situation or supplies a positive new genuine terminal mass.
