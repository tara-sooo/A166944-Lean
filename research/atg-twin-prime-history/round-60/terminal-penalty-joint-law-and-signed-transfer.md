# R60: high-terminal mass, uniform second moments, and the joint soft law

Keep the actual signed stopped forest of R55--59. Let \(F=F_{23}\), with its positive slope \(c\). Let \(E\) be the two endpoints of every genuine twin pair. For a cutoff \(Y\ge7\), put
\[
 T_Y=\{q\in E:\max(q,D(q))>Y\},\qquad
 B_Y(p)=\sum_{q\in T_Y}N_q(p)\log q,\qquad C_Y(p)=\log p-B_Y(p),
\]
where \(N_q\) is the literal terminal occurrence count, and extend additively on units of six. The cutoff includes or excludes each pair together. This is the high-terminal mass of R56's terminal-compensation note, not a new independently sampled measure.

We use R04, R54 and R55's paper moment arguments, including the stated external Hughes inputs, and R56's slope estimate (via R21/R28) \(0\le b_Y=c_{B_Y}\ll1/\log Y\). We keep that prior bound; no new improvement over its exponent is claimed here. Our new points are a moving-\(Y\) uniform signed second-moment comparison, a joint harmonic Laplace law with cumulants at positive terminal penalty, and a signed moving-weight transfer on the two actual dyad populations. These do not assume power-sparse terminals or establish an independent supply of them.

## 1. Uniform second moments with the true moving terminal reward

R56's literal path comparison gives \(0\le B_Y(p)\le C_0\log p\) with an absolute constant independent of \(Y\). At a nonterminal, \(B_Y(p)=B_Y(D(p))\) exactly. At a terminal both weights equal the respective root height \(\log p,\log D(p)\) if the pair is high, and both vanish otherwise. Hence the shift difference is \(O(1/p)\), uniformly in \(Y\) and both signs. In particular \(C_Y\) has the same uniform log bound and shift difference; on terminals it is zero on \(T_Y\) and at most \(\log Y\) on the rest. The last bound depends on \(Y\) and would not suffice to apply the fixed bounded-terminal high-moment proof uniformly in \(Y\).

Write \(U_Y=(F,B_Y)\), \(s_Y=(c,b_Y)\), and \(G_Y^*=U_Y-s_Y\log\), a centered additive vector (not the scalar compensated variable used below). Let
\[
 V_Y(u)=\sum_{5\le q\le e^u}{G_Y^*(q)G_Y^*(q)^T\over q},\qquad
 v_Y(q)=(-c,\mathbf1_{T_Y}(q)-b_Y)\quad(q\in E).
\]
On true terminal primes \(G_Y^*(q)=v_Y(q)\log q\) exactly. We prove that for some fixed \(\delta>0\), uniformly in all \(Y\ge7\),
\[
 \begin{split}
 E_{\pi_u}G_Y^*(p)&=O(u^{1/2-\delta}),\\
 \boxed{\ {V_Y(u)\over u}
 &=K_Y+\sum_{\substack{q\in E\\q\le e^u}}{\log q\over q}v_Y(q)v_Y(q)^T+O(u^{-\delta}),\ }\tag{1}
 \end{split}
\]
with \(\|K_Y\|_F\ll1\) uniformly. Consequently \(E_{\pi_u}\|G_Y^*(p)\|_2^2\ll u(1+\log u)\) uniformly. All these are actual reciprocal-prime expectations. The same mean and second-moment upper hold on the uniform prime dyad; the stronger two-population comparison is
\[
 \boxed{\quad
 \operatorname{Cov}_{P_X}U_Y-\operatorname{Cov}_{A_X}U_Y
 ={(\log X)^2\over |P_X|}
       \sum_{p\in E\cap P_X}v_Y(p)v_Y(p)^T
       +O((\log X)^{1-\delta}).\quad} \tag{2}
\]
Errors in (1),(2) are Frobenius norm, uniform in moving \(Y\), in dimension two.

