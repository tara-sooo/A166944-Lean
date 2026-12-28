# From the improved accelerated source to every fixed occupation moment

Supplement to the R28 far/near occupation analysis. The statement below is a consequence of the strengthened accelerated positive-source bound (the one with arbitrary inverse-log precision), not a consequence of the earlier merely o(1) error on far occupation. This distinction is essential for moments. The arithmetic objects are exactly the stopped, size-biased prime paths of [Round 23](../round-23/poisson-renewal-and-full-itineraries.md). In particular the increments are not assumed independent.

## 1. Inputs and statement

Write \(U=\log Y\), \(J=[Y,Y^A]\) with fixed \(A>1\), and let \(N_J\) be the number of actual visits to primes in this box in a path from a high starting prime. Initial roots are averaged with their usual log-prime weights on dyads tending to infinity. All limits here refer to this high-root ensemble limit, followed by \(Y\to\infty\). The box is finite for fixed Y, so its occupation-count and joint finite-label distributions have such limits by the exact first-passage measure and then the remaining finite terminated path. Let \(w(q)=1/q\) on the true prime graph.

For a fixed sufficiently small \(r>0\) put \(\alpha=1-r\), and use the accelerated process whose intermediate near transitions have log-height reduction at most \((\log p)^\alpha\). A far arrival is the child of an actual far transition. Let \(\widehat N_J\) be the number of these arrivals in J, and \(N_J^{\rm near}=N_J-\widehat N_J\) its true near arrivals, in the high-root limit. Use the following actual results of the strengthened R28 accelerated-source calculation:

* For every fixed M, the measure \(\widehat\rho\) of expected far arrivals obeys
\[
 \sum_{q\ge Y}(\widehat\rho(q)-w(q))_+\ll_M U^{-M}.      \tag{a}
\]
* The ordinary prime source has the genuine fixed-length near-chain estimate, for every fixed integer h≥1,
\[
 \sum_{p\ge Y} w(p) K_N^h(p,[Y,\infty))
          \ll_{h,r} U^{-hr+o(1)}.                     \tag{b}
\]
Here K_N denotes the substochastic kernel taking only actual near transitions before stopping. Formula (b) counts transitions at their actual states; it does not replace their conditional source by a uniform prime.
* The initial near-only block has vanishing contribution to every fixed finite box in the high-root limit, and the accelerated arrival/Green identity is exact. Consecutive far arrivals lying in J are separated by true log-height drop at least \(U^\alpha\), so \(\widehat N_J\le C_A U^r+1\).
* The inequalities are available for arbitrarily small fixed r (after choosing the auxiliary exponents in the stated order). Adopt all external and terminal assumptions required for these inputs.

Then for every fixed integer \(j\ge1\),
\[
 \mathbb E\binom{N_J}{j}
       \longrightarrow \frac{(\log A)^j}{j!},\qquad
 \mathbb E (N_J^{\rm near})^j\longrightarrow0.           \tag{c}
\]
In particular the full visit count, not only its far projection, converges in every fixed moment to the same Poisson law already obtained in distribution in Round 23. These are actual mean moments, not formal derivatives of an approximated generating function.

## 2. Factorial moments of the actual far count

