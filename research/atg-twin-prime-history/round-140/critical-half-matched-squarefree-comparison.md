# An exact square-root cutoff with a positive matched source and no high odd degrees

All pairs in this note are the actual odd neighbours \(n,n+2\), \(x/2\le n\le x-2\). Use both orientations \((m,y)\), \(L=\log x,\ \Pi_2=\prod_{p>2}(1-1/(p-1)^2),\ M=\Pi_2 x/L^2,\ T=N_2/M\), and \(C(X,Y)=M^{-1}\sum X(m)Y(y)\). This new half-divisor comparator is not the R139 Vaughan signed quantity or the R124 corrected score. No credit or numerical threshold from those protocols is added to it.

## 1. Exact arithmetic support and a concrete positive target

Let \(F\) be an odd real polynomial, with \(F(1)=1\), increasing from 0 to 1 on \([0,1]\), with a zero of order at least three at 0; put \(f(t)=F(1-2t)\). Define
\[
 W_f(m)=\mu(m)^2\sum_{\substack{d\mid m\\ d\le\sqrt m}}
      \mu(d) f\!\left({\log d\over\log m}\right),\qquad P=1_{\mathbb P}.
\]
Define \(A_f(qs)=1-f(\log q/\log(qs))\) for distinct odd primes \(q<s\), zero otherwise, and \(E_f=W_f-P-A_f\) on the odd integers in the slab. The logarithmic divisor cut really is at \(\sqrt m\), not a fixed exponent below one half. The source \(A_f\) is nonnegative, vanishes at most linearly at a small factor (\(A_f(t)=O_f(t)\)), and has **no** polynomial lower cutoff.

The values on a prime and on a distinct semiprime are exactly \(1\) and \(A_f\). Squareful parents have \(E_f=0\). For a squarefree parent with odd \(k=\Omega(m)\), pairing a divisor with its complement reverses both the sign of \(f\) and the sign of the Möbius function. Consequently
\[
 2W_f(m)=\sum_{S\subseteq [k]}(-1)^{|S|}
                   f\left(\sum_{i\in S}t_i\right),
 \quad t_i={\log p_i\over\log m},\quad \sum_i t_i=1.        \tag{1}
\]
This is the mixed \(k\)-th finite difference (up to its overall sign), identically zero when \(k>\deg f\). If one \(p_i>\sqrt m\), for **either** parity the half sum is the full \((k-1)\)-st difference on the other factors, hence is zero if \(k-1>\deg f\). Divisors at equality would have weight zero. No independence, average, hard-rough gate, or truncation error is involved in these annihilations.

