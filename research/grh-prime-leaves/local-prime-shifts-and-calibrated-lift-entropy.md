# Expanded-hypothesis lane XXIII — local prime shifts, fully calibrated multiplicative lifts, and relative block information
2026-12-01 JST. Continues XXII, 4e312102816e85fb5444ead99138d857cfa010ac. Same five authorized hypotheses; no EH, GEH, higher Chowla, or additional conjecture. New positive analytic results here use Dirichlet GRH and established sieve/circle-method estimates. We (i) localize the prime-shift average to polylogarithmic intervals and reduce the sufficient multiplier exponent, (ii) construct a prime-core lift with uniformly calibrated one-site probabilities even on arbitrary CRT zero patterns, (iii) use hidden independent cofactor colors to isolate genuine prime and twin diagonals, and (iv) obtain relative block-information bounds without assuming independent residues on the full set of multiplier primes. These are paper derivations, not independently Lean checked or a proof of twin infinitude. No claim of novelty relative to all existing literature.

## 1. Analytic inputs checked
- Goldston–Yildirim, Primes in Short Segments of Arithmetic Progressions, Canadian J. Math. 50 (1998), 563–580, doi:10.4153/CJM-1998-031-9, https://www.cambridge.org/core/services/aop-cambridge-core/content/view/2A642B29431D84EB19FB1FD635998E51/S0008414X00019465a.pdf/div-class-title-primes-in-short-segments-of-arithmetic-progressions-div.pdf ; p.563 page image rechecked 2026-12-01, equations (1.1)-(1.4). Only the stated Prachar GRH bound: sum over reduced residues a mod q of integral_x^2x |psi(u+h;q,a)-psi(u;q,a)-h/phi(q)|² du << h x log²(qx), 1<=q,h<=x. NOT their twin-conjecture-dependent theorem.
- Tao, The logarithmically averaged Chowla and Elliott conjectures for two-point correlations, arXiv:1509.05422v4, https://arxiv.org/pdf/1509.05422 , section 3, printed pp.20–21 (PDF zero indices 19–20) page images inspected. Equations (3.8)–(3.12), Lemma 3.2: entropy decrement requires near uniformity of the residue vector and approximate translation invariance in the stated choice of scales. The quoted H/(log H log log log H) bound is not applied to growing rare-event masks or scales where the product of the primes exceeds the sampling interval.
- Kedlaya, Notes on analytic number theory, chapter 16, theorem 16.4, https://kskedlaya.org/ant/chap-largesieve2.html , full theorem inspected 2026-12-01. Montgomery arithmetic large sieve: a set in an interval of length N avoiding omega(p)<p specified residue classes for each prime p has cardinality <=(N+Q²)/G(Q), G(Q)=sum_{d<=Q} mu(d)^2 prod_{p|d} omega(p)/(p-omega(p)), with factors 0 for primes outside the chosen set. No independence or bounded number of excluded classes required. The alternative Ford large sieve PDF timed out; Kedlaya statement used instead.
- Vinogradov–Vaughan bound and GRH prime AP error as verified in XXII; fixed-dimensional fundamental lemma as in XX. Classical upper sieve used for two prime forms with free variable interval of polynomial length, not for asymptotic counts of two primes.

## 2. Local prime-shift average with H as small as (log X)^12
Let L=log X, A>=12 a fixed constant, H an integer between L^12 and L^A (or any fixed larger polylog exponent), P_H={p prime:H<p<=2H}, B=ceil(H L^6), J_t=(t,t+B], t uniformly chosen integer from [X,2X). Define T_p(t,B)=# {n,n+2p in J_t both prime}. Then, uniformly for H in this range and H<=v<=2H,
    E_t | sum_{H<p<=v} (log p) T_p(t,B)
             - 2 C2 (v-H) B/L² | = o(H B/L²).             (23.1)
In particular for all but o(1) of t, the full-band sum is (2C2+o(1)) HB/L². The same holds in mean absolute error after reciprocal weighting:
    E_t | sum_{p in P_H} T_p(t,B)/p
             - 2 C2 B/L² sum_{p in P_H}1/p |
        = o(B/(L² log H)).
