# R59: the actual soft-history Laplace mass, and what a fixed power upper transports

Let \(F=F_{23}\) on the real unit-of-six stopped prime forest, \(w_\lambda(n)=\exp(-\lambda F(n))\), \(\lambda>0\), and \(c=c_{23}>0\) the R55 slope. Put \(G(q)=F(q)-c\log q\). The weight is completely multiplicative on units of six; extend it by zero on the other integers when needed. We use the R55 paper second-moment bound
\[
 E_{\pi_u}G(q)^2\ll u(1+\log u)
 \tag{1}
\]
on actual prime dyads of log-height \(u\), including its stated external analytic dependencies. In the part explicitly conditioned on finite terminals we also use R55 Gaussian and positive. There is no hypothesis of twin infinitude anywhere below. R59's separately developed conditional weighted Ford upper is used only as the explicitly specified convergence input in §3, not asserted here.

## 1. Actual harmonic Laplace normalization, uniform at small \(\lambda\)

Unconditionally with respect to the size of the terminal set,
\[
 \boxed{\quad
 \sum_{q>3\ {\rm prime}}
 { |w_\lambda(q)-q^{-c\lambda}|\over q}
 \ll \sqrt{\lambda(1+\log(1/\lambda))}
 \quad(\lambda\to0^+).\quad} \tag{2}
\]
Indeed, the reciprocal mass of the dyad of log-height \(u\) is \(O(1/u)\). Write \(V=1/\lambda\). For \(u\le V\), the map \(z\mapsto e^{-\lambda z}\) is \(\lambda\)-Lipschitz on nonnegative arguments; by (1) its mean difference on the actual dyad is at most \(C\lambda\sqrt{u(1+\log u)}\). For \(u>V\), on \(F(q)\ge c\log q/2\) the same mean-value estimate gains the factor \(e^{-c\lambda u/2}\). The remaining event has actual reciprocal probability \(O((1+\log u)/u)\) by Chebyshev, on which the weight difference is bounded by 1. Summing over the log-height mesh \(\log 2\) gives
\[
 \begin{aligned}
 &\lambda\int_1^V \sqrt{(1+\log u)/u}\,du\\
 &\quad+\lambda \int_V^\infty e^{-c\lambda u/2}\sqrt{(1+\log u)/u}\,du
       +\int_V^\infty (1+\log u)u^{-2}\,du
 \ll\sqrt{\lambda(1+\log(1/\lambda))}.
 \end{aligned}
\]
Bounded initial dyads contribute \(O(\lambda)\). This proves (2) using no independence assumption about the arithmetic children.

Define the harmonic Dirichlet sum over units of six,
\[
 Z_\lambda(s)=\sum_{(n,6)=1}w_\lambda(n)n^{-s}.
\]
For \(s=1\) it converges, since (2) and \(\sum_q q^{-1-c\lambda}<\infty\) control the first Euler powers; higher powers converge uniformly by \(w_\lambda(q)\le1\). The logarithms of the Euler products for \(Z_\lambda(1)\) and \(\prod_{q>3}(1-q^{-1-c\lambda})^{-1}\) differ by the right side of (2), since the derivative of \(-\log(1-z)\) for \(0\le z\le1/5\) is bounded. Hence
\[
 \boxed{Z_\lambda(1)=(1+o(1))/(3c\lambda).} \tag{3}
\]
The constant \(1/3\) is \((1-1/2)(1-1/3)\); it is not a prime density approximation. More generally for every fixed \(a\ge0\) the same proof with the factor \(q^{-a\lambda}\le1\) gives
\[
 Z_\lambda(1+a\lambda)\sim {1\over 3(c+a)\lambda}. \tag{4}
\]

