# U2 second independent study — Mellin resummation and weighted middle/high overlaps

2026-12-03 JST. Base 6e108eb75966d99fed1cb3fdb35b0db1675f64a6. Only unconditional known theorems. Previous U2 branch 81561b8f66c282e156a9073515890ac9b3bd2a45 is preserved; this branch independently starts at the plan commit. Paper derivations and finite checks; no proof of twin infinitude, Lean formalization or priority claim.

## 1. Fixed-v rectangle and coefficient mass (reproduction)

Use the notation of [analytic.md §3](https://github.com/tara-sooo/A166944-Lean/blob/6e108eb75966d99fed1cb3fdb35b0db1675f64a6/research/twin-prime-proof-redesign/analytic.md), in particular B_v(m)=sum_{d|m,d<=v} mu(d). Choose H=2, so the first integral is log 2. For v>2 the actual rectangle integrand is
$$
C_v(n)=(\log2)\mu(n)\mu(n+2)B_v(n+2).
$$
For squarefree e<=v, impose e|n+2 and write n=ek+r, r in [0,e). Then
$$
\mu(e)\mu(n)\mu(n+2)=\mu(ek+r)g_e(k+(r+2)/e),\quad
g_e(m)=\mu(m)1_{(m,e)=1}.
$$
This includes squareful n+2: either the cofactor is squareful or it shares a prime with e. The affine determinant is 2. Both functions multiplicative and 1-bounded. For fixed e, [T1] Theorem 1.3 and Cor. 1.5 apply because mu has the same prime values as lambda and hence satisfies (1.8) (p.6). On Y<n<=x with Y>=2e, change of endpoint and replacement of 1/(ek+r) by 1/(ek) cost O(1/Y) per e. In the transformed window x'=x/e and omega=x/Y; fixed e, omega->infinity give o(log omega)/e+O(1/Y). The finite initial segment can be dropped for prefixes. Thus fixed v gives zero normalized log mean. At fixed V integrate finitely many e. The absolute harmonic coefficient masses for fixed v and integrated V are
$$
K(v)=\log2\sum_{e\le v}\mu^2(e)/e=(6\log2/\pi^2)\log v+O(1),
$$
$$
K^{int}(V)=\log2\sum_{e\le V}\mu^2(e)e^{-1}\log(V/\max(2,e))
=(3\log2/\pi^2)\log^2V+O(\log V).
\tag{1}
$$
Use the squarefree count from mu^2(n)=sum_{d^2|n}mu(d), then partial summation. These are absolute coefficient masses of the specified expansion, not lower bounds on the signed sum. The signs disappear into g_e. For the physical limit (n+2)/E_j with recommended near-square-root E_j, mass ~log^2 X; fixed-v epsilon errors summed absolutely would need epsilon=o(1/log^2 V). Nonasymptotic Tao A depends on epsilon and affine coefficients, x'>=omega>=A, prime distance >=A for all chars period<=A and |t|<=Ax'. One cannot claim uniformity over e growing polynomially. Also omega=2 alone is not the limiting log-average window.

## 2. A fixed-form varying-function resummation

For real s>0 set
$$
f_s(m)=\mu(m)\prod_{p|m}(1-p^{-s}),\qquad f_s(1)=1 .
$$
This function is multiplicative and 1-bounded, uniformly in s (even if s depends on x). For m>1, B_v(m)=0 for v>=m. Integrating the finite divisor sum gives the exact identity
$$
s\int_2^\infty B_v(m)v^{-s}\,dv/v=
\prod_{p|m}(1-p^{-s})-(1-2^{-s}).
\tag{2}
$$
Indeed the contribution of d is mu(d)max(2,d)^{-s}; only the d=1 term differs from the uncut Euler product. This is a smoothed integral over the entire large axis, not a fixed low rectangle. For a log window Y<n<=x, omega=x/Y->infinity, multiply (2) by (log2)mu(n)mu(n+2), sum with 1/n. [T1] Thm1.3 now has the SAME affine forms n,n+2 for all s, determinant 2. Its first function is fixed mu; its second is f_s. For each fixed epsilon choose A once, independent of s, then as x and omega grow the nonpretentious condition holds by (1.8) uniformly for all finitely many chars of period <=A. No condition on the distance of f_s is needed. Apply separately to mu(n)mu(n+2) for the constant term. We obtain
$$
\sup_{s>0}\left|
\frac{s}{\log\omega}\sum_{Y<n\le x}\frac{1}{n}
\int_2^\infty C_v(n)v^{-s}\frac{dv}{v}
\right|=o(1).
\tag{3}
$$
Thus all real Mellin parameters, including scale-dependent ones, are controlled without growing affine coefficients or summing (1). This is an actual application of the nonasymptotic theorem, not a diagonal assertion for varying affine forms.

Limitations: the factor s is indispensable in (2). With s=1/log x the undamped integral error permitted by (3) is o(log x) after normalization, not o(1). Moreover the target upper limit is (n+2)/E_j, not infinity; the missing signed tail cannot be compared monotonically. For fixed s bounded away from 0 the exponential weighting favors small v. None of these statements is a saving against the full unweighted negative budget.

One can test differentiation at zero rigorously. Let L=log(x+2), z complex with |z|<=1/2, s=z/L. Define f_{x,z} by the above local factors for p<=x+2 and value 0 at larger primes, with zero on prime powers of exponent >=2. For |z|<=1/2 we have |1-exp(-z log p/L)|<=exp(1/2)-1<1. Hence (3)'s *product expression* is analytic in z, bounded in log mean by o(1) uniformly on this disk via the same fixed-form theorem; Cauchy's formula gives o(1) for its derivative at 0. At m>1 the derivative is (Lambda(m)-log2)/L times mu(m), where Lambda(m) is nonzero on all prime powers and the outer mu kills proper powers. This gives only
$$
\frac{1}{\log\omega}\sum_{Y<n\le x}\frac{\mu(n)P(n+2)}{n}=o(L).
$$
The trivial prime bound already gives O(1) for the normalized prefix with omega=x (no improvement). The scaled derivative therefore does not resolve the shifted-prime correlation isolated by the previous U2 slow-cut reduction. No unweighted two-point or prime-conditioned Elliott has been used. An infinitely sparse dyadic sequence with at most one twin per block has finite log-weighted prime-pair sum, since sum j^2/2^j converges. A normalized log mean need not detect such infinitude. We switch to a strict integer capacity deficit, with no asymptotic density target.

## 3. Exact physical coverage and weighted overlap

Use [assets.md](https://github.com/tara-sooo/A166944-Lean/blob/6e108eb75966d99fed1cb3fdb35b0db1675f64a6/research/twin-prime-proof-redesign/assets.md)'s clock-free M(w). Consecutive primes w<q, X=q^2-7, K=X/6, physical lattice I={6,12,...,X}. X+1<q^2, so a point whose two least prime factors exceed w is a twin center; its primes are >w. Conversely finite twins imply this prefix is fully covered eventually. Prime endpoints themselves count as their own least factor when <=w.

Define p_-(x)=P^-(x-1), p_+(x)=P^-(x+1), m=min(p_-,p_+), R_y={x in I:m(x)>y}. They are distinct (gcd divides 2), so every covered coordinate has exactly one global witness (side of smaller least factor, that prime); classify each side separately to obtain overlaps. Write S_±(y,w)={x in R_y:p_±(x)<=w}, O(y,w)=S_- intersect S_+. Exact identity |R_w|=|R_y|-|S_-|-|S_+|+|O|. For any certified O_lo<=|O|, the capacity |S_-|+|S_+|-O_lo covers at most that many points of R_y; including the already covered K-|R_y| gives whole-prefix capacity. Strict integer deficit at unbounded w suffices, without fixed asymptotic slack.

Choose fixed 0<alpha<beta, y=X^alpha,T=X^beta (thresholds rounded), and fix 0<delta<1/4 with beta sufficiently small depending on delta and prescribed eta>0. Set
$$
D_2(y)=\prod_{5\le p\le y}(1-2/p),\quad
a=\prod_{y<p\le T}(1-1/p),\quad b=\prod_{y<p\le T}(1-2/p).
$$
In all products primes only; D2(T)=b D2(y). Write L=log(X+1), h=1/2-beta, and J=h^2-delta^2/2 (beta small so delta<h). By PNT w~q~sqrt X. Partition O(y,w) into three disjoint populations LL (both minima <=T), LH (one minimum <=T, the other >T and <=w), HH (both minima >T and <=w). The old U2 bound covered LL. We obtain further lower bounds on LH and HH.

For any endpoint n<=X+1, the logarithmic factor budget is
$$
\sum_{T<p\le w,\,p|n}\frac{\log p}{L}\le1 .
\tag{4}
$$
No squarefreeness assumption: the product of distinct prime divisors divides n. This permits weighted counting of *any* actual high prime mark, without requiring it to equal the endpoint's least factor. All counted coordinates still have the indicated actual least-factor witnesses by the rough vetoes and the existence of a mark <=w. The mark is auxiliary and is never treated as a unique witness.

### 3.1 HH weighted lower bound reaching near the square-root band

On R_T define
$$
W_{HH}=\sum_{x\in R_T}
\sum_{\substack{T<p,r\le w,\ p|x-1,\ r|x+1\\pr\le X^{1-\delta}}}
\frac{\log p\log r}{L^2}.
$$
p=r is impossible. By (4), 0<=W_HH<=|HH|, even if a point has multiple factors in the high band. For each ordered pair p!=r, pin k=x/6 in the unique class mod pr. All primes 5<=l<=T are coprime to pr and forbid two distinct classes in the progression variable. For squarefree d supported on those primes the count is K/(pr) * 2^omega(d)/d+O(2^omega(d)). [S1] Thm3.6 with level D=X^(delta/2) and sifting bound T has uniform dimension 2, support d<=D, |weights|<=1; take beta small so the relative error <=eta (D>=T² and log D/log T sufficiently large). Error per pair O(D log(2D)), since 2^omega(d)<=tau(d). Number of ordered pairs pr<=X^(1-delta) is at most O(X^(1-delta) log X), even without primality. Summed error O(X^(1-delta/2)log²X)=o(X/log²X); all log weights <=1.

By PNT/partial summation, the measure with mass log p/(p L) at log p/log X converges on any fixed exponent interval to Lebesgue measure. Its product measure restricted to beta<a',b'<=1/2, a'+b'<=1-delta has limiting mass J; this follows by finite rectangular approximation (boundary measure zero). Diagonal p=r contributes o(1) since p>T. Therefore
$$
|HH|\ge(1-\eta) K D_2(T)J-o(X/\log^2X).
\tag{5}
$$
Here and below fixed thresholds exponents; o includes the PNT replacement. This reaches p,r of order X^c for c arbitrarily close to 1/2 (excluding the corner with product too large), on physical coordinates, not a complete wheel. It does NOT assert the pinned prime is the true minimum or that HH is all near-square semiprimes.

### 3.2 LH cross-band lower bound

Take left actual least factor p in (y,T], right T-rough, and pin any right high mark r in (T,w]. Weight log r/L. Left p is unique and (4) bounds the sum over r by 1. Thus this weighted count is at most the LH population of that orientation. Pin k modulo pr, veto both classes for l<p, only right class for p<l<=T (p pin automatically vetoes the other class); for l<=y both vetoed. r>T so no local change to small-prime veto. The same fundamental lemma gives relative error <=eta and O(D log D) per pair. Total error O(X^(beta+1/2+delta/2)log X)=o(X/log²X). The local sum over p is D2(y)(a-b): conditional on avoiding all primes <=y, right has no hit through T, left has at least one, and grouping by its first hit partitions this finite CRT probability. This probability is used only to sum local products; physical errors were counted above. The r harmonic log-weight sum ->h. Both orientations are disjoint, giving
$$
|LH|\ge (1-\eta)K D_2(y)\,2(a-b)h-o(X/\log^2X).
\tag{6}
$$

### 3.3 LL and full overlap

For true minima p,r in (y,T], p!=r, pin both and veto two classes below min(p,r), one class between them. Sum over the disjoint ordered minima. Same sieve level; total error O(X^(2beta+delta/2)log X). The local products sum to D2(y)(1-2a+b) by CRT inclusion-exclusion. Thus the three disjoint parts give
$$
|O(y,w)|\ge(1-\eta)KD_2(y)
[1-2a+b+2(a-b)h+bJ]-o(X/\log^2X).
\tag{7}
$$
Mertens: a->alpha/beta, b->(alpha/beta)^2. With alpha=beta/2 and small beta, delta, the formal limiting overlap coefficient approaches 1/4+1/4+1/16=9/16 (eta can be made small by selecting beta after delta and eta). LL alone tends to 1/4. The increase is an actual overlap lower bound; not a claim that the limiting actual overlap equals 9/16.

## 4. Full capacity, not just overlap

Upper count on each side within R_y: for actual least p<=T, pin p, exclude both primes <=y and selected-side primes y<l<p. Sum local products gives D2(y)(1-a), with same error and dimension bound. For p>T, discard vetoes above T but keep selected side T-rough and other y-rough; after pinning p, the local product is D2(y)a. Summing over p<=w costs O(sqrt X D log X)=o(X/log²X). (The latter upper counts repeated high marks; every true minimum is included.) With U_beta=log(1/(2beta)), by PNT/Mertens
$$
|S_\pm(y,w)|\le (1+\eta)KD_2(y)[1-a+aU_\beta]+o(X/\log^2X).
\tag{8}
$$
Compared with bounding all high p by the y-rough two-side sieve, (8) uses a selected-side extra veto and removes a logarithmic factor when alpha/beta is small. Combining (7),(8) gives the direct capacity bound on R_y, relative to KD2(y):
$$
C_{dir}=2(1+\eta)(1-a+aU_\beta)
 -(1-\eta)[1-2a+b+2(a-b)h+bJ]+o(1).
$$
A different staged count is sharper in many settings: remove all points with some minimum <=T first, by LL subtraction; on R_T only count both high-side witness sets and subtract (5). The low-stage count is bounded above by KD2(y)[1-b+eta(3-4a+b)]+o(X/log²X). On R_T the simple pin upper for each high side is (1+eta)KD2(T)U_beta+o(X/log²X). Hence
$$
C_{stage}=1-b+\eta(3-4a+b)+b[2(1+\eta)U_\beta-(1-\eta)J]+o(1).
\tag{9}
$$
This improves the previous U2.7 capacity by subtracting b(1-eta)J, an overlap of remaining high witnesses not already charged to the low stage. Do not add the LH subtraction of (7) to (9): LH is already removed at the low stage. Also the baseline lower bound for |R_y|/(KD2(y)) is 1-eta+o(1). To beat it needs C<1-eta, but even eta=0 in (9) gives 1+b(2U_beta-J-1)>1 for the small beta allowed. The direct bound also stays >1 for sufficiently small beta: its ideal expression is 1+2a(U_beta-h)-b(1-2h+J). These upper estimates do not establish a deficit. Taking beta close to 1/2 would violate the level/sifting assumptions and is not justified. This is a restriction of the present estimates, not a no-go theorem for physical coverage.

## 5. Finite check, limitations, next steps

Run node audit.js (standard JS, no dependencies). Executed identical audit function in V8. It verifies (2) numerically on n=3..3000 and 4 positive s values, 11992 cases, max floating error 4.31e-16. For four q=101,251,503,1009, choose finite y=7,T=19, pair product limit floor(X^.85); these are diagnostic parameters, not asymptotic verification. Integer weights floor(log2 p), denominator floor(log2(X+1)) satisfy (4) exactly as integer budgets, so lower overlap is rounded UP (ceil of exact rational sums), still valid for integer counts. Code independently factors endpoints and enumerates pinned CRT classes to verify LL counts, mixed weighted sums, high-high weighted sums. Checks unique minima, union identities, and side upper counts with relaxed high veto. Exact stage certificate is |R_y|-[(|R_y|-|R_T|)+S_-(T,w)+S_+(T,w)-ceil(W_HH/L_integer²)]. Deficits 166,456,642,-1391 respectively. Negative deficit is a failed certificate, not an absence of twins; at q=1009 actual survivors 8278, actual HH 11703, weighted HH lower 2034, mixed lower 7257 of actual LH 15857. At largest scale direct capacity certificate also fails (-9991). No extrapolation from positive finite results. The audit verifies a weaker log-weight lower than (4) with real logs to permit exact integer checks.

No positive global residual saving on the original unweighted log average, no unbounded physical capacity deficit, no direct-zero analysis this round, no uniform basin bound or assumed density. Next: refine the high-high weighted lower using additional marks and bounded product levels, or improve selected-side capacity by retaining more of the actual minimal-factor veto / switching cofactor for p near sqrt X. A strict deficit for an actual prefix along an unbounded sequence is sufficient; no fixed asymptotic margin required. Do not confuse additional Mellin cancellations with a solution of the original moving-cutoff integral.

## Sources

[T1] Terence Tao, The logarithmically averaged Chowla and Elliott conjectures for two-point correlations, Forum of Mathematics Pi 4 (2016), e8, DOI 10.1017/fmp.2016.6, https://arxiv.org/pdf/1509.05422 (v4, 29 July 2016), pp.5–6, Thm1.3 and Cor1.5. Original page images inspected 2026-12-03. Supports exact nonasymptotic quantifiers, bounded varying second function, nonpretentiousness of mu. No quantitative rate inferred from heuristic footnote.

[S1] Kevin Ford, Sieve Methods lecture notes, Spring 2023, https://ford126.web.illinois.edu/sieve2023.pdf , p.38 Thm3.6 (original page image inspected 2026-12-03). Fundamental lemma with relative error tending to zero as log D/log z grows and explicit sum of remainders. All local densities here satisfy the fixed dimension-2 product bound since 0<=g(p)<=2/p for p>=5. Additional unconditional classical PNT, Mertens products, CRT, squarefree counting, Cauchy's integral formula. No GRH, ordinary Elliott, Chowla, EH, or conjectural density.
