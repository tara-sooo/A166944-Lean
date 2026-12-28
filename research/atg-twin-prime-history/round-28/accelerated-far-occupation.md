# Tight occupation for the accelerated far chain; the remaining near-run mass

Continuation of Round 26's exact occupation flow and column-defect source representation. We use the same external rare-tag comparison and the actual elementary prime-tuple upper sieve. This obtains a **first-moment upper** at a shrinking log-height cutoff, not just another TV approximation to the pooled itinerary. It is not an upper for the number of all visits, and no new terminal is supplied.

Throughout \(K(p,q)=v_q(D(p))\log q/\log D(p)\) on actual nonterminal primes, and K is zero at the genuine terminals E. The nonterminal children descend by a fixed factor. Write \(w(q)=1/q\), and let \(\rho\) be the genuine limiting visit-probability measure of Round 25. We work under finite terminals when discussing high cuts, as in the proposed proof by contradiction; the distinction between near and far is not a new stopping rule for the original path's eventual terminal.

Fix \(1/2<\alpha_0<1\) in the R21 rare-tag theorem and a fixed relative saving \(\delta_0>0\) from it. Choose \(\alpha<1\) sufficiently close to 1 that
\[
 r=1-\alpha>0,\qquad r<\min(1-\alpha_0,\delta_0),\qquad \alpha>\alpha_0 .
\]
Call an actual edge near if \(\log q\ge\log p-(\log p)^\alpha\); otherwise call it far. Let \(K_N,K_F\) be the restrictions of the true K to these edges, so that \(K_N+K_F=K\). At sufficiently large p a near child is uniquely determined if it exists (it exceeds \(\sqrt p\)), and occurs to exponent one. All cofactor bounds below concern these actual edges.

Let \(G_N=\sum_{j\ge0}K_N^j\) and define
\[
 P=G_NK_F.
\]
On a finite starting prime this is the substochastic law of the *first real far transition after zero or more consecutive real near transitions*, with killing if its path reaches E first. All the powers are interpreted as kernels of actual paths; there is no independent choice of an intermediate prime. Let \(\widehat\rho(q)\) be the limiting actual occupation weight of prime q visited immediately after a far transition. In particular root states are not counted as far arrivals.

**Theorem.** For every fixed \(A>1\), under finite terminals,
\[
 \sum_{Y\le q\le Y^A}\widehat\rho(q)=\log A+o(1) \qquad(Y\to\infty).
                                                                    \tag{1}
\]
The original measure need not equal this accelerated measure. The difference is exactly the occupation along actual runs of near edges after far arrivals:
\(\rho=\widehat\rho G_N\).
Our estimates do not prove that the extra mass \(\widehat\rho(G_N-I)([Y,Y^A])\) tends to zero. They solve the first moment of the far count, not the remaining first moment of the almost non-descending runs.

## 1. A relative incoming estimate precisely on the near-parent strip

Put \(U=\log Y\). For q in \([Y,2Y)\) define \(d(q)=(\log q)^{-r}\). We claim
\[
 \sum_{Y\le q<2Y}|(wK_N)(q)-d(q)w(q)|
                      \ll U^{-1-r-\epsilon}                     \tag{2}
\]
for some fixed \(\epsilon>0\). This improvement uses two *different* power cutoffs; applying the rare-tag estimate only at the outer near cutoff and discarding everything below that cutoff would miss its leading term.

Take any subset T of actual primes q in \([Y,2Y)\), and \(m_T=\sum_{q\in T}\log q/q=O(1)\). The near condition implies the parent lies in a log-height interval from \(U+O(1)\) up to
\[
 U+U^\alpha+O(U^{2\alpha-1}+1).
\]
Indeed \(v-v^\alpha=\log q\) has its unique large solution in that range uniformly for \(\log q\in[U,U+\log 2]\). All parents below \(\exp(U+U^\alpha)\) in the relevant range satisfy the near height restriction for every q in this dyad; all above the displayed upper buffer fail it.

Discard the bottom parent strip up to \(Q_0=Y\exp(C U^{\alpha_0})\) with fixed large C. Its incoming mass on the entire q-dyad is \(O(U^{\alpha_0-2})\): write \(p=a q\pm2\) with \(a\ll\exp(C U^{\alpha_0})\), apply the two-linear-form upper sieve for the true primes q and p on an interval of length \(Y\), and sum \(F(a)/(aU^2)\) using the convergent divisor expansion of the singular-factor correction. This is the same elementary argument as in Round 26's column estimate.

