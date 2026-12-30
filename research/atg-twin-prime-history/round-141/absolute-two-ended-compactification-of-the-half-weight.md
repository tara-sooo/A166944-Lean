# Absolute compactification of the true square-root comparison

Work throughout on the literal odd pairs \(y=m\pm2\), with the \(W_f,E_f,P,A_f,C,M,T\) and positive constant \(\beta_f\) of [R140](../round-140/critical-half-matched-squarefree-comparison.md). In R140 high *odd* degrees were exactly absent. We now bound the *absolute* remainder from large degrees of either parity and from very small prime factors at either endpoint, without changing the weight. The result applies to real pairs; it is not an estimate in a product model. The eventual sign on the resulting compact pairs is not evaluated.

Let \(1\le z<3/2,\ 0<\delta<1,\ 2z+\delta<3\). Uniformly for \(0<h\le1/2\), on the two actual orientations,
\[
\begin{aligned}
 \sum z^{\Omega(m)}|W_f(m)|(P(y)+A_f(y)) &\ll_{f,z} M,\\
 \sum_{\min(P^-(m),P^-(y))\le x^h}z^{\Omega(m)}|W_f(m)|(P(y)+A_f(y))
       &\ll_{f,z,\delta} h^\delta M.                         \tag{1}
\end{aligned}
\]
In the first inequality \(z>1\) can be used. In particular the absolute cost of all \(\Omega(m)>K\) is \(O_{f,z}(z^{-K}M)\) without a lower bound on the prime factors. For the low-factor part of \(A_f(m)A_f(y)\) the same \(O_{f,\delta}(h^\delta M)\) upper holds (without the degree tilt). These are limsup or uniform sufficiently-large-\(x\) estimates; no numerical value for the implied constants is asserted.

## Proof

Extend \(f_+(t)\), equal to \(f(t)\) for \(0\le t\le1/2\) and zero above, smoothly on the negative half-axis to have compact support. Because of the cubic midpoint zero, its third derivative has bounded variation; equivalently its fourth distributional derivative is a finite measure. Hence \(|\widehat f_+(u)|\ll_f(1+|u|)^{-4}\). Fourier inversion on the finite divisor sum, followed by the change of variable from \(\log m\) to \(L=\log x\), gives the uniform pointwise bound
\[
 |W_f(m)|\ll_f\mu^2(m)\int_{\mathbb R}{1\over(1+|u|)^4}
                   \prod_{p\mid m}|1-e^{iu\log p/L}|\,du.      \tag{2}
\]
In detail the transform in the integral is multiplied by \(r\) and evaluated at \(ru\), \(r=\log m/L=1+O(1/L)\). Thus the multiplicative function inside (2) is independent of the individual \(m\), which is necessary in the next step. The formula also holds for any fixed piecewise-smooth half weight with that Fourier decay.

Set \(t_p=\min(1,\log p/L)\). Define a squarefree-supported multiplicative weight \(b_L(p)=t_p,\ b_L(p^a)=0\) for \(a\ge2\). On the half slab,
\[
                      P(y)+A_f(y)\ll_f b_L(y).                  \tag{3}
\]
For a prime \(y\), \(t_y\gg1\). For \(y=qs,\ q<s\), use \(A_f(qs)\ll_f\log q/L\) and \(t_s\gg1\). Both sides are zero or the right side is nonnegative in all other cases. This smooth majorant at the smaller factor matters: replacing it by an unweighted semiprime indicator would introduce a divergent prime harmonic factor.

