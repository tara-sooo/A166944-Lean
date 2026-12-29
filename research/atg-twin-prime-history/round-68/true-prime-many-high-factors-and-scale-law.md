# R68: many high factors and a log-log scale law on the full true-prime-neighbor cohort

We retain the original full #011 carrier, not its relaxed low-pin model. We prove positive supply of arbitrarily many fixed-power prime factors of the actual composite neighbor, then a growing-count normal-order law at subpower scales. The argument uses positive upper sieves and conservation of logarithmic factor mass. It does not estimate any prime-pair main. A genuine hard-power phase proxy is positive on a selected real factorization with BOTH factors composite, which is distinguished from the near-birth prime-complement assertion.

## 1. The actual cohort and uniform elementary inputs

As in R67 let P=2u+1 be the true prime and N=2u+3 its tested neighbor (the reverse fixed shift works as well). Keep the full a_x=A(u)Psi(u/x), fixed admissible class C, and a fixed sufficiently large logarithmic roughness w=L^Aw on N. Put

    L=log x, H=log L, V(w)=prod_(p<=w)(1-1/p),
    X_A=sum a_x, S=X_A/(phi(C)L^2),
    dmu=a_x 1_C 1_(P prime) I_w(N), B=sum dmu.

The previous true-prime/logrough extraction and its upper yield

    B asy S L V(w),   X_A asy x H_Q H_P/L.              (1)

The extraction is the prior #011/R44-R45 paper-level input, not independently asserted for a power-rough neighbor. All conclusions below normalize by B on these SAME real rows. Constants for fixed class and geometry are allowed.

There is a fixed a0>0 such that uniformly for every integer d<=x^a0 supported on primes above w,

    mu(d|N) << B/d.                                    (2)

This is the R62 real pin bound (2), with its two shifted labels interchanged, also the R45 positive designated-slot proof. For clarity it does not require d squarefree or a fixed number of factors: fix every original ordinary/group slot but the designated highest ordinary prime r, so u=V0 r. If d meets V0 the assignment is empty, because N=3 mod such a prime, all prime factors of d exceeding 3. Otherwise the congruence 2V0 r=-3 mod d gives one reduced residue of r modulo d (and the fixed class). The free ordinary-slot interval remains polynomial long uniformly since a0 is small. The three sieve roots r=0, P=0 and N=0 are distinct at good primes; the first two are tested to a small fixed power and the last to w. Dropped roots at primes of d,V0 cost bounded local correction uniformly, since their factors exceed w or L^20. The positive slot and harmonic sum gives (2); no multiplicative main term for d is used.

In particular the nonsquarefree N rows have mu-mass o(B). For q>w with q^2<=x^a0 use (2) and sum q^-2. For the other q^2|N, q>x^(a0/2), the raw count of multiples of q^2 in the physical interval is O(x^(1-a0/2)+sqrt x), including the integer rounding. The original a_x is bounded by a fixed power of L and B>=x/L^C, so their mass is o(B). We work on squarefree rows where needed, dropping their complement once. Statements about Omega including multiplicity in probability then follow from this deletion.

For w<T<=x^a0 let

    M_T(N)=sum_(w<q<=T, q|N) log q.

By (2) and the ordinary reciprocal-log prime sum,

    sum dmu M_T(N) << B log T.                         (3)

The constant is independent of T. Hence this also applies to moving subpower T that remain below the fixed pin margin. On the squarefree cohort M_T is the entire log of the actual product of primes up to T.

## 2. The uniform free-largest-factor upper

We need a stronger upper than (2) when all but one of the actual factors have been fixed and their product D is HUGE. Here D is a multiplier in a linear form, not the modulus of a prime AP.

First let k>=2 be fixed. More generally we prove the following uniformly for 2<=k<=C_0 H with any fixed C_0. For a fixed integer D supported on primes >w, consider genuine prime r and N=Dr on the physical x-dyad, with r at least exp(L/(2k)). Assume the class is compatible (otherwise count zero). Then

    sum_(N=Dr, r prime) a_x 1_C 1_(P prime)
                 << k^C S/D,                          (4)

