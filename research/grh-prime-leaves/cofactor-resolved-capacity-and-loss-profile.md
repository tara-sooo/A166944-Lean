# GRH lane XIII — cofactor-resolved capacities, uniform strip loss, and the height profile
2026-12-01 JST. Paper derivations, not Lean checked, no claim of novelty or proof of twin infinitude. Continues lane XII (5a4963620b260b42983ba0f32cc17b0b28ef82e4), lane VIII's uniform low barriers (9534791c0946f2330606003328e69e4cb2a7ba06), and Astra's square-root trial strip. Refines the previous marked-cut tradeoff by sieving the large prime factors themselves after fixing their cofactors. The capacity and height-profile lemmas below use elementary upper sieves and Mertens; GRH enters through the earlier adaptive prime-tag generation and initial mean. No additional conjecture, no change to unconditional branches.

## 1. Setup and cofactor-resolved double-mark capacity
Let L=log X, l=log L, Y=sqrt(2X+1). Let T=X^a for fixed 1/2<a<1, or T=Y times a positive growing polylogarithmic factor. Write K=ceil((3T+1)/Y). For large X, 5<K<Y, 3T<2X, and T/K^2 has a fixed positive power of T as a lower bound (with exponent depending on a in the fixed-power case). Cuts t range over [T,2T]; use positive forest, with twin-to-zero edges removed. Any non-twin crossing edge has source b in [T,3T], since b-t <=d(q)<=sqrt(b+1)+1. Length at most q+1. A side is marked if b+/-1 has a prime factor >Y. Such a prime is unique and occurs once since b<=2X. A double-marked non-twin source can be written
    b-1=m Q_-, b+1=n Q_+, Q_-,Q_+>Y prime,
    1<=m,n<=K, gcd(mn,6)=gcd(m,n)=1, (m,n)!=(1,1).
Its least label is q=P^-(mn), since m,n<Y. Put f(m)=prod_{r|m,r>=5}(1+2/r), with f(1)=1.

For fixed compatible m,n, the pin b=1 mod m, b=-1 mod n, b=0 mod6 is one AP modulo 6mn. In its free variable j the quotients are two linear forms
    Q_-=a+6n j, Q_+=c+6m j, 6n c-6m a=12.
For r>=5 not dividing mn these forbid two distinct residues for primality. At r|mn exactly one of the forms is constant nonzero mod r and the other forbids one residue. Thus the singular factor relative to the two independent exclusions is <=prod_{r|mn}(1-1/r)/(1-2/r)<=f(m)f(n). Sieve both prime forms through T^kappa for sufficiently small fixed kappa (depending on a when fixed), at level T^eta for sufficiently small fixed eta with eta<log(T/K^2)/log T. This is the ordinary dimension-two upper fundamental lemma, with error O(T^eta log^C T) absorbed by free length >=c T/K^2 even with log^-2 T. The prime factors >Y exceed T^kappa. Uniform upper bound for the number of such b:
    << T f(m) f(n)/(mn (log T)^2).                      (1)
No primality correlation lower bound is used.

Let J_D(t) count all double-marked non-twin crossing edges, with or without tags. The integral is <=sum of their lengths. From (1),
    <J_D> := (1/T) integral_T^{2T} J_D(t) dt
       << 1/(log T)^2 * sum_{m,n} (P^-(mn)+1) f(m)f(n)/(mn).
For any prime q>=5 the harmonic rough-cofactor sum obeys
    R_q(K)=sum_{m<=K, P^-(m)>=q} f(m)/m
       <= prod_{q<=r<=K prime} (1+(1+2/r)/(r-1))
       << log(2K)/log q                              (2)
(including m=1, P^-(1)=infinity); Euler product differs from Mertens by a uniformly convergent factor. One cofactor contains q; write it qh and use f(qh)<=f(q)f(h), (q+1)/q<=2. Summing over its two possible sides and dropping coprimality restrictions for an upper bound gives
    sum <= C sum_{5<=q<=K prime} (log(2K)/log q)^2
        << K/log(2K).
Split at sqrt K; small q contribute O(sqrt K log^2 K), large q give O(pi(K)). Hence
    <J_D> << K/(log(2K)(log T)^2).                    (3)
This improves lane XII's K/log^3 K by (log T/log K)^2, especially when K is polylogarithmic.

