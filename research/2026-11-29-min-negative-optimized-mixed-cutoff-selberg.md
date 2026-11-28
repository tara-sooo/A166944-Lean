# Optimized mixed-cutoff Selberg weights, second-order interval certification, and higher actual HIGH scales

2026-11-29 JST, Issue #10. Base 3193a664ef05591a03f2ba7a1478862240847770. Continue the positive mixed-cutoff lower, rather than add terminal upper bounds alone. This note raises the explicit third HIGH exponent for genuine subsequent first-height ascent to .103, the explicit two-large-label pair to .09 -> .092 or .02 -> .155, and the three-pin phase alternative to target .35 on a different smaller-p family. None of these is the old forced p>=R^.189 cohort. All are paper-level deductions, not independently reviewed or Lean-checked.

## 1. Optimization and certified sign

Use exactly the mixed-cutoff lower identity of 86aec87e sections 2--4, and the phase variant of 3193a664 section 1. For fixed cutoff exponents c_j, multiplicities m_j, and level u, let S be the nonnegative jump law with intensity sum_j m_j dt/t on 0<t<=c_j, and F its CDF scaled by F(min c_j)=1. Use the diagonal parameter P(w)=Q(w/u) for 0<w<=u, zero for w<=0, where Q is a polynomial with rational coefficients and Q(0)=0. The sign functional is
    I = integral_0^u K(u-x) dF(x),
    K(w)=P(w)^2 - sum_j m_j int_0^c_j (P(w)-P(w-t))^2 dt/t.
The scale of F is positive and irrelevant to the sign. In the monomial basis x,...,x^n, I is a real symmetric quadratic form. Preliminary floating-point exploration used the largest generalized eigenvalue relative to integral P^2 dF, with n=5 or 6. That exploration is only a way of choosing rational coefficients. The final proof uses the exact interval certificate below, without relying on any approximate eigenvalue or an extremality claim.

For every selected Q, the audit certifies Q(x)/x>0 on [0,1] by expressing that polynomial in the Bernstein basis on 32 rational subintervals. The same calculation bounds absolute Q,Q',Q'' by integers M,D1,D2. Consequently the inverse Selberg coefficients remain bounded after normalization, as in 86aec87e. The additional four tiny source forms are included by the same continuity argument with a sufficiently small fixed eta, now using the certified positive margin for each Q. A phase row has m=(2,1,1), ordinary rows m=(2,2). The integer remainder bound remains O(R^(2u+c_max+o(1))) per progression. All chosen explicit pin sums leave positive power slack for the two tiny pins and the small fixed modulus.

## 2. Improved exact interval integration

The previous first-order CDF enclosure is replaced by a second-order enclosure. This matters for the small positive margins near the limit of the elementary method. Here are the full bounds used by the executable.

Write k=sum m_j=4. In integer grid coordinates with unit cell length (spacing 1/E in the original exponent variable), cuts C_j=E c_j, a=min C_j and U=E u, the scaled CDF satisfies
    x F'(x)=kF(x)-sum_j m_j F(x-C_j),
    F(x)=(x/a)^k for 0<=x<=a.
It is zero for x<=0. In particular F'>=0, F'(x)<=kF(x)/x. On a cell [i,i+1], with H_i a certified upper endpoint, bound F' by k H_(i+1)/i for i>=1, and by k H_1 for i=0. Below a use the exact power expression. For i>=a, differentiation gives
    |F''| <= ((k-1) sup F' on [i,i+1] + sum m_j sup F' on [i-C_j,i+1-C_j])/i.
For i<a use k(k-1) H_(i+1)/(i+1)^2. The delayed cells are already enclosed. There is no difficulty at zero: k=4 and the zero extension has continuous first and second derivatives there. The same derivative bound holds by one-sided limits at the finitely many delayed joins, hence suffices for the elementary linear-interpolation error M_2/8 on a unit cell.

