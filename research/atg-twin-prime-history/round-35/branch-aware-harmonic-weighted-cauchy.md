# The true low-band branch partition recovers the split entropy

R35. Complementing the harmonic slot-profile estimate of the lead, this uses the actual smooth allocation to define a conditional harmonic mass on each right column. It removes the low-band split entropy from weighted Cauchy, and in the power-scale range retains a positive-power exceptional-rank bound for the naturally normalized operator. It does not prove signed cancellation or supply the missing macro localization.

## 1. The actual branch factorization at a fixed low-band cut

Use the true labelled ordinary-slot and group factors of [#011 §04](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Prime-Predecessors-with-an-Even-Number-of-Prime-Factors-September-17-2026/build/sections/04-weights.tex) and its [smooth allocation §05](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Prime-Predecessors-with-an-Even-Number-of-Prime-Factors-September-17-2026/build/sections/05-type-ii.tex). In a physical tuple every band has exactly \(r_0\) labelled ordinary slots. The group factors and the one fixed designated ordinary slot are always in \(h\), not available to \(e\). The remaining ordinary slots are processed in decreasing scale order, with the published two complementary smooth branch weights. For the compactly supported version their sum is at most 1 at every node. The total ordinary coefficient is normalized by \((r_0!)^{j_x+1}\), including repeated primes.

Write \(L=\log x,\ UV\asymp x,\ d\asymp D,\ E=U/(DS)\). In the power-scale regime \(S=x^\varepsilon\); choose a fixed positive \(\kappa<\varepsilon/4\) also satisfying the prime/sieve margins of R35's row/column bound. Choose a sufficiently large **fixed** band index \(J_0\) that every product of all ordinary slots in bands \(j\ge J_0\) is at most \(x^\kappa\). This follows from the geometric scales, independently of the actual primes. Write
\[
 e=e_{\rm hi}e_{\rm lo},\qquad h=h_{\rm hi}h_{\rm lo}r
\]
where high/low are the complementary sets of ordinary bands and \(r\) is the group part. All are the actual factors on the original allocation. Put \(B_{\rm lo}=j_x-J_0+1\), and \(H_Q^{\rm lo}=\prod_{j\ge J_0} V_{Q,j}^{r_0}/r_0!\). Because the omitted high bands are finitely many, \(H_Q^{\rm lo}\asymp H_Q\) with constants depending on the fixed cut.

The exact residual at the start of the low bands is
\[
                       R_0=\log E-\log e_{\rm hi}.
\]
It depends only on the selected high-prime product, **not** on the skipped high-slot values or on their order. Accordingly for a fixed high product \(e_{\rm hi}\) the low-branch weights are well-defined functions of just the low labelled primes and their allocation choices, with this initial residual. They include any designated low slot as a forced \(h\)-choice of weight one. For every complete low tuple their sum over all low branches is at most one (equal to one for the uncut complementary rule). This is true also if a high product does not occur on any genuine row: the upper calculation may use that initial residual and all its formal low branches, which still have sum at most one. No new allocation is independently applied to an actual row; this is an envelope for its actual branch.

For each pair of possible products \(e_{\rm hi},e_{\rm lo}\), hence \(e\), define
\[
 B_e=\sum_{\substack{\text{low labelled tuples and branches }\delta\\
                  \text{selected low product }=e_{\rm lo}}}
     \frac{ w_\delta(R_0,\boldsymbol p)}{(r_0!)^{B_{\rm lo}}}
     \frac1{\text{complementary low product}} .              \tag{1}
\]
The weights are nonnegative, and any restrictions on the terminal target may be imposed or simply omitted for an upper bound. If the designated long ordinary slot lies in the low set, it is still held out of the choices, but counted as one labelled slot and included in the complement product.

Crucially, with \(e_{\rm hi}\) fixed,
\[
 \begin{split}
 \sum_{e_{\rm lo}}\frac{B_e}{e_{\rm lo}}
 &=\sum_{\text{low labelled tuples }\boldsymbol p}
      \frac{\sum_\delta w_\delta(R_0,\boldsymbol p)}
                 {(r_0!)^{B_{\rm lo}}\prod p}\\
 &\le H_Q^{\rm lo}.
 \end{split}                                                \tag{2}
\]
This is an exact use of the branch partition on *the same* ordered slots; repeated-prime label multiplicities cause no overcount here. There is no independent sum of complementary profiles. The possible high products \(e_{\rm hi}\) come from at most \(r_0\) primes in each of the finitely many high bands, so their unrestricted reciprocal sum is \(O_{J_0,r_0}(1)\) (use the ordered-tuple reciprocal sums with or without factorials as an upper bound). Consequently
\[
                   \boxed{\sum_{e} B_e/e\ll H_Q.}           \tag{3}
\]
The sum may be taken over the actual allocation support \(E L^{-C_s}\le e\le E\). In contrast dropping the low branch weights produces the factor \(2^{r_0}\) per low band described in the R35 profile note. Equation (2) recovers precisely that low-band entropy. The only discarded high-band splits cost a constant, not a power of \(L\).

## 2. The branch-aware column bound at the same physical rows

For fixed actual \(u,e\), call the normalized ordinary allocation coefficient \(a_e(u_*)\). The full branch partition implies \(0\le a_e(u_*)\le a(u_*)\le1\). If the actual low complementary product is \(s_0=h_{\rm lo}\), write \(b_e(s_0)\) for the corresponding sum in (1) **without** the factor \(1/s_0\). Hence \(B_e=\sum_s b_e(s)/s\). The actual high label and branch sum is at most one after its own factorial normalization; the low residual is \(R_0\) as above. Factoring the two sums gives
\[
                  a_e(u_*)\le b_e(h_{\rm lo})
                              \le h_{\rm lo} B_e.            \tag{4}
\]
This is the key point: the branch-aware harmonic mass may be very small, but it is never incorrectly divided into a larger coefficient. It bounds the actual coefficient times a known low product.

Let \(W_{d;m,(e,n)}\) be the real pre-Fourier allocation weight, including the actual parity and bounded cutoff, with \(n\) a true prime. In particular \(|W_{d;m,(e,n)}|\ll W_1(h)a_e(u_*)\). For each fixed integer \(s\ge1\), use \(a_e^s\le a_e\), (4), and the positive replacement of \(b_e(h_{\rm lo})\) by \(\sum_{a\mid h} b_e(a)\). This has harmonic mass exactly \(B_e\), not a trivial sum over possible low profiles. Expand the group weight to the \(s\)-th power by the same marked-prime pin formula as in the lead's R35 profile note. Its reciprocal factor is \(J_s\) of that note, with \(J_1=1\).

Each resulting combined pin \(P\mid h\) has size \(x^{\kappa+o(1)}\). Fix a unit actual column \((d,e,n)\); its rows are \(m=m_0+2ed\,t\) and \(h=h_0+dn\,t\). If \(P\) shares a prime with \(d\) there are no masked rows, and \(n\) is a true prime of polynomial size larger than all pin primes. Thus \(P\mid h\) prescribes one class of \(t\bmod P\). On the actual redesigned fixed-power rough support, the resulting \(m\)-affine form has a positive-power parameter interval because \(U/(deP)\gg S/P\); the one-form upper sieve gives
\[
 \#m\ll \frac{U}{deP L}\frac d{\varphi(d)}
\]
uniformly, exactly as in the R35 conditional column proof. Factors of the slope from \(e,P\) cost \(1+o(1)\) since all their primes are at least \(L^{20}\); the prime 2 only costs a fixed constant. The bound also holds if \(P\) and \(e\) share ordinary primes: it is the derivative \(dn\) of the actual \(h\)-progression, not \(edn\), that must be a unit modulo \(P\). Summing the weighted pins gives the **branch-aware** estimate
\[
      \boxed{\quad \sum_m |W_{d;m,(e,n)}|^s
         \ll_s \frac{U}{deL}\frac d{\varphi(d)} B_e J_s .\quad}  \tag{5}
\]
In particular \(B_e=0\) implies that every actual entry on that column is zero.

This is a direct replacement of the unweighted complementary profile \(H^h(e)\) by the true low-branch harmonic mass. The group factors, true roughness support and all original masks remain fixed.

## 3. Natural weighted Cauchy, without the split loss

For the actual retained nonzero columns define a positive right weight
\[
                         c_{d,e,n}=\frac{B_e}{e\varphi(d)} .
\]
Omit a zero-mass column, which by (5) is genuinely zero. With \(s=1\), (5) says
\[
             \sum_m|W_{d;m,(e,n)}|\ll (U/L)c_{d,e,n}.
\]
The lead's unconditional row estimate with \(s=1\), using the same physical allocation and \(\sum_{d\asymp D}1/\varphi(d)\ll1\), gives
\[
             \sum_{d,e,n}|W_{d;m,(e,n)}|\ll V H_Q/L.
\]
Use the entire collection of columns across all \(d\asymp D\), with bounded \(\beta_n\) supported on true primes. For any phases \(|\gamma_d|\le1\), the exact weighted Cauchy inequality reads
\[
 \left|\sum_d\gamma_d B_d\right|^2
 \le \left(\sum_{d,e,n}|\gamma_d\beta_n|^2 c_{d,e,n}\right)
       \left(\sum_{d,e,n}\frac{|\sum_m\alpha_m W_{d;m,(e,n)}|^2}
                                   {c_{d,e,n}}\right).
\]
By (3) and true prime count in the \(n\)-dyad the first factor is
\[
                        \ll V H_Q/L.                        \tag{6}
\]
Define the second factor's actual weighted Gram matrix
\[
 T=\sum_{d,e,n} c_{d,e,n}^{-1}
                   W_{d; \cdot,(e,n)}W_{d;\cdot,(e,n)}^* .
\]
It is PSD. The column bound in (5) and the row bound above give
\[
 \|T\|\le\max_m \sum_{m'}|T_{mm'}|
 \ll \frac UL\max_m\sum_{d,e,n}|W_{d;m,(e,n)}|
 \ll \underbrace{\frac{xH_Q}{L^2}}_{T_*}.                     \tag{7}
\]
For the bounded true-rough/rough-proxy discrepancies, the exact cell mean gives \(\|\alpha\|^2\ll U/L\) (as used in R32). Thus (6)–(7) prove
\[
                   \left(\sum_{d\asymp D}|B_d|\right)^2
                       \ll x^2 H_Q^2/L^4.                  \tag{8}
\]
The arbitrary phases in the first factor allow exactly this absolute aggregate, not just a signed divisor sum. This is a natural unsigned normalization independent of \(S\) and without the previous split-entropy log cost. It is **not** a sufficient sharp comparison at the reference first-plus-second rough scale \(X_A/L^2\asymp x H_Q H_P/L^3\). The missing macro target localization \(1/L\), the group main factor \(H_P\), and signed cancellation must not be silently supplied. In particular (3) gives \(H_Q\), not \(H_Q/L\): the ordinary macro factors are not all pinned to their target product. Replacing its upper envelope by the fully localized harmonic product would not automatically bound (5), since the complete \(h\) factorization has size far outside the polynomial pin budget in a column.

## 4. Retaining a power-small weighted exceptional spectrum

This paragraph applies to the true power-scale matrix in the widened strict triangle range of R32, \(U\ge V^{3/2}(DS)^{9/2}x^{c_0}\), with \(S=x^\varepsilon\) chosen there. Choose the low-band cut with \(\kappa>0\) smaller than both \(\varepsilon/4\) and the fixed saving exponent of that absolute triangle count. In particular this is a fixed choice, not a growing moment order. No improvement over the old log-scale spectral rank is asserted when \(S\) is only a log power.

The potentially dangerous new inverse weight is controlled exactly by (4):
\[
     \frac{|W_{d;m,(e,n)}|}{c_{d,e,n}}
       \ll W_1(h)e\varphi(d) h_{\rm lo}
       \ll \underbrace{(U/S)x^\kappa L^C}_{R_*}.            \tag{9}
\]
Thus even very tiny positive \(B_e\)'s cause no unbounded weighted entries. This uses the original pointwise bound on \(W_1\) (at most a fixed log power), the upper target \(e\le E\), and the genuine low product \(h_{\rm lo}\le x^\kappa\).

Write \(T=\sum_d T_d\), \(G_w=\sum_d(T_d-\operatorname{diag}T_d)\). Its negative spectrum is bounded below by \(-\mu_w\), with
\[
 \mu_w=\sum_d\|\operatorname{diag}T_d\|
          \ll R_*\, V H_Q/L.
\]
Equation (7) and its per-conductor version give
\(\|G_w\|\ll T_*\), \(\|G_{w,d}\|\ll T_*/\varphi(d)\).
The actual across-conductor common-\(n\) argument is unchanged, since the positive column reweighting introduces no new row pairs. Thus a distinct \((m,m')\) entry has absolute magnitude at most \(R_*L^{C_A}\tau(mn+2)\) for its unique \(n\). Multiplying this by the absolute weighted column product sum bounding the same entry, and using (5) to sum \(m'\), proves
\[
 \begin{split}
 \|G_w\|_{\rm F}^2
 &\ll R_* L^{C_A}\sum_{m\ne m',n,e,d}
        \tau(mn+2)\frac{|W_{d;m,(e,n)}W_{d;m',(e,n)}|}{c_{d,e,n}}\\
 &\ll R_*\, U x L^C
       \ll U^2 x\,x^\kappa S^{-1} L^C.                      \tag{10}
 \end{split}
\]
In the second line the weighted column sum is \(\ll U/L\), and the original row allocation partition and fixed divisor moments bound the remaining \(\sum_{m,n,d,e}\tau(mn+2)|W|\) by \(xL^C\). The fixed log-power estimates here are harmless for a power-saving rank.

The R32 widened actual triangle proof is a count of vertex tuples admitting actual witnesses, not a count requiring the numerical sign of their unweighted entries. Therefore it also bounds triangles on this weighted support. Using (9) for their three edges yields
\[
                   |\operatorname{Tr}G_w^3|
                            \ll R_*^3 UV^2 x^{-c_1}          \tag{11}
\]
for some fixed \(c_1>\kappa\) after choosing the low cut sufficiently late. No even-moment assertion is made here.

Use the same full-dyad unit-class compression as before, \(H_w=\sum_d(I-C_d)G_{w,d}(I-C_d)=G_w-F_w\). Its negative spectrum is again bounded below by \(-\mu_w\). The correction satisfies
\[
 \|F_w\|_{\rm F}\ll
          \sum_d\|G_{w,d}\|\sqrt{\operatorname{rank}C_d}
                       \ll T_*\sqrt D\,L^C.
\]
By the strict range its squared norm is absorbed in (10) (ratio at most \(VD S/U\) times log factors). The trace-cube correction is bounded by \(O(\|F_w\|_{\rm F}T_*\|G_w\|_{\rm F})\), with the same bound for \(\|H_w\|_{\rm F}\). Relative to the negative-spectrum compensation below, its ratio is at most
\[
                    \sqrt{VD/U}\,S^{3/2}x^{-3\kappa/2} L^C,
\]
power-small in the strict triangle range \(U\ge V^{3/2}(DS)^{9/2}x^{c_0}\).

Compensate negative eigenvalues as in R32. At threshold \(t=T_* L^{-A}\) of the same compressed Hermitian \(H_w\), the positive exceptional space has dimension at most
\[
 \begin{split}
 t^{-3}\bigl(|\operatorname{Tr}H_w^3|+\mu_w\|H_w\|_{\rm F}^2\bigr)
 &\ll\frac UV\left(
        \frac{x^{3\kappa-c_1}}{S^3}
             +\frac{x^{2\kappa}}{S^2}\right)L^{C+3A}\\
 &\ll\boxed{(U/V)\,x^{2\kappa} S^{-2} L^{C+3A}.}              \tag{12}
 \end{split}
\]
The log factors here may depend on the fixed geometry, including the fixed bounds on \(H_Q\) and \(1/H_Q\). This is a genuine power-rank reduction for \(S=x^\varepsilon,\ \kappa<\varepsilon/4\), despite the branch-aware weight and its potentially tiny conditional masses.

Finally, after the same GRH residue-class mean removal as R29 (using the norm \(T_*\) and fixed precision), the remaining weighted projection \(P_w\) satisfies the actual Cauchy upper
\[
 \left(\sum_d |B_d|\right)^2
 \ll x^2 H_Q^2 L^{-4-A}
        + x V H_Q^2 L^{-3}\|P_w\alpha\|^2
        +x^2 H_Q^2 L^{-4}\frac{x^\kappa}{S} L^C.             \tag{13}
\]
The last term is the weighted diagonal; it is power-small in this range. The compression errors can be made subordinate to the first term by the earlier class-mean estimate. Thus to save \(L^{-J}\) relative to the intended roughness scale \(X_A/L^2\asymp xH_Q H_P/L^3\), one may choose \(A>2+2J\); a sufficient residual projection condition now is
\[
                        \|P_w\alpha\|^2\ll U L^{-3-2J}
\]
(using \(H_P\ge1\)). This simple projection accuracy is independent of the large fixed geometry log exponents, which are retained only in the dimension upper (12), not in the natural Cauchy normalization. It has **not** been proved.

**Status.** The low-band split entropy is exactly recovered as a harmonic branch partition on the original ordinary slots. The weighted Cauchy saves the full split-profile log loss, with a naturally normalized actual PSD Gram matrix and the stated power-small positive exceptional rank. The macro localization and the global signed projection estimate remain open. No complete Type II bound, factor-two upper, or twin-prime proof is claimed.

