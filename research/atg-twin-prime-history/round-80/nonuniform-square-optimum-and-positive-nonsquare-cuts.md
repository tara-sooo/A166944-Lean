# R80: nonuniform square support is asymptotically optimal at the same lcm level; nonsquare cuts can differ

This generalizes the R79 optimal-square pin analysis to arbitrary support families and arbitrary polynomial regressions. The square obstruction is stronger than a budget for a uniform band. A genuine nonsquare local counterexample then shows why the result must not be extended to every positive sieve polynomial. We also calculate real integer-height-aware cuts and the precise requirement for an adaptive least-factor subtraction. As before all actual progression comparisons are in the strict conditional GRH margin of R78 (actual free true r slot) or R76/R77 (one true row prime); additional masks are subpower, unless a separately paid fixed-power error is available.

## 1. Arbitrary nonuniform support and exact lcm level

Keep the R79 positive actual conditional prime base M and its generic high local pin indicators X_p, p>W, with g(p)=nu/(p-1), nu=1 or 2; omit the real exceptional primes (reciprocal sum O(L/(W log W))). In the independent CRT reference put

    H(d)=prod_(p|d) g(p)/(1-g(p))

for squarefree retained products, H(1)=1. Let S be any finite set of squarefree products of these primes, containing 1, obeying the EXACT level constraint

    [d,e] <= D=x^delta    for all d,e in S,

where delta is below the strict available conditional GRH margin Delta. In particular we do NOT require d<=sqrt D; even a divisor much larger than sqrt D is permitted if its pairwise lcms fit. Replace S by its divisor-downward closure, which preserves this lcm constraint. The span of the Boolean monomials X_d=prod_(p|d)X_p, d in S, is then the same as the span of the orthonormal Y_d from R79, where Y_p=(X_p-g(p))/sqrt(g(p)(1-g(p))). A polynomial f in this space with f(0)=1, equivalently its constant divisor coefficient is 1, satisfies by Cauchy

    E f^2 >= 1/G(S),     G(S)=sum_(d in S) H(d),

with equality the reproducing kernel

    f_S=G(S)^-1 sum_(d in S)Y_d(0)Y_d(X).             (1)

This identity is finite and does not depend on rectangular support, a chosen parametric family of regressions, or any asymptotic sieve formula.

It remains to compare G(S) with the conventional support d<=sqrt D. Its entire large-product part is negligible, UNIFORMLY for arbitrary lcm-admissible S. If S contains some d0>sqrt D, then every e in S with e>sqrt D must share a prime with d0; otherwise [d0,e]=d0 e>D. Thus

    sum_(e in S,e>sqrt D) H(e)
       <= G(all squarefree e<=D) sum_(p|d0) H(p)
       << G(D) L/(W log W)
       = o(G(sqrt D)).                               (2)

Here all primes exceed W, H(p)=O(1/p), and d0<=D, so the number of its prime factors is O(L/log W). The first inequality follows by extracting a shared p from the squarefree reciprocal coefficient and dropping its remaining support restriction. The ordinary denominator estimates of R79 give G(D)/G(sqrt D)=2^nu+o(1). If no d0 exists the assertion is immediate. Hence

    sup_(all such supports S) G(S)
       =(1+o(1)) G(sqrt D)
       =(1+o(1)) (V(W) log sqrt D)^nu / nu!.            (3)

The lower bound is realized by the full ordinary support d<=sqrt D. Thus even allowing nonuniform square supports with arbitrarily large individual divisors, provided the exact pairwise lcms satisfy the same level cap, cannot improve the leading optimal square coefficient. This uses the genuinely very large lower prime cutoff W; it is not a theorem about arbitrary fixed small-prime support.

The model optimal coefficients in (1) also have the explicit bound used earlier: expanding Y_d(0)Y_d(X)=prod_(p|d)(g(p)-X_p)/(1-g(p)), the coefficient of e is

    mu(e) prod_(p|e)(1-g(p))^-1
       * (sum_(a:(a,e)=1, ae in S) H(a))/G(S),

