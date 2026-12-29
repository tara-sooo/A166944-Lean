# R59: unbalanced major-tree density budget and a fixed-pressure lower correction

Paper argument extending R58's balanced binary construction. It uses the stated Hughes fixed-band marked comparison (R21/R55/R57), and R55's ordinary prime Gaussian law. We obtain a density upper for *specified* ordered macro-tree shapes, including arbitrary unequal actual log-height allocations, growing arity and depth, and unary large-child selections. No independent distribution of sibling primes, no equal-height simplification, and no new-terminal supply is assumed. The result concerns near-full selected tag products in the explicit marked range, not all possible genealogies or an unlimited post-hoc union of shape choices.

## 1. Unbalanced shape and the local reciprocal-prime comparison

Fix a global ordinary-prime dyad \((X,2X]\), \(L=\log X\), \(H=\log L\), a minimum selected log-height \(L^\omega\), \(0<\omega<1\) fixed, and \(19/20<\tau<1\). A macro-tree shape is a specified finite rooted ordered tree, allowed to depend on X. Its nodes represent literal selected prime occurrences. The child test attached to each shape node and its own dyad is specified independently of the other actual sibling choices (it may depend on the global scale X, that node and its dyad). This is needed for the subsequent harmonic product upper; an arbitrary set of labels chosen in response to another sibling is not covered. At each internal node in a parent dyad \((P,2P]\) of lower log-height \(v=\log P\), use the genuine eligible neighbor \(D(p)=p-2e(p)\). Select an ordered decreasing list of distinct prime factors \(q_1,\ldots,q_r\), \(r\ge1\), corresponding by rank to the child shapes. They obey
\[
 \begin{gathered}
 d=\prod_{i=1}^r q_i,\quad d\mid D(p),\quad
         v-W_+\le\log d\le v-W_-,\\
             v^\tau\le W_-\le W_+\le\delta_0 v,\qquad
             \log q_i\ge 2W_+ \quad\hbox{for every i},              \tag{1}
 \end{gathered}
\]
where \(\delta_0>0\) is fixed sufficiently small, and the endpoints \(W_\pm\) may depend on the shape node and its parent dyad. All selected children belong to actual prime dyads of lower log-height at least \(L^\omega\); use the fixed ratio-two grid for these dyads. All unselected factors belong with their literal multiplicities to the actual integer cofactor \(a=D(p)/d\). These are the only size restrictions; in particular the log heights of different children may be arbitrarily disparate within this range. No common interval of comparable child sizes is required. Further local admissibility conditions on the whole product can only reduce the upper bound below.

The arity \(r\le v/(2W_+)\) may grow. Condition (1) implies that a selected product \(d\) contains every factor of \(D(p)\) of at least that log-height: its cofactor has log-height at most \(W_++O(1)\), strictly smaller than the least selected factor, so none of the selected factors repeats. Every integer \(N\le3P\) is divisible by at most one such product with the given residual range, even for an arbitrary allowed family of these products. If a second distinct product divided it, an extra prime of log-height at least \(2W_+\) would divide its residual of log-height at most \(W_++O(1)\), contradiction. The rank order removes permutation multiplicity. The complete actual prime genealogy beneath all selected children and all residual cofactors is retained.

Suppose a family \(\mathcal D\) of such products is defined by the required actual child classes on their own dyads, and any additional restrictions on d. Write \(s=\sum_{d\in\mathcal D}1/d\) and \(J(N)=1_{\{\exists d\in\mathcal D:d\mid N\}}\), so \(J(N)=\sum_d1_{d\mid N}\in\{0,1\}\) for all \(N\le3P\).

We will use the following uniform local **reciprocal-prime upper** for \(\pi_v\), the reciprocal prime probability on \((P,2P]\):
\[
              E_{\pi_v}J(D(p))
                   =s(1+O(v^{-\xi}))+O_A(v^{-A})                \tag{2}
\]
for some fixed \(\xi>0\) and every fixed \(A>0\). The arity and allowed child sets do not enter its constants. This does not assert relative precision for sets of super-logarithmically small s.

