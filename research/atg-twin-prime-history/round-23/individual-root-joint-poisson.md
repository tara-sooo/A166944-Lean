# An individual-root joint Poisson law on the exact time and terminal label

This is a paper consequence of [Round 21](../round-21/whole-first-passage.md), [Round 22, quadratic comparison (6)](../round-22/individual-root-boundaries.md), and [Round 23, ensemble joint estimates (3), (4)](poisson-renewal-and-full-itineraries.md). The external analytic input remains Hughes's stated Theorem 3. It is not a new verification of that external theorem and neither conjecture is assumed.

Let \(P_p\) denote the conditional distribution of the **exact integer number of transitions and exact terminal prime**, with the starting prime \(p>3\) fixed and actual branches chosen with weights \(K(p,q)=v_q(D(p))\log q/\log D(p)\), stopped at the first true terminal. Let \(\lambda\) be the actual terminal limiting distribution of Round 21. Write \(L=\log X,\ H=\log L,\ b=1/2-\eta\) with \(0<\eta<1/2\), and \(\gamma=b/[2(1+b)]>0\). Put
\[
 Q_H=\operatorname{Pois}(H)\otimes\lambda.
\]
Let \(\nu_X\) denote the log-weighted prime measure of the dyad \((X,2X]\).

**Theorem.** With the above fixed \(\eta\),
\[
 \mathbb E_{p\sim\nu_X}\|P_p-Q_H\|_2^2\ll_\eta H^{-1/2-2\gamma},            \tag{1}
\]
and
\[
 \mathbb E_{p\sim\nu_X}\|P_p-Q_H\|_{\rm TV}
                  \ll_\eta (\log H)^{-b}=o(1).                             \tag{2}
\]
These estimates are on the joint countable time/terminal space, not on a normalized time coordinate or a projection of terminal labels. If the terminal set is finite, the right side in (2) can be replaced by \(O_{\eta,S}(H^{-\gamma}(\log H)^{1/4})\).

Equivalently, except on a subset of true root primes of relative measure tending to zero in every large dyad, the **full conditional joint law** tends to the stated product in total variation. In particular the conditional centered time \((N-\log\log p)/\sqrt{\log\log p}\) has the standard normal limit, independent asymptotically of the exact eventual terminal. There is no claim of uniformity over every starting prime or of a limiting law on full intermediate itineraries.

## 1. The smoothed mean, and why the smoothing matters

The ensemble estimates of Round 23 (3), (4) give the TV error \(O_\eta(H_B^{-\gamma})\) and the actual joint-vector L2 error \(O_\eta(H_B^{-1/4-\gamma})\) at a starting scale \(B\), where \(H_B=\log\log B\). These hold for either log-weighted root dyad or harmonic input \(\pi_B\). They also hold for the normalized weights \(\log p/p\) on that dyad: in the top one-step comparison use the \(g(s)=1/s\) version of Round 21 (2), and all subsequent measure recurrences and the harmonic-input continuation are unchanged. We will need this last version.

For clarity, the extra \(H_B^{-1/4}\) in (4) comes from an actual two-part comparison. At \(Z=\exp(\sqrt{\log B})\), the time/label law for first entrance has error \(O((\log B)^{-b/2})\) from an independent \(1+\operatorname{Pois}(H_B/2)\) and \(\pi_Z\). Continue along the actual stopped law from each exit label. The comparison continuation from \(\pi_Z\) is within \(O(H_B^{-\gamma})\) in L1 of \(\operatorname{Pois}(H_B/2)\otimes\lambda\). Convolution along the time coordinate by the independent first comparison clock reduces the L2 size of this latter error by the norm \(O(H_B^{-1/4})\) of its Poisson mass function. This is the usual vector Young inequality even on the countable terminal space: write the signed error as a sum of unit-coordinate measures and use translation invariance of the L2 bound. The original first-entrance TV error costs at most its L1 error in L2, which is exponentially smaller on the H scale. Removing the extra step 1 costs \(O(H_B^{-3/4})\) in L2. Indeed the one-step translation difference of the Poisson mass function has squared norm
\[
 \frac1{2\pi}\int_{-\pi}^{\pi}|e^{it}-1|^2 e^{-2H_B(1-\cos t)}\,dt
       \ll H_B^{-3/2}.
\]
The same estimate for the derivative in the Poisson mean, since it is the one-step translation difference, implies
\[
 \|\operatorname{Pois}(h)\otimes\lambda
            -\operatorname{Pois}(h')\otimes\lambda\|_2
 \ll |h-h'|\min(h,h')^{-3/4}                                  \tag{3}
\]
for large positive means. All these facts concern the comparison measures; the actual path is never restarted at an independently sampled prime.

