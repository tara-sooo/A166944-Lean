# An improved pointwise upper and the remaining individual AP deficit

Paper supplement to R28--29. The inputs are the actual Green balance, the arbitrary-power positive domination of the accelerated measure, the relative marked lower comparison, and, for the AP calculation below, Dirichlet GRH. The GRH ingredient may be obtained from the externally stated theorem of the published family 384 used elsewhere in this project; it is not independently reproved here. No claim is made that a large inverse-log saving is an error relative to a single polynomial-size prime tag.

Write \(\rho(q)\) for limiting actual visit probability of prime q, and \(\widehat\rho(q)\) for limiting arrival along a far edge. If q is terminal, \(\rho(q)=\lambda(q)\). We continue to use the actual near/far partition of R28, with fixed log-height exponent \(\alpha<1,\ r=1-\alpha>0\). All probabilities concern one size-biased lineage in the genuine prime factor tree.

## 1. A genuine one-label improvement: arbitrary inverse-log upper

For every fixed \(J>0\), uniformly in the actual prime q,
\[
                 \boxed{\rho(q)\ll_J(\log q)^{-J}.}             \tag{1}
\]
In particular this holds for each individual existing genuine terminal t, for \(\lambda(t)\). It is a pointwise estimate, not an exceptional-prime or dyadic average estimate.

Indeed the exact near-run representation of R28 gives
\[
 \rho=\widehat\rho G_N,\qquad G_N=\sum_{j\ge0}K_N^j .
\]
On strictly descending paths any specified label is visited at most once, so every entry \(G_N(p,q)\le1\), and only \(p\ge q\) can contribute. The arbitrary-power positive excess of \(\widehat\rho\) over \(w(p)=1/p\) therefore gives
\[
 \rho(q)\le (wG_N)(q)+O_J((\log q)^{-J}).
\]
Bound the latter reference column with q fixed, putting \(U=\log q\). For every fixed j, any actual j-step near prefix ending at q has all parent log heights \(U+O_j(U^\alpha)\). Its cofactors \(b_i\) are at most \(\exp(C_jU^\alpha)\), and its initial label is \(q\prod_i b_i+O_j(\prod_i b_i)\), necessarily positive. For fixed signs and cofactors it is uniquely specified. Even **discarding primality and bounding the path probability by one**, the weighted column is bounded by
\[
 (wK_N^j)(q)\ll_j \frac1q
             \prod_{i=1}^j\sum_{b_i\le\exp(C_j U^\alpha)}\frac1{b_i}
             \ll_j U^{\alpha j}/q .
\]
The j=0 term is exactly \(1/q\). For all j at or beyond a large fixed k, use the ordinary near-chain high-tail estimate of R28:
\[
 \sum_{j\ge k}(wK_N^j)(q)
 \le\sum_{j\ge k}\sum_{s\ge q}(wK_N^j)(s)
 \ll_k U^{1-kr}(\log U)^{C_k}.
\]
Choose fixed k sufficiently large in terms of J. The short-word sum is exponentially small compared with the required inverse log power; the long-word bound pays the rest. This proves (1). No quantitative uniformity in growing J or k follows from the inputs.

The already proved positive lower remains
\(\rho(q)\gg_\varepsilon(\log q/q)^{1+\varepsilon}\) for each fixed \(\varepsilon>0\), uniformly over actual q. Estimate (1) improves the earlier individual logarithmic upper but is still much, much larger than \(1/q\). Typical relative one-label accuracy in a dyad cannot be substituted for it: an exceptional set of even arbitrary fixed inverse-log relative density can contain a specified q.

## 2. GRH gives the full individual *reference* parent mass at a polynomial parent scale

There is a precise way to express the missing correlation using only high genuine parents in the two actual progressions for q. Fix large q, put \(U=\log q\) and choose \(H_0\ge(2+\delta)U\) for a fixed \(\delta>0\). Let \(\mathcal A_q(H_0)\) be the primes \(p\ge e^{H_0}\) in either of the two reduced classes
\[
       p=1\bmod6,\ p=2\bmod q,
       \qquad
       p=5\bmod6,\ p=-2\bmod q.
\]
These are exactly the genuine signs for first-power divisibility \(q\mid D(p)\). All such parents are nonterminal, since \(q<p-2\); their edges to q are far for large q, since \(\log p-\log q>(\log p)^\alpha\).

