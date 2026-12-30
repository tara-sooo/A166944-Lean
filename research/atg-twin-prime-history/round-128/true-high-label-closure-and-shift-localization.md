# A true signed high-label closure test, and the limit of local shift localization

Use the fixed R124/R126 asymmetric Chen comparison, not the old balanced B_beta score. Let L=log x, H=Pi_2 x/L, M=H/L, and keep the two physical orientations of x/2<=n<=x-2. Write y=m+eps, eps=+2 or -2, on the genuine rows. Retain exactly R124's parent coefficient W' (or W'', which equals W' on its pinned family Pcal), and its two actual partners P and A. In particular A(y)>0 means that y=q s is a product of two distinct true primes, q<s, q>x^.01, with the original weight A(y). For m in Pcal the least factor r has exponent t<=.08, and all remaining factors exceed the corresponding z in R124's pin table. All other hypotheses, especially squarefreeness and the signs in W', are unchanged.

The point of this test is to distinguish the real fixed-shift arithmetic from R126's matched-block countermeasure **on a natural-scale signed Chen cohort**. No prime-prime predicate is used. The comparison is not an additional global negative credit, since the chosen rows already belong to the R124 family.

## 1. An actual high-label observable

For the genuine A partner write s=P^+(y). Consider the indicator

    E(m,y)=1_(s | m+eps).

Only one opposite high prime factor is tested; it does not by itself enforce y=m+eps on independent integers. All actual rows pass. By the R124 sifted reference lower, already proved on this same family,

    liminf (L sum_(Pcal) A(y) E(m,y))/H
                        >=14.787767215621.                 (1)

On the R126 matched-block countermeasure of block length ell~x exp(-L^1/4), the same observable has negligible mass. Indeed fix the true A value y and sum the genuine small parent pins r. They are distinct from s, since s>=sqrt(x/2) while r<=x^.08. The two divisibility conditions r|m, s|m+eps give one CRT progression with modulus r s, so count at most O(ell/(rs)+1) possibilities in the matching block. On Pcal and A all underlying primes exceed a fixed power, hence their W-weights in the notation of R126's countermeasure are bounded. The model weight of a pair is at most C/ell (including the parity factor and gcd mask). Summing r reciprocal gives O(1), because its exponent is bounded below by the fixed R124 delta. Thus the mass with the L A(y) weight is at most

    O(L sum_y A(y) [x^-1/2+x^.08/ell])
      = O(sqrt x + x^.08 exp(L^1/4))=o(H).

This compares the *same named genuine factor and actual source* at the correct scale, not a new model for primality. The previously proved divisor-moment laws do not include this moving cross-residue test. Its automatic validity on actual pairs does not of itself bound the signed coefficient.

## 2. A finite two-label closure with a signed favorable actual mass

Now use t in (.012,.08], partitioned into 272 strips l<t<=h of width 1/4000 and the original z table. In each strip restrict the A partner further by

    x^.01 < q <= x^(l-.001),    y=q s.                      (2)

This restriction uses the actual smaller prime factor, not a soft history approximation. Define the test

    E_cl(m,y)=1_(r | y-eps) 1_(s | m+eps).

The model gcd mask and the actual physical pairs both imply gcd(m,y)=1, since the coordinates are odd. Hence r,s are coprime. The two tests imply r s | y-m-eps, and on (2) we have

    r s = r y/q >= x^.001 y > x+O(1)

for large x. Thus on either full dyad, not merely in one short block, the local two-label test is equivalent to the exact shift y=m+eps. Its factors have been specified on the actual prime and factor-product population; neither coordinate is required to be prime, and the prime partner P is excluded here in favor of the genuine composite A partner. This is a finite closure condition based on two cross labels with product large enough to eliminate all other multiples.

The following actual signed estimate holds:

    limsup (sum_(Pcal, (2)) E_cl(m,y) W'(m,y))/H
                         <= -.069659766862.               (3)

It does not give new favorable credit apart from R124; its significance is that the signed credit is on a genuinely closed two-label cohort. The same signed test on R126's model has magnitude o(H): all passing pairs have exactly y=m+eps by the product condition, at most O(x) such pairs occur, the row weight is O(1/ell), and on Pcal the fixed degree bound gives |W'|<<_delta L. The total is O_delta(x L/ell)=o(H). In particular this is a signed distinction, not just a mismatch of independent prime densities.

### Proof of (3): evaluating the same weights, not inventing a new score

For each fixed strip the bare ordinary A-partner mass on (2) is asymptotic to x/(2L) times

    a_l=log(.99/(1-(l-.001))).

This is the original R120 ordinary two-prime integral restricted to the smaller-factor interval. For the actual lower on all survivors in this strip use R123 credit.md §1, exactly as in R124 moments.md §1, with this restricted A instead of the full A. The arbitrary-log aggregate prime-product discrepancy still applies, for the same moduli r d < x^1/2 with strict slack, since the new true prime factor range is simply a fixed interval. The conditional density is 1/r at r and 1/(p-1) at other odd primes. In units H/(r-1) per orientation the lower coefficient is

    F_l=2 a_l/(.5-l) log((.5-h)/z-1).

For all positive losses and maxima in this restricted A-partner population use the sharper *restricted* multiplier

    s_l = 2 log(.49/(.5-(l-.001))).

Here multiplier means exactly R123 response.md's normalization: for a bounded nonnegative rough prime-product source g(m), its ordinary mass W_g, one orientation,

    sum g(m) A_(2)(y) <= (s_l+o(1)) (2 Pi_2/L) W_g + o(x/L^2),

where A_(2) denotes the actual A with the additional restriction (2). To prove it, subdivide the smaller-prime exponent into fixed bins (a,b]. Pin q|y in each bin, and upper-sieve the remaining actual prime at radius x^c with c=(.5-b)/2-epsilon. This is exactly the argument of R122 symmetric.md §2, using weight log q/log y rather than twice that weight. The modulus q[d1,d2] has exponent <=b+2c<.5. The extra pin uses density 1/(q-1) and omitting q in the sieve changes its main relatively by O(1/q). Summing log q/(q-1) over its true prime bin and refining gives multiplier 2 integral_(.01,l-.001) dt/(.5-t)=s_l. The aggregate discrepancy is the divisor-bounded one of R121 short-divisors.md, applied to the full finite prime-product source g. This proof uses ordinary square-root level and the optimal Selberg square at the allowed radius; it does NOT assert any higher-level well-factorability for the lcm weights.

Because these rows are a subpopulation with A>0 and P=0, the pointwise R124 losses E2,E3,E4,E5 and its maxima C5,C6 still apply literally, with the single multiplier s_l for all positive costs (no P term included). The inequalities of R124 pinned-signs.md, moments.md §§2--3 are solely factor-coordinate inequalities on m and compare to exactly the A weight. Thus they need no alteration. In both orientations use the reciprocal measure 2 log(h/l); take the fixed strip limits exactly as in R124. The negative contribution W' is at least the resulting negative credit by R124's inequality (1) of pinned-signs.md; other nonpositive terms may be dropped.

The accompanying closure-credit.py repeats the R124 pin_budget.py rational formulas for E2 through E5 and C5,C6 without change, replacing only a0 by the lower log bound for a_l and the common upper multiplier by the upper log bound for s_l. It uses the first 20 terms of the positive log ratio series with the explicit geometric tail, 272 fixed strips and outward rounding. The replay gives

    reference lower              .183923630289
    losses upper      .046201885581  .025812186095
                      .014005874075  .000013526715
    adverse upper     .027418788131  .000811602833
    minimum strip net lower      .000973893029
    total net lower              .069659766862

All values are in H units after summing the strips, except the minimum bracket before the reciprocal strip factor. This proves (3), with the same favorable sign through all five- and six-factor payments and with no need to discard those degrees. Since W''=W' on Pcal, the identical statement applies to that optional corrected summand. This credit is already inside I of the R124 ledger; it is NOT to be added again to 5.147H or the R126 I_0 improvement.

## 3. Why local sieving of a shift average does not select shift two

There is also an elementary quantitative obstruction to turning a wide actual shift average into a single fixed shift by adaptive finite local prohibitions. It applies regardless of the signed weights in the preceding sections.

Fix constants kappa>=0 and epsilon>0. Let Q be any odd squarefree modulus with log Q<=kappa L, possibly depending arbitrarily on the selected actual starting integer n. For each q|Q forbid any one residue class of j (as occurs when requiring n+2j not divisible by q). For every K>=L^(2+epsilon), there are

    >>_(kappa,epsilon) K/log L

simultaneously surviving j in 1<=j<=K, uniformly in all the forbidden residues. Thus these local restrictions cannot leave the unique shift 2 in a shift window of that length.

Proof: choose z=C L, with C a sufficiently large fixed constant to be chosen after kappa,epsilon. Apply the classical dimension-one linear lower sieve to the interval of j, on the primes q|Q with q<=z. Each squarefree divisor d of the sieve support excludes/prescribes one CRT residue exactly, with remainder at most one. The density is 1/q for these primes and zero otherwise. Choose level D=K^(1-eta) with eta>0 fixed small enough that (1-eta)(2+epsilon)>2. Then s=log D/log z is uniformly bounded below by 2+c_epsilon for large x. The linear lower function is consequently positive uniformly, and its Mertens factor is at least a constant times 1/log z, even on an arbitrary subset of the primes. The sum of remainder terms, with the standard bounded Rosser coefficients (or any fixed divisor-power multiplicity), is O(D log^C' D)=o(K/log L), uniformly for K>=L^(2+epsilon). The lower-sieve constant may be chosen independently of the fixed C for all sufficiently large x.

The remaining q|Q above z can delete at most K/q+1 entries each. Their number is at most log Q/log z, and their reciprocal sum is at most log Q/(z log z). Their combined deletion is thus at most

    kappa K L/(z log z) + kappa L/log z.

Choose C large enough that the first term is less than half the previous lower, and note that the second term is o(K/log L). This completes the proof. All forbidden classes may be chosen adaptively; the CRT count and the final bound are still uniform. Taking j to encode even shifts does not change the argument since 2 is a unit at the odd primes of Q. This is a local survival theorem, NOT a lower for true primes at these shifts. It rules out unique localization by such a polynomial-conductor wheel at a growing shift length, not special finite K.

## 4. Actual available shift-average inputs, and the required precision

The primary source N. Evans, *Correlations of almost primes*, Math. Proc. Cambridge Phil. Soc. (published online 9 June 2022), https://www.cambridge.org/core/journals/mathematical-proceedings-of-the-cambridge-philosophical-society/article/correlations-of-almost-primes/08F8E4E4C36F68ED6DDA373CCAF7A221, Theorems 1.1, 1.3, 1.4, is an instructive real positive shift-average result.

Its shortest shift-average range in Theorem 1.1 starts at K=(log x)^(19+epsilon), and the E2 support has a designated prime in a fixed relative-exponent band at P polylogarithmic (or P=exp((loglog x)^2) for larger windows). That is NOT the R124 A support, which requires its smaller prime above x^.01. Theorem 1.3 treats the general semiprime population for shift windows starting at exp((log x)^(1-epsilon)); Theorem 1.4 treats prime-semiprime correlations for windows starting at x^(1/6+epsilon). Both have exceptional shift counts of the form O(K(log x)^(-B)), for any fixed B. These statements provide positive asymptotics for almost all admissible shifts, not for a prescribed shift 2. For their lower ranges no fixed B makes the exceptional count tend to zero. Evans also identifies the known prime-pair average range (Matomaki--Radziwill--Tao) K>=x^(8/33+epsilon), likewise not a fixed-shift statement.

Even granting a hypothetical average on exactly the R124 weighted A source at its desired scale M, a usual mean-square estimate of the form sum_(h<=K) |error_h|^2 << K M^2 L^-B gives no pointwise relative control at h=2 unless K L^-B tends to zero. A sufficient precision for the prescribed-shift conclusion is sum |error_h|^2=o(M^2), i.e. average squared error o(M^2/K). This is an explicit distinction between average positivity and the requested scalar. Section 3 shows why deleting all other shifts by a standard polynomial-conductor local mask does not bridge the gap on these growing ranges. The finite closure test of Section 2 instead uses a genuinely coupled product of *opposite coordinate* factors large enough to identify the physical shift; that high cross-label relation is absent in an average indexed only by h.

## 5. Scope and implication for the open residual

We now have a true, non-prime-prime observable on the same R124 cohort which both distinguishes the matched-block countermeasure and carries an explicit negative signed mass. This identifies what the finite local data missed: realized opposite high-factor congruence, and in the two-label test their joint modulus beyond the whole dyad. The test is a precise arithmetic equality certification on a composite-partner cohort, not a new way of extracting prime factors or an assumption of the twin event.

The signed mass in (3) is favorable but already included in R124's pin-family credits. It gives no upper for the outside O_J(W') and no new lower for Q_PP. A proof still has to control the adverse residual on the other actual rows with its original W' signs, or give an independent favorable contribution exceeding it. Increasing the number of fixed local observations, or invoking an almost-all-shift correlation estimate at its current precision, does not provide that scalar. The mathematics here is paper-level with the same classical sieve inputs as R124, the primary-source shift-average theorem only for its stated scope, and exact rational arithmetic for the finite coefficient certificate. No Lean verification of analytic inputs is asserted.