Now fix the top X, its H, and the same vector difference on *every* younger prime,
\[
 u_p=P_p-Q_H,\qquad \|u_p\|_1\le2.
\]
Choose a sufficiently large fixed A and put \(Z_*=\exp(L/H^A)\), and \(\epsilon_H=H^{-1/4-\gamma}\). For all dyads with \(Z_*\le B\le X\) one has \(H_B=H+O_A(\log H)\). Therefore (3) and the ensemble L2 estimate give the uniform dyadic mean bound
\[
 \left\|\frac1{\log2}\sum_{B<p\le2B}\frac{\log p}{p}u_p\right\|_2
     \ll_{\eta,A}\epsilon_H .                                   \tag{4}
\]
In this formula the mass normalization differs from 1 by the usual prime number theorem error, negligible for \(B\ge Z_*\). The change of Poisson center costs \(O_A(H^{-3/4}\log H)=o(\epsilon_H)\), since \(\gamma<1/6\).

Write \(z_q=\log q/q\), and let \(S_u(T)=\sum_{3<q\le T}z_q u_q\) (a vector, not the time-shift operator below). Summing (4) on actual dyads above \(Z_*\), and bounding the omitted lower interval and any partial dyad by \(\|u_q\|_2\le2\), yields
\[
 \|S_u(T)\|_2
      \ll_{\eta,A}\epsilon_H(1+\log T)+\log Z_* \quad(3\le T\le X).
                                                                    \tag{5}
\]
There is no cancellation assumption for young dyads below \(Z_*\). This is an important restriction of the mean input.

## 2. Vector quadratic comparison and a genuine variance contraction

Let \(S\) be the time-shift isometry on L2 of the time/label space, taking a measure on time N to one on time N+1. At a nonterminal prime,
\[
 u_p=S(Ku)(p)+(S-I)Q_H .
\]
Since the shift forcing has norm \(O(H^{-3/4})\), for any fixed \(\delta>0\) the squared norm is at most
\((1+\delta)\|(Ku)(p)\|_2^2+O_\delta(H^{-3/2})\).
The true terminal primes in a dyad contribute \(O(1/\log B)\) to the weighted mean square by the twin upper sieve and the bound \(\|u_p\|_2\le2\). Define
\[
 W(B)=\frac1{\log2}\sum_{B<p\le2B}\frac{\log p}{p}\|u_p\|_2^2 .
\]
Apply the scalar quadratic comparison (6) of Round 22 to the scalar test \(\langle f,u_q\rangle\) with independent random signs \(f\) on time/terminal coordinates and average those identities. The scalar tests have modulus at most 2; all the comparison constants are uniform in that test. Finite restriction followed by dominated convergence establishes the trace identity on the countable joint space. We obtain
\[
 \begin{split}
 W(B)\ \le\ &(1+\delta)\left[
 \frac1{L_B^2}\sum_{q\le B}\frac{(\log q)^2}{q}\|u_q\|_2^2
 +\frac1{L_B^2}\sum_{q\le B} z_q\langle u_q,S_u(B/q)\rangle
 \right]\\
 &\quad+O_{\eta,\delta}(L_B^{-b}+H^{-3/2}),\qquad L_B=\log B .
 \end{split}                                                       \tag{6}
\]
All primes \(q\) here are \(>3\). The signed off-diagonal term is the actual quadratic shifted-prime comparison, not an independent-child model.

In particular the arm–arm term can now be bounded **quadratically** in the smoothed mean. Put \(R_B=(\log Z_*)/L_B\le1\) when \(B\ge Z_*\). By (5) and Cauchy–Schwarz, the absolute value of that term is at most
\[
 C(\epsilon_H+R_B)
     \left[\frac1{L_B}\sum_{q\le B}z_q\|u_q\|_2^2\right]^{1/2}.     \tag{7}
\]
Fix \(0<s<1\). We prove by induction over younger dyads above \(Z_*\) that
\[
 W(B)\le C_0 A_B,\qquad
 A_B=\epsilon_H^2+R_B^s+L_B^{-b}\quad(Z_*\le B\le X),              \tag{8}
\]
with constant independent of X. On \(Z_*\le B<2Z_*\) this holds by a bounded base case since \(R_B\) is close to 1. For an induction step use the dyads \((B_i,2B_i]\), \(B_i=B2^{-i}\), \(i\ge1\), with \(B_i\ge Z_*\). All are younger than B. A remaining lower fragment is below \(2Z_*\) and contributes \(O(R_B^2)\) to the normalized diagonal.

Inserting the inductive bounds for these dyads into the diagonal of (6) gives, by the log-variable Riemann sums exactly as in Round 22,
\[
 \begin{split}
 \frac1{L_B^2}\sum_{q\le B}\frac{(\log q)^2}{q}\|u_q\|_2^2
 &\le C_0\left[\left(\tfrac12+o(1)\right)\epsilon_H^2
   +\left(\tfrac1{2-s}+o(1)\right)R_B^s
   +\left(\tfrac1{2-b}+o(1)\right)L_B^{-b}\right]+O(R_B^2).
 \end{split}
\]
The error \(o(1)\) is uniform above \(Z_*\to\infty\). All three leading coefficients are strictly less than 1. The harmonic, rather than log-times-harmonic, sum in (7) is controlled by the same induction:
\[
 \frac1{L_B}\sum_{q\le B}z_q\|u_q\|_2^2\ll_{b,s} C_0 A_B+O(R_B).
\]
Indeed the sums of the dyadic weights \((\log B_i)^{-s}\) and \((\log B_i)^{-b}\), after division by \(L_B\), have finite integral constants \(1/(1-s)\) and \(1/(1-b)\) respectively. The total contribution below \(2Z_*\) is \(O(R_B)\), absorbed by \(A_B\). Hence (7) is at most \(O(\sqrt{C_0}A_B)\), because \(\epsilon_H+R_B\le C\sqrt{A_B}\).

