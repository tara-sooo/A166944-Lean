# Lane XXXIII — arbitrarily short fixed-power prime selectors, one-sided parity cancellation, and a cubic parity-only alternative

2026-12-02 JST. Continues XXXII (4776f846ed9fd7ae544b7a947a284376fcd63c9d) and the composite-only strategy. Authorized five assumptions unchanged (Dirichlet GRH, ordinary two-point Chowla, corrected ordinary two-point Elliott, consecutive joint Dickman, Jacobsthal upper bound), plus established Green64 and its methods. No EH/GEH, higher Chowla or extra conjecture. New paper-level results: a uniform smooth-weight pair norm with exponential factor-count tail; prime detection at arbitrarily small FIXED polynomial divisor level, with prescribed absolute error relative to X/log²X and only logarithmically many fixed root modes in the degree; GRH power cancellation for one-sided parity on a full triangle of divisor cutoffs; a second approximate selector using ONLY Liouville and cubic weights. No relative estimate for the simultaneous nonprincipal endpoint phases, and no conditional twin-prime proof. Not Lean-checked.

## 0. Inputs and notation

Read actual XXXII at 4776f846. Let I=[X,2X), L=log X, S=2 C2, Q=mu², lambda=(-1)^Omega, P=1_prime, T=sum_{n,n+2 in I}P(n)P(n+2). All pair sums below restrict both endpoints to I, unless indicated. For F defined on [0,1] put
    A_F(n)=Q(n) sum_{d|n}mu(d) F(log d/log n), n>1.
For F_k(t)=(1-2t)_+^k, this is XXXII's A_k.