Here C2=prod_{r>2}(1-1/(r-1)^2). The o(1) tolerance for the exceptional-set statement can be taken to tend to zero by Markov. No claim for every interval, every p, or simultaneous pointwise uniformity over all H.

Proof. A_t(alpha)=sum_{n in J_t} Lambda(n)e(n alpha), W_v(alpha)=sum_{H<p<=v} log p e(2p alpha). The integral |A_t|² W_v counts the Lambda-weighted local pairs. Let Q=L^(9/4), use major arcs with reduced q<=2Q and |beta|<=2Q/H; disjoint since H>>Q³. By Dirichlet approximation of 2alpha with denominator <=floor(H/Q), minor arcs admit a reduced approximation with Q<q<=H/Q and error <=q^-2. Vaughan's bound gives sup_minor |W_v| << (H/sqrt(Q)+H^.8+sqrt(H)) log^C H (use C=4 for the first two terms). By Parseval E_t int |A_t|² << B L, so the minor-arc contribution in mean absolute value is o(HB).

For each arc put c_q=mu(q)/phi(q), V_t(beta)=sum_{n in J_t}e(n beta), h=floor(H/(10Q)). Apply Plancherel to the short sums of 1_Jt(n)(Lambda(n)e(an/q)-c_q), with window h; its interval-transform is bounded below in absolute value by a constant times h on |beta|<=2Q/H. To bound the interior squared error, Cauchy in the reduced residue classes gives a factor q times Prachar. Average over t: each interior short window is counted at most B+O(1) times, so the global Prachar integral divided by X contributes O(q B h L²). Intervals slightly outside [X,2X] are covered by a fixed number of dyadic slabs. Nonreduced prime powers and rounding contribute O(B L^4); the total Lambda mass from powers of primes dividing q in any window is at most omega(q) log(3X). The boundary intervals of total length O(h) contribute O(h³ L²) by the trivial bound. Divide by h². Thus the expected squared error per arc is
    << q B L²/h + B L^4/h² + h L².
Sum over the O(Q²) arcs; call the total E. Then
    E/B << Q^4 L²/H + Q^4 L^4/H² + Q H L²/B
           << L^-1 + L^-11 + L^(-7/4)
at the minimal H and chosen B (bounds improve or stay the same for larger H). Integer window h is harmless; the short-sum integral and discrete integer starts agree up to fixed endpoint changes covered by the estimates. The squared norm of the proposed main on all arcs is NOT O(Q²B) as used conservatively in XXII, but
    <= B sum_{q<=2Q} mu(q)^2/phi(q) << B log(2Q).
The last bound follows from q/phi(q)=sum_{d|q}mu(d)^2/phi(d) and convergence of sum_d mu(d)^2/(d phi(d)). Cauchy, also over t, shows the mean L1 difference between |A_t|² and |c_q V_t|² on the major arcs is O(sqrt(E B log Q)+E)=o(B). Since |W_v|<<H, the replacement costs o(HB).

Put R=L². Keep only |beta|<=R/B inside each arc. By |V_t(beta)|<=min(B,C/||beta||), the discarded integral of the squared main, summed with |c_q|², is O(B log Q/R), negligible even after multiplication by O(H). At the center of the arc GRH prime AP estimates at height H and the Ramanujan sum give
    W_v(a/q+beta)=(v-H) mu(q')/phi(q')
                     + O(Q sqrt H log^C H + H² R/B),
    q'=q/gcd(q,2).
The error is o(H/log Q) since H>=L^12 and B>=H L^6. Integrate the main against |V_t|² (integral B+O(B/R) on the narrow interval). The singular sum is sum_{q<=2Q} mu(q)^2/phi(q) * mu(q')/phi(q'), tending absolutely to 2 C2 as in XXII. The result for the Lambda-weighted pairs is thus (23.1) before division by L², with mean absolute error o(HB). Removing prime powers costs o(HB) in expectation: in [X,3X] there are O(sqrt X log X) nonprime powers, each affects at most B starts for each shift and the Lambda product is O(L²). On the remaining endpoints log n=L+O(1), so divide by L² using nonnegativity. Uniformity in v gives the reciprocal-weight version by partial summation (integrate the mean absolute bound, not the supremum of random errors). This proves (23.1).

