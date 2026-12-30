# Six-scale square on the same frozen response: a replacement bound

This is a numerical improvement of the full-response upper just proved in R127 well-factorable-pinned-completion-full-response.md. Keep exactly the same frozen R123 positive \(w(y)\), \(g(m)=A(m)^2/w(m)\), actual prime \(P\), both orientations and true semiprime population. In particular a separate lower bound for this exact \(gP\) remains unchanged. This replaces, rather than adds to, that response upper.

## 1. Six scales

At each standard Selberg length exponent \(a_i\), let \(T_{a_i}\) be the single square root response of R123 response.md. Use the nonnegative mixture \(\sum c_iT_{a_i}\):
\[
 (a_i,c_i)=(.04,.02),(.06,.02),(.07,.02),(.08,.01),(.10,.06),(.25,.87).
\]
The coefficients sum to one. The last exponent means the limit from below; each finite application has strict sub-half modulus level. The same cross-square identity from R123 applies to every pair of scales: the mixed quadratic main is \(1/J(x^{\max(a_i,a_j)})\). Hence the limiting cost of this square is
\[
                    S_0=\sum_{i,j}\frac{c_i c_j}{\max(a_i,a_j)}.
\]
For completeness its response on an actual eligible semiprime of least-prime log ratio \(t\) is
\[
 H_1(t)=\sum_i c_i\min(1,t/a_i),\qquad \text{square response } H_1(t)^2.
\]
On the prime partner the response is exactly 1. These assertions follow from the literal integral Selberg coefficient and its uniform single-prime formula in R123 (4); the unit correction and same positive parent product estimates are unchanged. Finite exponents \(a_6<.25\) have response at least the limiting one, and cost tending to the limiting scalar. The uniform vanishing error on the positive semiprime weights is absorbed as in R123. No independent test on missing prime pairs is added.

One may also see the cross-cost identity as the exact energy formula
\[
 S_0=\int_0^{1/4}H_1'(t)^2\,dt,
\]
because the derivatives of the single responses are \(a_i^{-1}\mathbf1_{t<a_i}\), whose pair integrals equal \(1/\max(a_i,a_j)\). This is the actual ordinary sieve quadratic form, not a new conjectural Hilbert estimate.

The old frozen response \(w(t)\) is the one from R123, namely \(k^2bt\) up to \(b=.07\), the square of
\(.87\min(1,4t)+.13\min(1,t/.08)\) thereafter, with \(k=5.105\). On \(t\ge.10\), \(H_1(t)\) equals exactly the old square-root response: all small scales have saturated with total .13 and the .25 term is identical. Therefore the only missing positive weight in the new square is
\[
 E_1(t)=(w(t)-H_1(t)^2)_+\quad (v<t<.10),\qquad v=.01,
\]
and it is zero at larger \(t\). Preserve the same \(g,w\) completely; in particular allowing the new square to overpay at a few values of \(t\) creates no new subtraction.

## 2. Pay the new completion on the genuine rows

The proof of the R127 well-factorable pinned completion applies verbatim to every nonnegative piecewise continuous \(E_1(t)\) on this interval: in each fixed small factor strip \(l<t\le h\), use the actual aggregate cofactor sequence for the same \(g(m)\), and Iwaniec's common well-factorable remainder at level \(x^{.5709-h}\). The true other prime of \(y\) exceeds \(x^{.9-o(1)}\), so it survives the chosen \(D^{1/2}\) sifting. The entire actual pin has height at most .10, still strictly below half the available .5709 capacity; the exact prime-pin convolution is well-factorable after the already proved bounded divisor multiplicity and squarefree remainder reduction. All overlap and slab errors remain power-small by the same arguments, with \(v=.01\) unchanged. Wu's genuine fixed-product distribution applies to the same two-polynomial-prime parent. Refining the strips therefore pays normalized cost
\[
                   2\int_v^{.10}\frac{E_1(t)}{t(.5709-t)}\,dt .
\]
The original \(\sum g(m)(P(y)+w(y))\) is bounded by this completion and the one mixed square. The arithmetic does not require any additional true-root or opposite-partner lower estimate.

## 3. Rational upper certificate

Both \(w(t)\) and \(H_1(t)\) are nondecreasing, continuous, and explicitly piecewise polynomial. On each rational cell \([l,h]\subset[v,.10]\), the denominator \(t(.5709-t)\) is increasing. Thus a positive upper for the whole completion integrand on the cell is
\[
       \frac{2(w(h)-H_1(l)^2)_+}{l(.5709-l)} .
\]
The companion script uses a mesh \(10^{-5}\), so every response breakpoint is included, and rounds each integrated cell upper upward to the next \(10^{-13}\) separately. No approximation to a true prime count enters. This proves a strict upper for the exact completion integral. Combined with \(S_0\) and the **unchanged certified** \(g_*<.325499496680\), it gives
\[
 \limsup_x \frac{L\sum_{\mathrm{orientations}}g(m)(P(y)+w(y))}{H}<2.79793 .
\]
Compare the older respective upper constants \(2.827955432497\) (R123) and \(2.810508\) (the first R127 completion). This bound is on exactly the same positive full-response product, before any valid \(gP\) deduction. Nothing is added twice, and the improvement is not an independent lower for a true prime or pair. The remaining global signed criterion is still unproved. The finite script checks only the rational arithmetic of this paper-level upper application.