We use the classical two-shift upper mean for nonnegative multiplicative functions; see [Nair–Tenenbaum, Short sums of certain arithmetic functions](https://tenenb.perso.math.cnrs.fr/PPP/ShortSums.pdf), or [Henriot, §2 and Corollary 2](https://arxiv.org/pdf/1102.1643) with [the published erratum](https://doi.org/10.1017/S0305004114000280). The exact fixed-shift version is also recorded as [Lemma 2.10, equation (2.13)](https://www.cambridge.org/core/journals/forum-of-mathematics-sigma/article/on-the-hardylittlewoodchowla-conjecture-on-average/C19085D31D180641DCE8C6208B5061DA). For \(m,y=m\pm2\) and squarefree-supported \(b_1,b_2\) with uniformly bounded prime values it gives, in the notation needed here,
\[
 \sum_{m\ {\rm in\ slab}}b_1(m)b_2(y)
  \ll_{D} {x\over L^2}
       \exp\left(\sum_{p\le x+O(1)}{b_1(p)+b_2(p)\over p}\right),
       \qquad 0\le b_i(p)\le D.                               \tag{4}
\]
Indeed the polynomials have two distinct roots at each odd \(p\), and only the fixed exceptional \(p=2\). Mertens gives the factor \(L^{-2}\); the remaining harmonic sums are bounded by the displayed Euler products. For uniformity in \(x,u\), the required growth hypothesis holds with constants depending only on \(D\): \(D^{\omega(n)}\le C_{\varepsilon,D}n^\varepsilon\) on the squarefree support. We need only the *upper*, not the order-of-magnitude or positivity version. The original fixed-discriminant theorem suffices here.

Bound the prime factor of (2) by \(w_u(p)=\min(2,|u|t_p)\) on \(p\le x\). All actual \(m,y\) in the chosen orientations are at most \(x\). Uniformly in \(u\),
\[
 \sum_{p\le x}{w_u(p)\over p}\le 2\log(1+|u|)+O(1),\qquad
 \sum_{p\le x}{t_p^\eta\over p}\ll_\eta1\quad(\eta>0).         \tag{5}
\]
For the first bound, apply the weighted prime sum to \(p\le x^{1/(1+|u|)}\) and then the difference of two Mertens prime harmonic sums; if the split is below 2 the same bound is immediate from the full harmonic sum. The second follows from \(\sum_{p\le X}\log p/p\ll\log X\) by dyadic intervals in \(\log X\) or partial summation. Applying (4) to the squarefree products with prime values \(z w_u(p),t_p\), the integrand bound in (2), apart from its Fourier weight, is \(O_z(M(1+|u|)^{2z})\). This proves the first part of (1).

For a low parent prime sharpen the same argument without losing uniformity at large frequency. On every prime put
\(\widetilde w_u(p)=2^\delta\min(2,|u|t_p)^{1-\delta}\). This dominates \(w_u\), has the same uniform bound 2 and
\[
 \sum_{p\le x}{\widetilde w_u(p)\over p}\le2\log(1+|u|)+O_\delta(1).
\]
Only the short range in the proof of (5) changes, where the prime-height sum with exponent \(1-\delta>0\) is still bounded after rescaling to that smaller interval. On one prime \(p\le x^h\), \(w_u(p)\le (|u|h/2)^\delta\widetilde w_u(p)\); this statement also permits \(u=0\). Keep that gain once, replacing the other factors by their majorant. If instead \(y\) has a low prime, replace all of its \(t_p\) by \(t_p^{1-\delta}\); on one such prime the original product costs the extra factor \(h^\delta\). The extra power of \(|u|\) in the parent case is integrable because \(2z+\delta<3\). This proves (1) without summing incidences of repeated small factors. The \(AA\) bound uses (3) at both endpoints and just the second of the two modifications. For instance one may take \(z=6/5,\delta=1/2\); we assert a rate, not an explicit numerical implied constant.

## Consequence for the actual unpaid signed expression

For \(h>0\) put \(S_h(n)=1_{P^-(n)>x^h}\). Since \(E_f\) is zero except on squarefree degree \(\ge3\), and there equals \(W_f\), define
\[
 U_{h,K}=M^{-1}\sum S_h(m)S_h(y)
 \left[1_{\Omega(m)\le K} E_f(m)(P(y)-A_f(y))-A_f(m)A_f(y)\right].
\]
The sum includes both orientations. From (1) and the bound on \(AA\),
\[
  \big|\,2T+U_{h,K}-\beta_f\,\big|
       \ \le\ O_{f,z,\delta}(z^{-K}+h^\delta)+o(1).             \tag{6}
\]
In particular the parameters can be fixed for **any** requested small absolute error before the limit \(x\to\infty\). Both genuine endpoints are then rough, and the parent has bounded degree; unlike R138–139 no earlier score or weight has been replaced. Odd degrees above eleven are still pointwise absent. The \(AA\) contribution has its proper sign and is not used as an upper-bound credit twice.

There is a further finite-resolution formulation. For fixed \(h,K\), on each of the finitely many degree types the exact normalized coefficient is a continuous function of the ordered logarithmic prime-factor coordinates on a compact simplex: the half-sum uses \(f_+\), continuous at its cutoff. The half-slab total log height differs from one by \(O(1/L)\) in the \(L\)-normalization. The absolute number of pairs with both endpoints \(h\)-rough is \(O_h(x/L^2)\), e.g. by the ordinary two-root Selberg upper with fixed-power cutoff reduced below \(h\) if needed. Thus replacing each coefficient by a sample value in a finite sufficiently fine exponent partition costs an arbitrarily small multiple of \(M\), even if nothing is known about the limiting frequencies of the individual boxes. Keep the endpoints, rough support and prime indicator literal, including the distinction of a prime from a bounded-degree composite. No boundary count estimate is necessary for this replacement of a continuous coefficient, as opposed to changing a discontinuous gate. For any \(\varepsilon>0\) this produces a finite sum of **genuine fixed-shift counts** within \(\varepsilon+o(1)\) of \(\beta_f-2T\). For example, if the chosen finite sum at error .001 had a separately proved upper .49, it would imply \(T>.00390\) on the corresponding unbounded slabs. Neither that upper nor the individual true profile frequencies is supplied by Fourier inversion, a sieve upper, numerical sampling or the fact that the number of types is finite.