One consequence used below: at least c H/log H primes p in P_H are GOOD, meaning their actual unweighted prime-pair count T_p^0(X) with both endpoints in [X,2X] is >=c' X/L², absolute c,c'>0. Indeed average (23.1) over starts with blocks contained in [X,2X] (discarding O(B) boundary starts is negligible by the trivial bound); each pair appears at most B times. The resulting global lower bound, combined with the ordinary two-form upper sieve T_p^0<<X/L² uniformly (exceptional singular factor at p bounded), gives the stated positive proportion. For a GOOD p and the SHORTER block length b=6H, E_t T_p(t,b)>>H/L²: apart from O(b) boundary pairs, each global pair is counted b-2p>=2H times. This last assertion is a first moment, not a local asymptotic at block length 6H.

## 3. A p-independent prime-core lift with exact single-site main across all CRT patterns
Fix any constant A>=12, and use a fixed set P of all primes in (L^12,L^A] (take A>12), or just a single band P_H. All primes are odd. Let S=sum_{p in P}1/p, E=prod_{p in P}(1-1/p)^-1. For fixed exponent range E=O_A(1); no need to restrict S to be tiny. Define the support of a function F on [X,3X] by
    n=d q, d<=D=X^sigma, every prime factor of d in P, q prime > max P,
    sigma=.2.
This factorization is UNIQUE: d is the whole P-part of n. Let d=1 be allowed. On this support put F(n)=log(q)/L_* with L_*=log(3X), and otherwise F(n)=0. It is a [0,1]-valued function. For p in P, F(pn)=F(n) whenever the two arguments belong to the range and the truncation d<=D is satisfied for both; more generally the core and value are unchanged by multiplying by p before the truncation. This is invariance under the chosen prime multipliers, not complete multiplicativity.

Let S0 be ANY subset of P with M=prod_{p in S0}p<=X^rho, rho=.1. Sample t uniformly from the X consecutive integer starts [X,2X); j is any fixed offset 0<=j<=X^o(1) (in the uses below polynomial in L). For a residue r mod M put g=gcd(r,M), treating gcd(0,M)=M. Conditional on t+j=r mod M, every lift has
    g|d, gcd(d,M/g)=1,
    q = (r/g) (d/g)^-1 mod (M/g).
All q at height >=X^(1-sigma) are coprime to M; the conditions are necessary and sufficient, including r=0 and modulus 1. The interval for q has length X/d; the weighted GRH AP main for each d is X/(d phi(M/g) L_*), with error O(sqrt(X/d)L^C). Summing the errors over all d<=D costs O(X^((1+sigma)/2)L^C), negligible uniformly relative to X/(M L) since rho+(1+sigma)/2<1. Dividing by the count X/M+O(1) gives
    E[F(t+j)| t+j=r mod M]
     = M/(phi(M/g)L_*) * sum_{d<=D, g|d, gcd(d,M/g)=1, d P-smooth} 1/d
       + O(X^{rho-(1-sigma)/2+o(1)}).                     (23.2)
Here and below shift j uniform within any fixed polylog range. The untruncated sum is exactly
    prod_{p|g} 1/(p-1) * prod_{p in P minus S0}(1-1/p)^-1,
so multiplying by M/phi(M/g) gives E, independently of every zero/nonzero pattern and of the specific residues.

For the truncated tail write d=g m. Then m has prime factors in P except S0 minus primes dividing g, and m>D/g implies m>X^(sigma-rho). Use Rankin's inequality with theta=1/log(max P), and
    prod_{p in P} (1-1/p)/(1-p^(-1+theta))=O_A(1)
since p^theta<=e and sum 1/p bounded. This bounds the relative omitted mass uniformly by O_A(exp(-(sigma-rho)L/log(max P))). Thus, with nu=E/L_* and some c_A>0,
    E[F(t+j)|t mod M=r] = nu[1+O_A(exp(-c_A L/log L))]     (23.3)