For a concrete degree eleven polynomial choose
\[
 F(z)={1\over I}\int_0^z w^2(1-\tfrac{31}{10}w^2+\tfrac94w^4)^2\,dw,
 \qquad I=1781/92400 .
\]
Thus \(F'(1)=2079/1781\). Put
\[
 a_f=\int_0^{1/2}{1-f(t)\over t(1-t)}\,dt
     =2\int_0^1{1-F(z)\over1-z^2}\,dz
     =2\log2-\frac{3513}{7124}.
\]
Indeed for each odd monomial \(z^{2j+1}\) the last integral with \(1-z^{2j+1}\) is \(2\log2+H_j\), with \(H_j=\sum_{i=1}^j1/i\). The [rational check](critical-half-polynomial-certificate.py) gives
\[
  .893172519457<a_f<.893172519458,\qquad
  .498808157320<\beta_f=4F'(1)(1-a_f)<.498808157321 .
\]
There is no claim of optimality or priority for divisor complementation or polynomial sieve weights.

**Actual whole-population identity:**
\[
 2T-C(A_f,A_f)+C(E_f,P-A_f)=\beta_f+o(1).                 \tag{2}
\]
In particular an independent upper
\[
 C(E_f,P-A_f)-C(A_f,A_f)\le .49
\]
along unbounded slabs would give \(T>.00440\) there eventually. The stronger upper \(C(E_f,P-A_f)\le.49\) would suffice as well, by positivity of \(C(A_f,A_f)\). These uppers are **not proved**. Compared with the earlier true shifted products, this is a different reduction: every odd degree \(13,15,\ldots\) is identically absent, as are even degrees \(14,16,\ldots\) with a factor above the square root. It does not discard even balanced composites, or all the odd degrees \(3,5,7,9,11\).

## 2. Distribution needed on the source, including a very small prime slot

Here are the details of the critical-half comparison establishing (2). On a given orientation write \(X_G(J)=\sum_{m\in J}G(m+\epsilon)\), with \(G=P\) or \(A_f\) and \(J\) a subinterval. On true primes, ordinary Bombieri–Vinogradov applies to log-slack level \(D_*=\sqrt{x}/L^{B_*}\), for \(B_*\) sufficiently large for any prescribed error. We explain the corresponding use for the **specified** \(A_f\) source. We do not claim arbitrary independent weights on its small prime or its other prime.

Fix the requested precision \(N\) and some fixed divisor multiplicities. Split its smaller slot at \(R=L^J\), with \(J\) sufficiently large. On \(q>R\), the averaged reduced-class discrepancy to \(X_G(I)/\phi(n)\), summed over odd \(n\le D_*\) and with any fixed power of \(\tau(n)\), is \(O_N(x/L^N)\) for \(B_*\) large enough. This is the ordinary two-prime convolution argument, not a gain past level one half; cf. [Motohashi's induction principle](https://www.jstage.jst.go.jp/article/pjab1945/52/6/52_6_273/_article) and the [large sieve](https://doi.org/10.1112/S0025579300004708). To detail the uniformities used here:

* On the dyadic product boxes \(q\asymp U,\ s\asymp V,\ UV\asymp x,\ U>R/2,\ V\gg\sqrt{x}\), for primitive conductor in \((Q,2Q]\), Cauchy and the multiplicative large sieve bound the sum of the two character factors, with reciprocal totient and the usual harmonic conductor lifts, by \(L^{O(1)}(Q\sqrt{x}+x/\sqrt{U}+x/\sqrt{V}+x/Q)\). This is the two-sided Cauchy expansion of \(\sqrt{(Q^2+U)U (Q^2+V)V}/Q\). Removing nonunit lifts or the small set of nonunit rows in the principal count costs \(O(x L^{O(1)}/R)\): for a shared source prime \(p>R\), sum \(1/\phi(n)\) over \(p\mid n\), and use the raw count \(O(x/p)\) of source multiples. The same raw reciprocal-square loss applies on passing from induced characters to their primitive versions, after using orthogonality in the conductor for the nonunit deletion, as in [R121](../round-121/short-divisors.md). Alternatively retain the unit restriction for the lift as follows: fix the lift \(v=n/k\) before the large sieve at the primitive conductor \(k\); the restrictions \((q,v)=(s,v)=1\) are separate bounded coefficients independent of \(k\), with total lift weight \(O(L^{O(1)})\). In the small-conductor range use Siegel–Walfisz on the large prime \(s\) (deleting primes \(s\mid v\) there costs at most \(O(L)\) per fixed \(v\)).
* These estimates also allow intervals of \(q,s\) within their dyads. Cover product endpoints and the ordering boundary with common boxes of relative width \(L^{-D}\). One may bracket each ambiguous box with the positive unweighted box estimate just proved; the total bare mass of all boundary boxes divided by the totients costs \(O((x/L^D+\sqrt x)L^{O(1)})\), with no modulus-by-modulus integer error. For the moving product endpoint one can instead separate it by Perron/partial summation; for the weighted proof below only common log boxes or a uniform single endpoint are needed. The smooth factor \(1-f(\log q/\log(qs))\) varies by \(O_f(L^{-D})\) on a box. All powers from the number of common boxes are fixed before choosing the large conductor threshold \(L^{D'}\), the cutoff \(R\), and the final log slack. Above \(Q=L^{D'}\) every one of the four displayed terms saves sufficiently many logs by these choices. Below it, the genuine prime \(s\) lets Siegel–Walfisz pay the nonprincipal characters; nothing here depends on cancellation of an arbitrary function of \(s\). Weighting moduli by a divisor power can also be accomplished at the end by Cauchy, the unweighted estimate at higher precision, and the elementary bound \(O(x\tau(n)^{O(1)}/n)\) for the discrepancy of the ordered, bounded source itself. This avoids any power loss from a conductor divisor weight.
* On \(q\le R\) retain each exact \(q\). The opposite free prime \(s\) has interval scale \(x/q\); choose \(B_*\) also large enough that \(D_*\le\sqrt{x/q}/L^{B_0}\) for the required ordinary prime BV exponent. On moduli not coprime to \(q\) the desired class \(\epsilon\) has no rows. Otherwise the class for \(s\) is the reduced \(\epsilon q^{-1}\bmod n\), so the ordinary BV estimate, with the smooth prescribed weight by partial summation, gives the single-\(q\) bare main divided by \(\phi(n)\). The errors sum over \(q\le R\) with \(\sum1/q=O(\log L)\); choose the original log precision larger. This case cannot be removed just by bounding the whole unsigned divisor sum by its count.

For example, if using a common grid rather than a maximal-endpoint version, the grid costs a fixed log power; to remove the errors from approximating slowly varying coefficients, one may use exact partial summation with the maximal error, or first take sufficiently fine fixed log precision and the ordinary divisor moment bound. All choices of the two source windows may be made at the same \(x\), in both orientations.

## 3. Returning legitimately to the actual moving square root

1. Put \(D=\sqrt x/L^B\), with \(B\) a fixed constant chosen large below. For \(D<d\le\sqrt m\) and \(x/2\le m\le x+O(1)\), the cubic midpoint zero gives \(|f(\log d/\log m)|\ll_{f,B}(\log L/L)^3\). Uniformly against the actual bounded source, the omitted absolute sum in the original squarefree sum is
\[
 \ll (\log L/L)^3 \sum_{D<d\le \sqrt{x+O(1)}} O(x/d+1)
 \ll_{f,B} x(\log L)^4/L^3=o(M).
\]
This uses raw integer counts, not a distribution theorem exactly at the critical boundary. Keep the squarefree mask in this first step; only then expand it.

2. Expand \(\mu^2(m)=\sum_{e^2\mid m}\mu(e)\), truncating at \(e\le L^C\) with fixed \(C\) large. On the discarded part, \(f\) is bounded and the absolute first divisor sum is at most \(O_f(\tau(m))\). The actual raw error is at most
\[
 \sum_{e>L^C}\tau(e^2)\sum_{k\le 2x/e^2}\tau(k)
   \ll x L\sum_{e>L^C}\tau(e^2)/e^2=o(M)
\]
(e.g. take \(C=20\) and use convergence with exponent \(3/2\)). All moduli \([d,e^2]\) left are at most \(D L^{2C}\), and each has at most a fixed divisor-power representation multiplicity. Choose \(B>B_*+2C\). Expand the fixed polynomial in powers of \(\log d\), treating the factors \((\log m)^{-j}\) by exact partial summation before taking the main term. All log factors and representation multiplicities cost only a fixed log power in §2. Common endpoints plus the total finite variation of the slow coefficients suffice.

3. In the principal sum, let \(Q_0=1\) for \(P\) or for \(A_f\) with \(q>R\); on the single-small-\(q\) source take \(Q_0=q\). Only \(([d,e^2],2Q_0)=1\) remains. For each squarefree \(e\) split \(d=d_0 b\), \(d_0\mid e,\ (b,e)=1\). The main denominator is \(\phi(e^2)\phi(b)\). For odd \(K=eQ_0\) the reciprocal-totient Möbius moments up to \(D/d_0\) are
\[
 \sum_{(b,2K)=1}{\mu(b)\over\phi(b)}=O_N(L^{-N}),\qquad
 \sum_{(b,2K)=1}{\mu(b)\log b\over\phi(b)}
 =-2\Pi_2\prod_{p\mid K}(1-1/(p-1))^{-1}+O_N(L^{-N}).
\]
Here and for all higher fixed log derivatives the sums have that common cutoff. This is the simple zero at 0 of \(\sum_{b\ {\rm odd}}\mu(b)b^{-s}/\phi(b)=\zeta(1+s)^{-1}D_0(s)\), \(D_0(0)=2\Pi_2\). Its Euler correction has an absolutely summable positive-power moment, and \(K\le L^{C+J}\); one may split its deleted-prime convolution at \(\sqrt{D/d_0}\) and use the ordinary Möbius prime number theorem on the remaining long interval. The finitely many limiting derivatives of fixed order are \(O_f((1+\log L)^{O_f(1)})\) uniformly in these \(K\). This follows by differentiating the finite Euler deletion (or bounding at distance \(1/\log(2K)\) from zero); constants also cover \(K=1\). Thus moments of order \(j\ge2\), including the \(\log d_0\) cross terms, give \(O_f((1+\log L)^{O_f(1)}/L^2)\) per unit source mass after summing \(e\), since \(\sum_e\tau(e)/\phi(e^2)<\infty\). The first derivative does not depend on \(d_0\): its \(\log d_0\) term is multiplied by the zero moment. Hence all its \(e>1\) contributions cancel exactly in the principal derivative by \(\sum_{d_0\mid e}\mu(d_0)=0\). No independent squarefree probability was multiplied into the answer.

Only \(e=1\) survives at first order. For \(P\) and for large-\(q\) semiprime sources the main per unit of bare mass is \(-2\Pi_2 f'(0)/\log(y-\epsilon)\). For the fixed small \(q\) multiply by \(c_q=(q-1)/(q-2)\le2\). By \(A_f(qs)\ll_f\log q/L\), elementary prime upper bounds on \(s\), and \(\sum_{q\le R}(\log q)/q\ll\log R\), the total small-\(q\) bare mass is \(O_f(x\log L/L^2)\). Its modification of the leading per-unit term costs \(o(M)\). The combined source masses per orientation are \((1+o(1))x/(2L)\) and \((a_f+o(1))x/(2L)\); for the latter use ordinary two-factor PNT on \(q>x^\eta\) then \(\eta\downarrow0\), the remaining \(A_f\)-weighted bare mass being \(O_f(\eta x/L)\). Prime-power diagonal or slab-edge terms do not alter these estimates. At this point the principal \(1/\log(y-\epsilon)\) may be replaced by \(1/L\) at \(o(M)\) cost.

It follows on the two *physical* orientations that \(C(W_f,P-A_f)=-2f'(0)(1-a_f)+o(1)=\beta_f+o(1)\). Since \(C\) is symmetric, its mixed \(P,A_f\) terms cancel exactly, proving (2). There is no appeal to either conjecture.

## 4. What has not been eliminated

The existence of this positive comparison is not positive prime-pair mass: \(E_f\) still has signed values on actual integer factorizations, and the opposite source also has a sign. Even the finite algebra does not force one sign on the new residual; the certificate displays opposite signs at equal-height four- and six-factor profiles, persisting on open boxes of distinct exponents. Open ordinary profile measure is not a count with a specified genuine opposite prime. The [degree-three obstruction](r140-degree-three-parity-filter-obstruction.md) and [parity control](r140-critical-half-squarefree-parity-comparison.md) make the limitations more precise. The latter is not a fixed-shift model, but it obeys the applicable ordinary divisor comparisons and supplies the whole positive \(\beta_f\) with \(PP=0\) and \(AA=o(M)\) unnormalized. To use (2) for a theorem about twins remains a true, same-pair signed problem. No Collatz implication is used or concluded.