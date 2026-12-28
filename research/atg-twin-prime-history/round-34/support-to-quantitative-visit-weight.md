# From full support to simultaneous quantitative actual visit weights

R34 consequence of R33's [moving-delay support amplification](../round-33/moving-delay-support-amplification.md), R21's labelled first-passage law, and the uniform **scalar** moving-threshold variance of R22 ([individual-root-boundaries.md](../round-22/individual-root-boundaries.md), (3)). The external Hughes input is retained. The key distinction is that we first put a bounded test of fixed positive mean on a high threshold frontier and only afterwards use a lower bound for one genuine occurrence of the desired label. We do not improve the absolute R22 variance directly on the rare terminal atom.

Let \(L=\log X\), \(\nu_X\) be the actual log-weighted prime root law on \((X,2X]\), and let \(h_t(p)\) be the actual size-biased branch probability of visiting the true prime label \(t>3\), stopped at the first genuine terminal. (For a terminal t this is its actual absorption probability.) Let \(N_t(p)\) be the number of literal occurrences of t in the full supported factor tree, including repeated appearances on different branches. If t is nonterminal these are internal occurrences, not leaves. All the trees and their factors are the ones obtained from the actual \(D(p)=p-2e(p)\).

**Theorem.** Fix \(0<c<1/2\). Choose any fixed \(\sigma>0\) with \(c(2+\sigma)<1\), then choose constants
\[
 c<b<1/2,\qquad \frac{c}{1-c(1+\sigma)}<s<1.
\]
On one common set of roots of \(\nu_X\)-probability
\[
    1-O_{c,b,s,\sigma}\big(
                L^{c-b}+L^{c-s(1-c(1+\sigma))}\big)=1-o(1)
\]
we have **simultaneously for every true prime \(5\le t\le L^c\)**
\[
 \boxed{\quad
  h_t(p)\gg_{b,\sigma}\frac{\log t}{t^{1+\sigma}},
       \qquad
  N_t(p)\gg_{b,\sigma}\frac{L}{t^{1+\sigma}} .
 \quad}                                                        \tag{1}
\]
This includes all actual terminal endpoints in that palette on the same root set. The conclusion also holds for uniform roots over the true primes in the dyad. It does not claim \(h_t(p)/\lambda_t\to1\) simultaneously. The guarantee is a quantitative lower rather than only support coverage.

## 1. A fixed-positive-mean test on an actual high frontier

Write \(G_t=\{q:\text{the full true tree of }q\text{ visits }t\}\). R33 gives uniformly over all true t, and over root dyads of left log-height u,
\[
          \Pr_{q\sim\nu_{e^u}}(q\notin G_t)
                      \ll_\sigma\min\{1,t^{1+\sigma}/u\}.
                                                                    \tag{2}
\]
For arbitrary real \(M\ge C_\sigma t^{1+\sigma}\), summing this over ordinary prime dyads within or covering \((e^{M/2},e^M]\) yields
\[
 \sum_{\substack{e^{M/2}<q\le e^M\\q\notin G_t}}\frac{\log q}{q}
                      \ll_\sigma t^{1+\sigma}.                 \tag{3}
\]
Indeed on a dyad of left log-height u the left sum is at most
\(e^{-u}\sum_{e^u<q\le2e^u,q\notin G_t}\log q
\ll_\sigma t^{1+\sigma}/u\)
by (2) and the PNT for all roots. The covering dyads have constant log mesh \(\log2\) and u comparable to M, so the sum of their \(1/u\)'s is bounded. This argument uses the actual missing-label support bound, not an assumed law of the branch labels conditioned on t.

