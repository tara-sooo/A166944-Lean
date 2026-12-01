# Lane XXXV — joint short-factor law, normalized composite-only correlation, and sign sectors

2026-12-02 JST. Continues XXXIV (068a701ce42f3fc801bc0808b6c18a0ea75629f7) and the immediately subsequent normalized-composite proposal. The five authorized hypotheses (Dirichlet GRH, ordinary two-point Chowla, corrected ordinary two-point Elliott, consecutive joint Dickman, Jacobsthal) and Green64 methods remain unchanged. New results: an exact normalized composite-only reduction; a genuinely TWO-SIDED weighted total-variation comparison for the full small-prime parts of n,n+2 at arbitrarily small FIXED polynomial cutoff; evaluation of every negative sign sector of the composite-only covariance to a controllably small absolute error at the twin scale; and an exact recoupling obstruction for this set of statistics. The residual factors above cutoff are not treated by this law. No additional conjecture, no completed conditional twin-prime proof, no Lean or independent analytic review.

## 0. Sources and scope

No fresh web search in this turn. Reopened actual XXXIV and the active lane; use the previously verified established inputs:
- Ford, Sieve Methods lecture notes Spring 2023, https://ford126.web.illinois.edu/sieve2023.pdf , Theorem 3.6(a),(b), printed pp38–39, images checked in the earlier lanes, including XXVI. Fixed dimension fundamental lemma: squarefree coefficients supported d<=D, primes<=z, absolute values <=1, pointwise upper/lower for sifted indicator and relative error O(exp(-c s log s)) for large s=log D/log z; constants uniform under the dimension condition. Only this standard upper/lower estimate is used here, not a sieve lower bound at z=sqrt X.
- Henriot, Nair–Tenenbaum bounds uniform with respect to the discriminant, Math. Proc. Camb. Phil. Soc. 152 (2012), 405–424, arXiv:1102.1643, https://arxiv.org/pdf/1102.1643 , original general-growth upper bound and Shiu one-variable bound, checked in XXXIII–XXXIV (and 2014 erratum in XXXIII). In the present fixed forms n,n+2, use nonnegative squarefree multiplicative f,g with uniformly bounded prime values <=6, and the upper estimate sum f(n)g(n+2) << X/L² exp(sum_{p<=3X}(f(p)+g(p))/p); one-variable version with X/L. The fixed prime-value bound 6 is permitted by the original general growth hypotheses, not the special cap2 in Lichtman–Teravainen. Uniform n^epsilon growth follows as usual from f(p)<=6 and squarefree support. Constants fixed. No varying discriminant or lower-bound theorem invoked.
- Dirichlet GRH AP prime estimate, Mertens, PNT, Lane XXXIV (34.1),(34.2),(34.5),(34.10), and XXXIII (33.1). In particular use (34.5) with c=1_{Omega=1}, not an Elliott assertion for growing forms.

Notation: I=[X,2X), I_2={n:n,n+2 in I}, L=log X, Q=mu², P=1_prime, S=2 C2, T=sum_{I_2} P(n)P(n+2). Fixed K=9. Smooth functions F below vanish on [delta,infty), have bounded derivatives through K+1 (bounded a.e. last derivative suffices with absolute continuity of the previous derivative). Define N(F)=max_{0<=j<=K}||F^(j)||_infty. All parameters delta and functions fixed before X unless specified; constants in o_delta may depend on these functions. We do NOT take delta(X)->0 or assume relative o_X for a fixed arbitrary polynomial cutoff.

## 1. Exact normalized composite-only reduction, with no root gate

For a sufficiently small fixed 0<delta<1/3 take
    F_delta(t)=(1-t/delta)_+^11 [1+(11/delta-1)t], t>=0.
