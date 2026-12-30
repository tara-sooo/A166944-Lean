# Handoff: what would actually finish the argument

Let \(C\) be the ordinary all-start Collatz conjecture and \(I\) the infinitude of prime pairs differing by two. We neither prove \(C\lor I\), nor an implication in either direction between \(C\) and \(I\). A proof of \(I\) alone would of course suffice for the requested disjunction. This archive distinguishes (i) true adjacent arithmetic, (ii) results using separately declared external analytic inputs, (iii) synthetic nonliteral controls, and (iv) finite exact verification.

## A. One fixed once-counted arithmetic ledger

In the odd half-slab \(x/2\le n\le x-2\), put \(N=n(n+2)\), \(L=\log x,\ M=\Pi_2 x/L^2\), and use *only*
\[
 F(z)=(61z^5-101z^7+42z^9)/2,\qquad
 V_F(n)=\mu^2(N)\sum_{d\mid N,\ d\le n}\mu(d)F(1-2\log d/\log N).
\]
Write \(Q_{\rm twin}=\sum_{\rm twin}V_F(n)\), \(Q_{\rm low}=\sum_{\Omega(N)\le4,\ \rm nontwin}V_F(n)\), \(R=\sum_{\Omega(N)\ge5}V_F(n)\). The parts are disjoint and physical pairs are counted once. The sum of the parts is the exact total. The paper proofs give
\[
 \frac{Q_{\rm twin}}M=\frac{N_2(x)}M+o(1),\quad
 \frac{Q_{\rm twin}+Q_{\rm low}+R}{M}=1+o(1),\quad
 \frac{Q_{\rm low}}M\le -.9016+o(1).
\]
The first statement uses the actual twin weight \(1+O_F(1/(xL))\), not an assumed twin asymptotic. The total comes from [R143](../round-143/combined-product-critical-half.md); the low estimate combines the true mixed/semiprime [R143 ledger](../round-143/r143-combined-low-atoms.md) and the prime-times-three [R144 debit](../round-144/r143-combined-prime-three.md). The stronger Wu and alternative Chen references for overlapping rows were not added. In particular
\[
                  N_2(x)/M\ \ge\ 1.9016-R/M+o(1).                  \tag{A}
\]
A fixed \(\varepsilon>0\) and an unbounded sequence with \(R/M\le1.9016-\varepsilon\) suffice. Without such an independent upper, (A) does **not** give a positive twin lower bound.

**No unknown factors hidden in the remaining comparison.** On every nonzero row choose \(p=P^+(n),q=P^+(n+2)\), \(a=n/p,\ b=(n+2)/q\), with \(P^+(1)=1\). These data are unique; \(a,b,ap,bq\) have the inherited squarefreeness, parity and coprimality, \(p>P^+(a),q>P^+(b)\), and
\[
              bq-ap=2,\qquad \Omega(a)+\Omega(b)\ge3.
\]
Therefore \(R\) is **exactly** the sum of \(V_F(ap)\) over all \(a,b,p,q\) with these restrictions, the original slab and both \(p,q\) prime. With \(a,b\) fixed, admissible \(p,q\) lie on one line \(p=p_0+bk,\ q=q_0+ak\); the available parameter interval has length \(O(x/(ab)+1)\). Positively weighted boxes can be majorized by relaxing primality. On negatively weighted boxes the *same replacement reverses the desired inequality*. Many choices with \(ab\) large have little or no averaging in \(k\). An averaged signed comparison across the boxes could suffice; a prime-pair formula in each separate box is not required. No estimate known to this project preserves those two prime conditions, the signed weight and the total precision needed in (A).