Indeed all selected tags exceed \(\exp(2v^\tau)\), far above the fixed marker bands with log-height \(O(v^{1/4})\). On a representation \(N=m h\) by the fixed marked product m, \(J(N)=J(h)\) and the complementary weight \(J(h)\rho_T(h)\) times the required fixed class character is bounded by one. Thus the original Theorem 12/Lemma 14 apply exactly as in R57, with no growing-arity version. For each fixed d the free integer cofactor has log-height at least \(v^\tau\). With the same marker-band reciprocal mass \((1/20)\log v+O(1)\), omitted-marker loss relative to \(P/d\) is \(O(v^{1-\tau-1/20+o(1)})\) on the log-weighted prime side, smaller on the presieved model side, and the squared-marker loss is negligible. All tag prime factors are above the cutoff of the free-variable sieve. The bare model main per actual d and sign is \(P/(2d)\), up to arbitrary fixed-log relative precision, by the same elementary CRT inclusion-exclusion. Hence the log-weighted dyad comparison is \(P s(1+O(v^{-\xi}))+O_A(P v^{-A})\) for both signs, after discarding prime powers.

To see the constant \(1+o(1)\) on reciprocal *probability*, not merely a bounded density ratio, use dyadic subdivision down from each endpoint \(tP\), \(1\le t\le2\), and from P. Retain intervals whose lower endpoints are at least \(P\exp(-W_-/2)/2\). At every retained scale the identical fixed d tags still leave free log-height at least \(W_-/2-O(1)\), so the above marker and model estimates continue uniformly (log-height of the parent is comparable to v, with the same power margin). Sum the geometric interval lengths. The omitted lower tail is negligible in absolute log-weighted mass because \(J\le1\) and its scale is exponentially smaller than P. This yields, uniformly in t, the log-weighted count on \((P,tP]\) with main \((t-1)P s\), error \(O(P v^{-\xi}s)+O_A(P v^{-A})\). Partial summation against \(1/(p\log p)\), and division by the ordinary reciprocal-prime mass via PNT, prove (2), decreasing \(\xi\) if necessary. The proof uses only the fixed-band comparison from the preceding rounds, not a putative conditional prime law on an individual product.

## 2. The harmonic product budget for unequal, unrestricted log heights

For each child shape i let \(b_i\in[0,1]\) be a uniform upper bound on its reciprocal-prime fraction in all allowed child dyads, with the same global X and minimum log-height convention. We claim
\[
              s\le (1+O(v^{-\xi_0}))\prod_{i=1}^r b_i              \tag{3}
\]
with some fixed \(\xi_0>0\), independent of the arity or imbalance. For unary selection we will moreover have
\[
                           s\ll \delta_0 b_1 .                    \tag{4}
\]

Partition the tag primes into the ratio-two prime dyads. Let \(m_c\) denote the ordinary reciprocal prime mass of such a complete cell c. Include all cells meeting the broad tag range
\(\log q\in[2W_+,v]\), with full cells at endpoints. The estimates
\[
 m_{\max}\ll 1/W_+,\qquad
 M=\sum_c m_c\le\log(v/(2W_+))+O(1),\qquad
 \prod_c(1-m_c)^{-1}\ll v/W_+                                    \tag{5}
\]
follow from prime harmonic sums; for the product use \(\log(1-m_c)^{-1}\le m_c+O(m_c^2)\). Cells below the allowed child log-height threshold may simply be removed. In a cell the eligible reciprocal mass for rank i is at most \(b_i m_c\).