If both cofactors >1 (both sides composite), call the crossing count J_CC. For q<=sqrt K the same crude bound is O(sqrt K log^2 K), negligible compared to K/log^2 K. For q>sqrt K both q-rough cofactors >1 must be primes, one q and the other r>=q; f is bounded. The weighted sum is <=C sum_{sqrt K<q<=r<=K, primes}1/r <= C sum_{sqrt K<r<=K,prime}pi(r)/r << K/log^2 K. Thus
    <J_CC> << K/(log^2(2K)(log T)^2).                 (4)
The unweighted number of double-marked non-twin sources in [T,3T] is at most
    << T (log(2K))^2/(log T)^2                       (5)
by (1) and (2) with q=5.

## 2. Capacity of any composite large-factor side
Let J_C(t) count non-twin crossing edges with at least one side marked but composite. Fix the marked side sign (factor 2), write that side m Q with 1<m<=K and Q>Y prime. The actual least label q<=P^-(m)<=K. All factors of m are >=q. There are two cases.

(a) q|m. The opposite neighbor is mQ+2 or mQ-2, required to be rough below q. Write m=qh. Sieve Q for primality through T^kappa and the opposite form through min(q/2,T^kappa), on the compatible residue class modulo 6 of Q. Distinct roots at r>=5 outside m, one at r|m. The upper sieve gives
    #sources for m,q << T f(m)/(m log T log q).
(b) q does not divide m. Then the opposite side is divisible by q, giving a single reduced Q residue modulo q, with free interval length >>T/(mq)>=T/K^2. Sieve the same forms, omitting the forced prime q (already above strict cutoff q/2 for the opposite form, and its primality constraint has bounded factor). Upper bound
    << T f(m)/(mq log T log q).
In both cases the mixed sieve has dimension <=2, level T^eta and remainder absorbed uniformly as in (1). For fixed q the cutoff min(q/2,T^kappa) has logarithm comparable to log q, even for fixed a and large K; small q are absorbed in constants. At 2,3 the lattice and cofactor coprimality handle the residues, and all other collision factors are f(m).

Multiply by edge length <=q+1. In (a) write m=qh, in (b) keep m, then sum rough cofactors using (2). The resulting weighted sum divided by T is
    <J_C> << (1/log T) sum_{q<=K prime} log(2K)/(log q)^2
          << K/(log T log^2(2K)).                    (6)
Indeed q>sqrt K contributes at most O(pi(K)/log K), small q negligible. The unweighted number of non-twin sources in [T,3T] with a composite mark is bounded by
    << T log(2K)/log T                              (7)
by the one-form prime upper sieve for Q in the interval of length T/m, then sum 1/m (or f(m)/m). Equations (3)-(7) are uniform for the stated T regimes; constants can depend on a in the fixed-power case. They count actual source vertices, not paths or prime tag masses.

## 3. Consequences for all tag weights: clean cuts and unavoidable loss
Let T=Y L^2 sqrt(l). Then K as order L^2 sqrt(l), log K as order l, log T as order L, so (3) gives <J_D><<1/sqrt(l)=o(1), while (4) gives O(l^-3/2). Since J_D(t) is a nonnegative integer, outside a set of cuts of relative measure o(1), J_D(t)=0 EXACTLY. This holds for the entire positive forest regardless of occupied edges or any weight concentration. It is not a probabilistic upper bound on a single tag.

Use lane XII's completed actual fixed-7 leaf population, N=(1-o(1))N0, terminal S_k=X-height and E H_tot(S_k)=1+o(1), with H(n)=L^-1 sum_{p>Y,p|n}log p, H_tot(s)=H(s-1)+H(s+1). Let p_X denote its actual large-record probability, E_t crossing event, L_t=E[1_Et(H_tot(S_k)-H_tot(b_t))]. On each clean cut H_tot(b_t)<=A_T=log(3T+1)/L=1/2+o(1). Every failure crosses the cut, so Pr(E_t^c)<=p_X (root smaller prime<=Y is below T). Also H_tot(S_k)<=2+O(1/L). Thus for every clean cut
    L_t >= 1-A_T-(2-A_T+O(1/L))p_X-o(1).
Indeed E[1_Et H_initial]>=E H_initial-(2+o)Pr(E_t^c), and E[1_Et H_cut]<=A_T Pr(E_t). On exceptional cuts |L_t|<=2+o, so
    <L_t> >= 1/2-(3/2)p_X-o(1).                     (8)