On the remaining near strip, q is in the valid rare-tag range for the **smaller exponent \(\alpha_0\)**, and q is a fixed-positive-power sized factor of every parent in the strip. Uniformity for arbitrary T with weight \(\log q/\log(2Y)\) yields the parent dyad main term \(X m_T\) and relative \(O((\log X)^{-\delta_0})\) plus arbitrary additive inverse-log error for the log-prime-weighted tagged sum. To convert it to the incoming kernel weight use the continuous dyad integration \(dX/[X^2(\log X)^2]\) as in Round 26. This uses the printed full-dyad comparison, not an assumed arbitrary partial-interval version. Parent endpoint dyads of bounded log width cost \(O(U^{-2})\) by the same comparison, or by counting the adjoining allowed strip. The two bounding upper endpoints above differ by \(O(U^{2\alpha-1}+1)\) in log height; their incoming error is therefore \(O(U^{2\alpha-3}+U^{-2})\). Multiplicity beyond the first is impossible in the near range at large Y.

The resulting main integral is
\[
 m_T\int_{U+C U^{\alpha_0}}^{U+U^\alpha}\frac{dv}{v^2}
     =m_T U^{\alpha-2}
       \big(1+O(U^{\alpha_0-\alpha}+U^{\alpha-1})\big).
\]
All other errors are bounded by \(O(U^{\alpha-2-\epsilon})\), for some \(\epsilon>0\) less than \(\alpha-\alpha_0\), \(1-\alpha\), and \(\delta_0\). This is uniform in T, including small T; the discarded bottom strip is an absolute, not relative, error. Since \(m_T U^{\alpha-2}\) differs from \(\sum_{q\in T}d(q)w(q)\) by \(O(U^{-2-r})\), taking positive and negative subsets proves (2).

Round 26's absolute full incoming-column estimate may itself be applied with the smaller near-end exponent \(\alpha_0\). It gives
\(\|wK-w\|_{1,[Y,2Y)}=O(U^{-1-\beta_0})\) with \(\beta_0=\min(1-\alpha_0,\delta_0)>r\). Summing (2) over upper dyads therefore also gives the following full-tail estimates, for some \(\epsilon>0\) possibly decreased:
\[
 \begin{split}
 \sum_{q\ge Y}|(wK_N)(q)-d(q)w(q)|&\ll U^{-r-\epsilon},\\
 \sum_{q\ge Y}|(wK_F)(q)-(1-d(q))w(q)|&\ll U^{-r-\epsilon}.
 \end{split}                                                     \tag{3}
\]
The two-sided leading terms in (3) are stronger than treating the whole near mass as an unstructured \(O(U^{-r})\) error.

## 2. Ordinary chains with a fixed number of consecutive real near steps

For every fixed positive integer h, the ordinary root-prime probability in a dyad of scale X of having h consecutive near transitions at the start is
\[
 \ll_h(\log\log X)^{C_h}(\log X)^{-hr} .                           \tag{4}
\]
This is an upper for existence of the actual near-prefix, hence also for its probability under the actual branch choice. Here is one direct arithmetic verification.

All h selected children exceed the square root of their parents at large X; each is unique and has multiplicity one. Write \(p_{i-1}=a_i p_i+2e(p_{i-1})\), \(1\le i\le h\), for the actual chain. Its nonterminal cofactors satisfy \(a_i\ge5\), \(a_i\le\exp(C_h(\log X)^\alpha)\). Fix the cofactors and signs. As functions of the deepest prime \(p_h\), the required h+1 integers are affine forms \(A_j p_h+B_j\), including the identity form. They are pairwise nonproportional: the changes in \(B_j/A_j\) along the reversed chain are the signed terms \(2/A_j\), and in any contiguous sum the largest absolute term exceeds the sum of all preceding smaller ones by the cofactor ratio at least five. Their pair determinants are nonzero. All coefficients and determinants have size \(\exp(O_h((\log X)^\alpha))\). The interval for \(p_h\) has length \(O(X/\prod a_i)\), a fixed positive power of X for large X. The ordinary h+1 linear-form upper sieve thus gives
\[
 \ll_h \frac{X}{(\prod a_i)(\log X)^{h+1}}\,
                 (\log\log X)^{C_h}
\]
candidate chains for these cofactors and signs. At nonexceptional primes the h+1 affine roots are distinct; the product of local inflation factors at primes dividing a coefficient or pair determinant is bounded by a fixed power of \(\log\log X\), by the usual estimate on \(\prod_{\ell\mid n}(1+O_h(1)/\ell)\). Possible local obstructions can only reduce the count. The rounding term in the upper sieve is absorbed by taking a sufficiently small fixed-power support in the interval for \(p_h\), since h is fixed. Summation of the cofactors uses \(\sum_{a\le\exp(C L^\alpha)}1/a=O(L^\alpha)\) for \(L=\log X\), and there are at most \(2^h\) sign lists. Division by the ordinary dyad prime population proves (4). This is an arithmetic count of actual simultaneous prime forms; it is not obtained by iterating a one-step distribution.

