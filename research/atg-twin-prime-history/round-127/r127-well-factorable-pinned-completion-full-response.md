# A well-factorable completion of the frozen R123 response, on the whole actual pair weight

The actual response of R123 response.md uses the same \(P,A\), \(u=.48,v=.01\), physical half-slab, and both orientations as the R120–124 Chen ledger. More precisely take its frozen parameters
\[
 d=.08,\quad c=.13,\quad b=.07,\quad \ell=4(1-c),\quad k=\ell+c/d=5.105.
\]
On a genuine weighted semiprime \(y\) with least-prime log ratio \(t\), write
\[
 h_c(t)=(1-c)\min(1,4t)+c\min(1,t/d),\quad
 w(y)=
 \begin{cases}
 k^2bt,&v<t\le b,\\
 h_c(t)^2,&t>b,
 \end{cases}
 \qquad g(m)=A(m)^2/w(m)
\]
on the original \(A\)-support, with \(g=w=0\) off that support. All ratio weights use the original actual log normalization; the uniformly vanishing \(O(1/L)\) difference between \(\log m\) and \(L\) in this compact slab is paid as in R123. On true primes, the positive response pays 1 separately. The ordinary coefficient of the bare real \(g\)-mass is unchanged, \(g_*<.325499496680\) from the original rational integral, so \(\sum g=(g_*+o(1))x/(2L)\). In either orientation call \(s\) a multiplier when the actual sum \(\sum g(m)(P(y)+w(y))\) is at most \((s+o(1))(2\Pi_2/L)\sum g(m)\).

Only the price of the small-factor completion is changed in this note: the frozen two-scale Selberg square still pays \(P+h_c^2\) at cost \(s_0=4+c^2(1/d-4)=4.14365\), by R123 §1. The excess on a genuine semiprime with small prime factor \(v<t\le b\) is \(E(t)=k^2t(b-t)\); it is zero elsewhere. R123 §2 paid it with the half-level pinned square. We show that the same actual excess can instead be paid at well-factorable level \(B_*=.5709\), yielding
\[
 s\le s_0+2k^2\int_v^b\frac{b-t}{B_*-t}\,dt<4.317222,
 \qquad
 \limsup_x \frac{L\sum_{\mathrm{orientations}}g(m)(P(y)+w(y))}{H}
 <2.810508.                                               \tag{1}
\]
This is an unconditional upper for the *whole positive response*, preserving the same \(gP\) term. The old corresponding bound was \(2.827955432497H\). No true-prime lower or changed outside family is used. In particular any separate legitimate lower for this exact discarded \(gP\) term can still be used but is not claimed here.

## 1. The genuine pinned cofactor sequence

Fix a strip \(v\le l<t\le h\le b\) of the smaller prime \(r\). Every genuine semiprime partner paid by the excess there is \(y=rs,\ r\in(x^l,x^h]\) prime and \(s\) a prime of height \(1-t+o(1)\ge.93-o(1)\). Drop the condition that \(s\) is prime only after inserting an upper sieve whose threshold is below this height. Use an upper endpoint supremum of the nonnegative excess \(E(t)\) on the strip; refine the strip widths after taking the asymptotic. One obtains the following nonnegative sequence of the actual cofactor \(s\) (times the constant excess majorant):
\[
 \mathcal A(s)=\sum_{x^l<r\le x^h,\ r\ {\rm prime}}
          g(rs\mp2)\,\mathbf1_{rs\mp2\ {\rm in\ parent\ slab}},
\]
retaining the literal partner slab for \(rs\) as well. The interval shift at the slab endpoints is bounded, as in the original R123 response. This is a sum over the actual \(g\)-product sequence, not a new parent measure. Because \(r\) is the smaller prime in the original contribution, every original excess row is included once and can be majorized by the sifted sum of this nonnegative sequence. Extra cofactor rows are harmless for this positive upper.

