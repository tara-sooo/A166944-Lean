# Actual log-share terminal hitting time: Poisson renewal, joint and quenched central limit theorems

The independent auditor derived the one-step mixture and stopped-renewal proof below; the lead integrates its joint terminal-label and conditional-on-root central limit consequences with the R86/R87 transfer estimates. This is a new law of actual prime-history dynamics, not a formal random-product model. External mathematical input: Hughes arXiv:2612.15815v1, Theorem 3, used exactly through the uniform bounded multiplicative transfer and fixed Fourier test already independently verified in R86/R87. The arguments do not assume twin-prime infinitude or ordinary Collatz. No new terminal supply is inferred from a limit law about genuine existing terminals.

## 1. Actual state and uniform one-step mixture

Let P be the literal log-share Markov rule on actual primes p>3.

    P(p,q)=v_q(D(p)) log q / log D(p),
    D(p)=p-2e(p), e(p)=the sign ±1 of p mod 6.

Let E be the actual terminal endpoints, i.e. members of genuine twin pairs, and tau the first hitting time of E, including time zero. On hitting a terminal, the process swaps deterministically along the pair. Every nonterminal child q is at most (p+2)/5 (since a nonterminal predecessor is six-unit composite), so on every actual path tau <=C log(2p) for a fixed C. The set E and the individual terminal pair are absorbing as sets.

Let mu_X be the uniform probability on actual primes (X,2X], L=log X and H=log L. The expectation over this initial choice is distinguished from the path probability P_p for a fixed true initial prime. For v>=v0=log 5 put

    B(v)=sum_{5<=q<=exp v} log q/q = v+O(1),
    H_v(q)= (log q/q)/B(v) on actual q<=exp v.

For 0<=v<v0 put H_v=delta_5, a true terminal. The notation H_v is a probability measure; H denotes the scalar log L. We use TV with any fixed conventional factor.

R86 (1) and its proof, applied to arbitrary bounded real f on the actual primes, give for every fixed 0<c<1/2

    || mu_X P - H_L ||_TV <<_c L^-c.                    (1)

This estimate is valid for general f, not only the ±1 harmonic eigenvectors. Write B_f(v)=sum_{5<=q<=exp v} f(q)log q/q. The same dyadic estimate after geometric summation gives, uniformly over |f|<=1,

    A_f(t)/t=B_f(log t)/log t+O_c((log t)^-c),
    A_f(t)=sum_{5<=p<=t} log p (Pf)(p).

For the summation, B_f changes by O(j+1) when its log argument changes by j unit intervals, and the ordinary prime count and dyadic lengths sum geometrically; this is the R86 cumulative calculation not using an eigen-equation. Partial summation then gives

    sum_{5<=p<=exp v} (log p/p)(Pf)(p)
       = A_f(exp v)exp(-v)+integral_{v0}^v A_f(exp s)exp(-s)ds+O(1)
       = integral_{v0}^v B_f(s)/s ds+O_c(v^(1-c)).

Here B_f(s)/s and H_s(f) differ by O(1/s), since B(s)=s+O(1). Extending the lower integration down to zero and using the alternate definition of H_s there changes O(1). Dividing by B(v), replacing it with v at O(1/v) normalized error, proves the uniform genuine one-step mixture identity

    || H_v P - (1/v) integral_0^v H_s ds ||_TV <<_c v^-c.  (2)

No assertion of independent factors in a fixed literal prime history is made.

## 2. Stopped latent renewal, with uniform-in-time TV comparison

Choose a cutoff 1<<u0<L. On a reference probability space only set V_1=L, V_{j+1}=U_j V_j where the U_j are independent Uniform(0,1), and K=min{j>=1:V_j<=u0}. At every actual integer time k>=1 form a reference physical probability measure lambda_k:
- on K>k (not yet cut), the physical marginal is H_{V_k};
- on K=j<=k, the physical marginal is H_{V_j} P^{k-j}, using the **actual** prime rule after cutting.

Average these measures over the latent variables. Then lambda_1=H_L. The cut part evolves exactly by P. On the uncut part (2) approximates its next true marginal by an integral over s uniform in [0,V_k]; at this next step the definition of lambda_{k+1} is H_s whether or not s is below u0. Convexity gives

    ||lambda_k P-lambda_{k+1}||_TV
        <= C_c E[V_k^-c 1_{K>k}].