For each proof fix the cutoff throughout the dyadic recurrence, keeping all constants uniform; the resulting bound can then be evaluated at a moving cutoff. Here are the details of the uniformity and the one addition to the original covariance computation. Consider scalar projections of \(U_Y\) with coefficients bounded by 2. Their pointwise log bound and shift defect have an absolute common constant. The R04 normal-order proof uses only this common constant in the Fourier cutoff, the model divisor bounds and the integral identity: its first-moment error \(O_\eta(u^{1/2+\eta})\) is uniform. The slope is uniformly bounded by the pointwise log bound, and linear in the projection. The R54 charge second-moment proof is likewise uniform: the middle-range error uses this uniform first-moment bound, the repeated prime-power terms and short cofactor estimates use only the log bound, and the induction's strict coefficient \((1+\epsilon)^{-1/2}\) and choice of the end-parameter \(a\) depend on the fixed \(\epsilon\), not on the observable. The initial compact dyad range is covered by the common pointwise bound. In particular R54 explicitly includes a prime terminal neighbour in its last-factor bound (\(b=1\)); its crude log-square cost \(O(u(1+\log u))\) there is \(o(u^{1+\epsilon})\). Thus no uniformly bounded value on terminals is used for this second-moment estimate. We have, uniformly, \(E_{\pi_u}|G|^2,V_G(u)\ll_\epsilon u^{1+\epsilon}\) for every scalar centered projection \(G\).

R55 transfer at \(k=2\), including its actual large-child bound for \(m=2\), applies under the same hypotheses: at this order it explicitly permits \(G=O(\log p)\), rather than bounded terminal values. In the R55 centered mean estimate the real terminal rows cost at most \(O(1)\), since they have probability \(O(1/u)\) and value \(O(u)\). The signed comparison with the harmonic mean, the relative and absolute marked error terms, and the summation backwards from the centered slope zero in R55 covariance §2 therefore yield the uniform \(O(u^{1/2-\delta})\) mean. The estimates for the harmonic signed mean and the mixed two-divisor terms in R55 covariance §3 are now uniform as well, choosing a new sufficiently small fixed \(\epsilon\). Exactly as there, the truncated distinct-divisor sum has second moment \(V_G(u)+O(u^{1-\delta})\), and its replacement on nonterminal rows is permitted by transfer §4. On a true terminal row the truncated sum is zero; the *actual* \(G(p)^2\) must now be retained, not replaced by the squared slope times \((\log p)^2\). Polarizing this finite set of scalar operations proves
\[
 E_{\pi_u}G_Y^*(p)G_Y^*(p)^T
       = V_Y(u)+E_{\pi_u}[\mathbf1_E(p)G_Y^*(p)G_Y^*(p)^T]
                         +O(u^{1-\delta}). \tag{3}
\]
The middle term is exact, with norm \(O(u)\) by the twin upper sieve. This is the only change to the moment expansion. It is essential when \(Y\) may lie inside or above the tested dyad.

Let \(h=\log2\) and \(Z_u=\sum_{e^u<p\le2e^u}1/p=h/u+O(u^{-2})\). The harmonic increment is exactly \(V_Y(u+h)-V_Y(u)=Z_u E_{\pi_u}G_Y^*(p)^{\otimes2}\). Substituting (3) in the normalized difference \(V_Y(u+h)/(u+h)-V_Y(u)/u\) gives, uniformly,
\[
 \sum_{e^u<p\le2e^u,\ p\in E}{\log p\over p}v_Y(p)v_Y(p)^T
                               +O(u^{-1-\delta}).
\]
For the terminal term this uses \((\log p)/(u+h)=1+O(1/u)\) and the ordinary upper bound \(\sum_{E\cap I_u}\log p/p=O(1/u)\). The \(V_Y\) coefficient error is \(O(u^{-3})\) times \(V_Y\). Summation proves (1); convergence on arbitrary grid translates and uniform boundedness of \(K_Y\) follow by the same bounded last-bin argument as R55 (variation of \(V_Y/u\) over one bin is \(O(u^{-1+\epsilon})\)). The stated dyadic second-moment upper follows by (3) and \(T_E(u)=O(1+\log u)\). The linear means of both full populations are \(s_Y u+O(u^{1/2-\delta})\).

To prove (2), use the outermost uniform prime conversion and actual unit-integer expansion in R55 variance-gap §§2--3. These use only the uniform centered harmonic estimates, the marked transfer, the true integer \(1/d+O(1/X)\) law, the product boundary and repeated factors, and keep precisely the terminal term in (3) at the prime root. Centering by each population's actual mean costs \(O(u^{1-\delta})\). Replacing \(G^*\) by \(U_Y\) changes covariance by \(O(\sqrt{u(1+\log u)}+1)\), since the logarithm of an actual dyad root varies by at most \(\log2\). These estimates remain uniform. Finally replacing the terminal \(\log p\) by \(u\) costs \(O(1)\). This gives (2) without postulating independent child labels or comparing the covariance of prime roots to a model.

