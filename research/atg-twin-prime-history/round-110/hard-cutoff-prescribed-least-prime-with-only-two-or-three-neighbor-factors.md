# A real least neighbor prime at the original hard cutoff, with only one or two further factors

This is a positive prime-side construction on the original lower roughness scale. Unconditionally, for almost every true prime q just above x^(1/8), there are many genuine primes p for which q is the least factor of p+2 and the remaining integer has at most two prime factors. In particular p+2 is squarefree with **exactly two or three** factors. Its primality is *not* an alternative: q is present and the remaining factor exceeds one. We neither select the two-factor alternative nor impose the moving rare predecessor profile. This application combines the actual fixed-residue BFI theorem, the classical two signs of the well-factorable linear sieve, and an ordinary, not beyond-half, distribution estimate for sorted true prime triples. The numerical slack in the switching calculation below is essential.

## 1. Result and exact weight

Let L=log x, let x/2<p<=x-2, and use the following fixed exponents (letters with subscript 0 below are exponents, not integers):
    
    .12500 < log q/L <= .12501,       z=x^z0, z0=.12502,
    y=x^y0, y0=.2502,                D=x^g,  g=.446.

There exist fixed c,C>0 such that, outside a set of actual primes q of harmonic mass sum 1/(q-1) = O_A(L^(-A)) for each fixed A, at least c x/[(q-1)L²] distinct genuine primes p satisfy

    p+2=q n squarefree,   P^-(n)>=z,   1<=Omega(n)<=2.                 (1)

There are consequently >>x/L² distinct p, since the harmonic mass of the indicated fixed exponent band is bounded below by a positive (small) constant. On any ordinary dyadic subinterval contained in this band the exceptional fraction by cardinality also is O_A(L^(-A)), by the ordinary prime number theorem and a change in A. The quantifier is near-full, not individual uniformity without exception.

We prove this uniformly for an arbitrary weight 0<=w(q)<=1 on actual primes in the band. Put H=sum w(q)/(q-1), X0=x/2, and K the absolute Mertens constant defined by

    prod_{3<=l<t, l prime}(1-1/(l-1)) ~ K/log t.

Thus M_q=X0 K/[(q-1)L²] is the unweighted root count normalization at each q. These are actual prime records (p,q), q|p+2, n=(p+2)/q, not a model for the root's primality. In the final sifted records q is unique because z is higher than the entire q band. Because the slab ends at x-2, n<=x/q<x^.875, and always n>1.

Write S0 for the real count with n z-rough. Let S1 be the sum over these same records of the number of distinct primes v|n in [z,y). For squarefree z-rough n with four or more factors, at least two of them must be <y: if at most one were <y, then n>=z y^3>x^.875. For a genuine triple n=r1 r2 r3 in increasing order, the possible positive part of 1-(1/2)#{v|n:z<=v<y} is precisely the following nonnegative weight:

    B(n)=1/2 if z<=r1<y<=r2,        B(n)=1 if y<=r1,
    B(n)=0 otherwise.

Thus the left of (1), summed with w, is at least S0-S1/2 minus the count of these B-weighted triples with the root actually prime, minus a square error. S0-S1/2 is never larger than one on the desired one- and two-factor residuals. Any rough record lost for having a square in q n contains l²|p+2 with l>=x^.125, costing O(x^.875+sqrt(x)) globally before prime restrictions, times a fixed bound on possible q labels and relevant v labels per record. This is negligible compared with x/L^A, even for output-dependent weights. This inequality is the actual squarefree Chen bookkeeping with a **lower** upper endpoint y than the usual cubic cutoff; omitting the weight one when all three factors exceed y would be incorrect.

## 2. Direct lower and upper really use well-factorable BFI weights

A direct divisor k|n for S0 means p=-2 mod qk. In a fixed v-bin for S1, use records (q,v,p) with qv|p+2 and apply the upper sieve to n/v. The exact congruence becomes p=-2 mod q v k. The ranges of q and v are disjoint. v>=z, so roughness of n/v is the right condition. The identity of progressions holds even when k shares a factor with q or v. The exact density main 1/phi(q v k), compared to 1/[phi(q)phi(v)phi(k)] for squarefree odd k, is multiplied by prod_{l|(qv,k)}(1-1/l), a relative O(x^(-1/8)) perturbation. The analogous one-label identity applies to S0. This error summed with the bounded sieve coefficient is negligible. Basic sequence totals (k=1) may also be replaced by these mains with arbitrary inverse-log accuracy by ordinary BV: qv<=x^.37521, divisor representation multiplicities are bounded.

We use the lower/upper well-factorable linear sieve at a fixed sufficiently high accuracy, e.g. Lichtman, Algebra & Number Theory 19 (2025), Theorem 2.10, citing Friedlander--Iwaniec, Opera de Cribro, Theorem 12.20: https://arxiv.org/abs/2109.02851 . For the signed sum of prime progression errors we use Bombieri--Friedlander--Iwaniec, *Primes in arithmetic progressions to large moduli*, Theorem 10, also stated as Theorem A in Maynard, https://arxiv.org/abs/2006.07088 . Both are classical published inputs; no Dirichlet GRH is used. The actual residue is the constant -2 and moduli are odd, so the restriction to reduced fixed residues is satisfied.

