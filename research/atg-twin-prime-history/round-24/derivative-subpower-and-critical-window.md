# An arithmetic-derivative filter on the actual shifted primes

All logarithms are natural. Put \(L=\log X\), \(H=\log L\), and let the letter \(p\) in a sum denote a **prime**. The ordinary arithmetic derivative is specified by \(\partial q=1\) at primes and the product rule. Its logarithmic derivative and our filter are
\[
 A(n)=\partial n/n=\sum_q v_q(n)/q,\qquad g_z(n)=\exp(-zA(n)).
\]
We use the actual prime sample, not a sieve-model replacement:
\[
 E_X h=X^{-1}\sum_{X<p\le2X}(\log p)h(p+2),\quad
 P_X(z)=E_Xg_z,\quad T_X=X^{-1}\sum_{\substack{X<p\le2X\\p+2\ {\rm prime}}}\log p .
\]
Write \(C_2=\prod_{q>2}(1-(q-1)^{-2})\). On the local model the tail probability of \(q^k\mid p+2\) is \(1/\varphi(q^k)\), \(q>2\), \(k\ge1\); its Euler mean is
\[
 M(z)=\prod_{q>2}\left(1-\frac1{q-1}+
              \frac{e^{-z/q}}{q-e^{-z/q}}\right).
\]
For the definition and earlier supercritical obstruction see [Round 23](../round-23/derivative-temperature-nonuniformity.md). The following arguments use only classical estimates for primes, not a new correlation theorem, ERH, or a claim about a Collatz orbit.

## 1. Moving subpower parameters

For **every** sequence \(z=z(X)\to\infty\) satisfying \(\log z=o(\log X)\),
\[
             P_X(z)\sim M(z)\sim {2e^{-\gamma} C_2\over\log z}.                 \tag{1}
\]
The first asymptotic remains true when the defining sum is restricted to *composite* \(p+2\).

Proof. Set \(Z_-=z/(\log z)^2,\ Z_+=z(\log z)^2\), and write \(S_X(y)\) for the mass \(E_X1_{(n,\prod_{2<q\le y}q)=1}\). If \(q\le Z_-\) divides \(n=p+2\), then \(g_z(n)\le\exp(-(\log z)^2)\). On the \(Z_+\)-rough set, \(e^{-t}\ge1-t\) gives
\[
 S_X(Z_+)-z E_X\!\sum_{q>Z_+}\frac{v_q(n)}q
 \ \le P_X(z)\le S_X(Z_-)+O(e^{-(\log z)^2}).
\]
For \(q^k\le\sqrt X\), Brun–Titchmarsh in the reduced class \(-2\bmod q^k\) gives \(E_X1_{q^k\mid n}\ll1/\varphi(q^k)\). Hence these terms in the error before multiplication by \(z\) contribute \(O(1/Z_+)\). For \(q\le\sqrt X\) and \(\sqrt X<q^k\le 2X+2\) use the integer bound \(O(L(q^{-k}+X^{-1}))\). For each \(q\) the geometric tail of \(q^{-k}\) is \(O(X^{-1/2})\); there are \(O(L)\) possible \(k\) and \(\sum_{q\le\sqrt X}1/q=O(H)\). Finally each \(n\le2X+2\) has at most two factors \(>\sqrt X\), counting multiplicity. The result is \(O(1/Z_+ + L^3/\sqrt X)\), enough since \(z=X^{o(1)}\).

The dimension-one fundamental lemma applied to the weighted prime sequence has density \(1/(q-1)\) at each odd prime. For squarefree odd \(d\), the progression is the single reduced class \(-2\bmod d\). Bombieri–Vinogradov gives arbitrary fixed log-power savings on the sum of absolute remainders up to \(X^{0.49}\); one may pass from the von Mangoldt to the prime weight at this level. Bounded lower and upper sieve coefficients then give
\[
 S_X(Z_\pm)\sim \prod_{2<q\le Z_\pm}(1-1/(q-1)),
 \quad \log(X^{0.49})/\log Z_\pm\longrightarrow\infty.
\]
The product equals \((2e^{-\gamma}C_2+o(1))/\log z\) by Mertens' theorem. The identical cut argument in the Euler model uses exact tail probabilities and the same product. The two-form upper-bound sieve gives \(T_X\ll1/L\); the discarded twin contribution is at most \(T_X=o(1/\log z)\). This proves (1) and the assertion after deletion.

## 2. The square-root window, including log factors below it

For every fixed \(a\ge0\), at \(z=\sqrt X/L^a\),
\[
 F_X(z):=E_X\big[1_{n\ {\rm composite}}g_z(n)\big]\ll_a {1+aH\over L^2},
 \qquad P_X(z)=T_X+O_a((1+aH)/L^2).                                      \tag{2}
\]
There is no asserted matching lower bound on \(F_X\). This is an upper bound on *weighted contamination*, not a bound on the number of composites.

Proof. A least factor \(q\le X^{2/5}\) costs at least \(e^{-X^{1/10}/L^a}\). Every remaining composite \(n=p+2\) has the form \(qr\), \(q,r\) prime, \(X^{2/5}<q\le\sqrt{2X+2}\), \(q\le r\). For fixed \(q\), the number of such \(r\) is \(O(X/(qL^2))\): apply the two-linear-form Selberg upper sieve to \(r,qr-2\), of length comparable to \(X/q\), whose singular factor is uniformly bounded (only \(2,q\) are exceptional). This also covers equal factors. The weight is \(\le e^{-z/q}\). On any dyad in this \(q\)-range the prime reciprocal sum is \(O(1/L)\). For \(q\ge z\) there are \(O(1+aH)\) dyads, while below \(z\) the successive dyads have exponentially declining weights \(\le e^{-2^j}\). Restoring the factor \((\log p)/X\) proves the first estimate. On a true twin row \(g_z(p+2)=1+O(z/X)\); since \(T_X\ll 1/L\), this error is smaller than (2).

In particular the **unnormalized, unweighted-in-\(\log p\)** sum of \(g_{\sqrt X}(p+2)\) over composite shifts of primes on the dyad is \(O(X/L^3)\). Thus an independent proof that \(L^2 P_X(\sqrt X)\) is unbounded along a sequence tending to infinity would force infinitely many twin primes. This sufficient condition is not necessary for infinitude: no frequency bound of that strength follows merely from infinitely many pairs. Neither (1) nor the upper bound (2) gives the missing lower bound. In particular (1) cannot be extrapolated to \(z=\sqrt X\).

Classical inputs: [Iwaniec, *A new form of the error term in the linear sieve*](https://matwbn.icm.edu.pl/ksiazki/aa/aa37/aa37127.pdf); [Goldston–Pintz–Yıldırım, *Primes in tuples I*](https://annals.math.princeton.edu/2009/170-2/p10) for the prime-distribution input and normalization. For the arithmetic derivative in its original dynamical context see [Bradshaw, JIS 28, article 25.1.8](https://cs.uwaterloo.ca/journals/JIS/VOL28/Bradshaw/bradshaw3.pdf).
