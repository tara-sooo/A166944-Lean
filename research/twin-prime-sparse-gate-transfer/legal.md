# Uniform separation in the original legal graph

Use [the common notation and averaging lemmas](setup.md). The statements here include arbitrary choices depending on the start and its past. We change only the prefix at which we measure progress. This does not settle the full distance problem.

## Theorem A (paper)

There exist absolute constants $a_0>0$ sufficiently small and $A_0$ sufficiently large. Write
$$
 W=a_0 m\log D,\qquad j_*=\lceil A_0\log D\rceil .
$$
From a window exit allow even the following enlarged family of descending histories.

* A small movement may be any positive multiple of 6, with a **total** budget $W$ for all these movements. It need not be legal.
* An uncharged movement must be an actual legal step with prime label $>b$.

After removing $o(n_0)$ origins on a positive proportion of good cuts the following hold.

1. No such history can take $j_*$ uncharged steps. Their labels are distinct and $\le Z$. No reachable site, including an endpoint, has $p(v)>\sqrt Z$.
2. The reachable sets from distinct retained starts have mutual distance $>W$.
3. We may also ensure no reachable site is the source of any edge deleted in either distance truncation of [the parent](../twin-prime-paired-congruences/packing.md).

For the original graph this applies up to **just before** the first step with label $\le b$ that would send the cumulative displacement of such steps over $W$. In particular, no pair of distinct starts contributes a first contact while both are within this budget. No positive number of small steps is guaranteed by this formulation alone. For any given $g(X)\to\infty$, taking $D$ sufficiently slowly tending to infinity gives $W\ge L^2/g(X)$. This comparison concerns the small displacement budget and separation, not the number of legal steps.

## Proof

### Cost of a word of distinct large labels

Fix the field through $M$ and the window information of [§3](setup.md). Fix $j\le j_*$ uncharged labels in $(b,Z]$, all distinct, in one arm. In a pair we first treat words with all labels distinct across both. Before letter $i$ let the new small displacement be $u_i\ge0$, so $\sum u_i\le W$. The site firing $p_i$ is determined by the preceding letters and $u_1,\ldots,u_i$. It must avoid every prime through $p_i^{1/3}$, by legality. In particular it must be a survivor of the field through $M$. For a possible final site with $p(v)>\sqrt Z$ add one test, without a pin, using cutoff $Z^{1/3}$. For this test include the final small displacement as one more variable.

For each firing site the conditional cost at primes above $M$ is bounded in the product by
$$
 \frac{C H^2}{p_i(\log p_i)^2}
$$
and for the optional last site by $C H^2/(\log Z)^2$. Indeed at unpinned primes one may take all the required exclusions together. The separate Mertens factors give the squared logarithms. The cost of overlaps with other sites, marks or window tests is $\exp(O((j_*+1)^2 L/M))=O(1)$ by the nonzero differences in [§3](setup.md). Here one uses that a decision below the exit is outside its own window. For a possible coincidence with the *other* window's tested site above $M$, that site already has a pinned hit $\le Z_0<b^{1/3}$. Such a history is impossible and may be dropped. Pins omitted from the negative tests cost $\exp(O((j_*+1)^2/M))$, and new pins cost at most $3/p_i$. For contacts we use only earlier firing sites, all distinct. A terminal test in the single-arm bound is strictly below all earlier firing sites, even if no small displacement follows the last jump.

### Summing the small displacements

For any fixed field through $M$, the number of surviving lattice sites in every interval of length $V\ge L$ is $\ll V/H^2$. Indeed sieve the lattice by the two forbidden classes per prime through $L^{c_0}$ with $c_0$ small fixed, at level $L^{1/2}$. The fixed-dimensional upper sieve and rounding $O(L^{1/2}(1+H))$ give this uniformly for arbitrary residues. Hence for $1\le r\le j_*+1$ at each successive test, uniformly in the previous choices,
$$
 \sum_{0\le u\le W,\ \text{site survives through }M} e^{-ru/W}
 \ll W/(r H^2).
$$
Partition into intervals of length $W/r\gg L$ and sum a geometric series. The exponential weight can be removed at cost $e^r$ for the entire arm. Thus for $j$ letters without a terminal test the weight at **fixed labels** is bounded by a constant times
$$
 \frac{(C W)^j}{j!}\prod_i\frac{1}{p_i(\log p_i)^2}. \tag{4}
$$
With a terminal test one may multiply this bound by $C W/(\log Z)^2$, using the same argument for $r=j+1$. For $j=0$ use the empty product and the one-test bound. Estimate (4) multiplies over the two arms, with an absolute change of constants. No small history is enumerated, only its distance before each test. All bounds are independent of the mark primes and the initial gap.

### Exceptional histories

Chebyshev summation gives $\sum_{p>b}1/(p\log^2p)\ll1/m$. A history leaving the allowed range is detected by one of the following witnesses.

* A prefix of $j_*$ distinct labels through $Z$, costing $\ll (C e W/(j_* m))^{j_*}=o(1)$ by choosing $A_0$ large.
* A first self-repeat before this, costing $b^{-1+o(1)}$ by [§4](setup.md).
* A site with $p(v)>\sqrt Z$ before either of the preceding events, costing
$$
 \ll \frac{W}{(\log Z)^2}\exp(C W/m)
 \ll D^{-3/2+C a_0}\log D=o(1).
$$
This last test detects even a possible legal label $>Z$ before it is taken. Consequently all searches use the stated ranges and remain inside the strip. One may stop the witness at the first violation, without assuming any control beyond that violation.

For a pair of remaining starts choose the first approach within $W$. The common-letter case was estimated in [§4](setup.md). Otherwise, given the window letters and the two large words $U,V$, the gap satisfies
$$
 |h-\rho_2+\rho_1-\sum_{p\in V} d(p)+\sum_{p\in U} d(p)|\le 2W+4M.
$$
There are $O(W)$ gaps, independent of both marks and the small field. We allow the entire range of final small displacements in this inequality, charging no extra test for the endpoints. Sum (4), the window weights and the gaps. The gap mass is
$$
 \ll W\exp(C' W/m)+b^{-1+o(1)}
 \ll L^2 D^{-2+C'a_0}\log D+o(1)=o(L^2).
$$
Take $a_0$ small for both estimates. The positive witness counts transfer by [the CRT argument](transfer.md). Cut averaging now allows removal of all bad starts and both ends of all bad pairs at cost $o(n_0)$.

The reachable sets are disjoint, so at most one of them contains any given deletion source. The old bounds $O(n_0 L^{-2/3})$ and $O(n_0 H/L)$ for the two sets of deleted edges allow the last removal. This proves the theorem. $\square$

### Exact implication for the earlier costs

For any deterministic memoryless legal rule, take singleton vertices. In the original first distance problem a first meeting has distinct entries, at least one below $Q_1$ or an allowed small physical entry against a start. This follows from protection and deletion of different-source high pairs. In the second problem all entries count. After the first meeting there are no further different entries for this same pair, even with unequal remaining distance budgets. Thus the two functionals are exactly counts of unordered intersecting pairs for their respective deterministic paths. Theorem A rules out every pair whose first meeting takes place inside both indicated prefixes. It does not rule out a later visit to an earlier prefix. In particular it would be incorrect to erase the first portions and start the distance estimate afresh.