with a fixed C independent of k,D and x in this range. We need the actual free interval of r of length comparable to Y=x/D>=exp(L/(3k)), up to fixed endpoint constants; a shorter intersecting interval can be enlarged by positivity.

We spell out the uniformity of the micro assignment imported in R64. Primary #011 source commit 0364b3e06d1c3b91010358658966a9ae79491f15, build/sections/04-weights.tex and 07-extraction.tex, equations wt:geometry, wt:band-masses and ex:micro-choice through ex:positive-majorant. The original bands have log centers proportional to 2^(-i)L, V_{Q,i} uniformly bounded above and below by fixed positive constants. Choose the micro starting index i0=i0(k) so that 2^(-i0) is comparable to c/k, with a sufficiently small FIXED c depending only on the original geometry. Choose the actual cutoff theta in the corresponding ordinary band gap, so theta asy c'/k and constants can be made as small as required below. Keep the ordinary micro tuples and one genuine mark from every group, exactly as in the original assignment lemma. For every assignment,

    log D1 <= C_g 2^(-i0)L + O(H L^(2/5)) <= L/(100k)

after choosing c small and x large. The term O(H L^(2/5)) is the full group-mark product; it is o(L/k) even for k<=C_0 H. All group primes lie below x^theta, and i0=O(log(k+1)) is far below the final ordinary band index. The band-gap argument for the mask is exact: all supported non-group primes up to x^theta are micro factors, and the same independent group damping mask recovers W_1(u). Dropping the original macro tuple factors and parity is valid only for this positive upper. The reciprocal assignment identity gives exactly

    sum_a lambda_a/D1 = H_Q^mic,
    H_Q^mic/H_Q = prod_(i<i0) r0! / V_{Q,i}^r0
                         <= C_1^i0 <= (k+1)^C.

Thus the cost of the omitted number O(log k) of macro bands is polynomial in k, not an arbitrary fixed parameter loss. Also sum lambda_a<=exp(L/(100k)) (k+1)^C H_Q. The uniform mask expectation remains <=H_P. All these bounds follow directly from the original finite assignment identity; we have not extended its graph or Type II theorem to growing parameters.

On the physical row N=Dr=2u+3 the actual assignment D1|u implies Dr=3 mod D1. Necessarily gcd(D,D1)=1, since primes in D1 exceed 3; otherwise the assignment contributes zero. The r class is thus a single unit class modulo D1 (and a compatible fixed class). At each good prime l>=5 outside D,D1 and the fixed class, the upper-sieve roots are r=0, Dr=2 (P prime) and Dr=3 (banned u). They are three distinct roots. At l|D the latter two are automatically avoided and dropping their tests is valid. The product correction is uniformly bounded:

    sum_(l|D)1/l
       <= sum_(w<l<=L)1/l + O(log D/(L log L)) = O_Aw(1),

since D<=O(x); the first sum is empty if w>L. D1 has factors >=L^20 and its corresponding correction is even smaller. Fixed class factors are harmless. The mask's allowed-group correction is exactly the original product whose expectation is <=H_P.

Take the same cutoff z=x^theta, with theta asy c'/k so small that 10 theta L <= L/(100k), and impose r,P primality to this cutoff and the exact banned-u mask. Both actual primes are larger than z in the required free interval. The density bounds (at most 3/l, bounded away from one after omitting 2,3) are absolute, independent of k: there is only ONE free variable and three roots. The imported #011 fixed-depth h=2 upper block polynomial therefore has uniform constants and level z^10. In the true r AP, each joint root class modulo a squarefree test t<=z^10 has an O(1) interval rounding and at most 3^omega(t) classes. The total rounded error for this assignment is O(z^10 L^C), uniform in the mask. Multiplying by sum lambda_a and using the above exponent margins, its total over assignments is

    << (k+1)^C H_Q L^C exp(L/(50k))
       << Y H_Q exp(-c_2 L/k)

