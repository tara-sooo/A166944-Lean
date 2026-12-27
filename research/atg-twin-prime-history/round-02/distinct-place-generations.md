# A growing sequence of distinct-place generations at one true prime

This answers a specific question from the starting research program: do actual pre-coalescence prime histories, not an independent residue model, supply a growing number of layers of *different* finite places on the very same input? Yes for the multiplicative genealogy below, if no large twin terminal is met. The global comparison needed to exclude that alternative is **not** proved.

## The arithmetic statement

Write \(L=\log X,\ H=\log L\). For a prime \(p>3\), take \(e(p)\in\{-1,1\}\) congruent to \(p\bmod 6\) and \(D(p)=p-2e(p)\). If \(D(p)\) is prime, stop at \(p\); otherwise its children are *all* prime factors of \(D(p)\), with multiplicity. They exceed 3 and are strictly smaller than \(p\). Consider roots \(X<p\le2X\), and put
\[
 j=\left\lfloor\frac{H}{40\log H}\right\rfloor,\qquad
 Y=\exp((3j+6)H).
\]
Outside an absolute exceptional set of \(o(X/L^2)\) genuine primes, all occurrences of a prime \(q>Y\) through depth \(j\) have **different labels**, including across different depths of one tree. If the root does not encounter a terminal \(>Y\) before depth \(j\), then uniformly for \(0\le d\le j\),
\[
 A_d=\sum_{\substack{q\text{ at depth }d\\q>Y}}\log q
      =\log p+O(\sqrt L\log Y)=(1+o(1))\log p.                 \tag{1}
\]
In particular this applies on almost all of any actual dyadic rough Chen population of size \(\gg_\eta X/L^2\) under finitely many twins, since its finitely many terminal labels are eventually below \(Y\). It does not assert any coalescence bound after depth \(j\). No algorithm to find any prime factors is used.

**Moment bound.** Let \(B_k(p)\) be the number of node occurrences up to depth \(k\), root included. For \(1\le t\le8\), with an absolute sufficiently large \(C\),
\[
 M_{k,t}=\sum_{3<p\le3X}\frac{B_k(p)^t}{p}
 \le C^{(k+1)t}H^{kt+1}.
\]
Indeed for \(m\ge5\) supported on at most eight primes all at least 5, \(m\mid D(p)\) implies \(p\equiv \pm2\bmod m\) and \(p\ge m-2\). The first \(O(1)\) possible terms up to \(2m\) cost \(O(1/m)\); Brun–Titchmarsh on the successive dyadic intervals of scale \(2^a m\) costs \(O(1/(a\phi(m)))\) per interval. Thus the reciprocal sum is \(O(H/m)\); the unweighted count for \(X<p\le2X\) is \(O(X/m)\) directly by progression length (or zero for \(m>2X+2\)). Here \(\phi(m)\gg m\) for these supports. The base case is the usual reciprocal-prime bound. For a nonterminal,
\[
 B_{k+1}(p)=1+\sum_{q\mid D(p)}v_q(D(p))B_k(q).
\]
In expanding a power, group equal child primes and use
\(v^r=\sum_{a\ge1}(a^r-(a-1)^r)\mathbf1_{v\ge a}\), with \(\sum_a(a^r-(a-1)^r)/q^a\ll_r1/q\). For \(b\) distinct groups, \(r_i\ge1,\ \sum r_i=s\le t\), the resulting upper bound is \(O_t(H)\prod_i M_{k,r_i}\). Only true children of decreasing parents are needed before enlarging the sums. Since \(ks+b+1\le (k+1)t+1\), induction proves the bound, including the constant terms at terminals. Applying the unweighted root count in the last step gives
\(\sum_{X<p\le2X}B_j(p)^8\ll X(C H)^{8j}\). Hence the number with \(B_j>\sqrt L\) is \(O(X L^{-4+1/5+o(1)})\).