### Vanishing integration constants on the high-terminal coordinates

For \(u_0=\log(Y-2)\) and \(Y\) large, \(B_Y(q)=0\) on every actual prime \(q\le e^{u_0}\), since all nonterminal descendants are smaller and every high terminal endpoint exceeds \(Y-2\). At \(u_0\), \((G_Y^*)_B=-b_Y\log q\). Using the already known R56 bound \(b_Y\ll1/\log Y\), and the \(F\) harmonic second-moment bound from R55,
\[
 (V_Y(u_0)/u_0)_{BB}\ll b_Y^2 u_0\ll1/u_0,\qquad
 |(V_Y(u_0)/u_0)_{FB}|\ll b_Y\sqrt{u_0(1+\log u_0)}
                  \ll\sqrt{(1+\log u_0)/u_0}.
\]
All the terminal terms up to \(e^{u_0}\) have second component \(-b_Y\). Their \(BB\) and \(FB\) entries are \(O(b_Y^2(1+\log u_0))\) and \(O(b_Y(1+\log u_0))\), respectively. Thus (1) at this starting height gives
\[
 |(K_Y)_{BB}|+|(K_Y)_{FB}|\ll (\log Y)^{-\delta} \tag{4}
\]
after decreasing the same positive fixed saving. For \(u\ge u_0\), (1) therefore isolates the high-terminal weighted reciprocal sums with an error tending to zero as the cutoff grows, e.g.
\[
 {V_{Y,BB}(u)\over u}
   =(1-b_Y)^2\sum_{\substack{q\in T_Y\\q\le e^u}}{\log q\over q}
       +b_Y^2\sum_{\substack{q\in E\setminus T_Y\\q\le e^u}}{\log q\over q}
       +O((\log Y)^{-\delta}+u^{-\delta}).
\]
The corresponding cross coefficient on the high-terminal sum is \(-c(1-b_Y)\). These are actual signed second-moment decompositions. They sharpen the separation of high-terminal contributions, not the lower on them. The earlier \(b_Y\asymp\) reciprocal-tail comparison of R56 remains a separate first-moment result; (1) also supplies a uniform-in-\(Y\) dyadic mean rate.

## 2. The joint high-terminal-penalized harmonic law

Fix \(r\ge0\). The two-dimensional pressure ray has weights
\[
 w_{\lambda,r,Y}(n)=\exp(-\lambda F(n)-r\lambda B_Y(n)),\qquad
 a_{r,Y}=c+r b_Y\ge c>0.
\]
Here \(\lambda\to0^+\) and \(r\) is fixed. The proof of R59 (2) applies to the nonnegative scalar \(F+r B_Y\), with the **uniform** second moment from §1. We obtain
\[
 \sum_{q>3}{|w_{\lambda,r,Y}(q)-q^{-\lambda a_{r,Y}}|\over q}
          \ll_r\sqrt{\lambda(1+\log(1/\lambda))}, \tag{5}
\]
uniformly for arbitrary \(Y\), including a moving cutoff. Both slopes \(a_{r,Y}\) and pointwise bounds range in fixed compact intervals (for fixed \(r\)). The Euler product and geometric coupling in R59 consequently give
\[
 \sum_{(n,6)=1}{w_{\lambda,r,Y}(n)\over n}
       ={1+O_r(\sqrt{\lambda(1+\log(1/\lambda))})\over
                                             3\lambda(c+r b_Y)}. \tag{6}
\]
The normalized law is within \(O_r(\sqrt{\lambda(1+\log(1/\lambda))})\) total variation of the unit zeta law proportional to \(n^{-1-\lambda(c+r b_Y)}\). In that reference law the two centered additive deviations, multiplied by \(\lambda\), have absolute expectations \(O_r(\sqrt{\lambda(1+\log(1/\lambda))})\), by the uniform estimate in §1 and geometric summation exactly as in R59. Therefore under the actual normalized law
\[
 \lambda(F-c\log n),\quad \lambda(B_Y-b_Y\log n)\longrightarrow0
             \quad\text{in probability, uniformly in }Y. \tag{7}
\]
For fixed \(Y\), the joint limit of \(\lambda(\log n,F,B_Y)\) is \((Z,cZ,b_Y Z)\) with \(Z\) exponential of rate \(c+r b_Y\). For \(Y\to\infty\) the rate is \(c+o(1)\), and the third component tends to zero in probability, by the earlier R56 \(b_Y\) bound.