for EVERY r, including many simultaneous divisibility pins. This is a uniform relative calibration of a prime-core test, not merely a bound on the number of small factors. The moving coefficient set is handled by GRH AP and a convergent harmonic expansion, not by a stronger version of Elliott. We do not need an unproved distribution law for largest factors.

## 4. Matching lift labels isolate the actual target without rough-mask Fourier errors
For any p in P, and two supported arguments n,n+2p in a macroscopic slab, their common lift label d can occur only when d|2p. As d is odd, this means precisely d=1 or d=p. The first case is two ordinary primes (off-pin); the second is n=pq,n+2p=p(q+2) for actual twin primes (pin). Thus
    1_{d(n)=d(n+2p)} F(n)F(n+2p)
is an exact matching-label test, with zero if either argument unsupported. It discards ALL false composite-core pairs with unequal labels, even when both are divisible by p.

For a narrow band P=P_H or a band P_H subset P, the diagonal pin discrepancy
    D_diag=sum_{p in P_H} sum_{n,n+2p in [X,2X]}
              (1_{p|n}-1/p) 1_{d(n)=d(n+2p)} F(n)F(n+2p)
satisfies the exact identity D_diag=sum_p[(1-1/p) weighted_T_p^1 - weighted_T_p^0/p].
Here T_p^1 counts genuine twins with q,q+2 in [X/p,2X/p] and the weighted versions have weights log(q)log(q+2)/L_*² (pin) or log(n)log(n+2p)/L_*² (free). These weights are 1+O_A(log L/L) on their respective diagonals. Ordinary upper sieve T_p^1<<X/(p L²), the global form of (23.1) (obtain by the same circle argument, or by averaging blocks including boundary errors), and partial summation give
    sum_p T_p^1 = D_diag + (2 C2+o(1)) W,
    W=X/L² sum_{p in P_H}1/p.                             (23.4)
In fact the global free average follows by integrating (23.1): each interior pair contributes B-2p=B(1+O(H/B)) starts; O(B) boundary endpoints per p are negligible against X/polylog. The absolute upper bound controls this factor uniformly. This is a simpler sign test than (22.4), without any roughness cutoff or polynomial approximation, but the lift-label test is sparse and not a completely multiplicative function. A lower D_diag>=-C2 W on unbounded scales would suffice; not proved here.

The exact matching test may also be generated by averaging independent Rademacher signs on labels d. To avoid disclosing a label itself to a one-site observer, use instead a RANDOM SHARED COLOR map K(d), independent uniform in {1,...,J} on the finite set of admissible d, independent of t. Use the same map for the whole block. Independently at each site conditional on t and the map, activate with probability F(t+j); if active record its color K(d(t+j)), otherwise record 0. Call the resulting block C_b=(C_1,...,C_b). We do not reveal the random map as part of a recorded single-site variable. For each site, (23.3) gives conditional distribution of C_j with probability nu[1+O(exp(-c_A L/log L))] for activation and uniform color given activation. Consequently for R_S0=t mod M,
    I(C_j;R_S0) <<_A nu exp(-2 c_A L/log L),              (23.5)
after possibly decreasing c_A. This follows by upper bounding mutual information by expected relative entropy to the fixed reference distribution (inactive probability 1-nu, each of J colors probability nu/J), which is the Bernoulli KL; use D(Ber(a)||Ber(b))<=(a-b)^2/(b(1-b)). Uniform over j and over all subsets with M<=X^rho. The random map is shared, not refreshed at each site: equal labels have equal color while distinct labels collide with probability 1/J. Independent color choices at each individual site would destroy this distinction.

## 5. Quantitative relative information at a genuinely CRT-uniform subset
Take a band P_H subset P with H>=L^12, and choose k=floor(rho L/log(2H)) GOOD primes S0 in it. There are enough good primes by section 2; M<=X^rho. Let b=6H. For p in S0 and a fixed colored block c define
    Omega_p(c)={-j mod p: 1<=j,j+2p<=b, c_j=c_{j+2p} !=0},
    E_p={t mod p in Omega_p(C_b)}.