Then F_delta(0)=1, F_delta'(0)=-1, N(F_delta)<<delta^-9. Degree 11+1 instead of the earlier proposed degree9+1 ensures the needed smoothness for freezing the denominator. Set A_F(n)=Q(n)sum_{d|n}mu(d)F(log d/log n) and C_orig(n)=A_F(n)-P(n). By (34.2),(34.5) and the c=1_{Omega=1} instance, since A_F(p)=1,
    sum_I A_F=(1+o(1))X/L,
    sum_{I_2} A_F A_F'=(S+o(1))X/L²,
    sum_{I_2} P A_F'=sum_{I_2} A_F P'=(S+o(1))X/L².
Primes are exactly the squarefree Omega=1 sector (n>1). Hence
    T(X)=S X/L²+sum_{I_2} C_orig(n)C_orig(n+2)+o(X/L²).   (35.1)
C_orig is identically zero on primes and on nonsquarefree integers, and its one-point sum is o(X/L). No approximate root selector or high-count gate is needed in (35.1).

Freeze the denominator to L, and set
    z=(2X)^delta,
    s_z(n)=prod_{p<=z,p|n}p,
    b_F(s)=sum_{d|s}mu(d) F(log d/L),
    B_F(n)=Q(n)b_F(s_z(n)).
The equality to the full frozen divisor sum is exact: a divisor with a prime factor >z is outside the support. For n in I, F(log d/log n) equals F_n(log d/L), F_n(t)=F(t L/log n); ||F_n-F||_{C^K}<<_F 1/L. The derivative integral bound in XXXIII is pointwise uniform in the function, so the same Nair–Tenenbaum dyadic proof applies to the moving F_n-F with its uniform derivative norm. Thus replacing A_F by B_F costs O_F(X/L²) in absolute one-point mass and O_{F,G}(X/L³) in absolute pair mass with another such weight. P is dominated by |A_H| for any fixed smooth H with H(0)=1 and H support <1 (at primes A_H=1). This also proves the analogous replacement for P-mixed products. Taking positive and negative parts is 1-Lipschitz. Therefore with B=B_{F_delta}, C=B-P,
    T(X)=S X/L²+sum_{I_2} C(n)C(n+2)+o_delta(X/L²),      (35.2)
and sum_I B=(1+o_delta(1))X/L, all the same uncolored and P-mixed asymptotics. This exact prime-free signed correlation is now expressed in terms of the entire small-prime part s_z(n) plus the primality label.

## 2. Weighted Rankin tail for the small-prime part, actual integers and local models

The product s_z(n)s_z(n+2) may itself be large although all its prime factors are <=z. Fix theta=1/16 and D=X^(1/8). Write N_F=N(F), N_G=N(G).

NEW actual tilted bound, uniformly in sufficiently small fixed delta:
    sum_{I_2} |B_F(n)B_G(n+2)| [s_z(n)s_z(n+2)]^(1/log z)
      <<_K N_F N_G X/L².                                (35.3)
Analogous one-point bound << N_F X/L with s_z(n)^(1/log z). For a mixed P(n) B_G(n+2) one may dominate P by a fixed B_H (H(0)=1) with fixed short cutoff, not necessarily delta, and use the same proof with the tilt only on the other endpoint, or directly on both using s_z. Constants for that fixed H are absorbed. In particular the mass with s_z(n)s_z(n+2)>X^theta is
    <<_K N_F N_G exp(-theta L/log z) X/L²
    <<_K N_F N_G exp(-theta/(2delta)) X/L²              (35.4)
eventually. One-variable and prime-mixed versions hold at their corresponding scales.

Proof: on squarefree endpoints, use the derivative-selected prime-log bound of XXXII–XXXIII. On the sector with >=K combined prime factors, group by the Kth smallest log prime (v/2,v], v dyadic from log(3X). With all factors <=exp(v/2) included among the K selected, the weight product is at most
    N_F N_G (v/L)^K f_v(n)f_v(n+2),
where f_v is squarefree multiplicative with f_v(p)=2 log p/v for p<=exp(v/2) and 2 otherwise. To include the tilt, multiply each prime value for p<=z by p^(1/log z) <= e. New prime values <=2e<6. The change in the prime harmonic sum is O(1), uniformly in z,v:
    sum_{p<=z} [p^(1/log z)-1]/p
       <= e/log z sum_{p<=z} log p/p << 1.
