# Two actual short reference weights on the same odd pair

Let \(x/2\le n\le x-2\), \(L=\log x,\ H=\Pi_2x/L,\ M=H/L\), and use both orientations \((m,y)=(n,n+2),(n+2,n)\) on odd \(n\). For dimensionless weights on integers put
\[
        C(X,Y)=M^{-1}\sum X(m)Y(y).
\]
This is a symmetric fixed-shift bilinear form, **not** a positive-semidefinite covariance. Fix two parameter pairs \(0<v_i<u_i<1/2,\ u_i+v_i<1/2\). Use the genuine [Vaughan decomposition](../round-120/asymmetric-semiprime-matching-and-largest-factor-removal.md), including its odd prime indicator \(P\), distinct-semiprime weight \(A_i\) and high-degree residual \(B_i\). Put
\[
 T_i(m)=\sum_{\substack{d\mid m\\d\le x^{u_i}}}\mu(d)\log(m/d)
  -\sum_{\substack{d\ell\mid m\\d\le x^{u_i},\,\ell\le x^{v_i}}}
        \mu(d)\Lambda(\ell),\qquad
 Z_i=T_i/\log m,\quad U_i=B_i/\log m,\quad a_i=\log((1-v_i)/u_i).
\]
Here the two division conditions differ: the second requires the **product** \(d\ell\mid m\), not just separate divisibility. There is no restriction to first-power factors in that formula.

## 1. The short reference on ordinary progressions

For odd \(k\), reduced \(a\bmod k\), and every subinterval \(I\) of the two half slabs,
\[
 \sum_{\substack{m\in I,\ m\ {\rm odd}\\m=a\bmod k}}T_i(m)
   = {|I|\over\phi(k)}
     +O_N\left({x\over kL^N}
                +x^{u_i+v_i} L^{O(1)}\right).
 \tag{1}
\]
The constants in the exponent of the rounding logarithm are absolute here; \(k\le x^\nu\) for any fixed \(\nu<1\). Thus the divisor-weighted sum over \(k\le x^\nu\) of the maximal discrepancy is \(O_N(x/L^N)\) when \(\nu+u_i+v_i<1\); start with a sufficiently high log precision in the first error.

Indeed a contributing \(d\), or \(d\ell\), is coprime to \(2k\). Counting ordinary integers in the one progression gives length divided by \(2kd\), or \(2kd\ell\), with rounding \(O(1)\); for the varying log use summation by parts, with \(O(L)\) rounding instead. For the first main term use
\[
 \sum_{\substack{d\le x^{u_i}\\(d,2k)=1}}{\mu(d)\over d}\ll_N L^{-N},
 \qquad
 \sum_{\substack{d\le x^{u_i}\\(d,2k)=1}}{\mu(d)\log d\over d}
       =-{2k\over\phi(k)}+O_N(L^{-N}).
\]
These are the usual prime number theorem for the Möbius sum and its logarithmic derivative with the local Euler factors deleted. To see uniformity, convolve the unrestricted sum with positive reciprocals supported on integers having all prime factors dividing \(2k\). The part above \(x^{u_i/2}\) costs \(O_N(L^{-N})\) even with fixed log moments, by Rankin at \(1-1/\sqrt L\): the product over primes dividing \(2k\) is \(L^{O(1)}\) there (split at \(L^2\)). The shorter part uses the unrestricted prime number theorem at a fixed positive power of \(x\); the zero of the unconditioned zeroth moment removes the derivative of the local product. The \(T_2\) term uses only that zero, multiplied by \(\sum_{\ell\le x^{v_i}}\Lambda(\ell)/\ell=O(L)\). These arguments also justify exact smooth multipliers \(1/\log m\) and \(\log(y/d)/\log y\) by partial summation. We do not throw away a bounded error inside an absolute divisor sum.

## 2. A two-ended identity and its limitation