First sum the eligible products whose prime factors occupy distinct cells. The rank assignments are then determined by the descending order of the cell indices. For a cell list admitting such a product, the weighted product sum is at most \(\prod b_i\) times the corresponding unfiltered harmonic product sum over the full cells. The products obtained by enlarging in this way have log-heights within \(r\log 2\) of the originally specified interval, and least log-factor at least \(2W_+-\log2\). Since \(r\le v/(2W_+)\) and \(W_-\ge v^\tau\), we have \(r\log2=o(W_-)\). On the enlarged product set each integer in \([P,2P]\) is still divisible by at most one product, by exactly the same residual-versus-least-factor argument. Also \(P/d\ge e^{W_-/2}\). Counting multiples in this integer interval, with relative rounding error \(O(e^{-W_-/2})\) per d, gives
\[
                \sum_{\text{enlarged products}}1/d
                            \le1+O(e^{-W_-/2}).
\]
Different cell lists produce different numbers because the prime labels are distinct; no factor of \(r!\) is inserted. This bounds the distinct-cell part of s by \((1+o(1))\prod b_i\).

For products with a cell tie, let \(r_c\) be the number of selected labels in cell c. The actual rank classes inside that cell may be different. Dropping distinctness and within-cell order, the sum of their reciprocal products is still at most \(\prod b_i\prod_c m_c^{r_c}\): it is enough to sum the prime choices independently as an upper bound, not to assert that the actual labels of the parent are independent. Sum over all cell occupancy sequences with any \(r_c\ge2\), now dropping even the arity and near-full-product restrictions for this positive upper. Their dimension-free bound is
\[
    \sum_{\substack{r_c\ge0\\\exists\,c:r_c\ge2}}\prod_c m_c^{r_c}
           \le\left(\sum_c m_c^2\right)\prod_c(1-m_c)^{-1}
           \ll \frac{v(1+\log(v/W_+))}{W_+^2}
           =O(v^{-\xi_0})
\]
for a fixed \(\xi_0<2\tau-1\). Thus even all potential within-cell rank permutations are paid; no exceptional tied cell without the factor \(\prod b_i\) has been silently discarded. Combining the two contributions proves (3). This is where broad log-height windows and arbitrary rank imbalance are genuinely allowed.

For r=1 the selected q lies in \(\log q\in[v-W_+,v-W_-]\). Enlarging by full dyads gives ordinary reciprocal mass \(O(W_+/v+1/v)\ll\delta_0\). With the eligible child fractions this proves (4). It is substantially sharper than the general bound (3) on a unary longest-child choice.

## 3. An exponential budget for arbitrary specified depth and shape

At a bottom node prescribe a fixed bounded negative standardized interval in G:
\[
                      -A_0\sqrt{\log q}\le G(q)
                                    \le -a_0\sqrt{\log q},
                  \qquad A_0>a_0>0.                              \tag{6}
\]
Here G is as in R58: zero slope, bounded actual terminal values, and positive R55 Gaussian variance. Choose the interval once and for all. By the actual Gaussian limit its fraction in every sufficiently large prime dyad is at most some \(b_0<1/2\), and it has a positive lower fraction for the positive construction of R58. The strict inequality \(b_0<1/2\) follows because the interval is contained in a strictly negative half-line of the centered nondegenerate limiting Gaussian. Fix \(b_*\in(b_0,1/2)\).

Let \(B_{\mathcal T}\) bound the reciprocal-prime fraction of a specified selected subtree shape \(\mathcal T\), uniformly over its allowed dyads under the fixed global X. Let K be the number of bottom leaves (literal selected occurrences), U the number of unary internal nodes and B the number of other internal nodes. A finite rooted tree obeys \(B\le K-1\), regardless of arities. By (2)--(4), uniformly at every internal node,
\[
 \begin{split}
 B_{\mathcal T}&\le\rho B_{\mathcal T_1}+O_A(L^{-A})
                                 &&(r=1),\\
 B_{\mathcal T}&\le(1+\varepsilon_X)\prod_{i=1}^r B_{\mathcal T_i}
                                      +O_A(L^{-A})&&(r\ge2),      \tag{7}
 \end{split}
\]
where \(\rho<1\) is a fixed small constant if \(\delta_0\) is chosen sufficiently small, \(\varepsilon_X=o(1)\) is uniform since all parent log heights are at least \(L^\omega\), and A may be requested as large as desired after increasing the fixed local accuracy by \(1/\omega\). This upper ignores all additional residual tests, so remains valid for any such more restrictive actual population. The constants are independent of depth, arity and imbalance.

