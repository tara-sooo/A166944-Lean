# A one-dimensional defect in generalized von Mangoldt tests, on the fixed R143 ledger

Write \(L=\log x\), \(M=\Pi_2x/L^2\); count \(x/2\le n\le x-2\), \(n\) odd, **once**, \(y=n+2\), \(T=N_2(x)/M\). Keep the fixed degree-nine \(F=(61z^5-101z^7+42z^9)/2\) of [R143](../round-143/combined-product-critical-half.md). In particular \(F''(1)=1,\ F''(-1)=-1\). This note tests a candidate for paying the *same* \({\cal R}_{\ge5}\) of [R144](../round-144/README.md); it is not a replacement success criterion. No unknown shifted asymptotic is being asserted.

## An actual finite expansion

For integers \(i\ge1\) define
\[
  Z_i(m)=\mu^2(m)\sum_{d\mid m}\mu(d)
                  \left({\log(m/d)\over\log m}\right)^i,\quad m>1,\qquad
  Q_{ij}=M^{-1}\sum_n Z_i(n)Z_j(y).
\]
\(Z_1\) is **exactly** the prime indicator, since the squarefree mask removes higher prime powers. In particular \(Q_{11}=T\). When \(m\) is squarefree and has \(k\) prime factors with individual normalized log heights \(t_r\), expand \((\sum_{r\notin S}t_r)^i\) in monomials and sum \((-1)^{|S|}\) over excluded sets \(S\). Only monomials using every prime remain, with coefficient \(i!/\prod a_r!\), \(a_r\ge1,\sum a_r=i\). So \(0\le Z_i(m)\le1\), \(Z_i(m)=0\) for \(k>i\).

Let \(V_o,V_e\) be the **signed** R143 half-weight totals divided by \(M\) on odd and even \(\Omega(ny)\) respectively (including twins in the even total). Since \((n,y)=1\), the full antireflected divisor sum is \(2V_o\) after averaging. For each \(d\mid n,e\mid y\), put \(s=\log(n/d)/\log n,\ t=\log(y/e)/\log y\). In the combined full sum the argument of \(F\) equals \(s+t-1+O(1/(xL))\) uniformly, since the two actual logs differ by \(O(1/x)\). The resulting absolute total error before normalizing is \(O_F((xL)^{-1}\sum_{n}\tau(n)\tau(n+2))=o(M)\) by the elementary divisor second moment and Cauchy. Taylor-expand the true fixed polynomial; the terms constant in either variable vanish after one complete divisor sum. Hence **unconditionally** in the real pair:
\[
  2V_o=\sum_{\substack{i,j\ge1\\i+j\le9}} c_{ij}Q_{ij}+o(1),\qquad
  c_{ij}={F^{(i+j)}(-1)\over i!j!}.                                  \tag{1}
\]
The unconditional packed average [R143](../round-143/combined-product-critical-half.md) also gives \(V_e+V_o=1+o(1)\). From the elementary mixed derivative at \(s=t=1\),
\(\sum ij\,c_{ij}=F''(1)=1\), and \(c_{11}=-1\). Thus, without any independence assumption,
\[
        2V_e=T-\!\!\sum_{\substack{i+j\le9,\ i,j\ge1\\(i,j)\ne(1,1)}}
                         c_{ij}(Q_{ij}-ij)+o(1).                     \tag{2}
\]
The even **nontwin** total is \(V_e-T+o(1)\): the true twin weight is \(1+O_F(1/(xL))\), not an additional unit contribution. Equation (2) is not an upper/lower bound. Even if every displayed \(Q_{ij}\), except \(Q_{11}\), had its factorized limit \(ij\), it would give \(V_e=T/2+o(1)\), not \(T>0\).

## The parity control, for every fixed pair of positive orders

This is an all-orders check of a particular relaxation, not a claim about the fixed-shift distribution of generalized von Mangoldt functions in nature. Use exactly the matched-block base \(C_0\) and opposite-parity measure \(C^*\) of [R143, §1](../round-143/r143-combined-half-pure-parity-model-exact-accounts.md). For a single coordinate define the unweighted ordinary profile integral \(I_{k,i}\) of \(Z_i\) with density \(dt_1\cdots dt_{k-1}/(k!\prod t_r)\), \(\sum t_r=1\). The positive expansion above and the simplex beta integral give
\[
 I_{k,i}={i\over k!}[z^i](-\log(1-z))^k,\quad
 \sum_k I_{k,i}=i,\quad \sum_k(-1)^kI_{k,i}=-1_{\{i=1\}}.           \tag{3}
\]
The first and last coefficients follow from \(\exp(T_0)=(1-z)^{-1},\
\exp(-T_0)=1-z,\ T_0=-\log(1-z)\). All sums for a fixed order stop at \(k=i\). For \(k\le i\), the integrand \(Z_i/\prod t_r\) is a bounded polynomial on its simplex, so ordinary small slots have vanishing integral. The same absolute endpoint passage holds on the matched blocks: for a small-prime slot the factor \(\log p/L\) makes its reciprocal sum \(O(h)\) up to \(x^h\), with the other slots weighted by their logs and the largest one counted last by the ordinary prime upper. For fixed degree the largest is at least \(x^{1/(2i)}\) and contributes the block prime density factor; for the matched blocks of length \(x\exp(-L^{1/4})\) this upper is uniform, by the prime number theorem on the remaining prime interval. Repeats and gcd restrictions may be dropped in this nonnegative upper. For fixed \(h>0\) the ordinary finite simplices then have the [R143 block PNT normalization](../round-143/r143-combined-half-pure-parity-model-exact-accounts.md). This argument concerns only this control, not fresh joint true-shift estimates.

The parity multiplier on both high-rough coordinates is \(1-(-1)^{k+l}\); remove the omitted low slots as above, first at fixed \(h\) and then \(h\downarrow0\). The ordinary once-counted base mass is normalized to one. Consequently the *same* \(C^*\), not a different countercontrol per order, gives
\[
        Q_{ij}(C^*)\ \longrightarrow\ ij-1_{\{i=j=1\}}
             \quad\text{for every fixed }i,j\ge1.                   \tag{4}
\]
A useful interpretation: on these two-coordinate polynomial tests the difference from factorized ordinary moments is a rank-one array supported just at \((1,1)\). The negative-parity control matches every other fixed order even if all of them are imposed. It also satisfies the already checked combined mean and genuine low-atom gross inequalities while its high contribution equals \(403/30\), exceeding \(1.9016\). This is **not** a counterexample on actual adjacent integers or to all possible arithmetic estimates. In particular an actual *conditional* correlation on individual cofactor profiles or a natural-scale signed even/odd estimate is a different assertion. Substituting average-shift information or dropping the parity indicator from an almost-prime source is not that estimate.

## The R147 decision

Two trial directions were run against their explicit success tests. On the joint side, [R145](../round-145/README.md) proves the positive prime-scale cross-component supply under its stated external analytic hypotheses; no estimate in the opposite direction using the absence of every other terminal was obtained. [R146](../round-146/README.md) shows that its fixed-parent progression has negligible absolute weight in this exact direct residual, even if Collatz is false. On the direct side none of the true signed cofactor comparisons bounds the full \(\Omega(ny)\ge5\) sum below the target with a positive gap. The new moment check explains precisely why even the much stronger *hypothetical* family of unconditioned natural-scale averages above would not give that step. Extra allocation to the terminal/progression route stops at this gate; any remaining productive test must address the unchanged actual signed sum, not add new proxy scores.