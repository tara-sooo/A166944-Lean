# GRH lane VI — explicit prime-producing-sieve comparator and parity gate
2026-12-01 JST. Alternative analytic route from the tagged dynamics lane. Paper-level derivations; no Lean verification or claim of new literature theorem. The goal remains GRH => infinitely many twin primes. This note identifies a precise sufficient Type II estimate and proves an obstruction to trying to finish with Type I alone; it does not establish Type II.

## 1. Source-driven change of approach
Ford and Maynard [S1], pp.1–3, formulate prime-producing sieves via Type I/II comparison estimates. Their Theorem 2.1 gives prime-free sequences satisfying both estimates for sufficiently narrow Type II ranges; the introduction gives the sufficient range gamma+nu>1 via Vaughan's identity. Polymath [S2], parity section and Remark 45, discusses the limitation of linear distributional information even under GEH and explicitly identifies shifted bilinear forms as a possible route out. This is not a theorem that GRH cannot imply twin primes; the obstruction is to particular classes of sieve input. The clock-reset first-merger observable is not covered by that linear sieve model, but the preceding lane V only gives its necessary lower bound under finite twins, not the required upper bound.
Rather than assuming an unspecified stronger conjecture, construct a comparison sequence with the exact local main term for shifted prime weights and determine what GRH actually supplies.

## 2. Shifted-prime sequence and a local-density comparator
Let x large and n in (x/2,x]. Set a_n=theta(n-2), where theta(k)=log k for prime k and 0 otherwise. Let
    C2=prod_{p>2}(1-1/(p-1)^2)>0,
    b_n=2 C2 1_{n odd} prod_{p|n,p>2}(1+1/(p-2)).
The product in b is over distinct prime divisors. For primes n tending to infinity, b_n=2 C2(1+O(1/n)); hence sum_{x/2<p<=x} b_p ~ C2 x/log x. A lower bound of positive constant times this prime sum for a_n would imply twin infinitude. Both a_n and b_n are nonnegative and bounded by powers of log x (or by standard divisor-type bounds).
For an odd integer m and an interval J of real length L contained in (x/(2m),x/m], write f(m)=prod_{p|m}(1+1/(p-2)), g(d)=mu^2(d) prod_{p|d}1/(p-2) for odd d. Then
    b_{m n}=2 C2 1_{n odd} f(m) sum_{d|n,(d,m)=1,d odd}g(d).
Since odd multiples of odd d in J have count L/(2d)+O(1),
    sum_{n in J} b_{mn}
      = C2 L f(m) prod_{p>2,p not dividing m}(1+1/(p(p-2)))
        + O(log^C x)
      = L m/phi(m) + O(log^C x).
Indeed g(d)<=3^omega(d)/d, so sum_{d<=Y}g(d)<<log^3(2Y), and sum_{d>Y}g(d)/d<<log^2(2Y)/Y by partial summation of the standard divisor bound. With Y=x/m, the finite-product truncation error and rounding error are polylogarithmic; f(m) is polylogarithmic by Mertens. The Euler normalization follows from (1-1/(p-1)^2)(1+1/(p(p-2)))=1, and f(p)/(1+1/(p(p-2)))=p/(p-1). For even m the b-sum is zero, as is a-sum for n in the given large range.

## 3. GRH proves the entire required Type I range below one half
For odd m, mn-2 is in the reduced residue -2 mod m and varies over an interval of length mL. The GRH AP estimate gives
    sum_{n in J} a_{mn} = mL/phi(m)+O(sqrt x log^2 x),
uniformly for polynomial m (S3). Thus w_n=a_n-b_n has
    max_J |sum_{n in J} w_{mn}| << sqrt x log^C x
for all m<=x^gamma, any fixed gamma<1/2. Multiplying by tau(m)^B and summing, for any fixed B and A,
    sum_{m<=x^gamma} tau(m)^B max_J |sum_{n in J} w_{mn}|
        << x^(1/2+gamma) log^C(B) x = o(x/log^A x).
This is exactly the Type I shape in [S1] equation (I) with the m<=x^gamma convention. In particular Type I with gamma=0.49 is available. It also controls restricted bilinear tests where the n-weight is a short divisor sum: expanding beta(n)=sum_{d|n,d<=D}c_d replaces m by md; the same pointwise bound gives O(MD sqrt x log^C x) for bounded/divisor-bounded coefficients and M D<=x^(1/2-epsilon) (sum divisor-bounded weights is polylogarithmic times MD). This is NOT arbitrary Type II.

## 4. An exact sufficient bridge to twins
One sufficient, deliberately strong target is the following Type II estimate for w on (x/2,x], for any fixed B and all divisor-bounded complex coefficients:
    |sum_{x^0.2/2 <= m <= x^0.8, x/2<mn<=x} alpha_m beta_n w_{mn}|
       <<_A x/log^A x for arbitrarily large A,
    |alpha_m|<=tau(m)^B, |beta_n|<=tau(n)^B.
Endpoint constants can be adjusted to (x/2)^0.2 as in [S1]. This covers the Type II interval theta=0.2, nu=0.6 in that notation. Combined with gamma=0.49, gamma+nu>1; Vaughan's identity in [S1] p.2 gives weighted prime asymptotics (using sufficiently large saving exponent relative to coefficient bounds). Equivalently one may target any rigorously verified sufficient range in Ford–Maynard's more refined theory with the requisite comparator hypotheses. The broad sufficient gate stated here gives
    sum_{x/2<n<=x} Lambda(n) a_n
       = sum_{x/2<n<=x} Lambda(n) b_n + o(x)
       = C2 x + o(x).