For clarity the accumulated additive error in (7) need not be multiplied by an exponential number of assignments. Bottom fractions are at most \(b_0\). By induction from the leaves, all subtree fractions are at most \(b_*\) for sufficiently large X: unary has strict margin, while \((1+\varepsilon_X)b_*^2+O_A(L^{-A})<b_*\). Define ideal bounds \(I_{\rm leaf}=b_0\), \(I_{\mathcal T}=\rho I_{\mathcal T_1}\) on unary nodes, and \(I_{\mathcal T}=(1+\varepsilon_X)\prod_i I_{\mathcal T_i}\) on branching nodes. They also lie in \([0,b_*]\). On that cube the product map has maximum-supnorm Lipschitz constant at most \(r b_*^{r-1}\le2b_*<1\) for every \(r\ge2\). For large X its coefficient \(1+\varepsilon_X\) preserves a strict margin. Thus comparing the actual subtree bound to I costs a uniformly bounded geometric sum of the fixed additive errors, with no dependence on the total number of nodes. Equivalently, if each child is at most \(I_i+C L^{-A}\) and at most \(b_*\), (7) implies the same error with a single sufficiently large constant C at the parent.

It follows that on the original prime dyad
\[
 \boxed{\quad
 B_{\mathcal T}\le b_0^K\rho^U(1+\varepsilon_X)^B
                         +O_A(L^{-A})
            \ \le e^{-c(K+U)}+O_A(L^{-A}) .\quad}                 \tag{8}
\]
The fixed \(c>0\) uses \(B\le K-1\); for large X the \(e^{o(K)}\) factor is absorbed. This bound applies to any specified ordered shape satisfying the actual product/cut conditions (1) and a minimum selected height. It includes arbitrarily unbalanced retained-mass allocations, unequal depths and chains of unary large-child selections. It does not sum an exponential-in-size family of post-hoc shape choices; a union over a specified polynomial-in-L number of shapes is possible by requesting more accuracy and paying the stated union count, but an unrestricted union requires a different argument. No claim is made for residuals below the stated marked range or for near-full products whose individual factors are not larger than the residual (where uniqueness can fail).

## 4. Standardized-piece deficit: the exact mass budget and optimal order

Assume in addition the actual residual cofactor a of every selected internal occurrence has \(|G(a)|\le C\sqrt{\log a}\), with a fixed C. The labels and residuals are the actual ones in the same tree; there is no estimate on the rest of a subtree needed except this numerical complete-additive value. On the whole selected macro-tree, the selected bottom prime occurrences together with the residual integers are its additive pieces. Their log heights telescope exactly:
\[
 \sum_{\text{bottom}} \log q+
 \sum_{\text{selected internal}} \log a
                =\log p+
                   \sum_{\text{selected internal }v}
                                  \log(D(v)/v).
\]
Every selected nonterminal label exceeds \(\exp(L^\omega)\), so the local log shift is \(O(e^{-L^\omega})\). The actual full genealogy has \(O(L)\) literal vertices (the R02/R41 elementary bound), hence this total equals \(\log p+o(1)\). The number of pieces is \(K+U+B\le2K+U\). The exact additive recurrence for G costs \(O(U+B)\) in total shift discrepancy. With the bottom condition (6) and the residual bound, positivity of log heights and Cauchy now give
\[
                    |G(p)|\ll \sqrt{L(K+U)}+K+U .                 \tag{9}
\]
No factor-balance or common-height hypothesis is used here.

