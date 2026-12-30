# A quantitative dual for the entire protected-profile upper-envelope method

The [R133](../round-133/README.md) change of signed summand really removed a whole family. Finding a different expensive family after each change does not decide whether a better choice of short-divisor coefficients might remove **all** of them. Here a single positive test measure gives a lower bound for the optimized upper-envelope expression, independent of that choice. It also identifies the information used by this obstruction and what could invalidate it. This is a limitation on a specified proof method, not an impossibility result about true twin primes.

Use the actual R132 rough parent set $\mathcal D_h$, $h=.001$, degree bound 37, protected family $\mathcal P_h$, both orientations of the same half-slab, and $H=\Pi_2 x/L$, $L=\log x$. The true partner weights are $P(y)$ and $A(y)$, with ordinary $\sum A/\sum P\to a=\log(33/16)$; $\beta=2(1-a)$. The [R132 sufficient outside upper](../round-132/higher-rough-threshold-and-shorter-global-tail.md) is $4.33H$ with the lower already available on $\mathcal P_h$. In particular it is not legitimate to interpret a large value of an ordinary envelope as a large actual shifted sum.

## 1. The admissible upper argument

Consider a replacement
$$
 V_x(m,y)=L\,[w_A(m)A(y)+w_P(m)P(y)]
$$
on $\mathcal D_h$, $\Omega(m)\le37$. Each coefficient may depend on the orientation, the degree, and the **entire** one-parent factor profile; it need not be positive. The two orientations are summed, not averaged. For definiteness assume the normalized coefficients are uniformly bounded on this fixed rough population. This permits the original finite, possibly large divisor coefficients. The method considered has these two requirements:

1. The protected summand is the original $W''$ on $\mathcal P_h$. Alternatively one may establish at least the same lower for its negative contribution in the test measure below. 
2. Comparing the total replacement with $R$ costs at most $\epsilon H+o(H)$ **also in that measure**. Below we specify sufficient arithmetic inputs guaranteeing this, rather than assuming every true equality transfers. In R133 one can take $\epsilon=.002352$. Known signed main terms, if used, must be subtracted on both sides of the comparison, not just in the real ledger. The formulas here are for the resulting comparison with no unassigned main term.

The nonnegative ordinary envelope under discussion is
$$
 E_x(V)=4.094\sum_{\pm}{2L\over x}
       \sum_{m\in\mathcal D_h\setminus\mathcal P_h,\,\Omega(m)\le37}
       \max(0,w_A(m),w_P(m)).
$$
It is dimensionless (units of $H$). On fixed piecewise continuous factor regions the interior measure converges to the ordinary ordered prime-product simplex measure with density $1/\prod t_i$, as in R123/R124. Using actual finite ordinary sums also permits statements about a bounded test of exact labels without pretending that arbitrary such tests have a continuous density **or** that the upper response $4.094$ has been proved for every adversarial selection. The latter remains required if $E_x$ is used as a true upper. Regarded simply as an expression, the lower we prove applies even without that additional hypothesis.

### When does the signed transfer also hold in the test measure?

We use the [R126 matched-block measure $C^*$, §§2, 6–7](../round-126/parity-countermeasure-for-the-fixed-chen-ledger.md), not the later reweighted coarse LP model. Two coordinates are genuine odd integers in matching translated blocks of length $\asymp x\exp(-L^{1/4})$, with the original gcd exclusion, local normalization, and factor $1-f(m)f(y)$ where $f=\lambda 1_{P^->\exp(L^\alpha)}$, $1/2<\alpha<1$. Thus, when both are fixed-power rough, only opposite Liouville parity is permitted; primes and prime products keep their actual labels. The coordinates are not required to differ by two. It follows from the R126 divisor laws and the exact R120 Type I comparisons that
$$
 Q_{PP}(C^*)=Q_{AA}(C^*)=0,\qquad R(C^*)/H\longrightarrow\beta .
$$