Choose the fixed \(\delta\) in (6) small enough to retain a strict margin on all three diagonal coefficients; then take \(C_0\) sufficiently large to absorb the \(O(\sqrt{C_0}A_B)\) off-diagonal error and the absolute errors. In particular \(H^{-3/2}=O(\epsilon_H^2)\), since \(\gamma<1/6\). This closes (8) by induction on the successive intervals \([2^jZ_*,2^{j+1}Z_*)\). No uniform hypothesis at the scale being estimated is used.

Finally choose \(A s>1/2+2\gamma\), so \(R_X^s=H^{-A s}=o(\epsilon_H^2)\). The \(L^{-b}\) term is exponentially small on the H scale. Thus \(W(X)\ll_\eta H^{-1/2-2\gamma}\). The normalized \(\log p\) weights in \(\nu_X\) and the \(\log p/p\) weights in W have bounded ratio on a dyad, proving (1).

## 3. Exact joint TV, with honest probabilistic quantifiers

Let \(0<d<2\gamma\) be fixed. Retain terminal labels \(t\le H^d\) and the integer times in
\[
 |N-H|\le C\sqrt{H\log H},
\]
where the fixed C is large. This finite region has at most \(O(H^{d+1/2}\sqrt{\log H})\) possible true coordinates. By (1) and Cauchy–Schwarz its expected absolute error is
\[
 \ll_\eta H^{d/2-\gamma}(\log H)^{1/4}=o(1).
\]
The Poisson reference law outside the time window has probability \(O(H^{-M})\) for a fixed large M, by exponential Markov applied to its elementary moment generating function. In addition, Round 21 gives
\(\lambda(t>H^d)\ll_{\eta,d}(\log H)^{-b}\):
a terminal above a threshold can only be visited before descending below that threshold, so this follows from its uniform first-passage comparison followed by the limit over root scales. The expected actual mass on either omitted region is at most the corresponding reference mass plus the ensemble TV error \(O(H^{-\gamma})\) of Round 23 (3). These estimates prove (2). If all true endpoints form a finite set S, use that whole set without any label cutoff; the same calculation gives the stated improved TV rate.

The critical quantitative point is that a typical time window has order \(\sqrt H\) integer coordinates. A squared L2 error of order merely \(H^{-\gamma}\), as obtained from the unsmoothed mean by a crude scalar contraction, does not suffice for converting to joint TV by this argument. The genuine Poisson smoothing gives \(H^{-1/4}\) in the mean-vector norm, and the signed off-diagonal estimate (7) allows its **square** to appear in the variance. Together they give precisely the stronger \(o(H^{-1/2})\) scale needed for that conversion, and leave room for growing numbers of terminal labels. This is a sufficient error scale for this proof, not a general necessary condition for weak convergence.

Markov's inequality makes the exceptional probability in each dyad tend to zero. More literally, choose a vanishing error tolerance slowly enough that (2) divided by that tolerance still tends to zero; discard the primes failing this tolerance in each dyadic interval \((2^j,2^{j+1}]\). Their relative prime density tends to zero in every dyad. For every deterministic sequence of primes in the resulting good set tending to infinity, its conditional joint TV tends to zero. Replacing the mean H of the dyad by \(\log\log p\) costs \(O(1/(L\sqrt H))\) in TV by the Poisson translation bound for means. The central limit theorem for Poisson and (2) then give the stated conditional CLT and terminal independence.

No claim is made for all primes. If infinitely many genuine terminal primes exist, along those roots the time is exactly zero and their conditional distance from \(Q_H\) tends to 1. Nor can (2) automatically be restricted to the thin marked thermal cohorts of the preceding rounds. Restricting to a set of root probability \(\rho_X\) can increase this expected-distance bound by \(1/\rho_X\), and may exhaust the available gain. Ordinary typical-prime statements are not marked-prime lower estimates.

Finally the usual strictly descending Pratt construction \(p\mapsto p-1\) has the analogous one-step comparison (Round 21's arithmetic control). The scalar quadratic comparison also works there: the same Cramér transfer and the same real prime-factor pins, with shift \(-1\) instead of the two signed shifts. The fixed primes 2 and 3 and their local corrections cost \(O(1/\log B)\) in the normalized moments (as do the higher powers in the preceding quadratic proof). Its terminal law is the point mass at 2. The argument then gives the conditional Poisson time law with that single terminal, even though its boundary is known finite. Thus strong joint time/terminal concentration does not force additional endpoints merely by strengthening the sense of convergence. The nonconcentration of whole conditional itineraries shown in Round 23 §3 is fully compatible with (1)--(2).