Write Q0=.12501 and split the fixed compact exponent interval [z0,y0] for v into finitely many adjacent bins [t',t] of a sufficiently small *fixed* mesh. The level of the upper linear sieve in that bin is x^(g-t) and its coefficient depends on the common bin, not on the individual v. The v-filter is independent of w(q): the two coefficients are a function of q alone and the indicator of an actual prime in that bin. The lower sequence has level x^g. After adjoining macro prime filters the total BFI level in both cases is at most x^(Q0+g)=x^.57101<x^(4/7-epsilon) for fixed epsilon>0.

Here is the exact factorability verification for the upper, where bundling both primes into one factor need not work. Their capacity exponents are Q0 and t. The subset-sum exponents are 0,Q0,t,Q0+t (in increasing order); the largest adjacent gap is at most max(Q0,t-Q0)<=.12519, strictly less than g-t>=.1958. For any two nonnegative exponents A1+A2=Q0+g, the intervals [s,s+g-t] for these four subset sums cover [0,Q0+g]. Choose a subset with s<=A1<=s+g-t. Assign it to side 1 and its complement to side 2. The remaining nonnegative capacities are A1-s and A2-(Q0+t-s), whose sum is exactly g-t. Split the genuine well-factorable sieve summand between them, and convolve the assigned independent prime filters on those sides. The coefficients are bounded after division by an absolute constant: each integer up to the total level has only a bounded number of prime factors of height >=x^.125, hence only a bounded number of possible choices of the identified one or two labels. This proves true convolutional well-factorability, not only a divisor split for individual moduli. For S0 one macro of capacity Q0 suffices since g>Q0. In particular this proof would *not* allow an arbitrary joint weight w(q,v); the lower exceptional-set extraction below needs only w(q).

For the standard notation restricting each remainder to k|P(z), use the harmless completely multiplicative cutoff to odd primes <z and the exact squarefree remedy from R108 section 3. To recall: write mu²(k)=sum_{e²|k}mu(e); for e<=L^B impose each valuation >=2 by the complement of the two exact value indicators at 0,1, using complete unit-modulus Fourier twists and l1 cost at most 3^omega(e). This preserves the just-proved factorability and costs only a fixed log power. For e>L^B the raw progression bound x/(qvk)+1 gives O(x L^C/L^B+x^(.57101+o(1))) in total, likewise for q alone; the totient main is bounded by a harmless log power times the same reciprocal sum. Thus the total BFI remainder is O_A(x/L^A), uniformly over w, for each bin and both signs. The number of bins and the sieve accuracy are fixed before x goes to infinity.

Since s=g/z0 lies strictly between two and four, f(s)=2exp(gamma)log(s-1)/s. All direct upper parameters (g-t)/z0 lie strictly between one and three, where F(s)=2exp(gamma)/s. Prime Mertens on every fixed bin and the common local product now give for S0-S1/2, in units of 2 exp(gamma) times sum_q w(q)M_q, the lower coefficient arbitrarily close from below to

    log(g/z0-1)/g - (1/2) integral_z0^y0 dt/[t(g-t)]
       = log( (g-z0)(g-y0)/(z0 y0) )/(2g).                       (2)

The Riemann upper for the subtracted term uses g-t at the UPPER end of the bin, so its error has the correct sign and tends to zero as the fixed mesh tends to zero. All relative sieve errors here multiply H; the uniform absolute exception is O_A(x/L^A). There is no appeal to a beyond-half level for a sequence of unsmoothed semiprimes.

## 3. The exact switched triple price

For each fixed actual q let theta=log q/L, E=1-theta, Y=x/q, Z=z0/E and W=y0/E. Thus .87499<=E<.875. Consider the actual bare B-weighted triple sequence on Y/2+2/q<n<=Y. Its ordinary total cardinality is, uniformly in this compact theta interval,

    (Y/(2 log Y)) [I(Z,W)+o(1)],

where
    I(Z,W) = (1/2) integral_Z^W log((1-t-W)/W) dt/[t(1-t)]
                + integral_W^(1/3) log((1-2t)/t) dt/[t(1-t)].       (3)

Indeed the ordered exponents of the two least primes are t,u, the third having log-height 1-t-u, and u lies between max(t,W) and (1-t)/2 on the two corresponding regions. The integrand before integrating u is dt du/[t u(1-t-u)]. This is the ordinary true-prime PNT/Mertens computation on compact positive-height regions: fix the first two primes and count the last prime in the physical slab, cutting the order boundary; a strip of width o(1) in exponent space has o(Y/log Y) mass. Equivalently use fixed fine exponent rectangles first and let their mesh shrink. There is no independent-primality model here.

Sieve the affine form p=q n-2 for an upper on this triple contribution. On the bare ordinary triple sequence use distribution to Y^(1/2-sigma), and a cutoff Y^(1/2-2sigma) with small fixed sigma>0; this counts every true root prime. For clarity the needed ordinary triple BV follows from the two polynomial-length factor blocks on dyads, each bounded in second moment by length times a log power; the dyadic primitive large sieve plus Cauchy at conductor F gives (log Y)^C (Y/F + Y/sqrt(U) + Y/sqrt(V) + F sqrt(Y)), UV comparable to Y. Order and slab are separated by ordinary truncated partial Mellin sums of total log-power cost, with half-integer endpoints. The remaining variables carry the original prime tags and order cuts. For F<=(log Y)^B fix two true prime factors and use ordinary Siegel--Walfisz for the unrestricted third prime on the cut interval. The extra imprimitive exclusions remove at most O(log Y) individual primes on that interval. The complementary modulus harmonic sum and dyad factors cost a fixed log power. This is exactly the ordinary triple-product BV argument of R107, applicable to each of the two sorted regions and bounded weight B; in particular the cut at y is a restriction on real prime factors. No shifted-prime or semiprime beyond-half estimate enters. Distribution errors can be O_A(Y/(log Y)^A) per q uniformly in this band. A direct primary reference for the classical switched setting is Lewulis, https://arxiv.org/abs/1601.02873 ; its fixed-polylog prescribed progression theorem is **not** being applied to polynomial q.

For an index k coprime to 2q the root-bad class on the bare integers is n=2/q mod k. This is a unit and the density at odd l not dividing q is 1/(l-1), the same local product as in section 2. At q itself there is no forbidden root; omission changes the product by 1+O(1/q). Replacing the principal coprime triple count by the bare total after division by phi(k) costs O(Y (log Y)^C/z): every triple factor is >=z and it must divide k for such a correction. For the upper linear sieve with its stated level and cutoff, V times F is at most (2 exp(gamma)+o_sigma(1)+o(1)) K/[(1/2-sigma)log Y]. The coefficient tends to 4 exp(gamma)K/log Y as sigma and the fixed sieve error decrease. Thus, still in units of 2 exp(gamma) M_q, the per-q switched upper tends to

                         [phi(q)/q] (2/E²) I(Z,W).              (4)

Both powers of E count: one from true triple enumeration and one from the ordinary switched prime sieve. Per-q absolute errors O_A(Y/log^A Y) sum to O_A(x/L^A) with arbitrary w. The nonnegative triple main-errors that are merely o(1) are uniform *relative coefficients* of M_q. We have not transferred an unrestricted genuine neighbor-prime lower through this switch.

## 4. A checkable positive margin and the near-full individual statement

I(Z,W) is nonincreasing in each of Z and W in its defining positive triple weight (raising W makes the positive leftover 1,1/2,0 successively smaller). Use Z=z0/.875, W=y0/.875 for its upper, and .87499 for the denominator in (4). The separate short rational script in this round tests the following strictly:

    coefficient (2) > .78221,
    I(z0/.875,y0/.875) <= .295195935,
    2 I(z0/.875,y0/.875)/(.87499)^2 < .77115.

For example the two integrands of (3) are positive and decreasing in t on their respective intervals up to 1/3. Left rectangles, 256 per integral, are rigorous uppers. For each logarithm use u=(v-1)/(v+1), the first 12 odd terms in the standard positive series for log v, and upper remainder 2u^25/[25(1-u²)]; the script rounds the positive upper cost of each entire rectangle UP to the next 10^(-8) and sums rationals. For (2) it uses the series from below. The resulting margin exceeds .011, before the sufficiently small fixed bin, sieve, and sigma errors. Choose those parameters in that order to consume strictly less than half the margin. The final comparison is consequently at least

             c x H/L² - O_A(x/L^A)

for a fixed c>0 and arbitrary fixed A, uniformly in w. Take the indicator of the true q for which the desired squarefree count is less than c x/[2(q-1)L²]. Comparing the definition of this bad set to the uniform inequality shows that its harmonic mass is O_A(L^(-A)), after relabeling A. This proves (1). If desired, on these same per-q examples the R108 long-class two-form upper on the bad +2 Collatz cylinders removes O(x/[(q-1)L² sqrt(log x)]); R105 forbids rapid meeting with every proper prime child. This corollary does not count any additional twin pairs.

Thus two alternatives remain here, actual Omega(p+2)=2 or 3, with the *original* hard roughness and a true prime root, in contrast to R107's per-q 2/3/4 construction and R108's two-band 3/4/5/6. Those separate constructions retain different information; the present result does not retain exact rare predecessor cells. The original Chen 1/2 alternative and this 2/3 alternative do not imply either a positive 1 alternative or their 2 intersection. In particular the positive signal for true twins on the original carrier is still missing. No Lean proof of these analytic assertions and no novelty claim over all prior sieve literature are made.
