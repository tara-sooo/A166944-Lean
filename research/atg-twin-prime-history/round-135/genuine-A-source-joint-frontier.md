# A true semiprime-parent lower of the whole mixed/AA combination

Use the identical R120/R127/R134 P,A populations, physical half-slab and both orientations, with H=Pi_2 x/L, M=H/L, T=N_2/M, and a=log(33/16). Keep S,Q_AA,D and all shape corrections unchanged. Unlike the earlier C(u) lower on true prime parents, this result applies the actual lower sieve to a true semiprime parent. Its positive remainder contains **both** mixed and AA rows; we neither assume those two populations independent nor identify their individual masses.

## 1. A true A-parent conditional two-factor-or-prime count

Fix u=.19, B=.5709, b=.5999. For each fixed .12<=gamma<=.48 let

    C_A(gamma,u) = # { physical (m,y=m±2):
       m squarefree semiprime, least factor >x^gamma;
       y prime or squarefree semiprime, least factor >x^u if composite }.

This is one actual orientation. All indicated counts refer to the same half slab as R134, not separate random samples. The parent is unweighted here. Its ordinary prime-product mass is asymptotically

    (x/(2L)) I_A(gamma),  I_A(gamma)=log((1-gamma)/gamma).

Indeed use the actual smaller prime r in [x^gamma,x^(1/2)], and integrate the larger prime s from the literal product slab with r<s. The prime reciprocal sum and last-prime PNT give I_A. The endpoint r=s and any repeated prime factor cost O(sqrt(x)); near product/order boundaries one may use disjoint independent interval boxes inside the parent region, losing arbitrarily small ordinary bare mass as the fixed-ratio mesh tends to one. Both factor exponents are bounded below by gamma. For each separated box Wu 1990 Lemme 7 (paper p.370, exact signed well-factorable fixed-residue product distribution of R118 §3 and R127) applies to the actual two-prime product, at level x^B strictly below x^(4/7). This is the same input whether the actual beta factor is above or below x^(1/3), since this step uses Wu's classical product theorem, not Pascadi Proposition 5.2. Use the Iwaniec lower linear sieve with well-factorable remainder as in R118 §2. The independent parent boxes are a positive subset of the defining parent set; their lower sieve is applied pointwise on that subset. For every box the main unit-class count is of the same actual prime products, not a shifted prime model. Nonunit overlaps in the principal model are power-small because every parent factor is at least x^gamma (R118's sum over shared primes with reciprocal-square loss); the same squarefree residual-divisor remedy of R118 applies. The number of boxes/weights costs only fixed log powers absorbed by arbitrary initial log precision.

Thus the actual number on this semiprime source whose opposite y is x^u-rough has lower coefficient, in units M,

    I_A(gamma) (2/B) log(B/u-1) .                         (1)

Here B/u lies in (2,4), so the lower linear sieve f(s) has exactly the stated log formula; the factor 2 uses V(x^u)~2Pi_2 e^(-EulerGamma)/(uL) on the original half-slab. No prime-parent density is substituted for the semiprime parent's actual mass.

Remove the rows where y is squareful (at most O(x sum_{r>x^u}r^(-2))=o(M)) or has at least three prime factors. Since u=.19>1/6, every remaining removed y has exactly k=3,4,5 distinct prime factors, all >x^u. For their upper it suffices to require m only x^gamma-rough, since that is necessary for its actual semiprime condition. Use the **actual bare prime-product source of y**, before applying any condition on m. Its ordinary coefficient in units x/(2L) is I_k(u) (unordered compact simplex), with

    I3(u)=(1/3) int_u^(1-2u) log((1-u-t)/u)/(t(1-t)) dt,
    I_k(u) <= (1-ku)^(k-1)/[k!(k-1)! u^(k-1)(1-(k-1)u)]
                    for k=4,5.                         (2)

The last bound is from the simplex volume divided by k!, and product denominator >=u^(k-1)(1-(k-1)u), by expanding nonnegative increments above u. For the higher product upper choose the actual least y-prime as beta row (height between u and 1/k<=1/3), and the other k-1 prime factors as a divisor-bounded independent alpha row after actual fixed-ratio interval boxes. As in R135 §2, positive boxes covering the actual ordered product slab incur arbitrarily small ordinary bare volume; no error on a difference of two true adjacent-prime counts is asked for. The beta prime has the actual SW law; alpha is the genuine multiplicative product of k-1 true primes and obeys the same divisor bound also for k=5. Use Pascadi v2 Prop.5.2 with D in D^+ at x^(3/5-50delta), and the exact (5.3) capacities in Prop.4.4 (strong 4.15), with fixed small exponent slack, all fixed independent high-bin vectors and appended small low divisor exactly as R118 §4. The working upper level x^b lies strictly below that capacity. The modulus residue is now the opposite fixed ±2 for m, without inserting m's unknown prime or semiprime condition inside an analytic coefficient. The only test on m in this positive upper is a one-dimensional upper sieve for m's necessary roughness. This proof extends the R135 genuine triple/quadruple upper to k=5 by the same divisor-bounded alpha product, not by any multi-root distribution theorem.

Set z=x^min(gamma,b/2), so actual m-roughness implies survival to z. For s=b/min(gamma,b/2) we have 2<=s<5, and the upper sieve ratio is

    F(s)/(2e^EulerGamma/s) = 1                       (2<=s<=3),
             = 1+int_2^(s-1) log(v-1) dv/v            (3<s<=5).

Using an arbitrarily small fixed approximation tolerance in the usual positive upper gives the normalized coefficient cap

    U= (2/b) (I3+U4+U5),
    C_A(gamma,u)/M >=
      I_A(gamma)(2/B)log(B/u-1)
             - U*F(s)/(2e^EulerGamma/s) + o(1).      (3)