By the fixed-form upper bound, the band costs << N_F N_G X/L² (v/L)^(K-4). For <K combined factors choose all factors and use f(p)=2 log p/log(3X), then the harmonic sum is O(1) even with tilt. Sum the bands since K>4. The one-variable exponent is K-2. No use of relative prime-pair asymptotics. This also applies to the frozen functions without smooth denominator issues.

Define the following EXACT finite local subprobability measures (all s,t squarefree with primes<=z; zero outside that carrier):
    V(z)=prod_{p<=z}(1-1/p),
    S_z=2 prod_{2<p<=z}(1-1/(p-1)^2),
    V_2(z)=S_z V(z)^2,
    V_P(z)=S_z V(z),
    H(s)=prod_{p|s,p>2}(p-1)/(p-2).
    nu_z(s)=V(z)/s,
    rho_z(s,t)=S_z nu_z(s)nu_z(t) H(st) 1_{s,t odd,(s,t)=1},
    kappa_z(t)=S_z nu_z(t) H(t) 1_{t odd}.              (35.5)
The measures describe respectively one integer with p-adic valuations <=1 up to z; two integers at gap2, both with valuations <=1 up to z; and a prime left endpoint with the opposite integer satisfying those valuation conditions. At p>2 the pair local possibilities have masses (1-2/p), (p-1)/p², (p-1)/p², for absent, left valuation1, right valuation1. At p=2 only both odd is allowed, mass 1/2. For the prime-relative law, the choices at p>2 are (1-1/(p-1)) and 1/p, the latter from the p-1 admissible residues modulo p² among p(p-1) units; at p=2 the opposite is odd. The missing mass is exactly the banned squared divisors. Thus (35.5) follows by multiplication, including all local corrections; these are not normalized to total mass1.

For these local models, and the independent product nu_z(s)nu_z(t), the weighted absolute mass satisfies
    sum_{s,t} rho_z(s,t)|b_F(s)b_G(t)| (st)^(1/log z)
      <<_K N_F N_G/(log z)^2,
    sum_s nu_z(s)|b_F(s)| s^(1/log z) <<_K N_F/log z,    (35.6)
and the same respective bounds for nu_z x nu_z and kappa_z. In each model the weighted mass restricted to any marked prime <=y, 2<=y<=z, is at most the corresponding right side without tilt times O(log y/log z). To verify, use the same finite-difference argument on the list of marked factors of s,t (regardless of whether the total product exceeds X); F is defined and zero past delta, and the derivative norm is uniform on [0,infty). The baseline Euler products V_2,V²,V_P,V have sizes O(1/(log z)^2), O(1/log z), as appropriate. Their mark ratios are either 1/p or (p-1)/(p(p-2))=1/p+O(1/p²). For the pair rho upper bounds drop the restriction of no shared p. Choose the Kth smallest marked prime log in dyadic (v/2,v] starting from log z, exactly as above. Each prime is given weight f_v(p) from (35.3), including the tilt if wanted. The harmonic sum per list is <=2 log(log z/v)+O(1); the O(p^-2) perturbations and tilt cost O(1). Thus the normalized Euler sum of that band is <=N_F N_G (v/L)^K (log z/v)^4, summable with total O(N_F N_G) since log z/L is bounded. For <K factors choose all, using 2 log p/log z and the bounded factor (log z/L)^j. This also covers empty s or t (b_F(1)=F(0)). In the one-list case use exponent2 instead of4. To gain the small-prime factor, for log y<=v/2 boost selected weights at p<=y by v/log y; the boosted small prime harmonic sum remains O(1). The original weight on that event is bounded by the boosted one times log y/v. For log y>v/2 use the original band. Summation gives the claimed log y/log z since K-4>1. This proves (35.6), including the stated tail gain. The bounds are for absolute actual signed weight, not bare unweighted full pattern law.

## 3. A two-sided short-factor law at relative precision, uniform over arbitrary joint masks

