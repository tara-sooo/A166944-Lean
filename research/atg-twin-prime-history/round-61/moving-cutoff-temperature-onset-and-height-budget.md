# R61: necessary temperature-dependent onset and actual cofactor-continuity costs

Use \(F=F_{23}\), its positive R55 slope \(c\), and R56/R60 actual high-terminal logarithmic mass \(B_Y\), pair cutoff at the greater endpoint \(Y\). Write \(b_Y=c_{B_Y}\ll1/\log Y\) as in R56 (unconditional in the size of the terminal set). Put
\[
 w_\lambda(n)=e^{-\lambda F(n)},\quad
 f_{\lambda,Y,\beta}(n)=w_\lambda(n)e^{-\beta B_Y(n)},\quad
 D_0(\lambda)=\sum_{q>3}w_\lambda(q)/q,\quad
 Z_0(\lambda)=\sum_{(n,6)=1}w_\lambda(n)/n.
\]
All of these are actual weights extended completely multiplicatively on the units. All prime sums below are over true primes. R59 proves
\[
 D_0(\lambda)=\log(1/\lambda)+O(1),\qquad Z_0(\lambda)\sim(3c\lambda)^{-1},
 \qquad
 \sum_{q>3}{|w_\lambda(q)-q^{-c\lambda}|\over q}
             \ll\sqrt{\lambda(1+\log(1/\lambda))}. \tag{1}
\]
It also proves the total variation approximation of the normalized whole-unit harmonic law to the unit zeta law at \(1+c\lambda\). We use these paper inputs, with the same R55/Hughes analytic dependencies, not a prime-pair main term.

The parallel R61 sieve note, under the alternative that its finitely many omitted primitive witnesses exist (otherwise that note already obtains a positive-order true twin count), proves for every fixed \(\lambda>0,\,0<\eta<1\) and
\[
 U=\log Y,\quad H=\log U,\quad d_Y={H+(1-\eta)\log H\over U},\quad \beta_Y\ge d_Y,
\]
the convergence of the whole prime Dirichlet mass \(S_Y(\lambda,d_Y,\beta_Y)=\sum_q f_{\lambda,Y,\beta_Y}(q)q^{-1+d_Y}\) to \(D_0(\lambda)\) as \(Y\to\infty\), and the corresponding complete integer monoid \(\ell^1\) convergence. Its proof yields \(S_Y\le D_0(\lambda)+C\) for **any fixed chosen \(C>0\)** past a suitable onset \(Y_0(\lambda,C)\). It also permits a uniform operator gap of order \(\lambda\) under the stated witness conditions, but it does not control the onset as \(\lambda\to0\). We take that stated fixed-temperature result from the parallel proof, and here derive necessary restrictions on extending it to moving temperatures. The new restrictions hold for the actual weights irrespective of whether the alternative of missing witnesses occurs.

## 1. Necessary slope and a true cutoff-scale lower

For fixed parameters \((Y,\lambda,\beta)\) the actual normal-order slope of \(\lambda F+\beta B_Y\) is \(m_{\lambda,Y,\beta}=c\lambda+b_Y\beta\) by R60. Its centered second-moment bound implies that a proportion tending to one of actual primes of log-height \(u\) have charge \(\le (m_{\lambda,Y,\beta}+\epsilon)\log p\) for each fixed \(\epsilon>0\). Hence
\[
 \boxed{\quad S_Y(\lambda,d,\beta)<\infty
                    \ \Longrightarrow\ d\le c\lambda+b_Y\beta.\quad} \tag{2}
\]
Indeed for \(d>m+\epsilon\) the terms on that dyad alone have total contribution \(\gg e^{(d-m-\epsilon)u}/u\). This argument fixes the parameters for each series; it is not an interchange of the moving \(Y\) limit and the log-height limit.

In particular \(\lambda=a d_Y/c\) for any fixed \(0<a<1\) and any fixed \(\beta>0\) is impossible as a uniform extension of the stated convergence theorem: \(b_Y\beta/d_Y=O(1/H)\), so for all sufficiently large \(Y\) one has \(d_Y>c\lambda+b_Y\beta\). The minimal penalty choice \(\beta_Y=d_Y\) is even more immediate (\(b_Y\to0\)). This is actual divergence, not just growth of an inadequately bounded constant.

