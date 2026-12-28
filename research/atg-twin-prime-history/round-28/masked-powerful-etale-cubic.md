# The masked powerful pair is a simple branch of an étale cubic carrier

R28 paper calculation. This concerns the genuine two rows in the adaptive Type II construction, not arbitrary replacement endpoints. It gives an exact three-site local comparison and a specific obstruction to extracting an additional logarithmic saving from the powerful-pair discriminant. It is not a bound for the signed arithmetic core.

## 1. The cubic behind the two powerful values

Use the notation of [OpenAI #011, §5](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Prime-Predecessors-with-an-Even-Number-of-Prime-Factors-September-17-2026/build/sections/05-type-ii.tex) and the R27 adaptive mask:
\[
mn=2eh+1,\quad m'n=2eh'+1,\quad m'-m=2ek,\quad h'-h=kn,
\quad z=m'h,\quad z+k=mh'.
\]
Here \(e,m,m',n,h,h'>0\), \(k\ne0\), \(d>1\) squarefree with \((d,6)=1\), \(d\mid k\), and \(d\mid mn+2\). The two powerful values
\[
 A=m'^2h^3=z^3/m',\qquad A'=m^2h'^3=(z+k)^3/m
\]
satisfy the exact joint identity
\[
 \boxed{\quad
 4e^2(A'-A)/k=F(n),\qquad
 F(N)=(mm')^2N^3-3mm'N+(m+m').\quad}                 \tag{1}
\]
Indeed, expand \(m^2(m'N-1)^3-m'^2(mN-1)^3\); the quadratic term cancels, and the remaining polynomial is \((m'-m)F(N)\). In particular
\[
 \operatorname{disc}F=-27(mm')^4(m'-m)^2.             \tag{2}
\]
Both formulas are over the same rational input, without a new choice of roots or mark labels.

For every \(\ell\mid d\), the integers \(e,m,m',n,h,h'\) are \(\ell\)-units: \(mn\equiv-2\), \(2eh\equiv-3\), and \(m'\equiv m,\ h'\equiv h\pmod\ell\). The reduction is
\[
 F(N)\equiv m(mN-1)^2(mN+2)\pmod\ell.
\]
The actual masked branch is \(mN=-2\), a simple root with \(F'(N)\equiv9m^2\ne0\pmod\ell\). The other, double branch \(mN=1\) has \(h=0\pmod\ell\) and is excluded.

Consequently, with \(m,e,k\) fixed and unit conditions as above, in the actual masked class there is exactly one residue class modulo \(\ell^j\) satisfying \(v_\ell(F(N))\ge j\), for every \(j\ge1\). This is ordinary simple-root Hensel lifting, not a claim of equidistribution of the prime-weighted inputs. The auxiliary integrality condition \(mN\equiv1\pmod{2e}\), when soluble, is coprime to every \(\ell\mid d\), so it does not alter this CRT count. Under *uniform local sampling* conditional on the masked class, the additional exponent \(v_\ell(F)-1\) has tail \(\ell^{-j}\) at \(j\ge0\), and mean \(1/(\ell-1)\). Thus the expected additional logarithmic depth is \(\log\ell/(\ell-1)\), not a second mandatory contact. Its sum over \(\ell\mid d\) is \(O(\log\log(3d))\) (split at \(\log(3d)\), use the elementary prime harmonic bound below and \(\sum_{\ell\mid d}\log\ell=\log d\) above). For a single increasing prime conductor it even tends to zero. The actual analytic cores have not been shown to have that local distribution.

Equation (1), and the \(\ell\)-unit denominator \(4e^2\), recover the mandatory depth \(v_\ell(A'-A)\ge v_\ell(k)+1\). Any further depth is an additional condition on the same smooth root. In particular the discriminant in (2) must not be counted as another independent local condition on top of this.

## 2. The discriminant is a coordinate index, and an exact three-site reading

Set \(r=m'/m\) (this letter denotes the rational ratio only in this section), and take the single finite étale rational algebra
\[
 K=\mathbb Q[t]/(t^3-r),\qquad s=t+t^2.
\]
The three roots of \(F\) in a splitting field are \(-s_i/m'\), where \(s_i=t_i+t_i^2\) and \(t_i^3=r\). To check this, put \(a=mm'\) and \(S=aN\). The equation becomes \(S^3-3aS+a(m+m')=0\), and its Cardano expression is \(S=-mt-mt^2\). Here \(m'\ne m\) so the cubic has no repeated roots.

For \(\ell\mid d\), put \(R=\mathbb Z_{(\ell)}\). The algebra \(R[t]/(t^3-r)\) is étale: its basis discriminant is \(-27r^2\), an \(\ell\)-unit. In contrast the basis \(1,s,s^2\) has change-of-basis determinant \(1-r\), since
\[
 s=t+t^2,\qquad s^2=2r+rt+t^2.
\]
The apparent large discriminant therefore comes entirely from this index, squared in the discriminant formula. Scaling \(s\) by the unit \(-1/m'\) does not change its valuation. Modulo \(\ell\), the étale roots of \(t^3=1\) consist over the algebraic residue field of \(1,\zeta_3,\zeta_3^2\). The projection \(t\mapsto -s/m'\) maps the first to \(-2/m'\), whereas it maps the other two to \(1/m'\). Only the latter collide. The ramification suggested by (2) is not ramification of the étale algebra at the tested places.

There is a genuine common three-site tensor on this very algebra. Put \(w=m'n+t+t^2\), and define the trilinear tensor
\[
 T_w(a,b,c)=\operatorname{Tr}_{K/\mathbb Q}(wabc)
\]
in the fixed basis \(1,t,t^2\) at each of three fixed physical sites. Take any one number field containing a splitting field of \(t^3-r\) and evaluate this same tensor there, as permitted by the ATG local comparison. The trace form becomes the ternary diagonal copy with coefficients \(w_i=m'n+t_i+t_i^2\). At every place above \(\ell\mid d\) the change in each leg is integrally invertible, because the Vandermonde determinant on the three \(t_i\) is a unit. Exactly one coefficient (the component with \(t_i\equiv1\)) is a nonunit; on the other two components \(w_i\equiv-3\pmod\ell\). Moreover
\[
 \prod_i w_i=(m'/m^2)F(n).
\]
So the unique exceptional coefficient has normalized valuation \(v_\ell(F(n))\). Its two companions have valuation zero. No local relabeling of the tensor input is needed; the split basis calculation merely evaluates the same rational tensor.

Let \(W>0\) be the width of this fixed three-site direct-sum placement. Using the scalar and direct-sum rules of [*Simultaneous adelic comparison and arithmetic tensor geometry*, December 14, 2026](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Simultaneous-adelic-comparison-and-arithmetic-tensor-geometry-December-14-2026/build/main.tex) (the price definition, A3/A4), the exact local price is
\[
 \boxed{\quad P_{\ell,\lambda}(T_w)
 =W\log\big(2+\exp(-\lambda v_\ell(F(n))\log\ell/W)\big),\quad
 H(T_w)=W\log3.\quad}                                \tag{3}
\]
The displayed local formula means each place of the fixed splitting field above \(\ell\), with the valuation normalized on \(\mathbb Q\). \(F(n)\ne0\) on the genuine positive off-diagonal rows, by (1) and the monotonic sign of \(A'-A\) with \(k\). The derivative of the loss \(H-P\) at \(\lambda=0+\) is exactly \(v_\ell(F(n))\log\ell/3\), and for every \(\lambda>0\) that derivative times \(\lambda\) is an upper bound for the loss, by convexity of log-sum-exp. There is no additional \(2v_\ell(m'-m)\) term in (3).

This is an exact ATG three-site computation, not just a determinant test. It does not rule out other tensor configurations coupling many signed arithmetic rows. For the present one, the denominators are visible: the trace tensor has entries with denominators dividing \(m^2\) (in degrees at most eight only multiples of three survive the trace), so \(m^2 T_w\) is integral and has the same price at the mask primes, where \(m\) is a unit. In the genuine Type II dyads \(m'/m\asymp1\), its archimedean coefficient norm is \(O(m^2 m'n)\), with height \(2\log m+\log(m'n)+O(1)=O(\log x)\); there is a coefficient \(3m^2m'n\). The degree-three contact does not supply a cheap extra invariant from (2). Using the nonintegrally invertible \(s\)-basis instead must account for precisely the index \(1-r\), not treat it as an additional intrinsic contact.

## 3. Direct applicability of the cited powerful-progression inequality

Read [*The Erdős–Mollin–Walsh conjecture and gaps in powerful progressions*, December 14, 2026](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/The-Erdos-Mollin-Walsh-conjecture-and-gaps-in-powerful-progressions-December-14-2026/build/main.tex) at fixed commit \(\texttt{0364b3e06d1c3b91010358658966a9ae79491f15}\). Its theorem labelled A:progression (source lines 13015–13033) applies to coprime \(N>D_0>0\):
\[
 A_b\log N+A_0\log(W_*(N)/N)
 < C_2(N,D_0)+Y\log P(N)+\tfrac R2\log P(N^2-D_0^2)
                         +\tfrac{5R}6\log D_0 .
\]
Here \(P\) is the product of simple prime factors, \(b=\sqrt3\) or \(1+\sqrt{5/8}\), \(R=8b/3-1/b,\ Y=2-2/b,\ A_b=Y-R/6,\ A_0=A_{\sqrt3}\). The weight \(W_*(N)/N\) has exponent zero for multiplicity at most two, and \(3.09+1.801(j-3)\) for multiplicity \(j\ge3\). In particular it is at most \(N^{1.801}\). The left side is at most \(0.490\log N\) for either permitted band, whereas the explicit denominator term is at least \(3.367\log D_0\).

Orient the actual rows by \(k>0\), let \(g=\gcd(A,A')\), \(N=A/g,\ D_0=(A'-A)/g\). Use the adaptive allocation \(e\asymp U/(D_{\rm mask} L^{K+O(1)})\), \(d\asymp D_{\rm mask}\), \(k=d r_0\), \(1\le r_0\le L^{O(1)}\), \(m,m'\asymp U,\ h,h'\asymp x/e\), where \(L=\log x\). The notation \(r_0\) here is the integer shift quotient. Since \(A\mid z^3,\ A'\mid(z+k)^3\) and \(z\) is coprime to \(d\),
\[
 g\mid\gcd(z,z+k)^3,\qquad g\le |r_0|^3.
\]
Also \(A'/A=(m'/m)(1+k/z)^3\) and \(A'/A-1\ge2ek/m\gg L^{-O(1)}\); by the actual fixed dyadic allocations the ratio is bounded above. Hence when \(D_0<N\) as required by the theorem, \(\log D_0=\log N+O(\log L)\) and \(\log N\asymp\log x\). Even if the missing third term \(N-D_0\) and all other terms were powerful after reduction, the explicit denominator fee alone is much greater than the entire possible left side. The direct theorem is quantitatively vacuous in this range. If the gap is not smaller than \(A\), the required domain \(N>D_0>0\) already fails. Its stated gap result for three equally spaced powerful integers is not a theorem about these two values alone. The two row relation has no demonstrated third equally spaced powerful value.

This is also consistent with the cubic computation: the source's degree-twelve cover has genuine order-two ramification at neighbor targets, used for its jet estimates. The present forced double root lies in the excluded residue class \(mn=1\); its discriminant cost here is coordinate index, not a corresponding jet gain on the actual \(mn=-2\) branch. We invoke neither the external spectral theorem's proof nor a general no-go theorem.

## 4. Direct rational abc bound and remaining analytic requirement

Even accepting the stated effective rational abc theorem (December 11, 2026, Theorem A, same fixed commit), the natural triple is \(A/g+(A'-A)/g=A'/g\). For fixed \(\epsilon>0\), write \(k_d=\prod_{\ell\mid d}\ell^{v_\ell(k)}\ge d\). By the exact congruence, \(\operatorname{rad}((A'-A)/g)\le (A'-A)/(g k_d)\), because \(g\) is coprime to \(d\) and each tested valuation is at least \(v_\ell(k)+1\). Also \(\operatorname{rad}(AA'/g^2)\le z(z+k)\). Therefore the direct abc estimate beyond its fixed constant threshold gives only
\[
 k_d\ll_\epsilon z(z+k)\frac{A'-A}{A'}(A'/g)^{\epsilon/(1+\epsilon)}.
\]
On the actual scales \(z\asymp Ux/e\asymp xD_{\rm mask}L^{O(1)}\), this upper bound is far above \(k_d\le |k|\le D_{\rm mask}L^{O(1)}\); it does not imply an added log saving. No variable-epsilon assertion or uniformity beyond the quoted theorem is used.

**Conclusion.** The extra mask is one smooth condition after the original \(d\mid k\). Its discriminant and exact nonflat three-site price are understood on the same physical two-row relation. The uniform CRT lifting computation applies to these actual congruences, not as a distribution theorem for the allocated, signed Type II cores. A relative cancellation estimate on those cores after summing the original conductor classes remains necessary; the present cubic geometry and the cited direct progression/abc inequalities do not supply it.

