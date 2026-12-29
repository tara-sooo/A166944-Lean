# R72 supplement: simultaneous untrimmed rare-product character mixing, and the actual primitive-conductor residual

This note separates two mathematically different character questions: residue mixing of the proposed real history-tag product, and the Dirichlet characters in the actual one-prime AP extraction at that product modulus. A positive relative mixing result holds for the same factorable source simultaneously at many smaller conductors; it does not control the primitive conductors using its own polynomial-height product.

## 1. Relative mixing of a single untrimmed actual rare-tag convolution

Use the fixed slope-zero compensated G and its stated R55/R67 inputs; let \(v=\log X,H=\log v\). Fix \(j\ge2,\lambda>0\), and choose
\[
               \omega=\sqrt{\ell_j(H)},\quad z=H\omega,\quad
            K=\lfloor\beta v/z\rfloor,\quad 0<\beta<1\text{ fixed}.
\]
All iterlog functions are used only at sufficiently large heights and with fixed j. In particular \(\omega\to\infty,\ \ell_j(z)\sim\ell_j(H)\), and \(z/\ell_j(z)=o(H)\).

By R71's uniform **actual** small-power modulus extraction, applied at the child height \(e^z\), there is a fixed negative bracket \([-Bz/\ell_j(z),-b z/\ell_j(z)]\) with \(B>b>0\) and a sufficiently small fixed \(\kappa>0\) for which the following holds. Let \(\mathcal T_z\) be **all actual primes** \(q\in(e^z,2e^z]\), one fixed sign \(q=e\bmod6\), with G in this bracket. Use the positive weight \(w_q=e^{-\lambda G(q)}/q\). For every six-unit modulus \(m\le e^{\kappa z}\) and reduced residue \(r\bmod m\) with \((r-2e,m)=1\), that theorem, with its forced divisor equal to one and reindexing its fixed iterlog depth, gives
\[
 W_r:=\sum_{q\in\mathcal T_z,\ q=r(m)} w_q
       \ge \varphi(m)^{-1}\exp(c z/\ell_j(z)) .
\]
Indeed the actual tilted pressure of R71, after multiplication by \(q^{\lambda a_0-1}\asymp \exp((\lambda a_0-1)z)\), is precisely this reciprocal tilt. The forced \(G(g)\) term vanishes here. The supplied lower cohorts are all contained in the same full actual bracket \(\mathcal T_z\), independent of modulus. Their particular selections need not coincide. With \(W=\sum_{\mathcal T_z}w_q\), the pointwise bracket and PNT give \(W\ll \exp(\lambda B z/\ell_j(z))/z\). Normalize the **same** tag law \(\mu(q)=w_q/W\). It is independent of the modulus. Then, with a fixed constant \(C_1\),
\[
 \mu(r\bmod m)\ge \delta_z/\varphi(m)
             \quad ((r,m)=(r-2e,m)=1),\qquad
 \delta_z=\exp(-C_1 z/\ell_j(z))=v^{-o(1)} .
 \tag{1}
\]

Let \(R_m=\{r\bmod m:(r,m)=(r-2e,m)=1\}\). Its proportion among units is \(\prod_{\ell\mid m}(1-1/(\ell-1))\), bounded below by a fixed inverse power of \(\log\log(3m)\) by splitting the reciprocal divisor-prime sum at \((\log(3m))^2\) and using Mertens. Each nonprincipal multiplicative character modulo m has average on the uniform law of \(R_m\) at most \(1/3\) in absolute value. Indeed CRT factors the average by prime powers. At a prime power \(\ell^k\), if the character is nontrivial on the subgroup of units congruent to one modulo \(\ell\), its sum in every retained residue mod \(\ell\) is zero. Otherwise a nontrivial local component is a nonprincipal character mod \(\ell\): subtracting its one omitted nonzero class \(2e\) from the zero full sum gives an average of absolute value \(1/(\ell-2)\le1/3\). Principal local components give one. Thus by (1) the projected tag law contains the uniform \(R_m\) law with mass \(\delta_z |R_m|/\varphi(m)=v^{-o(1)}\), and for every nonprincipal character
\[
                        |\widehat\mu_m(\chi)|\le1-v^{-o(1)}
\]
where the contraction lower is uniform in \(m\le e^{\kappa z}\). This is a simultaneous spectral gap in the untrimmed source; no separate residue-class trimming or new per-modulus weight is used.

