# A polynomial allocation slack in the original physical matrix

R32. The new observation is that the original **unseparated** smooth allocation does not require the residual column size to be only a fixed power of the logarithm. Choosing a small fixed polynomial slack makes the positive exceptional-rank improvement from the odd moment a power improvement in the wider triangle range. Only the physical Cauchy route is used below; it does not claim a polynomial-frequency version of the Fourier-separated proof of #011.

## 1. The same genuine weight, a different admissible allocation target

Put \(L=\log x\), \(UV\asymp x\), and keep the fixed weight, slots, parity, and group data of [#011, §05](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Prime-Predecessors-with-an-Even-Number-of-Prime-Factors-September-17-2026/build/sections/05-type-ii.tex). Fix \(D\le x^\theta\) and a sufficiently small fixed \(\epsilon>0\); take
\[
 S=x^\epsilon,\qquad E=U/(DS),\qquad D_*=DS.                 \tag{1}
\]
The same target serves all \(d\asymp D\) in this dyad. The source's allocation invariant only needs \(0<\log E\le\sum_{i=1}^N\log p_i\), where the sum is over available actual ordinary slots. This remains true when \(E\) is decreased as in (1), and \(E\) stays polynomially large. As in R27, delete the large group-prime part first, even after summation over the actual divisors of \(mn+2\). The original deletion bound and fixed divisor moments give arbitrary log-power saving. The entire group part and designated prime are still withheld in \(h\). The smooth branch weights for each tuple are nonnegative with total one, and every surviving branch has \(E L^{-C_s}\le e\le E\), \(u=eh=(mn-1)/2\), with the original fixed \(C_s\) independent of (1).

For clarity, no Fourier separation of these weights is necessary. Define \(W_{d;m,(e,n)}\) to be the sum of the actual branch contributions with **all** original slot coefficients, group/parity weight, and cutoff, at this exact \(m,e,n\), including \(d\mid mn+2\). Extend by zero on missing rows and columns. The branch partition and the original pointwise weight bound imply
\[
 \sum_e |W_{d;m,(e,n)}|\ll L^{C_A}.                           \tag{2}
\]
All constants in log powers here are fixed (the smooth allocation support and its original factorial normalizations have not changed). The original bilinear sum, apart from the deleted tail, is \(B_d=\sum_{e,n}\beta_n\sum_m\alpha_m W_{d;m,(e,n)}\). Thus direct Cauchy, with \(O(EV)\) column labels and \(|\beta_n|\le L^C\), gives exactly
\[
 (\sum_{d\asymp D}|B_d|)^2\ll (x/S)L^{C_p}
                       \sum_d\|W_d^*\bar\alpha\|_2^2.        \tag{3}
\]
Real weights permit dropping the conjugate; alternatively conjugate the vector in all subsequent formulae. The phases in a separated proof, in particular derivatives of cutoffs after the change of variables, have **not** been estimated on a polynomial range. They are not used in (3).

## 2. Uniform physical norms and the common-column uniqueness

Use the R32 notation \(G_d=W_dW_d^*-\operatorname{diag}(W_dW_d^*)\), \(G=\sum_d G_d\). A column has \(O(S L^{C_s})\) possible \(m\)'s, from the exact congruences modulo \(2ed\). For fixed \(m,d\), the possible \(n\)'s are one class mod \(d\), at most \(O(V/d)\). Equation (2), Schur's lemma, and the same R32 diagonal argument therefore give
\[
 \|G\|\ll VS L^{C_1},\qquad G\ge-\mu I,\quad
 \mu\ll VL^{C_\mu}.                                         \tag{4}
\]
For two distinct rows, even when their contributing divisors of \(mn+2\) differ, their witnessing allocated \(e,e'\) divide \(|m-m'|/2\) and each is \(\gg U/(DS L^{C_s})\). Hence
\[
 (e,e')\gg U/(D^2 S^2 L^{2C_s}).
\]
If this exceeds \(2V\), the common residue for \(n\) modulo \((e,e')\), forced by \(mn\equiv1\), is unique in the \(n\) dyad. This is the only common-\(n\) assertion needed. Consequently the R32 proof of the entry bound and Frobenius estimate goes through with \(S\) instead of \(L^K\):
\[
 |G_{mm'}|\ll L^{2C_A}\tau(mn+2),\qquad
 \|G\|_F^2\ll UV S L^{C_F}.                                 \tag{5}
\]
Indeed multiply the entry bound by the sum of absolute products yielding the entry; a fixed column contributes at most \(O(S L^{C_s})\) other rows. Sum the actual allocation using (2), and sum the remaining \(d\) choices by \(\tau(mn+2)\). The fixed divisor moments of \(\tau(v)\tau(v+2)^2\) finish the bound. No extra factor \(S\) is needed in the entry bound. The aggregate actual diagonal in (3) is \(\ll x L^{C_{\mathrm{diag}}}\), again by (2) and the divisor choices of \(v=mn\), independently of \(S\).

## 3. Triangle count at the larger slack

Assume the explicit fixed margins
\[
 V\ge x^{b_*},\qquad U\ge V^{3/2}D_*^{9/2}x^{c_0},
 \qquad \theta+\epsilon<b_*/300,                             \tag{6}
\]
where \(c_0>0\) is fixed and \(U,V\) obey the original fixed-power size ranges. These imply common-\(n\) uniqueness of §2. A three-edge trace has distinct vertices because the diagonal of \(G\) is zero. Keep all actual witnesses as in R30–31. Its shifts \(k_i=(m_{i+1}-m_i)/(2e_i)\) are bounded by \(D_* L^{C_s+O(1)}\), and \(h_i,h'_i\asymp V D_*\) up to fixed log powers. Thus the R31 nonzero-holonomy count, using the actual difference \(\Delta=\prod h_i-\prod h'_i\), applies with \(D_*\) as the upper height parameter:
\[
 |\Delta|\ll D_*^3V^2/U\,L^C,\qquad
 \#(\Delta\ne0)\ll V^5D_*^9/U\,x^{o(1)}.                    \tag{7}
\]
To recall the proof, choose the first product, the nonzero difference, ordered factorizations of both products and the three shifts; the linear closure then fixes the initial vertex uniquely. The bound relative to \(UV^2\) is \(V^3D_*^9/U^2\), power-small by (6).

For \(\Delta=0\), the actual matching table and closure polynomial have the same proof as R30 §§2–4. If all six sensitive factors are \(\le Y=x^{b_*/20}\), the recurrence for the insensitive factors gives at most \(xD_*^3Y^6x^{o(1)}\) vertex triples. Otherwise select a sensitive factor \(>Y\); the two factor-exponent groups have sizes one and two, so the closure polynomial cannot vanish identically. Fixing the other factors and shifts fixes this factor up to at most two choices. The initial vertex is in one class modulo \(2h_1\), with \(O(U/(VD_*)L^C)\) possibilities. The count is \(\ll UV^2D_*^5Y^{-1}L^C\). Both bounds have a fixed power margin relative to \(UV^2\) in (6). Multiplication by the entry weights costs only \(x^{o(1)}\) by (5). Thus
\[
 \boxed{|\operatorname{Tr}G^3|\ll UV^2 x^{-c_1}}             \tag{8}
\]
for a fixed \(c_1>0\). In exponent notation this includes \(v=\log V/L<2/5-9\theta/5\) with a fixed margin, by choosing \(\epsilon\) sufficiently small **after** the height subrange has been fixed. No growing-order trace is asserted.

## 4. Common compression and the positive exceptional-space bound

Keep the same class-constant projections \(C_d\) of R29 and their complements \(Q_d\). For \(H=\sum_d Q_dG_dQ_d=G-F\), their rank bounds and (4) imply
\[
 \|F\|_F\ll VS\sqrt D L^C,\qquad H\ge-\mu I,\qquad
 \|H\|\ll VS L^C.
\]
In (6), \(VD S/U\) is power-small, so the Hilbert-Schmidt bound \(\|H\|_F^2\ll UV S L^C\) follows from (5). The cubic trace correction is bounded by
\[
 C\|F\|_F(\|G\|+\|H\|)(\|G\|_F+\|H\|_F)
 \ll UV^2\sqrt{VD/U}\, S^{5/2}L^C .                          \tag{9}
\]
The square of its relative factor is \(VD S^5/U\). In (6) this is \(\ll V^{-1/2}D^{-7/2}S^{1/2}x^{-c_0}\), power-small since \(S\le x^{b_*/300}\). Thus (8) transfers to \(H\). Its negative eigenvalues have absolute value at most \(\mu\), so
\[
 \sum_{\lambda_i(H)>0}\lambda_i(H)^3
 \le |\operatorname{Tr}H^3|+\mu\|H\|_F^2
 \ll UV^2 S L^C .                                          \tag{10}
\]
At the correct physical Cauchy threshold \(t=VS L^{-A}\), let \(P_+\) denote the projection onto the eigenvalues \(>t\). Then
\[
 \boxed{\operatorname{rank}P_+\ll (U/V)x^{-2\epsilon}L^{3A+C}.} \tag{11}
\]
Unlike the earlier fixed-\(K\) statement this is a fixed power improvement from an odd moment in the larger triangle range. It is not an assertion of an even absolute moment of size (8).

For a genuine proxy with the R29/R31 individual class-discrepancy bound \(\|C_d\alpha\|_2^2\ll U L^{-B_0}\), class-removal errors are \(\ll UVS L^{C-B_0/2}\). Choose \(B_0\) after \(A\), just as in R32; it remains independent of the polynomial multiplier \(S\). With \(\|\alpha\|_2^2\ll U L^C\) and fixed bounded \(\beta\), (3)–(4) now imply (adjusting fixed exponents)
\[
 (\sum_d|B_d|)^2\ll 
   x^2 x^{-\epsilon}L^C+x^2L^{C-A}+xV L^C\|P_+\alpha\|_2^2.  \tag{12}
\]
The deleted original weight tail can still be included by choosing its arbitrary log accuracy after the desired bound. The unresolved sufficient additional estimate is again \(\|P_+\alpha\|_2^2\ll U L^{-B}\) for the necessary fixed B on this **same** actual proxy. Its required exponent does not deteriorate by a factor of \(S\). The proof cannot choose \(S\) so large that (11) is less than one: the common-column and triangle margins (6) precisely exclude that inference. Nor does an arbitrary small-rank subspace give this projection estimate for a specified signed sequence.

**Status:** a power-small rank improvement for a true unseparated physical comparison in the broad triangle range, preserving the actual allocation and all original factor weights, without extending the Fourier graph transfer theorem. It is a positive additional arithmetic spectral restriction, not the missing actual projection theorem, fixed-power second-neighbor comparison, or an independent twin prime lower bound.
