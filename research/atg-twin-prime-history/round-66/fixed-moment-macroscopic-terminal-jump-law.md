# R66: fixed-moment macroscopic terminal-jump law on actual prime and unit populations

This is an independent alternative to moving terminal-cutoff/high-order moment arguments. Each moment order and each polynomial approximation is chosen **before** the height tends to infinity. It gives the full inherited terminal contribution on each population, at the natural \(1/\log X\) probability precision. It does not give an independent lower on the terminal supply.

Use the actual stopped R02 history, \(F=F_{23}\) the literal internal count, \(c=c_F>0\) its R55 slope, and \(G(n)=F(n)-c\log n\). The same proof works for a fixed scalar linear combination of R55 observables with bounded terminal rewards (we state the positive-slope case). The completely additive \(G\) satisfies \(|G(n)|\ll\log n\) on six-unit integers. Put \(u=\log X\), \(h=\log2\), \(P_X=(X,2X]\cap\mathbb P\), \(A_X=\{n\in(X,2X]:(n,6)=1\}\), with uniform probabilities \(P,A\). The genuine terminal roots \(E\) include both endpoints of each twin pair. Write \(t_X=|E\cap P_X|/|P_X|\ll1/u\). Let \(\pi_u\) be the reciprocal prime probability on \(I_u=P_X\), with \(Z_u=\sum_{p\in I_u}1/p=h/u+O(u^{-2})\). Paper inputs: [R55 transfer](https://github.com/tara-sooo/A166944-Lean/blob/59dbcdefcb1a9842aa96ca6865b46f3e6eb0f79a/research/atg-twin-prime-history/round-55/transfer.md), [R55 covariance](https://github.com/tara-sooo/A166944-Lean/blob/59dbcdefcb1a9842aa96ca6865b46f3e6eb0f79a/research/atg-twin-prime-history/round-55/covariance.md), [R55 variance](https://github.com/tara-sooo/A166944-Lean/blob/59dbcdefcb1a9842aa96ca6865b46f3e6eb0f79a/research/atg-twin-prime-history/round-55/variance-gap.md). Their marked-divisor transfer uses the stated Hughes input. No twin main term is assumed. Unlike invoking R55 Gaussian asymptotics beyond their bounded-terminal hypothesis, we extend the large-child proof at a different moment exponent.

## 1. Unconditional fixed absolute moments of order at least three

For each fixed integer \(m\ge3\) we claim
\[
 M_m(u):=E_{\pi_u}|G|^m\ll_m u^{m-1}. \tag{1}
\]
The same upper holds on the uniform prime and unit laws. R55 gives \(M_2(u)\ll u(1+\log u)\), not \(O(u)\) unconditionally.

Use the transfer note's §3 with \(k=m,\alpha=1-1/[100(m+1)]\), \(R=X\exp(-2u^\alpha)\), provisional constant \(M\ge1\) in its hypothesis (4) on all lower dyads, and exponent \(\lambda=m-1\). Its \(J(p)\) is the value \(G(q)\) of the single possible child \(q>R\) at a **nonterminal** root (zero if absent or terminal). At this exponent the bounded-terminal restriction there can be dropped:
\[
 E_{\pi_u}|J|^m\ll_m M u^{m-1-\xi_m},\qquad \xi_m>0\text{ fixed}. \tag{2}
\]
Indeed the only use of that restriction in the proof is when a terminal is reached after \(j\ge1\) consecutive short large-child edges. Their cofactors \(5\le b_i<B_0\asymp u^{100}\) and the \(j+2\) distinct prime forms in the last prime variable, including its actual terminal partner, give the normalized upper \(O_m(u^{-j-1}(1+\log u)^{C_m})\) after summing reciprocal cofactors, exactly as in transfer §3. The crude \(|G|^m\ll u^m\) costs at most \(O_m(u^{m-2}(1+\log u)^{C_m})\), a power saving from \(u^{m-1}\). The condition \(j\ge1\) is essential; the terminal root is not part of \(J\). A run of \(m\) short edges costs \(O_m((1+\log u)^{C_m})\) in this moment. The remaining estimates in that proof work unchanged: long-cofactor blocks cost \(M u^{\lambda-1}h_0/B_*\) per block, with \(O(u^\alpha)\) blocks, \(h_0=\lfloor\log u\rfloor\) and polylogarithmic-in-\(u\) harmonic short-prefix loss; the small-factor counts after a nonempty short prefix save \(u^{1-(j+1)\alpha}\). Both have fixed power savings; the cofactor errors \(O_m(\log u)\) do too. This verifies (2) with constants independent of \(M\).

Write \(T(p)=\sum_{q\le R,\ q\mid D(p)}G(q)\), counting each prime once. Then \(T=0\) at terminal roots for large \(X\). Transfer §4, including its bounded repeated-prime-copy \(m\)-moment, and (2) give
\[
 \|G\mathbf1_{p\notin E}-T\|_{L^m(\pi_u)}
       \ll_m (M u^{m-1-\xi_m})^{1/m}+O_m(1). \tag{3}
\]
To prove (1), induct over **all integers** \(m=3,4,\ldots\), not just even orders. Use \(|T|\le T_{\rm abs}=\sum_{q\le R,\ q\mid D(p)}|G(q)|\). Assume the lower-order bounds already hold. Put \(V_j^+(u)=\sum_{5\le q\le e^u}|G(q)|^j/q\). By reciprocal dyadic summation and Cauchy for \(j=1\), \(V_1^+\ll u^{1/2}(1+\log u)^{1/2}\), \(V_2^+\ll u(1+\log u)\), \(V_j^+\ll_j u^{j-1}\) for \(3\le j<m\). For order \(m\) the auxiliary induction \(M_m(v)\le M v^{m-1}\) on lower dyads gives
\[
 \sum_{q\le R}|G(q)|^m/q\le (1/(m-1)+o_m(1))M u^{m-1}. \tag{4}
\]
Use the mesh \(h\), harmonic masses \(h/v+O(v^{-2})\) there, and cover the last partial dyad below \(X\). All \(o_m(1)\) constants in this upper are independent of \(M\).

Expand \(T_{\rm abs}^{\,m}\) by set partitions of the \(m\) slots into equal-prime blocks. The single block uses (4) and transfer (1); replacing \(1/(q-1)\) by \(1/q\) costs \(O_m(1)\). For any other partition with block sizes \(j_1,\ldots,j_l\), \(l\ge2\), the product-\(\le R\) mixed main terms and their relative error bounds are at most \(\prod_i O(V_{j_i}^+)\). If \(l_1\) blocks have size one and \(l_2=l-l_1\) have larger size, their exponent of \(u\) is at most \(m-l_2-l_1/2\le m-3/2\), since \(m\ge3\) and \(l\ge2\). Thus all such mixed terms cost \(O_m(u^{m-3/2}(1+\log u)^{C_m})\). This works at \(m=3\) using only orders 1 and 2. For products exceeding \(R\), transfer (3) of §2 costs \(o_m(Mu^{m-1})\). Its harmonic sum is restricted to the tested \(q\le R\), so (4) suffices, with no current-dyad bound. The additive transfer errors are arbitrary inverse powers.

Hence \(E T_{\rm abs}^{\,m}\le (1/(m-1)+o_m(1))M u^{m-1}+O_m(u^{m-3/2}(1+\log u)^{C_m})\). Combine with (3) by the \(L^m\) triangle inequality on the nonterminal population. The coefficient stays strictly below one; the terminal **root** contribution is separately \(O_m(u^{m-1})\) by Brun's upper and \(|G|\ll u\). Fix a starting scale for the \(o_m(1)\) terms, then take \(M\) large enough for the terminal term and bounded initial range. Induction on successive dyads closes (1). No moment order varies with \(u\). Thus (2),(3) are valid with the established fixed constants.

The uniform prime absolute bound follows by bounded density ratios. For uniform units, expand the absolute moment directly: a distinct-factor tuple of product \(d\le2X\) has probability \(O(1/d)\) by interval counting (zero if product too large). The diagonal is \(O(V_m^+(u+\log2))=O(u^{m-1})\); mixed blocks have the same smaller exponents. Extra copies beyond the first have bounded \(m\)-moment by the convergent least-common-multiple series for powers \(q^j,j\ge2\), with interval counting in place of BT. Group each expanded term by the common prime and maximum exponent; the sum over each such prime of the polynomial in the exponent and \(\log q\), divided by \(q^\text{exponent}\), converges for exponents at least two. The triangle inequality restores the powers. This proves (1) on both actual populations, including order three.

## 2. All signed fixed moments, including the root term

For \(m\ge3\) put \(V_m(u)=\sum_{5\le q\le e^u}G(q)^m/q\), with signs. Reapply the expansion with the established absolute bounds. The mixed terms cost \(O_m(u^{m-3/2}(1+\log u)^{C_m}+u^{m-1-\tau_m})\) by the preceding calculations and transfer's true product-crossing estimate. The omitted single-label harmonic tail above \(R\) up to \(2X\) is \(O_m(u^{m-2+\alpha})\): \(O(u^\alpha)\) dyads each contribute \(O_m(u^{m-2})\). Changing \(1/(q-1)\) to \(1/q\) costs \(O_m(1)\). By (3) and Hölder, replacing the nonterminal truncated \(m\)-moment by the actual one costs \(O_m(u^{m-1-\xi_m/m})\) (decrease the saving if needed). Thus for some fixed \(\delta_m>0\),
\[
 E_{\pi_u}G(p)^m=V_m(u)+E_{\pi_u}[\mathbf1_E(p)G(p)^m]
                   +O_m(u^{m-1-\delta_m}). \tag{5}
\]
As in R55 variance, partially sum transfer §1 at the outer root against \(1/\log p\) rather than \(1/(p\log p)\) for uniform primes; nonnegative error uppers persist. This identifies the **same** harmonic diagonal, not just a comparable constant. On the units truncate the single-factor diagonal at \(R\); the relative interval-counting error is \(O(\exp(-u^\alpha))\) even after summing weighted tags. The tail above \(R\), mixed blocks, and extra-copy errors are covered as above (the last by Hölder and (1)). Therefore
\[
 \begin{aligned}
 E_P G^m&=V_m(u)+(-cu)^m t_X+O_m(u^{m-1-\delta_m}),\\
 E_A G^m&=V_m(u)+O_m(u^{m-1-\delta_m}). \tag{6}
 \end{aligned}
\]
At a genuine terminal \(G(p)=-c\log p+O(1)\); replacing it by \(-cu\) costs \(O_m(u^{m-1}t_X)=O_m(u^{m-2})\). R55 already proves these same two separate formulas at order two with error \(O(u^{1-\delta})\) and diagonal \(V_2(u)\). These are raw moments of the compensated \(G\), not an identification of means at \(O(1)\) precision.

## 3. The actual inherited-terminal measure

The same dyadic recurrence as in R55 covariance now identifies the leading term of \(V_m(u)\) for \(m\ge3\). Since \(V_m(u+h)-V_m(u)=Z_u E_{\pi_u}G^m\), divide (5) by the next log-height to obtain
\[
 \frac{V_m(u+h)}{u+h}-\frac{V_m(u)}u
  =(-c)^m\sum_{q\in E\cap I_u}\frac{(\log q)^{m-1}}q
       +O_m(u^{m-3-\delta_m}). \tag{7}
\]
Indeed the coefficient of \(V_m(u)\) in the recurrence is \((uZ_u-h)/(u(u+h))=O(u^{-3})\), costing \(O_m(u^{m-4})\) by (1). Dividing the terminal term by \(u+h\) changes \(G(q)^m/(u+h)\) to \((-c)^m(\log q)^{m-1}\) at \(O_m(u^{m-2})\) per terminal before its reciprocal weight; \(\sum_{q\in E\cap I_u}1/q\ll u^{-2}\). These are absorbed by taking \(0<\delta_m<1\). Sum on a grid starting in a bounded interval, uniformly over its translation. Since \(m\ge3\) the bounded initial constant is absorbed:
\[
 \boxed{\quad V_m(u)/u=(-c)^m\sum_{\substack{q\in E\\q\le X}}
                   \frac{(\log q)^{m-1}}q
                  +O_m(u^{m-2-\delta_m}).\quad} \tag{8}
\]
Define the positive finite measure on the macro-coordinate \(y\)
\[
 \mathcal R_u=\sum_{\substack{q\in E\\q\le X}}
       \frac{u^2}{q\log q}\,\delta_{-c\log q/u},
 \qquad Y(n)=G(n)/u .
\]
It may have large mass near zero. Its cubic absolute moment is uniformly bounded:
\(\int |y|^3d\mathcal R_u=c^3u^{-1}\sum_{q\in E,q\le X}(\log q)^2/q\ll1\)
by the ordinary terminal upper on dyads. Equations (6),(8) give on the two actual laws
\[
 \begin{aligned}
 u E_A Y^m &=\int y^m\,d\mathcal R_u+O_m(u^{-\delta_m}),\\
 u E_P Y^m &=\int y^m\,d\mathcal R_u
                  +ut_X(-c)^m+O_m(u^{-\delta_m}),\qquad m\ge3 .
 \tag{9}
 \end{aligned}
\]
On the terminal-root-excluded prime **subprobability** \(E_P[\mathbf1_{p\notin E}\cdot]\), not a newly normalized probability, the formula is just the first line. The cutoff \(q\le X\) in \(\mathcal R_u\) is exact; moving it by bounded log-height changes these macro moments by \(O_m(1/u)\).

## 4. Continuous and sharp macroscopic tails, and the characteristic series

All macro-coordinates lie in a fixed compact interval, by the pointwise log bound. For \(b(y)=y^3 k(y)\), \(k\) continuous on that interval, approximate \(k\) uniformly to error \(\varepsilon>0\) by a **fixed** polynomial. By (1) at \(m=3\) and the absolute cubic bound for \(\mathcal R_u\), all the scaled approximation errors are \(O(\varepsilon)\). Apply (9) to the finitely many fixed degrees; let first \(u\to\infty\), then \(\varepsilon\to0\). Thus
\[
 \boxed{\begin{aligned}
 u E_A b(Y) &=\int b\,d\mathcal R_u+o(1),\\
 u E_P b(Y) &=\int b\,d\mathcal R_u+u t_X b(-c)+o(1).
 \end{aligned}} \tag{10}
\]
In particular **every continuous test supported away from zero** is allowed. R55's order-two formula gives
\(u E_A Y^2=C_F+\int y^2 d\mathcal R_u+o(1)\)
and the analogous formula with \(ut_Xc^2\) on primes. Hence (10) extends to \(b(y)=b_2y^2+y^3 k(y)\) with the additional common term \(b_2 C_F\). This common ordinary quadratic term is not asserted to be separately positive in the infinite-terminal case.

Sharp thresholds away from zero are handled on the **two populations separately**. For fixed \(y_0<0\) and sufficiently small fixed \(\varepsilon>0\), the neighborhood \(|y-y_0|\le\varepsilon\) has reference mass \(O_{y_0,c}(\varepsilon+u^{-1})\): its relevant terminal log-heights are comparable to \(u\) and occupy \(O(\varepsilon u+1)\) dyads, each with \(\mathcal R_u\) mass \(O_{y_0,c}(u^{-1})\) by Brun. Continuous upper/lower approximations of the threshold, zero near the origin, squeeze (10) on the units and on the nonterminal prime subprobability (there is no root atom to cross the boundary). Passing from \(Y+c\) to \(F(n)/u\) changes the coordinate by \(O(u^{-1})\), harmless under the same bracketing. Restoring actual terminal roots exactly gives for every fixed \(0<a<c\), with \(\theta=1-a/c\),
\[
 \boxed{\begin{aligned}
 u\,\Pr_A(F(n)\le au)
    &=u^2\sum_{\substack{q\in E\\X^\theta\le q\le X}}
                       \frac1{q\log q}+o(1),\\
 u\,\Pr_P(F(p)\le au)
    &=u^2\sum_{\substack{q\in E\\X^\theta\le q\le X}}
                       \frac1{q\log q}+u t_X+o(1).
 \end{aligned}} \tag{11}
\]
For the actual nonnegative 23-count, terminal roots have \(F(p)=0\) exactly, so the bracketing of the nonterminal population at \(y_0=-c\) also gives (11) at \(a=0,\theta=1\). There is no assertion of uniformity for \(a\to c\), or relative precision for tails much smaller than \(1/u\). Signed weak convergence alone would not suffice for a sharp tail; the reference boundary control is used here.

For fixed real \(t\), write \(\varphi_i(t)=E_i e^{itY}\) for \(i=A,P\), and \(b_t(y)=e^{ity}-1-ity\). This has the quadratic-plus-cubic form with \(b_2=-t^2/2\). Thus
\[
 \begin{aligned}
 u(\varphi_A(t)-1-it E_A Y)
   &=-t^2 C_F/2+\int b_t\,d\mathcal R_u+o(1),\\
 u(\varphi_P(t)-1-it E_P Y)
   &=-t^2 C_F/2+\int b_t\,d\mathcal R_u
       +ut_X(e^{-itc}-1+itc)+o(1).
 \end{aligned} \tag{12}
\]
For any fixed compact \(t\)-range the errors here are uniform: the quadratic term is handled exactly, and after subtracting it the Taylor series divided by \(y^3\) has a uniform fixed-degree polynomial tail approximation on compact \((t,y)\). The mean term must remain explicit, since R55 does not identify it at \(O(1/u)\) normalized precision. Taking real parts eliminates it:
\[
 u(\Re\varphi_P(t)-\Re\varphi_A(t))
                    =ut_X(\cos(tc)-1)+o(1). \tag{13}
\]
This extends the signed variance identity at all fixed frequencies, with ordinary/inherited and root-terminal pieces separated. These statements hold directionwise for fixed linear combinations of a fixed list of actual statistics, not with a growing dimension or moment order.

## 5. Scope and finite-terminal alternative

The positive reference measure in (11) consists only of genuine prior terminal roots in the indicated polynomial-height range. Its weight \(u^2/(q\log q)\) comes from the fixed-moment recurrence, not a new model estimate for \(t_X\). A hypothetical finite terminal palette makes this sum empty for every fixed \(\theta>0\) at large enough \(X\). Equations (11),(13) are consistent with \(t_X=0\); fixed-cutoff Gaussian moments even imply that unconditioned macroscopic deviations decay faster than every fixed inverse power in this alternative. The calibration cannot force infinite terminal supply.

The improvement is actual \(o(1/u)\) calibration for macroscopic tests and the explicit inherited jump measure, without growing-order moment constants or moving-cutoff joint estimates. Neither the continuous-test proof nor the sharp-tail proof transfers to the thin two-shift prime carrier of R65 without its own relative signed comparison. This is a paper proof using the stated R55 inputs and the additional unrestricted-terminal induction of §1, not a new Lean claim or independent revalidation of Hughes.
