# The actual adjacent-height binary branch: a relative signed comparison and its content sensitivity

Paper check for R13. On the actual full prime population p in (B/2,B], p=23 mod30, keep its true history envelope M=M(p), and the two genuine adjacent rows r=(p,M), s=(p+2,M). No gcd label or hypothesis of a second prime has been inserted into this tensor. Its purpose is to test a signed interaction across those two actual branches at the same fixed sites. The calculation removes the raw population-size Frobenius term in a relative comparison, but does not prove a positive lower on the content.

## 1. One genuinely shared adjacent tensor and its local calibration

Use fixed sites (0,1/2,1), centre tag i in {0,1}. Define

    T_p = r@0 ⊗ e_0@1/2 ⊗ r@1 + s@0 ⊗ e_1@1/2 ⊗ s@1.

The two actual rows are linearly independent, with determinant -2M. Rational changes on the outer spans give the binary shared-copy tensor, hence H(T_p)=log2 by width 1.

At a finite prime q write m=v_q(2M) and e=v_q(E(p)), where E(p)=gcd(p+2,M). The root p is a lower-sign prime and p+2 divisible by 5, so p cannot divide the upper-supported M. Thus r is primitive at every finite q. Integral invertible point maps locally reduce to r=(1,0), s=(q^e,q^m), up to removable units: first map the primitive r to e0, making the second entry of s have valuation m; if e<m its first entry has valuation e, and if e=m a unit shear can make its first entry have valuation e. Rescale by units, restoring any r unit on the centre tag. No rational field change or denominator cost is assumed away here. Both e≤m and s'=q^(-e)s=(1,q^(m-e)) primitive hold. At q=2, e=0 (both original entries odd); outside 2M both m=e=0.

Write a=lambda log q. Opposite triangular interpolation on the two outer copies of the primitive vectors r,s', followed by the centre type/same-total projection as in Round 08, isolates the weighted shared-copy tensor whose two scalar weights have valuations m−e and m+e, respectively. Explicitly the first diagonal product is det(r,s') times the first centre weight, and the second is det(r,s') times the second centre weight q^(2e). Integral Bézout coordinates on r,s' give these maps; triangular off-diagonal terms are removed at tensor-power types with only polynomially many sums. Thus

    P(T_p) >= log(e^(-a(m−e))+e^(-a(m+e)))
            = log2−a m + log cosh(a e).                  (1)

This genuine relative lower reads a positive signed interaction log cosh(a e) of the original adjacent rows. It holds for each admitted local functional, not merely a selected finite-place optimizer.

For a complementary upper, fix an Nth-power central type with proportion alpha of s-choices (alpha N integral). Factoring q^(2e alpha N) from the whole type leaves the tensor with all outer copies r and s' primitive. Its rational collinear value is at most N h(alpha), since it is equivalent to the common-label tensor on binom(N,alpha N) words. Local domination gives the same upper on its integral version. It is also prepared from two independent width-.5 weighted wires, each with Smith data (1,q^(m−e)) per copy: write [r s'] as integral left/right isometries around that diagonal, and take their product at the centre, controlled by the original chosen type. Hence its P is at most N log(1+exp(−2a(m−e))). The factored centre scalar subtracts 2a e alpha N. The sum over N+1 types has only O(log N) overhead. Thus

    P(T_p) <= max_(0<=alpha<=1) {
      min(h(alpha), log(1+exp(−2a(m−e)))) − 2a e alpha }.  (2)

Both bounds prove the sharp first-order calibration (for fixed p,q):

    H(T_p)−P(T_p) = lambda v_q(2M) log q + o(lambda),     lambda↓0.

Indeed (1) gives the upper loss a m+O(a^2), and a maximizing alpha in (2) must tend to 1/2 as a→0, otherwise h(alpha) stays below log2. Using the second upper in the minimum then gives log2−a(m−e)−2a e alpha+o(a)=log2−a m+o(a). In particular the exact first-order coefficient is **independent of the amount of actual common content E**. The content-sensitive lower term in (1) is a real second-order effect, not an added first-order defect. No equality of arbitrary noncollinear prices or of every matrix flattening is assumed.

## 2. Whole physical-prime table: remove the population norm cost in a signed upper

Take Z=direct sum over all actual p of T_p, making the physical p index disjoint at all three sites. For N actual roots, H(Z)=log(2N). At q the direct-sum law with the same width 1 and (1) give

    exp P_q(Z) >= 2 sum_p exp(−lambda m_p log q) cosh(lambda e_p log q).

Jensen's inequality on that same sum gives

    H(Z)−P_q(Z) <= (lambda/N) sum_p m_p log q
                   − (1/N) sum_p log cosh(lambda e_p log q).

In this relative actual-row comparison the global sum is finite (outside the finite union of 2M supports, both rows and their matrix are integrally invertible). Hence, taking the same local suprema B_(q,lambda) if desired,

    A_lambda(Z) <= (1/N) sum_p log(2M(p))
       − (1/(lambda N)) sum_(p,q) log cosh(lambda v_q(E(p))log q).        (3)

This replaces the raw Frobenius cost .5log N + O(max log M) by a mean log-height, with no .5log N term. The subtraction is strictly positive if any actual common content is nontrivial. This is an exact **upper** on the all-place defect: it is not an independent lower on that subtraction and does not force new colours. In particular the familiar contribution of the known primes to E is compatible with (3). The raw norm of Z itself has not been reduced by claiming a cost-free controlled map at the far site.

## 3. A uniform limitation of this exact placement at the scale lambda=t/log B

Let A_m be the canonical two-branch tensor at the same collinear sites with r=e0 and s=(1,q^m) (content exponent 0), and let T_(m,e) have s=(q^e,q^m) as in §1. There are explicit integral maps with scalar compensation in BOTH directions:

* From A_m apply diag(q^e,1) on each outer leg, then multiply the second centre component by q^(2e). The result is q^(2e) T_(m,e).
* From T_(m,e) apply diag(1,q^e) on each outer leg, then multiply the first centre component by q^(2e). The result is q^(2e) A_m.

Thus for every local P and lambda,

    |P(T_(m,e))−P(A_m)| <= 2 lambda e log q.              (4)

This is an exact two-sided price comparison, not a uniform guess from a determinant. If the terminal palette S is finite, the true M(p) over the whole window satisfies log M(p)=O_S(log B), by the leaf-degree envelope bounds already proved, and mean log E(p)=O_S(1) by the actual full-prime law in one-root-content.md (5). At lambda=t/log B for fixed t>0, both P(T_(m,e)) and P(A_m) are between log2−O_(S,t)(1) and log2 by (1) and integrality. Therefore exponential weights in the physical direct sum are bounded above and below by fixed constants. Apply (4), the mean-value theorem for exp/log on those bounded ranges, then sum the finitely many places S∪{2}. The total price difference of the actual direct sum and its corresponding content-zero canonical reference is

    O_(S,t)((1/N) sum_p log E(p)/log B) = O_(S,t)(1/log B).

The reference is only a calibration for the local comparisons, not an alternative actual prime family. The content term cannot, in this specified placement and regime, supply a new fixed positive local effect from finitely many colours merely by adding it to the already present log(2M) term. A new lower (or a nonflattening interaction across the actual physical branches rather than this direct sum) is still required. This does not assert a general limitation for all ATG placements.

A related easy calibration for the earlier pressure T is that its unweighted support U has P=H at every finite place, so homogeneous relative type or direct-sum Jensen removes the raw .5log N overhead in that comparison as well. Neither that standard calibration nor (3) proves the missing full-prime content lower.