In particular removing the penalty along this moving ray changes the **normalized harmonic law** and its mass by at most \(O_r(b_Y+\sqrt{\lambda(1+\log(1/\lambda))})\) in relative size or total variation. For the law assertion compare the two reference products: the total variation is bounded by the sum of their prime-geometric parameter differences, at most \(C_r\lambda b_Y\sum_q q^{-1-c\lambda}\log q\ll_r b_Y\). The mass assertion follows directly from (6). This is a positive uniform moving-penalty transfer on the actual harmonic measure. It does not remove the penalty from a fixed-\(\lambda\) inverse-Mellin exponent. In fact at a fixed positive penalty, unpenalizing through \(Y\to\infty\) replaces the discounted boundary by the actual terminal subset below \(Y\). Uniform convergence of a prime series at any fixed \(s<1\) in this limit would already require the corresponding terminal \(s\)-summability. No such uniform conclusion follows from (5),(6).

### Actual joint cumulants at positive penalty, fixed \(Y\)

For this paragraph take any fixed sufficiently large \(Y\) (so \(b_Y<1/2\)) and fixed \(r>0\). Put \(a_Y=c/(1-b_Y)>0\) and the scalar compensated variable
\(G_Y= F-a_Y C_Y=F+a_Y B_Y-a_Y\log\).
It has slope zero and bounded terminal values for this fixed \(Y\), so R55 Gaussian's all fixed moment bounds apply unconditionally on the size of \(E\). By \(F,B_Y\ge0\),
\[
 F+r B_Y\ \ge\ \min(1,r/a_Y)(F+a_Y B_Y)
             =\min(r,a_Y)\log q+\min(1,r/a_Y)G_Y(q).
\]
Thus the actual reciprocal-prime probability that \(F(q)+rB_Y(q)\) is below half the displayed positive log slope \(\min(r,a_Y)\) is \(O_{Y,r,M}(u^{-M})\) for every fixed \(M\). This property ensures uniform integrability of all fixed scaled log-moments for the penalized harmonic law; bounded total variation alone would not do so.

More precisely, let \(j=(j_0,j_1,j_2)\) be nonnegative integers with \(m=\sum_i j_i\ge1\). The joint cumulant with these multiplicities of the three coordinates \(\lambda(\log n,F(n),B_Y(n))\) under the actual penalized harmonic law has limit
\[
 \boxed{\quad
 \kappa_j\ \longrightarrow\
 {(m-1)!\, c^{j_1} b_Y^{j_2}\over(c+r b_Y)^m}.\quad} \tag{8}
\]
When an exponent is zero the corresponding factor is 1. To prove this, put \(z_q=w_{\lambda,r,Y}(q)/q\) and \(A(q)=(\log q,F(q),B_Y(q))\). Independent geometric exponents under the convergent Euler-product probability give the exact mixed cumulant
\[
 \sum_{q>3}\sum_{k\ge1} k^{m-1} z_q^k\prod_{i=0}^2(\lambda A_i(q))^{j_i}.
\]
One may first truncate the prime list and differentiate the finite moment-generating product, or use moments and formal cumulants; the tail estimates below justify convergence of every fixed ordinary moment, without claiming a fixed positive exponential radius for every direction. The terms \(k\ge2\) cost \(O_{m,r,Y}(\lambda^m)\) by the convergent square-prime sum. For \(k=1\) and \(\log q\le R/\lambda\), use (5) and the uniform centered mean absolute deviation at most \(O(\sqrt{u(1+\log u)})\) to replace \(A(q)\) by \((1,c,b_Y)\log q\). The monomial replacement costs \(O_{m,R}(\sqrt{\lambda(1+\log(1/\lambda))})\): its elementary difference is bounded by a constant times \((\lambda u)^{m-1}\lambda(|F-c\log q|+|B_Y-b_Y\log q|)\) in each dyad. For \(\log q>R/\lambda\), on the good weight event each term is dominated by a fixed constant times
\((\lambda u)^m e^{-\min(r,a_Y)\lambda u/2}\), summable against \(du/u\); its tail tends uniformly to zero as \(R\to\infty\). On the bad event use \(O_M(u^{-M})\) with \(M>m\), the pointwise polynomial upper and \(w\le1\). Its integral tail is \(O_{Y,r,M}(\lambda^M R^{m-M})\). The same good tail bounds the reference monomial. Taking first \(\lambda\to0\) and then \(R\to\infty\) gives (8), since the reference first-power sum converges to
\(\int_0^\infty v^{m-1}e^{-(c+r b_Y)v}\,dv=(m-1)!/(c+r b_Y)^m\).
This is a rank-one joint exponential-law cumulant, not a product of independent history charges.

