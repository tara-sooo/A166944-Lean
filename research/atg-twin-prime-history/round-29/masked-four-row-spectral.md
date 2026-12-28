# Four actual masked rows: shared-slot constraints and an exceptional spectral subspace

R29 calculation. This is for the genuine adaptive Type II allocation from [OpenAI #011 §5](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Prime-Predecessors-with-an-Even-Number-of-Prime-Factors-September-17-2026/build/sections/05-type-ii.tex) and R27. We derive restrictions and a spectral concentration bound on the actual pre-Fourier arithmetic matrix. We do not assert cancellation of the signed prime proxies.

## 1. The four rows retain the same actual ordinary factors

Let \(UV\asymp x\), \(L=\log x\), \(d\asymp D\) squarefree, \((d,6)=1\). The first Cauchy step fixes a common \(e,n\) in its two rows. Thus a nondegenerate rectangle in the second expansion has the data
\[
 m_1,m_2\asymp U,\quad n_1,n_2\asymp V,\quad
 u_{ij}=(m_i n_j-1)/2=e_j h_{ij},\quad d\mid m_i n_j+2,
\]
where \(m_1\ne m_2,\ n_1\ne n_2\), and both allocated \(e_j\) lie in the same prescribed range
\[
 E L^{-C_s}\le e_j\le E,\qquad E=U/(D L^{K}).
\]
All quantities are actual integer values, not new independently chosen factors. The allocation keeps the designated ordinary long prime, and all group factors, in the corresponding \(h_{ij}\). In particular all \(u_{ij},e_j,h_{ij}\) are coprime to \(d\).

Write \(\Delta m=m_1-m_2,\ \Delta n=n_1-n_2\). The original identities give
\[
 d\mid \Delta m,\Delta n,\qquad
 e_j\mid \Delta m/2.
\]
For the latter, subtract the two row identities in column \(j\), using \((n_j,2e_j)=1\). Put
\[
 g=(e_1,e_2),\quad e_j=g a_j,\quad (a_1,a_2)=1,\quad
 M=[e_1,e_2]=g a_1a_2.
\]
Then \(2dM\mid\Delta m\). Consequently \(M\ll U/d\), and \(a_1=M/e_2,\ a_2=M/e_1\ll L^{K+C_s}\); also \(g\ge U/(d L^{O(K+C_s)})\). We do **not** conclude \(e_1=e_2\): the smallest ordinary band in #011 only ensures a fixed logarithmic lower threshold for its primes, and \(K\) may be larger. What is forced is that the multiplicity of each prime above \(O(L^{K+C_s})\) is identical in the two allocated integers. This is an exact sharing assertion for the large ordinary prime multiset; it does not force equality of labelled occurrences of identical primes or of the remaining low-band factors.

Since the common \(g\) divides all four \(u_{ij}\), subtraction along a row, and \((m_i,2g)=1\), yield \(2gd\mid\Delta n\). Write
\[
 \Delta m=2gd a_1a_2 R,\qquad \Delta n=2gd S,
 \qquad 0<|R|\ll L^{O(K+C_s)},\
 0<|S|\ll (V/U)L^{O(K+C_s)}.
\]
The true allocated \(h\)-table (with the different \(e_j\) still divided out) has exact determinant
\[
 \boxed{\quad h_{11}h_{22}-h_{12}h_{21}
 =-\frac{\Delta m\,\Delta n}{4 e_1 e_2}=-d^2 RS.\quad}       \tag{1}
\]
Moreover, putting \(B=h_{11}h_{22}\) and \(B'=h_{12}h_{21}\),
\[
 \begin{split}
 (h_{1j},h_{2j})&\mid a_{3-j}R,\\
 (h_{i1},h_{i2})&\mid S,\\
 (B,B')&\mid RS .
 \end{split}                                                \tag{2}
\]
For the first use the same-column difference \(h_{1j}-h_{2j}=d a_{3-j} R n_j\) and \((h_{ij},n_jd)=1\). For the second use \(a_1 h_{i1}-a_2 h_{i2}=m_i d S\) and \((h_{ij},m_i d)=1\). For the last use (1) and the \(d\)-unit property. In particular in a log-power-balanced window \(U/V=L^{O(1)}\) and its reciprocal also \(L^{O(1)}\), no prime above a suitable fixed log power can be shared by two actual \(h\)'s in the same row or column. This includes the designated long ordinary primes and group primes when they lie above that threshold. **Diagonal coincidences are not excluded.** As the independent auditor observed, the determinant does not bound the gcd of two opposite corners. For example \(d=5,\ e_1=e_2=1,\ m=(11,31),\ n=(23,33)\) give \(h=(126,181;356,511)\), \(R=-2,\ S=-1\), and all masks hold, but \((126,511)=7\nmid RS=2\). This merely illustrates the failed unrestricted algebraic assertion (not a counterexample to the allocation scale). The product gcd in (2) is valid. No corresponding large-prime disjointness assertion is made for low ordinary factors, for horizontal pairs in an unbalanced window in which \(S\) can have large prime factors, or for artificial marked-prime dilations introduced later in graph transference.

The archimedean cross-ratio is particularly close:
\[
 \frac{h_{11}h_{22}}{h_{12}h_{21}}-1
 =-\frac{\Delta m\,\Delta n}{4u_{12}u_{21}}=O(x^{-1}).
\]
At all \(\ell\mid d\) the three other entries of a Smith elimination are units; the two-row matrix \(h\) has Smith valuations \(0,\,2+v_\ell(RS)\). This is the sum of two actual differences. It is not a third independent rank defect.

## 2. A necessary overlap for a second direction of allocation

If a proposed second Cauchy step extracts a common \(f_i\asymp V/(D L^{O(1)})\) in each row while retaining the first \(e_j\), it must respect the actual slot product in each \(u_{ij}\). The designated ordinary prime \(p'\ge x^\tau\) is withheld from both allocations, as it is needed by the original long-slot comparison. If the two allocations use disjoint occurrences of prime factors of \(u_{ij}\), then \(e_j f_i\mid u_{ij}\) and \(p'\mid u_{ij}/(e_j f_i)\). But
\[
 u_{ij}/(e_j f_i)\ll D^2 L^{O(1)}<x^\tau
\]
for \(D\le x^\theta,\ 2\theta<\tau\), which is impossible. In a variant allowing overlap, count the union of factor occurrences; it contains at least their lcm, and the withheld long prime requires
\[
 (e_j,f_i)\gg x^\tau/(D^2 L^{O(1)}).
\]
Thus at positive-power small \(D\) a significant logarithmic mass of shared ordinary factors has to be paid. An independently chosen second mark set, simply multiplied into the first one, is not an admissible allocation on these four integers.

The source #385 powerful-progression theorem still does not apply directly to (1): neither \(h_{11}h_{22}\) nor \(h_{12}h_{21}\) is required to be powerful, nor is a third equally spaced powerful value provided. The genuine R28 powerful values can be cross-multiplied in the two columns, giving two powerful products with common factor \(m_1^2m_2^2\); after division by this factor they are \(B^3,{B'}^3\), with \(B=h_{11}h_{22},\,B'=h_{12}h_{21}\). In the balanced window \((B,B')\mid RS\) and is log-power sized. Their reduced cube gap is of size at least \(B^2\) up to a log power, since \(B\ne B'\). So the ratio of logarithms of gap to center is at least \(2/3-o(1)\). The explicit denominator fee \(5R_{\rm band}\log D_0/6\) in #385's Progressions theorem is still much greater than its entire possible positive left side (respectively coefficients at least \(3.367\) and at most \(0.490\); see R28's fixed-source calculation). Cubing these actual products does not cure the missing positive comparison.

## 3. Actual absence of cross-n rectangles in the unbalanced range

Suppose \(U/V\ge x^\kappa\) for a fixed \(\kappa>0\). The above \(gd\gg U/L^{O(K+C_s)}\) is much larger than \(V\), hence \(2gd\mid\Delta n\) forces \(n_1=n_2\). Therefore for any fixed distinct \(m_1,m_2\), all the common columns \((e,n)\) of the actual masked incidence matrix have **one and the same \(n\)**. The permitted \(e\)'s need not be identical. Their full least common multiple divides \(\Delta m/(2d)\), and every \(e\) lies above \(E L^{-C_s}\), so the number of permitted \(e\)'s is at most \(L^{O(K+C_s)}\): map each into the distinct positive integer \(\operatorname{lcm}(e)/e\ll L^{K+C_s}\). The unit conditions and all original slot restrictions have been retained.

This establishes a genuine mixed-codegree estimate without a generic graph assumption. It is enough for a useful spectral concentration estimate, as follows.

## 4. A power-small exceptional subspace of the actual weighted operator

For fixed \(d\), let \(W_{m,(e,n)}\) denote the genuine masked pre-Fourier allocation weights in the first Cauchy matrix, before inserting the sequence \(\alpha_m\). Incorporate bounded cutoffs and the parity multiplier if desired. The smooth allocation is a nonnegative partition of the original slot weight; thus by the triangle inequality its weights satisfy
\[
 \sum_e |W_{m,(e,n)}|\ll L^C
\]
at a fixed \(m,n\) (the source bound on \(A_0\)); the support is exactly restricted to admissible rows. This argument refers to the actual allocation weights, not arbitrary independently chosen Fourier coefficients after separation. Each column has at most \(O(1+U/(ed))\ll L^{K+C_s+O(1)}\) nonzero rows, since the constraints \(mn\equiv1\bmod 2e\) and \(mn\equiv-2\bmod d\) select one residue modulo \(2ed\). Each row has nonzero \(n\)'s in a single residue class modulo \(d\). In the range here \(d\ll V\), so the row absolute sum is \(\ll (V/d)L^C\); the column absolute sum is a log power. Schur gives
\[
 \|W W^*-\operatorname{diag}(WW^*)\|\ll (V/d)L^{C_1}
\]
for some fixed \(C_1\) depending on the allocation constants. All matrices are finite and built from the same actual rows.

Write \(G_0=WW^*-\operatorname{diag}(WW^*)\). For each pair of different \(m,m'\), at most \(L^{O(K+C_s)}\) columns contribute by §3. By Cauchy on those columns,
\[
 \begin{split}
 \|G_0\|_{\rm F}^2
 &\le L^{O(K+C_s)}
       \sum_{e,n}\left(\sum_m |W_{m,(e,n)}|^2\right)^2\\
 &\ll (UV/d)L^{C_2},
 \end{split}
\]
where the last step counts \(\ll EV\) columns and uses \(U/(ed)\ll L^{K+C_s+O(1)}\). No constant here is claimed independent of the chosen \(K\).

For any fixed \(A>0\), let \(P_{\rm bad}\) be the orthogonal spectral projection of this *same Hermitian \(G_0\)* onto its eigenvalues of absolute value above \((V/d)L^{-A}\). The Hilbert-Schmidt bound proves the actual dimension estimate
\[
 \boxed{\qquad
 \dim P_{\rm bad}\ll (Ud/V)L^{C_2+2A}.
 \qquad}                                                   \tag{3}
\]
In particular, if \(d\le x^\theta\), \(V\ge x^{b_*}\) and \(\theta<b_*\), this is a power-small proportion of the \(O(U)\)-dimensional ambient space. The exact off-diagonal quadratic form obeys
\[
 |\alpha^*G_0\alpha|
 \ll (V/d)L^{-A}\|\alpha\|_2^2
       +(V/d)L^{C_1}\|P_{\rm bad}\alpha\|_2^2.                \tag{4}
\]
The same vector and matrix are used in both terms. Thus in this unbalanced range the new residual question is a projection estimate of the actual prime-discrepancy sequence on a power-small-dimensional, arithmetically defined exceptional space. For example a bound \(\|P_{\rm bad}\alpha\|_2^2\ll U L^{-B}\) with arbitrarily large \(B\) in the needed parameter order would turn (4) into the intended relative off-diagonal saving. That estimate is **not proved** by (3). The printed GRH arithmetic-progression estimates do not control these spectral projections: an individual column modulus \(2ed\) is \(U/L^{O(1)}\), leaving only a log-power number of possible \(m\)'s.

## 5. What mere codegree sparsity cannot prove

For comparison, a finite incidence graph of the same degree scales can be entirely four-cycle-free and have a centered vector with the full unsigned operator value. In each fixed residue sector take two equal disjoint copies of the following incidence system. Let \(q\) be a prime comparable to \(U/(d S_0)\), \(S_0\) a log-power integer comparable to the right degree, \(t_0\asymp V/d\), so \(t_0\le q\) in the unbalanced regime. Use \(q S_0\) left vertices \((x,y)\) with \(x\) in a fixed \(S_0\)-element subset of \(\mathbb F_q\), and \(y\in\mathbb F_q\). Use \(q t_0\) columns given by affine lines of slopes in a \(t_0\)-element subset of \(\mathbb F_q\). Each column has degree \(S_0\), each row degree \(t_0\), and two different points lie on at most one such column. Give every left vertex in the first copy sign \(+1\) and in the second sign \(-1\). The vector has mean zero within its residue sector but is constant on every column. The quadratic norm per sector is \(2q t_0 S_0^2\). Combining sectors of the indicated dimensions yields the unsigned scale \( (UV/d) S_0\), with no log saving. Its sign vector lies in the exceptional space at every threshold much below \(t_0 S_0\). This is a generic graph counterexample only, not a realization by the actual arithmetic slot weights or by the true prime proxy. It shows precisely why centering and four-cycle absence alone cannot yield the required projection estimate.

**Status.** The actual two-direction allocations have substantial compulsory overlap or exact prime-multiset sharing. The true four-corner determinant and the unbalanced mixed-codegree restriction are rigorous. The resulting exceptional spectral subspace (3) is a new quantitative restriction on the same real arithmetic input, but the necessary mean-square projection estimate (4) on the genuine signed discrepancy is missing. No masked Type II transfer or twin-prime result is claimed.



## 6. Removal of residue constants and the remaining positive exceptional spectrum, with the original aggregate normalization

For each \(d\), discard the nonunit rows (they are identically zero in \(W\)). Work on all unit labels of the full \(m\)-dyad, extending the actual restricted \(\alpha\) by zero. Let \(C_d\) be the orthogonal projection onto functions constant on each unit residue class modulo \(d\). The squared norm is the sum over classes of the squared class sum divided by its size; these sizes are \(\asymp U/d\), uniformly here. For the true prime/rough discrepancy sequences, take the additional Dirichlet GRH input of R28 [actual-proxy-grh-and-masked-short-paths.md](../round-28/actual-proxy-grh-and-masked-short-paths.md), §1, at \(t=0\): every nonprincipal twist of polynomial conductor has unweighted sum \(O_\epsilon(U^{1/2+\epsilon}L^{C_3})\). The principal sum is \(O_B(U L^{-B})\) for any required fixed \(B\) after choosing the original cell precision. This uses the cell cancellation and the negligible deletion of primes dividing \(d\) from a rough-supported input; it is not inferred from the graph theorem. Character Parseval now gives
\[
 \begin{split}
 \|C_d\alpha\|_2^2
 &\ll \frac dU\,\frac1{\varphi(d)}
             \sum_{\chi\bmod d}|\sum_m\alpha_m\chi(m)|^2\\
 &\ll U\frac d{\varphi(d)}L^{-2B}
                   +d\,U^{2\epsilon} L^{2C_3}.
 \end{split}
\]
Since \(d\le U^{1-\delta}\) for fixed \(\delta>0\), choose \(2\epsilon<\delta\); then this is \(O_{A,K}(U L^{-A})\) for any needed fixed \(A\), by increasing cell precision. This uses a mean-square class bound rather than an unnecessarily stronger pointwise AP bound.

The matrix \(G_0\) is block diagonal by these residue classes, but the constant vector of a block need not be an eigenvector. Put \(b_d=(I-C_d)\alpha\) and compress:
\[
 \widetilde G_d=(I-C_d)G_0(I-C_d).
\]
By Schur and the preceding class-average bound,
\[
 \left|\alpha^*G_0\alpha-b_d^*\widetilde G_d b_d\right|
 \le \|G_0\|\left(2\|C_d\alpha\|\,\|b_d\|+\|C_d\alpha\|^2\right)
 \ll (UV/d)L^{-A}
\]
for any required \(A\), with the same parameter order. Compression cannot increase the Hilbert-Schmidt or operator norm. Let \(P_{+,d}\) be the spectral projection onto the positive eigenvalues of this *compressed* matrix above \((V/d)L^{-A}\). Its range is in the nonconstant subspace of the true residue blocks, and
\[
 \operatorname{rank} P_{+,d}\ll (Ud/V)L^{C_2+2A},\quad
 (V/d)L^{-A}<\lambda(\widetilde G_d)\ll(V/d)L^{C_1}
 \quad\text{on that range}.
\]
Negative eigenvalues help the upper bound needed for Cauchy and need not be controlled. With \(\|\alpha\|^2\ll U\) for these bounded proxy discrepancies, the off-diagonal upper bound is therefore
\[
 \alpha^*G_0\alpha\ll (UV/d)L^{-A}
       +(V/d)L^{C_1}\|P_{+,d} b_d\|^2.                       \tag{5}
\]
Any additional fixed log-power bound on the coefficients can simply be paid by increasing the thresholds' accuracy.

To check the aggregate normalization without a Fourier separation, write the actual masked bilinear sum as
\[
 B_d=\sum_{m,e,n}\alpha_m\beta_n W_{m,(e,n)} .
\]
The first Cauchy estimate is \(|B_d|^2\ll EV L^{C_p} N_d\), with \(N_d=\alpha^*WW^*\alpha\), taking complex conjugates in the definition of the test vector where needed. Summing over \(d\asymp D\) and using \(DE V\asymp x L^{-K}\) gives the R27 normalization
\[
 \left(\sum_{d\asymp D}|B_d|\right)^2\ll x L^{-K+C_p}
                                                \sum_{d\asymp D} N_d.
\]
The diagonal has \(\sum_d N_{\rm diag,d}\ll x L^{C_{\rm diag}}\) with exponent independent of \(K\). Indeed \(\sum_e |W_{m,(e,n)}|^2\le(\sum_e|W_{m,(e,n)}|)^2\ll L^C\), and the number of possible \(d\)'s at \(v=mn\) is at most \(\tau(v+2)\), while that of \(m,n\) is at most \(\tau(v)\). Cauchy and the fixed second divisor moments suffice. Combining this with (5) gives
\[
 \boxed{\quad
 \left(\sum_{d\asymp D}|B_d|\right)^2
 \ll xL^{-K+C_p}\left[
    xL^{C_{\rm diag}}+xL^{-A}
       + V L^{C_1}\sum_{d\asymp D}\frac{\|P_{+,d} b_d\|^2}{d}
                      \right].\quad}                         \tag{6}
\]
Here \(\sum_{d\asymp D}1/d=O(1)\). For a required saving \(xL^{-J}\), one first chooses \(K>C_{\rm diag}+C_p+2J\), then fixes large \(A\) and the cell precision, and it suffices to prove, on the **same actual proxy and allocation**,
\[
 \sum_{d\asymp D}\frac{\|P_{+,d} b_d\|^2}{d}
 \ll U L^{-B},\qquad B>C_1+C_p-K+2J .
\]
A larger \(B\) is harmless. This is a sufficient projection target, not claimed necessary because negative eigenvalues could cancel positive contributions. The affine graph test in §5 survives this removal of constants (its signed vector has mean zero in every unit residue sector). The rank bounds and residue means alone thus do not establish the displayed projection estimate, even after averaging the conductors. No expansion property or Fourier independence of the actual prime discrepancy has been assumed.



## 7. A single common-conductor spectral space, with a sharper dimension

The previous per-\(d\) rank has an extra factor \(d\). The actual smooth allocation permits its removal from a **single summed operator** before testing \(\alpha\), which is the same vector for the chosen dyad and divisor dyad. Extend each matrix by zero on its nonunit rows and use the full \(m\)-dyad as a common space. Define
\[
 G_\Sigma=\sum_{d\asymp D}G_{0,d}.
\]
For a fixed nonzero off-diagonal entry \(m,m'\), only conductors dividing \(|m-m'|/2\) can contribute. At each contributing conductor there is at least one actual common column \((e,n)\), so
\[
 |m-m'|/2=e\,d\,|r_0|,\qquad |r_0|\ll L^{K+C_s+O(1)} .
\]
The ordinary allocation uses at most \(r_0^{\rm slots}(j_x+1)\) prime occurrences, with \(r_0^{\rm slots}\) fixed and \(j_x=O(\log L)\) in #011. Thus \(\tau(e)\le2^{\Omega(e)}\ll L^C\); this is true even for repeated ordinary primes, and does not require all of them to exceed arbitrary log powers. Therefore, for every contributing \(d\),
\[
 \tau(|m-m'|/2)\ll L^{C_4}\tau(d).
\]
Cauchy on the actual set of contributing conductors now proves
\[
 \begin{split}
 \|G_\Sigma\|_{\rm F}^2
 &\le \sum_{m\ne m'}\tau(|m-m'|/2)
                                  \sum_{d\asymp D}|(G_{0,d})_{mm'}|^2\\
 &\ll L^{C_4}\sum_{d\asymp D}\tau(d)\,\|G_{0,d}\|_{\rm F}^2
 \ll UV L^{C_5},
 \end{split}
\]
using §4 and the elementary bound \(\sum_{d\asymp D}\tau(d)/d\ll\log(2D)\). This avoids even a subpower loss from a worst-case divisor bound on \(|m-m'|\). Also \(\|G_\Sigma\|\ll V L^{C_1}\), by summing the per-conductor norms. The number of positive eigenvalues above \(V L^{-A}\) is consequently \(\ll (U/V)L^{C_5+2A}\), rather than the per-conductor \((Ud/V)\) times a log power.


There is also a second proof of the aggregate Hilbert-Schmidt estimate, directly incorporating the actual common \(n\) across conductors in a more strongly unbalanced range. If the same pair \(m,m'\) appears at two conductors \(d,d'\asymp D\), the associated allocations \(e,e'\) both divide \(|m-m'|/2\). Thus
\[
 (e,e')=\frac{ee'}{[e,e']}\gg U/(D^2 L^{2K+2C_s}),
\]
regardless of their distinct mask labels. This gcd divides \((n-n')/2\), since both corresponding \(u\)'s in the same \(m\)-row are multiples of it and \(m\) is coprime to it. If \(U/V\gg D^2 L^{2K+2C_s+O(1)}\), then \(n=n'\). Hence even across the whole conductor dyad the actual contributing \(n\) for a distinct pair is unique. For such a pair, by the allocation weight sum, its entry in \(G_\Sigma\) has absolute value at most \(L^{O(1)}\tau(mn+2)\): each contributing \(d\) divides \(mn+2\), and at fixed \(d,n\) the total absolute product over \(e\) is a log power. Multiplying this entrywise bound by the sum of absolute products bounding the same entry, then summing over \(m,m'\), yields
\[
 \begin{split}
 \|G_\Sigma\|_{\rm F}^2
 &\ll L^{O(1)}\sum_{m\ne m',\,n,e,d}
       \tau(mn+2)|W_{m,(e,n)}W_{m',(e,n)}|\\
 &\ll L^{O(K+C_s)}\sum_{v\asymp x}\tau(v)\tau(v+2)^2
 \ll x L^{C_6}.
 \end{split}
\]
In the last line the number of \(m'\) in each actual column is a log power, the sum over allocation weights at fixed \(m,n,d\) is a log power, and fixed divisor moments bound the final sum. This proof, suggested by the lead, does not need the ordinary-slot divisor bound above; it has the stronger range condition explicitly displayed.

We may keep the residue-constant removal of §6 without applying the actual-entry bound to the new compressed entries. Put
\[
 H_\Sigma=\sum_{d\asymp D}(I-C_d)G_{0,d}(I-C_d)=G_\Sigma-E_\Sigma .
\]
Here \(\operatorname{rank}E_\Sigma\le 2\sum_d\operatorname{rank}C_d\ll D^2\): each correction \(C_dG_{0,d}+G_{0,d}C_d-C_dG_{0,d}C_d\) has rank at most \(2\operatorname{rank}C_d\). The min-max principle for Hermitian matrices now bounds the rank of the positive spectral projection \(P_{\Sigma,+}\) of \(H_\Sigma\) above \(V L^{-A}\) by
\[
 \boxed{\quad\operatorname{rank}P_{\Sigma,+}
 \ll (U/V)L^{C_5+2A}+D^2 .\quad}                            \tag{7}
\]
Indeed restrict to the kernel of \(E_\Sigma\) and the orthogonal complement of the positive exceptional eigenspace of \(G_\Sigma\), of codimension at most that sum, where the Rayleigh upper bound is \(V L^{-A}\). In the unbalanced range \(U/V\ge x^\kappa\), \(D\le x^\theta\), \(2\theta<\kappa\), this is \((U/V)L^{O(K,A)}\) solely. It is a power-small dimension in the actual \(m\)-space. Alternatively one may bound the correction directly in Hilbert-Schmidt norm:
\[
 \|E_\Sigma\|_{\rm F}\le 3\sum_{d\asymp D}\|G_{0,d}\|\sqrt{\operatorname{rank}C_d}
       \ll V\sqrt D\,L^{C_1}.
\]
This is at most \(\sqrt{UV}L^{C_1}\) as soon as \(D\ll U/V\), in particular in the stronger cross-conductor common-\(n\) range just proved. It yields \(\|H_\Sigma\|_{\rm F}^2\ll UV L^{O(1)}\) directly and hence the same rank bound without the \(D^2\) term in this range. The eigenvectors of the summed compressed operator need not individually be orthogonal to all the distinct residue spaces \(C_d\); it is their **quadratic contribution** that has already had the residue-constant errors removed.

One has the exact identity \(\alpha^*H_\Sigma\alpha=\sum_d b_d^*\widetilde G_d b_d\), and the summed class-mean approximation error from §6 is \(O(UV L^{-A})\). Because \(\|H_\Sigma\|\ll V L^{C_1}\), the true aggregate off-diagonal upper bound is now
\[
 \sum_{d\asymp D}\alpha^*G_{0,d}\alpha
       \ll UV L^{-A}+V L^{C_1}\|P_{\Sigma,+}\alpha\|^2 .
\]
The original Cauchy aggregate (6) follows with its weighted sum of many projections replaced by the norm-square of this one single projection, built from the same entire arithmetic input. A sufficient residual target is \(\|P_{\Sigma,+}\alpha\|^2\ll U L^{-B}\) with the same parameter requirement \(B>C_1+C_p-K+2J\). In particular dimension and normalization no longer carry a positive conductor power in the regime just specified. The projection estimate on the real prime-discrepancy vector remains a new analytic question. Neither codegree sparsity nor the official GRH interval estimates prove that vector is independent of the exceptional eigenspace, and no such independence is assumed here.

