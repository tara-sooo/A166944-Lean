# Two transitions at the actual first scale

Finite computation, 2026-12-28. Use $Q=6$, $B=2^{36}$ and integer numerator cap $Y=\lfloor B^\tau\rfloor$ with $0<\tau<5/12$. Thus $1\le Y\le32767$. The following table concerns the [same-cluster maximum](repetitions.md#1-observable-and-double-count). Here $D_{1,s}(T)$ is a function of the cap. The classification uses the paper cancellation criterion and exhaustive integer computation. Lean checks the two explicit witnesses and selected general lemmas.

| Cap $Y$ | $D_{1,2}(2)$ | $D_{1,2}(3)$ | $D_{1,3}(2)$ |
|---|---:|---:|---:|
| 1–5,238 | 0 | 0 | 0 |
| 5,239–29,142 | 2 | 0 | 0 |
| 29,143–32,767 | 4 | 1 | 1 |

For $s\ge4,T\ge2$ or $s\ge2,T\ge4$ the result is zero. The table does not estimate what happens at higher $n$.

## 1. Why the search can cover the whole interval

Two disjoint occurrences of a pair label in one cluster give a multiplicative rectangle on the four shifted integers. Sort the two rows by their minima. Take the reduced horizontal ratio $v/u$ and the ratio $b/a$ between the two shifted minima. Both exceed 1. Equality would repeat a vertex. Transposing if necessary, order the two reduced pairs lexicographically. The shifted integers are
$$
 g\{ua,va,ub,vb\}.
$$
The scalar $g$ is integral because the four products have joint gcd 1. Each axis consists of two coprime balanced upper products by [the trace criterion](../round-08/cross-gap.md#1-what-is-measured). Hence each product is $1\bmod6$ and a unit modulo 5. It follows that $g\equiv25\bmod30$. There is **no** restriction on the prime factors of this scalar. Conversely these conditions and primality give the history test for every pair, by cancellation.

[rectangles.py](rectangles.py) enumerates all upper primes through 32,767 by trial division. Recursion in nondecreasing prime order lists every product through the bound, with multiplicities. For each degree retain all coprime pairs with $6(v-u)<u$. Strict inequality follows by adding two to the smaller root in the original contact inequality. There are 21,113 candidate labels. For each fixed $u,v$ include every second label with $vb\le32767$. Above this threshold the extreme pair needs $\gcd(vb,ua)>1$, which requires a prime common to $v,a$ or to $u,b$. Inverted prime lists include all such cases. This step matters at the first transition.

Require $6(vb-ua)<ua$ and test both diagonal heights
$$
 \frac{vb}{\gcd(vb,ua)},\qquad
 \frac{\max(va,ub)}{\gcd(va,ub)} .
$$
This leaves 126 primitive rectangles. Scan every $g\equiv25\bmod30$ in
$$
 (B/2+2)/(ua)<g\le (B+2)/(vb).
$$
There are 428,774 scalar trials. Check the actual extreme contact after subtracting two. A Fermat test to base 2 only rejects composites. Every surviving prime is checked by trial division. For each hit recompute the common degree and traces independently from the recursive integer pencils of [Round 07](../round-07/replay.py), and check all contacts. The exact output is [rectangles.json](rectangles.json).

There are 230 four-element sets, each giving two repeated labels. For $Y=23170$ exactly 139 remain. For each pair of distinct sets check every edge of the union against the full list of labels and actual contacts. Exactly three pairs pass even at $Y=32767$. They form a single triangle on three sets, all three unions giving the same six primes. The cap needed by each union is 29,143.

Consequently outside that triangle, a cluster can contain at most one of the rectangles. In a four-element set the only possible multiplicative equality is between the product of the extremes and that of the middle two. It gives two directions. Three disjoint occurrences of one label would give three different rectangles. Two disjoint occurrences of an $s$-shape give $\binom{s}{2}$ different rectangles. All vertices of any repeated shape occur in those rectangles. Thus it suffices to count the repeated shapes on the four- and six-element sets. The [transpose identity](repetitions.md#1-observable-and-double-count) and direct enumeration agree. These checks give the table, including the zero ranges.

## 2. Witnesses for the endpoints

The first witness uses shifted integers
$$
 131485\{403,427\}\{721,793\},
$$
where each pair of sets denotes all products. The smallest cap is set by the two middle entries, whose reduced ratio is $5239/5047$. The extreme ratio has numerator only 3,721. The four primes are
$$
 38204676053,\quad40479892493,\quad42019844813,\quad44522267333.
$$
Their degree is 9 by computation.

The second witness has two rows of three primes. Their shifts are
$$
 14425\{139,151\}\{109\cdot181,\ 139\cdot151,\ 109\cdot193\}.
$$

| Multiplier after removing 14,425 | First prime | Second prime | Third prime |
|---:|---:|---:|---:|
| 139 | 39,558,124,673 | 42,084,519,173 | 42,180,762,773 |
| 151 | 42,973,214,573 | 45,717,715,073 | 45,822,267,473 |

The factor 14,425 has six leaves, all 7. Each root adds three upper primes, so the degree is 9. All eight initial traces agree. Each column gives the same ratio $151/139$ on adding two. The extreme ratio is $29143/25159$. Of the 20 increasing triples 19 shapes occur, with exactly one repeated.

[Repeated.lean](Repeated.lean) verifies primality of all ten roots, compositeness of each shifted neighbour, common-factor histories with the indicated upper factors, dyadic windows, residues, distinctness, contact and height tests at the cap and one below it, and the common vertical ratios. Its first common history is existential. The second common history is explicit. The trace identification uses the paper argument and the exact Python evaluation. Lean does not certify the exhaustive exclusions.

## 3. Controls on the tensor and on larger heights

[square.py](square.py) takes the six primes from the exhaustive output. The four repeated labels have denominators $139,181,19729,20989$. Exactly 24 ordered disjoint witnesses between different repeated labels occupy all 12 off-diagonal cells. The script checks both Bézout maps for the central coefficients and the product version of the [average identity in §4](centre.md#4-application-to-the-monomial-square-without-denominator-bands) at degrees 3 and 14. On the 364 types of length three it checks the one-axis construction and uniform orbit averages under the 24 simultaneous permutations. The finite cover here uses all cyclic shifts. The asymptotic covering bound uses the probabilistic proof. See [square.json](square.json).

[incidence.py](incidence.py) separately tests (1) and the prime-power layer formula on small sets and generated examples, including overlapping copies. It reproduces [the 3,071 roots of Round 08](../round-08/census.txt) of the form $25uvw-2$ with $u,v,w$ from the first 102 upper primes, allowing repetition. This control **drops the cap**. There are 1,876,356 edges and 1,843,454 labels. Edges with coprime products have a unique labelled occurrence, since a reduced numerator of degree three forces no cancellation in any other such occurrence. The other edges are grouped by their least shared prime, then by reduced ratio.

For each fixed ratio the directed graph is a union of increasing paths. For every possible minimum left endpoint keep the edges above it whose right endpoint satisfies the contact with that minimum. Sorted by left endpoint these form a contiguous list within the ratio class. In the resulting graph greedy matching in that order is optimal by taking the first edge of each path and proceeding past both its endpoints. All chosen endpoints satisfy every pair test without the cap. This gives maximum disjoint repeat size **10** at ratio $643/619$, while the maximum frequency over the window is 26. [incidence.json](incidence.json) lists the two ten-tuples. The maximum reduced numerator of this witness is 2,420,305,369. This restricted search makes no claim about an uncapped maximum over all primes.