On the actual integers,
\[
 C(Z_i,Z_j)=2+o(1),\qquad C(Z_i,P)=2+o(1),\qquad
 C(Z_i,A_j)=2a_j+o(1).                                     \tag{2}
\]
For the first formula expand \(T_j(y)\) into its two short sums. At odd modulus \(k=d\) or \(d\ell\) the required class of \(m\) is \(\pm2\), which is reduced. The total degree of the two short moduli is below one. Thus (1), with divisor weights and the actual endpoints/logs, allows passage to the ordinary \(1/\phi(k)\) main. On the first term of \(T_j\) the coprime Möbius/totient zeroth moment is zero and the logarithmic derivative is \(-2\Pi_2\), by [R121](../round-121/short-divisors.md). On the second term the main is zero to arbitrary log precision: when a prime of \(\ell\) divides \(d\), split \(d\) by that one prime, then use the same derivative-free coprime moment (also for prime-power \(\ell\)). Their fixed cutoff gaps are positive. The two orientations therefore have combined main
\[
 2\Pi_2\sum_{\rm orientations}\int_I
       {dt\over\log t\,\log(t\pm2)}
       \sim 2\Pi_2 x/L^2 .
\]
For \(P\) and \(A_j\) in (2), use instead ordinary true-source Bombieri–Vinogradov and the true two-prime product estimate of R121 for the **opposite** slot: this only needs \(u_i+v_i<1/2\); the semiprime factors in \(A_j\) have lower fixed positive heights. The common main is twice \(\Pi_2\) times the bare two-orientation source mass divided by \(L\); the bare masses are \((1+o(1))x/L\) and \((a_j+o(1))x/L\).

Put \(q=C(P,P),\ s_i=C(A_i,P),\ b_{ij}=C(A_i,A_j)\). By [R120](../round-120/asymmetric-semiprime-matching-and-largest-factor-removal.md), \(U_i=P+A_i-Z_i\) except for a power-small total error. Multiplication by the other short reference or raw score still costs \(x^{o(1)}\) per exceptional row. Expanding **on this same pair**, (2) yields
\[
\begin{split}
 C(U_i,P)&=q+s_i-2+o(1),\\
 C(U_i,A_j)&=s_j+b_{ij}-2a_j+o(1),\\
 C(U_i,U_j)&=q+s_i+s_j+b_{ij}-2(1+a_i+a_j)+o(1).
\end{split}                                                     \tag{3}
\]
These equations include the new high-factor parameters as well as the original ones. In (3) the raw weights themselves are used; no new sign is supplied by the fact that two of them appear. For example the opposite-parity source data \(q=b_{ij}=0,\ s_i=4a_i,\ s_j=4a_j\) give \(2(a_i+a_j-1)\) for the last quantity. Even a positive value of that expression need not force a prime pair. Nor do the unconditional identities (2) authorize multiplying both sides by a high-factor condition.

## 3. The R137 mask test also survives the new parameters

In [the new protocol](new-source-whole-raw-rough-threshold.md) take \(u=.38,v=.025,h=.02\). The proof of the [R137 separated-factor identity and shell](../round-137/whole-raw-rectangle-kernel-and-rough-mask.md) applies: the short level is now .405 and the smaller of the two partner primes has log height at least .025. For fixed \(0<\sigma_1<\sigma_2<.02\) the difference \(K=G_{x^{\sigma_2}}-G_{x^{\sigma_1}}\) is power-small against all bounded separated tests \(A'(qs)h_1(q)h_2(s)\) on the whole source, but equals \((\sigma_2-\sigma_1)L+O(1)\) on every \(h\)-rough parent.

This latter statement refers to a genuine high population. Require three actual parent prime factors in [.125,.126], [.130,.131] and [.132,.133] in log height. Their product has exponent in [.387,.390], so every additional factor is at most \(x^{.613}\), below the new largest-factor ceiling \(x^{.62}\). Sift the remaining small factors up to \(x^{.02}\) with additional level \(x^{.06}\) on the genuine \(A'\) source. The exponent .450 is strictly below ordinary level .5, and the one-dimensional lower sieve at ratio 3 is positive. The disjoint marker bands have positive prime harmonic mass, with bounded incidence multiplicity. Rough squareful parents are power-small as in R137. This gives \(\sum A'(y)\gg x/L^2\) on the new high gate. Hence the real shell signal there is at least \(cH\), despite its whole-population cancellation against each separated test. The signal is in \(K\), not in the signed residual \(B'(A'-a'P)\). The independent upper on that residual remains missing.