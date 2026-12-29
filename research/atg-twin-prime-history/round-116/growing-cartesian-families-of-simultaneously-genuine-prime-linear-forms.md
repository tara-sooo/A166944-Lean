# Many genuine prime linear forms at the same genuine arguments on exact rough neighbor populations

## The unconditional conclusion

Write L=log X and H=log L. For every sufficiently large X there exists a degree k in {2,3}, dyadic prime intervals I_1,...,I_k, and nonempty finite sets of distinct genuine primes A_i in I_i (1<=i<k), T in I_k, with these properties:

1. The elements of A_1 are in the prescribed least-prime band (X^.12500,X^.12501]. Every other chosen prime factor is at least X^.12502. The sets of factor labels in different coordinate positions are disjoint.
2. For every a_i in A_i and every t in T, simultaneously, the number
     
       p(a_1,...,a_(k-1),t) = a_1 ... a_(k-1) t - 2           (1)
     
   is a genuine prime in [X/2,X-2]. Its neighbor is squarefree with exactly the displayed k factors in increasing order; these are not model probabilities. All products give distinct roots. The selected closing argument t is itself prime.
3. The first k-1 axes can each be taken to have
     
       s = floor((c L/H)^(1/(k-1)))
     
   elements, where c>0 is a small fixed absolute constant. The closing set can have at least X^(2/5) prime elements. Thus on every one of these same arguments a common family of order L/H *different* genuine prime linear forms is prime. When k=3 their slopes are a full Cartesian product of two growing sets of genuine primes, not an anonymous set of semiprimes.

This does not assert a lower for one of k=2 or k=3 separately. The affine coefficients and closing arguments are obtained on the same slab and may depend on X; no fixed preassigned tuple of forms, or pair of primes differing by two, is supplied. The unconditional arithmetic input is the genuinely positive aggregate in round 110 (classical fixed-residue BFI and ordinary switched half-level distribution as specified there). The deduction here is an elementary dense-box argument with an explicit growing number of prime conditions.

## 1. Locate an actual arithmetic box

Round 110 counts at least c0 X/L^2 genuine primes p in the half-slab with squarefree p+2, its least prime q in the above band, and its residual either prime or a product of two distinct primes >=X^.12502. The single root has a unique specification by its increasing factor tuple. Separate the records by total degree k=2 or k=3. For at least one degree the count is >=c0 X/(2L^2).

For that degree, place the k increasing prime coordinates into ordinary dyads [Q_i,2Q_i), Q_i powers of two. Only O_k(L^(k-1)) tuples of dyads can occur: once the first k-1 exponents are chosen, the product slab [X/2,X] permits at most k+O(1) choices of the last dyad. One resulting box has at least c_k X/L^(k+1) genuine edges. For the ambient vertex set in each part use *all* primes of its dyad; membership in a partial band, the order, and every root restriction are tested by the edges. Thus tiny endpoint slices do not invalidate the ambient size estimate. For any nonempty such box, product Q_i is between X/2^(k+1) and X, and each Q_i >= X^.125/2. The ordinary PNT on dyads gives n_i=#V_i asymp_k Q_i/L. No prime-pair asymptotic has been used. Hence the actual edge density among the prime vertices is

    delta = #edges/(n_1 ... n_k) >= c_1/L.                    (2)

Choosing the largest factor as the final coordinate gives Q_k >> X^.43749 for k=3: the product after removal of q is at least X^(.87499)/2, and its largest factor is at least its square root. For k=2 one even has Q_k >> X^.87499. This greater size will allow a polynomially large closing set.

## 2. Exact common-link selection

In any k-partite hypergraph of density d, choose s distinct vertices in its first part of size n. The average density on the remaining parts of the set of tuples joined to *every* selected vertex is at least

    (max(d-(s-1)/n,0))^s.                                    (3)

Indeed for a remaining tuple with m neighbors the proportion of ordered distinct choices is (m)_s/(n)_s. This is at least (max(m-s+1,0)/n)^s. Average the convex function on the right over the actual remaining tuples, whose mean degree is nd. In particular some actual s-element set achieves (3). This is a count of common edges; it does not presume that different primality tests are independent.

