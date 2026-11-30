# GRH lane VIII — uniform barriers, weighted prime support, and the long-merger alternative
2026-12-01 JST. Paper-level derivation, no Lean check or literature-priority claim. Builds on lane VII (801f95b11cce628b4668c444bb3e8c431f0c4892). A deterministic strengthening of the CRT spectral barrier argument, then its application to the GRH cut-energy lower bound. No new analytic conjecture is assumed; the twin theorem remains open.

## 1. From typical barriers to a uniform interval theorem
Keep U large, Y=sqrt U, A=prod_{p<=Y}p. For each prime q>Y, let E_q be the set of bad residues n mod q from lane VII: t=A n and a possible label-q crossing B=t+s, 0<=s<d(q), s=0 mod6, gcd(s±1,A)=1, t+s=±1 mod q. All actual crossings of label q are included. Uniformly for ALL q>Y (not just q<=U),
    b_q=|E_q| <= C q/log^2 Y, eps_q=b_q/q <= C/log^2 Y.
This uses the two-form upper fundamental lemma on the interval of length comparable to q, sieving through Y^c for a sufficiently small fixed c; q>=Y gives sufficient free length. The lemma is the same one used in lane VII. Thus eps_q<=1/2 eventually. If t is a multiple of A and n avoids E_q for every used label q>Y, no edge with any used label crosses t. Labels <=Y cannot cross t, by divisibility.
Let T be any finite set of primes >Y. Write S0=sum_{q in T}eps_q and mu=prod_{q in T}(1-eps_q)>=exp(-2S0). For a subset J of T, the indicator of all the corresponding bad events has mean prod eps_q by CRT. On any interval of M consecutive integers n, its count differs from M prod eps_q by at most prod b_q (count each permitted CRT residue separately).
Take the inclusion-exclusion truncation U_K(n) at an even degree K, and L_{K+1}(n) at the next odd degree. Bonferroni gives U_K>=I>=L_{K+1}, U_K>=0, where I is the good-set indicator. Under the uniform CRT measure,
    E(U_K-L_{K+1})=e_{K+1}(eps_q) <= S0^(K+1)/(K+1)!.
For any h>=1 choose K even with K+1>=10(S0+log(4h)+1) and K+1<=10(S0+log(4h)+1)+3; if K>=|T| use the full expansion for both polynomials. Then the expectation difference is <=mu/(4h), since (e S0/(K+1))^(K+1) <= exp(-2 S0)/(4h). This uses only an upper bound for S0 if preferred.
If |T|=N and q<=V, the sum of the absolute CRT rounding costs of all terms of either polynomial is
    <= sum_{j<=K+1} binom(N,j) V^j <= (1+NV)^(K+2)
(with exact cost 1 for the empty group). Its logarithm is O((1+S0+log(h+1))log(2V)), since N<=V. The full-period modulus may be far larger than M; the bound never needs to count all full-period residues.

In particular take T={q:Y<q<=U}, h=1. Here S0<<U/log^3 U and V=U. Thus on EVERY interval of M consecutive n with M>=exp(C1 U/log^2 U) for sufficiently large C1, the lower Bonferroni count is positive: the main term is >=M mu/2, whereas the absolute rounding error is <=exp(C2 U/log^2 U). Enlarge C1 to absorb all errors. Returning to t=A n proves:
    every physical integer interval of length R_U=exp(O(U/log^2 U))
    contains a certified cut that no edge of label <=U can cross.
Here log A=O(sqrt U) is absorbed. The implicit constant is absolute for sufficiently large U. This is uniform in the location of the interval, not a density or probabilistic statement. Consequently EVERY maximal low-label run has span <=R_U, including on the actual forest with arbitrary ancestry and mergers. The exceptional set and P term of lane VII are no longer needed. For U=rho log X, R_U=X^o(1); one may even take U=c log X (loglog X)^2 and make R_U<=X^gamma for any prescribed fixed gamma>0 by choosing c small enough. This theorem is deterministic; it is then used without restriction in the GRH route.

## 2. A vector Bonferroni estimate with variable-size labels
Let disjoint groups T_i, i=1,...,h, partition T. For each group construct its own upper/lower polynomials U_i,L_i as above with relative gap <=mu_i/(4h), using S_i=sum_{q in T_i}eps_q and largest prime bound V_i. If I_i is the exact indicator for group i, then pointwise
    prod I_i >= prod U_i - sum_i (U_i-L_i) prod_{j!=i} U_j.       (2)
This follows from the telescoping inequality prod U_i-prod I_i <=sum_i(U_i-I_i)prod_{j!=i}U_j and U_i>=I_i>=0.
The uniform CRT mean of the right-hand side is at least
    prod E U_i * (1-sum_i (E U_i-E L_i)/(E U_i))
      >= (3/4) prod mu_i,
by independence between the groups (disjoint prime moduli). For a real interval of M consecutive n, the discrepancy from its main term is at most (1+2h) times the product of the rounding-cost bounds from section 1. In fact U_i-L_i is just one elementary-symmetric term or zero. Therefore every interval of sufficiently large length M contains a simultaneous good n, with
    log M << 1+log(h+1)+ sum_i (1+S_i+log(h+1))log(2V_i).