Choose a large constant \(C_{b,\sigma}\) and set
\[
    M_t=C_{b,\sigma}t^{1+\sigma},\qquad Y_t=\exp M_t.
\]
Take the genuine first-passage exit law that stops on the first prime \(\le Y_t\), or on an earlier true terminal \(>Y_t\), as in R21--22. Define its boundary reward \(f_t\) by
\[
    f_t(q)={\bf1}_{\,e^{M_t/2}<q\le Y_t,\ q\in G_t},
\]
with zero reward on every earlier terminal above \(Y_t\). In particular \(f_t\) is evaluated on the actual exit label and its own full actual tree, not on a resampled descendant. Here \(t<e^{M_t/2}\) by our choice of constant. Define the harmonic reference
\[
   \pi_{Y_t}(q)=\frac{\log q/q}{m_{Y_t}}{\bf1}_{3<q\le Y_t},
   \qquad m_Y=\sum_{3<q\le Y}\log q/q=\log Y+O(1).
\]
The reference mass of the whole upper-half log strip is \(1/2+O(1/M_t)\) by Mertens. By (3) the missing-label error on this strip is \(O_\sigma(t^{1+\sigma}/M_t)\), so on increasing the constant \(C_{b,\sigma}\),
\[
                    \pi_{Y_t}(f_t)\ge1/3.                    \tag{4}
\]
The actual ensemble limiting threshold law \(\lambda_{Y_t}\) satisfies the uniform R21--22 estimate
\(\|\lambda_{Y_t}-\pi_{Y_t}\|_{\mathrm{TV}}\ll_b(1+M_t)^{-b}\).
Take the same constant \(C_{b,\sigma}\) large enough that this error is at most \(1/12\) for all t, including the finitely many small labels. Thus
\[
                   \lambda_{Y_t}(f_t)\ge1/4                   \tag{5}
\]
uniformly in t. This is a bounded test with a fixed positive mean even when the original absorption atom \(\lambda_t\) is extremely small.

## 2. Uniform simultaneous scalar concentration of these changing tests

Write \(H_t(p)=\mu_{p,Y_t}(f_t)\) for the genuine conditional boundary reward starting at p. R22 (3) is uniform in the entire bounded reward and in the moving threshold \(5\le Y\le X\), including rewards zero on premature high terminals:
\[
 {\mathbb E}_{p\sim\nu_X}|H_t(p)-\lambda_{Y_t}(f_t)|^2
            \ll_{b,s} L^{-b}+\big((1+M_t)/L\big)^s .          \tag{6}
\]
It therefore applies to these tests even though their boundaries and supports vary with X and t. For \(t\le L^c\) our parameters ensure \(M_t\ll L^{c(1+\sigma)}=o(L)\), so \(Y_t\le X\) for all sufficiently large X simultaneously. By (5), (6), and Chebyshev,
\[
 \Pr_{p\sim\nu_X}(H_t(p)<1/8)
            \ll_{b,s}L^{-b}+(M_t/L)^s.                         \tag{7}
\]
There are at most \(L^c\) actual prime labels in that range. Summing (7) over these labels gives the exceptional bound displayed before (1), with both exponents negative precisely by the choices of b and s. This is a union bound on the same true-root measure, not a separate selection of a good root for each t. We will work on the resulting common set where every \(H_t(p)\ge1/8\). No joint independence of these frontier tests is used.

## 3. Genuine occurrence weights and the exact continuation

For any actual occurrence of t in the full factor tree of a root q, the genuine size-biased path probability for that particular occurrence is
\[
        \frac{\log t}{\log q}
          \prod_{\text{nonterminal ancestors }r}
                              \frac{\log r}{\log D(r)} .       \tag{8}
\]
Here a repeated prime factor at a branching vertex is counted as separate occurrences, each with its own log weight; collectively they yield the genuine kernel \(v_t(D(r))\log t/\log D(r)\). Formula (8) is exact by telescoping. The factor and its reciprocal are bounded by absolute constants, uniformly in q,t and the actual path: the log of each ratio is \(O(1/(r\log r))\), and going backwards from t along a nonterminal path the labels grow by at least a fixed factor (because a nonterminal neighbor has at least two prime factors all \(\ge5\)). The cumulative sum of these error bounds is absolutely bounded. This also covers a zero-edge occurrence at q=t.

Every \(q\) with \(f_t(q)=1\) has at least one such occurrence and is at most \(e^{M_t}\). Thus its true unconditioned continuation has
\[
             h_t(q)\gg \log t/M_t .                            \tag{9}
\]
Now let p be one of the common good roots, and Q its actual threshold exit at \(Y_t\), including a premature terminal if present. Since \(p>Y_t\) and \(t\le Y_t\), no occurrence of t along a branch could precede that exit. The true stopped chain is descending until a genuine terminal, so the strong Markov property at the actual exit gives
\[
   h_t(p)={\mathbb E}_{p}h_t(Q)
       \ \ge\ c_0(\log t/M_t){\mathbb E}_{p} f_t(Q)
       =c_0(\log t/M_t)H_t(p).                                 \tag{10}
\]
Any earlier high terminal has \(h_t(Q)=0\), and its reward \(f_t\) is also zero. This is why no boundary exception is hidden in (10). As \(H_t(p)\ge1/8\) on the common good set, the first lower in (1) follows.