Write a_p for its actual probability, b_p for its probability under the independent reference P_Cb tensor U_p, where U_p is uniform mod p. Then b_p=E|Omega_p(C_b)|/p >> 1/L² uniformly over good p: actual genuine prime pairs in a block have common d=1, independently activate at both ends with probability (1+o(1)), and every residue in a 6H-block has at most 7 representatives. Use E_t T_p(t,b)>>H/L² from section 2. Fix b0>0 such that b_p>=b0/L² for all large X.

We bound false pin matches quantitatively. When n=p a Q, n+2p=p c R on the lift support, a,c are P-smooth <=D/p with gcd(a,c)=1. In the q0=n/p variable, the CRT conditions a|q0, c|q0+2 give two prime quotient forms of determinant 2 with free interval of length as order X/(pac)>=X^(1-2sigma-o(1)). For fixed a,c, ordinary two-form upper sieve through a sufficiently small fixed power of X gives O_A(X/(pac L²)) uniformly. At primes dividing ac only one root is excluded; all such primes in P, and their singular multiplier is bounded by exp(O(sum_{r in P}1/r))=O_A(1). At other primes>=3 the determinant 2 ensures two distinct excluded roots. Endpoint issues and the prime 2 have bounded cost. This remains true for repetitions of prime factors in a or c. Summing reciprocal weights gives O_A(E² X/(p L²)) pin incidences in [X,3X]. If a=c then coprimality forces a=c=1; this is the true twin diagonal. On every other incidence the color-match probability is 1/J, and activation probabilities are <=1. Thus if T^* denotes the number of twin left endpoints in [X/(2H),3X/H], a union bound over j in the block gives
    a_p <= b T^*/X + C_A E²/(J L²).                    (23.6)
The range can be enlarged by a fixed endpoint constant without altering any result. Choose the fixed color count J sufficiently large (depending only on A and b0) so the second term <=b0/(16 L²). In contrast to a single-color full-lift flag, false matches can be suppressed without requiring the harmonic mass S to be small. This is also why the color is shared.

By data processing and the Hellinger lower bound for KL,
    D(P_{C_b,R_p} || P_Cb tensor U_p)
      >= D(Ber(a_p)||Ber(b_p)) >= (sqrt(a_p)-sqrt(b_p))².
This is valid for a_p=0, too. For the full vector R_S0, conditional relative entropy to the product-uniform reference is superadditive over the individual residues (conditional entropy subadditivity):
    I(C_b;R_S0)+D(P_R_S0||U_S0)
       = E_Cb D(P_{R_S0|C_b}||U_S0)
       >= sum_{p in S0} (sqrt(a_p)-sqrt(b_p))².          (23.7)
No independence of the actual residues is assumed in this inequality. Here CRT uniformity IS available quantitatively because M<=X^rho: each residue count is X/M+O(1), so D(P_R_S0||U_S0)<=O((M/X)^2). The difference between t mod M and its CRT vector is only a bijective encoding.

If twins are finite, T^*=0 eventually, so (23.6)-(23.7) imply
    I(C_b;R_S0) >= c k/L²,
    sum_{j<=b} I(C_j;R_S0) = o(k/L²).                    (23.8)
The second estimate follows from (23.5) since b is polylogarithmic. Thus the excess of joint block information over ALL the individual-site information is bounded below by c k/L². This is a genuinely calibrated two-sided information signal, not the deterministic residue information carried by revealing the small-prime label itself.

There is a quantitative converse sufficient condition without assuming finite twins: if on unbounded scales
    I(C_b;R_S0) <= (b0/16) k/L²,
then (23.7) and the triangle inequality for the Euclidean norms of (sqrt(a_p)) and (sqrt(b_p)) imply sum_p a_p >= b0 k/(4 L²) for all large X on those scales. Indeed sum b_p>=b0 k/L², and the squared-distance sum is <=b0 k/(8L²) after the negligible residue-entropy error. Subtract false-match allowance from (23.6), obtaining
    T^* >> X/(b L²) as order X/(H L²).                   (23.9)
This is the twin-count scale at height X/H. No small-information upper bound of this size has yet been proved.