for sufficiently large x uniformly in 2<=k<=C_0 H. The remaining positive Euler product is O(V(z)^3) times the correction and allowed-group factors already described. Since log z asy L/k tends to infinity uniformly, Mertens gives V(z)^3 << (k/L)^3. The positive main is

    << Y (k+1)^C H_Q H_P (k/L)^3
     << (k+1)^C X_A/(D L^2),

by (1), absorbing the fixed class scale and increasing C. The exponential rounding can be absorbed uniformly in this upper. We thus obtain (4) including growing k. Critically, although fixing D can mean D is nearly x, its size does NOT enter the free r CRT modulus. Only D1 and the small upper-sieve test product do. No claim of a relative GRH prime AP estimate, or a two-prime main in r, is made.

## 3. Fixed-power many-factor positive supply

Fix any integer k>=2. Choose a small fixed beta>0 after k, below the pin margin a0, and take epsilon=sqrt(beta). On squarefree N, (3) shows that the actual mass with log of its product of primes <=x^beta greater than epsilon L costs at most O(beta/epsilon)B. On the remaining rows write a for this entire low product, so a<=x^epsilon and P^-(a)>w (a=1 permitted). If fewer than k distinct prime factors of N exceed x^beta, there must be at least one (since N asy x and a<=x^epsilon). Let l<=k-1 be their number, r their unique largest prime, and p_1,...,p_(l-1) the other high primes, WITHOUT order. Then

    N=a r p_1...p_(l-1),
    r>= (N/a)^(1/l) >= exp(L/(2k))

for sufficiently large x. Fix D=a p_1...p_(l-1), and apply the actual free-r prime-neighbor upper (4). Dropping the remaining restrictions gives a positive upper. By the ordinary rough harmonic estimate,

    sum_(a<=x^epsilon, P^-(a)>w)1/a
                      << 1+epsilon L V(w).            (5)

This estimate is uniform also for moving epsilon below: for t>=w, upper sieve to min(w,t^c) with fixed small c gives O(t/log w) for w-rough numbers; integrate by partial summation and separate a=1. For the other high primes use their elementary symmetric reciprocal sums, bounded by A^r/r!, where

    A=sum_(x^beta<q<=C x)1/q <= log(1/beta)+O(1).

The sum over all bad l is therefore at most

    k^C S (1+epsilon L V(w)) sum_(r=0..k-2) A^r/r!.    (6)

The factorial follows from the DISTINCT unordered prime choices; squarefree N was retained. No independence of the factors was used. If one instead includes repeated or ordered choices for a rougher upper, the weaker A^r is sufficient at fixed k.

Divide by B asy S L V(w). The removed fraction is bounded by

    O(beta/epsilon)
      + O_k((epsilon+1/(L V(w))) (1+log(1/beta))^(k-2))
      + o(1).                                          (7)

First fix k, then take beta small, epsilon=sqrt(beta), then let x tend to infinity. The entire right hand side can be made arbitrarily small. We have thus proved that, on the actual unchanged full A and genuine Pprime N logrough cohort, an arbitrarily large fixed fraction of the mass contains AT LEAST k distinct genuine prime factors of N exceeding x^beta, with low product <=x^sqrt(beta). This strengthens the earlier R62 single compact largest-factor supply. There is no condition about the unknown terminal set. The proof does not say those k factors are equal-height, or that retaining only their product leaves a prime companion.

In particular, for fixed j>=2 take k=j+2 in this positive result. On each surviving actual row choose the j largest high prime factors as m, and put n=N/m. Both m and n are genuinely composite, and both have polynomial height with a fixed margin (n includes at least two more high factors). We have

    J(m)=I_(x^beta)(m) 1_(Omega(m)=1 mod (j-1))=1.

