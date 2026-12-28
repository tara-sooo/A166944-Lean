# R42: exact relative-character subgroup averages with the true shifted proxy

This note starts from the R41 additive Fourier power saving, under the previously stated Dirichlet GRH input. It preserves the full real physical weighted columns and their actual prime n labels. Its new grouping concerns **relative** conductors \(\operatorname{cond}(\chi\bar\psi)\) in one column's quadratic energy, not the primitive conductors of the individual columns studied in R34–40.

Use \(UV\asymp x,\ L=\log x,\ S=x^\epsilon,\ q=2ed\asymp U/(SL^{O(1)})\) in the same strict geometry. Let \(v\) denote the real continuous-density-ratio proxy \(a\) of R41. It has the same actual R-rough support and
\[
 |v|\ll1,\qquad \|v\|^2\ll U/L,\qquad
       \sup_{\theta}\left|\sum_m v(m)e(\theta m)\right|\ll Ux^{-c},
 \qquad c=\sigma/64
\]
(with any harmless smaller fixed c if needed). The replacement of the original exact log-cell proxy by v has already been paid at the true \(UT_*/L\) scale in R41, without changing the physical weights. We work in that whole tested comparison, not with a newly constructed vector; a polynomial-sized partial cross-family alone need not be stable under replacing the original fixed-log-cell vector. Use \(0<\epsilon<2c/3\) and the earlier height margins.

For each actual column \(c_0=(d,e,n)\), the weighted exact grid extension is
\[
 g_{c_0}(m)=\sum_{\ell<N_{c_0}} b_{c_0,\ell}e(\ell m/(qN_{c_0})),\qquad
 N_{c_0}=U/q+O(1),\qquad
       \sum_\ell |b_{c_0,\ell}|^2\ll(U/S)L^C.                            \tag{1}
\]
The interval contains at most a bounded number of periods \(qN_{c_0}\). The actual AP class \(\nu_n\) is determined by \(mn=c_{e,d}\bmod q\), where \(c_{e,d}=1\bmod 2e\) and \(-2\bmod d\). All relevant m and n are units, d is squarefree and coprime to \(2e\), and every nonempty q has log-bounded divisor count by the same trim as earlier. The DFT includes the actual zero grid entries.

## 1. Orthogonality of a whole relative-character subgroup

