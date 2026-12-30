# Ordinary Collatz basin membership and its natural density

This is an independent check of the three claims in [Mira's 17:01 JST post](https://x.com/_Mira___Mira_/status/2138183600189390887) and its [source note](https://x.com/_Mira___Mira_/status/2138186650895478871). We do not attribute our proof to the author or make a priority claim.

Let \(T\) be raw ordinary Collatz, \(T(n)=3n+1\) on odd \(n\), \(T(n)=n/2\) otherwise, and \(B=\{n\ge1:\exists j,\ T^j(n)=1\}\). A union of merging components is exactly invariant: \(E(n)=E(Tn)\). Thus taking the accelerated Syracuse map on odd integers preserves membership. We discuss the single set \(B\), not the undecidability of arbitrary programs or generalized Collatz maps.

**Statements.** (i) Upper natural density one of \(B\) implies \(B=\mathbb N_{>0}\). (ii) If the natural density \(d=d(B)\) exists, a Cauchy oracle for \(d\) decides membership in \(B\), and a membership oracle for \(B\) computes \(d\) to arbitrary prescribed accuracy. In particular they are computable simultaneously; if \(B\) is undecidable, \(d\), if it exists, is noncomputable and hence transcendental. This is not a proof that \(B\) is undecidable, that \(d\) is noncomputable, or that \(d=1\). (iii) A first descent below one's starting value, even on a density-one set, is not the same assertion as eventual arrival at 1.

## 1. A counterexample has many genuine predecessors

In [AxiomMath's solution at fixed commit, lines 45–55](https://github.com/AxiomMath/CollatzPositiveDensity/blob/c2e1f71e5ac8f54292d633cda70d23853c4e2c42/CollatzPosDens/Main/EndpointNotThreeDvd.lean#L45-L55), see also the [challenge's definitions](https://github.com/AxiomMath/CollatzPositiveDensity/blob/c2e1f71e5ac8f54292d633cda70d23853c4e2c42/Challenge/Basic.lean), for a fixed positive \(t\) not divisible by 3 the number of odd positive \(m<N\) reaching \(t\) within the stated logarithmic time is at least \(\lfloor c_tN\rfloor\) at every \(N\), with \(c_t>0\) explicit. We use only the genuine positive lower-density consequence; we have checked the source, not independently rebuilt that Lean project.

From any \(n>0\) reach a positive odd unit \(t\) coprime to 6 by removing powers of two, and if the odd value is a multiple of 3 take its odd step and remove powers of two one more time. Every predecessor of \(t\) merges with \(n\). If \(n\notin B\), all those predecessors are disjoint from \(B\), so \(\overline d(B)\le1-c_t\). This proves (i) even without a prior density existence theorem. On the other hand, a start can descend to a smaller integer that also does not reach 1. A density-one assertion about starts descending does not justify induction at every smaller start. No known counterexample to ordinary Collatz is asserted here.

## 2. An upper envelope one can use algorithmically

Fix Tao's actual \(\alpha=1001/1000\) and let \(F_E(Y)\) be the fraction of the odd harmonic weight \(\sum1/m\) of \([Y,Y^\alpha]\) belonging to \(E\). The denominator is finite. [Tao, *Almost all orbits of the Collatz map attain almost bounded values*, Prop. 1.11 and (1.18)–(1.20)](https://www.cambridge.org/core/journals/forum-of-mathematics-pi/article/almost-all-orbits-of-the-collatz-map-attain-almost-bounded-values/1008CC2DF91AF87F66D190C5E01C907F) says that on the two adjacent windows starting at \(x^\alpha,x^{\alpha^2}\) the probability of failure to hit \([1,x]\) is \(O(x^{-c})\); the total variation distance between the first-hit locations, with the paper's convention on failure, is \(O((\log x)^{-c})\). Membership of a genuine first-hit location equals initial membership of an invariant \(E\). Hence, setting \(Y=x^\alpha\),
\[
 |F_E(Y)-F_E(Y^\alpha)|\le C(\log Y)^{-c}\quad(Y\ge Y_0).
\]
This step does not assume that every trajectory hits \([1,x]\).

Suppose the ordinary natural density \(d\) of \(B\) exists. Since \(1_B(2n)=1_B(n)\), the odd \(B\)-count below \(X\) is \(dX/2+o(X)\). Partial summation in \([Y,Y^\alpha]\) gives \(F_B(Y)\to d\): the odd harmonic denominator is \((\alpha-1)\log Y/2+O(1/Y)\); the error in the numerator is \(o(\log Y)\). Telescope the last display along \(Y,Y^\alpha,Y^{\alpha^2},\dots\); the sum is geometric. Thus
\[
 |F_B(Y)-d|\le K(\log Y)^{-\gamma},\qquad Y\ge Y_0. \tag{1}
\]
For the fixed map and \(\alpha\), one may take an integer \(K\), integer cutoff and rational \(0<\gamma<c\). Their existence is sufficient for an ordinary Turing-reducibility statement: a *single* machine can have these finitely many numbers hard-coded. No effective extraction uniformly over a family of maps is claimed, nor is this a practical test. For unambiguous rational arithmetic use \(Y=2^{1000k}\), so \(Y^\alpha=2^{1001k}\); choose positive integer constants \(K_1,h\) and a cutoff \(k_0\) such that
\[
 |F_B(2^{1000k})-d|\le e_k:=K_1\,2^{-\lfloor\lfloor\log_2 k\rfloor/h\rfloor}\quad(k\ge k_0).
\]
The \(e_k\) are computable rationals tending to zero; enlarging \(K_1,h,k_0\) makes this follow from (1).

## 3. How an oracle for the density decides the *negative* instances

For the input \(n\), let \(C(n)=\{m:\exists i,j,\ T^i(m)=T^j(n)\}\). Both \(B\) and \(C(n)\) are computably enumerable uniformly in \(n\) by checking finite trajectories. Dovetail these two processes:

1. Iterate \(T\) on \(n\), reporting YES if it reaches 1.
2. For every \(k\ge k_0\), enumerate members of \(B\cup C(n)\) in the finite odd window \([2^{1000k},2^{1001k}]\), counting duplicates just once. Maintain its exact rational partial normalized weight. Get decreasing-precision-error rational upper approximations of \(d\) from its oracle, and report NO if a partial weight ever exceeds such an upper approximation plus \(e_k\). Dovetail also across \(k\) and oracle precisions; no completion oracle for a finite listing is used.

If \(n\in B\), \(C(n)=B\). Equation (1) forbids a negative answer, and test 1 stops. If \(n\notin B\), \(C(n)\cap B=\varnothing\). The odd ancestors from §1 have count at least \(c_tX-O(1)\) below \(X\). Partial summation gives their harmonic weight on \([Y,Y^\alpha]\) at least \(c_t(\alpha-1)\log Y-O(1)\): one may lower-bound the integral of the prefix counts and lose at most 1 in the lower endpoint term. Thus \(F_{C(n)}(Y)\) stays bounded below by a positive constant for all sufficiently large \(Y\). Consequently some finite window has \(F_{B\cup C(n)}(Y)>d+e_k\); the enumeration and increasingly accurate upper approximations of \(d\) eventually exhibit a strict exceedance. This proves \(B\le_T d\); no numerical knowledge of \(c_t\) is necessary. Conversely the \(B\)-oracle computes the finite rational \(F_B(Y)\) exactly, and \(e_k\to0\) supplies the required stopping criterion for approximating \(d\), proving \(d\le_T B\). Every real algebraic number is computable (isolate a root and approximate it), giving the claimed transcendence implication.

A computably enumerable set may be undecidable with a computable density: for example encode the halting set on a sparse computable sequence of indices of density zero. What is used here is not a general rule identifying a density with its set, but the Collatz-specific uniform upper envelope (1) for *this* basin together with the positive mass of the distinct merging class.

## 4. The existence of the ordinary density is a separate input

Purely logarithmic and natural sampling must not be conflated. [E. Sultanow, *Same Shadows, Different Forests*, v4, Theorem 1 and Corollaries 3–4](https://www.preprints.org/manuscript/202610.2552/v4) proves logarithmic basin-density existence from first-passage stabilization; for the *ordinary* \(3n+1\) map its natural-density Corollary 4 uses L. Mazur's additional natural-counting first-passage estimate. These are reported with their preprint status. The [Stargazer07817/CLT formalization](https://github.com/Stargazer07817/CLT#hypotheses) also states natural density existence for predecessor sets (in particular the basin of 1); it lists explicit analytic input propositions from Tao and Rhin. This manuscript has not rebuilt that project. Existence and the reduction conditional only on existence have different dependencies. The latter follows already from the published Tao proposition, the positive-predecessor input, and the elementary argument above. This proof and the computability comparison are not claimed to be Lean-verified. No comparison between twins and Collatz truth values is inferred.