**What was tested without resolving (A).**
* The [R143 opposite-parity control](../round-143/r143-combined-half-pure-parity-model-exact-accounts.md) has no twin atom, a mixed account \(-373/30\), negligible even low products, high sum \(403/30\), and total \(1\) in these units. The high model value exceeds the proof threshold by \(21622/1875=11.531733\ldots\). It agrees with the relevant scalar means and gross inequalities. It is **not** an actual shift-two distribution, not a construction in which both conjectures fail, and not claimed to satisfy every high, conditional or orbit constraint. Actual upper (A) remains possible.
* In [R147](../round-147/generalized-moments-and-the-one-missing-cell.md), the model agrees with *all* ordinary independent fixed-degree generalized von Mangoldt pair moments except precisely the \((1,1)\) entry. Even imposing those other moment limits hypothetically does not fill that cell. This does not assert those limits have been proved on the actual shift.
* The [R144 signed Gram analysis](../round-144/r144-combined-fourier-gram-obstruction.md) identifies a remaining signed odd–odd versus even–even comparison on high composite pairs. Positive semidefiniteness of a single-variable form does not give the required sign on the fixed off-diagonal \(+2\). An almost-all-shifts result also cannot be evaluated at this particular shift without an additional theorem.
* [R148](../round-148/individual-prime-pins-in-the-physical-combined-residual.md) and [R149](../round-149/distinct-rows-in-the-surviving-grandchild-test.md) use the exact same \(F\) and true shift. Declaring one polynomial-size factor of \(n\) to be of a specified ordinary color actually gives a *positive* high signed contribution throughout the tested band. Narrowing the band and paying all double occupancies makes this statement true on disjoint row sets of positive natural weight. It does not upper-bound the other rows. In particular the broad R148 incidence lower \(2.46M\) is **not** a distinct-row bound to compare with \(1.9016M\).

## B. The other possible way to the disjunction

Let \(E\) be all actual terminal primes \(>3\) of the ATG convention (the two endpoints of each twin pair there). If \(\neg I\), fix \(d_0=23\prod_{e\in E}e\). The internal marker 23 is not a terminal. Let \(A_{d_0}\) be the R145 fixed progression and \(B\) the indicator of the ordinary basin of 1. For the exact valuation convention of [R145](../round-145/prime-scale-cross-edges-with-logarithmic-ordinary-hits.md), define, summing over distinct prime divisors unless explicitly using their multiplicity,
\[
 {\cal E}_{d_0}(x)=
 \sum_{x<p\le2x,\ p\in A_{d_0},\ p\text{ prime}}
 \sum_{q\ {\rm prime},\,q\mid (p+2)/d_0}
      {\log q\over\log(p+2)}\,|B(p)-B(q)|.
\]
Under the R145 external inputs, \(\neg C\) yields a constant \(c>0\) with \((\log x/x){\cal E}_{d_0}(x)\ge c\) on **every sufficiently large dyad**. The progression is fixed after the supposed finite palette is fixed; the lower constant may depend also on a chosen seed in a bad component. Were one to prove, using the **absence of any further terminal**, that the liminf of this *same* nonnegative quantity is zero, the lower and upper would contradict one another. The quantifier order allows choosing the progression and threshold after both hypotheses of a contradiction are present. Positive proportions need not be uniform as \(E\), \(d_0\), or the bad seed varies.

No such finite-palette upper was derived. Knowledge that finitely many specified primes divide the neighboring integer is not enough: the positive lower construction works with any fixed admissible list. Transferring ordinary colors through multiplication is not a rule of ordinary Collatz dynamics; coalescence of \(p,p+2\) does not imply \(B(p)=B(q)\) for a factor \(q\) of \(p+2\). [R141](../round-141/README.md) separates finite-time nonarrival from failure to converge. [R145's boundary check](../round-145/r145-relative-complete-terminal-boundary-obstruction-on-pinned-components.md) excludes stable predictions from the normalized terminal/leaf observables on its specified marked cohorts, not exact nonlinear predictions from arbitrary full history. [R146](../round-146/README.md) and [R149](../round-149/README.md) then tested the overlay on the **actual** direct ledger at two consecutive generations. First-generation fixed pins are negligible there; second-generation pins can have natural weight, but both incompatible descendant colors still contribute positively.

## Decision and restart conditions

Under the user's R150 criterion, none of the independent strict high upper, a finite-\(E\)-specific contrary energy bound, or a proof of \(C\lor I\) has been obtained. We pause rather than start another round of proxy refinements. Concrete reasons to reopen would be (1) a new true, fixed-\(+2\), cofactor-sensitive signed estimate with the correct direction and scale in (A), or (2) a new arithmetic mechanism using global finiteness of all terminals to control this same ordinary component disagreement, or a genuinely different proof removing the need for those estimates. There is no assertion that these are the only possible proofs or that either conjecture is false. The archived finite Lean and rational calculations check specified pieces of bookkeeping; the paper arguments and their external hypotheses have not been promoted into a Lean proof of either conjecture.