Under finite twins (8) is forced by capacity alone, with no energy term, even for almost-every individual cut at this larger height. In lane XII language the small-loss alternative at this band is impossible if p_X=o(1), even if all ancestors coalesce on a single edge: there are no such double-marked edges on most cuts. This is a stronger necessary loss, NOT an upper loss bound or contradiction.

At the lower band T'=Y L l, K'=as order L l, (6) gives <J_C><<1/l=o(1). Hence on 1-o(1) of cuts in [T',2T'] NO non-twin crossing edge has a composite marked side. For all their edge sources, a mark is equivalent to that neighbor being prime (b-1>Y). Define
    A(t)=N^-1 sum_{e crossing t} mass(e) (1_{b_e-1 prime}+1_{b_e+1 prime}).
At most one prime per non-twin source, so 0<=A(t)<=1. Uniform in all nonnegative tag masses with total <=N at the cut,
    < E[1_Et H_tot(b_t)] > = (1/2) <A(t)> + o(1).    (9)
On good cuts the weights log(b_e+/-1)/L=1/2+o(1); bad-cut integrals are bounded by total normalized mass times o(1). Under finite twins, <L_t>=1-(1/2)<A(t)>+o(1). This replaces the composite-large-factor proxy by genuine one-sided primality in a spatially averaged current for actual tags, without any assumption of mixing. It does not give a lower bound on A or on the twin rate. Small loss at this band cannot be justified by the early large-factor mean alone.

## 4. Uniform macro-strip consequence for every descending path
Let U=c l (log l)^2 for sufficiently small fixed c>0, and use lane VIII's all-interval barrier theorem: every consecutive <=U low run has length <=R_U=exp(C U/log^2 U)<=L^0.5, choosing c sufficiently small. Define each macro step as one firing q>U followed by all consecutive <=U firings; if root reached at positive height it stops there. On any path traversing the whole strip [T,2T] and not firing a twin-to-zero edge there, the macro steps intersecting the strip have positive non-twin high source b<=3T and length <=sqrt(3T+1)+1+R_U. The source bound follows from b-(sqrt(b+1)+1+R_U)>2T for b>3T. The initial low run, if any, has length <=R_U. Every macro source in the strip-crossing path is distinct by strict descent.

For T=Y L^2 sqrt(l), the sum of the physical lengths of ALL macros with double-marked non-twin sources b in [T,3T] is bounded above by
    sum_b(d(q(b))+R_U)
       << T [ K/(log(2K)(log T)^2)
                    + R_U (log(2K))^2/(log T)^2 ] = o(T).
Here the d(q) sum is precisely the full-source weighted estimate of section 1, not just a cut-intersection bound; the count uses (5). This accounts for the entire low repair of each macro, even if its marks change later. Consequently any true path traversing this strip (in particular every failed tag) must cover (1-o(1))T of its descent there by macros whose high sources have AT MOST ONE marked side. It therefore visits at least
    >> sqrt T as order X^(1/4) L l^(1/4)
distinct such high sources, each of which has both neighbors free of primes <=U. The statement is deterministic and simultaneous over all paths, including paths which have already merged. The count includes possibly one high source just above 2T; all counted macros intersect the strip. It gives more than Astra's original sqrt(Y log X) order of visits, but with a much weaker roughness threshold U and without the implication that double marks would be twins. These are predominantly non-double-marked visits, not a larger set of verified twin-primality trials.