The ordinary full-cell prime/J ratio c_J is bounded below by a positive constant depending on beta,j: the numerator has order cell length/L by PNT, while the denominator is bounded above by the ordinary x^beta-rough upper O_beta(cell length/L) (use a fixed smaller cutoff on a full log cell if necessary). Thus c_J J has actual positive mass >> B on this selected genuine factorization, and at least one compact factor dyad has mass >> B/L. Since m is composite, its actual ordinary centered coefficient I_pr(m)-c_J J(m) is NEGATIVE there. This strengthens the R62 positive Wrough composite model block to a true fixed-power phase-rough block with both components composite. Selection of the largest j factors depends on the whole factorization: it is not justified to treat it as an arbitrary independent companion in a signed Type II theorem.

Most importantly, this is NOT the near-birth phase proxy of R67 unless the j selected exponents happen to be close to their common mean to the required precision. Neither that balancing nor a true prime n (nor the hard retained exact-low d of R52) is forced by this argument. In fact n here is definitely composite. No conjectured model comparison is used for this broad positive carrier.

## 4. Growing count: actual high-factor normal order

Let now 0<kappa<1 be fixed, and use a moving beta=L^(-kappa). The threshold x^beta=exp(L^(1-kappa)) is SUBPOWER, not a fixed positive power of x. Put epsilon=beta H^2. Equation (3) controls the low log mass on a fraction 1-O(H^-2), and (5) is still uniform, since its proof used only the fixed w and interval endpoints. We can use (4) at k up to a fixed multiple of H; this is precisely why its variable-micro proof was needed.

Fix any 0<nu<kappa, and let k=floor((kappa-nu)H). In (6),

    A=sum_(x^beta<q<=C x)1/q = kappa H+O(1),
    sum_(r<=k-2) A^r/r! <= exp((kappa-nu)
            (1+log(kappa/(kappa-nu))) H + o(H)).

Indeed A^r/r! increases up to r=k for large x, and use r!>=(r/e)^r. The displayed exponent coefficient is STRICTLY below kappa, since y(1+log(kappa/y))<kappa for 0<y<kappa. The polynomial in k from (4) only contributes exp(o(H)); epsilon=L^(-kappa)H^2=exp(-kappa H+o(H)); also 1/(L V(w))=exp(-H+o(H)). Hence the fraction in (6) tends to zero. Together with (3) this proves, in mu/B probability,

    # {q|N: q>exp(L^(1-kappa))} >= (kappa-nu) H
                         with probability 1-o(1).     (8)

We give the matching upper, which uses only the original uniform small-pin upper (2). Set T=x^(a0/(2H)). Between T and x^a0 the reciprocal prime sum is O(log H), hence the expected count there is O(log H) by (2), and its count is o(H) in probability by Markov. The number beyond x^a0 is deterministically O(1) on the physical interval. For the remaining high primes

    R={exp(L^(1-kappa))<q<=T},

let Z count their actual distinct divisors of N. Their reciprocal mass is A_R=kappa H+O(log H). Choose r=floor(c H) with any sufficiently small fixed c>0 (c<=1), and count distinct unordered r-subsets. Each resulting genuine squarefree d has d<=T^r<=x^(a0/2), and its primes are above w. Therefore the uniformity of (2) permits

    E_(mu/B) binom(Z,r) <= C A_R^r/r!.

For a fixed nu>0 take c<min(1,nu/4). On Z>=(kappa+nu)H (round endpoints harmlessly), division by the binomial coefficient yields

    Pr(Z>=(kappa+nu)H)
       <= C A_R^r / ( ((kappa+nu)H-r+O(1))^r )
       = o(1).

Combining with the o(H) count above T (replace nu by a smaller fixed tolerance) gives the matching upper of (8). For the upper of the TOTAL count the identical argument starts the set R at w rather than exp(L^(1-kappa)), and uses A_R<=H+O(log H). For its lower choose any fixed kappa arbitrarily close to one and use (8). Nonsquarefree rows have already negligible mass, so multiplicities do not change the probability conclusion. We have proved

    # {q|N: q>exp(L^(1-kappa))} / log log x -> kappa,
    Omega(N)/log log x -> 1,