Put G(x)=F(x)(a/x)^k. Its derivative is -a^k sum_j m_j F(x-C_j)/x^(k+1). Enclose each delayed function on [i,i+1] by its linear interpolant from endpoint intervals +/- its second derivative bound divided by 8. The integration weights are EXACT: with j=i+1, denominator (k-1)k i^k j^k, the weights for the integral of 1/x^(k+1) and (x-i)/x^(k+1) have numerators
    n0=(k-1)(j^k-i^k),
    n1=k i j (j^(k-1)-i^(k-1))-i n0.
The audit checks 0<=n1<=n0. The delayed interpolant integral is ((n0-n1)F_left+n1 F_right)/denominator. Outward rounding of these expressions gives enclosures for G and hence F. Monotonicity can intersect endpoint bounds without excluding the true CDF.

For kernel evaluation, use normalized x=w/u in [0,1]. The difference Q(x)-Q(x-t) for 0<=t<=x is a polynomial in t, with coefficients from the exact binomial expansion of Q. Integrate its square divided by t exactly to min(x,c_j/u); for t>x the integral is Q(x)^2 log(c_j/(u x)). Rational coefficients are represented by integers /1000. Logarithms use an outward 18-term atanh series after range reduction to [1,2], with the geometric upper bound for the tail. No floating-point evaluation determines the sign.

For interpolation of the kernel, in normalized coordinates let base=2D1^2+2M D2. On x>=1/U the second derivative is bounded in absolute value by
    B2=base+k(D2^2+4D1D2+20 base+2D1^2).