There is a quantitative lower already in the range \(q\le Y-2\), on which \(B_Y(q)=0\) exactly. For fixed \(0<a<1\) choose \(\lambda=a d_Y/c\). Then
\[
 \boxed{\quad
 \sum_{q\le Y-2}{f_{\lambda,Y,\beta}(q)q^{d_Y}\over q}
 \sim {e^{(d_Y-c\lambda)U}\over(d_Y-c\lambda)U}
 \asymp_a U^{1-a}H^{(1-a)(1-\eta)-1}.
 \quad} \tag{3}
\]
This holds for any nonnegative penalty \(\beta\), and uses no terminal sparsity. To verify the asymptotic, choose \(0<\theta<1-a\). In log-height dyads between \(\theta U\) and \(U\), the R55 bound on \(G=F-c\log q\) shows that \(|G|\le u/H^2\) off a reciprocal-prime proportion \(O(H^5/u)\). On the good rows \(e^{-\lambda G}=1+o(1)\) uniformly, and the bad contribution is \(o(e^{-c\lambda u})\) because \(c\lambda u\le a[H+(1-\eta)\log H]\), \(a<1\), and \(u\asymp U\). Thus the actual mean equals \((1+o(1))e^{-c\lambda u}\) across this range. The omitted dyads \(u<\theta U\) cost at most \(O(e^{d_Y\theta U}(1+H))\) by \(w_\lambda\le1\) and ordinary prime Mertens, which is negligible compared to the main displayed term. Prime Mertens on the fixed log-height mesh and summation of the positive exponential profile give the integral \(\int_{\theta U}^{U} e^{(d_Y-c\lambda)u}du/u\sim e^{(d_Y-c\lambda)U}/((d_Y-c\lambda)U)\); the discarded \(O(1/Y)\) log-height at the pair cutoff is immaterial by PNT. Changing the endpoint by a bounded number of primes contributes negligible weight. This proves (3).

The same proof with \(\lambda=t/U\) and fixed \(t>0\) gives a lower of sharper constant shape \(\sim e^{-ct} U/H^\eta\). Thus even before the divergence test, a uniformly only logarithmic prime bound cannot apply at these temperatures. The choice of \(d_Y\) controls the **terminal** shifted reciprocal budget, not the ordinary prime budget of a temperature approaching zero.

## 2. Subcritical temperatures: an additive-margin obstruction

An independent lower remains meaningful even when \(d<c\lambda\), i.e. in a regime in which convergence is not logically excluded by (2). Suppose along any sequence
\[
 \lambda\to0,\qquad \lambda\log Y\to\infty,\qquad d/\lambda\to b\ge0.
\]
The penalty \(\beta\ge0\) is arbitrary and may vary, including \(\beta=d\). The exact nonnegative-weight identity up to the cutoff gives
\[
 S_Y(\lambda,d,\beta)-D_0(\lambda)\ \ge\
 \sum_{q\le Y-2}{w_\lambda(q)\over q}(q^d-1)
              -\sum_{q>Y-2}w_\lambda(q)/q.
\]
The last term is \(o(1)\) by (1) and the reference prime tail \(\int_{\lambda\log(Y-2)}^\infty e^{-cv}dv/v\). In the positive sum restrict to \(\log q\le R/\lambda\) for a fixed \(R>0\), eventually below \(Y-2\). Replace \(w_\lambda\) by \(q^{-c\lambda}\) using (1); the multiplicative test \(q^d-1\) is uniformly bounded there. Prime Mertens or summation on fixed log-height mesh then gives the exact limit integral
\[
 \int_0^R {e^{-cv}(e^{bv}-1)\over v}\,dv.
\]
The integrand extends continuously at zero; fixed initial primes cause no missing constant in this limit. Take \(R\to\infty\) to prove
\[
 \boxed{\quad
 \liminf[S_Y(\lambda,d,\beta)-D_0(\lambda)]\ge
 \begin{cases}
   \log(c/(c-b)),&0\le b<c,\\
   +\infty,& b\ge c.
 \end{cases}\quad} \tag{4}
\]
The logarithmic integral for \(b<c\) follows by integrating \(\int_0^b ds/(c-s)\). This lower uses only the actual cofactor interval *below* the cutoff, so even an arbitrarily large penalty on every high terminal does not change it. It is not necessary to presume the sums \(S_Y\) are finite.

