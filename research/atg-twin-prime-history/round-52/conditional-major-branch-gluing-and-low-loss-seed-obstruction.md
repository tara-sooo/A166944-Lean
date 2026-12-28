# R52: a conditional whole-major-branch lower and the finite-palette seed obstruction

This is a focused check of what the strongest actual R21 rare-child-tag comparison can give for the R02 positive genealogy weight. It is not just the expectation of a good single path: the conditional lemma below builds a true parent whose *entire polynomial-size first generation* consists of good full subtrees and whose remaining arithmetic cofactor is subpower. Its density and defect costs are explicit. The obstacle is a genuine supply of good child labels at the required scale, and it falls precisely below the additive precision of the currently known theorem under the finite-palette alternative. Thus no new fixed-beta subpower or logarithmic lower follows from this check.

## 1. Actual weights and the source of the fixed-power obstruction

For each prime p>3 use D(p)=p−2e(p), with e=±1 from p mod6. Stop each branch at a true twin endpoint, otherwise factor its actual D(p) into all prime children with multiplicity. Write d(p)=log(M(p)/p)≥0 for the upper-envelope defect, \(h_\beta(p)=e^{-\beta d(p)}\). The signed-occupation formula of R02 gives \((18/25)Q(p)\le d(p)\le Q(p)\) for the sum Q of literal lower-sign inverse-logarithmic charges \(\log(1+2/v)\). Extend both by complete additivity to integers coprime to 6. In particular \(Q(m)\le C_1\log m\) for an absolute C_1, using the unconditional crude R02 defect bound. At a genuine nonterminal p the exact relation for the charge is
\[
        Q(p)=\sum_{q\mid D(p)}v_q(D(p))Q(q)+\mathbf1_{e(p)=-1}\log(1+2/p).
\]
This sum involves the *whole actual child subtrees*. The power saving of the audited R03 signed transfer, **under finite upper-terminal support U**, is for every fixed beta>0
\[
                        \sum_{p\le X}h_\beta(p)\ll_{U,\beta} X^{1-\xi}\quad(\xi=\xi_{U,\beta}>0).       \tag{1}
\]
Thus an ordinary-prime weighted lower \(X^{1-o(1)}\) on arbitrarily large scales would already contradict finite U. A fixed-log lower is sufficient but stronger than necessary. Nothing below assumes that infinite twins by themselves yield this particular form of large weighted lower.

## 2. Conditional gluing at near-full product height

Take a fixed number k≥1 of labelled factor bands, distinct positive exponents theta_i summing to 1 (for k=1, theta_1=1). Fix \(1/2<\alpha<1\), constants \(0<c_i<C_i\) with \(\sum c_i\ge1\), and put \(L=\log X\). Choose the actual prime child sets
\[
 \mathcal G_i(X)\subset\{q:\ \theta_i L-C_i L^\alpha\le\log q\le\theta_i L-c_i L^\alpha,\quad Q(q)\le\epsilon_i\log q\},
\]
for fixed chosen epsilons epsilon_i≥0. Their harmonic masses are the actual \(s_i(X)=\sum_{q\in\mathcal G_i(X)}1/q\). The bands are disjoint for large X when k≥2; each lies above a fixed positive power of X. All possible products of one q_i from each are in \([X\exp(-C L^\alpha),X\exp(-L^\alpha)]\), \(C=\sum C_i\).

**Conditional positive lemma.** Suppose along arbitrarily large X each s_i(X) is at least a fixed inverse-log power \(L^{-A_i}\). Then on these same scales there are at least
\[
                         \gg \frac X L\prod_i s_i(X)                    \tag{2}
\]
actual prime parents p in (X,2X] for which **every polynomial-scale first-generation major factor** is one of the chosen good q_i. More precisely D(p)=a q_1...q_k on every such discovered row, with \(\log a=O(L^\alpha)\), all q_i distinct, and no additional occurrence of any polynomial-height prime factor. The root charge is bounded by
\[
                \boxed{Q(p)\le L\sum_i\theta_i\epsilon_i+O(L^\alpha).}       \tag{3}
\]
In particular on the complete ordinary prime population (2),(3) give for fixed beta>0 the actual weighted lower
\[
                \sum_{X<p\le2X}h_\beta(p)
                     \gg X^{1-\beta\sum_i\theta_i\epsilon_i-o(1)},L^{-1-\sum A_i}.       \tag{4}
\]
The cost O(L^alpha) in a logarithm is subpower (it is not a polylogarithmic relative main). The existence of the good child-tag sets in the hypothesis is not asserted.