The positive terminal penalty \(r>0\) is important for these unbounded moment assertions. When \(r=0\), the actual normalized harmonic law can have a divergent log-mass moment from large terminal primes, even though (5),(7) hold. We also make no uniform high-order moment claim as \(Y\) grows; the all-orders constants from the fixed compensated variable depend on \(Y\). Equation (8) is fully consistent with \(B_Y=0\) for every \(Y\) above a hypothetical finite palette. A positive mixed cumulant involving the third coordinate would require positive \(b_Y\), and no such lower beyond existing terminal supply is obtained.

## 3. Moving soft signed comparison on actual prime and unit dyads

Keep a fixed sufficiently large \(Y\), and hence the scalar compensated variable \(G_Y\) above. The actual physical populations are \(P_X\) and \(A_X\). Under both of them
\[
 E|G_Y(n)|^{2m}\ll_{Y,m}L^m,\qquad L=\log X
\]
for every fixed \(m\). For the prime dyad this is R55 Gaussian (the zero-slope bounded-terminal case); for the integer dyad use R59's actual prime-power divisor partition with \(G_Y\) in place of its centered count. In particular every fixed \(\eta>0,D>0\) gives
\[
 \Pr_{P_X\text{ or }A_X}(|G_Y(n)|>L^{1/2+\eta})=O_{Y,\eta,D}(L^{-D}). \tag{9}
\]
This uses no arbitrary moving-\(Y\) high-moment uniformity.

Take any deterministic moving \(\lambda>0\) with \(\lambda\le L^{-1/2-\xi}\) for fixed \(\xi>0\), and take \(0<\eta<\xi\). Define the capped high-terminal weight on the same physical integers
\[
 \Theta_{Y,\lambda}(n)=\min(1,e^{-\lambda a_Y C_Y(n)})
                     =e^{-\lambda\max(a_Y C_Y(n),0)}.
\]
We must cap, because the actual signed log shifts can make \(C_Y\) slightly negative. On the good event of (9), \(F\ge0\) and \(|F-a_Y C_Y|\le L^{1/2+\eta}\) imply
\[
 |F-\max(a_Y C_Y,0)|\le L^{1/2+\eta}.
\]
Thus \(w_\lambda/\Theta_{Y,\lambda}=1+O(\lambda L^{1/2+\eta})\) there, uniformly, while both weights belong to \([0,1]\) on the bad event. This yields the genuine signed, two-population comparison
\[
 \boxed{\begin{split}
 E_P w_\lambda-E_A w_\lambda
 &= E_P\Theta_{Y,\lambda}-E_A\Theta_{Y,\lambda}\\
 &\quad+O_{Y,\eta,D}\bigl(\lambda L^{1/2+\eta}
       (E_P\Theta_{Y,\lambda}+E_A\Theta_{Y,\lambda})+L^{-D}\bigr).
 \end{split}} \tag{10}
\]
The same estimate holds on each population separately. It gives relative error on any of the individual retained weighted masses that is at least an inverse power of \(L\); it does not give relative error for a signed difference much smaller than those individual masses. It covers temperatures \(tH/L\) and the R58/R59 selector temperature \(4H^{A+1}/L\), and substantially more of the vanishing-temperature range (\(H=\log L\)). It explicitly retains the actual high-terminal logarithmic mass and the prime/integer subtraction, with no replacement by a low-prime Cramér gate.

### Reverse calibration of the nearly total high-terminal frontier