Under Dirichlet GRH, the actual AP reference mass has the asymptotic
\[
 \boxed{\quad
 \sum_{p\in\mathcal A_q(H_0)}
           \frac1p\,\frac{\log q}{\log D(p)}
       =(1+o(1))\frac{\log q}{(q-1)H_0}.
       \quad}                                                   \tag{2}
\]
The error is uniform over \(H_0\ge(2+\delta)U\) as q grows. To check it, the standard explicit formula under Dirichlet GRH, applied to characters modulo \(6q\) (with inducing conductors and removed Euler factors included), gives prime AP counting error \(O(\sqrt t\,\log^C(tq))\) in each reduced class for a fixed absolute C. The sum of the two main density coefficients is \(2/\varphi(6q)=1/(q-1)\). Partial summation against \(1/(t\log t)\) from \(X_0=e^{H_0}\) to infinity gives main \(1/((q-1)H_0)\) and absolute error \(O(e^{-H_0/2}\log^C(e^{H_0}q)/H_0)\); multiplication by \(\log q\) preserves relative size. The relative error is \(O(q e^{-H_0/2}(H_0+U)^C)=o(1)\). Replacing \(\log p\) by \(\log D(p)\) costs a uniformly vanishing relative factor. This proves (2) using first powers alone, without requiring the adjacent neighbor to have just two factors.

Thus at the polynomial parent scale \(H_0=(2+\delta)\log q\) the actual parents already carry reference incoming mass
\((1+o(1))/((2+\delta)q)\). The obstruction is not a lack of actual primes in this AP under GRH.

## 3. The individual relative deficit that remains

Use the R29 relative lower domination on far arrivals. For any fixed large J define its positive deficit
\[
 e_J(p)=\left[(1-C_J(\log p)^{-r})w(p)-\widehat\rho(p)\right]_+,
 \qquad \sum_{p\ge Z}e_J(p)\ll_J(\log Z)^{-J}.
\]
The constants and the precise deficit measure can depend on J; no uniformity for J growing with q is used. This is a true arithmetic measure on prime parents, not a stochastic error probability. Put
\[
 \mathfrak d_J(q;H_0)=
       \sum_{p\in\mathcal A_q(H_0)}
                   e_J(p)\frac{\log q}{\log D(p)} .               \tag{3}
\]
It is a specific signed-source *deficit* measured on the **same actual AP parents** as the positive main in (2), with the real one-step weight.

Exact Green balance and \(\rho\ge\widehat\rho\) give the concrete individual lower
\[
 \rho(q)\ge
    (1-o(1))\,\frac{\log q}{(q-1)H_0}
                   -\mathfrak d_J(q;H_0).                      \tag{4}
\]
Indeed every genuine parent in these classes has at least the first-power contribution \(\log q/\log D(p)\), and it is a far edge. The relative coefficient \(1-C_J(\log p)^{-r}\) is uniformly \(1-o(1)\) for the parent range, and (2) computes its reference part. All additional parent incidences can only increase the genuine visit probability.

At \(H_0=(2+\delta)\log q\), a bound \(\mathfrak d_J(q;H_0)=o(1/q)\), or a suitable strict fraction smaller than the main in (4), would therefore give a genuine individual \(\rho(q)\gg 1/q\). For q a terminal it would be the same pointwise conclusion on \(\lambda(q)\). **This is a conditional relative statement**, not a newly proved bound on (3).

What is available at present is only the global additive upper on that defect, giving \(O_J(H_0^{-J})\) (also multiplied at most by \(\log q/H_0\) in this first-power test). For polynomial parent thresholds this is much larger than \(1/q\), for every fixed J. In particular GRH for the prime AP does not compare the extra weights \(\widehat\rho(p)\) to their unweighted reference inside this very sparse class. If instead one takes \(H_0=q^\varepsilon\) and fixes J large, the additive bound is absorbed and (4) gives the positive individual lower of order \(\log q/q^{1+\varepsilon}\); this is within the already established arbitrary-\(\varepsilon\) inverse-prime exponent range, not a new pointwise exponent.

For most q in a dyad the greedy relative lower of R29 already implies near-\(1/q\) lower with arbitrary fixed inverse-log saving on the exceptional fraction; it does not exclude a specified q, and an arbitrary thin AP parent set can lie inside an exceptional set. We have made no inference from dyadic occupation relative accuracy to a q-specific AP relative accuracy. Thus (1) is an unconditional-under-the-stated-transfer new one-label upper, (2) is genuine GRH AP positive parent mass at the correct polynomial scale, and (3) is the remaining explicit individual correlation. The existence of additional twin terminal labels is separate even from improving these weights for specified already existing labels.