Apply (3) successively to the first k-1 coordinates, always on the surviving common-link hypergraph. For example choose c=10^(-3), subject only to large enough X after the fixed density constant c_1. With s as in the statement, for large X it is at least 2. If at step j the previous density d_(j-1) >= 2s/n_j, then d_j >= (d_(j-1)/2)^s. Iterating gives

    d_j >= delta^(s^j) 2^[-(s+...+s^j)] >= (delta/4)^(s^j).

This also verifies every hypothesis of the iteration: s^(k-1)<=cL/H, log(4/delta)<=2H for large X by (2), so each displayed lower bound is >=X^(-2c), while all part sizes satisfy n_i >> X^.125/L. At the last step the common-link on the last part therefore has at least

    n_k X^(-2c) >> X^(.43749-2c)/L > X^(2/5)

actual prime vertices. Subsets chosen earlier have s elements exactly. Since s^(k-1) asymp L/H, (1) holds for that many distinct slopes for every closing t. A label repeated across different parts would give a nonsquarefree diagonal Cartesian tuple, which would not be an edge. Thus a complete surviving box cannot contain such a repetition. The increasing order and unique factorization now ensure that different Cartesian tuples produce different p.

Only actual prime-root records are used in choosing the hypergraph; weighted models or a positive second tensor give no replacement for (2). Conversely, any restriction removing o(X/L^2) of the actual records may be imposed *before* choosing the box, so that every resulting prime p has the retained property. In particular one may require the round-115 separation of the high prime occurrences in each root's genuine tree (for any fixed alpha,rho as there). Its exceptional O(X^(1-epsilon)) is negligible. This does not imply cross-root path independence or collision avoidance between different roots' trees.

## 3. The original twin-versus-semiprime alternative, with an independent arithmetic source

The same argument gives a useful exact dichotomy directly on the original hard-rough Chen scale. The ordinary unweighted theorem of P. Lewulis, "Chen primes in arithmetic progressions", arXiv:1601.02873v4, Theorem 1.3, gives a fixed c0>0 on [X/2,X-2] with p+2 prime or a product of two primes >=X^(1/8), for example in the compatible fixed class p=11 mod 12. Remove prime-power roots in the von Mangoldt version (O(sqrt(X)log^2 X) suffices) and square neighbors (at most sqrt(X)). His stated theorem is uniform for moduli bounded by any *fixed* power of log X; we have not invoked a polynomial-modulus extension here. Source: https://arxiv.org/html/1601.02873v4.

On each sufficiently large slab, either at least c0 X/(2L^2) actual true twins already occur (adjust c0 after the preceding harmless deletions), or there are at least c0 X/(2L^2) literal edges p=r t-2 with r,t distinct increasing primes >=X^(1/8). Locate one of the O(L) boxes as in section 1. It has density >=c/L among its actual prime vertex pairs, and the larger part has >>sqrt(X)/L primes. Formula (3) with s=floor(c' L/H) gives at least X^(0.48) actual prime arguments t on which all of these s forms r_i t-2 are prime simultaneously, taking c' sufficiently small. If there are only finitely many twin primes, this latter conclusion is forced on *every* sufficiently large slab. It is a quantitative structural consequence of that assumption, not a contradiction to it.

There is also a version on every compatible progression with M<=L^B for a fixed B. Theorem 1.3 yields >=c_B X/(phi_2(M)L^2) records, where phi_2 is the author's two-root factor, at most M. After dividing by the number of dyad boxes, the worst-case density in (2) is now >=c_B/L^(1+B). The same proof works with c' chosen after B. If the arithmetic progression requires r t equal to a fixed unit modulo M then, in every complete actual Cartesian box with both parts nonempty, all selected r's share one unit class and all t's its required complementary class. This follows from the actual edges; we have not assumed uniformity among joint residue patterns.

## Scope

The two-or-three-factor result in sections 1-2 is unconditional on which alternative dominates. Section 3 spells out exactly what can be said at degrees one and two, where the degree-one alternative is precisely the sought twin population. All conclusions concern existence and distribution of genuine prime tuples, not recovery of factors of an input integer. No new lower for the degree-one branch, general parity cancellation, or all-start ordinary Collatz convergence is asserted.