Indeed for t<x, the difference is at most D1 t, its first derivative at most D2 t, and its second derivative at most 2D2. Integrating its squared second derivative divided by t gives the first two terms, using min(x,c_j/u)<=1. On t>x the bound is base log(c_j/(ux)), at most 20 base on this grid. At t=x the derivative jump contributes at most 2D1^2 (from Q'(0)), and the first derivative is continuous across x=c_j/u. On the first cell, 0<=x<=1/U, use |Q(x)|<=D1 x and the bound
    |K| <= D1^2 x^2 [1+k/2+sum m_j log(c_j/(ux))].
Here x^2 log(c_j/(ux)) is increasing up to 1/U, since each C_j>=500. Thus interpolation error there is at most 2 D1^2(1+21k)/U^2. A uniform interpolation error for the full kernel is the sum of this and B2/(8U^2).

Integrate the piecewise-linear kernel against dF by parts. Each cell contributes its signed kernel difference times the cell average of F. The latter lies between the average of its endpoint lower/upper bounds minus/plus the second-derivative bound divided by 8. Multiplication uses the appropriate endpoint according to the sign of the lower bound for the kernel difference. Finally subtract the uniform kernel interpolation error times H_U. All arithmetic is signed floor/ceiling at scale 10^30. The proof therefore gives a lower for I/H_U independent of the preliminary numerical optimization. This also avoids attributing a positive sign to a floating-point estimate close to zero.

## 3. Certified rows and actual lower bounds

All rows below have E=100000. The full rational Q coefficient vectors and exact outward recurrences are in the audit. The lower column is a conservative certified lower of I/H_U, NOT a density coefficient. Each label upper exponent denotes the band [R^(a-.0001),R^a]. As in 86aec87e, use two earlier tiny actual HIGHs with separated fixed positive exponents, then the explicit labels, all plus in the same fixed class mod 4 and fixed small-prime modulus. Use the same spatial pins, exclusions of old pin conflicts, and reverse bounded multiplicity.

| type | explicit label upper exponents | cutoffs | u | I/H_U > |
|---|---|---|---|---|
| quiet | .100 | .1001,.105 | .3965 | .0003 |
| quiet | .102 | .1021,.103 | .3965 | .0003 |
| quiet | .103 | .1031,.1035 | .3955 | .0001 |
| quiet | .095 | .0951,.110 | .396 | .0003 |
| pinned | .090,.092 | .0901,.0921 | .362 | .001 |
| pinned | .020,.155 | .0201,.1551 | .333 | .001 |
| pinned | .030,.146 | .0301,.1461 | .3375 | .001 |
| phase | .010 | .0101,.011,.350 | .319 | .0005 |
| phase | .095 | .0951,.096,.110 | .3965 | .0015 |
| phase | .090 | .0901,.092,.125 | .3915 | .001 |

In the quiet rows there are Omega(R/L^8) distinct actual first-height centers at the second cutoff, following a genuine third HIGH at the explicit band. This raises the explicit third label for a guaranteed subsequent larger-power first-height lower from .09 to .103. E.g. third HIGH .1029-.103, then actual idle first H=floor(R^.1035). The canonical gain is O(R^.103)=o(H). For the pinned rows there are Omega(R/L^8) distinct fourth actual HIGH landings after the third, with the indicated two separated bands; no finite-twin hypothesis. In particular .09 -> .092 and .02 -> .155 are new positive direct four-HIGH populations. These are DIFFERENT cohorts; one cannot join the rows as if the same roots survived.

In the phase rows, use the selective terminal pair of 3193a664: exclude ALL primes through 4R^b, and primes 3 mod4 through 4R^c, with the latter two cutoffs b,c in the table. At center 2 mod4 and low starting height relative to R^b, every possible event before first R^c is HIGH, with label at least 4R^b. Thus Omega(R/L^8) actual roots either first reach R^c with no post-third gain or fire a new HIGH in [4R^b,2R^c+3] before reaching it. The .01/.011/.35 row extends the phase target of this three-polynomial-pin construction from .32 to .35. It is NOT a first-.35 lower by itself, nor a higher static exponent. The old unrestricted and fixed-prefix .4 alternatives have higher lower-label floors and different source assumptions.

A direct finite-twin consequence of the quiet .1035 row is also useful: if its quiet pair is not twin, an actual next event exists, necessarily with label t>=4R^.1035. Since the full wait is <=2 sqrt(2R+1), this t is O(sqrt R). Under finite twins all sufficiently large slabs therefore have Omega(R/L^8) actual fourth-event histories with a fixed positive power gap from their own third p (the fourth may RESET). Their distinct landing centers have bounded multiplicity by reversing t from the landing pin, then p,q,r. More specifically, split these histories at t=4R^.35. A positive fraction in the upper branch gives Omega(R/L^8) distinct true first-R^.35 centers with total canonical G=o(R^.35), all at the pre-fourth source. A positive fraction in the lower branch gives the fourth label product r q p t <=R^(.453+eta+o(1)), with a fixed margin below half. This allows the five-pin near-square comparison from 4459cd8b, now on a newly constructed actual fourth-event population with fixed pre-fourth displacement zero. No branch independently forced; no M85 density claim. This implication uses the source roughness at the quiet pair itself, not a fast-event upper.

## 4. Verification and boundaries

Executable research/lean/negative_min_optimized_mixed_selberg_audit.mjs @fcf8a1171d415ad4ff80c62c7ec6a2c895b3dfd8, blob72985dfac205ad919625e5fa929d5edd9933bf50. Ten exact sign certificates, 372410 CDF endpoint entries, 32-subinterval Bernstein bounds and second-derivative enclosure checks throughout. All selected strict assertions passed, exact pinned/live readback. The exploratory .005/.006/.36 phase row did not meet its requested .0006 certified margin on this grid; it is not in the selected table and no .36 claim is made. Preliminary degree-5/6 exploration was also negative at .189 with a larger terminal cutoff, so no extension of the old forced cohort is claimed. This is not a rigorous impossibility bound for other weights or methods.

No new external theorem is required: the classical Selberg identity, Mertens and the earlier integer CRT lower are reused. The new analytic arguments require independent specialist review. No Lean build, no actual unconditional first-.35/M85/near-square lower, no twin proof. Main/core/siblings unchanged. The companion adaptive bridge note uses these positive rows with a different order of label selection, to make the number of intermediate actual firings a power of log R while keeping a relative terminal comparison.