In particular a **uniform additive-slack bound** \(S_Y\le D_0(\lambda)+C\) for a fixed finite \(C>0\) requires \(b\le c(1-e^{-C})\) in any such limiting regime. If the proposed uniform slack is \(o(1)\), then \(d/\lambda\to0\) is necessary. This is stronger than the rough slope obstruction \(b\le c\); it lies strictly inside the convergent side of the normal-order critical line.

Apply this to the parallel sieve fixed-temperature onset with its shift \(d_Y\). For any fixed \(b>c(1-e^{-C})\), select the unique large \(Y_b(\lambda)\) with \(d_Y/\lambda=b\) (or a neighboring integer). It satisfies
\[
 \log Y_b(\lambda)\sim {\log(1/\lambda)\over b\lambda}.
\]
Indeed \(d_Y U=H+(1-\eta)\log H\) and \(H=\log(1/\lambda)+O(\log\log(1/\lambda))\) for this choice. Monotonicity of \(d_Y\) for sufficiently large \(U\) makes this selection unambiguous. By (4), for every sufficiently small \(\lambda\) the inequality with slack \(C\) fails at this cutoff, irrespective of the high penalty. If it is to hold for all \(Y\ge Y_0(\lambda,C)\), then \(Y_0(\lambda,C)>Y_b(\lambda)\) eventually. Letting \(b\) decrease to the displayed threshold proves the rigorous **necessary onset**:
\[
 \boxed{\quad
 \liminf_{\lambda\to0}
 {\lambda\log Y_0(\lambda,C)\over\log(1/\lambda)}
       \ge {1\over c(1-e^{-C})}.
 \quad} \tag{5}
\]
Here \(C>0\) is genuinely fixed before the limit. This uses the parallel note's actual additive-slack version, not an unspecified \(\lambda\)-dependent constant. In the weaker case of a merely \(O(1+\log(1/\lambda))\) bound, (3) gives the lower \(1/c\) instead. No bound is asserted for a threshold at which the estimate only holds on a specially chosen subsequence of \(Y\) rather than all larger \(Y\). The order of onset in (5) is compatible with the big harmonic-regularization cutoff in R60's spectral estimate, \(\log y\asymp \lambda^{-1}\log(1/\lambda)\). It proves that a much smaller onset cannot follow from fixed-parameter continuity alone.

The integer monoid exhibits the analogous sharp lower. Let \(Z_Y=\sum_{(n,6)=1} f_{\lambda,Y,\beta}(n)n^{-1+d}\). Under the true normalized harmonic law \(w_\lambda(n)/nZ_0\) of R59, \(\lambda\log n\Rightarrow{\rm Exp}(c)\). On \(n\le \exp(R/\lambda)\le Y-2\), the penalty is identically 1. Hence
\[
 \liminf Z_Y/Z_0(\lambda)\ \ge\
 \begin{cases} c/(c-b),& b<c,\\ +\infty,& b\ge c,\end{cases} \tag{6}
\]
by integrating \(e^{bv}\) on \(0\le v\le R\) against the limiting exponential law and then letting \(R\to\infty\). This agrees with (4); it does not rely on an unbounded-moment conclusion from total variation, since \(R\) is fixed first.

## 3. Quantifying the actual finite-height cofactor perturbation

The R61 bootstrap chooses a fixed finite height anchor for each fixed temperature. To see a necessary cost of the most direct \(\ell^1\)-continuity route when the anchor also moves with \(\lambda\), put \(H_j=\{q:\text{actual maximal stopped history height of }q\le j\}\) and \(\mathcal S_j\) for its actual unit monoid. Suppose the anchor is chosen to capture harmonic mass up to a fixed allowance:
\[
 D_0(\lambda)-\sum_{q\in H_j}w_\lambda(q)/q\le C_0. \tag{7}
\]
For each fixed \(\lambda\) this can be arranged by taking \(j\) sufficiently large, since the full harmonic sum converges. We make no assertion that every possible height-bootstrap proof must choose its anchor this way.

