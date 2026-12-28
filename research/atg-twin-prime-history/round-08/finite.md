# Finite checks at the actual first index

We keep $Q=6,\ h=36,\ B=2^{36}$ throughout. Each increasing pair $(b,c)$ must satisfy $B/2<b<c\le B$, $b,c\equiv23\pmod{30}$, $Q\mid(c-b)$, $Q(c-b)\le b$, the same number $d$ of leaves and equal traces through $d-1$ as in [Round 07](../round-07/multiplicity.md). The shifted label is $(c+2)/(b+2)$. The raw signed determinant of two pairs is $bq-cp$.

## 1. A search with no numerator cap

[C++ search](census.cpp) and [output](census.txt). Use all products $w=xyz$ of three of the [102 upper twin primes through 3931](../round-07/Colours.lean), with repetition and without permutations. Keep primes $25w-2$ in the window. Trial division uses the complete prime sieve below $2^{18}$. The endpoint $2^{18}$ itself is composite. Every root has two lower leaves 5 and three upper leaves $x,y,z$. Thus $d=5$ and the traces through order 4 are $2(2/7)^j$. This also follows from the first four terms of the [normalised pencil](../round-03/seven-traces.md) since the root closure is of degree 5.

| Quantity | Count |
| --- | ---: |
| Roots | 3,071 |
| Pairs after the gap test | 1,876,356 |
| Distinct shifted labels | 1,843,454 |
| Largest number of pairs with one label | 26 |

To search for the minimum absolute determinant, sort by the raw ratio $c/b$, using 128-bit cross products. These ratios are distinct since each is reduced. For each left row scan the subsequent rows. For each new candidate compute the determinant exactly, admitting only disjoint rows with different shifted labels. Stop as soon as a determinant is at least four times the best so far. Indeed later gaps of raw ratios can only increase and the product of the two denominators always lies in $(B^2/4,B^2]$. No floating point comparison is used.

The minimum **in this family** was attained at
$$
 (b,c)=(47137927973,47300680223),\qquad
 (p,q)=(44683096823,44837373323).
$$
The raw determinant is $15432750$, with $15432750^3<B^2$. The shifted determinant is $-1518750$, certifying different labels. The search imposes disjointness across the two rows. This particular answer also passes the tests on all six pairs. The search is not a proof of minimality in the full window.

[TrialSix](TrialSix.lean) verifies a divisor test on the two unit classes modulo 6. [ScaleOne](ScaleOne.lean) checks the four primes, their histories, the eleven distinct upper factors, both determinant values, the two gcds and the six contacts. It also checks the traces by powering four explicit integer matrices. In leaf order $5,5,x,y,z$, the matrix in the code is $7xyz\,H$ from the normalised pencil. For $1\le j\le4$ its trace of the $j$th power is $2(2xyz)^j$. The identification of the matrix with the general pencil is on paper. The Lean checks concern the explicit entries. The two reduced numerators in the minimum exceed $B^{5/12}$, so this example is outside the extra cap used for counting labels.

## 2. A separate example with the cap

[The Python check](check_tensor.py) also takes $A=25\cdot7^6$ and $b=Au-2$ for the following twelve upper primes,
$$
 19081,19429,20899,21019,21061,21193,21319,21493,
 21601,22039,22111,22159.
$$
It checks primality by division, recursively constructs the history polynomials, and checks the first eight traces at degree 9. Every pair meets the gap and congruence conditions. All 66 labels are distinct. Each numerator $v$ satisfies $v^2\le2^{29}$, or $v\le B^{29/72}$, with $29/72<5/12$. There are 2,970 ordered pairs of rows with disjoint endpoints and distinct labels. Splitting the roots six and six gives a full grid of 15 horizontal and 15 vertical choices. Frequency across the whole window is not claimed.

## 3. Local matrix checks

On the six rows of §1 the shifted binary monomial matrix has rank 6. Replace two rows by two of label $1321/1303$ from the same family, using $25a^2u-2$ for $a=1033,1051$ and $u=1303,1321$. The shifted rank drops to 5 while the raw rank stays 6. The code compares greedy Newton orders with every determinantal divisor and least-valuation rational pivots at 2 and 3.

For the four outside legs grouped together, use columns indexed by $0\le i,j\le 2D$ with entries $(b+2)^{2D-i}(c+2)^i(p+2)^{2D-j}(q+2)^j$ on disjoint rows with different labels, $D=5$. This removes duplicate monomials. The first example gives six rows and rank 6, with orders $(0,1,3,3,4,4)$ at 2 and $(0,1,1,2,6,7)$ at 3. The repeated-label test gives 18 rows and rank 10. This second test uses a restricted set of edges. The [output](replay.json) includes these computations and 1,969 spacing tests on small sets of integers. The [grid calculation](grid-price.md#5-why-the-auxiliary-factor-matters-at-2) and [triangular test](forbidden-pairs.md#5-first-scale) use [check_grid.py](check_grid.py) and [grid.json](grid.json).

## 4. Reproduction and scope

From this directory with the repository's Lean 4.33.1 on PATH, Python 3.10+ and g++ supporting 128-bit integers, run

    sh verify.sh

The script builds the small dependencies and the eight local Lean modules with warnings as errors in a fresh directory. It runs all three computations and compares their output byte for byte. The Lean modules use only core imports and earlier rounds. The asymptotic arguments, the general matrix calculation, the search minimum, and the twelve-root example are outside these kernel checks. No proof of twin-prime infinitude is claimed.
