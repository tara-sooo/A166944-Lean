# Broad-height occupation: lower domination and a tight drift budget

Continuation of [the signed prime-index flow](../round-25/signed-prime-index-flux.md) and Round 23's relative marked-set input. The target here is the total actual mean occupation of a wide height interval, not just the probability of entering it. This note gives a positive two-sided estimate away from low-drift paths, and identifies the remaining mass precisely. It does not establish the unrestricted total upper, or a new terminal.

Use the exact occupation measure \(\rho(q)\) from Round 25, from the limiting high starting prime ensemble. Write \(w(q)=1/q\) on actual primes \(q>3\). Fix \(A>1\). The desired total weight on the interval \([Y,Y^A]\) would be
\[
 \sum_{Y\le q\le Y^A}\rho(q)=\log A+o(1).
\]
The corresponding sum for w is \(\log A+o(1)\), by prime Mertens. The lower follows from the next lemma; the unrestricted upper is the missing part.

## 1. A globally summable deficit, without an upper domination claim

For some fixed \(\beta>0\), depending on the fixed relative-transfer parameters, and all large Y,
\[
 \sum_{q\ge Y} (w(q)-\rho(q))_+
                       \ll (\log Y)^{-\beta}.                    \tag{1}
\]
This is a one-sided comparison on the entire prime tail.

To prove it first take a dyad \([Z,2Z)\), put \(u=\log Z\), and an arbitrary set T of its actual primes, either terminal or nonterminal. A lineage can visit at most one of them, by the strict factor-size decrease. The limiting chance of hitting T is exactly \(\rho(T)\). Put \(m_T=\sum_{q\in T}\log q/q\). The marked first-hit reward is 1 at every mark, bounded between 0 and 1 everywhere, and satisfies the true harmonic recursion above \(4Z+2\). Thus the relative-plus-additive transfer and delay subsolution in Round 23 terminal-weight-and-coverage (4)--(5) apply also to this T, as in Round 25 §4.

For any fixed large \(B_0\), if \(m_T\ge u^{-B_0}\), choose the arbitrary additive log saving in that transfer large enough to absorb it relative to \(m_T\). Use the delay anchor \(L_0=\log(2Z)+3(\log(2Z))^\alpha\) with the fixed \(1/2<\alpha<1\) of that theorem. The same initial subsolution constant \(m_T/V(L_0+\log2)\), for \(V(s)=s\exp(Ks^{-\beta})\), is
\((1-O(u^{-\beta}))m_T/u\), after decreasing the fixed positive \(\beta\) if necessary. The delayed argument remains above \(\log(2Z)\); all constants are uniform in T. Hence
\[
 \rho(T)\ge(1-O(u^{-\beta}))m_T/u
            \ge(1-O(u^{-\beta}))w(T).
\]
If \(m_T<u^{-B_0}\), the deficit is trivially at most \(w(T)\le u^{-B_0-1}\). Taking the supremum over T (equivalently summing the negative part of the measure difference) costs at most \(O(u^{-1-\beta}+u^{-1-B_0})\), since \(w([Z,2Z))=O(1/u)\). Sum over disjoint dyads above Y, choosing \(B_0>\beta\), to prove (1). Nothing here bounds the positive excess. In particular (1) is not an entrance-law approximation with relative error on every label.

## 2. An exact global budget for log-log drift