The actual Markov operator contracts TV. Induction and (1) therefore show

    ||mu_X P^k-lambda_k||_TV
        << L^-c + sum_{j<k} E[V_j^-c 1_{K>j}].           (3)

This telescopes one-time marginal laws: it is NOT a coupling of latent variables to the conditional actual factors along a true path.

Let S_j=-sum_{i<=j} log U_i, the rate-one Poisson renewal times, and a0=log(L/u0). Then V_j=L exp(-S_{j-1}), and the sum over all j of the uncut error equals

    L^-c + integral_0^{a0} (L exp(-s))^-c ds <<_c u0^-c.

Indeed the densities of successive positive gamma renewal times sum to one on the positive half-line. Hence (3) is O_c(u0^-c) uniformly over ALL k>=1, not the number of steps times the worst local error.

The first renewal crossing a0 occurs at index 1+Poisson(a0), so

    K=2+Poisson(a0) in law.                              (4)

Its excess above the threshold is an independent Exponential(1) variable, by the independent increments of the Poisson process (or directly memorylessness conditional on the last pre-crossing time). In particular V_K=u0 U for an independent Uniform(0,1) U, independent of K. The reference cut state has marginal (1/u0) integral_0^{u0} H_v dv independent of K.

## 3. The actual hitting time and terminal-pair joint law

For the uncut part V_k=v>u0, Brun's classical upper bound on actual twin endpoints gives

    H_v(E) << log(2v)/v << log(2u0)/u0.