Under the true normalized harmonic law of R59, the probability that every prime factor belongs to \(H_j\) is the exact Euler product \(\prod_{q\notin H_j}(1-w_\lambda(q)/q)\), at least \(\exp(-C'C_0)>0\) by (7). This event is \(\mathcal S_j\), not a model of the arithmetic tree. Choose fixed \(0<t_0<t_1<\infty\) so that, for the reference exponential law of \(\lambda\log n\), the total probability outside \([t_0,t_1]\) is less than half that lower bound. The actual total variation statement in R59 proves, uniformly for any anchors satisfying (7), that
\[
 \sum_{\substack{a\in\mathcal S_j\\t_0\le\lambda\log a\le t_1}}
                         w_\lambda(a)/a\gg_{C_0}1/\lambda.
\]
If \(\lambda\log Y\to\infty\), all of these actual cofactors are \(\le Y-2\), so \(B_Y(a)=0\). Therefore for **every** \(d\ge0\),
\[
 \boxed{\quad
 \sum_{a\in\mathcal S_j}
 \left| f_{\lambda,Y,\beta}(a)|a|^{-1+d}
                    - w_\lambda(a)/|a|\right|
 \gg_{C_0}{e^{dt_0/\lambda}-1\over\lambda}
 \gg_{C_0} d/\lambda^2.
 \quad} \tag{8}
\]
One can equally restrict to the positive-unit representatives of the signed cofactor monoid, using \(|a|\); there is one sign determined by the prime multiset and no extra factor of two. The lower applies also to the full monoid, taking no height restriction. This is a **lower** on the actual finite-height coefficient \(\ell^1\) perturbation, unlike a coarse upper estimate by an unrestricted mass. It follows that the absolute monoid \(\ell^1\)-convergence statement itself cannot be made uniform at moving \(\lambda\) unless \(d=o(\lambda^2)\) in this regime. For the analogous prime \(\ell^1\) convergence the corresponding necessary condition is \(d=o(\lambda)\): restrict to a fixed interval \(1/\lambda\le\log q\le2/\lambda\), use (1) to obtain a harmonic mass bounded below by an absolute positive constant, and the same computation gives a lower \(\gg d/\lambda\).

If a proof tries to pay an \(O(\lambda)\) spectral gap by bounding the arithmetic matrix perturbation by this full coefficient \(\ell^1\) quantity, (8) forces \(d=O(\lambda^3)\) for that particular cost to be \(O(\lambda)\). This is a constraint on the **method**, not a lower on the matrix norm: its exact congruence restrictions may keep only a very different cofactor distribution. Nor is an \(O(\lambda)\) lower bound on the gap an upper bound on the true gap. The presence of a genuinely larger useful margin or a more selective matrix perturbation is not excluded.

To state precisely what sort of selective control would be needed, fix a real signed cofactor matrix with a fixed finite truncation (or finite height and convergence in a slightly larger exponent strip). Its entries at inverse exponent \(1-d\) are
\[
 M_{\lambda,\beta}(d)_{i,j}
    =\sum_{a\text{ satisfying the actual congruence }i\to j}
         e^{-\lambda F(|a|)-\beta B_Y(|a|)} |a|^{-1+d}.
\]
For an irreducible Perron block let \(\ell_d,r_d>0\) be left/right Perron vectors with \(\ell_d^T r_d=1\). Perron differentiation gives the exact identity
\[
 {d\over dd}\log\rho(M_{\lambda,\beta}(d))
      = E_{\mathrm{PF},d}\log|a|,
 \qquad
 E_{\mathrm{PF},d}g(a)=
 {1\over\rho}\sum_{i,j,a}
       \ell_{d,i}\,e^{-\lambda F(|a|)-\beta B_Y(|a|)}
       |a|^{-1+d}\,r_{d,j}\,g(a).
 \tag{9}
\]
The displayed edge weights sum to 1. For fixed \(Y\) the \(\lambda,\beta\) derivatives are respectively \(-E_{\mathrm{PF}}F(|a|)\) and \(-E_{\mathrm{PF}}B_Y(|a|)\), under the same differentiability assumptions. For the useful minimal moving penalty \(\beta=d\), the density is instead \(w_\lambda(a)|a|^{-1}e^{d C_Y(|a|)}\), and the exponent derivative is exactly \(E_{\mathrm{PF},d} C_Y(|a|)\), retaining the cancellation of the high terminal component. Apply the derivative on each irreducible block with positive spectral radius (or compare every block if dominance changes). For fixed penalty the inequality \(M(d)\ge5^d M(0)\) follows entrywise from deletion of \(a=1\), hence \(\log\rho(M(d))\ge\log\rho(M(0))+d\log5\). It is not valid with \(C_Y(a)\) substituted, since that quantity can be negative.

In either case the actual integrated derivative on the relevant block must be smaller than its initial log spectral margin to preserve a contraction at \(d\). For example if the usable margin is \(O(\lambda)\) and \(d\asymp\lambda\), the **average** derivative must be \(O(1)\), not the \(1/\lambda\)-scale whole-monoid mean. The normalization in (9) is the actual stationary cofactor flow on congruences, not the whole-integer harmonic law. No result here identifies those two measures or bounds this derivative accordingly. In the actual height proof one must also capture the tail mass and bound the quadratic high-child recurrence; a Perron gap alone supplies neither. Equations (5),(8),(9) exhibit exactly the distinct onset, coefficient and spectral margins that have to be respected.

## 4. Compensated tangent and the physical lower-tail comparison

For the minimal penalty \(\beta=d\), there is another exact upper limit on an admissible exponent at fixed \(Y\), using the R56/R60 compensated variable. Take sufficiently large fixed \(Y\), put
\[
 a_Y=c/(1-b_Y),\qquad C_Y(p)=\log p-B_Y(p),\qquad
 G_Y=F-a_Y C_Y.
\]
Its slope is zero and it has bounded terminal values for this fixed \(Y\). It is nontrivial (at the low terminal 5, \(G_Y(5)=-a_Y\log5\ne0\)); its shift defect is \(O(1/p)\) with a fixed constant including the single seed 23. Thus R55 positive and Gaussian give positive limiting centered variance and fixed negative standardized tails, without any assumption on \(E\). The prime density at the minimal penalty has the exact form
\[
 f_{\lambda,Y,d}(p)p^{-1+d}
       ={1\over p}\exp[-\lambda G_Y(p)-(a_Y\lambda-d)C_Y(p)]. \tag{10}
\]
By (2) a convergent series needs \(d\le a_Y\lambda\); at equality the summands reduce to the zero-slope Laplace weight divided by \(p\), whose sum diverges, since a fixed positive proportion of each sufficiently large dyad has \(G_Y<-A\sqrt{u}\) for each fixed \(A>0\). Thus the bound is strict at each fixed \(Y,\lambda>0\).

More quantitatively, if \(\Delta=a_Y\lambda-d>0\), then \(C_Y(p)\le\log p\) and this same negative tail gives a contribution bounded below by a constant times
\[
 \int \exp(A\lambda\sqrt u-\Delta u)\,{du\over u}
\]
on large log-heights, with constant depending on the chosen fixed \(A,Y\). On the interval \(A\lambda/(4\Delta)\le\sqrt u\le A\lambda/(2\Delta)\), the exponent is at least \(3A^2\lambda^2/(16\Delta)\). If \(\lambda/\Delta\to\infty\) so the interval is eventually beyond the Gaussian threshold, its log-length is a fixed positive constant and the series is \(\gg_{Y,A}\exp(3A^2\lambda^2/(16\Delta))\). This gives another necessary near-tangent gap for a uniform bound: for fixed \(Y\), if the mass is \(O((1+\log(1/\lambda))^K)\) for fixed \(K\), then
\(\Delta\log\log(1/\lambda)/\lambda^2\to\infty\).
Indeed any subsequence with bounded ratio fails by choosing the fixed \(A\) sufficiently large. The same holds uniformly for \(Y\) above a hypothetical finite terminal palette, where \(G_Y=F-c\log\) and \(a_Y=c\). We do not claim uniform Gaussian lower tail constants for moving \(Y\) with an unbounded actual terminal set. This quantitative tangent obstruction is useful for weaker constant bounds than the additive-slack estimate (4); under that latter estimate the necessary gap is already a fixed fraction of \(\lambda\).

**Conclusion.** The R61 fixed-temperature moving-cutoff theorem has no contradiction with the actual distribution or with R60's joint law. Its exponent \(d_Y\) tends to zero, and its onset must become very large at small temperature; (4),(5),(8) prove actual quantitative restrictions on that onset and on a continuity argument. Extending the estimate to \(\lambda\lesssim d_Y/c\) would generally conflict with the **actual typical prime population**, not automatically force a new terminal, and even under the true subcritical slope the allowed additive slack imposes a nonvanishing margin below that boundary. The remaining mathematically relevant opportunity is a lower on actual rare low-history histories or a precise stationary signed-cofactor height control that does not discard the congruence structure. Neither is established here, and no new twin-prime lower is claimed.