For s,t as above let N_X(s,t) count n in I_2 with Q(n)Q(n+2)=1 and s_z(n)=s,s_z(n+2)=t. Let A_X(s) count n in I with Q(n)=1,s_z(n)=s. Let P_X^+(t) count n in I_2 with n prime, Q(n+2)=1, s_z(n+2)=t (and define P_X^- analogously). Write
    E_delta=C delta^-2 exp(-c/delta)
for some absolute positive constants C,c, sufficiently small fixed delta. Their actual numerical values not computed, and may be weakened from line to line.

We prove
    sum_{s,t}|b_F(s)b_G(t)| |N_X(s,t)-X rho_z(s,t)|
      <= N_F N_G E_delta X/L²+o_delta(X/L²),              (35.7)
    sum_s |b_F(s)| |A_X(s)-X nu_z(s)|
      <= N_F E_delta X/L+o_delta(X/L),                   (35.8)
    sum_t |b_G(t)| |P_X^+(t)-(X/L) kappa_z(t)|
      <= N_G E_delta X/L²+o_delta(X/L²),                 (35.9)
and the reverse prime orientation. This is total variation on the WEIGHTED short-factor profiles; not TV convergence of unweighted full records at arbitrary polynomial cutoff. Error has a fixed delta part tending rapidly to zero as delta->0 after X.

Proof for (35.7). First restrict to st<=X^theta. Ignore p²|n or n+2 for p>z; the number of exceptional n is O(X/z+sqrt X) by summing over p<=sqrt(2X), and every weighted term is X^o(1) for fixed F,G by the divisor bound. This is o(X/L²). The pair cell is empty unless s,t odd coprime (even n,n+2 cannot both have valuations <=1 at 2). For admissible s,t specify n odd, n or n+2 valuation exactly1 at each p|st. There are prod_{p|st}(p-1)<=st residue classes modulo 2(st)². For each class sieve the remaining p<=z not dividing 2st, excluding the two distinct residues n=0,-2 mod p. The standard dimension2 condition holds uniformly by Mertens, since deleting primes can only decrease its product. The fundamental lemma with level D=X^1/8 provides upper and lower approximations to the number in that class; the main product is exactly X rho_z(s,t) summed over the class choices, up to a relative O(exp(-c (log D/log z)log(log D/log z))). The absolute rounding error is << st sum_{e<=D}2^omega(e) << st D log(2D). This uses the CRT in each progression and squarefree sieve coefficients <=1, not a conjecture about prime distribution. Summing against |b_F b_G|<=X^o(1) for st<=X^theta costs at most
    X^o(1) D sum_{m<=X^theta} m tau(m)
       <= X^(1/8+2theta+o(1)),
which is power smaller than X. The sum of relative main errors is bounded by (35.6). Outside st<=X^theta, the actual error mass and model error mass are bounded by (35.4) and its model analogue from (35.6) and Markov. With log z~delta L these give (35.7).

Proof of (35.8). Prescribe valuation exactly1 at p|s modulo s², with <=s residue classes. For the remaining p<=z forbid one residue, dimension1. Same argument; tail and square-divisible errors are one-variable bounds. Rounding cost << X^(1/8+2theta+o(1)). Main Euler product nu_z(s); this includes even s (the single integer need not be odd). Thus (35.8).

Proof of (35.9). In an admissible odd t cell require the opposite n+2 valuation1 at p|t. These give <=t reduced residue classes for prime n modulo t²; every specified residue is nonzero modulo p>2. For e squarefree sieve modulus on the remaining odd p<=z, the excluded residue -2 modulo p is reduced; the GRH prime AP main contributes 1/(p-1) for each such prime, so dimension1 holds uniformly (finite small primes are harmless). Every main term has the appropriate Euler product kappa_z(t). GRH gives an absolute AP error O(sqrt X log^C X) for each reduced class modulo t² e, polynomial in X, also for the slightly clipped I_2. Sum over e<=D, classes<=t and t<=X^theta against |b_G(t)|<=X^o(1). Total error <=X^(1/2+1/8+2theta+o(1))=X^(3/4+o(1)). The sieve main uses int_I dt/log t=(X/L)(1+O(1/L)), whose replacement cost is o(X/L²) by (35.6). Square factors >z and large t tail are handled as in (35.7) by the mixed version of (35.3). This proves (35.9). No simultaneous primality condition is imposed in this calculation.