If such a specified shape is to provide a prime fraction at least \(L^{-A_0}\) for a fixed \(A_0\), request \(A>A_0+1\) in (8). Necessarily \(K+U=O(H)\), and the deterministic complete-piece bound (9) yields \(|G(p)|=O(\sqrt{LH})\). A fixed linear deficit would require leaving the bounded-standardized-piece or selected-shape framework. An arbitrarily deep unary retention sequence cannot improve the conclusion merely by spreading its residual mass among many near-equal pieces: each unary selection has the actual reciprocal cost (4). The R58 genuine balanced construction reaches the order \(\sqrt{LH}\) on an inverse-log-density cohort, so this is an order-optimal bound for the preceding specified-shape mechanisms even after unequal-height allocations are allowed. The argument does not purport to bound all genealogical deficits this way: the unrestricted true tree has many more occurrences, and its signs/large-deviation mechanism need not be represented by any prescribed negative-bottom selection.

## 5. Exact finite-palette pressure lower and its limit

There is a fixed-parameter positive consequence of the actual R58 lower, even under the finite-terminal alternative. Let F be any of the nonnegative bounded-terminal genealogy observables with positive slope \(c_F\) to which R55's positive variance applies. Under finite E take \(G=F-c_F\log\). For the weight of R02/R03 one may take the exact defect \(F(p)=\log(M(p)/p)\): its complete additive extension has exact local shift discrepancy \(\log(D(p)/p)\), uniformly bounded values at terminals (0 or a log shift of their gap), and positive slope by R04. It is not proportional to log since \(F(7)=0\) while the slope is positive, so R55's positive variance argument applies. The full charge Q or the internal occurrence count is another example.

Fix \(\lambda>0\). The R58 cohort lower (1) and its actual deficit (4) give, for any fixed \(\gamma>0\) with \(K\asymp\gamma H\),
\[
 \sum_{X<p\le2X}e^{-\lambda F(p)}
         \gg X^{1-\lambda c_F}\exp(c\lambda\sqrt{\gamma L H}
                                              -C_\epsilon \gamma H-O(H)).
\]
The negative-deficit constant in the leaf budget may be chosen independently of \(\gamma\) for fixed G; only the starting threshold, requested fixed precision and population constants can depend on \(\gamma\). Therefore, by choosing a sufficiently large fixed \(\gamma\) for any required fixed \(C>0\), then taking X sufficiently large, we obtain
\[
          \boxed{\quad
            \sum_{X<p\le2X} e^{-\lambda F(p)}
                   \ge X^{1-\lambda c_F}\exp(C\sqrt{L H}) ,
             \qquad C>0\ \text{fixed} .\quad}                    \tag{10}
\]
This is an actual prime-pressure lower with the fixed physical observable and fixed \(\lambda\), not a limit \(\lambda\downarrow0\) or an average over newly resampled roots. In particular any valid fixed power upper \(O(X^{1-\eta})\) for this same weight under finite terminal support must have the strict inequality \(\eta<\lambda c_F\); equality even with an arbitrary fixed log-power allowance is excluded. For the exact \(F=\log(M/p)\) this comparison keeps the precise R03 weight, not a different proxy. The R03 finite-palette upper supplies some positive \(\eta\) but not the competing equality or larger exponent. The same limitation holds if another soft Ford upper only gives a strictly smaller exponent.

The gain in (10) is subpower; it does not show an exponent greater than \(1-\lambda c_F\) or a low-history \(F=o(L)\) population of size \(X^{1-o(1)}\). Under finite terminals the pressure lower from moderate deficits is compatible with the existing power upper. A fixed-fraction deficit or sufficient large-pressure exponent still needs a new arithmetic rare-seed supply, some independently controlled nonstandardized residual contribution, or a different mechanism. In particular the density budget shows why simply selecting more near-full unbalanced or unary branches in this fixed marked transfer architecture cannot manufacture the required linear deficit at inverse-log density.