## 6. Why the unmodified entropy decrement does not give (23.9)
The full vector of residues in P_H has product exp((1+o(1))H). At H>=L^12, the actual start support of size X cannot be close to the uniform product reference. Indeed its entropy is at most L, and its relative entropy to that reference is log(product)-H(R)>= (1+o(1))H-L. It is even an injective encoding of t. The approximate uniformity used in Tao's original Lemma 3.2 is unavailable. Applying that lemma with a growing rare-event precision or treating the whole vector as independent would be invalid.

For the selected small subset S0, uniformity is restored, but k as order L/log H and the information lower from (23.8) is only as order 1/(L log H). With a fixed P covering a fixed polylog exponent range, the *same* lift and color-map distribution can be used at every band. Conditional entropy subadditivity under translations gives the familiar finite-block inequality for integers m with polylogarithmic mb:
    H(C_{mb})/(mb)
       <= H(C_b)/b - I(C_b;R_S0)/b + H(R_S0)/(mb)+o(X^-c)
for some fixed c>0. Here a block is formed with a common random color map and independent activation random variables at its positions. The translated t law differs in total variation by O(mb/X); finite alphabet entropy continuity (including the M possible residue values) gives a negligible error at these lengths. Translating the residue vector is a bijection; condition on the same R_S0 for all subblocks. This proves the displayed inequality directly, with no reliance on the scale choice of Tao's theorem.

The available lower decrement per site is order 1/(H L log H). The residue entropy is order L, so using just this lower bound requires scale enlargement m of order at least L² log H to dominate its remainder. In a fixed polylog exponent range there are only a bounded number of such enlargements. The available upper bound on the single-site entropy is O_A(log L/L), much larger than the guaranteed cumulative decrement. Subtracting the calibrated single-site residue information does not change this comparison. This is a quantitative limitation of the present application, not a theorem that every entropy-based method must fail. The stronger uniform calibration in (23.3) and color suppression solve the marginal and mask issues, but not the information budget required for (23.9).

## 7. Long-block pattern occurrence bound using the actual residue support, not a fictitious uniform CRT vector
Return to a band P_H with H=L^A, fixed A>=12, and long block B=ceil(H L^6). Define a separate DETERMINISTIC binary single-lift flag U(n)=1 if n is prime or n=pq with p in P_H and q prime >2H (or p in a fixed wider P with q>max P). For large X all such factorizations are unique. If p in P_H divides n and U(n)=U(n+2p)=1, both arguments must use the single multiplier p, giving a genuine twin. This exact implication would be false for uncolored multiple lifts from section 3, so use this binary flag here.

Let U_t=(U(t+1),...,U(t+B)), and Omega_p(U_t)={-j mod p: U(t+j)=U(t+j+2p)=1, 1<=j,j+2p<=B}. Write omega_p=|Omega_p|. First show that for 1-o(1) of t,
    sum_{p in P_H} omega_p/p >> #P_H/L.                   (23.10)
The local average (23.1) gives sum_p T_p(t,B)>> #P_H B/L² for typical t. Every genuine prime pair contributes to a forbidden residue, but several pairs may have the same residue. Its left endpoint prime lies in one of the corresponding omega_p residues modulo p, so
    T_p(t,B) <= omega_p B/((p-1)L) + E_p(t),
    E_p(t)=L^-1 sum_{r mod p}^* |psi(t+B;p,r)-psi(t;p,r)-B/(p-1)|.
We used only the upper bound pi(t,t+B;p,r)<=psi increment/L; all primes are >X so no nonreduced left endpoints. Prachar and Cauchy yield E_t E_p(t)<<sqrt(pB), uniformly in p. Hence E_t sum_p E_p(t)<<#P_H B/L³=o(#P_H B/L²), because B/H=L^6. Markov and the positive local average give (23.10). This removes one factor L from the naive residue count using only the number of positions in a residue class.