## 4. The short-factor law factors against the actual one-point measures

For fixed delta, the local comparisons themselves satisfy
    sum_{s,t}|b_F(s)b_G(t)| |rho_z(s,t)-S nu_z(s)nu_z(t)|
        =o_delta(1/L²),
    sum_t |b_G(t)| |kappa_z(t)-S nu_z(t)|=o_delta(1/L).    (35.10)
Proof: choose y=exp(sqrt L). The union of a marked prime<=y in either model costs o_delta at the indicated scale by (35.6), since log y/log z->0. On patterns with all marked primes>y, S_z->S. Compare local mark ratios r_p=(p-1)/(p(p-2)) with 1/p: difference O(1/p²). The excluded shared marks in rho likewise have independent weight 1/p². One may telescope the finite products over p>y; using |b_F b_G|<=N_F N_G 2^(omega(s)+omega(t)), the absolute weighted sum of all local differences, divided by the baseline V², is <= C N_F N_G (log z)^C sum_{p>y}1/p² = o_delta(1), with the remaining Euler factors bounded by Mertens. In detail, each local pair polynomial has three or four choices; the coefficient absolute difference after multiplying by 2 per mark is O(p^-2), and both local total absolute masses <=1+C/p. The product telescoping sum therefore has the displayed polynomial-log bound. The same argument for kappa and nu uses one list. This proves (35.10) without restricting the total product. The low-mark contribution was essential because the fixed small primes give the singular series factor; dropping it without concentration would be invalid.

Combine (35.7)–(35.10) with (35.8) and the one-point absolute norms. Then for EVERY possibly X-dependent complex H_X(s,t) bounded by1, jointly in both marked parts,
    sum_{I_2} B_F(n) B_G(n+2) H_X(s_z(n),s_z(n+2))
      = (S/X) sum_{n,m in I} B_F(n)B_G(m) H_X(s_z(n),s_z(m))
        + O_K(N_F N_G E_delta X/L²)+o_delta(X/L²).       (35.11)
Indeed compare the weighted counting measure to X rho, then to S X nu x nu, then to (S/X) times the product of actual signed one-point measures. The l1 product difference is bounded by the one-point l1 errors times the l1 norms, which are O(N X/L) actual and O(N X/(delta L)) model. Increasing the constant C in E_delta absorbs these losses (or weaken c). The assertion includes nonseparable H, not just product tests or one-sided profiles.

Similarly for every |h_X(t)|<=1,
    sum_{I_2} P(n) B_G(n+2) h_X(s_z(n+2))
       = (S/L) sum_{m in I} B_G(m) h_X(s_z(m))
         + O_K(N_G E_delta X/L²)+o_delta(X/L²),          (35.12)
and reverse. Because all masks are bounded and errors are absolute l1, (35.11),(35.12) remain valid with each B_F replaced by any local function Q(n) w_F(s_z(n)) satisfying |w_F(s)|<=|b_F(s)|. In particular arbitrary sign selections of B_F are allowed. They are not assertions about arbitrary functions of the remaining core n/s_z(n) on BOTH endpoints. This is the new range compared with XXXIV, which gave full one-sided profile laws but only an uncolored opposite divisor sum. No ordinary Elliott or Chowla rate is used.

## 5. Evaluate the negative sign sectors of the true composite-only correlation

Use F_delta from section1, B=B_F, C=B-P. Write B_+=max(B,0), B_-=max(-B,0), C_+=max(C,0), C_-=max(-C,0). At actual primes B=1 and C=0, hence the exact identities
    C_-=B_-,   C_+=B_+-P.                                (35.13)
