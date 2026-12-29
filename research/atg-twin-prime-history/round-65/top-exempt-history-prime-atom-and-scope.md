# R65 supplement: top-exempt moving history weight, prime atom, and its exact Type-II scope

Use the R65 notation \(P=2u+1,Q=2u+3\), \(P\asymp x\), \(L=\log x,H=\log L\), the same actual positive measures \(dT,dM\), natural scale \(\mathcal S\), physical square \(U_R(P)\), and fixed hard gate \(J_\delta=\mathbf1_{P^-(P)>x^\delta}\). Here \(dT\) retains true prime \(Q\), \(dM\) uses the ordinary comparison proxy for that condition. We use the R48/R49 positive hard-square mass upper \(O_b(\mathcal S)\), compact prime-hit envelope \(O_{\delta,b}(\mathcal S/q)\) on these populations (the log-tag upper of R49, divided by \(\log q/L\ge\delta\)), and hard-gate omission \(O_b(\delta)\mathcal S\). In particular this is not an individual prime-hit asymptotic. On the actual side the compact envelope is a genuine shifted-prime upper; on the comparison side it is the corresponding ordinary-mask upper. Let \(F=F_{23}\ge0\) be the actual completely additive history count.

## 1. Keeping the prime atom while deleting hard composites

For any moving \(\lambda>0\), define a completely multiplicative function on the actual six-unit factor labels by
\[
 f_x(q)=
 \begin{cases}
 e^{-\lambda F(q)},&q\le x^{1-\delta/2},\\
 1,&q>x^{1-\delta/2}.
 \end{cases}
\]
In particular (0\le f_x\le1). On a hard composite \(P\asymp x\) every prime factor \(q\mid P\) satisfies \(x^\delta<q\ll x^{1-\delta}<x^{1-\delta/2}\), since there is another prime occurrence of size (>x^\delta). This argument includes repeated factors. Thus \(f_x(P)=e^{-\lambda F(P)}\) on hard composites. Every prime \(P\asymp x\) instead has \(f_x(P)=1\), whether or not its genuine neighbor is prime.

Choose \(A>0\) a sufficiently large fixed constant in R58 and \(K=L/H^A\). Its actual low-history prime bound, summed over dyads of the compact range, together with the ordinary terminal upper, gives
\[
 \sum_{\substack{x^\delta<q\ll x^{1-\delta}\\F(q)\le K}}\frac1q\ll_\delta L^{-1}.
\]
Indeed the local threshold \(K\le(\log q)/(\log\log q)^{A-1}\) holds uniformly for large \(x\), and the union of the dyads costs \(O_\delta(L)\) times \(O_\delta(L^{-2})\) per dyadic reciprocal sum. This is unconditional in the number of genuine twin terminals. A hard composite with (F\(P\)\le K) contains a prime label in this rare set. The positive compact-tag envelope therefore pays all these rows, on each of \(dT,dM\), at \(O_{\delta,b}(\mathcal S/L)\). On the remaining hard composites \(f_x(P)\le e^{-\lambda K}\), and the full positive square upper applies. For \(i=T,M\) we have
\[
 \boxed{\quad
 \sum_{P\,\mathrm{composite}}d i\ J_\delta U_R(P) f_x(P)
 \ll_{\delta,b}\mathcal S\,(L^{-1}+e^{-\lambda K}).
 \quad} \tag{1}
\]
The result is \(o(\mathcal S)\) whenever \(\lambda K\to\infty\), including any fixed positive temperature. The same conclusion would hold with the weaker pre-square compact hit upper \(B/q\) for the rare portion if \(B/\mathcal S\asymp L/\log w\) and the positive total square upper is retained. No sign cancellation between rare labels is needed.

Write \(\Pi_i=\sum_{P\,\mathrm{prime}}di\) for the actual prime atom under measure \(i\). Prime rows pass \(J_\delta\), and \(U_R(P)=1\), so
\[
 \sum di\ J_\delta U_R(P) f_x(P)=\Pi_i+o_{\delta,b}(\mathcal S).
 \tag{2}
\]
If the hard gate is removed in the sum, its old nonnegative omission is at most \(O_b(\delta)\mathcal S\), since (0\le f_x\le1). The existing positive model prime atom \(\Pi_M\gg\mathcal S\) is preserved without assuming that its prime \(P\) has a prime neighbor. On the true \(Q\)-prime measure \(\Pi_T\) is already the genuine twin count with its candidate weight; it vanishes eventually under a finite-twin hypothesis. Thus (2) identifies the same remaining signed comparison, with all hard-composite soft mass paid. This does not prove a positive signed lower.

## 2. Simultaneous compensated approximation at moving temperature

