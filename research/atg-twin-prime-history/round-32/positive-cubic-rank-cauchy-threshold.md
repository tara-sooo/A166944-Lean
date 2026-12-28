# The odd triangle bound controls the positive exceptional spectrum at the actual Cauchy threshold

R32. This uses the very same pre-Fourier masked allocation matrix, and the widened \(k=3\) absolute triangle-product estimate of R31. It gives a stronger logarithmic exceptional-rank bound in a wider range. It does not turn an odd moment into an even spectral power saving.

## 1. Allocation constants and the actual matrix

Use the R27/R29 adaptive allocation from [#011, §5](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Prime-Predecessors-with-an-Even-Number-of-Prime-Factors-September-17-2026/build/sections/05-type-ii.tex). Fix the geometry and all bounded-weight constants first, and let \(L=\log x,\ UV\asymp x,\ d\asymp D\). The target is \(E=U/(D L^K)\) with actual \(e\) in \([E L^{-C_s},E]\), where \(C_s\) is fixed by the geometry, not by \(K\). All constants denoted below by \(C_p,C_A,C_F,C_1,C_\mu,C_{\rm diag}\) may depend on the fixed weight scheme and cutoffs, but their exponents are independent of \(K\). The parameter \(K\) is allowed to be an arbitrarily large fixed constant chosen after the desired logarithmic accuracy, not a function of \(x\).

Let \(W_d\) denote the actual masked pre-Fourier matrix with left label \(m\), right label \((e,n)\), and the actual allocation and cutoff weights, excluding \(\alpha_m\). As in R29, nonnegativity and the partition of the physical slot weight imply
\[
                      \sum_e |W_{d;m,(e,n)}|\le L^{C_A}
                                                               \tag{1}
\]
at a fixed genuine \(m,n,d\), with a harmless absolute constant. This is independent of the allocation target \(E\); the target changes how the same total slot weight is distributed. We do not presume the same bound for arbitrary separated Fourier coefficient arrays.

The actual column conditions \(mn\equiv1\bmod2e\) and \(mn\equiv-2\bmod d\) give one unit residue class modulo \(2ed\), and hence the number of possible \(m\)'s in a column is
\[
                          S\ll L^{K+C_s}.
\]
Each row has possible \(n\)'s in one residue class modulo \(d\), with \(\ll V/d\) choices since \(d\ll V\) in our ranges. Put
\[
 D_d=\operatorname{diag}(W_dW_d^*),\qquad
 G_d=W_dW_d^*-D_d,\qquad G_\Sigma=\sum_{d\asymp D}G_d .
\]
The row/column absolute sums of \(W_d\) are bounded respectively by \((V/d)L^{C_A}\) and \(L^{K+C_s+C_A}\), by (1) and the column count. Schur therefore gives
\[
 \|G_d\|\ll(V/d)L^{K+C_1},\qquad
 \|G_\Sigma\|\ll V L^{K+C_1},\qquad C_1=2C_A+C_s+O(1).
                                                               \tag{2}
\]
In contrast, the **diagonal is independent of \(K\) in its log exponent**, since
\[
 (D_d)_{mm}=\sum_{n,e}|W_{d;m,(e,n)}|^2
    \le\sum_n\left(\sum_e|W_{d;m,(e,n)}|\right)^2
                 \ll(V/d)L^{2C_A}.
\]
Consequently
\[
 \mu:=\sum_{d\asymp D}\|D_d\|\ll V L^{C_\mu},\qquad
             \lambda_{\min}(G_\Sigma)\ge-\mu               \tag{3}
\]
with \(C_\mu=2C_A+O(1)\), because the sum of \(W_dW_d^*\) is positive semidefinite. This lower bound, not an assumption about signs of individual entries, is crucial.

## 2. Explicit \(K\)-dependence of the squared Hilbert-Schmidt bound

In the widened unbalanced triangle range of R31, assume \(U\ge V^{3/2}D^{9/2}x^{\epsilon_0}\) for fixed positive \(\epsilon_0\), \(V\ge x^{b_*}\), \(D\le x^\theta\) with \(\theta\) chosen sufficiently small as there. In particular \(U/(D^2 V)\) exceeds a positive power of \(x\). R29's cross-conductor common-\(n\) proof therefore applies: for a fixed pair \(m\ne m'\), **all** actual columns at all \(d\asymp D\) contributing to that off-diagonal entry have the same \(n\). Let \(v=mn\) for that pair. Using (1) at each contributing \(d\),
\[
 |(G_\Sigma)_{mm'}|
 \le \sum_{d,e}|W_{d;m,(e,n)}W_{d;m',(e,n)}|
                   \ll L^{2C_A}\tau(v+2).
\]
Multiplying the latter bound by the preceding sum bounding the same entry, then summing, gives
\[
 \begin{split}
 \|G_\Sigma\|_{\rm F}^2
 &\ll L^{2C_A}\sum_{m\ne m',n,e,d}
              \tau(mn+2)|W_{d;m,(e,n)}W_{d;m',(e,n)}|\\
 &\ll L^{4C_A+K+C_s}\sum_{v\asymp x}\tau(v)\tau(v+2)^2
 \ll UV L^{K+C_F}. 
 \end{split}                                                \tag{4}
\]
For the middle inequality the sum over \(m'\) is at most the column count \(L^{K+C_s}\) times \(L^{C_A}\); the sum over \(e\) at fixed \(m,n,d\) is \(L^{C_A}\); the number of possible \(m,n\) at fixed \(v\) is at most \(\tau(v)\); the number of possible \(d\)'s is at most \(\tau(v+2)\). Fixed divisor moments bound the last sum by \(x\) times a fixed log power. This avoids putting an unnecessary \(L^{O(K)}\) bound on the pair codegree. In particular the coefficient of \(K\) in the exponent on the right of (4) is **one**.

The widened R31 three-edge count, including the nonzero-holonomy branch, proves
\[
                   |\operatorname{Tr}G_\Sigma^3|
                       \ll UV^2 x^{-c}                      \tag{5}
\]
for some fixed \(c>0\). It applies to the original proxy as well as the redesigned one at \(k=3\). For \(V=x^{v+o(1)}\), condition \(U\ge V^{3/2}D^{9/2}x^{\epsilon_0}\) means \(v<2/5-9\theta/5\) with a fixed margin. All power savings are for \(K\) fixed as \(x\to\infty\).

## 3. The same bound after actual residue-constant removal

Let \(C_d\) be the orthogonal projector onto the functions constant on the unit residue classes of the \(m\)-dyad modulo \(d\), and \(Q_d=I-C_d\). As always, nonunit rows can be extended by zero. Define the same common compressed operator as in R29:
\[
                    H_\Sigma=\sum_{d\asymp D}Q_dG_dQ_d
                              =G_\Sigma-E_\Sigma .
\]
The negative eigenvalue bound (3) is preserved **without a compression cost in its \(K\) exponent**:
\[
 H_\Sigma=\sum_d Q_d W_dW_d^* Q_d-\sum_d Q_dD_dQ_d
                         \ \ge -\mu I .
\]
Here each summand in the first sum is positive semidefinite. Similarly the operator bound (2) is preserved, by summing the compressed norms.

The earlier finite-rank correction has the more explicit Hilbert-Schmidt bound
\[
 \|E_\Sigma\|_{\rm F}
 \ll\sum_d\|G_d\|\sqrt{\operatorname{rank}C_d}
 \ll V\sqrt D\,L^{K+C_1}.
\]
Under the strict unbalanced height inequality, its squared norm is \(o(UV L^{K+C_F})\) for any fixed \(K\). Thus \(\|H_\Sigma\|_{\rm F}^2\ll UV L^{K+C_F}\), enlarging the fixed \(C_F\) by at most an absolute constant. To transfer the odd trace, telescope the difference of cubes and use cyclicity and the Hilbert-Schmidt inequality:
\[
 \begin{split}
 |\operatorname{Tr}H_\Sigma^3-\operatorname{Tr}G_\Sigma^3|
 &\le C\|E_\Sigma\|_{\rm F}(\|G_\Sigma\|+\|H_\Sigma\|)
                          (\|G_\Sigma\|_{\rm F}+\|H_\Sigma\|_{\rm F})\\
 &\ll UV^2\,\sqrt{VD/U}\,L^{(5/2)K+O(1)} .
 \end{split}
\]
The factor \(\sqrt{VD/U}\) is power-small. From (5) it follows, for a possibly smaller fixed \(c'>0\), that
\[
                  |\operatorname{Tr}H_\Sigma^3|
                           \ll UV^2 x^{-c'} .                \tag{6}
\]
This does not assert an absolute eigenvalue cubic moment bound.

## 4. The extra logarithmic rank saving at the right threshold

Let \((\lambda_i)\) be the real eigenvalues of \(H_\Sigma\). Negative eigenvalues are at least \(-\mu\), so the exact decomposition of the cubic trace, (3), (4), and (6) give
\[
 \begin{split}
 \sum_{\lambda_i>0}\lambda_i^3
 &=\operatorname{Tr}(H_\Sigma^3)+\sum_{\lambda_i<0}|\lambda_i|^3\\
 &\le |\operatorname{Tr}(H_\Sigma^3)|+
                              \mu\|H_\Sigma\|_{\rm F}^2\\
 &\ll UV^2 L^{K+C_F+C_\mu}.
 \end{split}                                                \tag{7}
\]
This is the legitimate positive spectral compensation; the negative cubic term has not been discarded or treated as small by (6). It precisely pays the \(K\)-independent negative denominator scale.

The relevant eigenvalue threshold for the original Cauchy normalization is larger than \(V L^{-A}\). For a chosen fixed accuracy exponent \(A\), take
\[
                              t=V L^{K-A}.
\]
Let \(P_{\rm bad}\) be the orthogonal projection onto eigenvalues of this same compressed aggregate strictly above \(t\). Dividing (7) by \(t^3\) gives
\[
 \boxed{\qquad \operatorname{rank}P_{\rm bad}
       \ll (U/V)L^{-2K+3A+C_F+C_\mu} .\qquad}                \tag{8}
\]
The squared Hilbert-Schmidt bound (4) alone at this threshold would give \((U/V)L^{-K+2A+C_F}\). Thus (8) has an extra inverse log-power \(L^{-K+A+C_\mu}\), with all exponents besides \(K,A\) fixed. This permits an arbitrarily large fixed log-power improvement in this widened region by choosing \(K\) sufficiently large. It is **not** an even-moment positive-power improvement and does not bound the spectrum at the much smaller threshold \(V L^{-A}\).

## 5. Actual Cauchy bound and the remaining projection criterion

The sequence \(\alpha\) is the original true-prime/rough-proxy difference, or the compatible redesigned proxy difference (if that path is used), with no changed value in the spectral estimate. Its coefficients are bounded, so \(\|\alpha\|_2^2\ll U\) suffices below. In fact the exact cellwise proxy coefficient \(c_K=N_I/N_{\rm rough}\) gives \(\sum_{\rm cell}\alpha_m^2=N_I(1-c_K)\le N_I\); since the true fixed-power rough indicator has count \(O_\epsilon(U/L)\) in this height range by the elementary upper sieve, one can also use \(\|\alpha\|_2^2\ll U/L\). An interval restriction cannot increase this sum when compared to its union of containing cells. We use only the weaker uniform \(O(U)\) bound.

To remove the class constants in the quadratic form, use the same relative GRH class-mean estimate of R29:
\[
 \|C_d\alpha\|_2^2\ll U L^{-B_0}
\]
for any needed fixed \(B_0\), after choosing the cell precision. By the per-\(d\) bound (2), the sum of the class-removal errors is bounded by
\[
 \ll UV L^{K+C_1-B_0/2}
\]
and is thus at most \(UV L^{K-A}\) if \(B_0>2(A+C_1)\), independently of \(K\). This use of the R29 GRH proxy estimates is the only extra analytic input in the class-removal step.

Since negative eigenvalues only help the quadratic upper bound,
\[
 \sum_d\alpha^*G_d\alpha
       \ll UV L^{K-A}
                +V L^{K+C_1}\|P_{\rm bad}\alpha\|_2^2.       \tag{9}
\]
The actual diagonal aggregate has \(\sum_d N_{{\rm diag},d}\ll xL^{C_{\rm diag}}\), with \(C_{\rm diag}\) independent of \(K\), as in R29 by (1) and fixed divisor moments. For the actual masked bilinear sums the original Cauchy estimate is
\[
 \left(\sum_{d\asymp D}|B_d|\right)^2
   \ll xL^{-K+C_p}
             \left[\sum_d N_{{\rm diag},d}
                         +\sum_d\alpha^*G_d\alpha\right].
\]
Combining it with (9),
\[
 \boxed{\quad
 \left(\sum_{d\asymp D}|B_d|\right)^2
 \ll x^2L^{-K+C_p+C_{\rm diag}}
     +x^2 L^{C_p-A}
     +xV L^{C_p+C_1}\|P_{\rm bad}\alpha\|_2^2 .\quad}        \tag{10}
\]
For desired bound \(xL^{-J}\), choose \(A>C_p+2J\), choose cell precision as just stated, and choose arbitrarily large fixed \(K>C_p+C_{\rm diag}+2J\) (and also large compared to \(A+C_F+C_\mu\) to improve (8)). A sufficient additional estimate on the same actual proxy is
\[
                  \|P_{\rm bad}\alpha\|_2^2\ll U L^{-B},
                       \qquad B>C_p+C_1+2J .                \tag{11}
\]
Importantly the required exponent \(B\) in (11) is independent of the chosen large fixed \(K\), whereas the rank bound (8) improves as \(K\) increases. This is a true benefit of tracking the allocation constants. But a small dimension, even with an arbitrarily large fixed inverse log power, does not by itself prove (11) for this actual signed sequence.

**Status.** The widened triangle theorem supplies an extra controllable log-power reduction of the positive exceptional subspace, through the rigorously compensated negative spectrum and the actual Cauchy threshold. This addresses some dyads beyond the fourth-trace power-saving range. It does not give an even spectral power saving there, nor the actual projection estimate or completed twin-prime proof.