Use the complete character expansion of the *original* weighted column on its unit AP. Define
\[
 Z_{c_0,\chi}=\sum_m\overline{v(m)}\chi(m)g_{c_0}(m),\qquad
 E_{c_0}=\frac1{\varphi(q)^2}\left|
            \sum_{\chi\bmod q}\chi(n)\overline\chi(c_{e,d})Z_{c_0,\chi}
                                 \right|^2.
\]
These are exactly the old physical pairing and its square, since complete character orthogonality selects the true class. For each divisor \(r\mid q\) define the part of this quadratic with \(\chi\bar\psi\) induced from a character modulo r:
\[
 H_{c_0}(r)=\frac1{\varphi(q)^2}
   \sum_{\substack{\chi,\psi\bmod q\\ \operatorname{cond}(\chi\bar\psi)\mid r}}
      Z_{c_0,\chi}\overline{Z_{c_0,\psi}}
      (\chi\bar\psi)(n)\overline{(\chi\bar\psi)(c_{e,d})}.
\]
Sum first over \(\chi\) and then over the subgroup of induced relative characters. The first sum imposes \(m=m'\bmod q\); the second imposes \(mn=c_{e,d}\bmod r\). Hence there is the exact **positive** subgroup formula
\[
 \boxed{\quad
 H_{c_0}(r)=\frac{\varphi(r)}{\varphi(q)}
      \sum_{\substack{a\bmod q\\ a\equiv \nu_n\ (r)}}
           \left|\sum_{m\equiv a\ (q)}\overline{v(m)}g_{c_0}(m)\right|^2
       \ge0. \quad}                                                       \tag{2}
\]
The residue sum can include nonunits since their summands are zero. This groups every relative character modulo r at once, even when their number is a positive power of x. In particular \(H_{c_0}(1)\) is the complete character-diagonal of R41, and \(H_{c_0}(q)=E_{c_0}\). This formula would not follow for an arbitrary subset of individual primitive characters in the inner sum: the full unit-character orthogonality is essential. We use it on the full real comparison (where the already proved test-specific removals can later be made). It does not assert monotonicity for retained subsets inside (2).

If \(K_{c_0}(f)\) denotes the same signed relative pair sum with **exact** primitive conductor \(f\mid q\), then finite Möbius inversion gives
\[
 H_{c_0}(r)=\sum_{f\mid r}K_{c_0}(f),\qquad
        K_{c_0}(f)=\sum_{r\mid f}\mu(f/r)H_{c_0}(r).                      \tag{3}
\]
The pairs with a fixed exact relative conductor form a Hermitian family and its sum is real; it need not be positive. Thus any selected set of these exact relative conductors can be bounded in absolute value by their positive subgroup budgets, without spending the cardinality of the character group at a single conductor. This preserves the constraint that both characters come from the same true q.

## 2. The true shifted-product estimate restricted to one residue

For an integer h and fixed unit class \(a\bmod r\) put
\[
 F_{h;r,a}(\theta)
   =\sum_{m\equiv a\ (r)}\overline{v(m)}v(m+h)e(\theta m).
\]
The vector in its first factor, \(v\,1_{m\equiv a\ (r)}\), has squared norm \(O(U/r+1)\) by boundedness and the actual interval. The other factor is still the same unrestricted v. Plancherel in h, using the **unchanged** factor's additive Fourier supremum, therefore gives uniformly in \(\theta,r,a\)
\[
 \sum_h|F_{h;r,a}(\theta)|^2\ll U^2x^{-2c}(U/r+1).
\]
Putting \(2\pi im\) in the restricted factor gives the analogous derivative bound with an additional \(U^2\). Every relevant \(r\le q\ll U/S\), so \(U/r+1\ll U/r\). Let \(M_0=S L^{C_0}\) cover the phase band \(|\theta|\le1/q\) for all actual columns. The same one-dimensional Sobolev argument as in R41, integrated over this fixed common band enlarged by \(O(1/U)\), gives
\[
 \boxed{\quad \sum_h \sup_{|\theta|\le M_0/U}|F_{h;r,a}(\theta)|^2
                       \ll \frac{M_0U^3}{r}x^{-2c}.\quad}                \tag{4}
\]
This holds for every fixed class separately, not only their complete average. The gain \(1/r\) is from the true support restriction's L2 norm, not from a relative asymptotic for short progressions. It makes no claim that (4) has another \(1/r\) when h is restricted to its multiples, or that different inverse classes are jointly independent.

## 3. A whole large relative conductor can be removed in one budget

Fix a positive integer \(f\) which divides at least one actual q, and a divisor \(r\mid f\). In the following estimate retain **only the actual columns with \(f\mid q\)**; in particular their q are multiples of both f and r. Expanding (2) gives the sum over shifts \(h=k'q\) and the class \(m\equiv \nu_n\bmod r\), with coefficient \(\varphi(r)/\varphi(q)\). We distinguish the physical \(h=0\) part.

On the residue lattice \(m=a+rj\), the DFT (1) has full period \(qN_{c_0}/r\), an integer with at least \(N_{c_0}\) positions. Its distinct Fourier modes are exactly orthogonal there. Enlarging the actual m interval to a bounded number of such periods yields
\[
 \sum_{m\equiv a\ (r),\ m\in I}|g_{c_0}(m)|^2
   \ll (U/r)(U/S)L^C=\frac{U^2}{Sr}L^C.                                  \tag{5}
\]
Thus its \(h=0\) contribution to (2) is \(O(UL^C)\) per column, since \(\varphi(r)/\varphi(q)\ll rS L^C/U\). There are \(O(U/(Sf))\) possible actual q divisible by f, up to logs (the harmless +1 is absorbed since \(f\ll U/S\)), at most \(\tau(q)\) choices of \(d,e\), and \(O(V)\) true n labels. Consequently the aggregate \(h=0\) part is
\[
                         \ll\frac{U^2V}{Sf}L^C.                         \tag{6}
\]
This refined diagonal uses the subgroup restriction, not a character-count loss.

For the nonzero shifts expand the two actual interpolants. Their coefficient absolute sum is \((\sum_\ell |b_{c_0,\ell}|)^2\le N_{c_0}\sum |b|^2\ll U L^C\), and their frequency difference is at most \(1/q\). At fixed q,d,e,n the nonzero part of (2) is therefore bounded absolutely by
\[
            r S L^C
                       \sum_{k'\ne0}\sup_{|\theta|\le M_0/U}
                                     |F_{k'q;r,\nu_n(r)}(\theta)|.        \tag{7}
\]
The class \(\nu_n(r)\) has the special actual type
\(\nu_n(r)\equiv c_s n^{-1}\bmod r\), \(s=(r,d)\), \(c_s=-2\bmod s,\ 1\bmod r/s\), with \((s,r/s)=1\). Thus at fixed \(r,s,n\) it is independent of the particular q containing f. There are at most \(\tau(r)\) such types; nonempty actual moduli ensure all the needed divisor factors are log-bounded. We may enlarge the genuine n choices to the integer dyad for this upper estimate; this does not assert equidistribution of their actual sparse inverse classes.

Now \(h=k'q\ne0\) lies in \(|h|\ll U\), \(f\mid h\). Its possible q are divisors of |h|, and each q has log many choices of \(d,e\). For each fixed r and type s sum first over h and n, with the divisor multiplicity \(\tau(|h|)\). For f fixed,
\[
 \sum_{\substack{0<|h|\ll U\\f\mid h}}\tau(|h|)^2
       \ll \tau(f)^2(U/f)L^C ,
\]
by \(\tau(fj)\le\tau(f)\tau(j)\) and the elementary fixed divisor moment. Cauchy and (4) therefore prove
\[
 \begin{split}
 &\sum_{\substack{0<|h|\ll U\\ f\mid h}}\tau(|h|)
       \sum_{n\asymp V}\sup_{|\theta|\le M_0/U}
                             |F_{h;r,c_s n^{-1}}(\theta)|\\
 &\qquad\ll (UV/f)^{1/2}L^C
                      (M_0 V U^3 x^{-2c}/r)^{1/2}\\
 &\qquad\ll\frac{U^2V S^{1/2}}{\sqrt{fr}}x^{-c}L^C.                      \tag{8}
 \end{split}
\]
Here the n sum need only include units of r. Importantly (4) is used with each fixed class, *then* summed over these n labels; there is no assumption that the true n are uniformly distributed over r. Multiplying by (7), paying the log many types and decompositions, and adding (6) gives
\[
 \boxed{\quad
 \sum_{c_0:\,f\mid q} H_{c_0}(r)
       \ll U^2V L^C
         \left(\frac1{Sf}+S^{3/2}x^{-c}\sqrt{\frac rf}\right),
          \qquad r\mid f .\quad}                                         \tag{9}
\]
We bounded even the absolute sum of the nonzero-shift contributions over these columns. The underlying subgroup energies themselves are nonnegative.

From (3), the sum over all \(r\mid f\) in this fixed f comparison costs only its log divisor count, with \(\sqrt{r/f}\le1\). We get the genuine **exact relative-conductor** estimate
\[
 \boxed{\quad
 \sum_{c_0:\,f\mid q}|K_{c_0}(f)|
     \ll U^2V L^C
           \left(\frac1{Sf}+S^{3/2}x^{-c}\right).\quad}                   \tag{10}
\]
In particular an arbitrarily large specified f, including near-top f on its actual multiples q, contributes power-small at the natural scale. This accounts for all relative primitive characters of that conductor, not a selected count of individual characters.

There is a second useful bound for the same term, by positivity in (2). Cauchy inside each q residue sum costs \(O(SL^C)\) points; (5) then bounds the entire subgroup expression at one column by \(O(USL^C)\). Counting the columns with \(f\mid q\), and using (3), proves \(\sum_{c_0:f\mid q}|K_{c_0}(f)|\ll U^2V L^C/f\). Combining with (10), the sufficient family budget for any set \(\mathcal F\) of actual exact relative conductors is
\[
 \boxed{\quad
 \sum_{f\in\mathcal F}\sum_{c_0:\,f\mid q}|K_{c_0}(f)|
   \ll U^2V L^C \sum_{f\in\mathcal F}
           \min\left\{\frac1f,\frac1{Sf}+S^{3/2}x^{-c}\right\}.\quad}     \tag{11}
\]
The bound also covers column-dependent selection of whole exact conductor blocks, because the left already sums their absolute values. It does NOT apply to arbitrary subsets of character pairs inside a given exact block, where the orthogonality could fail.

## 4. Concrete removal ranges beyond the R41 ratio-cardinality bound

For **all** \(f\le T\), the diagonal term in (10) sums only harmonically, while the nonzero-shift term is paid at most T times. Consequently
\[
 \sum_{f\le T}\sum_{c_0:f\mid q}|K_{c_0}(f)|
       \ll U^2V L^C\big(S^{-1}+T S^{3/2}x^{-c}\big).                     \tag{12}
\]
For any fixed \(\delta>0\), one may take \(T\le x^{c-3\epsilon/2-\delta}\) when that exponent is positive. This is a power-small part of \(UT_*/L\), regardless of the small exponent \(\epsilon\) of the physical diagonal \(S^{-1}\). In particular for \(\epsilon\ll c\) it improves the R41 relative-conductor removal which by direct ratio-character cardinality was limited also by \(\epsilon\). Here the character subgroup and the actual q multiples are what allow the harmonic diagonal cost.

Likewise (11) permits many **very high** selected relative conductors. For example all divisors of a fixed polynomial-height integer \(Q_0\) that can occur as actual relative conductors are simultaneously small: their cardinality is \(x^{o(1)}\), and their reciprocal sum is at most a log power, or simply \(x^{o(1)}\). The same holds for families grouped into polynomial common denominators whose total number and divisor multiplicity give \(o(x^{c-3\epsilon/2})\) conductors with a power margin and \(o(S)\) reciprocal sum. More generally (11) permits selected large families with genuinely small reciprocal sum even if their cardinality is larger. These are precise sufficient family conditions; they do not show that all actual near-top q fall in such collections.

The grouped budget also makes the genuine physical diagonal small in **absolute values across all exact relative conductors**: in (3) sum the analogue of (6) over f up to the maximal actual q, only the harmonic \(\sum1/f\) with fixed log factors. The unsolved part lies in the nonzero-shift terms, not this diagonal bookkeeping.

## 5. What remains at the actual top range

In the real original moduli \(q=2ed\) with e,d odd all complete characters are induced from the odd part \(q/2\). Thus at \(f=q/2\) the subgroup in (2) is the entire character group, and \(H_{c_0}(q/2)=E_{c_0}\). The family consisting of all actual such top conductor values can have size on the scale \(U/S\) up to log factors. Neither (11) nor the known log branch harmonic profile makes their complete sum negligible at \(UT_*/L\); the true profile on allocated e and h is not the independent reciprocal count of relative conductors. One cannot deduce full cancellation by summing (10) over this whole family or by using the small number of divisors of **each** q as if it were the number of distinct relative conductor values across all columns.

For an explicit target in the actual top setting, the complete energy after its already-small physical diagonal is exactly the signed sum
\[
 \begin{split}
 E_{\rm off}(v)=
 \sum_{c_0=(d,e,n)}\ \sum_{k'\ne0}\ \sum_{\ell,\ell'<N_{c_0}}
    b_{c_0,\ell}\overline {b_{c_0,\ell'}}e(-\ell' k'/N_{c_0})\,
 F_{k'q;q,\nu_n}\big((\ell-\ell')/(qN_{c_0})\big).                    \tag{13}
 \end{split}
\]
Use the same zero extension of v and full AP grid; the signs and actual inverse classes are retained. After deleting the already paid relative ratio families one may subtract their exactly corresponding (2)–(3) terms instead. A sufficiently small signed value in (13), on the natural scale \(U^2 V H_QH_P^2/L^{2k+1+2J}\), would give the intended energy bound. This is a true shifted-pair contraction with the genuine dependent column coefficients, not a fixed-shift unweighted two-prime asymptotic. The analogous R40 far Gram contraction also has the third row and its exact Möbius discrepancy; (12) alone does not control that middle kernel.

For comparison, a path that simply bounds the absolute values of all terms of (13) using the \(\ell^1\) coefficient bound \(UL^C\) and then Cauchy over \((q,d,e,n,k')\) would require a very strong sparse-residue moment. There are \(O(UV L^C)\) such incidences (q count \(U/S\), shift count \(S L^C\)); a sufficient estimate by that path is
\[
 \sum_{c_0=(d,e,n)}\sum_{k'\ne0}
       \sup_{|\theta|\le M_0/U}
        |F_{k'q;q,\nu_n}(\theta)|^2 \ll_A UV L^{-A}                       \tag{14}
\]
for any needed fixed A. This is sufficiently strong after paying all fixed log powers, but **not necessary** for the original signed comparison. The available (4) gives a moment over all h for one fixed residue, and requires the q,n summation in (8); applying it blindly to \(r=q\) varying over the entire actual top family does not imply (14). The missing saving is on the joint sample of short APs with the real inverse n classes and shifts that are multiples of their own large moduli. Even a typical-scale bound of size \(UVS\) times inverse log powers in (14) would leave a polynomial \(S^{1/2}\) loss in this absolute Cauchy route; cancellations in (13) could avoid that loss. No such needed quantitative theorem is asserted here.

Thus the actual new progress is the exact positive relative subgroup grouping (2), the true restricted-shift estimate (4), and the averaged signed exact relative-conductor bounds (9)–(12), including all large selected groups and the improved small-relative-conductor range. The complete large mixed correlation, the sufficient bound (14), the full R40 far comparison, and twin-prime infinitude remain unproved.