In the independent *proposed product* of K tag draws (not a model of actual prime-child independence), the unit residue law modulo m therefore has deviation from uniform bounded by \(\exp(-v^{1-o(1)})\) at each point by finite-group Fourier inversion, uniformly. The probability of repeated label is at most \(K^2\max_q\mu(q)\le\exp(-(1-o(1))z)\). Even after multiplication by \(\varphi(m)\le e^{\kappa z}\), it is smaller than every fixed inverse power of v. Thus the same relative uniformity to arbitrary fixed log precision holds for distinct products (conditioning on no repeated label). More explicitly for the untrimmed weights
\[
 f(q)=\mathbf1_{\mathcal T_z}(q)e^{-\lambda G(q)}/T,
 \quad T=\max_{q\in\mathcal T_z}e^{-\lambda G(q)},\qquad
 \lambda_d=f^{*K}(d)/K!,
\]
the proposed product probability proportional to \(\lambda_d/d\) satisfies simultaneously for every six-unit \(m\le e^{\kappa z}\), every unit s and every fixed \(J\):
\[
 \frac{\sum_{d=s\bmod m}\lambda_d/d}{\sum_d\lambda_d/d}
              =\frac{1+O_J(v^{-J})}{\varphi(m)}.                \tag{2}
\]
It also holds for the squarefree-restricted sums, but we do **not** claim triply factorable coefficients after that restriction. The original \(\lambda\) remains padded triply-factorable by R70. This result concerns the *source products* of actual labels; it is not a prime-birth estimate on those moduli.

This particular untrimmed spectral construction has a real price. The force of many small slots is \(K\log K\sim\beta v/\omega\), whereas \(K\log W\ll v/\ell_j(z)\). Its restored tilted reciprocal product mass \(W^K/K!\) is consequently at most \(\exp(-c v/\omega)\), a super-log but subpower loss, because \(\omega=o(\ell_j(z))\). It does not retain R67's positive tilted surplus. The larger-tag regime \(z=H^2\) that gives that surplus does not yield the strong Fourier contraction from the mere lower (1). No joint spectral and positive-pressure estimate is inferred on one source outside these checked ranges.

## 2. GRH removes the low-conductor part of actual AP discrepancy relatively

