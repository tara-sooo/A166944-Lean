# The genuine two-ended critical-half response on a fixed shift

Write \(y=m+\epsilon,\ \epsilon=\pm2\) for both orientations of the same actual odd pairs \(x/2\le n\le x-2,\ n+2\). Use \(L=\log x,\ M=\Pi_2x/L^2,\ C(X,Y)=\sum X(m)Y(y)/M\) as in [R140](../round-140/critical-half-matched-squarefree-comparison.md). For fixed real polynomials \(b,c\) having at least a double zero at \(1/2\), set
\[
 W_b(m)=\mu^2(m)\sum_{d\mid m,\,d\le\sqrt m}\mu(d)
                        b(\log d/\log m).
\]
There is no cutoff on individual prime factors. Then
\[
                  C(W_b,W_c)=2\,b'(0)c'(0)+o(1).                 \tag{1}
\]
In particular this applies simultaneously to every fixed finite family including the R140 antisymmetric \(f\) and the symmetric quadratic \(g(t)=(1-2t)^2\). Both halves use their own true integer and moving square root. No prime-pair estimate, conjectural three-form distribution or pseudorandomness of an actual cofactor is used.

## Reaching both square roots at once

Put \(D=\sqrt x/L^B,\ B\) fixed and large below. Let \(R_b\) be the portion with \(D<d\le\sqrt m\), including the actual squarefree mask. For these divisors \(|b(\log d/\log m)|\ll_{b,B}(\log L/L)^{r_b}\), with \(r_b\ge2\) the vanishing order. We require an upper against the *other half weight*, not just unweighted integer counts.