For clarity, a sufficient class for requirement 2 is as follows. Start with the R132 or R133 certified transfer. In addition to one-parent pointwise identities, allow finite sums or integrals of sifted short monomials $c_b\,1_{b\mid m}G(y)$, with chosen mark slots/cutoffs depending on $b$ and its factorization, a fixed divisor-power multiplicity bound, and $G$ one of the original one-coordinate rough sources (including legitimate single-coordinate restrictions). Use the ordinary rough linear upper/lower sieve or joint short divisibility sums, with all aggregate moduli in the already certified range, bound the total signed main in terms of the same source normalizers, and debit the sieve-fork error on **absolute** reciprocal coefficients. Physical subintervals can be handled at endpoints by the matched-block subinterval estimate. Any integration in a cutoff or approximation by a sum needs an integrable common error bound; growing coefficient budgets are not free. If a degree tail is discarded, pay a bound on that same tail in the test measure as well, for example by an ordinary nonnegative factor-product integral. Linear combinations have to account for their total variation and accumulated debits.

Indeed R126 (3), (5) and their matched-block versions give the same reduced-modulus main terms, including the coprimality factor, with errors summable against fixed divisor powers. The one-coordinate source totals are the genuine ordinary ones. The positive sieve upper/lower main functions and short arithmetic identities do not change. A bound obtained that way is therefore inherited, with the same explicit principal and fork debits. For R132's no-small-tag signed deletion this applies separately to the short expressions on the two sifted sets before subtraction. For R133 it applies also to the two-least-tags selection **inside a short divisor**, the clipped cutoff integral, and the restricted singleton divisor. The separate absolute tails follow from the one-parent nonnegative bounds in the next section; using the same previous $4.094$ or $4.11$ majorants on the applicable ordinary profiles is conservative. Thus the class includes the actual changes used in R132–133 and is not restricted to a list of guessed numerical coefficients. If a further modification instead uses an estimate that exploits an exact cross-divisibility or signed correlation of $m$ and $y=m\pm2$ that $C^*$ does not satisfy, it is *not* covered by the argument.

## 2. A witness that works against every choice of coefficients in the class

Write $I_*=-\sum_{\mathcal P_h} C^* W''/H$, summing both orientations. The following lower is deliberately simple. In the R126 measure, on a fixed-power rough parent with even $\Omega$, only the prime partner contributes; its mass in units of the ordinary factor-profile integral (one orientation, divided by $M=H/L$) is 2. On an odd-degree parent only $A$ contributes, with multiplier $2a$. These are multipliers of the ordinary integral, not assertions about the actual additive shift.

For a direct uniform domination statement, in a matching block of length $\ell$, the number of prime partners is $(1+o(1))\ell/L$; the $A$ total is $(a+o(1))\ell/L$. For the latter, fix the smaller true prime, apply the ordinary PNT with a classical zero-free-region error to the large free prime (size $\gg x^{.49}$ except an immaterial endpoint enlargement), and integrate reciprocals on the fixed bands. Relative block length $\exp(-L^{1/4})$ is admissible. Equivalently the two sub-bands on the smaller prime use $da/(1-a)$ and $da/[a(1-a)]$ with the appropriate cutoff. The moving boundary at equal factors can be bracketed by a fixed small band, and then that band shrunk, uniformly in the blocks. For a fixed rough parent the gcd exclusions cost $O_h(\ell/x^h+1)=o(\ell/L)$ by counting multiples of its finitely many prime factors; its local $w(m)$ is $1+o(1)$. Combining the block normalization $2\Pi_2/\ell$ with the opposite-parity factor 2 gives precisely the stated one-orientation multipliers, relative to the parent measure $(2L/x)\sum_m$. The conditional upper is uniform in the parent. Since $\#\mathcal D_h=O_h(x/L)$, it applies to the entire outside for any bounded row arrays, including both sign choices, with an aggregate normalized $o(1)$.

On the protected set take the following degree-three subset: the least slot has height $h<t\le .08$, the next has height $.20<u<.38$, and the last has limiting height $b=1-t-u$. Its last slot exceeds $.52$ with margin, so the raw gate is closed. All R124 lower pin thresholds are at most $.195$, hence every such profile is protected. For the singleton at $t$, the terms 1 and the $u$-prime cancel; for the singleton at $u$, if eligible, 1 and the $t$-prime cancel. The only pair mark is $t+u\in(.20,.46]$, its short complementary sum is 1, and its $A$-weight is 4. No triple is active. Thus $W''=-4L A(y)$ here in the model, and the same coefficient identity on actual rows requires no probability assumption. With the two orientations and multiplier $2a$ the bare degree-three contribution to the protected negative is at least
$$
 K_* \ \ge\ 16(.72391)\,
 { \log(80)\log(19/10)\over .8} + o(1) >40.72168+o(1),