Let \(V=Y^{1/2}\), \(A'=4A\), \(U=\log V\), and use the bounded increasing potential
\[
 f(p)=\min\{\log A',\,\max(0,\log(\log p/U))\}.
\]
For nonterminal p put \(d(p)=f(p)-(Kf)(p)\ge0\); set \(d(p)=0\) on true terminals, since paths stop there. The desired box \([Y,Y^A]\) lies strictly inside the potential's uncapped interval: its ratio \(r=\log p/U\) is in \([2,2A]\). This avoids artificial edge effects at either boundary of the box.

Assume finite terminals and take V greater than all of them. Then exact path telescoping gives the infinite occupation budget
\[
 \sum_p \rho(p)d(p)=\log A'.                                    \tag{2}
\]
Indeed for each starting prime above \(V^{A'}\), the expected sum of absolute (here nonnegative) decreases of f equals its starting value minus its zero terminal value. Conditional expectation of each decrease is the local d. To pass to the infinite-root limit note that for any cutoff \(M>V^{A'}\), the decreases with parent above M can occur only at the first jump from there to a label at most \(V^{A'}\). Their total size is at most \(\log A'\) times that event's probability. The first-passage law of Round 21 bounds its limiting probability by \(\pi_M([5,V^{A'}])+O((\log M)^{-b})\), tending to zero for fixed V as M grows. Thus finite portions converge and the escaping part vanishes. Without the finite-terminal assumption the upper \(\sum\rho d\le\log A'\) would suffice below (then the terminal potential need not vanish).

The same budget for the reference w is computable to small absolute error:
\[
 \sum_p w(p)d(p)=\log A'+O((\log V)^{-b}).                       \tag{3}
\]
For a dyad with left endpoint Z, \(u=\log Z\ge U\), the weighted one-step formula (2) of Round 21 with \(g(s)=1/s\) compares the harmonic mean of \(Kf\) to \(\sum_{q\le Z}(\log q/q)f(q)/u\), with error \(O(u^{-b})\). Partial summation and \(\sum_{q\le x}\log q/q=\log x+O(1)\) turn the latter into \(u^{-1}\int_0^u f(e^v)dv+O(1/u)\), since f is monotone and bounded. The potential varies by \(O(1/u)\) inside a dyad. Dividing its \(\log p/p\) weights by u changes them into \(1/p\) with error \(O(u^{-2})\) on this bounded reward. Actual terminal roots above V, if any, cost \(O(u^{-2})\) after this division by the twin upper sieve. Thus the reference sum over dyads agrees, up to total \(O(U^{-b})\), with the integral of
\[
 d_*(r)=
 \begin{cases}
 0,&r\le1,\\
 1-1/r,&1<r<A',\\
 (A'-1)/r,&r\ge A'
 \end{cases}
\]
against \(dr/r\). The dyadic discretization is \(O(1/U)\), by the bounded derivatives on the two pieces. The displayed formula follows by directly integrating the clipped potential over a uniform log-child size \(v\in[0,u]\); no new random-factor assumption is made beyond the stated one-step comparison. Finally
\[
 \int_1^{A'}(1-1/r)\frac{dr}{r}
     +\int_{A'}^\infty(A'-1)\frac{dr}{r^2}=\log A'.
\]
This proves (3).

Since \(d\ge0\), \(d\le\log A'\), and \(d=0\) below V, (1)--(3) give the **positive** excess estimate
\[
 \boxed{\qquad
     \sum_p (\rho(p)-w(p))_+\,d(p)
                       \ll_A (\log Y)^{-\beta'},
     \qquad \beta'=\min(\beta,b)>0 .
       \qquad}                                                   \tag{4}
\]
For instance split \(\rho-w\) into its positive and negative parts; the negative part weighted by d is \(O_A(U^{-\beta})\) and the signed total is \(O(U^{-b})\) by (2),(3). This is a true occupation-level budget; the unweighted expected number of transitions was not inferred from a TV comparison of full itineraries.

## 3. Regular prime occupation is sharp; the precise remaining exceptional mass

Fix \(0<\tau<\min(1/4,\log2)\). Define \(R_\tau\) as the actual primes of the desired box with \(d(p)\ge\tau\), and \(C_\tau\) as the remaining ones. Equations (1) and (4) give, uniformly over every subset of the regular region,
\[
 \sum_{p\in R_\tau}|\rho(p)-w(p)|
                    \ll_A (\log Y)^{-\beta'}/\tau.               \tag{5}
\]
No relative bound for an arbitrary single label is claimed.

The complementary region has ordinary reference mass \(w(C_\tau)\ll_A \tau+o(1)\). To verify this, assume p in the box is not terminal and let \(M_p=\max_{q\mid D(p)}\log q/\log p\). As the potential is uncapped at p with \(f(p)\ge\log2\), every possible child has decrement at least \(\min(\log2,-\log M_p)\). Thus \(d(p)<\tau\) implies \(M_p>e^{-\tau}\ge1-\tau\). There is an actual prime child \(q>p^{1-\tau}\) and \(D(p)=a q\) with \(a\ll p^\tau\). In each true parent dyad of size X, the elementary two-linear-form upper sieve for q and \(a q\pm2\), summed over \(a\ll X^\tau\), bounds such roots by \(O(X(\tau+1/\log X)/\log X)\). This uses the convergent squarefree-divisor estimate \(\sum_{a\le T}F(a)/a\ll\log(2T)\) for the usual local-factor correction \(F(a)\), exactly as in Round 02's large-factor estimate; the fixed small upper bound on \(\tau\) permits uniform positive-power interval lengths. Summing their reciprocal mass over the dyads in the box proves the assertion. Terminals, if present, contribute only \(o(1)\) by the twin upper sieve. For finite E and large Y there are none in the box.

Consequently an unrestricted tight upper for the total actual occupation is now reduced to one specific kind of excess:
\[
 \lim_{\tau\downarrow0}\ \limsup_{Y\to\infty}\rho(C_\tau)=0.         \tag{6}
\]
In fact (1),(5) and the bound on \(w(C_\tau)\) show that (6) is equivalent to the desired upper \( \limsup_{Y\to\infty}\rho([Y,Y^A])\le\log A\). The regular region already has the right total mass up to \(O_A(\tau)+o(1)\). The low-drift set consists of sources where one legitimate child carries almost the entire logarithmic mass; consecutive such visits are the nearly nonshrinking high-mass spines that the existing TV itinerary law does not bound in expectation.

There is a definite quantitative remaining obstacle. For p in this box every child is at most \((p+2)/5\), so its clipped decrement is at least \(c_A/\log Y\). Thus a bound on the drift-weighted positive excess at the current scale \(O((\log Y)^{-\beta'})\) alone yields only an upper of order \((\log Y)^{1-\beta'}\) for the undivided possible excess. With only this deterministic minimum and this method, an \(o(1/\log Y)\) drift-budget error would suffice to resolve the total upper; alternatively a genuine bound on the mean retention time of the rare low-drift spines could suffice at the present error. The ordinary sparsity of their starting primes is not such a retention estimate for the actual limiting occupation measure.

If (6) were obtained, the sum of the absolute occupation errors over the box would tend to zero by (1). For individual dyads this would be an averaged log-height result, not necessarily an error relative to their tiny target mass \(1/\log Y\): a positive \(o(1)\) excess could still be concentrated on a sparse collection of thin dyads or labels. The signed gap-two flux jumps of Round 25 would then permit finer averaged comparisons, but certification of an individual zero jump would still need its own relative accuracy. In particular neither (4)--(5) nor even the missing broad-box upper alone provides an independent positive high-terminal return. The argument isolates the requisite analytic precision: control of overoccupation of actual almost-full-size descendants, then a further local-resolution step for the exact twin edge.