To check the main term dominates the error, use -log(prod mu_i)<=2 sum_i S_i, already absorbed by the displayed bound. This vector inequality is an elementary product of Bonferroni polynomials, not a claim of a new general sieve theorem.

## 3. A barrier based only on the distinct high-label support
Take an arbitrary finite actual path all of whose labels are <=U or in a set S of primes >U; put V=max(U,max S). Include every prime Y<q<=U in group 0, and put S into groups with successive log-scale upper endpoints 2 log U,4 log U,8 log U,... (last group clipped at log V, omit empty groups). Thus the group count h<=2+ceil(log_2(log V/log U)), interpreting V=U separately. For the nonempty high groups, sum_i log(2V_i)<<log(2V) by the geometric series, and each q in its group has log(2V_i)<<log q. For group 0, S_0<<U/log^3 U; for high groups S_i<=C|T_i|/log^2 U. Applying (2), and multiplying the physical interval length by A, gives a certified barrier for the entire used alphabet in EVERY interval of length R(S), where
    log R(S) << U/log^2 U
         + [sum_{q in S} log q]/log^2 U
         + (1+log(h+1))log(2V).                            (3)
All constants absolute, uniform S and V>=U. Rounding an interval length up to ensure an entire block of M A-multiples changes only a bounded factor. In particular one can use the coarser h bound in (3).
Since no edge of this path can cross such a barrier, its total displacement D is less than R(S) (or <=R(S) with integer endpoints). This is far stronger than the elementary modulus barrier D<P prod S in the regime of many distinct subpolynomial labels. It depends on the actual set of used labels, not an a priori alphabet or their multiplicities. No assumption that S was selected independently of the trajectory; the interval statement is deterministic for every S.

## 4. Superpolynomial conductor required for polynomial displacement
Take U=rho log X for fixed rho>0 and fix 0<theta<1. Suppose an actual path has displacement D>=X^a for some fixed a>0 and ALL its labels <=V=exp((log X)^theta). Since h=O(loglog X), the first and last terms in (3) are o(log X). Consequently for the distinct high labels S along the path,
    sum_{q in S}log q >= c_a log X (loglog X)^2,             (4)
    prod_{q in S}q >= X^(c_a (loglog X)^2).
Also
    |S| >= c_a (log X)^(1-theta) (loglog X)^2.
Constants may depend on a and the fixed parameters. One can alternatively let log V=o(log X/logloglog X); the same conclusion follows. The elementary product barrier of lane VII only forced polynomial product, whereas (4) forces superpolynomial product, by using the sparsity of dangerous residues. Repeated labels do not count toward (4).
Conversely if the support product is <=X^C for any fixed C and max label <=exp(log^theta X), the displacement is X^o(1), uniformly for arbitrarily long transcripts. This does NOT say a GRH character estimate fails at the superpolynomial conductor in (4): log modulus is still potentially modest in the error term. It does rule out a bounded-polynomial full-history conductor as a description of the needed long paths.

## 5. Feed into the finite-twin cut energy
Use the GRH population from lane V, with prescribed initial q1 in [z^a0,z^b0], z=exp(log^theta0 X), 1/2<theta0<theta<1. Keep full leaves in [3X/2,2X]; N as order X/(log X (log z)^4). Under finite twins, lane V forces for a positive fraction of cuts t in [X,5X/4] at least >>N^2 log^3 X/sqrt X ordered distinct tag pairs whose first merge is >=t and whose initial separation is >=D0=c sqrt X log^(2+theta0) X. The higher seed has traveled >=D0 before first merging. By sections 1 and 3, on each of these paths:
* Either a renewed label >exp(log^theta X) occurs before first merge, OR its actual distinct high support has log product >> log X (loglog X)^2.
* For every fixed 0<kappa<1/2, either at least X^kappa high firings occur before merging, OR a renewed label >=c' X^(1/2-kappa) log^(2+theta0) X occurs. Indeed each low run costs at most R_U=X^o(1), so D<=sum_high d(q)+(h+1)R_U. Initial q1 is subexponential and cannot be the polynomial large label.
Thus the long-merger energy is supported on a precise union of new large-label and high-support alternatives. A successful upper estimate need only address these alternatives, not local low-label mergers. This follows by chaining the new deterministic barrier theorem with the earlier GRH first-merger lower bound; it is not a bound excluding either alternative.

## 6. Source and verification scope
The two-form upper sieve is the same fixed-dimension fundamental lemma used in lane VII, Kevin Ford, Sieve Methods, Spring 2023, Thm 3.6, https://ford126.web.illinois.edu/sieve2023.pdf (previously inspected). The rest is explicit Bonferroni, CRT, and the vector product inequality (2). The analytic cut inputs are in tagged-renewal-and-cut-concentration.md at 284e7f253552850aec784234e4f22ba8f6c2f5bb. See the companion finite audit for exact vector Bonferroni and local model checks. No Lean check or assertion of GRH=>twin infinitude. No unconditional branch changes.