Both C_+,C_- nonnegative. The negative support occurs only at s_z(n)>1 and Q(n)=1, since on a squarefree z-rough integer B=1. Put m_X=(L/X)sum_I B_- >=0. Since sum B~X/L, sum B_+=(1+m_X+o_delta(1))X/L; m_X<<N_F. These means can also be evaluated via the one-point simplex integrals (34.10) with sign masks; their absolute convergence follows from the exponential count-tail, but explicit numerical evaluation is not needed here.

Use (35.11) for the local sign masks on both endpoints and (35.12) for the P subtraction. Absorb N_F<<delta^-9 and all fixed polynomial factors into
    eta_delta=C delta^-20 exp(-c/delta), which tends to 0 as delta->0.
Then EACH of the three sums has the indicated common main:
    sum C_-(n) C_-(n+2) = (S m_X² + O(eta_delta)+o_delta(1))X/L²,
    sum C_-(n) C_+(n+2) = (S m_X² + O(eta_delta)+o_delta(1))X/L²,
    sum C_+(n) C_-(n+2) = (S m_X² + O(eta_delta)+o_delta(1))X/L².   (35.14)
The middle equality uses sum B_- B_+' minus sum B_- P'; the latter is S m_X X/L² up to the error. The reverse is identical. This is a genuine evaluation of every signed sector with a negative endpoint, not merely an absolute upper bound. In particular
    sum C C' = sum C_+ C_+' - S m_X² X/L²
                + O(eta_delta X/L²)+o_delta(X/L²).
Together with (35.2),
    T(X)= S(1-m_X²) X/L² + sum C_+(n)C_+(n+2)
              + O(eta_delta X/L²)+o_delta(X/L²).         (35.15)

This would finish if m_X<1 by a fixed margin exceeding the error, since the remaining composite-only term is nonnegative. But that specific completion mechanism FAILS in the small-delta regime just proved: B=1 on the squarefree z-rough pool, whose size is >> X/(delta L) uniformly for sufficiently small fixed delta by dimension1 fundamental lemma (level X^1/8) and removal of squares >z. Thus m_X >= c0/delta-1-o_delta(1) for an absolute c0>0. In particular m_X>1 for all sufficiently small fixed delta, independent of the detailed shape of any normalized short F with F(0)=1 and sum B~X/L. The big positive C_+ C_+' term must offset the big negative known main before a positive twin lower bound follows. It cannot be simply dropped. No claim at larger delta where the local-law error is not controlled. This quantifies why direct sign-bound completion does not yet work.

## 6. Exact localization to the rough-rough cell, and a stronger finite statistical obstruction

Let R(n)=Q(n)1_{s_z(n)=1}. On the cell R(n)R(n+2)=1, C(n)C(n+2)=(1-P(n))(1-P(n+2)), so the only remaining core issue there is the number of pairs of rough COMPOSITES. Off the cell, the identity C C'=B B'-P B'-B P'+P P' has P P'=0; every term on this complement is within (35.11),(35.12), since the condition that at least one s_z is nontrivial depends only on the marked pair. For the term P B', a prime has s_z=1, so the complement condition reduces to the other mark being nontrivial. This establishes relative evaluation of the entire composite-only correlation outside the rough-rough cell within O(eta_delta X/L²)+o_delta(X/L²), not a bound for the unresolved rough cell. In fact an exact finite identity is
    C_rough = N00 - M10 - M01 + T,
where N00=sum R R', M10=sum P R', M01=sum R P', and C_rough=sum (R-P)(R'-P'). This follows by expansion and P<=R. By the same sieve at s=t=1 (no weighted mask needed here), at small fixed delta,
    N00=(1+O(e^-c/delta)+o_delta(1)) X S V(z)^2,
    M10,M01=(1+O(e^-c/delta)+o_delta(1)) (X/L) S V(z).
Here the relative errors follow directly from the cell proof: no large-product tails, absolute square-factor and CRT/GRH errors negligible. Mertens V(z)~exp(-EulerGamma)/(delta L). Thus N00>=M10+M01 for all sufficiently small fixed delta, large X. The trivial bound C_rough>=N00-M10-M01 gives only T>=0. A bound beating it by c X/L² is exactly the remaining conditional core-correlation task.