Indeed the sum of log q/q over terminal endpoints up to exp v is O(log(2v)), by partial summation of their O(t/(log t)^2) counting upper bound. All cut states are actual primes <=exp u0+5, and from any such state every actual path enters E within R=ceil(C'(u0+1)) more steps by the literal descent bound. Thus for mu_X and every k,

    Pr(K<=k-R)-O(u0^-c)
    <= Pr_{mu_X}(tau<=k)
    <= Pr(K<=k)+O(u0^-c+log(2u0)/u0).                  (5)

The actual event tau<=k is exactly the event of being in E at time k, so the one-time marginal comparison (3) suffices. Replacing the uncut part by an error does not require any independence assumption on the actual hitting path.

Choose u0=H^(1/(2(1+c))) with fixed 0<c<1/2. Then R=o(sqrt H), log u0=o(sqrt H), and standard Berry–Esseen for the Poisson in (4) gives

    sup_k |Pr_{mu_X}(tau<=k) - Phi((k-H)/sqrt H)|
                       <<_c H^(-c/(2(1+c))).             (6)

For example Poisson Berry–Esseen follows by splitting its parameter into a sum of floor(a0) independent Poisson parameters of size between 1 and 2, whose third absolute centered moments are uniformly bounded. Normalizing mean a0+2 and variance a0 rather than H changes the CDF uniformly by O((log u0+1)/sqrt H). The shift window R in (5) costs O((R+1)/sqrt H), and the chosen u0 balances this with u0^-c. The uncut terminal error is smaller. In particular an actual prime-root literal path has first hitting time with asymptotic standard normal after centering by loglog X and scaling by sqrt(loglog X). This uses actual existing terminals and their literal Markov rule, independent of their cardinality.

Let C be the countable set of terminal pairs, and C_hit the pair hit by an actual path. The R86 +harmonic law supplies a probability nu on C, with convergence in TV at rate O(L^-c). For arbitrary A subset C let h_A(q)=Pr_q(C_hit in A)=P h_A(q). Its H_v expectation converges uniformly to nu(A) with error O(v^-c), either by the positive Volterra proof in R86 (B_{h_A}(v)/v limit) or direct partial summation of the uniformly convergent dyadic means. Therefore the cut-state eventual pair law

    nu_{u0}(A)=(1/u0) integral_0^{u0} H_v(h_A) dv

satisfies ||nu_{u0}-nu||_TV<<u0^-c. By independence of V_K and K in the reference process, for K<=k-R the physical probability of a terminal pair in A at time k has average exactly nu_{u0}(A). For K between k-R and k the total omitted probability is O((R+1)/sqrt H); the not-cut terminal mass is bounded just as in (5). Thus

    sup_{k,A} |Pr_{mu_X}(tau<=k, C_hit in A)
                    - Phi((k-H)/sqrt H) nu(A)|
                              <<_c H^(-c/(2(1+c))).      (7)

This is genuine joint asymptotic independence of the normalized hitting time and the terminal pair, not a claim about independent intermediate actual labels.

We may also specify an arbitrary orientation epsilon(t)=±1 on each pair with opposite signs at the two endpoints, and o_A(t)=epsilon(t) 1_{pair(t) in A} on E, zero outside. Define the orientation-adjusted first-hit sign as (-1)^tau epsilon(t_hit). Its signed mass with tau<=k and pair in A is exactly (-1)^k mu_X P^k o_A, because the terminal orientation flips every step. For K<=k-R the stopped reference continuation has this adjusted sign mean (-1)^K a_A(V_K), with |a_A|<=1 independent of K by overshoot memorylessness. The alternating sum of the Poisson probabilities over an initial segment of K is O(1/sqrt H), since they increase then decrease and their maximum is O(1/sqrt H). The remaining cutoff-window and uncut errors are as above. Hence uniformly in k,A the signed adjusted mass is O_c(H^(-c/(2(1+c)))). This is a joint balance for the **parity-adjusted** hit sign. No analogous claim for the unadjusted first-hit orientation follows just from these one-time comparisons.

## 4. Quenched central limit theorem for typical individual true prime roots

The R87 second-moment comparison is also valid for a general bounded real f on the actual primes, with no harmonic premise. The part of its proof before inserting the eigenfunction mean gives

    E_{p~X} |(Pf)(p)|^2
      = L^-2 [ B_{2,f}(L) +
                 sum_{q!=r, q r<=exp L} (f(q)log q/q)(f(r)log r/r)]
                      + O_c(L^-c),                      (8)

where B_{2,f}(u)=sum_{q<=exp u}|f(q)|^2 (log q)^2/q. All sums here exclude 2,3. The moving f is allowed by the same fixed smooth Fourier expansion of the square and the uniform multiplication theorem. The R87 model derivation removes repeated factors, retains two genuine divisor pins with the exact local CRT normalization for product <=X exp(-sqrt L), pays the near-edge log-product band and its integer rounding, and can replace that cutoff by X at the same O_c(L^-c) error. Thus (8) has a diagonal term of exact coefficient one and a triangular signed off-diagonal term; no independence assertion about q,r is needed.

Put h_{k,A}(p)=Pr_p(tau<=k, C_hit in A)=P^k 1_{terminal pair in A}(p), k>=0, and z_{L,k}=(k-H)/sqrt H. Let

    m(L)=sup_{k>=0,A} E_{p~exp L}
             |h_{k,A}(p)-Phi(z_{L,k})nu(A)|^2,
    m*=limsup_{L->infinity} m(L).

The quantities are in [0,1]. We prove m*=0. The k=0 case has error tending to zero (the actual root terminal proportion is O(1/L) from Brun, and Phi(-sqrt H)->0). For each k>=1, A, define the actual bounded function

    f(q)=h_{k-1,A}(q)-Phi(z_{L,k})nu(A).

Then P f(p)=h_{k,A}(p)-Phi(z_{L,k})nu(A). Use (8) uniformly in these choices. Set delta=exp(-H^(1/4)). For log-height u>=delta L and <=L, the appropriate centered normal argument for h_{k-1,A} is z_{u,k-1}=(k-1-log u)/sqrt(log u). It is a z_{L,k}+b where a=sqrt(H/log u)->1 and b=(H-log u-1)/sqrt(log u)=o(1), uniformly in this height range. Consequently sup_z |Phi(az+b)-Phi(z)|=o(1), uniformly even if k is far in a tail. Equation (7) implies the actual dyadic mean of f is o(1) on all these heights, uniformly in k,A. The same is true if weighted by log q and by a fixed dyadic relative reciprocal variation, by the actual geometric sum/partial-summation passage described for (1).

Writing B_f(v)=sum f(q) log q/q, low height below delta L costs O(delta L). Above it the dyadic mean-and-partial-summation estimate gives o(L). Thus

    sup_{v<=L} |B_f(v)|=o(L)                             (9)

uniformly over k,A. The off-diagonal in (8) is bounded in absolute value by sum_q |f(q)|log q/q |B_f(L-log q)| plus the subtracted q=r terms, whose absolute sum is O(1). It is o(L^2).

For the diagonal use the definition of m*: for every fixed eta>0 and sufficiently large u, m(u)<=m*+eta. The normal centering discrepancy just estimated is o(1), so at every dyad of logarithmic height >=delta L the actual mean of |f|^2 is <=m*+eta+o(1), uniformly over k,A. Geometric summation implies

    A_{2,f}(exp u)/exp u <= m*+eta+o(1)
                    for u>=2delta L,
    A_{2,f}(x)=sum_{q<=x} log q |f(q)|^2.

The contribution to this cumulative estimate from u<delta L is exponentially small in delta L when u>=2delta L. Partial summation of log q/q as the additional weight gives

    B_{2,f}(L)= L A_{2,f}(exp L)exp(-L)
       + integral_{v0}^L (u-1) A_{2,f}(exp u)exp(-u)du +O(1)
       <= (m*+eta)L^2/2+o(L^2).

The small-u contribution is O(delta^2 L^2). Inserting this estimate and (9) in (8) gives m*<=.5(m*+eta). Let eta decrease to zero, hence m*=0. This supplies the nontrivial **variance contraction** of the actual constituent prime history, with the exact diagonal coefficient 1/2 rather than an assumed independent-path variance. We have proved

    sup_{k,A} E_{p~X} |Pr_p(tau<=k, C_hit in A)
                              -Phi(z_{L,k})nu(A)|^2 ->0.        (10)

It can be upgraded to the expectation of the supremum itself. First restrict labels to a fixed finite palette T, so only finitely many subsets occur, and choose a finite normal quantile grid of k indices (including tails) with neighboring Phi values differing by at most any prescribed epsilon. Equation (10) and the finite maximum bound control the expected maximum at the grid. Monotonicity in k for each A between grid indices supplies at most epsilon extra error. Finally the omitted labels cost at most h_{T^c}(p)+nu(T^c) uniformly in k,A; its average tends to 2nu(T^c) by R86. Since nu is a probability on the actual countable terminal pairs, increase T. Therefore

    E_{p~X} sup_{k,A} |Pr_p(tau<=k, C_hit in A)
                              -Phi(z_{L,k})nu(A)| ->0.          (11)

Boundedness also yields convergence of the corresponding squared supremum. This is a conditional-on-the-individual-root joint first-arrival CLT on density-one true prime roots in the Markov sense, even though the proof only assumes uniform arithmetic transfer of fixed bounded tests. It does not say each individual prime root satisfies the law, and the terminal probability nu can have finite or infinite support.

For the parity-adjusted sign, the same argument as in (8)-(10) applies to g_{k,A}=(-1)^k P^k o_A, which obeys g_{k,A}=-P g_{k-1,A}. The joint annealed signed balance at the end of Section 3 replaces the centered mean; its off-diagonal is o(L^2) and the exact diagonal gives the same 1/2 contraction. To pass from individual k to a grid, the increment of a signed adjusted cumulative mass in any time interval is bounded by the positive hitting-time mass of that interval; (11) already controls that quantity. Hence the expected uniform absolute adjusted-sign mass tends to zero as well. This is a time-sensitive strengthening of the R86/R87 eventual phase law, not the unadjusted first-hit orientation.

## Scope

The independent auditor supplied the exact cutoff-renewal argument; the joint overshoot observation and the lead's variance contraction exploit that argument and the already established R87 general square transfer. All distributions in (6)-(11) concern true prime starts, the exact actual Markov rule, and actual terminal pairs. The log-uniform latent process is used only in a TV approximation of one-time physical measures. The conditional theorem does not smuggle in independence of actual descendant labels. Both an arbitrarily sparse infinite terminal palette and a finite palette are compatible with these hitting-time and phase statements. No proof of either original conjecture or logical implication between them follows here.

## 5. Quantitative quenched bounds

The independent auditor noted that the same variance contraction admits a quantitative tail-supremum bootstrap. We give its details. Fix any a<1/6 and choose c<1/2 with a<c/(2(1+c)), so (7) and the annealed signed balance are O(H^-a). Extend A-tests throughout the moment calculation to arbitrary real pair functions phi bounded by one: h_{k,phi}=P^k(1_E phi(pair)) and nu phi replace h_{k,A},nu(A), respectively. These functions can be signed, but the reference proof of (7) works identically by the sup bound one (or use its TV formulation). Their centered f has absolute bound two, handled by constant normalization in (8). The initial k=0 mean square is still negligible. Both the variance contraction and orientation-adjusted version carry over uniformly.

Replace the lower log-height cutoff delta L used in Section 4 by L/H^D, where D>a+1 is fixed. For u>=L/H^D the rescaling of the normal arguments changes their CDF uniformly by O(log H/sqrt H)=O(H^-a); the uniform annealed error is O(H^-a) as well. Hence (9) sharpens to sup_v |B_f(v)|=O(L H^-a); the off-diagonal in (8) is O(H^-a) after normalization. For the diagonal, set M(T)=sup_{L>=T} m(L), now defining m by the supreme mean square over all k and bounded pair tests. On heights u>=L/(2H^D) it bounds the same-centered square uniformly, with O(H^-a) cost for the centering change. Geometric summation and Abel summation as before give

    m(L) <= .6 M(L/(2H^D)) + C H^-a                        (12)

for all sufficiently large L. The factor .6 is any fixed number strictly above the true limiting coefficient 1/2; the low log-height contribution is O(H^-2D) and the top boundary O(1/L). Because L/(2(log L)^D) is increasing for large L, taking the supremum gives the same inequality for M(T) with log T in place of H. Iterate it at T, T/(2(log T)^D), and so on until the logarithm of the threshold falls to half its original logarithm. Each logarithm loses at most D log H+log 2 per iteration, so there are at least c_D H/log H iterations; all pre-final logs are >=H/2. The geometric remainder is negligible and the geometric sum of the errors is O(H^-a). This proves

    sup_{k, |phi|<=1} E_{p~X}
         |Pr_p[phi(C_hit); tau<=k] - Phi(z_{L,k})nu phi|^2
                              <<_a H^-a.                 (13)

Here the notation Pr_p[phi;event] means the expectation of the indicated test times the event. The same rate holds for the centered-at-zero adjusted orientation test, by the identical argument with g_{k,phi}=(-1)^k P^k(1_E epsilon phi), its uniform annealed mean O(H^-a), and the recurrence -P.

For the scalar lifetime CDF a quantile grid with mesh H^-a/3 has O(H^(a/3)) points, with monotone interpolation between them using the nearest integer k. Summing (13) over that grid, then adding the squared interpolation error, gives

    E_{p~X} sup_k |Pr_p(tau<=k)-Phi(z_{L,k})|^2
                              <<_a H^(-2a/3).

For accompanying labels, random independent signs on any chosen finite palette of actual pairs give by averaging (13) the expected squared l2 error O(H^-a) for the vector of its cumulative masses, at each k. The identical argument holds for the adjusted orientation vector. Choose a cutoff T=H^(a/4) on the smaller members of terminal pairs, so at most T pairs are retained, and take a normal quantile grid of O(H^(a/4)) points. Applying Cauchy-Schwarz and summing squared l2 error over the finite grid bounds the expected maximum l1 discrepancy on the retained palette by O(H^-a/4). Intermediate k's for the positive law are bounded by the total lifetime increment between grid points, which is at most the model normal increment plus the endpoint scalar errors. For the signed adjusted law each increment's l1 norm is bounded by the corresponding positive lifetime increment, so the same interpolation works. The full terminal-pair tail outside T has expected actual mass tending to its stationary mass at O(L^-c), by R86; and that stationary tail is O_{c'}((log T)^-c') for every fixed c'<1/2 from R86 (take a prime-root window below T and use the actual descent and uniform TV rate). The model tail is bounded by the same stationary mass.

Thus (11) and the analogous expected uniform parity-adjusted signed error are quantitatively

    E_{p~X} sup_{k,A} error in the joint pair/time test
                <<_{a,c'} (log H)^(-c')                 (14)

for arbitrary fixed a<1/6 and c'<1/2, with the threshold-H grid / palette construction above. The weak triple-log rate is due to truncating the actual terminal palette; it is not evidence of infinitely many pairs. Scalar lifetime conditional CLT is substantially faster in this metric. All constants and cutoffs precede the limit in their stated order, and (12) retains the actual diagonal second-moment coefficient from the fixed Fourier transfer.