in probability on the actual true Pprime full A logrough cohort. For each parameter kappa the x-limit is taken with it fixed. This is an actual log-log factor scale law. By applying the finite set of tail tests at mesh points, their union bound and monotonicity give weak convergence in probability of

    (1/H) sum_(q|N) delta_(log log q/H)

to uniform Lebesgue measure on [0,1]. Its total mass tends to one, the endpoints obey the stated threshold bounds, and the finite mesh approximates continuous tests. Nothing here proves an ordinary Poisson-Dirichlet law for log q/L, a Gaussian fluctuation law, or a positive lower at the rare fixed-count near-birth scale. The fixed-power result of section 3 and the subpower growing counts are distinct statements.

## 5. Why the standard switching inputs do not fill the rare gap

The fixed-count complementary prime or phase-near-birth event in R67 is a RARE subpopulation of this genuine cohort. The absolute positive estimates above say nothing about its mass at S = B/(L V(w)) scale. One cannot transfer the normal order into a lower on a rare count.

We checked the primary original #011 weights section and the free slot described there. The ordinary part of a supported u has exactly r0 prime slots per band, the group part only the designated primes, and the original odd group parity restriction. There is NO unconstrained integer factor to substitute for a remaining actual prime slot. After fixing other slots, the free ordinary prime r and P=2V0 r+1 are simultaneous prime forms even before the second neighbor constraint. The individual GRH AP theorem for one form gives no lower for their joint primality. Our proof of (4) deliberately uses only an upper on this lattice.

Hughes arXiv:2612.15815v1 Thm12 and Thm36 retain a fixed K0 of marked subpower prime bands with log upper size L^vartheta, vartheta<1/2; Lemma14 gives the exact first-mark partition on their occupied rows. In the compact near-birth factorization with all factors polynomial, none of those bands is occupied. The paper's prime-cofactor consequence gives P=ah-2 with true prime h and a an actual subpower marked product of K0 primes, not the unmarked polynomial complementary factor, and not an extra simultaneous full A(u) condition. Its ordinary shifted prime tag extension R55 has the precise near-full product boundary already identified in R67 §4: pinning ALL such factors exhausts N, outside that range, while proper factor pins do not certify the last cofactor.

For an independent primary modern switching check, Matomäki and Zúñiga-Alterman, *Weighted sieves with switching*, arXiv:2405.19063, journal https://www.cambridge.org/core/journals/mathematical-proceedings-of-the-cambridge-philosophical-society/article/weighted-sieves-with-switching/986429394BA969687D48224E177E2F1C, Definition 2.4, Assumption 3.1 and Theorem 3.2. Their positive P3 theorem at level .267 requires both an original level of distribution on the prime-coordinate-conditioned sequence (A1) and a switched level on the multi-prime-product coordinate (A4), with a calibrated switched main size (A5). Definition 2.4 sums absolute squarefree-modulus errors to x^theta with normalized log^-100 remainder. On the present full a_x 1_(P prime) source, the positive uniform (2) gives upper envelopes but NO matching original positive-power level. An upper bound with the fixed multiplier as in (4) also does not supply the switched main calibration. The theorem cannot simply be applied to our cohort by the ordinary BV theorem for P, since the extra A weight depends on the same actual u. Even its stated P3 conclusion is not a prescribed prime-complement or balanced near-birth count. This is a specific failure of the available hypotheses, not a general impossibility of new switching methods.

The new positive many-factor supply / log-log scale law use the actual elementary upper margin in a regime where the target is typical, while R67's near-birth prime isolation is at a rare true conditional scale. The remaining task is a positive one-sided rare-atom comparison on that same original cohort; these results do not give it and do not prove twin primes.

## 6. One-sided Poisson-rate LARGE DEVIATION bounds on the same actual cohort