Fix \(Y_1\) large, independent of \(x\), and let \(C=C_{Y_1}=\log-B_{Y_1}\), \(a=a_{Y_1}>0\) as in R60. R65 §4, using actual R55 fixed-moment bounds for \(G=F-aC\), removes at arbitrary inverse-log cost all hard rows containing a prime \(q\in[x^\delta,C_1x]\) with \(|G(q)|>L^{1/2+\eta}\). The removal uses only the actual multiple count \(O(x/q)\) and the pointwise carrier bound, so it holds simultaneously on both measures and does not assume independence of the true neighbor. On every retained row, the number of prime occurrences is \(O_\delta(1)\), and hence \(|F(P)-aC(P)|\ll_\delta L^{1/2+\eta}\).

Take fixed \(\xi>0\), \(0<\eta<\xi\), and a moving temperature satisfying
\[
 \lambda L/H^A\to\infty,\qquad \lambda\le L^{-1/2-\xi}.
\]
For example \(\lambda=L^{-\vartheta}\) works whenever \(1/2+\xi<\vartheta<1\). On the hard gate define the hybrid test
\[
 g_x(P)=
 \begin{cases}
 1,&P\text{ prime},\\
 e^{-\lambda\max(a C(P),0)},&P\text{ composite}.
 \end{cases}
\]
The prime exemption agrees exactly with that of \(f_x\). On retained hard composites, because (F\(P\)\ge0), the elementary cap inequality gives
\[
 |f_x(P)-g_x(P)|\ll_\delta\lambda L^{1/2+\eta}\,g_x(P)
 =o(1)g_x(P).
\]
The two tests are bounded by one everywhere. Consequently the replacement in either physical hard-square pairing costs \(o(\mathcal S)\), at the **same** natural scale. One can instead cap per prime and multiply the capped factors, with the same error (there are only \(O_\delta(1)\) factors). On the hard domain the condition \(P^+(P)>x^{1-\delta/2}\) is exactly primality, so it supplies the same branch of the hybrid. This preserves both the positive model prime atom and (1). At fixed positive \(\lambda\) the moving compensated approximation does not have this error; the deletion (1) still holds there.

If the terminal palette is finite and \(Y_1\) exceeds its largest label, then \(B_{Y_1}(n)=0\) and (C\(n\)=\log n) exactly on all unit integers. On the hard domain the hybrid becomes the identity
\[
 g_x(P)=P^{-a\lambda}+(1-P^{-a\lambda})\mathbf1_{P\text{ prime}}. \tag{3}
\]
The smooth term has uniformly negligible physical hard-square mass \(O_b(\mathcal S e^{-a\lambda L+O(\lambda)})\). Thus this compensation does not turn the surviving prime-only atom into a smooth log-correlator: it leaves exactly the primality term of (3). Even unconditionally we have the literal hard identity \(f_x(P)=e^{-\lambda F(P)}+(1-e^{-\lambda F(P)})\mathbf1_{P\text{ prime}}\). The exemption is essential in retaining the model atom, not a new source of relative discrepancy.

## 3. Exact scope of the original #011 Type II theorem

The primary source is the official [#011, Section 05](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Prime-Predecessors-with-an-Even-Number-of-Prime-Factors-September-17-2026/build/sections/05-type-ii.tex), Theorem `ti:distribution`, read at the fixed commit. It assumes coefficient product \(\alpha_m\beta_n\), with \(mn=2u+1\), both factor dyads between fixed positive powers, bounded coefficients, \(\alpha\) supported on \(W\)-rough integers and satisfying the stipulated all-interval low-modulus-character Mellin discrepancy. It imposes no discrepancy on \(\beta_n\), but that coefficient is a function of \(n\) alone (for the given sum). The `+3` geometric adaptation in R44 compares the analogous \(Q=mn=2u+3\). The additional completely multiplicative function in (1) is evaluated at \(P=Q-2=mn-2\), not at either factor of \(Q\). Multiplicativity at \(P\) does not supply the product coefficients required for this Type II conclusion. Nor does restricting one physical class remove the dependence on both variables.

The official [#011, Section 07](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Prime-Predecessors-with-an-Even-Number-of-Prime-Factors-September-17-2026/build/sections/07-extraction.tex), lemma `ex:proxies`, imports the ordinary integer-cell proxy discrepancy for the prime and fixed-power rough predicates on the actual factor \(m\). Its exact hypotheses do not include the adjacent whole-integer predicate \(f_x(mn-2)\) or a test on two simultaneous prime neighbor conditions. Conversely, applying the theorem to factors of \(P\) still does not supply the true prime \(Q\) restriction as an independent factor weight. The pointwise hard identity and one-population rare-composite upper do not prove the arbitrary-log Mellin discrepancy/relative masked comparison required for either maneuver. No claim of a new #011-admissible true-prime comparison follows from (1)--(3).