Prime powers contribute O(sqrt x log^C x) and are harmless. This yields twin prime infinitude (indeed the standard weighted asymptotic on dyadic intervals). There is NO derivation of the stated Type II estimate from GRH in this note. In particular a GRH estimate for sum_n a_{mn} on intervals cannot be multiplied by a freely varying beta_n.

## 5. Explicit prime-free adversarial comparator
The obstruction survives even if one improves Type I well beyond the GRH range. Let lambda(n)=(-1)^Omega(n), and
    a*_n=b_n(1+lambda(n)).
This is nonnegative and vanishes identically on primes. Its discrepancy w*_n=b_n lambda(n) nevertheless satisfies the Type I shape with EVERY fixed gamma<1 under RH, hence under GRH. To verify, RH gives sum_{n<=Y}lambda(n)=O_epsilon(Y^(1/2+epsilon)) ([S4], Thm 1.1). The odd-only sum satisfies the same bound because lambda(2k)=-lambda(k), so L_odd(Y)=L(Y)+L(Y/2). On odd m and any interval J subset (x/(2m),x/m], expand b as in section 2:
    sum_{n in J} b_{mn}lambda(mn)
     = 2 C2 lambda(m) f(m)
       sum_{d odd,(d,m)=1,d<=x/m}g(d)lambda(d)
          sum_{l odd,dl in J}lambda(l).
The inner sum is O_epsilon((x/(md))^(1/2+epsilon)) by differencing. The sum of g(d)/d^(1/2+epsilon) converges. Therefore the interval error is O_epsilon((x/m)^(1/2+epsilon) log^C x), uniformly m; even m gives zero. Weighted summation over m<=x^gamma yields
    << x^((1+gamma)/2+epsilon) log^C(B) x
and power saving for any fixed gamma<1 by choosing epsilon small.
However the fake sequence fails every substantial balanced Type II test: take alpha_m=lambda(m), beta_n=lambda(n) on an odd-compatible dyadic factor range m~M, n~x/M. Then alpha_m beta_n w*_{mn}=b_{mn}>=0, with a sum >>x on a full dyadic band away from endpoints (positive density odd pairs, b>=2C2 on odd n). So this test detects exactly the parity perturbation that the Type I data fail to detect. The fake sequence is a counterexample to the sufficiency of the stated Type I comparisons, NOT a countermodel of GRH with finitely many twin primes, nor an actual clock-reset history. This is an adaptation of the familiar Liouville parity construction to the explicit shifted-prime comparator; no priority claim.

## 6. Relation to the next dynamics proof target
Lane V proves exact finite-depth record-low renewal tails for genuine prime tags, and a quantitative necessary lower bound on first-merger energy under finite twins. It does not estimate a signed bilinear correlation of shifted prime weights after arbitrary-depth adaptive mergers. Section 5 explains why simply improving the level of distribution on an initial shifted sequence, even to almost 1, cannot by itself close the direct prime-producing route. One possible bridge is a parity-sensitive first-merger observable for n=qm, where the first label q and cofactor m are fixed by the actual path. Its estimates would have to discriminate the parity perturbation on a significant bilinear region, or bypass the linear sieve framework with an actual long-range capacity contradiction. Neither bridge has been proved. This alternative remains separate from the exact cut and finite-depth laws, which are not claimed to imply Type II.
 
## Sources
[S1] Kevin Ford and James Maynard, On the theory of prime-producing sieves, author-hosted 16 July 2024 version, pp.1–3 (equations (I),(II), sufficient gamma+nu>1 via Vaughan, Theorem 2.1), https://www.ford126.web.illinois.edu/wwwpapers/prime-producing-sieves.pdf ; inspected PDF pages 1–3 2026-12-01; https://arxiv.org/abs/2407.14368. Supports the sieve framework and limitation of narrow Type II inputs. 
[S2] D. H. J. Polymath, Variants of the Selberg sieve, and bounded intervals containing many primes, Research in the Mathematical Sciences 1 (2014), parity section and Remark 45, https://link.springer.com/article/10.1186/s40687-014-0012-7 ; inspected 2026-12-01. Supports scope of linear parity obstruction and shifted bilinear alternative, not impossibility of a GRH proof.
[S3] K.S. Kedlaya, Analytic Number Theory, chapter 10 and MIT Bombieri–Vinogradov statement, https://kskedlaya.org/ant/chap-errorbounds2.html and https://kskedlaya.org/18.785/bombieri.pdf ; current chapter re-opened 2026-12-01, companion lane I has PDF source verification. GRH AP bound.
[S4] Peter Humphries, The distribution of weighted sums of the Liouville function and Polya's conjecture, arXiv:1108.1524v2, 4 Oct 2012, Theorem 1.1 p.2, https://discovery.ucl.ac.uk/id/eprint/1569441/1/Humphries_the_distribution_of_weighted_sums_of_the_liouville.pdf ; screenshot inspected 2026-12-01. Only ordinary RH consequence for L(Y) used; none of the paper's additional hypotheses for limiting distributions is needed.