of absolute value <=prod_(p|e)(1-g(p))^-1=x^o. The exact same lcm-level actual GRH calculation is therefore legitimate for this pure optimal square: group the absolute expanded square by lcm l<=D, whose multiplicity is at most tau(l)^2=x^o, and multiply by the subpower low-mask expansion. The strict margin delta<Delta pays the aggregate AP rounding, and the low model omission error is negligible by the harmonic bounds of R79. A general competing square is compared on the actual conditional base if its absolute coefficient costs are also x^o (or otherwise fit the same strict margin); no claim is made on arbitrary enormous coefficients whose actual error has not been paid. Thus the leading minimum certified by this entire supported-square class is

    (1+o(1)) M nu! / (V(W) log sqrt D)^nu.             (4)

There is no benefit in simply choosing asymmetric or nonuniform divisor families inside that cap. Throughout, a paid-support square means that the pairwise lcms of the ACTUAL support of its unsquared polynomial obey the cap. We do not assert this for a polynomial with larger unsquared support whose expanded square has miraculous coefficient cancellations. In fact on a finite Boolean cube any pointwise nonnegative function has a pointwise square root, possibly with a huge support. The distinction between a nonsquare and a square below is precisely the paid-support distinction, not the existence of an unrestricted square root.

## 2. Multiplicative regressions, including PZ, are still one square

Let U=f^2 be a nonnegative supported square and write E_U for expectation in the normalized U-weighted local measure. Every polynomial multiplier q(X) with q(0)=1 yields

    U q(X)^2 = [f(X) q(X)]^2,

another single square, normalized at the prime atom. Its monomial support is contained in the lcms of the two support families (with Boolean X_p^2=X_p). If cancellations occur, use the ACTUAL remaining monomial support and its downward closure. If their pairwise lcm level remains <=D, (1)-(4) apply directly. Consequently no regression based on several pin statistics, nonuniform support, or nonlinear q can attain a better leading constant than the pure optimal square at the same final lcm level. This covers arbitrary finite-dimensional moment fitting, not just the two bands of R79.

For one statistic Z with Z=0 at a target true-prime state, the minimizing q=1-cZ has

    min_c E_U(1-cZ)^2=1-(E_U Z)^2/E_U Z^2.

This is exactly the factor certified by Paley-Zygmund deletion using first and second moments. Its literal sieve realization is not a new nonsquare upper: it is a single expanded Selberg square. For multiple real statistics Z_i one obtains the standard Schur complement 1-m^T K^dagger m, where m is their mean vector and K their second-moment matrix; if K has a null vector then the corresponding mean is zero by Cauchy, so the formula is well-defined on its range. That regression is included in (1)-(4). One must budget the expanded lcms, not merely use the old support R from f and treat the pin correction as free.

A sum of nonnegative multiples of such normalized squares likewise cannot improve (4) when their total value at the target prime atom is at least one and each obeys the same level. Normalizing each nonzero-at-origin term reduces to (4); terms zero at the origin only add nonnegative mass. This is a complete asymptotic ceiling for the paid square/SOS mechanism, not a ceiling for all positive divisor polynomials.

## 3. Genuine nonsquare counterexample on a restricted high block

Here is a fixed relative, actual conditional example showing why the preceding ceiling cannot be asserted as a general polynomial minimization. Choose a fixed delta_0<Delta and c,c' satisfying

    delta_0/3 < c < c' < delta_0/2.