For every fixed binary pattern u satisfying (23.10), all starts t realizing u AND having no actual pinned lift pair must avoid its fixed sets Omega_p(u). If any omega_p=p there are no such starts. Otherwise apply Montgomery's arithmetic large sieve in [X,2X) with Q_LS=floor(sqrt X). Let r_p=omega_p/p and j0=floor(log Q_LS/log(2H)). All products of j0 distinct primes from P_H are <=Q_LS. The denominator G(Q_LS) is at least the j0-th elementary symmetric sum in r_p (since omega/(p-omega)>=r_p). If s0=sum r_p, the ordered distinct product sum is at least (s0-j0+1)^j0, by sequential choice and r_p<=1. Since s0>>H/(L log H)>>j0, this gives
    G(Q_LS) >= (s0/(2j0))^j0
             >= X^(1/2-1/A-o(1)).
Therefore for each such pattern the number of starts realizing it without any pinned lift pair is
    <= X^(1/2+1/A+o(1)).                                (23.11)
All constants are uniform over the patterns. This conclusion follows from the actual interval support by large sieve, not independent CRT sampling.

In particular under finite twins (23.11) applies to all starts of each typical pattern, and the deterministic block has entropy
    H(U_t) >= (1/2-1/A-o(1)) L.                           (23.12)
For A=12 the coefficient is 5/12. More generally let theta be the actual probability of a start having at least one pinned lift pair in its block (no finite-twin assumption). Condition on whether a start is typical and has no pin. The conditional support bound (23.11), and H(t|U_t) <= log X always, give
    I(t;U_t)=H(U_t) >= (1-theta-o(1))(1/2-1/A-o(1))L.
This follows by introducing a single binary indicator in the conditional entropy, costing at most log 2. Thus any fixed positive deficit below the coefficient in (23.12) would force theta bounded below, and then T^* >> X/(B #P_H) by the elementary union bound over all p and offsets. This latter distinct-twin lower is weaker than (23.9), but uses all multipliers without a uniform CRT hypothesis. The upper bound H(U_t)<=L is still compatible with (23.12). No proof of the required entropy compression. In particular one cannot infer compression simply from the sparseness of the flags: the trivial per-site bound summed over B greatly exceeds L at these scales.

## 8. Reproducibility
[prime-lift-entropy-audit.mjs](prime-lift-entropy-audit.mjs), commit 079b4decfe4695f12007722757f40dbaf9622975, blob 779b19f8e3c03f46bbe337f8b0f088eebb5d07f4, exact committed readback. Run node research/grh-prime-leaves/prime-lift-entropy-audit.mjs. Executed source in chat ECMAScript runtime (not Node or Lean). Finite runs (X,H,Hmax,D)=(200000,11,23,5000),(600000,17,41,8000),(1200000,23,47,12000). These parameters differ from asymptotic exponents. 184110 unique prime-core lifts independently reconstructed (41012 with nontrivial multipliers, 5863 with composite multipliers); 1539 exact infinite Euler/CRT profile identities and 1539 Rankin-tail checks; 184080 exact quotient-CRT checks, 1557 independently reconstructed weighted residue cells. 100050 actual supported pairs, including 3511 matching true pinned twins counted with multiplicity across multipliers and 2338 false unequal-label pins; all exact matching-label and signed diagonal transfer identities agree with direct prime-pair enumeration. 1536 exhaustive finite Rademacher sign averages for a subset of labels; 3600 binary blocks with 14400 residue-avoidance equivalences and 10800 elementary-symmetric lower bounds (2975 blocks without pins, not a finite-twin assumption). Empirical synthetic KL chain rule and conditional product-reference subadditivity; nine localized Fourier identities against direct zero-padded counts. No claim of GRH asymptotic verification, random-color convergence, or an entropy upper bound from these finite tests. All finite checks passed.

Next target: either derive an actual relative upper on block-residue information for the calibrated lift (23.9), exploiting the additional permitted two-point hypotheses or a genuinely new method, or move away from the entropy route. The marginal obstruction has now been removed but direct use of classical decrement still has the scale mismatch quantified in section 6. The large-sieve pattern lower alone is compatible with the finite sampling entropy. Do not mistake the new local prime-shift average for a fixed-gap estimate or interpret the pattern bounds as a contradiction. No new assumptions, no twin infinitude proof/Lean verification, other branches untouched.