By strict descent, a single branch encounters a given label t at most once, so the occurrence events for literal t in different paths of the full tree are disjoint. Summing (8) over them gives
\[
        h_t(p)\le C\,N_t(p)\frac{\log t}{\log p}.
\]
Since \(\log p=L+O(1)\) on the root dyad, (10) proves \(N_t(p)\gg L/M_t\), as in (1). This is a literal multiplicity bound for the original actual tree, not a count of independent branch experiments. For nonterminal t the same argument is valid because only the event of visiting t, before continuing afterwards, is considered.

## 4. A single actual rare cohort at natural mass scale

The same threshold argument has a useful uniform extension to genuine finite prime cohorts A, including terminal cohorts, without a union bound over the individual labels. Let
\[
  m=w(A)=\sum_{t\in A}1/t,\qquad Z=\max A,\qquad
  V_A=\max\{1,\log(2Z),m^{-\sigma}\}\max\{1,m^{-1}\}.
\]
Suppose \(\min A\ge t_0\) as in R33. Let \(h_A(p)\) denote the probability that its true selected branch ever visits some label in A, and \(N_A(p)=\sum_{t\in A} N_t(p)\). Take \(M_A=C_{b,\sigma}V_A\), \(Y_A=e^{M_A}\). Define its \(f_A\) using the genuine support \(G_A\) on the upper-half log strip \((e^{M_A/2},Y_A]\) exactly as in §1. The R33 missing-label harmonic tail for \(\log Y\ge C_\sigma V_A\), or the same dyad calculation (3), gives
\[
    \sum_{\substack{e^{M_A/2}<q\le Y_A\\q\notin G_A}}
                     \frac{\log q}{q}\ll_\sigma V_A .
\]
Thus (4)--(5) hold unchanged for \(f_A\), with a sufficiently large uniform constant in \(M_A\). By (6)--(7), assuming \(M_A\le L\), its true conditional exit expectation exceeds \(1/8\) except on root measure \(O_{b,s,\sigma}(L^{-b}+(V_A/L)^s)\). On these roots, every good-support q on the specified frontier contains an actual occurrence of some label \(t\in A\). The lower in (8) bounds its hitting probability by a constant times \(\log(\min A)/M_A\). Since all A labels are below \(Y_A\), (10) applies to the actual hitting event for A. Hence
\[
 \boxed{\quad
       h_A(p)\gg_{b,\sigma}\frac{\log(\min A)}{V_A},
 \qquad
       N_A(p)\gg_{b,\sigma}
                 \frac{L\log(\min A)}{V_A\log Z},
 \quad}                                                        \tag{11}
\]
on the stated typical-root set. For the count inequality use
\(h_A(p)\le\sum_{t\in A}h_t(p)\le C(\log Z/L)N_A(p)\), which remains valid even if a genuine branch visits several different labels in A. No disjointness assumption about such a finite cohort is needed.

In particular suppose A lies in \([Z^a,Z]\) for fixed \(a>0\), with actual mass
\((\log Z)^{-B}\ll m\le1\) for a fixed B. Choose fixed \(0<\sigma<1/B\); then \(V_A\asymp\log Z/m\). For \((\log Z)/m=o(L)\), (11) becomes
\[
        h_A(p)\gg_{a,b,\sigma}m,\qquad
        N_A(p)\gg_{a,b,\sigma} Lm/\log Z                       \tag{12}
\]
for typical roots, with failure \(O_{b,s,\sigma}(L^{-b}+((\log Z)/(mL))^s)\). These are uniform lower bounds on the conditional hitting probability and the actual occurrence count at the reciprocal mass scale. For a genuine terminal dyad of actual natural mass \(\gg(\log Z)^{-2}\), it suffices that \(\log Z=o(L^{1/3})\); for a genuine broad terminal cohort of mass \(\gg(\log Z)^{-1}\), it suffices that \(\log Z=o(L^{1/2})\). In these examples the R28 actual terminal-weight comparison also applies at the natural scale, so the lower in (12) captures a constant fraction of the existing limiting terminal mass. No matching relative upper for individual roots is asserted.

All statements presuppose the existing actual labels or cohort. The improvement is obtained by one actual frontier with a non-rare support test followed by one guaranteed actual visit, so it does not solve a signed mean-proportional recurrence for the rare boundary atom itself. In particular the finite-palette situation remains compatible with every assertion: the known terminals can all be visited often without producing a new terminal.