For the lower band T'=Y L l the same argument with (6),(7) gives total length of macros with any composite-marked source <=
    C T' [ K'/(log T' log^2(2K')) + R_U log(2K')/log T'] = o(T').
Thus every traversing path visits >>sqrt(T') high sources without a composite mark, covering (1-o(1)) of its descent in macros of that kind. Each of these sources has either no marked side or exactly one actual prime neighbor, or (if a root is used instead of a crossing non-twin step) is a twin. For a path crossing the strip all these sources are non-twins. This localizes the distinction between large factors and primality for the actual path's distance-weighted occupation; it does not control the prime-free versus one-prime frequency.

## 5. The natural height profile and a limitation of the transport strategy
The constant 1/2 marginal in lanes XI-XII concerns n at HEIGHT X, with Y fixed at sqrt(2X+1). It is not the natural arithmetic average at lower heights. There is an elementary unconditional benchmark. For s uniform on multiples of 6 in [T,2T], T>=Y, 3T<=2X,
    E H(s+/-1) = log(T/Y)/L + O(1/L).                (10)
Proof: log(s+/-1)=log T+O(1). For each prime r>=5, r<=Y, divisibility of s+/-1 selects one residue on the 6-lattice, with frequency 1/r+O(1/T). Mertens' log-weighted prime sum gives sum_{r<=Y}log r/r=log Y+O(1), and total rounding contribution O(theta(Y)/T)=O(1). Additional prime powers of r<=Y contribute O(1) in mean, since sum_{r,j>=2}log r/r^j converges and the weighted counting error for all powers <=2T+1 is O(sqrt T log^2 T)/T=o(1). Primes 2,3 never divide. Subtract the small-factor log from log(s+/-1), since primes>Y occur at most once. In particular at either polylogarithmic band, the unweighted two-sided mean tends to zero, not 1.

Even restricting the benchmark to uniform rough vertices, let U grow polylogarithmically in X (including U=(log X)/10 or U of section 4). By ordinary dimension-two sieve with polynomial level and log(level)/log U->infinity, there are as order T/log^2 U such vertices with both neighbors free of primes <=U. For a marked side write s+e=m Q, m<=K, P^-(m)>U (or m=1). Sieve Q prime and opposite neighbor rough through U, as in section 2 (no least-label pin). Count <= C T f(m)/(m log T log U) per m. Summing m with (2) at cutoff U, or just m=1 if U>K, gives
    Pr_uniform rough(mark on either specified side)
       << (log(2U)+log(2K))/log T.                  (11)
This tends to zero at polylogarithmic T/Y and U. For the original Astra strip where U>K, a mark does mean primality; its marginal is still small in the uniform rough benchmark. The number of visits per path can be large, but the weighted simultaneous rare event is not supplied by (11). These benchmark estimates do NOT describe actual occupied vertices with inherited prime-origin weights. They show that a transfer/mixing argument toward ordinary uniform (even rough) vertices would not imply preservation of the fixed-Y mean all the way down. The appropriate comparison must retain the height-dependent drift and/or actual absorption at large roots. In particular one cannot simply iterate the early 1/2 law over macroscopic descent. This is a reason to redirect the proposed global conservation proof toward the visit-weighted rare-event numerator or a genuine upper on basin concentration with root absorption, rather than treating a small signed loss as a generic consequence of GRH.

## 6. Relation to conditional twin goal
GRH and lane XII supply the actual high-origin population with adaptive early o(1) signed drift. Equations (8),(9) and the uniform macro coverage force a loss later on failed paths. Both are compatible with finite twins. The previous energy-versus-loss dichotomy in the enlarged lower band has now been strengthened to a direct loss obligation, so a mere upper on marked merger energy there is insufficient. To obtain the desired contradiction one must control the actual absorption probability, for example Astra's r_X on trial vertices in the original strip (with U sufficient to force a large mark to be prime), or an actual loss upper contradicting (8). The new capacity estimates remove composite nuisances on most spatial cuts and for most traversed distance; they do not imply a positive weighted simultaneous primality rate at actual trial visits. No proof of GRH=>twins is claimed. No new external literature search; the fixed-dimensional upper fundamental lemma and Mertens used here are the same sourced analytic inputs as lanes I,V,XI,XII, e.g. Kevin Ford, Sieve Methods Spring 2023, Thm3.6, https://ford126.web.illinois.edu/sieve2023.pdf . GRH used through lane XII, not to assume any two-prime lower bound.

## 7. Reproducibility
[cofactor-cut-capacity-audit.mjs](cofactor-cut-capacity-audit.mjs), commit 701f0a648bc846c2c0c87e51d432a0bd5eade939, blob 0e896bc31e9d1ab43ccf0adb669c17185f985913, exact remote content readback. Run node research/grh-prime-leaves/cofactor-cut-capacity-audit.mjs. Executed source in chat ECMAScript runtime, not Node/Lean. An initial draft used Object.entries on a Map and failed its macro-sum assertion; fixed to Array.from(groups.entries()), reran the entire source successfully before committing. X=300k,1M,3M (finite T/Y=20,50,80; U=7,11,13). 32283 actual double-marked cofactor/label checks and determinant checks each; 290547 local affine-root count checks; 73149 composite-side label/pin checks; 148950 clean-cut edge incidences verifying mark iff prime; 94058 exact log decompositions; macro length and cofactor aggregate inequalities. Exhaustive harmonic majorant checks on 92164 coprime cofactor pairs at K=100,300,900. All final checks pass. Finite sample clean-cut fractions need not be near one; asymptotic regimes, sieve bounds and failed-path macro count are paper deductions, not verified by finite tests. No Lean check.
