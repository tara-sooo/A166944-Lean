# R64: audit of the positive-supply inputs #007, #011 and #012 on the actual leaf-history weights

We checked the public OpenAI/math source at fixed revision
\[
 \texttt{0364b3e06d1c3b91010358658966a9ae79491f15},
\]
not just the family titles. This note concerns what those statements and their actual candidate supports can supply towards a genuine positive low-history population. It adds an arithmetic obstruction within the original marked construction. It does not claim the external results fail, and it does not construct a twin-prime lower. Let \(N\) be the real gap-two terminal-leaf count and \(F=F_{23}\) the existing internal count; both are completely additive on units of six. We distinguish the ordinary integer correlations from the actual prime-restricted readouts.

## 1. Corrected Elliott: the exact nonpretentious range is not a rare positive main

Primary source: [#007, introduction.tex, Theorems q-affine and elliott](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Ordinary-two-point-correlations-of-multiplicative-functions-September-24-2026/build/introduction.tex). The quantitative theorem is the bound \(O(X/(\log X)^\gamma)\), with absolute \(\gamma>0\), for two fixed affine Liouville factors. Its constants need not be effective and it does not cover coefficients growing with \(X\). The general bounded-complex-multiplicative theorem assumes for at least one fixed original function \(f\), for every fixed Dirichlet character \(\chi\),
\[
 \inf_{|t|\le X}\sum_{p\le X}
                 \frac{1-\Re(f(p)\overline{\chi(p)p^{it}})}p\to\infty .
\]
Its conclusion for the ordinary fixed affine correlations is **qualitative** \(o(X)\); the manuscript explicitly does not claim a quantitative rate for this general class. The fixed progression extensions have the same scope.

The actual fixed \(0<c<1\) leaf-fugacity \(f_c(n)=c^{N(n)}\) on units (extend by zero off units) genuinely satisfies that nonpretentious condition:
\[
 \inf_{\chi,t}\sum_{q\le X}\frac{1-\Re(f_c(q)\overline{\chi(q)q^{it}})}q
 \ge\sum_{q\le X}\frac{1-f_c(q)}q
 =\log\log X-O_c(1),
\]
using the convergent R63 prime harmonic sum. The inequality also allows characters with zero values. The same holds for fixed internal weight \(w_\lambda=e^{-\lambda F}\) by R59. Thus nonpretentiousness is *not* the missing hypothesis for these actual sparse weights. The issue is precisely the physical scale and direction of the conclusion.

For example the ordinary two-point sum
\[
 S_c(X)=\sum_{\substack{X<n\le2X\\ n=5\bmod6}} f_c(n)f_c(n+2)
\]
has the following actual diagnostic upper and terminal coefficient estimate, uniform for \(0<c\le c_0<1\):
\[
 S_c(X)=c^2 T_2(X)+O_{c_0}(c^3 X/(\log X)^2). \tag{1}
\]
Here \(T_2\) counts lower true twin endpoints in the stated dyad. Indeed \(N(n),N(n+2)\ge1\), and equality of both to one means both are terminal primes; otherwise their sum is at least 3. The false contribution is bounded by \((c/c_0)^3\sum_{n\sim X,(n,6)=1} f_{c_0}(n)\). The latter is \(O_{c_0}(X/(\log X)^2)\) by the elementary largest-prime-factor argument: weighted smooth deletion by Rankin and the convergent harmonic cofactor sum, then the R63 weighted prime dyad bound on the unique largest label. This is just a diagnostic for the input scale, not a new estimator replacing the stronger R63 calibration. The elementary estimate already gives \(S_c(X)=O_{c_0}(c^2 X/(\log X)^2)\), strictly stronger than the \(o(X)\) output of the general corrected Elliott theorem on this actual function. No positive lower for \(S_c(X)\) follows from the latter.

If one could obtain a true lower \(S_{c(X)}(X)\gg c(X)^2 X/(\log X)^B\), then taking \(c(X)=o((\log X)^{2-B})\) (and \(c(X)\le c_0\)) would make the false term in (1) negligible. The analogous actual prime-weight formula of R63 has false term \(O(c^2X/(\log X)^3)\) and true leading \(c|E|\), so a prime-root lower of order \(c(X)X/(\log X)^B\) would suffice with \(c(X)=o((\log X)^{3-B})\). This specifies a concrete missing lower and its required relative precision, not a consequence of #007. That theorem is for fixed multiplicative functions and supplies no moving-fugacity uniformity. Its quantitative Liouville proof uses complete multiplicativity and the identity \(\lambda(l)^2=1\) in the affine transfer (build/quantitative/08-affine.tex); one may not substitute \(c^{N}\) into that identity. Even a log-saving cancellation theorem by itself would not give the needed nonnegative lower on a support this sparse.

Under finite terminals, the fixed finite-place rank false rows from R56--57 obey power bounds, so any independent inverse-log-dense lower for the actual rank-zero prime cohort would suffice to exclude that alternative. The ordinary corrected Elliott conclusion contains no such positive main: it neither conditions on the true prime population nor controls an individual rare internal-history atom. No inference at the twin scale is made by subtracting two \(o(X)\) correlation errors.

## 2. Joint Dickman: fixed macroscopic thresholds and an actual prime-atom error

Primary source: [#012, build/sections/introduction.tex, Theorem thm:main](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/The-joint-Dickman-law-for-consecutive-integers-September-24-2026/build/sections/introduction.tex). It treats ordinary consecutive integers with fixed thresholds \(a,b\in(0,1)\), and an ordinary natural-density limit, with Dickman product. It does not assert its cited earlier quantitative error or uniformity on moving thresholds. The announced conclusion is not a shifted-prime theorem. Even granting the analogous fixed-affine-pair extension to shift two would not change the following precision issue.

The macroscopic law is continuous at its endpoint. Actual prime atoms are on that endpoint and have density tending to zero; the twin-prime scale is smaller still. For a fixed macroscopic \(\epsilon>0\), the event \(P^+(n)>X^{1-\epsilon}\) on a dyad also contains every \(n=a q\) with a prime \(q>X^{1-\epsilon}\) and remaining cofactor \(a\ll X^\epsilon\). It is not the indicator of primality. The bin-character proof in the cited introduction uses that characters recording factors \(>x^{1/J}\) are invariant under multiplication by each fixed integer once \(x\) is sufficiently large. Neither \(c^N\) nor \(e^{-\lambda F}\) has this invariance at every multiplier: their small prime powers can account for an actual history charge. Weak convergence for any fixed finite binning says nothing about an error little-o of \(1/(\log X)^2\) at a moving boundary or under the prime restriction.

In fact an uncorrected continuous-Dickman extrapolation to the moving prime endpoint would be false already for a single integer. Fix real \(K>1\) and take \(X<n\le2X\) with \(P^+(n)>n/K\). For sufficiently large \(X\), these integers are exactly \(n=a q\) with \(1\le a<K\), \(q\) prime, \(X/a<q\le2X/a\), and \(q\gg X/K>a\). The large prime is unique. The actual ordinary PNT count is
\[
 (1+o(1)){X\over\log X}\sum_{1\le a<K}{1\over a}.
\]
If one incorrectly extrapolated the continuous Dickman marginal to \(a_n=1-\log K/\log n\), its upper-tail density would instead be \(1-\rho(1/a_n)=\log(1/a_n)\sim\log K/\log n\) (using the first Dickman interval \(1<1/a_n<2\)). At \(K=2\) the true condition selects exactly prime integers, with coefficient 1, not \(\log2\). Thus an atom-scale theorem needs the discrete small-cofactor correction even for the marginal; in a signed two-form prime calculation the actual congruence restrictions are additionally relevant. This is not a counterexample to the stated fixed-threshold Dickman theorem, whose domain excludes this endpoint limit.

A fixed macro-factor *terminal* mark is especially sparse. For \(0<\epsilon<1/2\) the terminal reciprocal upper gives
\[
 \sum_{\substack{X^\epsilon\le q\le X^{1-\epsilon}\\q\in E}}1/q
                         \ll_\epsilon 1/\log X.
\]
Using the R63 fixed-degree bound, for any fixed \(k\ge2\) the same sum over \(\{q:N(q)=k\}\) is \(O_{\epsilon,k}((\log X)^{-2})\). These are actual arithmetic bounds by dyadic summation of \(X/\log^2 X\) and \(X/\log^3 X\), respectively. In particular replacing an ordinary macro prime bin by that genuine terminal subset changes a constant harmonic intensity into an intensity at most \(O(1/\log X)\). Neither terminal marks nor their internal-leaf-degree versions are determined by the largest-factor statistic of the ordinary integer.

## 3. Prime-predecessor inputs: where relative label distribution would really be needed

Primary source: [#011 PD paper, build/sections/07-extraction.tex, Theorem thm:interior](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/The-Poisson-Dirichlet-Law-for-Prime-Predecessors-September-24-2026/build/sections/07-extraction.tex). For fixed \(d,\epsilon>0\) take prime intervals \(\mathcal I_i\) with lower endpoints at least \(x^\epsilon\) and product of upper endpoints at most \(x^{1-\epsilon}\). Its statistic is the factorial divisor tuple count on the actual predecessor \(p-1\), with predicted harmonic constant \(C_x=\sum_{\ell_i\in\mathcal I_i,\ {\rm distinct}}1/(\prod_i\ell_i)\). Its interior assertion has error \(o(x/\log x)\) for a fixed smooth dyadic cutoff. The slot sets in that statement are **intervals of primes**, not a theorem of relative precision for arbitrary terminal or leaf-selected sparse prime subsets. It produces the Poisson--Dirichlet law of prime-factor **sizes**, not conditional laws of descendants' terminal counts. The primary introduction distinguishes the latter recursive independence from its root-factor conclusion.

For the actual gap-two signed shift one can get the following elementary quantitative upper with no insertion of the PD theorem. Suppose \(q_i\) are fixed distinct true prime-label entries, each at least \(X^\epsilon\), their product \(\le X^{1-\epsilon}\), with each chosen from an actual terminal or specified fixed-degree macro set \(S_i\). On \(p=1\bmod6\) or \(5\bmod6\), the divisibility by this product of \(D(p)=p\mp2\) gives a reduced progression modulo 6 times the product; Brun--Titchmarsh yields an upper \(O_\epsilon(X/(\log X\prod_i q_i))\), since every variable progression length in question has log size at least \(\epsilon\log X+O(1)\). Sum the actual tuples. If \(h\) sets are terminal and \(\ell\) sets are fixed nonterminal leaf degrees, the count is at most
\[
 \ll_{\epsilon,d,k_i} {X\over(\log X)^{1+h+2\ell}} . \tag{2}
\]
Dropping the constraint on the product in the reciprocal upper only increases it. This estimate neither assumes a lower on the sparse label masses nor replaces them by ordinary interval masses. Even a hypothetical extension of the interior theorem to arbitrary sparse labels with the same absolute \(o(X/\log X)\) error would not detect the count in (2); it would require relative precision at the actual sparse harmonic mass, and a positive lower on the latter. In particular already one terminal macro mark asks for precision below \(X/\log^2 X\). The original fixed-interval theorem and the whole-prime Poisson--Dirichlet limit do not furnish that.

The primary long-prime input in [PD preliminaries, lemma lem:long-prime](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/The-Poisson-Dirichlet-Law-for-Prime-Predecessors-September-24-2026/build/sections/02-preliminaries.tex) estimates sums of \(\chi(p)p^{-1+it}\) over actual prime intervals at prescribed characters and time heights, to arbitrary fixed logarithmic precision. It is not a uniform estimate for that sum with an extra arbitrary history coefficient assigned to each prime. Positive bounded residual weights elsewhere in a graph proof do not give this particular prime-slot cancellation. The earlier ATG rounds' congruence and shifted-correlation obstacles, involving the additional masked far mixed form, cannot simply be removed by quoting this lemma.

## 4. A concrete actual bound on the original #011 candidate support

This is a new quantitative supply check, not a claim about the output of some unconstructed learned history weight. The original smooth-predecessor and parity-precursor constructions separately prescribe many ordinary prime slots \(Q_j\) at geometric logarithmic heights
\[
 s_j=s'2^{-j}L,\quad L=\log x,\quad H=\log L,\quad
 Q_j=\{q:c_1s_j\le\log q\le c_2s_j\},\quad
 0\le j\le J ,
\]
where \(c_1,c_2,s',r_0\) are fixed positive constants, \(r_0\) slots occur in each \(Q_j\), and \(J=H/\log2+O(\log H)\). Separately there are \(O(H)\) subpower mark groups with bounded reciprocal mass per group. These are the exact geometric candidates in the primary [smooth shifted prime companion build/sections/06-prime-extraction.tex](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Weighted-Dilation-Graphs-Smooth-Shifted-Primes-and-Totient-Fibers-September-24-2026/build/sections/06-prime-extraction.tex) (one designated slot may be rough instead of prime) and [parity predecessor build/sections/04-weights.tex](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Prime-Predecessors-with-an-Even-Number-of-Prime-Factors-September-17-2026/build/sections/04-weights.tex) (all ordinary slots prime). Their original per-band reciprocal masses are bounded above and below, and the original harmonic product over slots and mark groups is between fixed powers of \(L\). They have a positive weighted candidate mass near \(x\) at inverse-log precision (and the subsequent extraction is a deeper prime-detecting argument).

Let \(\mathcal U_x\subset[x,2x]\) be the **raw actual integer support** allowed by one such factorization pattern, ignoring parity and additional constraints when that enlarges the support. These integers consist of the prescribed pure-prime slots (except at most one rough slot) and a part supported on the group prime labels. For all sufficiently large \(x\) they are units of six. Evaluate on this raw physical variable \(u\) either of the actual gap-two histories \(W(u)=F_{23}(u)\) or \(W(u)=N(u)\); both are nonnegative and completely additive. The R55 log slope \(c_W>0\) is already known (for \(N\), use its bounded terminal value 1 and domination of a positive-slope fixed existing terminal count), and R55 gives the second-moment bound \(E_{\pi_v}(W(q)-c_W\log q)^2\ll v(1+\log v)\). We use these stated analytic inputs here.

For every fixed \(0<\theta<1\), the original support has the true upper
\[
 \boxed{\quad
 \#\{u\in\mathcal U_x: W(u)\le L^\theta\}
       \ll_\theta x\exp(-\kappa_\theta H^2)
       \quad(\kappa_\theta>0).\quad} \tag{3}
\]
This is an upper on even the unweighted distinct integers in the original pattern; it is not just a small weighted mass caused by a very small normalization.

**Proof.** Choose moving temperature \(\lambda=L^{-\theta}\). On any dyad with prime log-height \(v\), the true fraction with \(W(q)<c_W\log q/2\) is \(O((1+\log v)/v)\) by the R55 second moment. On the others \(e^{-\lambda W(q)}\le e^{-c_W\lambda\log q/2}\). Summing these reciprocal estimates across \(Q_j\), for every high ordinary band with \(s_j\ge L^\theta H^2\),
\[
 V_{Q,j}^{\lambda}:=\sum_{q\in Q_j}e^{-\lambda W(q)}/q
      \ll e^{-c'\lambda s_j}+(1+\log s_j)/s_j\ll H/s_j.
\]
The last bound uses \(\lambda s_j\ge H^2\) and \(s_j\ll L\). For every other band use the ordinary \(O(1)\) reciprocal prime mass. The high band indices satisfy \(j\le ((1-\theta)H-2\log H+O(1))/\log2\). Hence
\[
 \sum_{\rm high\ bands}\log s_j
        ={1-\theta^2\over2\log2}H^2+O_\theta(H\log H).
\]
Taking all \(r_0\) ordered pure-prime slots therefore bounds their full weighted harmonic product by \(\exp(-\kappa H^2)\) for some \(\kappa>0\) depending on \(\theta,r_0\); the \(O(H\log H)\) costs of factors \(H\) and the \(O(H)\) costs of bounded low-band masses are harmless. Omitting any single rough slot from this product changes its exponent by \(O(H+\log H)\), negligible. Its entire possible reciprocal integer sum is \(O(L)\), since the rough slot is contained in a log interval of width \(O(L)\); we can drop the rough restriction and its weight for an upper.

For the group-supported remaining part, simply drop all requirements on the occurrence counts and retain an upper over its entire prime monoid. Its reciprocal mass is \(\prod_{p\text{ in P-groups}}(1-1/p)^{-1}\le L^C\), since there are \(O(H)\) groups of bounded reciprocal mass and higher prime powers have bounded sum. Dropping its \(e^{-\lambda W}\) weight only increases this bound.

Count **all ordered representations** of \(\mathcal U_x\) in these parts, without factorial normalization or parity filter. Every actual supported integer contributes at least one representation; repeated representations are only an overcount in this upper. Complete multiplicativity of \(e^{-\lambda W}\) and positivity factorize the reciprocal sums just bounded, so
\[
 \sum_{u\in\mathcal U_x}{e^{-\lambda W(u)}\over u}
                       \ll_\theta \exp(-\kappa_\theta H^2).
\]
Since \(u\le2x\) and \(e^{-\lambda W(u)}\ge e^{-1}\) on the low-history event \(W(u)\le L^\theta\), this proves (3).

For comparison, at any *fixed* small fugacity \(c\), the classical R63 weighted prime upper alone gives \(\sum_{q\in Q_j}c^{N(q)}/q\ll_c1/s_j\) in every ordinary band. Its product over the \(r_0 J\) slots already has a loss \(\exp(-\Theta(H^2))\), and this loss cannot be paid by an arbitrary **fixed** logarithmic Type II precision as if a positive inverse-log main remained. Equation (3) is stronger than that fixed-weight observation because the moving temperature and the actual R55 second moment bound the sharp low-history event itself on all distinct candidate integers.

The statement is deliberately about the exact multiplicative variable \(u\) of the original candidate. The original theorems detect primes \(2u+1\), not prime neighbours of distance two. If one adapts the shifted forms so that the actual \(D(p)\) is this same supported multiplicative variable, the low-history root condition transfers (for \(F\) away from its one seed, and for \(N\) at nonterminals). But (3) does not apply to a completely redesigned support or to the unrelated \(D(2u+1)\). Its useful conclusion is that the original many-band support cannot supply an inverse-log-dense \(W\le(\log x)^\theta\) population **even before** the additional primality and sign constraints of such an adaptation. The full-power-density \(x^{1-o(1)}\) conclusion of the smooth-predecessor theorem is not an inverse-log-density conclusion; a subpower loss such as \(\exp(-\kappa H^2)\) is consistent with that weaker exponent. There is no contradiction with the official results and no assertion that all other candidate designs fail.

## 5. A genuine root-level control and the remaining needed input

As a separate exact control, consider the ordinary real Pratt tree \(p\mapsto\) prime factors of \(p-1\) of an actual prime \(p\), stopping at 2, with literal multiplicities. Write \(N_0(p)\) for its leaf count. This is precisely the prime-predecessor setting of the #011 Poisson--Dirichlet theorem (and its ordinary smoothness/parity consequences at the first generation), not the gap-two tree. Every prime \(p>3\) has composite \(p-1\) and at least two child occurrences; the only unary internal node has label 3 and its single child is 2. The number of branching internal nodes is at most \(N_0-1\), and each occurrence of the unary label has its own leaf child, so there are at most \(N_0\) unary nodes. The logarithmic loss per internal node satisfies \(\log p-\log(p-1)\le\log(3/2)\). Telescoping the actual tree therefore proves the deterministic bound
\[
 \log p\le N_0(p)\log 2+(2N_0(p)-1)\log(3/2),\qquad
 N_0(p)\gg \log p.
\]
All those actual root-factor distribution facts can hold in a genuine prime genealogy, with a finite terminal palette and no \(N_0=o(\log p)\) roots. This does not equate the two arithmetical systems; it identifies why their common first-generation distribution theorems cannot by themselves be the missing supply mechanism. The signed \(D(p)=p\mp2\) relation and the actual terminal labels must enter any further positive argument.

No independently published input examined above gives a positive rare low-history main on the actual signed prime roots with the needed label and log precision. There is positive prime supply for fixed ordinary divisibility restrictions (e.g. the classical reduced progression forcing a *known* terminal label into \(D(p)\)); this gives a lower occurrence of that already known label and does not upper-bound the rest of the actual history. Enlarging such a prescription to almost the entire logarithmic mass, or using a first-generation macro-factor law on an unsupplied sparse label set, changes the required input. The positive main at the actual terminal boundary is still unestablished. The calculations here locate a concrete additional obstacle in the original multi-band construction, rather than treating its ordinary \(x^{1-o(1)}\) supply or qualitative decorrelation as proof of a rare positive history atom.