For any odd \(d\) in this range, the pointwise Fourier representation of [the two-ended compactification, §2](r142-two-ended-half-kernel-model-and-absolute-compactification.md) and [Shiu's progression theorem](https://doi.org/10.1515/crll.1980.313.161) imply
\[
 \sum_{\substack{y\text{ in slab}\\y\equiv\epsilon\ (d)}} |W_c(y)|
                  \ll_c {x\over\phi(d)L}.                         \tag{2}
\]
Indeed the true residue class is reduced, the interval has length comparable to \(x\), and \(d\ll\sqrt x\), far within the modulus range. Apply the positive progression upper under the Fourier integral to squarefree multiplicative weights with prime values \(|1-\exp(iu\log p/L)|\). The true periodic mean gives a prime exponential \(\ll(2+|u|)^{4/\pi+\eta}\), uniformly; its proof, including low and high frequency ranges, is in the linked paper. The Fourier transform of the double-zero half polynomial decays as \((1+|u|)^{-3}\). Their product is integrable for small fixed \(\eta>0\); all Shiu growth constants are uniform. The same proof applies in the other orientation. The sum of \(1/\phi(d)\) over this boundary annulus is \(O_B(1+\log L)\), by the elementary totient harmonic estimate (or bounded dyadic means of \(d/\phi(d)\)). Thus \(R_bW_c\) and \(W_bR_c\) cost \(o(M)\) absolutely.

For \(R_bR_c\), keep the first boundary annulus and overcount the second divisor multiplicity by \(\mu^2(y)\tau(y)\). Shiu with prime value 2 gives \(\ll x L/\phi(d)\) instead of (2). Both boundary factors are retained, so the total is
\[
 \ll_{b,c,B} xL(1+\log L)(\log L/L)^{r_b+r_c}=o(M)
\]
even when both kernels are quadratic. This is why just bounding two unlocalized divisor moments at the square-root boundary would not suffice. Telescoping now reduces (1) to the product of the two sums truncated at \(D\), still with both literal squarefree masks.

## Principal arithmetic on the true odd pair

Expand each squarefree mask by \(\mu^2(m)=\sum_{a^2\mid m}\mu(a)\) with \(a\le L^C\) and likewise for \(y\). The number of integers divisible by an \(a^2\) with \(a>L^C\) is \(O(x/L^C)\), by summing \(O(x/a^2)\) up to \(\sqrt{x+2}\). Both truncated products and both tail errors are bounded in absolute value by a constant times a fixed divisor power on each endpoint. Cauchy–Schwarz and the ordinary fixed divisor moments (once more by Cauchy for the two shifted factors) give \(o(M)\) by taking \(C\) sufficiently large; e.g. \(C=1000\) suffices for the bound \(\tau(m)^2\tau(y)^2\).

For fixed half divisors \(d,e\le D\) and squarefree-mask indices \(a,b_0\le L^C\), odd \(m,y\) require all these indices to be odd. Write \(u=[d,a^2],\,v=[e,b_0^2]\). The number of admissible odd points in a subinterval \(J\) is \(|J|/(2uv)+O(1)\) if \((u,v)=1\), and zero otherwise: a common odd prime cannot divide their difference 2. With the two polynomial coefficients keep \(m,y=m+\epsilon\) in their logarithms, applying summation by parts to this count. The coefficient and its total variation on the slab are bounded uniformly in \(d,e\le D\). The total rounding cost is \(O_{b,c}(D^2L^{2C})=o(M)\) by the choice \(B>2C+10\). There is no independent assumption on two moduli in progressions to primes.

In the density main extend the two squarefree-mask indices to infinity. On one side \(\sum_{d\le D,\ d\ {\rm sf}}1/[d,a^2]\ll L\,\tau(a)/a^2\) for squarefree \(a\): split the part of \(d\) dividing \(a\), and the remaining reciprocals have harmonic size. Thus the absolute cost after the other side and both integrals is \(o(M)\), by increasing \(C\); the coprimality restriction only decreases this upper.

The resulting signed local density generating the two logarithmic half-divisor moments on the odd pairs is
\[
 \mathcal D(s,t)=\prod_{p>2}
 \left(1-\frac2{p^2}-(1-\tfrac1p)(p^{-1-s}+p^{-1-t})\right)
 =\zeta(1+s)^{-1}\zeta(1+t)^{-1}E(s,t).                         \tag{3}
\]
At an odd prime \(p\), the two distinct forbidden squarefull events each have density \(1/p^2\); exact exponent one at the first or the second end has local mass \((p-1)/p^2\), and the designated divisor cannot contain \(p\) on both ends. The two-variable quotient \(E\) has absolutely summable coefficients with a strictly positive moment in each variable. For example, with \(p^{\theta}\) per logarithmic index, \(0<\theta<1/3\), dividing the local factor by \((1-p^{-1-s})(1-p^{-1-t})\) cancels the first-order \(1/p\) terms, leaving total absolute nonconstant size \(O(p^{-2+2\theta})\); the constants \(1-2/p^2\) and the two omitted-prime-2 geometric factors are harmless. Evaluation gives
\[
 E(0,0)=4\prod_{p>2}{1-2/p\over(1-1/p)^2}=4\Pi_2 .
\]

For each pair of fixed logarithmic powers, the two *separate* partial cutoffs \(d,e\le D\) give the corresponding derivative of (3) at the origin with arbitrary inverse-log error. To see this, convolve the two one-variable reciprocal-zeta coefficients \(\mu(k)/k\) with those of \(E\); on each Euler index up to \(\sqrt D\) use the classical Möbius prime number theorem and partial summation for the remaining long cutoff. On the complementary Euler indices the positive-power coefficient moment absorbs the logarithmic moments and the truncated absolute harmonic sums. Thus all terms constant on either coordinate vanish in the principal moment. The mixed first-log moment equals \(4\Pi_2\) (the two minus signs cancel). The other cross-derivatives of the fixed polynomials have total degree at least three and contribute \(O_{b,c}(1/L^3)\) per unit slab length. Only now replace the remaining \(1/\log m\log y\) by \(1/L^2+O(1/L^3)\). The density of odd integers is \(1/2\); the total length of the two oriented slabs is \(x+O(1)\). This proves (1).

## Mixed responses and the limit of the comparison

The separately verified [positive-source calculations](symmetric-antisymmetric-actual-cross-moments.md) give, for the two normalized polynomials \(b_i=f,g\),
\[
 C(W_i,P)=2u_i+o(1),\quad C(W_i,A_j)=2u_i a_j+o(1),\quad
 C(W_i,W_j)=2u_i u_j+o(1),\qquad u_i=-b_i'(0).
\]
Here \(u_f=4158/1781,\ u_g=4,\ a_f=2\log2-3513/7124,\ a_g=2\). Let \(E_i=W_i-P-A_i\), \(q=C(P,P)=2T,\ s_i=C(P,A_i),\ b_{ij}=C(A_i,A_j)\). Expanding on the identical physical population gives
\[
 C(E_i,E_j)=q+s_i+s_j+b_{ij}
     +2u_i u_j-2u_i(1+a_j)-2u_j(1+a_i)+o(1).                 \tag{4}
\]
These signed forms at a **nonzero shift** are not nonnegative quadratic forms. In particular a zero leading term for \(C(W_f/u_f-W_g/u_g,W_j)\) is not a square-norm bound on either actual endpoint. The companion two-ended absolute result permits all these quantities to be restricted, with any prescribed small error, to fixed positive roughness and bounded degrees. The [independent model computation](r142-two-ended-half-kernel-model-and-absolute-compactification.md) also explains why this entire response matrix and the individual-prime or positive-semiprime columns can all coexist with \(PP=0,\,AA=o(M)\) in one nonliteral comparison. That model does not carry every extra true-shift condition. No new signed upper for R140, true same-parity lower, or implication between the two conjectures follows from (1)–(4).