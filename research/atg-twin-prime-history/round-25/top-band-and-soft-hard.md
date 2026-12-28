# The uppermost prime-factor band is sparse, and the soft-to-hard error is small

Paper supplement to [Round 24](../round-24/endpoint-resolution-and-fourier-budget.md). These estimates refer to the true prime genealogy and actual shifted-prime sample respectively.

## 1. Support and repeated-parent resolution at the top of the genealogy

Use \(\nu_X,\ K,\ \mu_X=\nu_XK,\ \pi_X(q)=(\log q/q)/m_X\), \(m_X=\log X+O(1)\), from [Round 21](../round-21/whole-first-passage.md). In particular terminal rows make their true swap. Put \(L=\log X,\ H=\log L\). For fixed \(A>0\), \(2\le P\le L^A\), define \(I=(X/P,X]\). For each prime \(q\in I\) let \(b(q)\) be the number of real parents \(p\in(X,2X]\) (not weighted by factor multiplicity) with \(q\mid D(p)\). Then
\[
 \begin{split}
 \pi_X(\{q\in I:b(q)\ge1\})&\ll P/L^2,\\
 \pi_X(\{q\in I:b(q)\ge2\})&\ll P^2/L^3,\qquad
 \pi_X(I)=\frac{\log P+o(1)}{L}.                                  \tag{1}
 \end{split}
\]
In the last estimate the \(o(1)\) is uniform for the stated range (the prime number theorem on fixed-ratio or larger intervals with a log-power remainder suffices).

For the first inequality, if \(q\) occurs then \(D(p)=a q\) and \(p=a q+2e\), \(a\le 3P,\ e=\pm1\), \(q\asymp X/a\). For fixed \(a,e\), an upper sieve on the two distinct linear forms \(q,a q+2e\) gives \(O(X F(a)/(aL^2))\) solutions in the required range, where \(F(v)=\prod_{\ell\mid v,\ \ell>2}(1+C/\ell)\) with a fixed absolute \(C\) large enough. Any local obstruction only lowers the count. The logarithms of the interval lengths are comparable to \(L\) uniformly. Each candidate \(q\) has \(\pi_X(q)\ll a/X\). The resulting bound is \(O(L^{-2}\sum_{a\le3P}F(a))=O(P/L^2)\). The mean bound follows from the divisor expansion \(F(v)=\sum_{d\mid v}f(d)\) with nonnegative squarefree \(f\), \(\sum f(d)/d<\infty\).

For two different parents the forms \(q,a q+2e,b q+2f\) are nonproportional: \(af-be\ne0\) since \(a,b\) are positive, \(e,f=\pm1\), and equal pairs of coefficients would be the same parent. Their exceptional factors divide \(2ab|af-be|\). A fixed three-form Selberg upper sieve gives \(O(X F(ab|af-be|)/(\max(a,b)L^3))\) possibilities if the two intervals for q overlap, and zero otherwise. Each q has harmonic model weight \(O(\max(a,b)/X)\). By Hölder,
\[
 \sum_{\substack{a,b\le3P\\af\ne be}} F(ab|af-be|)
 \le \sum F(a)F(b)F(|a\pm b|)\ll P^2 .
\]
Indeed \(F^3\) has bounded mean by the same nonnegative divisor expansion, the first two sums each have a factor \(O(P)\) from the other coordinate, and each nonzero value \(|a\pm b|\le6P\) appears at most \(O(P)\) times. Summing over the four signs proves the second bound. No exceptional-prime factor need be dropped at the expense of a further power of \(\log\log X\).

A direct improvement of the lower TV obstruction in R24 is
\[
 d_{\rm TV}(\mu_X,\pi_X)\ge\frac{\log P-O(P/L)-o(1)}{L}.
\]
Take \(P=L\) to obtain
\[
             d_{\rm TV}(\mu_X,\pi_X)\ge\frac{H-O(1)}{L}.           \tag{2}
\]
For \(P=L^\theta\), \(0<\theta<1\), the actual child support covers only \(O(L^{\theta-1}/H)=o(1)\) of the conditional harmonic-model measure on \(I\). The repeated-parent contribution is smaller still in the absolute bounds (1). This is a statement about the support of the actual operator, and is independent of the truth of either conjecture. It allows zero mass as well as rare positive mass in the band. A genuine twin return corresponds to \(a=1\); all nonterminal parents use \(a\ge5\). Neither counting the supported locations nor the absolute TV lower bound supplies the missing positive count for \(a=1\).

## 2. A calibrated error for smoothing the hard roughness test

Let \(P_X(z)\) and \(T_X\) have the meaning of R24. Write \(R_X(z)=E_X1_{P^-(p+2)>z}\), where \(P^-\) is the least prime factor. For any fixed \(0<\theta<1/2\), uniformly in \(X^\theta\le z\le X^{1-\theta}\),
\[
              |P_X(z)-R_X(z)|\ll_\theta L^{-2},\qquad
              \left|\frac{dP_X(z)}{d\log z}\right|\ll_\theta L^{-2}. \tag{3}
\]
Both are estimates of actual prime sums, not statements about their Euler model.

A composite \(n=p+2\) with least factor \(q<X^{\theta/2}\) has a negligible soft weight and soft derivative, and hard weight zero. Otherwise \(n=q a\), \(q\le\sqrt{2X+2}\), all factors of \(a\) at least \(q\). For fixed \(q\), sieve \(a\) to remove smaller prime factors and the true prime form \(q a-2\) to a fixed small power of \(X/q\). The number is \(O_\theta(X/(qL^2))\), since both cutoff logarithms are \(\gg_\theta L\) and exceptional local factors are uniformly bounded. Also \(1/q\le A(n)\le C_\theta/q\). When \(q\le z\), the absolute soft-hard difference is at most \(e^{-z/q}\), and when \(q>z\) it is at most \(C_\theta z/q\). The magnitude of the log-temperature derivative is at most \(C_\theta(z/q)e^{-z/q}\) in both ranges. In each dyadic q band in this range the prime reciprocal sum is \(O_\theta(1/L)\). The respective dimensionless bounds are summable on both sides of the transition \(q=z\), proving (3) after log weighting. True prime \(n\) has hard weight one and soft weight \(1+O(z/X)\), derivative \(O(z/X)\), negligible. This finishes the estimates.

For example \(|P_X(X^{\alpha_1})-P_X(X^{\alpha_2})|\ll_\theta|\alpha_1-\alpha_2|/L\) away from the endpoints \(\alpha=0,1\). The last sieve-scale obstacle therefore is not the choice between a soft derivative and a hard roughness indicator: (3) makes their difference no larger than the false contamination scale at the square-root cutoff. Known positive roughness supplies far below the square-root cutoff still fail to give a strict positive remainder after paying this transition bound.
