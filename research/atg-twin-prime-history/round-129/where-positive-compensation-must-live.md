# Positive compensation must survive at six to thirty-seven genuine factors

This uses the independent auditor's proposed global accounting, now with the [pointwise five-factor theorem](all-five-factor-outside-nonpositive.md). It is **not** a new upper estimate. It rules out a tempting but false strengthening: making every remaining physical parent nonpositive without changing weights.

Keep the complete original [R124 notation and identity (14)](../round-124/ledger.md). In both true orientations \(m\) is the expanding parent and \(y\) the original partner, \(U=W''\) is fixed (no changes to the marks) and \(H=\Pi_2x/\log x\). Consider these disjoint actual sets of parents:
1. \(\mathcal P\), the original R124 family. R124 (6),(15) give \(\liminf[-\sum_{\mathcal P}U]/H\ge5.147008648520+\liminf I_0/H\), and [R126's true prime-partner estimate](../round-126/additional-true-prime-partner-credit.md) gives \(\liminf I_0/H\ge .051940605299\).
2. The [R126 strict inner two-pin core with macro cutoff .245](../round-126/two-pins-on-the-same-signed-sum.md), both pins at most \(x^{.005}\). Its negative signed sum divided by \(H\) has lower limit greater than 9.9863. Do not add the overlapping broad-cutoff bound.
3. The [R126 990 two-pin strips, one pin above \(x^{.005}\)](../round-126/two-pin-both-partners-credit.md), with remaining primes above \(x^{.212}\). These give another strict lower 2.6106. Do not add the overlapping total across all 2162 strips.

Write \(\mathcal G\) for this union, \(I_{\mathcal G}=-\sum_{\mathcal G}U\). Pointwise disjointness uses the presence/absence of a second small pin and the upper pin endpoint. All degrees here are at most six. Keeping a little rounding slack gives \(\liminf I_{\mathcal G}/H>17.79584\). The closed signed piece of R128 is inside the first item, not an additional term.

For \(J\ge6\) set
\[
 H_J^+=\sum_{m\in\mathcal D\setminus\mathcal G,\ 6\le\Omega(m)\le J}
                    \max(0,U(m,y)),
\]
summing **both orientations**, with partner weight already inside \(U\). The old degree-\(\le4\) theorem and the new complete outside degree-five theorem imply \(\sum_{\mathcal D\setminus\mathcal G,\ \Omega\le J}U\le H_J^+\). With \(\epsilon_J=R-\sum_{\mathcal D,\ \Omega\le J}U\) the exact old ledger yields
\[
 \frac{H_J^++Q_{PP}-Q_{AA}}{H}
 \ \ge\ \beta+I_{\mathcal G}/H-\epsilon_J/H+o(1).                  \tag{1}
\]
For the numerical lower replace \(-\epsilon_J/H\) by its separate worst case \(-e_J(W'')\). From [the R124 rational budget](../round-124/pin_budget.json), \(\beta>.552162321546\), and the conservative lower above:
\[
\begin{array}{c|c|c|c}
 J&e_J(W'')\ \text{at most}&
 \displaystyle\liminf (H_J^++Q_{PP}-Q_{AA})/H\ \text{exceeds}&
 \displaystyle\liminf H_J^+/H\ \text{exceeds unconditionally}\\ \hline
 34&16.945244615280&1.4027&\text{no positive conclusion from this line alone}\\
 37&.248279421890&18.0997&10.0997\\
 41&.000754714485&18.3472&10.3472
\end{array}
\]
The last column uses the original upper \(\limsup Q_{PP}/H\le8\) and \(Q_{AA}\ge0\); in particular its conclusion does not assume finitely many twins. If twins were finite then \(Q_{PP}=0\) eventually, so even the considerably shorter union **six through thirty-four** must bear a positive contribution \(>1.4027H\) in lower-limit units. More generally (1) is a two-sided diagnostic: an actual large twin mass and actual positive high-degree compensation cannot both be arbitrarily small. Scalar numbers do not tell us which particular degrees or factor cells carry this compensation.

This does not somehow pay the positive sum for an upper bound. It localizes a *necessary* compensating quantity in the true physical problem after the genuinely new degree-five deletion. Estimating \(H_J^+\) alone may be wasteful, as the signed comparison must also keep expensive negative rows on its own population. Bounding the net \(R-Q_{AA}\) strictly below \(\beta H\) on unbounded slabs remains the task.