The preceding quantitative proof also gives exponential-in-H one-sided *upper bounds*, not just convergence in probability. For fixed 0<kappa<1, put Z_kappa equal to the number of distinct factors exceeding exp(L^(1-kappa)), as above, and introduce the usual nonnegative rate

    I(alpha|kappa)=kappa-alpha+alpha log(alpha/kappa), alpha>0.

Then

    limsup (1/H) log Pr_(mu/B)(Z_kappa <= alpha H)
                           <= -I(alpha|kappa)  (0<alpha<kappa),
    limsup (1/H) log Pr_(mu/B)(Z_kappa >= alpha H)
                           <= -I(alpha|kappa)  (alpha>kappa).   (9)

A zero probability is given log=-infinity. The versions with actual prime occurrences counted with multiplicity have the same bounds. For the total factor count Omega(N), (9) holds with kappa=1. These are only rate upper bounds on the two deviation directions; no matching lower and in particular no parity or bounded-count asymptotic is proved.

### Lower tail at positive alpha

Use beta=L^(-kappa) and the distinct low log mass M=M_(x^beta)(N) from (3). For EVERY fixed positive integer r we have

    E_(mu/B) (M/(beta L))^r <<_r 1.                    (10)

Indeed expand the positive power into tuples, replacing repeated occurrences of the normalized factor log q/(beta L)<=1 by their first powers. For s<=r distinct tested primes q<=x^beta, each product d<=x^(r beta) eventually lies below the FIXED pin margin x^a0, and all q>w. Use (2) even though the tuple size may be r. The remaining reciprocal-log sums, after dividing by beta L, are bounded, and only fixed r combinatorial factors occur. This is not an assumed product distribution on the actual primes.

Take any fixed zeta>0 so small that zeta<min(kappa,I(alpha|kappa)) and choose epsilon=beta L^zeta. By Markov and (10) the event M>epsilon L has probability O_r(L^(-r zeta)), for r chosen fixed sufficiently large AFTER zeta. The squareful exclusion used in section 3 has probability O(1/w)+x^(-c)=L^(-Aw+o(1)): this follows from the same small-square pin sum and raw larger-square count. We may and do use the original sufficiently large Aw>3, so this is negligible for (9)'s lower tail, whose rate I(alpha|kappa)<kappa<1.

On the other squarefree rows, if Z_kappa<=alpha H, the largest-free-factor argument of section 3 applies with k=ceil(alpha H)+2, a<=x^epsilon, and at most ceil(alpha H)-1 or ceil(alpha H) other high factors (an O(1) endpoint change does not affect the rate). Section 2 is uniform for this k. The unordered harmonic sum is at most

    exp((alpha(1+log(kappa/alpha))+o(1)) H).

Divide (6) by B and use epsilon=L^(-kappa+zeta) and 1/(L V(w))=L^(-1+o(1)). The resulting probability is

    <= L^(-I(alpha|kappa)+zeta+o(1))
            + O_r(L^(-r zeta))
            + L^(-Aw+o(1)).

Choose r zeta>I(alpha|kappa) and then let zeta decrease to zero AFTER the x-limit. This proves the lower direction of (9). If the threshold is zero, on the squarefree rows Z_kappa=0 means M=log N~L, and (10) gives arbitrary fixed inverse-log powers there; we do not need a separate full fixed-count assertion. In particular (9) is stated for positive alpha.

### Upper tail: remove the medium count with a deterministic log budget

Let T=x^(a0/(C H)) for a fixed C large enough for the factorial orders below. A fixed order of H can be chosen arbitrarily large by increasing C. We improve the earlier Markov removal of primes greater than T. Suppose their distinct count is at least tau H for a fixed tau>0. The total logarithm of these factors is <=log N=L+O(1), so at least tau H/2 of them satisfy

    T<q<=exp(3L/(tau H))

for sufficiently large x. This implication uses no prime statistics. Their reciprocal mass is O_(tau,C)(1), since both log endpoints are constant multiples of L/H (the interval may also be empty). Choose r=floor(c_tau H) with c_tau>0 sufficiently small that r<=tau H/4 and 3 c_tau/tau<a0. Every product of r different primes in this narrow interval is <=x^a0. The uniform actual pin upper (2) then gives

    E binom(Z_medium,r) <= C_2 A_medium^r/r!,