For the sequence on \(s\) use reference mass
\[
 X_g=W_g\sum_{x^l<r\le x^h,\ r\ {\rm prime}}\frac1{r-1},\qquad W_g=\sum g(m),
\]
and density \(1/\varphi(d_s)\) on odd squarefree divisors \(d_s\) of \(s\). Its remainder is the actual reduced-class product discrepancy summed over \(r\), with initial reference defined for the whole sequence. This density is chosen once, not separately fitting a weight for each \(r\). In the case \(r\mid d_s\), the actual modulus contains \(r^2\), whereas multiplying \(1/(r-1)\) by \(1/\varphi(d_s)\) differs from its actual reciprocal totient. That overlap costs a power-small total, as verified below.

Use Iwaniec's linear sieve with well-factorable **remainder** ([Lichtman, Theorem 2.10](https://arxiv.org/html/2109.02851v2#S2.SS2)). It is not asserted that its entire upper bound is a single pointwise well-factorable coefficient. Take the common cofactor level \(D=x^{B_*-h}\) and threshold \(D^{1/2}\). The ratio is 2, so \(F(2)=e^\gamma\). The threshold is far below \(x^{.93-o(1)}\), as required. All original \(s\) primes survive, and the sequence is nonnegative. The theorem applies with its ordinary linear dimension condition for the stated \(g_0(p)=1/(p-1)\) on odd primes, uniformly and with a fixed chosen sieve accuracy. Replacing a finite set by the nonnegative weighted sequence is valid by linearity (or rationally weighted copies and a limit).

## 2. Actual distribution at level \(B_*\), with the pin attached

The Iwaniec remainder is a finite sum (depending on the fixed sieve accuracy) of bounded well-factorable sequences \(\lambda_j(d_s)\) of level \(D\), on the specified sieve support. We use the preceding aggregate sequence so these are common coefficients for the full \(r\)-strip. Attaching the single true pin gives convolution with the prime-strip indicator at level \(x^{B_*}\). It remains well-factorable up to a fixed scalar: in any split \(Q_1 Q_2=x^{B_*}\) place the whole pin on the larger side, \(Q_1\ge x^{B_*/2}>x^h\). The original sequence factorization at capacities \(Q_1/x^h,Q_2\) has product \(D\). Convolve the pin with the first factor. The bound on its coefficients grows at most by the number of prime divisors of a modulus with size \(>x^v\), which is at most \(B_*/v\), hence fixed. Scaling by that constant is harmless. This proves the actual needed factorization at all splits.


