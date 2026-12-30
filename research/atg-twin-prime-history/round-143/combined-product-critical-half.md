# A combined-factor half filter on the actual product of the two neighbours

On the **once-counted** slab of odd \(x/2\le n\le x-2\), let \(N=n(n+2)\), \(L=\log x,\ M=\Pi_2x/L^2,\ T=N_2/M\). The two integers are coprime. For a fixed polynomial \(b\) define the new pair score
\[
   V_b(n)=\mu^2(N)\sum_{k\mid N,\ k\le\sqrt N}\mu(k)
                              b(\log k/\log N).                  \tag{1}
\]
Here the half cutoff is on the **combined** divisor; it is not a product of the R142 half scores on the two endpoints. Since \(n^2<N<(n+1)^2\), the exact upper limit is \(k\le n\).

If \(b\) has a zero of order at least four at \(1/2\), then unconditionally
\[
              {1\over M}\sum_{n\ \mathrm{in\ slab}} V_b(n)
                             ={b''(0)\over4}+o(1).               \tag{2}
\]
If \(b(t)=F(1-2t)\) with \(F\) odd, complementary divisors show pointwise that \(V_b\) is half the complete finite difference whenever \(\Omega(N)\) is odd; every odd total degree above \(\deg F\) then vanishes. For \(F\) even the exact same statement holds for **even** total degree. These claims are on squarefree \(N\); squareful products already give zero. An oriented sum of this symmetric score counts every pair twice and doubles the right side of (2).

## Proof of the ordinary combined moment

Use \(D=x/L^B\). In the band \(D<k\le n\) each coefficient satisfies \(|b(\log k/\log N)|\ll_{b,B}(\log L/L)^4\). Each squarefree \(k\) has at most \(2^{\omega(k)}\) assignments of its prime factors to \(n,n+2\). The positive count with those incidences is at most \(2^{\omega(k)}(x/k+1)\). The total of this upper over \(D<k\le x\) is \(O_B(xL(1+\log L))\) by \(2^{\omega(k)}\le\tau(k)\), the ordinary divisor upper on each dyadic interval, and partial summation. Thus the real moving boundary costs \(o(M)\). No signed equidistribution of quadratic roots at modulus \(x\) is being presumed in (2).

Now remove the two squarefree masks via \(a^2\mid n,\ b_0^2\mid n+2\), truncating both indices at \(L^C\). The large-square tail is \(o(M)\) as in [R142](../round-142/genuine-two-ended-critical-half-response.md), by the \(O(x/L^C)\) union, Cauchy and fixed divisor moments at the two endpoints. For a split \(k=de,\ (d,e)=1,\ d\mid n,\ e\mid n+2\), the odd CRT denominators are \([d,a^2]\) and \([e,b_0^2]\); a common odd prime makes the count zero. Otherwise the main density is \(1/(2[d,a^2][e,b_0^2])\). Keep the exact \(\log N\) in the polynomial and apply partial summation on each interval; each root has bounded rounding error including the slow coefficient's variation. There are \(O(D(1+\log D))\) root assignments summed over the short moduli and at most \(L^{2C}\) choices of masks. Their total error is \(o(M)\) by choosing \(B>2C+10\). The two mask indices extend to infinity in the principal density at error \(o(M)\), using \(\sum_{d\le x}1/[d,a^2]\ll L\tau(a)/a^2\) on squarefree \(d,a\).

For the **single product cutoff** \(k=de\le D\), the generating function of the signed main coefficients in \(k\) is precisely \(\mathcal D(s,s)=\zeta(1+s)^{-2}E(s,s)\), with the squarefree local density and \(E(0,0)=4\Pi_2\) of R142 (conditional on oddness). It has two simple reciprocal-zeta zeros, hence the constant and first moment vanish and its second logarithmic moment equals \(8\Pi_2\). For clarity, the ordinary single-cutoff Möbius-convolution partial sums \(\sum_{k\le D}(\mu*\mu)(k)(\log k)^j/k\) have their limiting derivatives with arbitrary log-saving error. Split the two variables at \(\sqrt D\) by the hyperbola identity; use the Möbius PNT after expanding the log powers on the long complementary range, and then on the short separate sum up to \(\sqrt D\). Equivalently apply this to each derivative before convolving with the positive-power absolutely summable coefficients of \(E(s,s)\). This avoids assuming a product cutoff is two independent cutoffs. Fixed higher derivatives cost \(O_b(L^{-3})\) per unit length. The quadratic Taylor term is \(b''(0)/2\) and \(\log N=2L+O(1)\). On one odd half-slab of length \(x/2+O(1)\) the main is
\[
       {x\over4}\,{b''(0)\over 2(2L)^2}\,8\Pi_2+o(M),
\]
as in (2).

## A physically useful orientation of the mixed terms

Set \(F(z)=(61z^5-101z^7+42z^9)/2\); then \(F(1)=1,\ F''(1)=1\) and the fifth-order midpoint zero meets (2). This is not the earlier nonnegative-source polynomial; here it is the **combined** score only. Its once-counted main is \(F''(1)=1\). Twins have score \(1+o(1)\) uniformly (the smaller of the two prime factors has half height plus \(O(1/(xL))\)); their total normalized contribution is \(T+o(1)\) by the two-root upper sieve. All odd total degrees at least eleven vanish exactly. In contrast, on a prime opposite a distinct semiprime whose smaller relative factor height is \(e\in(0,1/2]\), its limiting score is
\[
       1-F(e)-F(1-e)
       =-u\left(12+\tfrac{25}{2}u-\tfrac{553}{2}u^2+189u^3\right),
       \qquad u=e(1-e).
\]
The bracket is positive throughout and the negative magnitude is at least \(51/256\) when \(e\ge1/8\). Replacing the equal endpoint log heights by their literal ones changes the score on these fixed low degrees by \(O_F(1/(xL))\). This genuine prime-versus-semiprime sector has a favorable sign; it is **not added** to the older R140 comparator, which used a different score. The separate arithmetic certificate uses a true semiprime-parent lower as well as a two-prime upper on its small exceptional corner to price the prime/semiprime and semiprime/semiprime sectors together. On the remaining degrees neither their total sign nor an upper sufficient for twins follows from (2).