NEW exact recoupling obstruction (not a countermodel of the arithmetic assumptions): keep the ACTUAL pair list {(n,n+2):n in I_2}. All twin pairs belong to the rough-rough squarefree cell. In that cell the count of composite-composite rows is N00-M10-M01+T>=T. Select T distinct such rows; for each twin row (p,q) and a selected composite-composite row (a,b), interchange the right endpoints to obtain (p,b),(a,q). This changes exactly 2T rows, eliminates ALL twin-labelled pairs, and preserves the multiset of actual left endpoints and of actual right endpoints, even conditionally on every cell of the joint small-factor pair and squarefree labels. The joint short-factor table is exactly preserved: swaps occur only in the cell with both s_z=1,Q=1. Hence every local joint statistic in (35.11), all one-sided arithmetic profiles conditional on both small-prime parts, and every P-mixed local statistic in (35.12) are exactly unchanged in this recoupled pair list. This also preserves all original smooth cutoff functions of either endpoint with support<=delta in that cell, since z=(2X)^delta and each is constant F(0) on it. For any bounded pair test |U(n,m)|<=1, the change in its unweighted total is <=4T=O_delta(X/L²)=o(X), by N00 or the ordinary upper sieve. This includes all fixed bounded multiplicative pair tests on this dyadic gap2 pair list at the ordinary o(X) error scale. It does not preserve the relation m=n+2, nor produce a coherent alternative number-theoretic world across all affine forms. The obstruction is strictly statistical: even the new joint local law plus the complete conditional one-sided marginals and ordinary bounded pair-test accuracy leave the rare rough cell unresolved. A two-sided residual-core arithmetic estimate at relative accuracy is still needed.

This also explains the Green64 scope in the current reduction. Off the rough-rough cell the actual small-factor marks are now handled jointly without using Green64, to the controllably small error. The unhandled cell has no prime <=z to use as a marked reserve; composite members do have actual factors >z, but no established exchange that preserves qb-pa=2 and controls both core labels at the requisite scale. Lane XXXI zero-trailing issue is not automatically removed by the composite-only identity. No inference from ordinary fixed-form Elliott/Chowla to a relative rare-core law, and no application of consecutive Dickman to such a gap2-conditioned population. No extra conjecture. Conditional twin infinitude remains unproved.

## 7. Executed finite audit and persistence

[short-factor-pair-audit.mjs](https://github.com/tara-sooo/A166944-Lean/blob/a0548c7d4a917d29cb4b05a9bea4976f2f09c8d0/research/grh-prime-leaves/short-factor-pair-audit.mjs), commit a0548c7d4a917d29cb4b05a9bea4976f2f09c8d0, blob 6ab7a87a132989ad1606f51050ee851b7f19fcbc; exact readback. Run node research/grh-prime-leaves/short-factor-pair-audit.mjs. Executed audit() and synthetic() in chat ECMAScript (not Node/Lean). Full CRT modulus 44100 for primes2,3,5,7, 16 one-point and16 prime-relative cells,256 pair cells including incompatible ones,35 exact BigInt singular-factor ratio identities. n<=360002 and slabs X=10k,50k,150k, delta=.21 (NOT the asymptotic sufficiently-small choice): 127658 squarefree frozen local divisor identities,127658 support checks; three exact-to-float-tolerance covariance/sign/rough-cell decompositions. At these tiny finite scales the particular normalized weight has no negative values in those slabs (not an asymptotic fact); added 121 exact BigInt rational log partitions with 63 negative and58 positive cases, including all tiny two-small-factor examples. Actual rough-cell recouplings: 137+519+1293=1949 swaps, preserved both endpoint multisets exactly, removed all prime-prime rows in each cell. These tests check finite algebra and support, not the analytic law, its asymptotic constants, or the original twin problem. Only research/min-grh-prime-leaves changed. No novelty or Lean verification claim.
