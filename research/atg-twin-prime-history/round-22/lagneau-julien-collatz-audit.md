# Two proposed Collatz–twin links: scope and direct checks

## Lagneau's trajectory count

Primary source: [Michel Lagneau, OEIS A319227, 14 Sep 2018](https://oeis.org/A319227/internal). The entry makes a gap-two count conjecture and separately proposes the same bound 2 for any fixed positive even gap. Its Maple program collects a **set of odd trajectory values**, sorts them, and tests adjacent elements of that set for primality and the required difference. For gap 2 this equals counting all actual odd prime pairs differing by 2, since no other odd integer fits between them. For gaps greater than 2 the program's sorted-adjacency convention can differ from counting all prime pairs.

The subsequent [PR 60137](https://github.com/lefttosolve2/open-math-agents/pull/60137), merged 29 Nov 2026, refutes the generalized even-gap statement, not necessarily the original gap-two statement. Its [Left to Solve page](https://lefttosolve.com/p/oeis-a319227) explicitly marks the formal refutation accepted and statement correspondence under review. We inspected those public records and independently verified the particular arithmetic below, not the entire external Lean build.

An ordinary Collatz trajectory starting at 171 reaches 1 in 124 steps, with maximum 9232. Its prime pairs of difference 6 include
\[
 (41,47),(47,53),(103,109),(251,257),(257,263).
\]
Trial division and the exact integer orbit verify all five. Under the stricter sorted-odd-adjacency convention the pair (103,109) is dropped because the orbit also contains 107; the other four survive. Thus either convention contradicts the generalized bound of 2. The smallest starting n giving more than two adjacent-odd gap-six prime pairs in an independent finite check of 1 through 171 is 171. At gap 2 the same trajectory gives only (107,109).

A separate memoized exact odd-iterate scan for all starting integers through 500000 (even starting integers have the same odd tail) found no gap-two count exceeding 2. The two-pair combinations observed were precisely \(\{(5,7),(11,13)\}\) and \(\{(11,13),(17,19)\}\). This is only a finite check. It does not certify the original gap-two conjecture.

## Exact obstruction to interpreting a Collatz partner encounter as a local twin transition

There is a direct quantitative fact, independent of any conjecture about complete Collatz trajectories. Let an odd positive integer \(x\) reach \(x+d\), with fixed nonzero even integer d, after k accelerated Syracuse steps. Write \(a_i\ge1\) for the consecutive powers of 2 removed, \(T_j=\sum_{i\le j}a_i\), \(T=T_k\), \(T_0=0\). The exact integer identity is
\[
 2^T(x+d)=3^k x+C,\qquad
 C=\sum_{j=0}^{k-1}3^{k-1-j}2^{T_j}.
\]
Since \(T-T_j\ge k-j\),
\[
 0<C/2^T\le(3/2)^k-1 .
\]
If \(2^T\ge2\cdot3^k\), then \(|2^T-3^k|\ge2^{T-1}\), giving \(x\le2((3/2)^k+|d|)\). Otherwise \(2^T<2\cdot3^k\), while the distinct powers have integer separation at least 1, giving
\[
 x\le 2(1+|d|)(9/2)^k.
\]
The latter bound, with this constant, covers both cases. Thus an encounter of twin partners with the larger label of order X in one literal Collatz orbit requires \(\gg\log X\) accelerated steps between the two occurrences. This says nothing about the number of such long encounters.

In particular the only one-step Syracuse passage between genuine twin partners is \(3\mapsto5\). For the upward difference 2, the equation \(3p+1=2^a(p+2)\) forces \(a=1,p=3\). For the downward difference 2, \(p=(2^{a+1}+1)/(2^a-3)\); the only positive odd integer possibility \(p=9,a=2\) is not prime. In contrast, in the actual prime-factor genealogy of this project, every genuine endpoint \(p>3\) has its partner as the unique next prime, in one step. The assertion that two primes are in a single Collatz orbit therefore cannot be substituted for the true local genealogy edge or its literal two-cycle.

## Julien's Goldbach-radius map

Primary source: [Sylvain Julien, question of 14 Aug 2015](https://math.stackexchange.com/questions/1397335/twin-prime-conjecture-goldbach-collatz-remix). Assuming strong Goldbach, for \(n>1\) define the least \(r(n)\ge0\) with both \(n-r(n)\) and \(n+r(n)\) prime. Define \(f(n)=n r(n)\) if \(n>1\) and \(f(0)=f(1)=0\).

Here \(r(n)=0\) exactly for prime n, so a prime goes to 0. A composite \(n>1\) has \(r(n)\ge1\), and every subsequent iterate from a composite start m remains composite and divisible by m. It is nondecreasing. Its only possible eventual bounded behavior is equality after finitely many steps, equivalently arrival at a true twin midpoint \(n\) with \(r(n)=1\). Thus, conditional on Goldbach,

* if every orbit is bounded, every composite m divides some actual twin midpoint obtained on its own orbit; in particular the twin primes must be infinite;
* if the twin primes are finite, choosing a composite m exceeding all their midpoints provides an increasing unbounded orbit, with each multiplier at least 2;
* conversely ordinary twin infinitude is not known to ensure even that every composite m divides some twin midpoint, much less that the particular deterministic succession of *least* Goldbach radii reaches one.

The last point is a missing implication, not a proved counterexample to the proposed converse. The source comments recognize the forward implication and express doubt about the converse. No theorem there establishes equivalence. Goldbach itself is assumed, not proved. The additional divisibility requirement and the deterministic monotone dynamics distinguish Julien's proposal from both the original Collatz map and this project's descending full prime-factor genealogy, whose termination at some endpoint is already well founded. Neither proposal yields an independent lower bound for the number of genuine twin endpoints.