In particular \(\sum_{q\ge Y}(wK_N^j)(q)\ll_j U^{-jr}(\log U)^{C_j}\) for every fixed j. For a large fixed k, the total number of additional consecutive near steps on any path after its first k is at most \(C\log p\); summing over ordinary dyad roots and using (4) bounds
\[
 \sum_{j\ge k}\sum_{q\ge Y}(wK_N^j)(q)
       \ll_k U^{1-kr}(\log U)^{C_k}\qquad(kr>1).
\]
Choose k so \(kr>1+2r\), and sum the fixed j estimates for \(2\le j<k\). This gives
\[
 \sum_{j\ge2}\sum_{q\ge Y}(wK_N^j)(q)
                         \ll U^{-2r}(\log U)^C.                 \tag{5}
\]
This is a reference-w measure statement; it is not a bound on an arbitrarily conditioned visit measure.

## 3. The accelerated column has a genuinely smaller positive source

Define \(R_P(q)=(wP)(q)-w(q)\) for the accelerated kernel. The leading near-source mass of order \(U^{-r}\) cancels an actual leading negative far contribution in this column. In detail write \(wK_N=d\,w+e_N\) and \(wK_F=(1-d)w+e_F\). Both signed errors have high-tail L1 norm \(O(U^{-r-\epsilon})\) by (3). Since \(d(p)\le d(q)\) for p>q, positivity gives \(((d\,w)K_F)(q)\le d(q)(wK_F)(q)\). The kernel contractions on a high tail are L1 contractions, because the edges only descend. Thus
\[
 \begin{split}
 wP&=wK_F+wK_NK_F+\sum_{j\ge2}wK_N^jK_F\\
 &\le (1-d^2)w+(1+d)e_F+e_N K_F+\sum_{j\ge2}wK_N^jK_F .
 \end{split}
\]
By (3),(5), after decreasing \(\epsilon\) if necessary,
\[
 \boxed{\qquad \sum_{q\ge Y} (R_P(q))_+
                         \ll U^{-r-\epsilon}.\qquad}            \tag{6}
\]
The negative part is summable too, with tail \(O(U^{-r})\), since \(wP\ge wK_F\) and the missing main mass \(d\,w\) is summable with this tail. All incoming columns converge absolutely. The definite cancellation in (6) is why this is stronger than simply bounding the near-edge source by its mass \(O(U^{-r})\).

## 4. Actual accelerated flow and its expected occupation

The actual limiting far-arrival measure exists and satisfies
\[
 \widehat\rho=\rho K_F,\qquad \widehat\rho=\widehat\rho P,\qquad
 \rho=\widehat\rho G_N.                                           \tag{7}
\]
For the first identity, truncate actual incoming parents and pass to the limit exactly as in Round 25. Every actual path partitions into its initial near-only prefix and blocks starting at each actual far arrival. The root-to-first-far initial contribution at a fixed finite label vanishes in the high-root limit: either the very first step is near, with probability \(o(1)\) by (4), or the first far step lands directly at that finite label, which is contained in the first exit below any fixed higher threshold and has limiting probability tending to zero with that threshold.

To justify the tail of the remaining block identities, observe that crossing an arbitrarily high threshold Z by a near edge requires a visit just above Z in the interval \((Z,Z\exp(C(\log Z)^\alpha)]\). The first exit below this interval's upper endpoint must lie in that same interval. Round 21 bounds its limiting probability by
\[
 O((\log Z)^{-r}+(\log Z)^{-b})=o(1).
\]
If instead a block from a far-arrival state above Z finishes by a far step landing at a fixed lower label, either it previously crossed Z by a near step (the bound just given), or that final far step itself is the first exit below Z, at the finite target (Round 21 again). These bounds permit the finite-parent truncations in (7), with no residual block entering from infinity. They use actual threshold events rather than a replacement of each intermediate state.

