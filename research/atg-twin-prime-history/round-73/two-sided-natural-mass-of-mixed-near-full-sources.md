# R73 lead supplement: two-sided natural mass of predetermined mixed near-full sources

This strengthens the mass normalization in R73 routing in a concrete common regime. The original selector gives a true relative lower and an ordinary upper on its near-full coefficient mass, with a further lower that follows from Brun--Titchmarsh and loses a factor W/log X. Here ordinary fixed moments and the elementary rough-integer lower remove that loss, independently of true prime incidences. It does not claim a relative prime asymptotic. The mixed coefficients need not be well-factorable or bounded by one.

Write \(v=\log X,\ H=\log v\). Let \(a_d\ge0\) be a genuine source supported at \(d\le X^\theta\) for fixed \(\theta<1\), with \(d/\varphi(d)\) uniformly bounded, and \(G(d)\) in a common strict negative bracket
\[
                  -C\Delta\le G(d)\le -c\Delta .
\]
Here \(G\) is the same fixed completely additive slope-zero observable, with ordinary six-unit fixed even moment bounds \(E|G|^m\ll_m v^{m/2}\) as used throughout R58--R73. Suppose \(\Delta\ge c_0\sqrt{vH/\log H}\); larger sublinear or fixedlinear deficits are allowed. Let the smooth-residual scale of R73 routing be \(W=H^3\) and its small cutoff \(Y=\exp(\xi W)\), where \(0<\xi<1\) is fixed sufficiently small. Fix two positive constants \(0<c_1<c_2\) for its near-full box. For each d introduce all ordinary six-units b with
\[
        X e^{-c_2 W}/d < b\le X e^{-c_1 W}/d,\qquad P^-(b)>Y.
\]
This interval consists of polynomial-height dyads, since \(d\le X^\theta\), of number comparable to \(W\). Define
\[
 t=\sqrt v\, (H/\log H)^{1/4}=o(\Delta).
\]
With any sufficiently large fixed even \(m\), the ordinary six-unit moment bound gives \(O_m(B(v^{1/2}/t)^m)=o(B/W)\) integers in a dyad of size B with \(|G(b)|>t\), uniformly over those heights. Indeed \(W(v^{1/2}/t)^m=H^3(H/\log H)^{-m/4}=o(1)\) for \(m>12\).

On the other hand, elementary one-dimensional upper and lower fundamental-lemma sieve on each full integer dyad of size B gives \(\asymp B/\log Y\) six-units with \(P^-(b)>Y\). For the lower, use a fixed small power of B as the residue-counting level: \(Y=X^{o(1)}\), and the log ratio of the available level to \(\log Y\) tends to infinity, with summed lattice error power-small. Thus after removing the above ordinary moment exceptions, the eligible set in **every** complete dyad has cardinality \(\gg B/W\). Its harmonic mass is \(\gg 1/W\). Summation over the complete dyads in the prescribed interval proves
\[
 \sum_{\substack{X e^{-c_2W}/d<b\le X e^{-c_1W}/d\\P^-(b)>Y,\ (b,6)=1\\|G(b)|\le t}}\frac1b
                      \asymp_{c_1,c_2,\xi}1,
\tag{1}
\]
uniformly in the actual source d. The same upper holds with \(1/\varphi(b)\), since all prime factors of b exceed Y and their number is at most \(O(v/\log Y)\), so \(b/\varphi(b)=1+o(1)\).

For the mixed product \(D=db\), exact additivity yields \(G(D)=G(d)+G(b)\), so all products of (1) lie in the same slightly enlarged negative bracket \([-2C\Delta,-c\Delta/2]\) for large X. One may equivalently impose just this predetermined full-product bracket (rather than \(|G(b)|\le t\)) when constructing coefficients; the good subset gives the lower, and the untrimmed rough set gives the upper. For
\[
  \lambda_D=\sum_{db=D} a_d\,1_{\{b\text{ in the above interval and }Y\text{-rough}\}}\,
                            1_{\{-2C\Delta\le G(D)\le-c\Delta/2\}}
\]
we therefore have exactly the two-sided natural harmonic comparison
\[
 \boxed{\quad
             \sum_D\frac{\lambda_D}{\varphi(D)}
                     \asymp \sum_d\frac{a_d}{\varphi(d)} .
 \quad}
\tag{2}
\]
Proof: expand the finite positive sum over all representations \(db=D\). Use \(\varphi(db)\ge\varphi(d)\varphi(b)\) for the upper, and \(1/\varphi(db)\ge1/(db)\) for the lower; the assumed \(d/\varphi(d)=O(1)\) and (1) complete the comparison. This does not require that the two prime supports be disjoint. Likewise, the actual incidences of R73 routing with the enlarged bracket are retained by the coefficients: its true decomposition gives \(G(D)=G(d)+G(a)-G(s)\) and the two latter errors are \(o(\Delta)\) when its actual good residual input and \(W=o(\Delta)\) hold. Its existing relative one-sided positive extraction thus has a predetermined source with ordinary reciprocal mass comparable on both sides to the original.

An additional useful point for analytic decompositions is that in (1) the removal of the ordinary \(G(b)\) exceptions costs uniform \(o(1)\) of the untrimmed harmonic mass **on each polynomial dyad**. One can do character estimates on the untrimmed rough factor first; the small positive discarded mass times the base rare weight is relative. To bound discarded *true prime* incidences simply by ordinary multiples one incurs extra inverse-log prime-density normalization; this is affordable for a fixed-linear source with a wider \(t=v^{3/4}\) and fixed high moments, but is **not** implied for the moderate \(t\) above. Equation (2) alone is a natural-mass comparison, not a character cancellation assertion for a sharply trimmed rare weight or a relative true-prime deletion at the moderate scale.

The assumptions and conclusion hold for both the original small-height deep tag arrays (where representation may be unique) and the fixed-number polynomial-height tags (where one must sum the actual representations). The near-full rough factor is unrestricted apart from the stated ordinary and total-charge restrictions. Nothing here produces additional density of a genuinely rare original source or new twin endpoints.

