# Lane XXXII — fixed multiplicative roots and a balanced polynomial prime selector

2026-12-02 JST. Continuation of XXXI, direct genuine-prime covariance. Authorized hypotheses unchanged: Dirichlet GRH, ordinary two-point Chowla, corrected ordinary two-point Elliott, consecutive joint Dickman, Jacobsthal upper bound, established Green64 and its methods. No EH/GEH or extra conjecture. New results: exact prime selector with FIXED roots of unity and no moving prime mask; all principal and mixed pair terms evaluated at the twin scale using GRH and ordinary CRT; remaining estimate is one signed weighted sum of correlations of fixed multiplicative functions. A slow-cutoff version has a conditional positive asymptotic from the authorized Elliott statement. Not a proof of the final balanced-cutoff estimate or twin infinitude. Paper-level derivations, no Lean build.

## 0. Inputs and related route

- Actual authorized fixed-function/affine quantifiers re-read 2026-12-02: [OpenAI comparator](https://github.com/openai/math/blob/main/lean/ComparatorChallenges/OrdinaryTwoPointCorrelations.lean), theorem affine_corrected_elliott; [scope](https://github.com/openai/math/blob/main/lean/docs/007.md). The two Liouville affine functions have a fixed positive log-saving exponent, not a specified exponent >2 and not a uniform growing-modulus bound. Use as authorized assumptions, not an independent verification of the release.
- M. Ram Murty and A. Vatwani, Twin primes and the parity problem, J. Number Theory 180 (2017), 643–659, DOI 10.1016/j.jnt.2017.05.011, [PDF](https://mrammurty-ai.github.io/TwinPrimes-Parity.pdf), printed pp.644 and 646, PDF page images 1 and 3 inspected 2026-12-02. Theorem 1.1 uses complementary levels of ordinary prime EH and *shifted Möbius on primes* EH. This is a related divisor-switching route, NOT an allowed assumption or a consequence of ordinary corrected Elliott used here. The RH consequence M(t)=O_epsilon(t^(1/2+epsilon)) is also recorded on p.644.
- GRH prime AP error as in branch README source S1 ([Kedlaya](https://kskedlaya.org/18.785/bombieri.pdf)); usual divisor moment bound sum_{n<=x} tau(n)^r <<_r x(log x)^(2^r-1), elementary CRT, Euler products and partial summation. No use of a prime pair asymptotic. Prior XXX (30.4) high-frequency prime reciprocal estimate, or the earlier Lane XVIII finite-valued strong aperiodicity argument, supplies uniform nonpretentiousness of fixed nontrivial Omega roots.

Notation: I=[X,2X), L=log X, S=2 C2, P(n)=1_prime(n), T(X)=sum_{n,n+2 in I} P(n)P(n+2). All log weights natural.

## 1. Exact balanced finite-difference selector

For any fixed odd k>=3 set M=k+1 (even), zeta=exp(2pi i/M). For n>=2 let
    w_k(n,d)=(1-2 log d/log n)_+^k,
    A_k(n)=mu(n)^2 sum_{d|n} mu(d) w_k(n,d).
The positive part forces d<=sqrt n. All definitions are independent of X, including the gate:
    G_M(n)=1_{Omega(n)=1 mod M}
          = M^-1 sum_{j=0}^{M-1} zeta^{j(Omega(n)-1)}.

Exact identity:
    P(n)=G_M(n) A_k(n).                                  (32.1)

Proof: nonsquarefree n gives A=0; for squarefree n with r distinct primes and r odd, put x_i=log p_i/log n>0, sum x_i=1. The signed polynomial sum over all subsets is
    F_k(x)=sum_{J subset [r]} (-1)^|J| (1-2 sum_{i in J} x_i)^k.
Complementation sends both the sign and the polynomial to their negatives when r,k are odd. Hence A_k(n)=F_k(x)/2. If r>k, the r-fold finite difference of a degree-k polynomial vanishes exactly. The gate leaves only r=1 or r>=k+2; for r=1 only d=1 contributes, weight1. This proves (32.1) for all n>1. For example k=3 gives prime + zero beyond three factors when r odd; at r=3 the full half is 24 x_1 x_2 x_3, which the mod4 gate excludes. k=5 uses mod6, excluding 3 and 5. No probabilistic factor independence. Multiplicity is treated by the literal squarefree multiplier, not replacing omega by Omega on nonsquarefree inputs.

The higher-order zero at d=sqrt n is material. A purely odd smooth polynomial minorant with no linear term cannot retain a positive derivative at 1 while being nonpositive on ALL odd triple factors: take x1=x2=(1-epsilon)/2, x3=epsilon, epsilon->0. Its triple half is F(1)-F(1-2epsilon)-2F(epsilon)=2epsilon F'(1)+o(epsilon) when F'(0)=0. This motivates the fixed residue gate instead of trying to force one polynomial minorant of every odd composite.

## 2. Balanced truncation at a GRH-accessible divisor level

For the two-sided estimates choose arbitrary fixed odd k,l>=5. Take Y=L^B, D=sqrt X/L^A, e.g. B=300, A=1000. Write A_{k,D} with d<=D in (32.1)'s divisor sum. Then for any bounded phases multiplying each endpoint (fixed roots, gates included),
    sum_{n,n+2 in I} [A_k(n)A_l(n+2)-A_{k,D}(n)A_{l,D}(n+2)]
       times the phases = o(X/L^2).                       (32.2)
This is an absolute error bound, not cancellation.

Indeed w_k<=1 on the whole support, and in D<d<=sqrt(2X+2) the bound is O((log L/L)^k). For a pair d,e with d|n,e|n+2 compatibility implies gcd(d,e)|2, so the count is <=2X/(de)+1. Sum d in the strip (reciprocal mass O(log L)), e<=sqrt(2X+2) (mass O(L)), and all rounding errors O(X). The result is O(X (log L)^(k+1)/L^(k-1)+X(log L/L)^k)=o(X/L^2), k>=5, and similarly the other side. With one endpoint P, the same argument with a single d costs O(X(log L)^(k+1)/L^k)=o(X/L^2). No assertion of this absolute two-sided estimate with k=3.

The true squarefree indicator Q(n)=mu(n)^2=sum_{a^2|n}mu(a) can be replaced for unsigned main term calculations by Q_Y(n)=sum_{a<=Y,a^2|n}mu(a). The exceptional set E has size O(X/Y+sqrt X), including either endpoint. The product error with both divisor sums is <=2 tau(n)^2 tau(n+2)^2 1_E. By Cauchy and the eighth divisor moment its sum is
    << (X/Y+sqrt X)^.5 X^.5 L^127.5 = o(X/L^2)
with B=300. This works also for one prime endpoint. The cutoff choices are fixed before X. All weights w_k(t,d) are nonnegative monotone in t on the interval and <=1, so partial summation of a counting error costs only a fixed factor. No uncontrolled replacement of log n by log X in the signed divisor sum.

## 3. Evaluate BOTH uncolored divisor weights and the mixed prime-divisor weights

Claim, uniformly for fixed odd k,l>=5:
    sum A_k(n) A_l(n+2) = (4 k l S+o(1)) X/L^2,          (32.3)
    sum P(n) A_l(n+2)   = (2 l S+o(1)) X/L^2,             (32.4)
    sum A_k(n) P(n+2)   = (2 k S+o(1)) X/L^2.
Sums throughout n,n+2 in I.

For (32.3), expand truncated squarefree factors and d,e<=D; count the two divisibility constraints by CRT, and retain actual smooth weights via partial summation. O(1) per term, total O(D^2 Y^2)=o(X/L^2). Extend the main-density square-factor summations to infinity. If compatible, density <=2/(lcm(d,a^2)lcm(e,b^2)). The harmonic estimate
    sum_{d<=D} 1/lcm(d,a^2) <= O(L tau(a^2)/a^2)
follows by gcd(d,a^2)=sum_{c|gcd(d,a^2)}phi(c). Sum over a>Y or b>Y: O(L^2 Y^-1/2) in the density integral, using elementary divisor bounds. For (32.4) the single AP is n=-2 mod lcm(d,a^2) (or +2 for reversed orientation); nonunit classes yield zero for primes in the slab, since the only possible prime dividing 2 is excluded. GRH prime AP error O(sqrt X L^2) is more than sufficient, with DY terms. Extend the square-factor density sum using
    1/phi(lcm(d,a^2)) <= gcd(d,a^2)/(phi(d)phi(a^2)),
    sum_{d<=D} gcd(d,a^2)/phi(d) << L tau(a^2),
where phi(cr)>=phi(c)phi(r), and sum_{r<=D} 1/phi(r)<<L. Thus a>Y contributes O(L Y^-1/2) to the prime-relative density. Extend d,e to their full positive-part weights: the same harmonic strip bound as (32.2) for the uncolored joint densities <=2/(de), and rho(d)<=1/phi(d) for the prime-relative density. All errors o(X/L^2) after integration. Prime density measure is dt/log t. This proves reduction to the following exact local main models.

For the pair model let kappa(d,e) be the density of Q(n)=Q(n+2)=1 with d|n,e|n+2. Only squarefree d,e need be considered. At p=2 both squarefree forces n odd (an even n and n+2 would include a multiple of 4), so local density 1/2 if neither includes 2 and zero otherwise. At odd p the four local densities, depending on p in neither/first/second/both d,e, are respectively
    1-2/p^2, (p-1)/p^2, (p-1)/p^2, 0.
Direct enumeration mod p^2 proves these. Hence
    F(s,t)=sum_{d,e}mu(d)mu(e)kappa(d,e)d^-s e^-t
          = (1/2) prod_{p>2}[1-2/p^2-(p-1)/p^2 (p^-s+p^-t)]
          = zeta_Riemann(1+s)^-1 zeta_Riemann(1+t)^-1 H(s,t).
Here zeta_Riemann is the zeta function, not the root of unity. For any fixed sufficiently small delta>0, H(s,t)=sum h(a,b)a^-s b^-t with sum |h(a,b)|(ab)^delta<infty. Indeed at p>2 subtract denominator (1-p^(-1-s))(1-p^(-1-t)) from numerator: the remainder has coefficient l1 norm with weights p^delta of O(p^(-2+2delta)), summable; the p=2 factor converges separately. At (0,0),
    H(0,0)=(1/2)/(1-1/2)^2 prod_{p>2}(1-2/p)/(1-1/p)^2
          = 2 C2=S.                                    (32.5)

For the prime-relative model rho(d), at p odd the local density in the reduced residue population is 1-1/[p(p-1)] if p not in d, and 1/(p-1)-1/[p(p-1)]=1/p if in d. At 2 the local factor is 1, d even excluded. Thus
    F_P(s)=sum_d mu(d)rho(d)d^-s
          = prod_{p>2}[1-1/(p(p-1))-p^(-1-s)]
          = zeta_Riemann(1+s)^-1 H_P(s),
with sum |h_P(a)|a^delta<infty and H_P(0)=S. The equality of constants in the two local models is exact; squarefree correction has not been dropped.

To evaluate the smoothed harmonic sums, for t in [X,2X+2] and a<=L^C (fixed sufficiently large C), use
    V_k(a;t)=sum_r mu(r)/r (1-2 log(ar)/log t)_+^k
            = 2k/log t + O_k,C(log L/L^2).                (32.6)
Proof: from RH, M(u)=O(u^(.75)), so all log moments sum mu(r)(log r)^j/r converge with tail O_k(u^(-.25)(1+log u)^k). The zero-th moment is 0 and first is -1 by the simple zero of 1/zeta_Riemann(1+s) at 0. Expand the degree-k polynomial up to r<=sqrt(t)/a and extend these finite moments to infinity at power-saving error. The leading term is 2k(1-2 log a/log t)^(k-1)/log t, higher terms O(L^-2); this is (32.6). Without restriction on a, the absolute bound is O(L). The H coefficient tail for a or b>L^C is O(L^(-C delta)), absorbing even L^2. Therefore the full pair density sum of w_k(t,d)w_l(t+2,e) is
    (4kl H(0,0)+o(1))/L^2,
uniform in t. The prime-relative density sum of w_l(t+2,e) is
    (2l H_P(0)+o(1))/L.
Integrate over t in the dyad (prime-relative with dt/log t) to prove (32.3)-(32.4). This also gives sum A_k(n)~2k X/L by the analogous one-variable squarefree local product, with H_single(0)=1: for p factor 1-1/p^2 -(p-1)p^(-2-s), divide by 1-p^(-1-s), value1 at0. This extra one-point formula uses the same truncation/moment proof, with no pair assumption.

## 4. Only one signed covariance remains, involving FIXED multiplicative functions

Put U_k(n)=M P(n)-A_k(n), M=k+1. By the exact selector,
    U_k(n)=A_k(n) sum_{j=1}^{M-1} zeta^{j(Omega(n)-1)}.
Thus every root multiplier is fixed for fixed k. Define f_{k,j}(n)=mu(n)^2 zeta^{j Omega(n)}, multiplicative and 1-bounded, with no X-dependence. For k,l>=5, expand U_k U_l using (32.3)-(32.4):
    (k+1)(l+1) T(X)
      = sum U_k(n) U_l(n+2) + (2(k+l) S+o(1)) X/L^2.     (32.7)
In particular for k=l=5, M=6,
    36 T(X)=sum U_5(n)U_5(n+2)+(20 S+o(1)) X/L^2.         (32.8)

Any fixed c>0 and unbounded scales with
    sum U_5(n)U_5(n+2) >= -(20 S-c) X/L^2
suffice for >=(c/36+o(1))X/L^2 twins. The aggregate of actual-prime mixed terms is already evaluated; no prime indicator occurs in the remaining divisor expansion:
    C_5(X)=sum_{j,k=1}^5 zeta^(-j-k)
             sum_{d,e<=D} mu(d)mu(e)
                sum_{n,n+2 in I; d|n,e|n+2}
                  w_5(n,d) w_5(n+2,e) f_{5,j}(n) f_{5,k}(n+2).
    sum U_5(n)U_5(n+2)=C_5(X)+o(X/L^2).                   (32.9)
This is an ordinary two-point signed correlation with a balanced, tapered divisor mask. Every function f is fixed; the difficult uniformity now lies solely in the weighted divisor sum and the rare-event precision, not in moving multiplicative functions or prime-weighted Elliott. Do not claim the new sufficient condition is numerically weaker than XXXI's normalized covariance: the advantage is arithmetic structure and exact mixed-term evaluation.

For each fixed d,e the compatible CRT progression has modulus lcm(d,e) and two nonproportional positive affine forms (shift 2). The authorized corrected affine Elliott applies to f_{5,j}, f_{5,k}: at primes values are nontrivial fixed roots. E.g. by GRH prime reciprocal character bounds (XXX (30.4) for large |t|, GRH AP partial summation for polynomial-log |t|), restrict primes to [exp(sqrt L),X]. For nonprincipal fixed character the twisted sum is o(1), uniformly |t|<=X. For the principal character at small |t| the integral int_{sqrt L}^L exp(-it v) dv/v has imaginary part O(1) and real part max(0,log(min(L,1/|t|)/sqrt L))+O(1), with t=0 interpreted continuously; split at 1/|t| and integrate by parts. Its real contribution after multiplication by a nontrivial root is at most max(0,Re root)*(.5 log L)+O(1). The total prime reciprocal mass is .5 log L+O(1). Distance tends to infinity uniformly. GRH handles the polylog/modulus errors with the large lower prime cutoff. Therefore each fixed congruence sum is o(X/lcm(d,e)) after partial summation. The precise authorized statement does NOT give (32.9) at X/L^2: d,e run nearly to sqrt X, and even fixed-form qualitative error o(X) is not o(X/L^2). The absolute harmonic total of the divisor weights is O(L^2). The known Liouville log exponent for its fixed pair alone neither covers all root modes nor gives the required rate. No estimate establishing the lower bound in (32.8) obtained.

## 5. Positive conditional slow-cutoff mass with the same FIXED root functions

For fixed R>=2 use a different (unbalanced) divisor weight
    A_{k,R}^*(n)=mu(n)^2 sum_{d|n}mu(d)(1-log d/log R)_+^k.
For fixed R and X->infty the finite CRT expansion and authorized Elliott for every nonprincipal root term, including cases with only one nonprincipal root and the other f_{k,0}=mu^2, give
    X^-1 sum_{n,n+2 in I} G_M(n)G_M(n+2) A_{k,R}^*(n) A_{l,R}^*(n+2)
    -> 1/M^2 sum_{d,e}mu(d)mu(e)kappa(d,e)
                     (1-log d/log R)_+^k (1-log e/log R)_+^l
for common fixed M even, k,l fixed odd <M. The principal density includes both squarefree indicators. By the exact harmonic calculation (32.5)-(32.6) with 2/log t replaced by 1/log R, the right side as R->infty is
    (kl S+o(1))/(M^2 (log R)^2)>0.
A slow diagonal R(X)->infty, R<=exp(sqrt L), exists such that the same asymptotic holds in one limit (for each integer R choose X_R making the finite sum's normalized error <=1/(R(log R)^2), increasing X_R to respect the size cap). This uses the authorized ordinary Elliott positively, without any rate assumption. The weights at this slow R are not the balanced selector (32.1); rough composites with Omega congruent 1 can survive. In particular the diagonal does not prove that one can take R=sqrt n. It isolates the actual needed step: extend fixed-root correlation control to the balanced tapered divisor sum at its relative scale, or find another arithmetic bound for its combined sign. No extra conjecture is assumed.

## 6. Finite execution and persistence

[Audit](https://github.com/tara-sooo/A166944-Lean/blob/31433383eafc2a2acf8e598d1f3331457dd5e678/research/grh-prime-leaves/polynomial-root-selector-audit.mjs), commit 31433383eafc2a2acf8e598d1f3331457dd5e678, blob ad6f054d90297d3a1b86ce224ffafc3d4484d48c. Run node research/grh-prime-leaves/polynomial-root-selector-audit.mjs. Executed in chat ECMAScript, not Node/Lean. Actual n<=600002: 1,200,002 cubic/quintic root selector tests, max floating-point difference 7.16e-16, two squarefree odd >=7-factor cases (max residual 2.62e-16). 650 synthetic positive integer log-weight partitions for r=1..13, exact BigInt subset sums, 200 high odd-factor zero tests, exact complement and gate identity. 11 primes p<=31 enumerated all residues mod p^2, exact four local densities. Four slabs X=10k,50k,100k,300k, verified exact finite covariance expansion (32.7 before replacing mixed sums by asymptotic values) to floating tolerance. Finite AA/PA/AP values are not checks of the asymptotic constant; finite U correlations remain negative, and no extrapolation made. Both source and audit exact committed readbacks required. No new Lean declaration or proof of twin infinitude. No main/unconditional branch changes; literature priority of new polynomial reduction not established.

## 7. NEW absolute concentration at the true twin scale, without any conjecture

The previous expansion (32.9) has large absolute harmonic mass if its individual divisor coefficients are opened. The **actual polynomial selector product** has a much better absolute estimate. For fixed odd k,l>=5 and fixed integer 5<=K<=min(k,l), we prove
    sum |A_k(n) A_l(n+2)| <<_{k,l,K} X/L^2,
    sum |U_k(n) U_l(n+2)| <<_{k,l,K} X/L^2,              (32.10)
and for 2<=y<=X, eta=log y/L,
    sum_{P^-(n(n+2))<=y} |U_k(n) U_l(n+2)|
      <<_{k,l,K} (X/L^2) *
             [eta(1+log(1/eta)) if K=5; eta if K>=6].    (32.11)
The same bound holds with A at either or both endpoints, or P in place of A or U when dominated by A. Moreover for large fixed R>K+2,
    sum_{Omega(n)+Omega(n+2)>=R} |U_k(n)U_l(n+2)|
      <<_{k,l,K} X/[L^2 (R-K+1)^(K-4)].                 (32.12)
All these are unconditional, including uniformity in y and R (if R impossible the sum is zero).

External input: J. D. Lichtman and J. Teravainen, On the Hardy–Littlewood–Chowla conjecture on average, Forum Math. Sigma 10 (2022), e57, DOI 10.1017/fms.2022.54, [HTML §2.3 Definition 2.9 and Lemma 2.10](https://www.cambridge.org/core/journals/forum-of-mathematics-sigma/article/on-the-hardylittlewoodchowla-conjecture-on-average/C19085D31D180641DCE8C6208B5061DA), opened and exact statement checked 2026-12-02. This is the Henriot/Nair–Tenenbaum upper bound, NOT their conjectural asymptotic. For nonnegative multiplicative f,g with f(p^nu),g(p^nu)<=2^nu and f(n),g(n)<=tau(n) (so the required uniform n^epsilon bound holds), fixed shifts 1 and 3 give
    sum_{n,n+2 in I} f(n)g(n+2)
        << X/L^2 (sum_{a<=sqrt(3X)} f(a)/a)
                       (sum_{b<=sqrt(3X)} g(b)/b).      (NT)
Use variable n-1 and large parameter 3X to fit their positive shifts and lower endpoint sqrt(3X); the discriminant factor has only p=2 and is uniformly bounded, and the local sieve product is O(L^-2) by Mertens. The growth constants are uniform in every moving weight below. For f(p^nu)=0 for nu>=2, Euler product bounds the harmonic sum by exp(sum_{p<=sqrt(3X)} f(p)/p). No lower bound on f is needed. This established upper estimate is used only for actual absolute concentration.

Proof of (32.10)-(32.12):

(a) Only squarefree n,n+2 contribute. Let x_i=log p_i/log n, f(t)=t_+^k. Then A_k(n) is the r-fold finite difference prod_i Delta_{2x_i} f(1), with Delta_h f(t)=f(t)-f(t-h). For ANY selected j<=k prime factors, apply their differences by j-fold integration of f^(j), bounded on t<=1 by k!/(k-j)! (j=k valid by absolute continuity and a.e. bounded kth derivative). Each remaining difference costs at most 2 in sup norm. Thus
    |A_k(n)| <= tau(n) [k!/(k-j)!] prod_{p selected} (log p/log n).
The same holds for l on n+2; |U_k|<=k |A_k| by its root sum, and P<=|A_k|. Select factors across the two integers, with at most K<=min(k,l) in total, and use the product of the two bounds. Constants depend only on k,l,K.

(b) If the combined factor count is at least K, partition according to the K-th smallest prime factor (counting both endpoints), on dyadic LOG bands (v/2,v] for its log, with v=log(3X)*2^-j until the band contains log 2. Set Z=exp(v/2). The factors <=Z number fewer than K; include ALL of them in a selection of K factors with logs <=v. Then the product of selected log fractions is at most
    (v/L)^K prod_{p<=Z, p|n or p|n+2} (log p/v),
counting factors with multiplicity across the two endpoints. On the squarefree pair, gcd(n,n+2)=1 (both odd), so they are in fact distinct. Define a nonnegative multiplicative weight f_v by f_v(p)=2 log p/v for p<=Z, f_v(p)=2 otherwise, f_v(p^nu)=0 for nu>=2. The actual product is bounded on this band by C_{k,l,K}(v/L)^K f_v(n)f_v(n+2). The harmonic small-prime sum sum_{p<=Z}(log p)/(vp)=O(1). The remaining prime reciprocal sum <=log(L/v)+O(1) uniformly v>=log2, by Mertens. Apply (NT) to get absolute band mass
    <<_{k,l,K} (X/L^2)(v/L)^(K-4).                     (32.13)
No counting error dependent on the number of actual factor lists. The dyadic sum converges geometrically because K>4.

(c) If at least one factor is <=y and log y<=v/2, boost f_v(p) for p<=y by the factor v/log y. These prime values remain <=2; their harmonic sum is again O(1), so the same Euler/NT estimate holds. On the specified event the product of the boosted weights is at least v/log y times the original. Thus the band bound (32.13) gains the factor log y/v. If log y>v/2, use the original bound; overall a factor O(min(1,log y/v)). Sum the geometric bands below v~log y and above it. For K=5 the latter each cost O(eta), with O(1+log(1/eta)) bands; for K>=6 their weights form a convergent geometric sum O(eta). This proves (32.11) on the >=K sector.

(d) For combined factor count <K, select ALL factors in (a). Put v=log(3X) and f(p)=2 log p/v for p<=3X, f(p)=2 otherwise, f(p^nu)=0 for nu>=2. The harmless factor (v/L)^(K-1) is bounded. The harmonic prime sum is O(1), so (NT) gives O(X/L^2). The same boost of p<=y by v/log y gives O(eta X/L^2). This finishes (32.10)-(32.11).

(e) If combined count >=R, the K-th smallest log is <=log(n(n+2))/(R-K+1)< 2log(3X)/(R-K+1). Sum (32.13) only for bands v<=4log(3X)/(R-K+1); this proves (32.12).

Consequences: with k=l=5, choosing y=exp(sqrt L) removes ALL pairs with any prime factor below y at relative error O(L^(-1/2) log L), not just pairs containing many low primes. More generally y=X^eta with small fixed eta costs O(eta(1+log(1/eta))) of the twin scale, and each remaining endpoint has at most floor(log(2X)/(eta L)) factors. Choose k=l>=7 and K=6 for the stronger O(eta) tail. Also the total variation of the actual signed product is bounded at the twin scale; absolute harmonic growth O(L^2) in the opened divisor sum is not its intrinsic mass. This permits approximation by finite continuous functions of normalized prime-log partitions on the compact polynomial-rough sector. For fixed eta the actual number of such pairs is <<_eta X/L^2 by the ordinary two-form upper sieve (or NT with rough indicator); hence approximation errors there are relative. The root multiplier depends only on the bounded factor count. Tightness of this weighted sector is not the missing relative joint factorization law. In particular the authorized ordinary Elliott (fixed functions) and consecutive-integer Dickman do not directly evaluate this rare polynomial-rough pair measure at gap2.

The practical remaining goal can now be restricted to the actual two-point signed covariance on polynomial-rough endpoints with finitely many factors and an arbitrarily small absolute discarded mass. One can attempt a finite-dimensional factor-partition comparison using Green methods or a relative signed rough correlation, rather than requiring uniform errors over all square-root divisor moduli. None of (32.10)-(32.12) alone proves a positive gap in (32.8).

Extended audit at [commit 2f068485](https://github.com/tara-sooo/A166944-Lean/blob/2f0684858a9e11d5b90688db0435bba148f23543/research/grh-prime-leaves/polynomial-root-selector-audit.mjs), blob bf87fa854ca0634977471aeb827d40afd5fea827, exact remote readback: 2480 exact BigInt derivative majorant checks, 443 combined five-factor product checks and 443 adaptive band selection/weight checks. These verify the finite inequalities, not NT asymptotics or a new Lean statement.