**Proof.** Use exactly the R21 rare-prime-tag transfer theorem as stated in `RARE_PRIME_TAG_TRANSFER.md`, including its last-paragraph extension to a fixed tuple of distinct true large-prime divisors whose product is at most \(X\exp(-L^\alpha)\). It relies on the stated Hughes Theorem 12/Lemma 14 marked transfer, not an independent sampling of actual children. The tag is the number of ordered tuples \(q_i\in\mathcal G_i(X)\) dividing the actual D(p); the disjoint labelled bands have all feasible products in the permitted range. The uniform relative transfer gives its log-weighted sum over actual parents as
\[
        X\prod_i s_i(X)(1+O(L^{-\delta_1}))+O_B(XL^{-B})
\]
after both actual sign classes are added, with some fixed positive delta_1, and any separately chosen fixed B. If desired a fixed reduced root class fulfilling the same true unit conditions gives its actual class-density factor instead. Choose B larger than the fixed sum A_i. This yields the stated positive parent sum. The actual tuple count per parent is in fact at most one for large X: from its selected product Q_0≥X exp(-C L^alpha), every additional candidate prime factor of height at least X^d (fixed d>0 below all theta_i) would force D(p)>2X+2, since C L^alpha=o(L). In particular none of the selected primes can repeat in D(p). Thus the whole discovered count has no uncontrolled multiple-label factor; dividing by log p proves (2). The cofactor a is an actual positive integer with \(\log a\le C L^\alpha+O(1)\); no assumptions on its factors or their mutual independence enter. It cannot contain an additional polynomial-height factor and its complete genealogy charge is at most C_1 log a. All selected child subtrees are good by the literal definition of \(\mathcal G_i\). The parent has a nontrivial composite D(p) for large X (also for k=1, as then q≤X exp(-L^alpha)); apply its exact additive charge recurrence to give (3), and then d≤Q for (4).

This differs from merely obtaining a positive hit for one known label: all but a subpower residual log-height is provably filled by good genuine subtrees on the same root. It would be an effective low-loss lifting step **if** the good tags already had the asserted harmonic mass. The tuple theorem permits only fixed k and fixed A_i, with parameters chosen before X grows. Neither a product of single-edge lower bounds nor a count of all labelled possibilities may replace its simultaneous arithmetic hypothesis.

## 3. Why the finite-palette alternative blocks the available seed precision

The hypothesis needed for (2) is exactly where the known finite-palette upper makes this route ineffective. Fix beta>0 and xi>0 from (1) under finite U, and choose epsilon<xi/(2beta). For primes with Q(q)≤epsilon log q we have \(h_\beta(q)\ge q^{-\beta\epsilon}\). Consequently (1) and partial summation imply the actual good-tag harmonic upper
\[
       \sum_{q\ge Y,\ Q(q)\le\epsilon\log q}1/q\ll_{U,\beta}Y^{-(\xi-\beta\epsilon)}.               \tag{5}
\]
This follows by the dyadic prime count upper O(Y^(1−xi+beta epsilon)), then summing its reciprocal tail. In the prescribed polynomial bands of §2 each such s_i(X) is thus power-small in X, smaller than *every* fixed inverse-log power. If all epsilons in (4) are this small, the theoretical lower would indeed beat the finite-palette (1), but the relative tag theorem does not certify the needed main: its independently adjustable additive O_B(X L^-B) remains much larger than X product s_i for every fixed B. One cannot set B growing with X without a new uniform theorem. The same problem occurs with subpower good-tag densities of order exp(-sqrt(log X)), which would be large enough in principle to support an X^(1-o(1)) goal but are still smaller than fixed inverse-log precision.