Strictly, Theorem 2.10 sums the remainder only over \(d_s\mid P(z)\), while its individual factorable summands need not have that support. The prime-set restriction alone is completely multiplicative and preserves each factorization. For the squarefree restriction use the previously established squarefree-weight reduction (as in the R108 comparison and R126 true two-pin sieve): expand \(\mu^2(d_s)=\sum_{v_0^2\mid d_s}\mu(v_0)\). For \(v_0>L^J\) the absolute principal and actual terms after the pin attachment are bounded by
\[
 \ll xL^C\sum_{v_0>L^J}v_0^{-2}+x^{B_*+o(1)}
\]
using the elementary progression counts \(x/(r v_0^2 d')+1\), \(d_s=v_0^2d'\), and the reciprocal pin sum. Choose \(J\) as large as necessary. For \(v_0\le L^J\), the indicator \(v_0^2\mid d_s\) can be expressed as a finite Fourier sum of completely multiplicative valuation characters at the primes of \(v_0\): use modulus larger than \(\log_2 x\) for the exponent, and write the condition of valuation at least two as one minus the indicators of 0 and 1. The coefficient \(\ell^1\)-cost is at most \(3^{\omega(v_0)}\), a fixed log power uniformly in this range. Every resulting character twist preserves well-factorability. Apply the pin convolution to these individual sequences and take the required arbitrary-log precision of Wu beforehand. This accounts for the actual squarefree restriction without presuming it factorable on its own. The difference of the actual \(|\mathcal A|\) from the reference \(X_g\) in §1 is also arbitrarily log-small, by the ordinary product-BV theorem just at the pin moduli \(r\le x^{.07}\); replacing it in the remainder main costs only the usual harmonic sum \(\sum |\lambda_j(d_s)|/\varphi(d_s)\ll L^C\).

Apply [Wu, Lemme 7, pp.370 of *Sur la suite des nombres premiers jumeaux*, Acta Arith. 55 (1990)](https://doi.org/10.4064/aa-55-4-365-394) to the true parent \(g(m)\), with reduced residue \(+2\) or \(-2\). As in R118 and R126, the genuine two-prime parent product has both prime sizes at fixed positive polynomial heights. Its bounded ratio weight and the ordering/slab cutoffs are separated into independent prime boxes. For a fixed outer approximation, Wu applies to every interior box (the product of its left endpoints is comparable to the slab height); positive boundary boxes are estimated in the same way. Taking the fine-box limit gives the exact smooth log-weight integral. Equivalently use narrow ratio-\(1+L^{-K}\) boxes with the ordinary positive boundary and log-cost argument of R119. The fixed gap \(4/7-.5709\) pays all comparability constants. The genuine fixed-residue well-factorable theorem is used here, not a claimed distribution of prime pairs or of the shifted correlation itself.

The \(r\mid d_s\) overlap in the reference density can be removed in the actual remainder comparison by its absolute estimate. On \(r d_s=r^2 d'\) with \(d'\le D/r\), summing the elementary count \(O(x/(r^2d')+1)\) costs, up to fixed divisor logarithms, \(O(x^{1-v}L^C+x^{B_*-v+o(1)})\); the first term follows from the extra reciprocal of \(r\) and the second from the number of pairs \((r,d')\). Fixed finite sieve-weight multiplicity does not affect this saving. The reference harmonic main enjoys the same extra reciprocal factor. Thus the unit and overlap corrections are negligible at the required \(x/L^2\) scale. All other principal factors are the exact \(\varphi(r d_s)^{-1}\) densities. This also explains why one does not need a separate choice of \(r\)-dependent sieve weights.

For odd prime divisors in the sieve the usual local product is asymptotic to \(2\Pi_2 e^{-\gamma}/\log z\) for \(z=D^{1/2}\), by Mertens and the familiar odd-prime density. Multiplying by \(F(2)\) gives \(4\Pi_2/((B_*-h)L)\). Equivalently the pinned upper multiplier in the frozen \(2\Pi_2/L\) normalization is
\[
 \frac{2}{B_*-h}\sum_{r\ {\rm in\ strip}}\frac1{r-1}.
\]
Both the omitted proper powers and boundary equalities cost negligible mass or are included in the nonnegative upper. The arithmetic step uses only the actual one-sided sieve after the pin, together with Wu's published product distribution. No pair of true primality indicators has been replaced by its model.

## 3. Whole-range scalar and compatibility

Multiplying the last bound by the strip upper excess, summing and refining gives \(2\int_v^b E(t)/(t(B_*-t))\,dt\), exactly the completion contribution in (1). The prime response and the rest of the semiprime response remain the frozen R123 square; they are not paid twice. The integral is
\[
 I=(b-v)-(B_*-b)\log\frac{B_*-v}{B_*-b}.
\]
The rational companion computes an outward upper for \(I\) using a lower logarithm Taylor sum, and then for \(2s g_*\) using the original rational upper \(g_*\). It verifies \(s<4.317222\) and \(2sg_*<2.810508\). Thus the response improvement \(> .017447H\) over the old certified bound is entirely on the same full actual \(L\sum g(P+w)\) expression. The symmetric AM–GM estimate for \(Q_{AA}\) and the already identified exact \(gP\) deduction are unchanged; in particular no lower can be subtracted twice because the new completion upper contributes only a difference of the positive response cost.

This is a genuine full-domain numerical tightening, not an estimate of the missing large global signed comparison. The needed strict \(R-Q_{AA}\) excess or twin-prime infinitude does not follow from it. The analytic argument is a paper application of the cited theorems and the existing R123 response. The companion finite check only certifies the scalar arithmetic, not an analytic or Lean proof.
