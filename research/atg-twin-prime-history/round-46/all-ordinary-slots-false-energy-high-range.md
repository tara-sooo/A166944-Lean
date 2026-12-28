# R46: all genuine ordinary slots free, and false-energy removal up to every fixed strict half-height

This extends R45. We assume **Dirichlet GRH** for the R31/R45 prime Mellin estimates and retain the entire actual #011 parity candidate, group integer and ordinary slot weights. The new argument allows every ordinary slot to be free, including the growing number of low bands and their overlaps with sieve moduli. It reaches every fixed strict factor exponent below \(1/2\), including nonbalanced high semiprime dyads. It does not prove the signed comparison on remaining true N-prime columns or a high-semiprime reference law.

Write \(p=2u+1=mn,\ N=2u+3\), \(X\asymp x,\ L=\log X,\ H=\log L\). Use the genuine \(A(u)\Psi(u/x)\), unsigned upper \(A_0\), and source harmonic factors \(H_Q,H_P\). Fix sufficiently large prime \(M\), primitive \(a\bmod M\) neither 2 nor 3, \(Q=6M,\ m_0=M-1\), \(C=\{p'>3:p'\equiv a\bmod M,\ p'\text{ prime}\}\), and class \(N\equiv1\bmod6,\ a\bmod M\). The nonnegative mask is \(J_\tau(N)F_C(N)\), \(\tau=(1-\xi)/(m_0+1)\), \(0<\xi<1/2\).
The real factor \(n\asymp V\) is prime in the dyad \(UV\asymp X\), with
\[
                     v_{\min}\le v=\log V/L\le1/2-\Delta,               \tag{1}
\]
where \(v_{\min},\Delta>0\) are fixed. The tested m rows are \(R=X^\sigma\)-rough, \(0<\sigma<v_{\min}\). The compatible source geometry puts all ordinary/group prime factors below R. This support also holds on true prime m in high semiprime dyads. The bound is for any bounded actual test with this support, not a claim that the lower-middle reference-proxy comparison has already been justified in the high range.

## 1. All-ordinary product law with modulus overlap

Free **all** ordered ordinary labels. There are \(K=r_0(j_x+1)=O(H)\), with fixed \(r_0\). Fix the complete actual group-supported \(R_g\), with its true \(W_1(R_g)\) weight; drop odd parity only for positive upper bounds. Write \(u=R_g t,\ Y=X/R_g\). Keep the source factorial normalization \(F_{\rm ord}=(r_0!)^{j_x+1}\). Put
\[
  \mathcal T=F_{\rm ord}^{-1}\sum_{\text{all ordered labels}}\Psi(R_g t/x),
  \qquad
  \mathcal T^{(q)}=F_{\rm ord}^{-1}
            \sum_{\text{same labels},\ (t,q)=1}\Psi(R_g t/x).
\]
In the main part restrict \(R_g\le X^b\) for fixed small \(b>0\), so \(Y\ge X^{1-b}\).
For every polynomial-height modulus q and unit class \(c\bmod q\), exact character orthogonality and GRH give
\[
 \boxed{\quad F_{\rm ord}^{-1}
   \sum_{\text{actual ordered labels},\ t\equiv c\ (q)}\Psi(R_g t/x)
       =\frac{\mathcal T^{(q)}}{\varphi(q)}+O(\sqrt Y\, X^{o(1)}).\quad}  \tag{2}
\]
The principal coprimality restriction is crucial: low ordinary primes may now lie in q.

Split the K prime intervals into dyads \(p_i\asymp P_i\), at most \((CL)^K=\exp(O(H^2))=X^{o(1)}\) boxes. Keep boxes meeting the support of the fixed smooth product function \(\Psi(R_g\prod p_i/x)\); in each, \(\prod P_i\asymp Y\) up to \(2^{O(K)}=L^{O(1)}\) factors. Mellin/Fourier inversion of this fixed function in the log of the product separates into prime phases \(p_i^{it'}\) and a scalar scale phase. The R31 log-sharp GRH prime character bound gives each nonprincipal polynomial \(O(\sqrt{P_i}L^C)\), uniformly on actual dyadic prime intervals, for polynomial heights and moduli. Even for the lowest ordinary slots it is a valid bound (possibly weaker than triviality there). Multiplying K such bounds gives \(O(\sqrt Y\exp(O(H^2)))\). The smooth Fourier tail beyond sufficiently large polynomial height is negligible by the trivial tuple count \(O(Y L^{O(1)})\) per box and rapid decay. Sum boxes, divide by \(F_{\rm ord}\), and use complete character orthogonality. This proves (2) uniformly, with no growing-order divisor moment or distinct-prime approximation.

There is also the **actual overlap estimate**
\[
 \mathcal T\ll YH_Q/L,\qquad
       0\le\mathcal T-\mathcal T^{(q)}\ll(YH_Q/L)L^{-19}
       \quad(q\le X^{C_2}\text{ fixed }C_2).                              \tag{3}
\]
For the first bound keep one actual Q0 prime slot free last. On fixing all other labels its allowed interval, if nonempty, is contained in a fixed-ratio interval of height \(\asymp Y/\prod_{i\ne i_0}p_i\) and logarithm \(\asymp L\). The elementary prime upper bound and summing the genuine reciprocals give \(O(YH_Q/(L V_{Q,0}))\). For a prime \(\ell\) in an ordinary band, bound the tuple mass with \(\ell\mid t\) by fixing \(\ell\) in one of that band's \(r_0\) labelled slots, leaving a *different* Q0 slot free last (exists even if \(\ell\in Q_0\)). The same argument gives \(O(YH_Q/(\ell L))\); the two omitted band harmonic masses are bounded above/below. This is a real union bound allowing repeats, not a conditional model probability after size localization. All ordinary primes are at least \(L^{20}\), and polynomial q has \(O(L)\) prime divisors. Therefore their reciprocal overlap sum is \(O(L^{-19})\), proving (3). The error here is relative to the **uniform upper** \(YH_Q/L\), not to a possibly tiny \(\mathcal T\).

The source group tail [#011 §04, Tail of the group part](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Prime-Predecessors-with-an-Even-Number-of-Prime-Factors-September-17-2026/build/sections/04-weights.tex) gives \(\sum_{R_g>X^b}W_1(R_g)/R_g\ll L^C e^{-bL^{3/5}}\). On candidate support it costs \(O_A(XH_QH_P L^{-A})\), even counting actual prime n incidences in (1) (at most \(O(1/v_{\min})\) per product). Removing that tail is legitimate for the positive upper and for tested energy via the same column bound below.

## 2. Real false least-prime pins and the summed sieve remainder

A false composite N on the mask has \(\Omega(N)\equiv1\bmod m_0\), hence at least \(m_0+1\) factors, and its actual least prime r is in C with \(X^\tau<r\le(2X+2)^{1/(m_0+1)}\). Pin such r and the actual prime n from the factor dyad. They are distinct since \(N-p=2\), both prime-to-Q. If either divides \(R_g\), discard the impossible incidence (p would be 1 or N would be 3 modulo the corresponding pin). Otherwise t lies in one reduced CRT class of modulus \(B_0=Qnr\). If r divides an ordinary label then that tuple is excluded by the units-class count (2); it is not assumed independent of the actual slot law.

On this progression the real integer affine values are
\[
                     m=(2R_g t+1)/n,\qquad b'=(2R_g t+3)/r .
\]
Their necessary true predicates are \(P^-(m)>R\), and C-support with \(P^-(b')>X^\tau\) (repeat r allowed). At primes \(\ell\le y=X^\zeta<R\), outside \(B_0 R_g\), their two bad roots in the t variable are \(-1/(2R_g),-3/(2R_g)\); distinct nonzero residues on \(\ell\ge5\). Exclude the m root always and the b' root if \(\ell\notin C\) or \(\ell\le X^\tau\). This is a genuine positive upper relaxation. Put \(\nu_\ell\in\{1,2\}\), \(g(\ell)=\nu_\ell/(\ell-1)\), extended squarefree multiplicatively just on these eligible primes.

For squarefree bad-root pin d supported there, the \(\nu(d)\) reduced classes (with the base class) give by (2)
\[
 \frac{\mathcal T^{(B_0d)}}{\varphi(B_0)}g(d)
                      +O(\nu(d)\sqrt Y X^{o(1)}).
\]
Even when d shares free ordinary labels this is the true distribution statement. Replacing \(\mathcal T^{(B_0d)}\) by \(\mathcal T\) via (3) incurs the **uniform absolute** input error
\[
   O\left(\frac{YH_Q}{\varphi(B_0)L}L^{-19}g(d)
                      +\nu(d)\sqrt Y X^{o(1)}\right).                   \tag{4}
\]
The bad roots are nonzero, so products divisible by a free-slot prime of d have no missing bad-root class; the principal coprimality correction has exactly this direction.

Choose fixed small \(b<\Delta/2\), and divisor-square support \(\mathfrak D=X^{\delta_s}\), \(\delta_s<\Delta/4\). Choose M sufficiently large that \(1/(m_0+1)<\Delta/4\). Then
\[
                     Qnr\mathfrak D\le\sqrt Y X^{-c_*}                  \tag{5}
\]
with a fixed margin over range (1), because \(Y\ge X^{1-b}\) and \(nr\le X^{1/2-\Delta+\Delta/4+o(1)}\). Choose \(y=X^\zeta\) sufficiently small relative to \(\delta_s\) and \(\sigma\), then M large enough that \(X^\tau<y\). Constants can be fixed after \(\Delta\) and geometry and before sufficiently large M.

Use an elementary dimension-at-most-two Selberg upper sieve with squarefree weights \(\lambda_d\) supported on \(d\le\sqrt{\mathfrak D}\), \(\lambda_1=1\). Its denominator is
\[
 G(\sqrt{\mathfrak D})=\sum_{d\le\sqrt{\mathfrak D}}\mu(d)^2
                             \prod_{\ell\mid d} \frac{g(\ell)}{1-g(\ell)}
\]
on eligible prime support. The full positive Euler measure has expected \(\log d\) equal to \(\sum g(\ell)\log\ell=O(\log y)\); choosing \(\zeta\) sufficiently small retains at least half the Euler mass below the denominator cutoff. Thus its main quadratic \(\sum_{d_1,d_2}\lambda_{d_1}\lambda_{d_2}g([d_1,d_2])=1/G(\sqrt{\mathfrak D})\) is \(O(\prod(1-g(\ell)))\). The explicit weights satisfy
\(|\lambda_d|\le\prod_{\ell\mid d}(1-g(\ell))^{-1}\ll L^2\) (the numerator \(G_d(\sqrt{\mathfrak D}/d)\) omits primes dividing d and is at most the denominator).

In particular we can pay the modulus dependence of the **principal** term of (2) through the whole square:
\[
 \sum_{d_1,d_2}|\lambda_{d_1}\lambda_{d_2}|g([d_1,d_2])
   \ll L^4\prod_{\ell\le y}(1+3g(\ell))\ll L^{10}.
\]
Here each squarefree lcm \(g'\) has at most \(3^{\omega(g')}\) decompositions and \(g(\ell)\le2/(\ell-1)\). The first error in (4) after summing is therefore \(O(YH_Q/(\varphi(B_0)L)\,L^{-9})\). The nonprincipal error is at most
\[
   \sqrt Y\,X^{o(1)}L^4
         \sum_{g'\le\mathfrak D}6^{\omega(g')}
                        \ll \sqrt Y\,\mathfrak D\,X^{o(1)},
\]
by \(\nu(g')\le2^{\omega(g')}\) and the fixed divisor moment. By (5) and \(H_Q\ge L^{-C}\) it is power-small relative to \(YH_Q/(\varphi(B_0)L^3)\). Both estimates refer to the same actual prime tuple measure.

The two-root Euler product is bounded above by the product of separate one-root products. The m exclusion gives \(O(L^{-1})\); the actual \(N/r\) restriction gives
\[
 O(L^{-1})\prod_{\substack{X^\tau<\ell\le y\\\ell\in C}}
                           (1-1/(\ell-1))^{-1}
             \ll L^{-1}(\zeta/\tau)^{1/m_0}\ll L^{-1}.
\]
The fixed C-class Mertens endpoint ratio gives a bounded factor uniformly for sufficiently large fixed M (the X threshold depends on M). The omitted primes of \(R_g\) cost \(1+o(1)\) by their minimum prime height and polynomial product height; n,r and Q factors are harmless. Using \(\mathcal T\ll YH_Q/L\) from (3), the actual upper for fixed true \(R_g,n,r\) is therefore
\[
                         \ll \frac{YH_Q}{\varphi(Q)nrL^3}.
\]
It keeps the original smooth cutoff and the original factorial normalization.

Sum the actual group weights via \(\sum W_1(R_g)/R_g=H_P\). The true prime n dyad has \(\sum_{n\asymp V}1/n\ll_{v_{\min}}1/L\); the narrow C-band for r has reciprocal mass \(\ll\xi/m_0+o_M(1)\) by R45. Adding the negligible trimmed tail yields the genuine false mask mass bound
\[
 \boxed{\quad
 \sum_{\substack{u:\,N\ {\rm false},\ {\rm true\ mask,\ class}\\
             n\asymp V\ {\rm prime},\ n\mid p,\ P^-(p/n)>R}}
        A_0(u)\Psi(u/x)
 \ll_{\rm geometry,\Delta,v_{\min}}
     (\xi/m_0+o_M(1))\frac{XH_QH_P}{\varphi(Q)L^4}.
      \quad}                                                             \tag{6}
\]
It counts actual n incidences, with possible overcount from other eligible r only on a nonnegative upper. Constants are uniform for sufficiently large fixed M with the X threshold chosen after M. This is the same natural false mass as R45, now extended to (1) using the whole true ordinary factorization rather than a fixed upper block.

## 3. Same false-mask tested energy in the strict high range

Keep \(d=1\), the actual physical allocation, true fixed-class AP grid and original column normalization \(c_{1,e}=B_e/e\). The false submatrix is the same physical mask restricted to false N. Its absolute entries summed over e,m,n are bounded by (6), using the exact source allocation branch partition per actual product and true n incidence. This upper dominates either split parity sign as well as the full nonnegative candidate. The tested row vector \(a_m\) is bounded on its real \(R\)-rough support; it may be the lower-middle signed rough proxy, or be supported on true prime m in the high semiprime dyads.

Only the **true row/column upper normalization** is used next, not the R32 triangle argument. For any fixed range (1) and a small positive physical slack, the low-band cutoff/pin budget and small sieve level can be chosen so that the m and n sieve intervals remain power-large. No claim is made that the previous triangle rank/analytic comparison applies when v is near \(1/2\).

For the false relative energy it is essential that the column constant be uniform as M is chosen large. The actual F_C restriction must be used as well as \(J_\tau\); using J alone could cost a factor \(1/\tau\). In the real R36 column sieve keep the m roughness and the macro residual h exclusion, and for the N-root exclude all non-C primes up to a small fixed power of the physical column interval, and C-primes up to \(X^\tau\). The roots are the same three genuinely distinct unit roots outside the previous slope/pin exceptions and Q. Its N Euler cost is \(O(L^{-1})(\zeta'/\tau)^{1/m_0}=O(L^{-1})\) uniformly via the class endpoint ratio, with \(\zeta'>0\) chosen from fixed height/pin margins first and M then large. The group-mask upper averaging and branch scalar \(B_e\) are unchanged. Thus the true class-normalized actual column bound for this full positive F_C gate (and its false subset), checked in R45, is uniform:
\[
                    \sum_m |W_c|\ll c_{1,e}\frac{UH_P}{\varphi(Q)L^3}.
\]
The corresponding row norm has the same class factor. Their constants can depend on the geometry and strict range (1) but not sufficiently large fixed M. Hence Cauchy inside each physical column gives
\[
 \begin{split}
 \sum_c c_{1,e}^{-1}\left|\sum_m a_m W_c^{\rm false}(m)\right|^2
 &\ll\frac{UH_P}{\varphi(Q)L^3}
                  \sum_{m,c}|W^{\rm false}_{m,c}|\\
 &\ll (\xi/m_0+o_M(1))\,\frac{U^2VH_QH_P^2}{\varphi(Q)^2 L^7}.
 \end{split}                                                             \tag{7}
\]
Here \(a_m\) is bounded and \(T_{*,Q}=UVH_QH_P^2/(\varphi(Q)^2 L^6)\) is the genuine \(k=3\) class-normalized scale. Thus (7) is \(O((\xi/m_0+o_M(1))UT_{*,Q}/L)\), the correct false tested energy at **arbitrarily small fixed relative accuracy** by choosing large M after the fixed geometry and strict ranges. The trimmed tail is paid by the same column upper and its positive superlog-small mass. Linear Cauchy costs the square root of this energy ratio. It is not a power saving as X grows at a fixed M.

We have used \(d=1\), the actual R45 hard positive gate, not an additional polynomial-height family of N divisor masks. All physical branch weights are on their original e,h,n, and no independently sampled factor replaces them; the free products in the upper counting argument were precisely the source's labelled actual slots.

## 4. Quantifier boundary and connection to true high mixed

Before the small sieve level and fixed margins the new exponent condition is
\[
                       v+1/(m_0+1)<(1-b)/2.
\]
For every fixed \(\Delta>0\), choose b and the level small and M large afterwards to obtain all \(v\le1/2-\Delta\) with v bounded below. Thus neither the earlier fixed-upper-slot product-height cap nor the lower-middle analytic reference-proxy range obstructs this **positive false-energy pruning**. This does not cover \(v=1/2\), or a shrinking strip near \(1/2\) at the same fixed M: balanced \(n\asymp\sqrt X\) already has the additional true r pin with \(nr>\sqrt X\), outside the individual GRH product AP scale. The remaining balanced strip needs its separate estimate.

In particular on every such nonbalanced high semiprime dyad with true prime m,n, all false N-composite terms under the positive cyclic mask are now removable at the natural false tested energy precision, by the real allocation comparison (7). The next mixed comparison can therefore be restricted to the actual **true N prime** support. This is a useful narrowing also if the chosen high-side signed test is not the original lower-middle one; (7) applies to bounded tests on the stated true row support. It does not transfer the high-range reference/model subtraction itself.

The surviving true N-prime mask is still jointly dependent on both determinant endpoint factorizations, as R45 explicitly identified. The all-ordinary tuple law (2) proves congruence distribution of the actual prime labels, not primality or relative Fourier correlations of their affine shifted neighbors. It does not replace the large-character-ratio or far graph comparison on those true-prime masked entries. No complete positive comparator, masked Type II theorem, or twin-prime infinitude is thereby proved.