For \(K=\lfloor L/H^A\rfloor\), \(A\) a sufficiently large fixed number, consider the actual high-mass gate \(C_Y(n)\le K/a_Y\). On the good event in (9) it implies \(F(n)\le K+L^{1/2+\eta}\le2K\). The bad count is arbitrarily inverse-log small on both populations. Thus R58's moving low-history estimates (apply its proof at a constant multiple of \(K\), or with \(A-1\) instead of \(A\)) imply:
- Prime roots satisfying the high-mass gate, apart from actual terminal roots and the genuine one-step terminal-child triples with small cofactor \(a\le X_0=X^{1/(100J)}\), \(J=\lfloor H/(20\log H)\rfloor\), number \(O_{Y,A}(X/(L^2H^{2A-C}))\).
- Unit integer roots satisfying the same gate, apart from actual \(n=a q\) with \(a\le X_0\) and terminal largest prime \(q\), number \(O_{Y,A}(X/(LH^{2A-C}))\).
Here the absolute loss \(C\) may be enlarged from R58; constants can depend on the fixed \(Y,A\).

For all sufficiently large \(X\), every possible terminal \(q\) on these retained rows exceeds \(Y\) and is genuinely high; consequently \(C_Y(q)=0\). On the prime rows \(p\) with \(D(p)=a q\), one has \(C_Y(p)=C_Y(a)+\log(p/D(p))\); on actual integer rows \(n=a q\) it is \(C_Y(a)\) exactly. The prime root's tiny signed offset must be kept in a sharp cutoff. Therefore the exact retained counts are the same actual \(T_a,E_a\) of R58, with the integer filter \(C_Y(a)\le K/a_Y\) and the prime filter \(C_Y(a)+\log(p/D(p))\le K/a_Y\) on each genuine triple. No claim is made that the filters agree at an arbitrarily chosen exact threshold; they do for a smoothed cutoff with transition width much larger than \(X^{-1}\), or outside the corresponding explicitly bounded boundary interval in \(C_Y(a)\). There is, however, an exact common-filter version with a negligible movement of the threshold. For \(a\le X_0\), write \(C_Y(a)=\log(a/M_Y(a))\), where \(M_Y(a)=\prod_{t\in T_Y}t^{N_t(a)}\) is a positive integer at most \(a^{C_0}\) by the uniform log-mass bound. Two distinct values of \(C_Y(a)\) for such \(a\) differ by at least \(X_0^{-(1+C_0)}\): the two cross-products of numerators and denominators are distinct integers at most \(X_0^{1+C_0}\), and the absolute difference of their logarithms is at least the reciprocal of their maximum. This spacing is \(X^{-o(1)}\gg1/X\), since \(J\to\infty\). Choose a threshold \(\tau_X\) within \(10/X\) of \(K/a_Y\) with distance greater than \(4/X\) from every such log value; in that neighborhood there is at most one distinct value, so this is possible. The offset \(|\log(p/D(p))|<3/X\) on all tested prime roots then cannot cross the threshold. Both retained populations have exactly the common cofactor filter \(C_Y(a)\le\tau_X\), with the same \(T_a,E_a\) and the same errors. The tiny shift of threshold changes neither the implication \(F\le2K\) on the good rows nor the deletion bounds. It is not asserted for an arbitrary sharp preset threshold.

This is a reverse high-terminal frontier calibration: the near-total high-mass tail is supported, at the established log-log precision, on the same actual terminal/cofactor incidences previously used for the low \(F\) tail. It is not a new source count of those incidences. Keeping \(C_Y\) rather than the integer-valued \(F\) requires respecting this signed log offset.

## 4. Scope for fixed power pressure and true-twin supply

R59's converse to a sharp normal-order exponent, and the new weighted signed Ford contraction at fixed parameters, are consistent with all of these statements. Even the small-\(\lambda\) matrix gap (in the separate R60 sieve research) does not identify a corresponding height-convergence exponent without a quantitative height conversion. The joint harmonic ray (6), its cumulants (8), and the uniform moving-cutoff covariance identity (2) deliberately keep the terminal term. None proves an independent lower on it. The entire signed high-mass signal in (10) could vanish for a cutoff above a hypothetical last terminal pair, consistent with the log-normal-order and Gaussian constraints. In that alternative the residual typical Laplace difference need not have a useful sign. These are sharper actual joint comparisons, not an inference of new endpoints from a positive curvature or from the weighted Ford threshold alone.