The actual extraction has a different character expansion. Let nonnegative weights \(\lambda_d\) be supported on the proposed source products with \(d\le X^{\beta'}\) for fixed \(\beta'<1\), prime factors from the stated bands, and six-unit d. For fixed \(a=\pm2\) put \(\mathcal W=\sum_d\lambda_d/\varphi(d)>0\). In the von Mangoldt sum on \(X<n\le2X\) write \(\psi_I(\chi)=\sum_{X<n\le2X}\Lambda(n)\chi(n)\). Orthogonality decomposes the actual weighted discrepancy with main \(X\mathcal W\) into primitive characters:
\[
 \sum_d\lambda_d\!\left(\sum_{\substack{X<n\le2X\\n=a(d)}}\Lambda(n)
                            -X/\varphi(d)\right)
     =\sum_{f>1} W_f E_f(a)+o(X\mathcal W),
 \quad W_f=\sum_{d:f\mid d}\lambda_d/\varphi(d),                 \tag{3}
\]
\[
 E_f(a)=\sum_{\chi\ {\rm primitive}\bmod f}
                           \overline{\chi(a)}\,\psi_I(\chi).
\]
For (3) GRH gives the principal error \(O(X^{1/2}L^{O(1)})\) per normalized weight. When replacing an induced character modulo d by its underlying primitive one, the only difference in its \(\Lambda\)-sum comes from powers of primes dividing d, totaling \(O(KL)\) for at most K distinct factors. Multiplying this by the number of characters and normalized weight costs \(O(KL\sum_d\lambda_d)=o(X\mathcal W)\), since \(\sum_d\lambda_d\le X^{\beta'}\mathcal W\) and K is at most a fixed power of L. Each primitive f dividing d gives exactly one induced character; the residue a is a unit throughout. These observations justify the relative error even if the normalized source mass is subpower small. The sign-corrected version is the difference of expansions for d and \(3d\), just as the main R72 note; each obeys the same estimates.

Fix \(0<\epsilon<1/2\). GRH bounds the entire part with conductor \(f\le F=X^{1/2-\epsilon}\), without assuming any cancellation of actual history tags:
\[
 \begin{split}
 \left|\sum_{1<f\le F} W_f E_f(a)\right|
 &\ll X^{1/2}L^{C_2}
      \sum_d\frac{\lambda_d}{\varphi(d)}
                   \sum_{\substack{1<f\le F\\f\mid d}}\varphi(f)\\
 &\ll X^{1-\epsilon+o(1)}\mathcal W .
 \end{split}                                                    \tag{4}
\]
Here the actual divisor count is at most \(2^K=X^{o(1)}\) for these product supports (with repeats, \(\prod(1+v_q(d))\le2^K\)), and \(\sum_{f\mid d,f\le F}\varphi(f)\le F\tau(d)\). Thus all low-conductor terms are genuinely paid **relative to the rare source mass**.

The omitted high-conductor sum in (3) now explicitly requires signed cancellation below \(X\mathcal W\), not an absolute fixed-log error. For the tag bands of §1, (2) is modulo \(m\le e^{\kappa z}\) with \(\kappa<1\); but a nontrivial direct conductor \(f\mid d\) already has a prime factor exceeding \(e^z\). Source residue mixing (2) does not even reach a one-tag such conductor. The low sector in (4) is paid by GRH directly, not by that mixing. For the R71 routing near-half support with growing K and each proper divisor \(\le\sqrt X\exp(-u/3)\), that proper-divisor bound need not fall below a **fixed** cutoff \(X^{1/2-\epsilon}\). Instead in the same GRH calculation choose the moving \(F=\sqrt X\exp(-u/3)\). Its relative error is \(\ll X\exp(-u/3+O(K+H))\mathcal W=o(X\mathcal W)\) before division by the main, because \(\tau(d)\le2^K,\ L^{C_2}=\exp(O(H))\), and the R71 parameters have \(u\gg K+H\) with the ratio tending to infinity. All proper divisors are then paid, while the full moduli exceed the cutoff. The remaining sum is precisely the full primitive-product conductor sector, agreeing with the proper-marginal obstruction of routing R71. For near-full d, every conductor above F uses a positive proportion of the tag log mass; its joint signed sum in (3) is not a one-factor character estimate.

Finally, an all-character root-count upper from GRH alone has the familiar square-root limitation even after retaining the rare weights. For support \(d\asymp D=X^\beta\), put \(C_0=\sum_d(\lambda_d/\varphi(d))\,\#\{\chi\bmod d:\operatorname{cond}(\chi)>F\}\le\sum_d\lambda_d\asymp D\mathcal W\). The corresponding squared absolute moment of the character values of \(\psi_I\) is bounded by \(X L^{O(1)} C_0\) by GRH. Absolute summation or Cauchy then has upper \(\ll X^{1/2} L^{O(1)}D\mathcal W\), not relative power cancellation when \(D>\sqrt X\). If \(C_0\asymp D\mathcal W\), paying the missing term just by Cauchy would require a squared-moment upper \(o(X^2\mathcal W/D)\), a factor \(X/D^2\) smaller than this GRH scale. This calculation is a limitation of that estimate, not a lower bound or impossibility theorem for other signed methods. In particular sparsity by itself cancels from this relative scale comparison. The new proofs in the main R72 manuscript pay true prime extraction for the inverse-log rare source; no high-primitive signed estimate or true deep rare-product prime parent lower is proved in this supplement.