The known fixed upper terminals give h=1 and Q=0, but lie below all these polynomial child bands for large X under finite U. They cannot seed this fixed-length distinct-label transfer. In particular a product made up only of those known terminals and one other good q is the R03 unary cheap edge; it has no large marker occupation in the actual R21 first-mark proof as explained in R51. The direct terminal-content prime lower of `direct-upper-content-on-actual-prime-roots.md` permits true prescribed upper factors of total log share theta for fixed theta<1/2 via external GRH AP, but costs a power-density X^-theta and leaves the other log share genuinely unconditioned. Its count cannot be converted into an inverse-log harmonic anchor at a competing small-defect threshold. For theta near 1 that direct CRT progression has modulus near X; the established relative AP prime lower from GRH no longer applies. Even if such a lower at the raw progression scale were established, its count would have the same power-density cost, not the required almost-linear root count. Thus the two old positive supplies (fixed terminal amplification and direct prescribed content) do not seed (2) in the required regime.

For scale clarity, the lemma's cofactor log O(L^alpha) is acceptable for the subpower target (1), but even this error is too big for the stronger Q(p)=O(log L) goal without further controls on the cofactor. To force the latter by a crude size bound alone would require a product of good factors within a polylogarithmic factor of X, much closer than the currently verified Hughes near-edge cutoff X exp(-L^alpha). This is a separate precision limitation, not evidence against the weaker subpower route.

## 4. Why repeated gluing does not cure the seed deficit by itself

Consider a proposed chain of dominant good child steps \(D(p_i)=a_i p_{i+1}\) with arbitrary remaining cofactors and all actual signs. The available unconditional residual charge bound is \(Q(a_i)\le C_1\log a_i\). Summing exactly over this physical chain gives the guarantee
\[
 Q(p_0)\le Q(p_k)+C_1(\log p_0-\log p_k)+O(1),
\]
where the bounded error follows from geometric reverse descent and \(\log D(p_i)-\log p_i=O(1/p_i)\); the parent lower-sign charges have the same bounded sum. Thus even if each successive cofactor is subpower at that parent scale, the sum of the *available guarantees* about its costs is linear in the total consumed log-height once the chain descends to a fixed seed or to p_k=p_0^o(1). A fixed number of such near steps cannot propagate finite seeds to arbitrarily large quantitative height; a growing number can spend a full log-height, and no uniform growing-word lower with the needed control of every side subtree is contained in R21. This does not assert actual cofactors always attain the crude upper, only that the crude upper is insufficient for this attempted implication.

In the simultaneous version of §2, the normalized loss bound at the parent is a weighted average of the child loss bounds plus the residual error. Gluing equally good children preserves that bound up to a small error; it has no negative term that forces it to decrease toward zero. For a sublinear absolute threshold such as (log p)^sigma with 0<sigma<1, summing the same threshold over two comparable-height subtrees costs 2^(1−sigma) times the parent threshold, rather than contracting it. Hence the cost of the entire tree cannot be inferred from a single good lineage and a generic size decrease. Moreover with a fixed inverse-log density exponent A on each of k child bands, the output count lower (2) has exponent 1+kA in its log denominator. This is a fixed-depth result with no uniformity in recursively growing depth/degree or required additive error exponent. It does not establish a self-starting good-label density recurrence at an arbitrarily sparse scale.

In terms of the alternative R51 finite-source criterion, good major children in (3) are **already** good complete subtrees, which supplies the real all-branches input missing from the positive one-path theorems. One may use any alternative actual arithmetic construction of those good tags, if it has adequate positive density or can beat the rare-tag additive error. The present inputs do not give it. This is a precise conditional whole-major-branch lower with an explicit seed/precision obstruction, not an assertion of a new unconditional positive h_beta lower or twin endpoint. It says which new positive source estimate would remove the specific loss, rather than adding another untested equivalent selector.