External established inputs, exact statements inspected 2026-12-02:
- Kevin Henriot, Nair–Tenenbaum bounds uniform with respect to the discriminant, Math. Proc. Camb. Phil. Soc. 152 (2012), 405–424, doi:10.1017/S0305004111000752, [arXiv PDF](https://arxiv.org/pdf/1102.1643), printed preprint pp.1,3 (PDF indices 0,2) images inspected, Theorem 1 hypotheses and Theorem 3 (1.2). For the fixed coprime linear forms n,n+2, Q1*Q2 has no fixed prime divisor, discriminant 4, and root counts for each individual form equal 1. Use the UPPER bound only, with fixed prime-power growth constant A allowed to be 4, not restricted to 2. Uniform f(n)<<_epsilon n^epsilon growth constants follow from f(p)<=4 and zero on higher prime powers. The two-variable multiplicativity and growth condition follow from the product of these nonnegative multiplicative functions. The modulus-2 local discriminant term is bounded absolutely. Bound the harmonic coefficient sum by the product of the Euler products for the two functions. [Erratum, 2014](https://doi.org/10.1017/S0305004114000280), p.375 inspected as page image: the erroneous congruence conditions and sharpness/lower bound in Theorem 6 do not invalidate this upper-bound application. Also verified Lichtman–Teravainen §2.3 Definition 2.9 and Lemma 2.10 at the [published HTML](https://www.cambridge.org/core/journals/forum-of-mathematics-sigma/article/on-the-hardylittlewoodchowla-conjecture-on-average/C19085D31D180641DCE8C6208B5061DA); that stated special case restricts prime values to 2, so use Henriot's original general-growth theorem for the exponential strengthening below. In fixed forms, we obtain, for all the moving nonnegative squarefree-supported f,g with prime values <=4 used below,
    sum f(n)g(n+2) << (X/L²) exp(sum_{p<=3X}(f(p)+g(p))/p).     (NT4)
No asymptotic lower bound is invoked.
- Xiaoguang He and Bingrong Huang, Exponential sums involving the Möbius function, [author PDF](https://bingronghuang.github.io/expsum2016he.pdf), pp.1,4 (indices 0,3), images inspected: (1.3) defines weak GRH with zero-free region sigma>1/2+delta, full GRH gives delta=0. Lemma 2 gives uniform reciprocal L bound q^epsilon (|t|+1)^epsilon in sigma>=1/2+delta+epsilon; (3.3)–(3.4) give the coprimality Euler product. This is the input to the elementary Perron proof below. Do not use their higher polynomial exponential sum result or the much sharper subexponential saving of Halupczok–Suger, which has smaller modulus range.
- RH Mertens bound, GRH prime AP, CRT and harmonic Möbius moments as in XXXII. Actual ordinary corrected Elliott quantifiers unchanged (fixed functions, fixed forms, no growing-form rate).

## 1. A uniform smooth bilinear norm, including exponential factor-count tails

Fix integer K>=9. Write N_K(F)=max_{0<=j<=K} ||F^(j)||_infty on [0,1], allowing bounded a.e. Kth derivative and absolutely continuous derivative of order K-1. Then, uniformly for real or complex F,G,
    sum 2^(Omega(n)+Omega(n+2)) |A_F(n) A_G(n+2)|
        <<_K N_K(F) N_K(G) X/L².                        (33.1)
The unweighted bound follows in particular. Constants depend on K and the fixed NT4 growth bound, not on F,G or their degrees.

Proof. Only squarefree endpoints matter. For n with r factors and x_i=log p_i/log n, the divisor sum is an r-fold finite difference at 0 with increments x_i, all intermediate arguments in [0,1]. For ANY selected j<=min(r,K) factors, integrate their j differences using the derivative bound; other differences cost 2 each. Thus
    |A_F(n)| <= 2^r N_K(F) prod_{selected i} x_i.
After multiplying by 2^r the factor is 4^r. On the sector with combined factor count >=K, classify the Kth smallest combined prime log by (v/2,v], v dyadic decreasing from log(3X). Select K factors including ALL logs <=v/2; their product of log fractions is at most
    (v/L)^K prod_{p<=exp(v/2), p|n(n+2)} log p/v.
On squarefree pairs both endpoints are odd, so prime factors across them are distinct. Define f_v(p)=4 log p/v for p<=exp(v/2), and 4 otherwise; f_v(p^nu)=0 for nu>=2. Then the weighted product on this sector is bounded by N_K(F)N_K(G)(v/L)^K f_v(n)f_v(n+2). Sum over all n, applying (NT4). Small-prime reciprocal sum is O(1) by sum (log p)/p << log Z. Remaining prime reciprocal sum is <=4 log(L/v)+O(1) by Mertens (replace L by log(3X) at the top band). Therefore each band costs
    << N_K(F)N_K(G) X/L² (v/L)^(K-8).
The band sum converges since K>8, including the final band containing log2. For combined count <K, select ALL factors and take f(p)=4 log p/log(3X) for p<=3X, 4 otherwise; prime harmonic sum O(1), and the factor (log(3X)/L)^(K-1) bounded. This proves (33.1).

In particular:
    sum_{Omega(n)+Omega(n+2)>=R} |A_F(n)A_G(n+2)|
        <<_K 2^-R N_K(F)N_K(G) X/L².                   (33.2)
This strengthens the fixed polynomial count-tail (32.12) for smoothness K>=9. It is absolute, not a signed asymptotic. Also, with K=9 and k,l>=11, the same argument as XXXII (32.11), boosting small-prime weight by v/log y when y<=exp(v/2), gives O_K(eta N_K(F)N_K(G) X/L²) for pairs with a factor <=X^eta; the exponent K-8=1 would instead give eta(1+log(1/eta)) if retaining the exponential weight. Without the exponential factor the exponent is K-4>=5, hence O(eta). No loss of relative precision.

## 2. Reduce the balanced sqrt cutoff to ANY fixed polynomial exponent

Fix 0<delta<1/2, independently of X, and a smooth psi_delta:[0,1]->[0,1] equal to 1 for t<=delta/2 and 0 for t>=delta. Define
    B_k(n)=A_{F_k psi_delta}(n).
Every divisor in B_k is <=n^delta. For fixed odd k>=11, K=9, F_k has N_K(F_k)<= (2k)^K. Since the difference is supported at t>=delta/2,
    N_K(F_k(1-psi_delta))
        <= C_delta,K k^K (1-delta)^(k-K),
    N_K(F_k psi_delta) <= C_delta,K k^K.                 (33.3)
Apply (33.1) to the difference on either endpoint. Consequently
    sum |A_k(n) A_k(n+2) - B_k(n) B_k(n+2)|
       <<_delta,K k^(2K) (1-delta)^(k-K) X/L²,           (33.4)
with exactly the same bound when each endpoint has any multiplier of modulus <=1. In particular the exact gate G_{k+1}=1_{Omega=1 mod (k+1)} from (32.1) gives a genuinely relative approximation to twin counts at divisor cutoff X^delta. This is not the previous slow-diagonal approximation: delta can be arbitrarily small but fixed, and the error can be made an arbitrarily small fixed multiple of the twin scale by increasing k BEFORE X. It does not allow delta(X)->0 at fixed k.

The number of root modes can be reduced much further. Let M>=2 be even, not necessarily >=k+1, and put
    P_sharp(n)=G_M(n) B_k(n).
On actual primes G_M A_k=P=1. On composites G_M A_k can only be nonzero at Omega>=M+1. Pointwise |P|<=|A_k|, |G_M A_k|<=|A_k|. Thus
    sum |G_M(n) A_k(n) G_M(n+2) A_k(n+2)-P(n)P(n+2)|
       <= sum_{Omega(n)+Omega(n+2)>=M+1}|A_k(n)A_k(n+2)|
       <<_K k^(2K) 2^-M X/L².
Combining this with (33.4), for some fixed C_delta,K:
    sum |P_sharp(n)P_sharp(n+2)-P(n)P(n+2)|
       <= C_delta,K k^(2K) [(1-delta)^(k-K)+2^-M] X/L².  (33.5)
For any prescribed error epsilon>0, choose a sufficiently large FIXED odd k then a FIXED even M satisfying 2^-M k^(2K) small enough. M=O_K(log k+log(1/epsilon)) for fixed delta (include its constant). If M>=k+1 use exact gate instead. The M modes zeta_M^(j Omega) are all fixed. Expanding P_sharp uses ONLY d,e<=(2X)^delta and CRT progressions of modulus <=(2X)^(2delta). No square-root divisor moduli needed for this sufficient approximation. The cost is finite but potentially large polynomial degree; this is an explicit analytic reduction, not a numerical feasibility claim for enormous k.

One possible terminal target: for a fixed small epsilon and these fixed delta,k,M, prove sum P_sharp(n)P_sharp(n+2) >=2 epsilon X/L² on unbounded scales with error in (33.5) <=epsilon X/L². This would imply T>=epsilon X/L². The expansion is in fixed bounded multiplicative Q(n) zeta_M^(j Omega(n)) with smooth divisor masks; the required simultaneous nonprincipal pair cancellation still does not follow merely from the fixed-form ordinary Elliott hypothesis.

The composite-only version is also short: C_k=A_k-P, C_sharp=(1-G_M)B_k. C_sharp vanishes identically on primes. The same estimates bound pair and mixed errors by the right of (33.5), up to a fixed numerical factor, since |C_k|<=2|A_k|. XXXII (32.3)-(32.4) give exactly
    sum C_k(n)C_l(n+2)=T+(4kl-2k-2l) S X/L²+o(X/L²).
A lower bound on the genuinely composite short-cutoff correlation beating this baseline would suffice. It is not established.

## 3. GRH power cancellation for ONE parity endpoint across a triangle of cutoffs

Let F,G have fixed bounded C^1 norms and be supported on [0,a], [0,b], respectively, with 0<=a<1, 0<=b<1, a/2+b<1/2. Then under Dirichlet GRH there exists c=c(a,b)>0 such that
    sum lambda(n) A_F(n) A_G(n+2) <<_{F,G,a,b} X^(1-c).   (33.6)
The same statement holds in the reverse orientation, with the signed side's cutoff divided by two in the condition. No second parity multiplier in this assertion.

Proof of the needed GRH input: for d,q<=X^C, all residue classes r modulo q (even nonunit), and an interval of m<=Z<=3X, we have
    sum_{m in interval; (m,d)=1; m=r mod q} mu(m)
       <<_{C,epsilon} X^epsilon sqrt(Z).                 (33.7)
For a reduced residue expand by character orthogonality; the Dirichlet series with the coprimality restriction is 1/L(s,chi) times prod_{p|d}(1-chi(p)p^-s)^-1. For sigma>=1/2+eta, the finite product is O_epsilon(d^epsilon) (separate finitely many small p, bound log factor <=epsilon log p for the rest). The reciprocal bound from He–Huang Lemma 2 is O_eta((q(2+|t|))^eta) using eta small. Perron at half-integer cutoffs, height X^3, shifting to sigma=1/2+eta, gives O(X^epsilon sqrt Z) by taking eta sufficiently small depending on epsilon,C; the vertical integral adds log X times X^{O(eta)}, horizontal and truncation errors negligible. The principal pole at s=1 is a zero of its reciprocal, not a residue. For nonunit r let g=gcd(r,q); write m=g v; if g not squarefree or (g,d)>1 the sum is zero. Otherwise mu(m)=mu(g)mu(v) on (v,g)=1 and zero off it, v in a reduced class mod q/g, (v,dg)=1. Apply the reduced case. This proves (33.7) uniformly at polynomial conductors, not a claim of square-root-in-progression-length cancellation.

In (33.6) use lambda(n)Q(n)=mu(n), keep it exact. Approximate Q(n+2) by sum_{h<=Y,h²|n+2}mu(h), Y=X^(gamma/4), gamma=1/2-a/2-b>0. Exceptional set size O(X/Y+sqrt X); the absolute product error is bounded by C_F,G tau(n)^2 tau(n+2)^2 on this set. Cauchy and fixed divisor moments give O(X^(1-gamma/8+o(1))). Expand the remaining sums over d<=(2X)^a,e<=(2X)^b,h<=Y. For d squarefree and n=d m,
    mu(d)mu(n)=mu(m) 1_{(m,d)=1}.
The constraints e|dm+2,h²|dm+2 combine to dm=-2 mod q=lcm(e,h²). Unless gcd(d,q)|2 the sum is empty; otherwise reduce to one residue class mod q/gcd(d,q), which may be nonunit. By (33.7) and partial summation, the inner m sum is O(X^epsilon sqrt(X/d)): the weight F(log d/log(dm)) G(log e/log(dm+2)) has total variation bounded by a fixed constant (each log ratio is monotone on the interval, and F,G fixed C^1). Thus all d,e,h costs are
    << X^(1/2+epsilon) X^(a/2) X^b Y
     = X^(1-3gamma/4+epsilon).
Take epsilon=gamma/4 and absorb fixed divisor moments to get e.g. c=gamma/16. Endpoint intervals may be half-open; changes at endpoints cost no extra power. This is a genuine power bound on the full expanded sum, even with varying moduli.

Examples:
- F=F_k full balanced cutoff a=1/2, and G with cutoff b=delta<1/4. Hence the first side can keep its full prime-selector divisor sum while the second is made short.
- For both short cutoff delta<1/3, one signed parity and one uncolored weight have power saving. Both orientations are covered.
- One-point case by the same d,m expansion without e,h: sum lambda(n) A_k(n) << X^(3/4+epsilon) for any fixed k>=1 with bounded derivative. Thus the odd and even weighted one-point totals each ~k X/L for k>=5 using XXXII's one-point main. No two-point hypothesis needed.

The short uncolored pair main under GRH follows from XXXII (32.3) plus (33.4), or directly from its harmonic Möbius moments (derivative of F_k psi at zero is -2k). In fact the direct CRT/harmonic proof gives
    sum B_k(n) B_l(n+2)=(4kl S+o(1))X/L²
for fixed delta<1/2. Just use d,e<=X^delta and choose the squarefree truncation polynomial-log, so the CRT rounding error O(X^(2delta) L^C) is negligible. The analogue of (32.6) for a C^2 function H supported [0,delta] is -H'(0)/L+o(1/L) in the shifted harmonic sum. Taylor expansion at 0 up to log r<=C log L, and Abel summation of the remaining tail via RH Mertens give this with uniform error O(log L/L²) for fixed shifts log a=O(log L). Indeed the tail for r>L^C is O(L^-C/4 polylog) for the smooth weight, so it need not be bounded absolutely by a divergent harmonic sum. The identical mixed prime argument uses GRH and one cutoff delta<1/2. Therefore uncolored, singly Liouville-colored short pair marginals are at true relative scale. For the full A_k,A_l, (33.3)–(33.6) also give an explicit exponentially small upper bound on one-sided parity correlation after first fixing k and choosing l large with cutoff delta<1/4, or both k=l large. This does NOT bound sum lambda(n)lambda(n+2)A_F(n)A_G(n+2). The latter has an additional Möbius value at a shifted form inside the m-sum; replacing it by a bounded coefficient and invoking (33.7) would be invalid.

## 4. An independent parity-only approximate prime selector

There is also a way to avoid all nonreal root modes at the expense of a fixed power of one explicit cubic weight. On a squarefree n with odd r, complement pairing as in XXXII gives
    A_3(n)=1                      if r=1,
          =24 x1 x2 x3            if r=3,
          =0                      if r>=5.
For r=3 the cubic full finite difference has exactly the monomial x1 x2 x3. AM-GM gives 0<=A_3<=8/9 on odd composites. On odd squarefree n, A_3<=A_5: for r=3,
    A_5=80 x1 x2 x3 (x1²+x2²+x3²)>= (80/3)x1 x2 x3 >= A_3.
For r=5 A_5=16*120 prod_i x_i>=0; for r>=7 both vanish. For nonsquarefree inputs both vanish by Q. Set for any fixed positive integer m
    V_m(n)=(1-lambda(n))/2 * A_3(n)^m.
This is nonnegative everywhere, supported only on primes and squarefree triprimes. It equals 1 on primes and obeys
    0<=V_m-P <= (8/9)^(m-1) |A_5|,
    0<=V_m<=|A_5|.
Then (32.10) yields the unconditional estimate
    0<=sum V_m(n)V_m(n+2)-T
        << (8/9)^(m-1) X/L².                            (33.8)
The implied constant is independent of m, since only fixed A_5 norms occur. Thus fixed large m gives a two-point approximation with ONLY real Liouville phases and an explicit exponentially small composite contamination; the other possible support is exactly three distinct prime factors. Expanding the odd gates leaves only the four signed/unsigned correlations of A_3(n)^m, A_3(n+2)^m. A lower bound on the positive V_m pair mass larger than the error of (33.8) would prove twins. No such lower bound has been established. The full cubic weight has square-root cutoff, and the mth power has many divisors (lcm can be near n); the short-cutoff norm in section 2 does not apply to A_3^m simply by calling it smooth. These are TWO separate routes. A parity-only function of divisibility by d<=n^delta cannot distinguish a prime from a squarefree odd triprime all of whose factors exceed n^delta when delta<1/3. The finite-root short route avoids that problem using the actual number of factors.

## 5. Why all one-sided parity marginals still leave a joint obstruction

A concrete consistency example using the ACTUAL one-point A_k masses (not a counterexample to the number-theoretic assumptions). On independent n,m in I define the nonnegative synthetic pair measure
    M_X(H,J)= S/X sum_{n,m in I} (1-lambda(n)lambda(m)) H(n) J(m).
No shift condition imposed; all factors and their parity in each marginal are the actual arithmetic ones. Every prime-prime cell has zero weight since both lambdas equal -1. By the one-point asymptotic sum A_k~2k X/L and the one-point parity cancellation in section 3, this synthetic measure satisfies all of XXXII's uncolored and prime-mixed bilinear leading constants:
    M_X(A_k,A_l)~4kl S X/L²,
    M_X(P,A_l)~2l S X/L²,
    M_X(A_k,P)~2k S X/L²,
    M_X(lambda A_k,A_l)=o(X/L²),
    M_X(A_k,lambda A_l)=o(X/L²),
but
    M_X(P,P)=0,
    M_X(lambda A_k,lambda A_l)~ -4kl S X/L².
The equalities follow by multiplying the one-variable sums. The same holds for short uncolored B weights (same one-point main and one-point parity estimate). Thus the known uncolored and single-parity moment equalities alone are algebraically compatible with zero twin mass even for every degree simultaneously. This construction does NOT reproduce actual shift arithmetic, ordinary two-point conjectures on the full integers, or any genuine local pair law; it is solely a consistency example for these moment constraints. It shows that finishing by combining only those marginals is not possible; a joint signed estimate or additional arithmetic structure must enter. The composite-only identity in section 2 does not bypass that issue.

## 6. Finite validation and persistence

[short-cutoff-parity-audit.mjs](https://github.com/tara-sooo/A166944-Lean/blob/023b7601c5b68fb14e4b3bb4e89c2f95f5a1f8bd/research/grh-prime-leaves/short-cutoff-parity-audit.mjs), commit 023b7601c5b68fb14e4b3bb4e89c2f95f5a1f8bd, blob 20b93a0b994024054d398d03e3f46e7e96fb896e, exact remote readback. Executed in chat ECMAScript, not Node or Lean. n<=320002: 97,238 odd squarefree cubic formula/domination/gap tests incl 65,296 triprimes and 4,334 other odd composite cases. 194,548 squarefree short-gate comparison tests (delta=.2,k=31,M=6), no surviving composite gate in this small range (do not infer asymptotic approximation from it). 350 exact BigInt synthetic log partitions, 100 high-count cases meeting the residual gate condition. 18 exact signed divisor CRT identities, incl 1,263 nonunit residue instances. Three slabs X=10k,50k,150k: V_15 pair mass 140.5345,534.3705,1331.0757 versus T=137,519,1293, exact inequality checked with floating tolerance. These finite runs validate algebra, not analytic bounds, no asymptotic extrapolation. No independent Lean verification or novelty claim. Only research/min-grh-prime-leaves changed; no extra conjecture, no completed twin theorem.
