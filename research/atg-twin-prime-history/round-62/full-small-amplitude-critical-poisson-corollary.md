# R62 corollary: full compensated harmonic law from the calibrated small-amplitude boundary

This is a corollary **conditional on the exact full-pressure calibration proved in the parallel R62 lead manuscript** critical-pressure-exact-calibration.md. It is independent of the unconditional finite-window proof in critical-fixed-temperature-signed-physical-pressure.md, which is unchanged. Use the hypotheses of that parallel calibration: fixed \(\lambda>0\), the available omitted primitive-root witnesses and fixed signed contraction (the other witness alternative already yields the genuine twin lower), and a sufficiently small fixed critical amplitude, i.e.
\[
 U=\log Y,\quad H=\log U,\qquad dU=H+\log H-A
\]
for a sufficiently large fixed \(A\), not a temperature-dependent amplitude. Let \(g(q)=w_\lambda(q)/q\), \(\tilde g_Y(q)=g(q)\exp(dC_Y(q))\) for the actual full high-terminal-compensated prime weight, and define
\[
 T(Y)=\sum_{q\in E,\ \max(q,D(q))\le Y}(q^d-1)/q,\quad
 b(q)=g(q)+\mathbf1_{\{q\text{ low terminal}\}}(q^d-1)/q .
\]
The parallel exact result asserts
\[
 \sum_q|\tilde g_Y(q)-b(q)|=o(1),\qquad
 \tilde Z_Y=\prod_q(1-\tilde g_Y(q))^{-1}
                 =Z_\lambda e^{T(Y)+o(1)},\qquad
 Z_\lambda=\prod_q(1-g(q))^{-1}.
 \tag{1}
\]
In particular the full compensated monoid sum is finite. We do not re-prove (1) here and preserve all of its hypotheses.

Mark the true low terminal prime factors with
\[
 U-\sqrt H/d<\log q\le U .
\]
The R62 critical endpoint estimate and (1) imply that \(\sum_{\rm mark}\tilde g_Y(q)=T(Y)+o(1)\). The original low terminal contribution below this marked window is \(O(e^{-\sqrt H})+o(1)\), by the same elementary terminal upper-sieve integral, and \(\sum_{\rm mark}g(q)=o(1)\). Also \(\max_{\rm mark}\tilde g_Y(q)\to0\), directly from \(\tilde g_Y(q)\le q^{-1+d}\). Thus the independent geometric exponent variables under the normalized full Euler probability have total marked occupation \(N\) within \(o(1)\) total variation of \({\rm Poisson}(T(Y))\). As in the unconditional factor-cutoff proof, the total chance of any geometric count above 1 is bounded by the sum of squares of the marked parameters, which is \(o(1)\); couple the single-occupation indicators to independent Poisson variables of the corresponding small parameters.

On all unmarked primes, the parameters \(\tilde g_Y\) differ from \(g\) in \(\ell^1\) by \(o(1)\), by (1) and the negligible unmarked boundary term. The baseline parameters on the omitted marked set also have sum \(o(1)\). By the same geometric coupling, the actual unmarked factor \(a\) of the integer in the full compensated harmonic law has distribution within \(o(1)\) total variation of the fixed baseline probability
\[
 \nu_\lambda(a)={w_\lambda(a)\over a Z_\lambda},\quad(a,6)=1.
\]
Marked and unmarked factors are independent under this actual harmonic product probability. Consequently
\[
 \boxed{\ d_{\rm TV}\!\left(\mathcal L_Y(N,a),
                {\rm Poisson}(T(Y))\ \otimes\ \nu_\lambda\right)=o(1).\ } \tag{2}
\]
Here the monoid product independence is an exact arithmetic Euler measure identity, not independence of real prime descendants. The numerical cofactor \(a\) is tight because the baseline law is a fixed probability on the positive units; no moment bound on its logarithm is needed.

In particular along any subsequence \(T(Y)\to\tau\), \(\log n/U\) under the full normalized compensated harmonic law converges in distribution to \({\rm Poisson}(\tau)\). For exact boundary cutoffs, use the original Brun bound as in the factor-cutoff proof: the sum of \(b(q)\) over marked primes in \(U-\sqrt U<\log q\le U\) is \(O(H/\sqrt U)=o(1)\), and (1) transfers this to the actual marked weights. With probability \(1-o(1)\), all chosen marked primes thus lie at least \(\sqrt U\) in log-height below the top, and the ordinary cofactor has log-height \(\le\sqrt U/2\). The chosen primes' log-heights are also \(U(1-o(1))\) uniformly. Hence for every fixed integer \(m\ge1\) the physical inequality \(n\le Y^m\) is equivalent to \(N\le m\) outside a set of normalized probability \(o(1)\). From (1),(2) one obtains the exact **full compensated** physical and far-tail masses
\[
 \boxed{\begin{aligned}
 \sum_{\substack{n\le Y^m\\(n,6)=1}}{w_\lambda(n)\over n}e^{dC_Y(n)}
       &= Z_\lambda\sum_{k=0}^m {T(Y)^k\over k!}+o(1),\\
 \sum_{\substack{n>Y^m\\(n,6)=1}}{w_\lambda(n)\over n}e^{dC_Y(n)}
       &= Z_\lambda\left(e^{T(Y)}-\sum_{k=0}^m{T(Y)^k\over k!}\right)+o(1).
 \end{aligned}} \tag{3}
\]
Unlike the unconditional factor-cutoff identity, these are sums over all actual units, including prime factors exceeding \(Y\), permitted here only by the lead's full nonterminal calibration (1). The errors are for each fixed \(m,\lambda,A\).

There is a literal-history consequence of (2). A marked factor is itself a true terminal, so it has no internal descendants. The unmarked cofactor is numerically tight. For every fixed finite set of internal label counts, their values on the full integer forest therefore have a joint distribution within \(o(1)\) total variation of their baseline law on \(a\), and their joint law with \(N\) is asymptotically the independent product in (2). Moreover the actual forest has no additional near-\(Y\) terminal leaves with probability tending to one, since a numerically bounded cofactor has bounded descendants, while the marked factor roots are precisely those terminals. In particular the high-terminal mass \(B_Y(n)\), whose cutoff is the larger endpoint above \(Y\), vanishes with probability tending to one under this law. The growing log-height lives in the separate near-cutoff **low** terminal marks.

This explains why the full fixed-temperature compensated harmonic law can have a nontrivial macroscopic size occupation while every fixed internal-visit marginal looks unperturbed. It does not force a nonzero \(T(Y)\) or even a nonzero Poisson parameter; if the true terminal excess tends to zero, the whole law converges to its fixed baseline instead. No independent true-twin lower is obtained.