where A_medium is bounded. Hence the probability of at least tau H/2 such primes is at most

    C_2 (A_medium/(tau H/2-r+O(1)))^r
                 <= exp(-c'_tau H log H).

This pays ALL medium and large distinct primes above T, including those beyond the fixed a0 cutoff, because the deterministic log budget selected a sufficiently small subinterval when their COUNT is high. There is no assumption that an individual very large prime admits a relative d-pin main.

On the remaining prime range exp(L^(1-kappa))<q<=T, the reciprocal mass is A_R=kappa H+O(log H). For alpha>kappa choose a fixed tau>0 small with alpha_0=alpha-tau>kappa. Choose factorial order

    r=floor((alpha_0-kappa) H)

and take the fixed C above larger than alpha_0-kappa (with a strict margin). Every r-subset product is <=x^a0. The same actual bound as in section 4 gives

    Pr(Z_small >= alpha_0 H) <= C_2 A_R^r / (floor(alpha_0 H))_r,

where (z)_r=z(z-1)...(z-r+1). Stirling's formula on this REAL sequence of integers gives

    log(A_R^r/(floor(alpha_0 H))_r)
          = -I(alpha_0|kappa) H + o(H).

For clarity the denominator has log
r log H + [alpha_0 log alpha_0 - kappa log kappa - (alpha_0-kappa)]H + o(H), while the logarithm of the numerator is r log H + (alpha_0-kappa) log kappa H + o(H). Including the negligible medium-count tail and then letting tau decrease to zero after the x-limit proves the upper direction of (9). It needs no squarefree exclusion for distinct counts.

The identical upper argument for all primes w<q<=T has A_R=H+O(log H), giving (9) for omega(N) with kappa=1. For its lower tail at 0<alpha<1, choose any fixed kappa in (alpha,1); omega(N)<=alpha H implies Z_kappa<=alpha H, so the first direction of (9) applies. Let kappa increase to one after x tends to infinity.

### Excess multiplicities can be removed at this rate

For completeness the rare repeated-occurrence tail is far smaller than the coarse squareful bound. If E=Omega(N)-omega(N)>=tau H, among the excess prime occurrences (v_q(N)-1 at every q) at least tau H/2 have log q<=3L/(tau H) by the same total log budget. Select j=floor(c_tau H) of these occurrences, possibly repeating a prime, for c_tau<=tau/4 and 6c_tau/tau<a0. If s_q>=1 occurrences of each selected q are used, the actual integer

    d=prod_q q^(s_q+1) | N,   sum_q s_q=j

has log d<=6j L/(tau H)<a0 L. All prime factors exceed w. Thus the uniform (2), which includes powers, applies. The union bound over these certificates may be enlarged to all such choices of primes above w. With z=sqrt(w),

    sum_(sum s_q=j) prod q^(-s_q-1)
       <= z^(-j) prod_(q>w) (1+sum_(s>=1) z^s/q^(s+1))
       << z^(-j).

The product is bounded uniformly because z/q<=1/sqrt w and the sum of the nontrivial local factors is O(z sum_(q>w) q^-2)=O(w^-1/2). Consequently

    Pr(E>=tau H) <= exp(-c''_tau H^2).                 (11)

Using (11), replacing the upper threshold by alpha-tau, and sending tau to zero after the x-limit transfers the upper direction of (9) from distinct factors to Omega or the high-factor occurrence count. The lower direction is already dominated by the corresponding event for distinct factors. This proves the quantitative claims.

All constants and limiting orders in (9)--(11) are on the original weighted true-prime/logrough cohort. They provide no lower bound for any fixed count, extreme rare near-birth phase, or exact prime complement. In particular normal order and these matching-shape upper rate functions are consistent with the complete absence of a new true twin endpoint.