**Label collision count.** If a label \(q>Y\) is repeated, pick the largest such \(q\), two occurrences, their common prefix from the root, and the two paths from their last common ancestor. Neither occurrence is an ancestor of the other. All proper ancestors on the two paths have labels \(>q\) and the only shared occurrences are the common prefix; different abstract interior nodes cannot have the same label by maximality. The shape has at most \(2j\) edges and there are \(O((j+1)^3)\) length choices. For fixed labels, each interior parent satisfies \(m\mid D(p')\) for the product \(m\) of its one or two designated children. In particular two copies of \(q\) at the same parent require \(q^2\mid D(p')\), not just \(q\mid D(p')\). To upper bound the number of roots for a fixed shape, first sum the root using \(O(X/m)\). Then eliminate successive interior parents carrying a reciprocal label using \(\sum_{p':m\mid D(p')}1/p'\ll L/m\); even the integer progression bound suffices here. Constraints of distinctness may be dropped for this *upper* bound after the correct moduli have been imposed. The two fixed leaves contribute \(q^{-2}\). Summing gives
\[
 O((j+1)^3X(CL)^{2j}\sum_{n>Y} n^{-2})\ll X/L^4.
\]
We count roots admitting a shape, not all embeddings with every possible choice of identical factor slot.

**Conservation of high mass.** Freeze a node as soon as its label is \(\le Y\), retaining it on the frontier thereafter. If there is no early high terminal, expand every other open node to its genuine children. Write \(N_d\) for the product of the (positive unsigned) labels on this frozen frontier. Every expansion multiplies the product by \(D(q)/q=1+O(1/q)\). Thus
\[
  |\log(N_d/p)|\ll B_j/Y\le\sqrt L/Y\quad (0\le d\le j).
\]
The whole frontier has the same terminal exponent vector \(\Phi\) and upper product \(M\) as \(p\). Its high labels are exactly the ordinary high-node labels at depth \(d\); no descendant of a frozen node could be high. Removing the low frontier costs at most \(B_j\log Y\). This proves (1), and also exhibits \(j+1\) comparable-sized integers on **one and the same terminal fibre**, with mutually disjoint high support of mass \((1+o(1))\log p\) in each. An unconstrained sum over independent generations is not being used.

## An exact common gate for all selected finite places, and its actual price

On two binary registers let \(S\) be the swap, \(\Pi_\pm=(I\pm S)/2\), \(K(z)=\Pi_-+z\Pi_+\). For odd \(z\) the matrix has integral coefficients and determinant \(z^3\). It respects multiplication and \(K(2-z)=2I-K(z)\). Use three binary registers and form one ordered product of \(K_{12}(e(q)q)\) or \(K_{23}(e(q)q)\) for all high labels in the tree, for example alternating the gate location by depth. At each distinct high \(q\) all gates but its own are \(q\)-integral isomorphisms. On its gate the integral splitting at the odd prime \(q\) gives Smith valuation 1 on exactly \(3/4\) of the total dimension, 0 on the rest. All unselected places have unit determinant. Hence the normalized two-leg soft deficiency of this single matrix at \(q\) is exactly
\[
 f_{3/4}(\lambda\log q),\qquad
 f_c(u)=-\log(1-c+c\,e^{-u}).
\]
For \(t>0,\ \lambda=t/L\), the genuine finite-place sum is of order \(j\). More precisely, if the first neighbor is a false rough Chen row whose two factors exceed \(X^\eta\), every descendant at depth \(\ge1\) has \(\log q/L\le b=1-\eta/2\) for large \(X\). Since \(f_c\) is strictly concave and \(f_c(0)=0\), (1) gives for each such generation
\[
 \sum_{q\text{ high at }d} f_{3/4}(t\log q/L)
 \ \ge\ \frac{f_{3/4}(bt)}{b}(1+o(1))
 \ > f_{3/4}(t)+c_{\eta,t}
\]
for a fixed positive \(c_{\eta,t}\) and large \(X\). This is simultaneous on the actual rough population and persists if the gates on different pairs do not commute.

The archimedean operator norm is **exactly** the product of the high primes: submultiplicativity gives the upper bound and the all-zero binary basis vector, fully symmetric on every pair, attains it. The dimension is 8, so the logarithmic Frobenius height differs from the log operator norm by \(O(1)\). It is \((1+o(1))(j+1)\log p\), not \(O(\log p)\). The split premium just proved is a genuine local gain over a single unsplit place per generation, but it is not a contradiction to the global budget. Calling that comparison a proof of a new twin would discard a factor tending to infinity.

## Where one low-height measurement fails, and the remaining positive task

[The shared Taylor-frontier test](GENEALOGY-SHARED-JET-FRONTIER.md) uses one independent variable at each terminal occurrence, with the *same* evaluation and coefficient across all the places. Every nonconstant mixed coefficient is, up to sign, the product of a true antichain of inactive sibling subtrees. On a generation of mass \(A_d\) one actual coefficient captures at least \(A_d/2\), but no single coefficient or common probability distribution captures \(j\log p\): the simultaneous high-label budget is at most \(\log p+O((\log p)/Y)\). The full unmarked coefficient tensor also has a gauge symmetry: translating each independent signed leaf value to 1 is a separate integral unimodular change of its binary coefficient leg. At that reference value every node has constant coefficient 1, and every multilinear coefficient is \(+1\) or \(-1\), by induction on disjoint child variable sets. Hard and integral finite-place local functionals invariant under those independent basis changes therefore do not see the original leaf values in this *unmarked* array. The actual common evaluation must remain part of any proposed measurement.

The unresolved mathematical step is to force a favorable, **common** adelic or arithmetic comparison on the true family: retain the distinguishing local information without paying one full logarithmic height per generation, or establish an independent lower bound for the earlier true-prime envelope observable. Distinct places with large total mass now exist in abundance under the no-large-terminal alternative. Treating the defining arithmetic identities separately at each place or merely multiplying their scalar witnesses does not eliminate that alternative. Paper result, not a Lean proof of the twin-prime conjecture.
