# Absolute signed variation over genuine two-small-tag cells

This is a strengthening of R126 two-small-tag-signed-deletion.md, using the same \(W'\), same \(\delta,\zeta=.00035\), same two orientations, same \(\mathcal D,\mathcal P\), and the same short-divisibility estimate (1). The original deletion is not modified or spent again. No new correction or conditional asymptotic for an individual prime is used.

Let \(C(m)=\{p\mid m:x^\delta<p\le x^\zeta\}\). In each orientation \(o\), for each unordered pair \(r<s\) of true primes in that band set
\[
 Z_o(r,s)=\sum_{\mathcal D,\ C(m)=\{r,s\}}W'(m,y).
\]
These are cells of the genuine physical signed remainder, all outside \(\mathcal P\). Then
\[
 \limsup_x H^{-1}\sum_o\sum_{r<s}|Z_o(r,s)|<1.091\cdot10^{-6}. \tag{1}
\]
In particular we can select arbitrary pair labels and retain their signed contribution with this absolute error, without making any assumption about the opposite prime or semiprime. The conclusion concerns the summed weight of each actual cell; it is not a relative estimate for a particular cell.

Indeed choose arbitrary real weights \(w_o(r,s)\) with \(|w_o|\le1\), possibly depending on \(x\). In each orientation the desired top-band observable is zero unless the only two band labels are high, and then equals \(w_o(r,s)\). Before truncation its exact divisor coefficient at top-band subset \(a\) is
\[
 \mu(a)\sum_{\{r,s\}\subset a,\ r,s\ {\rm high}}w_o(r,s).
 \tag{2}
\]
This follows by fixing the two selected labels and testing absence of all other band labels with the complete Möbius subset sum. Both selected labels have been included in \(a\), so \(\mu(a/(rs))=\mu(a)\). The constant coefficient in (2) is zero.

Use precisely the product cutoff and all lower-band indicators of the preceding R126 note. On the top band, with fixed \(r,s\), the cutoff on the remaining subset is \(B_0-\omega_0(r)-\omega_0(s)\). If no other label divides \(m\), it is exact because both selected labels fit below \(B_0=26\). Otherwise fix one other available label and pair its absence/presence; only the larger subset crossing the cutoff appears, after adjoining \(r,s\), in the same top boundary as before. A given boundary product \(a\) can arise at most \(\binom{h(a)}2\le\binom{34}2=561\) times. Its individual weight has modulus at most one. The same bound applies to the coefficients on retained products. Thus the error proof uses the single factor 561 instead of 35, at the top band only. All moduli and positive sieve estimates are unchanged. The signed polynomial has total \(o(H)\) uniformly in the weights, by the zero constant coefficient and (1) of the preceding note. Passing to squarefree parents has the same power-small absolute error, uniformly.

By the calculation already checked in that note, the total absolute normalized limsup of the polynomial replacement in both orientations is at most
\[
       (561/35)\cdot6.80\cdot10^{-8}<1.091\cdot10^{-6}.
\]
Choose \(w_o(r,s)\) to be the sign of \(Z_o(r,s)\), independently in each orientation. Uniformity in all weights makes this legitimate. The weighted sum becomes the left side of (1) before normalization. This proves the claimed absolute signed variation bound. It also holds if one or both labels must belong to an arbitrarily selected subset, or if a bounded predetermined function of the two labels is used.

The argument says nothing about selection based on the unobserved cofactor or the opposite partner: such selection would not remain a coefficient of a short-divisor monomial. In particular the broader two-small-tag region of R124, or its favorable low-degree contributions selected by the remaining large factors, cannot be estimated by this bound. These are the actual same-measure limits of the conditional transfer. Combining a cell lower from a chosen favorable subset with (1) requires paying the complementary rows within that cell; no extra global negative mass follows. This result complements, but does not add to, the full-family deletion already obtained.

The proof is paper-level, using the already audited rational error and parent divisor-switch estimates. No new Lean verification is claimed. The required global upper in R124 (17) remains unproved.


## Triple-corrected coefficient and compulsory compensation on the same labels

The same proof applies separately to \(W''=W'-X\), **not** by transferring the W-prime error unchanged. R124 transfer.md proves the cumulative short-divisibility estimate for \(X\) through exactly \(36\delta\), its zero unrestricted constant sum, and the bound
\[
 |X|\le C_X L\tau(m),\qquad C_X=30\binom{3650}{3}=242935824000.
\]
Thus in the positive error estimate for \(W''\) replace \(C\) by \(C+C_X=242962465351\). All other hypotheses and the product polynomial are unchanged; the short-divisor error is still negligible at fixed parameters. The new W-double-prime full-family deletion error in units \(H\) is at most
\[
 (C+C_X) C^{-1}(6.80\cdot10^{-8})<.000621,
\]
and the signed variation over exact two-label cells is at most
\[
 (C+C_X) C^{-1}(561/35)(6.80\cdot10^{-8})<.009941.
\]
For the former signed sum over \(\mathcal E\), include the previous full rough-mask error of \(<2\cdot10^{-17}H\), still within .000621. These are alternative estimates for different actual summands; W-prime and W-double-prime bounds are never added.

There is a genuine consequence for the actual favorable tiny-two-pin family of the R126 lead note two-pins-on-the-same-signed-sum.md. Denote by \(C_{\rm tiny}\) its inner family with both pins in \((x^\delta,x^\zeta]\), all other primes \(>x^{.245}\). It is a subset of \(\mathcal E\) with exactly two high labels. The lead's genuine BFI/Wu sieve and pointwise divisor accounting give \(W''\le0\) on it and
\[
 \liminf_x -H^{-1}\sum_{C_{\rm tiny}}W''
 \ge
 \left[\frac{25}{7}\log(9/7)(1+2.5\log(33/16))-
                  2.5(4.094)\frac{20}{153}\right]
               \log^2(\zeta/\delta)>.071 .                  \tag{3}
\]
The rational arithmetic in (3) is checked independently below. We use the actual same-family analytic input; it is not a prediction about an individual fixed pair.

Subtracting this true negative subset from the whole signed family \(\mathcal E\) therefore yields
\[
 \liminf_x H^{-1}\sum_{\mathcal E\setminus C_{\rm tiny}}W''
 > .071-.000621>.070 .
\]
Moreover there is a quantitative compensation **within the very same exact tag cells**. In each orientation and for each exact pair \(r<s\), put
\[
 c_o(r,s)=-\sum_{C_{\rm tiny},\ C(m)=\{r,s\}}W''\ge0,\qquad
 d_o(r,s)=\sum_{\mathcal D\setminus C_{\rm tiny},\ C(m)=\{r,s\}}W''.
\]
Then the cell variation bound gives
\[
 \limsup_x H^{-1}\sum_{o,r<s}|d_o(r,s)-c_o(r,s)|<.009941 .
\]
In particular the signed sum of the \(d_o(r,s)\) is \(>.061H\) in normalized liminf, and their total negative part is \(<.009941H\) in normalized limsup. This is a statement about the complementary actual cofactor configurations carrying the **same two labels**, not just a compensating mass somewhere on the slab. It does not assert compensation on every individual pin pair. No global upper is improved by dropping the known credit and keeping its compensated deletion: the favorable cohort and its balancing cost are now explicitly linked.

This comparison quantifies why increasing favorable low-degree credits through very small pin selections cannot be treated as increasing the overall signed allowance. It neither shows that the broader outside sum has the required sign nor places this same positive compensation bound on \(W'\), for which (3) was not proved.