This controls the **whole** normalized law on positive units, not merely a reciprocal moment of selected primes. Under the probability proportional to \(w_\lambda(n)/n\) the prime exponents are independent geometric variables with parameters \(z_q=w_\lambda(q)/q\) by the actual convergent Euler product; under the reference probability proportional to \(n^{-1-c\lambda}\) the parameters are \(z'_q=q^{-1-c\lambda}\). For geometric laws of parameters \(0\le z,z'\le1/5\), total variation distance is at most \(C|z-z'|\) by termwise differentiation. The product measure coupling bound, first for finitely many primes and then in the limit (both total parameter sums converge), proves
\[
 d_{\rm TV}(\text{actual normalized harmonic law},
             \text{reference unit zeta law})
 \ll\sqrt{\lambda(1+\log(1/\lambda))}. \tag{5}
\]
This auxiliary probability independence is an identity for a completely multiplicative harmonic series, not an assertion that the actual prime-history children are independent. Both laws are on integers; no prime mask has been replaced.

It follows, for example, that under the actual law \(\lambda\log n\) converges in distribution to the exponential law of rate \(c\), by (4) and the Laplace transforms of the reference distribution. Also \(\lambda(F(n)-c\log n)\to0\) in probability. For the latter use the reference law:
\[
 E_{\rm ref}[\lambda |G(n)|]
 \le \lambda\sum_{q>3}{q^{-1-c\lambda}\over1-q^{-1-c\lambda}}|G(q)|
 \ll \sqrt{\lambda(1+\log(1/\lambda))}
\]
by (1) and the same dyadic sum; transfer the event of a large absolute difference using (5). Infinite terminal sets can cause a divergent first moment in other laws; this argument asserts convergence in probability, not convergence of every unbounded moment under the actual law.

## 2. The conditional power exponent is restricted by the real slope

Define the actual convergence abscissa in the inverse-Mellin direction by
\[
 b(\lambda)=\sup\{d\ge0:\sum_{q>3}w_\lambda(q)q^{-1+d}<\infty\}.
\]
By (2) the set contains 0 for every sufficiently small \(\lambda>0\), and consequently for every positive \(\lambda\) by monotonicity. Hölder shows the convergence region is convex in the \((\lambda,d)\) variables, so \(b(\lambda)\) is concave and nondecreasing. At \(\lambda=0\) take the natural boundary value 0. At every fixed \(\lambda>0\),
\[
 0\le b(\lambda)\le c\lambda. \tag{6}
\]
For \(d>c\lambda\), choose fixed \(\epsilon>0\) with \(\lambda(c+\epsilon)<d\). By (1) almost all actual primes in each large dyad satisfy \(F(q)\le(c+\epsilon)\log q\). Their reciprocal mass in the dyad is \(\gg 1/u\); their contribution to the series in (6) is \(\gg e^{(d-\lambda(c+\epsilon))u}/u\) and the series diverges. No conjectural large deviation law is needed.

Under finite terminals the R55 Gaussian theorem and the positive variance lower give an additional obstruction to a *pure* tangent-bound on the physical prime sum. There is a fixed \(a_0>0\) such that on a positive proportion of each large real prime dyad,
\[
 F(p)\le c\log p-a_0\sqrt{\log X}.
\]
The positive proportion under its reciprocal law transfers to a comparable actual count. Thus for every fixed \(\lambda>0\), under finite terminals,
\[
 \sum_{X<p\le2X}w_\lambda(p)
 \gg_\lambda {X^{1-c\lambda}\over\log X}
                        e^{a_0\lambda\sqrt{\log X}}. \tag{7}
\]
In particular any upper \(O_\lambda(X^{1-d_\lambda}(\log X)^C)\) needs \(d_\lambda<c\lambda\) (where \(C\) is fixed), not merely \(d_\lambda\le c\lambda\). This does not exclude the abscissa itself being \(c\lambda\) with divergence on its boundary. A positive but small \(d_\lambda<c\lambda\), as proposed in the separate Ford approach, is fully compatible with (6),(7). The Gaussian lower concerns deviations of order \(\sqrt{\log X}\), not the near-zero atom.

## 3. A true relative negative-Mellin transport from a single fixed positive power

Suppose one has proved, on these same prime weights, that for some fixed \(\lambda_0,d_0>0\)
\[
 C_0:=\sum_{q>3} w_{\lambda_0}(q)q^{-1+d_0}<\infty. \tag{8}
\]
For instance an actual fixed-\(\lambda_0\) power upper on prime sums with exponent \(>d_0\), such as the intended conditional Ford estimate, would imply (8) by dyadic summation. This section is conditional only on (8); it does not prove it. Concavity already gives \(b(\lambda)\ge (\lambda/\lambda_0)d_0\) for \(0<\lambda\le\lambda_0\). More precisely the positive-side normalization (3),(4) crosses to a negative-Mellin strip in the following sense:

For each fixed \(0\le b<d_0/\lambda_0\), as \(\lambda\to0^+\),
\[
 \boxed{ Z_\lambda(1-b\lambda)\sim {1\over3(c-b)\lambda}. } \tag{9}
\]
The normalized actual law with weights \(w_\lambda(n)n^{-1+b\lambda}\) is \(o(1)\) in total variation from the unit reference zeta law at \(1+(c-b)\lambda\). In particular \(c-b>0\) by (6).

To prove this without assuming any uniform constants in the separately proposed fixed-temperature bounds, put \(t=\lambda/\lambda_0\) and \(\rho=d_0/\lambda_0-b>0\). For \(R>0\), Hölder gives the genuine prime tail bound
\[
 \begin{aligned}
 \sum_{\log q>R/\lambda}\frac{w_\lambda(q)q^{b\lambda}}q
 &=\sum_{\log q>R/\lambda}\frac{(w_{\lambda_0}(q)q^{d_0})^t q^{-\rho\lambda}}q\\
 &\le C_0^t
 \left(\sum_{\log q>R/\lambda}q^{-1-\rho\lambda/(1-t)}\right)^{1-t}.
 \end{aligned}
\]
By ordinary prime Mertens upper estimates the inner sum is
\(O_\rho(\int_R^\infty e^{-\rho v/(1-t)}\,dv/v)\), tending uniformly to zero as \(R\to\infty\) with \(0<t\le1/2\). The reference \(q^{-(c-b)\lambda}\) has the same type of tail bound. On \(\log q\le R/\lambda\), multiply (2) by \(e^{bR}\); for each fixed \(R\) this error tends to zero. Taking first \(\lambda\to0\), then \(R\to\infty\), proves
\[
 \sum_{q>3}q^{-1+b\lambda}|w_\lambda(q)-q^{-c\lambda}|=o(1).
\]
For \(\lambda\) sufficiently small the Euler parameters are at most \(5^{-1+b\lambda}<1/2\), so the same logarithmic and geometric-product comparison as in §1 proves (9) and its total variation assertion. Thus a single honest fixed-power estimate really gives relative precision in a moving strip; a continuum of fixed-\(\lambda\) constants is not required.

Conversely, absent (8), the positive-side total variation (5) implies only the negative-Mellin *lower* (possibly infinite)
\[
 \liminf_{\lambda\to0^+}3\lambda Z_\lambda(1-b\lambda)
                \ge 1/(c-b) \quad (0\le b<c),
\]
and an infinite liminf when \(b\ge c\), by applying bounded truncations of \(e^{b\lambda\log n}\) and (3),(5). It does not supply uniform integrability or the upper in (9). The concave function \(b(\lambda)\) can have a positive initial slope strictly below \(c\) without violating any of (1)--(7),(9). For example these constraints alone permit \(b(\lambda)=d\lambda/(1+\lambda)\) for a constant \(0<d<c\); this is only an illustrative admissible curve, not a model of the actual histories. Identifying its actual slope or curvature requires new information about deviations from \(F\simeq c\log p\). Merely combining many fixed temperatures with (3) does not contradict finite/power-sparse terminals.

## 4. A moving soft selector at the R58 true low-tail precision

Put \(L=\log X,\,H=\log L\). The independently established R58 moving low-window upper with fixed large \(A\), \(K=\lfloor L/H^A\rfloor\), is
\[
 \#\{p\sim X :p\text{ prime},\,0\le F(p)\le K,\ p\notin E\}
       \ll_A X/(L^2 H^{A-C_*}).
\]
Choose the actual moving temperature \(\lambda=4H^{A+1}/L\), which tends to zero. Terminals give exactly 1, low false roots satisfy the stated upper, and on the other roots the weight is at most \(e^{-\lambda K}\le L^{-3}\) eventually. Therefore
\[
 \boxed{\sum_{X<p\le2X} w_\lambda(p)
       =|E\cap(X,2X]|+O_A(X/(L^2H^{A-C_*})).} \tag{10}
\]
This is another quantitative true soft mask, now with temperature tending to zero and near the inverse-height scale. On dyadic primes other than 23, \(F(p)=F(D(p))\) including terminal pairs, so the same weight is the completely multiplicative weight on the actual shifted integer in the two sign classes. It is not a new lower for the sum.

Check the actual range of Hughes [Theorem 7, (1.1)](https://arxiv.org/html/2612.15815v1#Thmtheorem7). At the above temperature, (2) and Mertens, together with the high-\(q\) good/bad bound in §1, imply
\[
 S_\lambda(X):=\sum_{q\le X,q>3} w_\lambda(q)/q
      =\log(1/\lambda)+O(1)
      =H-(A+1)\log H+O(1).
\]
Indeed \(\lambda L\to\infty\), so the reference harmonic sum above \(X\) is negligible, and (2) applies uniformly to the whole sum. The theorem's displayed log-weighted error is \(O(X L^{-1-\delta/2+\eta}\exp S_{\cal M})\) for a majorant \({\cal M}\ge |w_\lambda|\) with parameter \(\delta\), a fixed \(C\) in \({\cal M}\le d_C\), and a fixed discrepancy allowance \(E_0\) in its lower harmonic band condition. These are the stated hypotheses, not a presumed density based on the initial low primes. Necessarily
\[
 S_{\cal M}=\sum_{q\le X}{\cal M}(q)/q
 \ge S_\lambda(X),\qquad S_{\cal M}\ge\delta H-O_{C,E_0}(1).
\]
Thus \(S_{\cal M}-\delta H/2\ge S_\lambda(X)/2-O_{C,E_0}(1)\). Regardless of which admissible majorant is chosen with fixed constants, the **size of the furnished error bound**, even optimized over \(\delta\), is at least a constant times
\[
 X L^{-1/2+\eta} H^{-(A+1)/2}.
\]
This is in log-weighted prime units; dividing by \(L\) still leaves an error allowance much larger than \(X/(L^2H^B)\). This is not a lower bound on the actual error; it proves precisely why this existing uniform bound does not transfer a positive model main to (10). Allowing the theorem's prescribed constants to grow with \(X\) would not provide a justified uniform improvement. The two residue classes of the actual shift should still be imposed; even granting the theorem in each class the same error barrier holds. The unconditional whole-space TV result (5) is harmonic over integers and likewise is not a relative estimate for the real shifted-prime sum on its far tail. These are different populations.

For contrast, under finite terminals R55 proves every fixed even centered prime moment \(E_{\pi_u}|G|^{2m}=O_m(u^m)\). Bounded density ratios transfer this upper to the uniform prime dyad. Fix \(t\ge0\). For \(\lambda=tH/L\), split on \(|G(p)|\le L/H^2\); the complement costs \(O_m(H^{4m}/L^m)\). On the retained primes \(w_\lambda(p)=(1+o(1))L^{-ct}\) uniformly, since \(\lambda|G|\ll t/H\). Choosing \(m>ct+1\) gives the actual relative estimate
\[
 {1\over|P_X|}\sum_{p\in P_X} w_{tH/L}(p)
                              \sim L^{-ct} \quad\text{(finite terminals)}. \tag{11}
\]
The same relative estimate holds in the **actual unit integer dyad**, with no model needed. Under finite terminals, the reciprocal prime moment bounds and interpolation give \(\sum_{q\le2X}|G(q)|^j/q=O_j(L^{j/2})\) for every fixed \(j\ge1\). Expand the absolute upper \((\sum_{q^k\mid n}|G(q)|)^m\) for \(G(n)^m\), with the sum counting every prime-power divisor once. Group the \(m\) positions by equal primes. The actual integer divisor probability is \(O(1/d)\) for a least common multiple \(d\le2X\) (and zero above it). In a block of size \(j\), summing the powers costs at most
\[
 \sum_{k\ge1}(k^j-(k-1)^j)q^{-k}\ll_j1/q.
\]
The resulting finite partition sum is bounded by products of \(\sum |G(q)|^j/q\), so \(E_{A_X}|G(n)|^m=O_m(L^{m/2})\). Applying exactly the preceding deviation split proves (11) on \(A_X\) too. In fact (1) alone gives \(E_{A_X}|G(n)|^2\ll L H\) by this same argument, and hence on **both** actual populations (11) holds without finite terminals for \(ct<1\): the bad event costs \(O(H^5/L)=o(L^{-ct})\). The signed difference between the normalized prime and integer Laplace means is therefore \(o(L^{-ct})\) in these ranges (all fixed \(t\) under finite terminals). This is not a signed comparison of the exceptionally low part alone; for \(ct<1\) the typical weighted mass is already much larger than the terminal probability.

At the larger moving temperature in (10), use the event \(|G(p)|\le cL/2\) instead; there the weight is \(\exp(-\Omega(H^{A+1}))\), and the complement costs \(O_m(L^{-m})\). Thus both the actual prime mean in (10) and the unit integer mean at the same temperature are \(O_D(L^{-D})\) for every fixed \(D\) under finite terminals. This is consistent with a fixed positive-power upper and with the moving-selector estimate, not a contradiction. Neither a fixed-order moment bound nor its order-by-order limit justifies an exponential deviation estimate at a distance comparable to \(L\).

## 5. Curvature on the side where both positive and negative weights are genuinely integrable

One further strictly positive signed comparison follows from R55 Gaussian under finite terminals. The limiting reciprocal variance \(\sigma^2=\lim E_{\pi_u}G^2/u\) is positive by R55 positive. Let \(A_0\) be a fixed constant exceeding \(1+\sup_{q>3}|G(q)|/\log q\). On the common real line \(s=1+A_0\lambda\), define
\[
 {\cal L}_\pm(\lambda)=\log\prod_{q>3}
       (1-q^{-1-A_0\lambda}e^{\pm\lambda G(q)})^{-1},\qquad
 {\cal L}_0(\lambda)=\log\prod_{q>3}(1-q^{-1-A_0\lambda})^{-1}.
\]
All series converge by the chosen \(A_0\). The two signs cancel the centered first moment exactly. Using the fourth-moment bound \(E_{\pi_u}|G|^4\ll u^2\) in the Taylor remainder of \(2\cosh(\lambda G)-2\), the first Euler-power difference equals
\[
 \lambda^2\sum_q q^{-1-A_0\lambda}G(q)^2+O(\lambda^2).
\]
Indeed the remainder is bounded by \(C\lambda^4\sum_q q^{-1-(A_0-C_G)\lambda}G(q)^4\), where \(C_G=\sup|G(q)|/\log q<A_0\); the dyadic sum is \(O(\lambda^{-2})\). Higher Euler powers in the signed difference cost \(O(\lambda^2)\) by \(|G(q)|\le C_G\log q\) and convergence of the corresponding square-prime sums, using \(A_0>C_G\). Finally, the R55 variance asymptotic and reciprocal dyadic summation give \(\sum_q q^{-1-A_0\lambda}G(q)^2\sim\sigma^2/(A_0\lambda)\). Consequently
\[
 {\cal L}_+(\lambda)+{\cal L}_-(\lambda)-2{\cal L}_0(\lambda)
                      \sim {\sigma^2\over A_0}\lambda>0.
\]
This is a genuine harmonic log-Laplace curvature comparison on a common actual prime dictionary. It can also be applied unconditionally to a nontrivial fixed slope-zero contrast for which R55 Gaussian holds. It is on the convergent side \(s>1\), not a calculation of the critical line \(s=1-b(\lambda)\), nor of a signed two-population covariance. In particular such a positive curvature is already present under finite terminals. It does not force \(b(\lambda)>c\lambda\).

**Scope.** These results calibrate the physical soft prime weights harmonically and at moving temperatures. They give one actual relative transfer from a fixed-power upper to a moving negative-Mellin strip, and an explicit obstruction to the existing Hughes comparison at the true selector scale. They do not establish a conflicting real-prime weight lower at fixed temperature, do not rule out a power-sparse terminal set, and do not prove twin infinitude. The paper-level R55 analytic input is not claimed to have been independently rebuilt in Lean.