Here U4,U5 are the explicit upper integrals (2). The model normalization is the same V and ordinary half-slab product mass as (1). The common true semiprime-parent/many-factor-partner population has not been enlarged in its lower; only the discarded bad set has been upper-bounded by m-roughness. The right side may be negative, in which case zero is also a valid lower. Neither a lower joint distribution of two products nor an upper-minus-upper comparison is used. Fixed slack and one arbitrarily small mesh tolerance are chosen before x grows; in coefficient limits we then let the tolerances decrease. All finitely many gammas below have simultaneous bounds.

## 2. Spend this mixed/AA lower on exactly the old weight A

For each gamma=.120,.121,...,.480 take the conservative rational lower of (3). Replace its coefficient by its backward maximum over larger cuts, valid because the genuine m-semiprime cutoff cohorts are nested. Write these nonnegative lower bounds as c_gamma.

The physical A(m) from R127 is at least the following layer polynomial on all genuine semiprimes, up to uniform O(1/L) on the compact coordinates (and is zero on other integers):

    .12*1_{least height>.12}
      + sum_{gamma=.121,...,.480} .001*1_{least height>gamma}
      + .52*1_{least height>.48}.                       (4)

For t<=.48, the accumulated value is <=t; for t>.48 it equals 1, the actual A jump. Strict cutoff endpoints cost o(M) on physical root pairs (single fixed possible prime per endpoint, elementary multiple count); the statement also holds with strict inequalities directly at each endpoint. All summands are nonnegative. Multiplying (4) by the exact partner indicator J_u(y)=P(y)+1_{semiprime least>u}(y) gives one true lower by (3), simultaneously on both orientations:

    (L/H) sum_(both orientations) A(m) J_u(y) >= K+o(1),
    K=2[.12 c_.12 + .001 sum_{gamma=.121,...,.480} c_gamma
              + .52 c_.48].                             (5)

On any true selected semiprime partner, A(y)>=u+O(1/L), so the partner indicator is at most P(y)+A(y)/u+O(1/L) on the selected rows. Every log at a true endpoint differs from L by O(1), and the ordinary pair upper on the fixed-positive-rough semiprime subsets is O(M). Alternatively the full R127 positive-response upper bounds S and QAA at O(H), paying the relative log replacement. Each actual mixed pair contributes once to S; each AA pair contributes both endpoint logarithms to QAA. It follows directly from the same physical pairs, without assigning new positive AA rows, that

    S/H + QAA/(uH) >= K+o(1).                          (6)

This is a new joint **lower** on precisely the two old genuine masses. We have not proved QAA alone has any particular positive mass: the true mixed population could supply all of (6).

The companion exact script uses 1280 outward rectangles for I3, the exact rational U4,U5, and a common 2048-cell outward upper integral table for F(s)/(2e^EulerGamma/s) on s<=5. For each gamma, its endpoint s-1 is rounded upward to a grid point before evaluation. Use the lower bound of log for the positive term and upper bound of F and I for the subtracted actual upper. All logs are bounded by the positive Taylor-geometric remainder series, followed by rational directed rounding. The explicit final checked result is

    S/H + QAA/(.19 H) >= 1.137348756557 + o(1).         (7)

The lower is not implied by the R134 or R135 mixed-only lower: for instance their previously displayed feasible point T=0, S/H=.59, QAA=E=0 is ruled out by (7). Conversely larger genuine S can satisfy (7) with QAA=0, so this alone is not a direct lower on AA.

## 3. Directly combine the two genuine signed components

Recall the unchanged R132/R134 identity

    D/H = QAA/H + (1-a) S/H - 2a T + o(1).

Since u=.19<1-a, (6) and the independent lower of S have the correct signs to combine. Specifically, using R135 Choice II S/H>=.583974674154-(2/3)T+o(1),

    D/H >= u K + (1-a-u)*.583974674154
          - [2a+(1-a-u)*2/3] T + o(1)
        >= .266365481559 - 1.505225118969 T + o(1).     (8)

Even using only R134's classical mixed lower .561704831958 instead of the R135 input gives the intercept .264448467692 with the same debit. These are lower bounds on the **whole D**, not on D-QAA or a chosen local part of D. For example an independent genuine upper D/H<=.26 on infinitely many unbounded slabs would now imply T>.00422 there with Choice II, after the asymptotic errors. No such upper is asserted. The old upper obstacles for D-QAA remain, and one may not subtract an upper QAA from an upper D.

The additional constraint (7) can be retained simultaneously with R135's upper QAA/H+E/H+c S/H, because (5) uses the same original A and both orientations. As before it is not a contradiction in the absence of an independent opposite signed inequality: e.g. T=0, S/H=1.15, QAA/H=E/H=0, G/H=.4 satisfy (7) and the finite displayed R135 upper/lower frontier (one may increase G slightly if necessary; .4 is already above its greatest lower at S=1.15). This is a numerical feasible point of the limited constraints, not an actual integer population. Unlike another criterion obtained merely by algebraic rewriting, (7) has used a **new actual semiprime-parent lower** with explicit positive upper subtractions. The main signed proof remains incomplete.

External analytic input: Wu, Sur la suite des nombres premiers jumeaux, Acta Arith.55 (1990), 365--394, Lemme 7 p.370; Iwaniec well-factorable linear sieve as in Lichtman v2 Thm 2.10; Pascadi arXiv:2505.00653v2 Prop.4.4,5.2. All are paper-level, not new Lean proofs. No generalized lower weight at the modern upper support or joint shifted-product AP theorem has been assumed.

Replay: python genuine-A-source-joint-frontier-certificate.py