Fix m≥1 and choose r so small that \(2mr<b\), where \(b>0\) is the fixed ordinary itinerary exponent in Round 23. Define the expected continuation reward
\[
 f_j(p)=\mathbb E_p\binom{\#\text{ future far arrivals in }J}{j-1}
       \qquad(p\in J).
\]
For j=1 this is identically 1. Count each chronologically ordered selection of j distinct far arrivals on an actual path once, by its first selected state p. The Markov property and the definition of the true expected-arrival measure give the exact identity
\[
 \mathbb E\binom{\widehat N_J}{j}
     =\sum_{p\in J}\widehat\rho(p) f_j(p).               \tag{1}
\]
There is no factor of 1/j here: the chronological ordering has already been chosen. Equivalently (1) is obtained first on finite high-root ensembles and then passes to their fixed-box limit.

The deterministic far cap bounds \(f_j(p)\ll_{A,j} U^{r(j-1)}\). Therefore (a), with M chosen larger than r(j−1)+1, gives
\[
 \mathbb E\binom{\widehat N_J}{j}
       \le \sum_{p\in J} w(p) f_j(p)+o(1).             \tag{2}
\]
For an ordinary starting root \(p\in J\), its future far-arrival count is no greater than its original number of interior visits before the exit below Y. On the finite range of the far cap, its factorial reward is thus bounded by the corresponding increasing *truncated* binomial reward on all its visits. Since that reward has sup norm \(O(U^{r(j-1)})\), the ordinary itinerary TV estimate from a dyad \(X<p\le2X\) with \(Y\le X\le Y^A\) gives the upper
\[
 \mathbb E_{p\ \mathrm{in\ dyad}} f_j(p)
 \le \frac{\bigl(\log(\log X/U)\bigr)^{j-1}}{(j-1)!}
            +O_{A,j}\bigl(U^{r(j-1)-b}+U^{r(j-1)-1}\bigr).
\tag{3}
\]
Indeed the Poisson model counts the interior visits excluding the starting state and threshold exit; the model truncated factorial moment is no greater than the full one. If Y is itself a prime, a visit exactly at Y is the threshold exit in the itinerary convention. Its conditional probability in the comparison is at most π_Y(Y)=O(1/Y) plus the itinerary TV error, so omitting or including it in the capped binomial reward costs only the stated error. The possible shortened last bin contributes the stated smaller error or is treated by the partial-interval version. Here the ordinary dyad expectation can use weights proportional to 1/p: in the proof of Round 23 replace the final root comparison \(g=1\) by \(g(s)=1/s\) in Round 21 (2), normalize its integral, and then remove the uniformly relative \(1+O(1/\log X)\) change from log p /p to 1/p. This is the same bounded-variation weighted comparison; no pointwise trajectory approximation is used. Equivalently the weighted dyad estimates can be integrated over their left endpoints as in Round 26.

When summing (3) over whole dyads inside J, the total w-mass is bounded, and both error terms tend to zero for j≤2m. The final dyad pieces have total mass O(1/U); even the deterministic cap reward on these pieces contributes o(1). Ordinary prime Mertens, or dyadic integration by parts, gives
\[
 \sum_{p\in J}w(p)\,
      \frac{(\log(\log p/U))^{j-1}}{(j-1)!}
     \longrightarrow
        \int_1^A\frac{(\log v)^{j-1}}{(j-1)!}\frac{dv}{v}
     =\frac{(\log A)^j}{j!}.
\tag{4}
\]
The replacement of log X by log p in the dyad costs O(1/U) for fixed j. Combining (2)–(4) supplies the desired upper for far factorial moments.

Round 23 also gives convergence of the total visit count in distribution to Pois(log A), and the near-transition event in J has probability o(1): on the log-log-height axis it needs two visits within \(O_A(U^{-r})\) in the slightly extended fixed-length box. This is negligible by the fine/constant bin Poisson comparison (the constant log-bin size costs only O(1/U) in this metric). Hence the far count has the same distributional limit. Apply Fatou to bounded truncations of its nonnegative binomial rewards, then remove the truncations. This gives the matching lower in (4). In particular the raw moments of orders at most 2m of \(\widehat N_J+1\) are uniformly bounded (as positive combinations of factorial moments).

## 3. Removing the near length, also in moments

A path partitions into blocks of near transitions starting at real far-arrival states, together with the initial block whose contribution has vanished. At most \(\widehat N_J+1\) blocks can have any near arrival in J: apart from far starts in J, at most one descending block starts above J and intersects it. A block with at least h near arrivals in J must survive its first h successive near transitions with labels at least Y. Consequently the probability of any such long contributing block in the high-root limit is at most
\[
 \sum_{p\ge Y} \widehat\rho(p)\,K_N^h(p,[Y,\infty))
       \ll_{M,h,r} U^{-hr+o(1)}+U^{-M},                \tag{5}
\]
by (a),(b), since the kernel survival test is between 0 and 1. This is an actual conditional-block bound, not an unweighted rare-root bound applied to an arithmetic path.

Select h fixed with hr>m+2 and M>m+2. All paths have \(N_J^{\rm near}\ll_A U\) by the true factor-size decrease at each nonterminal step. Thus the long block event contributes \(o(1)\) even to the m-th near-count moment. On its complement
\[
 (N_J^{\rm near})^m
       \le h^m(\widehat N_J+1)^m\,
                       1_{\{\text{some near arrival in }J\}}.
\]
The last indicator has probability o(1). Cauchy–Schwarz and the already bounded far moment of order 2m therefore bound this expectation by o(1) as well. This proves the second assertion in (c), for m arbitrary. The argument also explains why it would fail with just the previous qualitative far mean: (5) needs the arbitrary inverse-log bound on the positive source defect.

Finally the difference between any fixed polynomial moment of the original count and that of its far count tends to zero by the just-proved near moment bounds and Hölder, using twice the desired moment order if necessary and making r smaller at the beginning. This proves (c). The length parameter and norm choices vary with the fixed moment order; there is no assertion about a growing moment order or convergence of unbounded exponential moments. In particular this does not furnish a positive probability of reaching a new genuine terminal. Even all fixed occupation moments of a high box do not identify its rare individual arithmetic labels. The conclusions remain conditional on the stated external arithmetic-transfer inputs, not on an independent full proof of those inputs.