$$
because $b<.8$, and the ordered ordinary integral here is $\int dt\,du/(tub)$. Fixed cutoff faces have zero ordinary mass. Other protected degree-at-most-four rows have $W''\le0$.

The only possible debits on this lower are the 5- and 6-factor maxima of [R124 (1), (2), (5)](../round-124/pinned-signs.md), since $X=0$ throughout the protected family. Each debit is pointwise majorized by a nonnegative ordinary profile times $A+P$. The restricted 316 R132 strips charged at the physical multiplier $4.094$ have separate outward upper values $2.844486$ and $.017357$. This statement comes from the **ordinary maxima integrals** underlying their bounds, not from rescaling the true observed number of adverse rows. In $C^*$ those same integrals have multiplier at most 2, since $2a<2$. Reaccumulating the unrounded terms gives
$$
 \liminf I_*\ \ge\
 16(.72391){\log80\log(19/10)\over .8}
 -{2\over4.094}({\rm strip}_5+{\rm strip}_6)>39.32362 .
$$
There is no protected positive mass at higher degree, and no real negative credit has been added to a signed total a second time.

## 3. Dual conclusion, and the size of a missing input

Under the two requirements, conservation of the signed total in $C^*$ forces its normalized outside **signed** sum to have lower limit at least $\beta+\liminf I_*-\epsilon$. But its positive outside is at most $(2/4.094)E_x(V)+o(1)$, by the row-load bound in §2. For $\epsilon=.002352$ we obtain, simultaneously for every such replacement,
$$
\begin{split}
 \liminf\,\sum_{\rm outside}C^* V_x/H &>39.8734,\\
 \liminf E_x(V)&>81.6209 .
\end{split}
$$
In particular none can meet the R132 target 4.33 by that positive-only method. This is a bound on the *entire* optimized method, not just on a known adverse region. Uniformly bounded $x$-dependent arrays are included when the stipulated transferred error budget holds for that sequence. Nothing here implies a positive lower, let alone $81.62H$, for actual shifted arithmetic.

Conversely, if a proposed array agrees on $\mathcal P_h$ and really has $\limsup E_x\le4.33$ even just along a subsequence, then along that subsequence
$$
 \liminf \left(R(C^*)-\sum C^* V_x\right)/H
 \ \ge\ \beta+\liminf I_*-{2\over4.094}\,4.33 >37.76049 .
$$
Thus, if its transfer back to the **true** $R$ were also to cost only $.002352H$, it would have to use an input with more than $37.7581H$ discrepancy in that signed transfer between the true and countermeasure evaluations. This is a necessary budget for this specific route/normalization, not a lower on the difficulty of an arbitrary proof. Replacing the protected family/lower, taking advantage of genuine negative outside or $Q_{AA}$, or using tighter true source-dependent upper estimates changes the question.

Even allowing a direct signed outside LP instead of taking all positive parts, if the admissible upper uses only constraints that retain this same witness, its supremum on the feasible class remains at least the model's $39.8734$. The [R131 shared quadratic and restricted partner-pin upper constraints](../round-131/r131-common-cell-quadratic-capacity-and-real-closure.md) are examples satisfied by the unmodified witness; arbitrary new physical constraints are not. In particular the [R128 high opposite-factor closure observable](../round-128/true-high-label-closure-and-shift-localization.md) is **not** reproduced by $C^*$. The [R133 modified four-scalar witness](../round-133/r133-full-four-scalar-common-cap-restoration.md) partially incorporates genuine closure but does not automatically reproduce all the required short-divisor sources. The two models must not be switched in a single application of the dual.

The [R132 scaled contrast](../round-132/r132-whole-macro-contrast.md) has the same method-level limitation without preserving a pinned credit: $D=R_A-aR_P$, and in $C^*$, $(D-Q_{AA})/H\to4a(1-a)>.79944$. Any signed rearrangement and upper using only the constraints inherited by that measure with a total allowance $\epsilon'$ must leave an upper of at least $.79944-\epsilon'$ in that relaxation, not the target $.12$. This does not preclude a stronger *true* mixed lower, or an independent true relative signed upper using the shift in a way the model misses.

[Exact rational budgets](profile-dual-budget.py) reuse the pinned-strip routines from fixed R132. [GlobalProfileDual.lean](GlobalProfileDual.lean) formalizes the finite weighted cell inequalities and the lower forced by signed conservation. Those four theorems are not a formalization of the analytic facts about either measure.