Observe the genuine high prime band x^c<p<=x^c', omitting the same negligible exceptional set. Restrict the support problem to primes of THIS SINGLE band and cap its lcm at D_0=x^delta_0. Every two distinct labels fit inside the cap; no three distinct labels do. If a legal square support contains a pair p q it cannot also contain a different singleton. Thus after downward closure, either the family is contained in all singletons and 1, or in the closure of one pair. The best denominator is

    max(1+sum_p H(p), max_{p,q}(1+H(p))(1+H(q)))
         =1+lambda+o(1),
    lambda=nu log(c'/c) in (0,1).

Indeed nu<=2 and c'/c<3/2, so lambda<1. Pure optimal squares on this support have mean (1+lambda)^-1+o(1). In contrast the actual nonnegative divisor polynomial

    B(X)=1-X+binom(X,2),    X=sum_band X_p,

is an upper of 1_(X=0) on every integer X>=0. Its support has only singletons and pairs, all <=D_0, and coefficients bounded by one. Its exact local mean is

    1-lambda+lambda^2/2+o(1),

strictly BELOW the best square in this restricted support by the fixed positive amount

    lambda^2(1-lambda)/(2(1+lambda)).                (5)

This follows from the actual first and second factorial pin moments. The relative arithmetic comparison is real: on either of the conditional prime bases above, all of these same-band pair moduli have size <=x^(2c'), and their absolute AP error sum with the original subpower low masks is power-small by 2c'<delta_0<Delta. Thus (5) is realized at the natural positive base scale, not merely by a synthetic local probability law. The cap also pays the optimal restricted square moments. The example neither assumes nor produces true target prime rows.

This counterexample says that a positive NONsquare divisor polynomial can beat the best admissible SQUARE at a restricted conductor block, even with actual progression errors controlled. It is not a global improvement over (4) on all primes >W: the freely available low labels omitted by this block give the large G(sqrt D) in the full square problem. Multiplying this high-block B by a low optimal square consumes the combined level. In the simple product with the block above R the R79 even-Bonferroni budget inequality shows it cannot improve the pure square constant. Hence no inference of a global prime-atom improvement from (5) is valid.

## 4. Integer-aware ternary and size cuts, and what an adaptive improvement would require

A second explicit nonsquare family on an integer count X is

    B_k(X)=(1-X/k)(1-X/(k+1))   (k integer>=1).

For integer X>=0 it is nonnegative and equals 1 at X=0, although it is negative between its consecutive real roots and is not a real square. Given actual weighted moments mu=E_U X and v=E_U X^2, its exact deletion in the positive measure is

    1-E_U B_k = ((2k+1)mu-v)/(k(k+1)).

The maximum over k is attained at floor(v/mu) (either adjacent optimum when v/mu is integral), assuming X nonzero in mean so v/mu>=1. This follows by comparing consecutive values; their difference has sign k+1-v/mu. It is the sharp two-moment bound for this integer-zero event: the two-point-plus-zero counterlaw from R79 for probabilities at k,k+1 attains equality, so no argument using only these two moments can certify more on arbitrary distributions with those moments. This gives an explicit ternary-type positive cut that can outperform PZ when v/mu is not integral. It is still paid at the order-two pin support.

For the R79 inside-support moment data at pin height parameter 0<theta<1/2, nu=1 has v/mu=5 and hence optimal deletion theta/5, exactly PZ. For nu=2, v/mu=(36-13theta)/(4-theta) is between 8 and 9, so its maximal deletion is at most mu/8<=theta/2 (by the explicit counterlaw, or the linear interpolation bound for its nonzero mass). Combined with the 2b+2 theta b level cost, the surviving leading coefficient relative to (4) is bounded BELOW in these recipes by

    (1+theta)(1-theta/5)>1       (nu=1),
    (1+theta)^2(1-theta/2)>1     (nu=2).

For the outside-support two-moment Poisson data, the local expectation of any such positive integer polynomial is at least the Poisson zero mass e^-lambda. The even-order uniform-band exponent comparison of R79 (with observation degree 2 here) applies, again no improvement to the full square bound. Thus improving the particular moment inequality from PZ to the optimal integer quadratic does not rescue the leading global constant in these tested regimes.

One can even dispense with full-cube positivity and exploit the ACTUAL size of the target rows. For F equal to the product of nu rows of size comparable to U=x^u, log F<=nu u L+O(1). Take a band R<p<=x^q below the true row heights, and define the genuine size cut

    C_size(F)=1- sum_(R<p<=x^q,p|F) log p/(nu u L+O(1)).

Choose the O(1) in the denominator to be a fixed valid upper for log F throughout the whole physical box. The cut is nonnegative on every ACTUAL row, since the product of the DISTINCT dividing primes is at most F; at a target true-prime state it is 1. It need not be nonnegative on an unrestricted virtual CRT configuration of impossibly many huge labels. The product U_R C_size is consequently a legitimate positive prime-state upper on the actual rows. Its sole new linear pin costs 2b+q<Delta. By the R79 outside-support weighted pin law, with log weights summed by prime partial summation, its exact actual mean relative to M/G(R) is

    1 - (q-b)/u + o(1).

This is a legitimate non-square false mass subtraction using a height restriction, not merely the full-cube moments. Nevertheless, on these actual conditional prime bases Delta<=u/2 (indeed usually much smaller). The gain (q-b)/u is strictly smaller than q/Delta, and q/Delta<=1-2b/Delta by the level budget. Thus the surviving coefficient relative to the pure square is

    (Delta/(2b))^nu (1-(q-b)/u) > 1

at fixed positive parameters (use nu>=1 and 1-(q-b)/u>2b/Delta). This particular height-aware linear cut also fails to improve the leading constant even though its positivity requirement is genuinely weaker than positivity on every CRT state. An elementary count cap K=floor((nu log U+O(1))/(c L)) for a band with lower exponent c gives the legitimate cut 1-X/K. Since c<q<Delta<=u/2, K>=nu u/(2c)+o(1), including the floor. Its asymptotic subtraction is at most 2c log(q/c)/u<=2q/(e u)<q/Delta, using max_{0<c<q} c log(q/c)=q/e. The same support-loss comparison therefore applies to this elementary count-cap cut too. This does not maximize over every height-aware nonsquare polynomial.

Finally an adaptive actual least-prime decomposition has a precise potential advantage and a precise missing ingredient. The true zero-prime predicate on a band is

    1_(no band hit)=1-sum_(p in band) X_p 1_(no earlier band hit).

Multiplying this identity by the original positive square is exact. To implement an improving upper using a DIFFERENT reduced support at each first prime, one would need actual nonnegative/one-sided subtraction polynomials L_p on that p-hit branch with

    L_p <= U_R * 1_(no earlier hit) pointwise on actual X_p=1 rows,
    all monomials in X_p L_p below the paid level D,

and total actual expectation of the subtractions greater than the necessary loss from shrinking the initial square. Signed lower L_p are allowed, but their claimed pointwise inequality and total expected gain must both be proved. The exact first-hit events are disjoint, so such a construction would be legitimate. The ordinary kernel q=0/1 correction of §2 does not by itself provide it: replacing U_R by a separately optimized smaller square is not a pointwise lower bound.

There is also no automatic level saving from multiplying a fixed full square by B on an overlapping (inside-support) exponent band and hoping for cancellations. Suppose the highest band exponents are c'<b with a fixed gap. Choose two retained primes a_1,a_2 just below R and outside that band, and two p,q near the upper band height, with each a_i p>R and a_i a_j>R. In f_R^2 the monomial X_{a1}X_{a2} has coefficient 2 rho_{a1}rho_{a2} nonzero; no monomial there can contain both a_1,a_2 and either p or q, since they would require a factor above R. In the product with the quadratic B, the coefficient of X_{a1}X_{a2}X_pX_q is therefore literally 2 rho_{a1}rho_{a2}, not canceled by lower-degree terms. Such ordinary primes exist by PNT in fixed comparable intervals. Consequently the literal product's monomial level reaches exponent 2b+2c'+o(1), even if the observed band lies inside the previous support. This is an exact support statement for the full uniform optimal square, not a prohibition on a redesigned adaptive polynomial that omits some of those terms.

These calculations exhibit both the genuine opportunity (nonsquare positive cuts can beat every admissible square in a restricted block) and the remaining global issue (their interaction with the low-support normalizer and actual conditional progression level). We have not constructed L_p satisfying the preceding strict weighted improvement, or a global nonsquare upper at the original natural pair scale. The coupled true-prime covariance of R77 therefore remains unresolved; neither optimal square support enlargement nor the tested finite-moment/ternary/height cuts prove it.

Inputs: R76/R77/R78 actual common-column and actual free-slot conditional prime geometry; R79 actual square and pin moments; finite reproducing-kernel minimization and ordinary harmonic denominators; external Dirichlet GRH as published #384. No fresh Lean replay.