For completeness consider the accelerated cut laws at threshold Z: \(\Phi_{\widehat\rho,P,Z}(q)=\sum_{p>Z}\widehat\rho(p)P(p,q)\) for \(q\le Z\), and \(\Phi_{w,P,Z}\) similarly. The first is the limiting measure of the first far-arrival below Z, by the same truncation argument. If the original path crosses Z on a far step, the two exits agree, except for the vanishing initial-block issue. If it crosses Z on a near step their measures may differ, but the probability of that event tends to zero as Z grows by the preceding window estimate. Hence the original true cut measure and the accelerated one differ by \(o(1)\) in L1. On the reference side,
\[
 \|\Phi_{w,P,Z}-\Phi_{w,K,Z}\|_1
 \le 2\sum_{p>Z}w(p)K_N(p,\{q:q>3\})=o(1)
\]
by (4) with h=1; this comparison only uses the event that the initial step was near, regardless of how long that run lasts. Round 26 proves \(\|\Phi_{\rho,K,Z}-\Phi_{w,K,Z}\|_1=o(1)\). Therefore \(\|\Phi_{\widehat\rho,P,Z}-\Phi_{w,P,Z}\|_1=o(1)\) as well.

Apply the finite downward Green/source identity of Round 26 now to P on a fixed box \(J=[Y,Y^A]\), taking the upper cut Z to infinity. This is justified by the last cut-law comparison and the absolute summability of \(R_P\). The resulting exact source representation is
\[
 \widehat\rho(J)-w(J)=\sum_{p\ge Y}R_P(p)\,\widehat n_J(p),
\]
where \(\widehat n_J(p)\) is the expected number of accelerated states in J from an initial p, itself counted if in J. Along a true accelerated path, any two consecutive such states in J witness a final far edge whose parent is at least Y; the log-height drop between them is therefore at least \(U^\alpha\). Consequently
\[
 0\le\widehat n_J(p)\le C_A U^r \quad\hbox{for every starting p}.
\]
Inserting (6) proves
\[
 \widehat\rho(J)\le w(J)+O_A(U^{-\epsilon})=\log A+o(1).           \tag{8}
\]
Unlike the total-occupation reward, this deterministic bound has exactly the smaller power \(U^r\) required to be paid by the positive accelerated source defect.

## 5. Matching lower and the precise limitation

The lower in (1) follows from the already established actual itinerary distribution, but **only after** the separate first-moment upper (8). In a high-root path, if a near transition lands in J, then both its endpoints lie in the extended interval \([Y,Y^{A+1}]\) for all sufficiently large Y. On the log-log-height axis they are at distance \(O_A(U^{-r})\). The Poisson itinerary comparison of Round 23, using a threshold smaller than Y to include these actual visits, bounds the probability of such an encounter by
\[
 O_A(U^{-r}+U^{-b}).
\]
Indeed a unit-rate Poisson process on the extended interval of asymptotically fixed length \(\log(A+1)\) has expected number of pairs within that distance \(O_A(U^{-r})\); the constant-width log-height bins contribute at most \(O(1/U)\) to this distance and their global comparison error is \(O(U^{-b})\). No claim about matching exact prime labels at interior positions is used. With probability tending to one there is therefore no near arrival in J. The same itinerary comparison shows that the original number of visits in J tends in distribution to \(\operatorname{Pois}(\log A)\), under high-root limiting probabilities followed by \(Y\to\infty\). Boundary bins contribute \(O(1/U)\) plus the stated comparison error. The far-arrival count has that same limit in distribution. Applying this to its bounded truncations and letting the truncation tend to infinity yields \(\liminf\widehat\rho(J)\ge\log A\). Together with (8) this proves (1).

The near-arrival count tends to zero in **probability**, but its maximum is of order U, not of order \(U^r\). The small mass of actual paths with any near arrivals does not itself bound their expected near length. Our source argument paid the latter \(U^r\) only for the accelerated count. In particular it would be incorrect to apply the reference-w fixed-length bound (4) directly to the conditional \(\widehat\rho\) measure, or to multiply its \(o(1)\) excess by the unbounded maximal near-run length. The remaining discrepancy is exactly
\[
 \rho(J)-\widehat\rho(J)
       =\widehat\rho(G_N-I)(J)\ \ge 0.
\]
A direct relative tail estimate of this last stopped reward on the actual accelerated flow would finish the broad-box mean upper. None of (1)--(8) claims it. This separates a resolved far-count expectation from the genuine near-run retention difficulty; even a completed broad-box mean would still not count an additional genuine twin endpoint without a separate return-resolution argument.
