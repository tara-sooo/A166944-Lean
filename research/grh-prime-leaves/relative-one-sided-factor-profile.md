# Lane XXXIV — GRH relative factor-profile transfer, a fixed-degree short selector, and the connected covariance

2026-12-02 JST. Continuation of Lane XXXIII at b8c47657509d16002e7ebef3208d1add960e2ba2. The five previously authorized assumptions and established Green64 techniques are unchanged. Positive results here use Dirichlet GRH and established one-/two-dimensional multiplicative upper bounds, not an additional conjecture. We obtain the entire ONE-SIDED factor-count/profile law at the twin scale for arbitrary smooth short divisor weights, including all complex root modes, not just Liouville. We also simplify the short selector: fixed degree suffices, with only the fixed residue modulus increasing. The genuinely connected two-endpoint covariance still needs a new arithmetic bound. No conditional twin-prime proof; paper-level arguments, not Lean checked.

## 0. Notation and established inputs

I=[X,2X), I_2={n:n,n+2 in I}, L=log X, Q=mu², P=1_prime, S=2 C2. For a fixed F on [0,1] let
    A_F(n)=Q(n) sum_{d|n} mu(d) F(log d/log n).
Unless otherwise stated F,G have bounded derivatives through order K=9 (allow absolutely continuous derivative of order K-1, essentially bounded Kth derivative), and vanish outside [0,a] and [0,b] within [0,1]. Set
    N_K(F)=max_{0<=j<=K} ||F^(j)||_infty.
Use the Lane XXXIII exponential norm (33.1). Its proof needs only the fixed-form Nair–Tenenbaum upper theorem with prime values <=4. Rechecked primary source Kevin Henriot, Nair–Tenenbaum bounds uniform with respect to the discriminant, arXiv:1102.1643v1, [PDF](https://arxiv.org/pdf/1102.1643), printed pp.1–2, PDF indices 0–1 inspected as images in this turn: introductory statement of Shiu with uniform growth constants, Theorem 1 and equation (1.1), with fixed pair of forms n,n+2 (product has no fixed prime divisor). Use only upper bounds; fixed discriminant, no reliance on the sharper discriminant or lower-bound results affected by the erratum.

Rechecked Xiaoguang He and Bingrong Huang, [Exponential sums involving the Möbius function](https://bingronghuang.github.io/expsum2016he.pdf), Lemma 2, printed p.4 / PDF index 3 (page image inspected in this turn). Under full GRH its zero-free shift is zero, and the reciprocal bound is
    1/L_Dir(s,chi) <<_u (q(2+|Im s|))^u, Re s>=1/2+u,
for each u>0. We use this reciprocal bound, NOT a two-point or polynomial exponential sum theorem. RH Mertens bound M(t)=O(t^.75), PNT and ordinary fundamental lemma as in XXXII–XXXIII. Corrected ordinary Elliott remains only fixed functions/fixed forms; no silent quantitative or moving-modulus upgrade.

## 1. One-dimensional counterpart of the smooth exponential norm

For K=9,
    sum_{n in I} 2^Omega(n)|A_F(n)| <<_K N_K(F) X/L,
    sum_{n in I,P^-(n)<=y} 2^Omega(n)|A_F(n)|
       <<_K N_K(F) (log y/L) X/L, 2<=y<=X.                (34.1)
Proof: squarefree n with r factors has log fractions x_i=log p_i/log n. Select j<=min(r,K) factors; the iterated finite-difference integral gives |A_F(n)| <=2^r N_K(F) prod_selected x_i. For r>=K classify by the Kth smallest prime log in (v/2,v], v dyadic down from log(3X), and include ALL smaller factors <=exp(v/2) in the selected K. With f_v(p)=4 log p/v for p<=exp(v/2) and 4 above, f_v(p^j)=0 for j>=2, get 2^r |A_F| <= N_K(F)(v/L)^K f_v(n). Shiu upper bound (Henriot p.1, q=1), Mertens, and sum log p/p <<log y give band mass O(N_K(F) X/L (v/L)^(K-4)). If log y<=v/2 boost the small p<=y weights by v/log y (values still <=4); on the specified event gain a factor log y/v, with unchanged harmonic upper bound. Sum bands; K-4>1. For r<K select all factors and use f(p)=4 log p/log(3X) for p<=3X, 4 above. The same boost works. This is uniform in moving F with the displayed derivative norm, as the multiplicative weights have uniform prime-power and n^epsilon growth constants. No conjecture.

For fixed C² F supported in [0,a], a<1, the standard harmonic computation also gives
    sum_{n in I} A_F(n)=(-F'(0)+o(1)) X/L.                 (34.2)
For clarity: expand Q by square-divisor truncation h<=X^c with c>0 small and a+c<1. Cauchy and divisor moments bound exceptional terms by X^(1-c/2+o(1)); CRT rounding cost X^(a+c); the main density is the one-variable product
    prod_p[1-1/p²-(p-1)p^(-2-s)]
     = zeta(1+s)^-1 H_single(s), H_single(0)=1.
The H series has absolute coefficients with a fixed positive power moment. The square-divisor tail costs O(X L X^(-c/2)) in the density sum by the lcm harmonic bound in XXXII. Convolve H with the harmonic Möbius series and use its zero-th moment 0 and first log moment -1 (RH Mertens). For convolution indices log r=O(log² L), Taylor at 0 gives -F'(0)/L+O_F(log^5 L/L²); the H tail and the Mertens tail pay all prescribed log powers. Keep log n inside the actual smooth weight by partial summation or integration, exactly as XXXII. The dyadic integral has the same asymptotic. No positivity assumption on A_F.

## 2. Nonprincipal GRH bound for arbitrary smooth prime-log colors

Let phi:R->C be a fixed smooth compactly supported function with |phi|<=1, and |z|<=1. On squarefree m define
    f_{X,z,phi}(m)=mu²(m) z^Omega(m) prod_{p|m} phi(log p/L).
Set f(1)=1. This is multiplicative, 1-bounded, and X-dependent through smooth prime-log weights. For constant color on all m<=3X use phi equal to 1 on [0,2], smoothly extended with compact support. For any nonprincipal Dirichlet character chi mod q, q,d<=X^C, and any interval J subset [1,Z], Z<=3X,
    |sum_{m in J,(m,d)=1} f_{X,z,phi}(m) chi(m)|
       <<_{C,phi,epsilon} X^epsilon sqrt Z,               (34.3)
uniform in |z|<=1, q,d,J. This is an analytic GRH assertion about ONE multiplicative function, not an Elliott statement for moving functions.

Proof. In sigma>1 the series is
    D(s)=prod_{p not dividing d}(1+z phi(log p/L) chi(p)p^-s).
For sigma>1/2 choose the analytic branch log L_Dir(s,chi) obtained from its Euler log in sigma>1; chi nonprincipal gives no pole, GRH no zeros, even for imprimitive chi. For each fixed sigma0>1/2 and each u>0 we have
    |log L_Dir(s,chi)| <= u log(q(2+|Im s|))+C_{sigma0,u},
    sigma>=sigma0.                                      (34.4)
Indeed apply Borel–Caratheodory to -log L_Dir on a disk centered at 2+it, with outer radius 3/2-(sigma0-1/2)/2 and inner radius 2-sigma0 when sigma0<2. Its real part is log|1/L_Dir|, bounded by the checked reciprocal estimate with arbitrarily small exponent v< (sigma0-1/2)/2. The center value is bounded by the absolutely convergent Euler log. Choose v small enough to pay the fixed disk ratio. For sigma>=2 use the Euler log directly. A constant change in |t| inside the disk is harmless.

Write the Fourier representation phi(u)=int_R hat_phi(v) exp(i v u) dv with the normalization included in hat_phi. The transform is rapidly decreasing. Thus for sigma>1,
    sum_p phi(log p/L) chi(p)p^-s
      = int hat_phi(v) log L_Dir(s-i v/L,chi) dv + R(s),
where R subtracts prime powers j>=2. Their absolute convergence for sigma>1/2 makes R analytic and bounded on sigma>=sigma0 (uniform in X). The integral extends holomorphically there by local uniform domination from (34.4) and the integrability of |hat_phi(v)| log(2+|v|). Similarly the difference between log(1+z phi chi p^-s) and its first-order term is absolutely convergent. The finite omitted Euler factors for p|d have log absolute magnitude bounded by O_{sigma0}(sum_{p|d} p^-sigma0), which is <=u log d+O_{sigma0,u}(1) for any u>0, by splitting finitely many small primes. Hence D extends holomorphically and satisfies
    |D(s)| <<_{sigma0,phi,u} (d q (2+|Im s|))^u
for arbitrarily small u on sigma>=sigma0; choose the exponent in (34.4) small enough to absorb ||hat_phi||_1. Constants independent of z and X. In particular this includes an arbitrary fixed smooth (even complex) function of the normalized prime log; it is not restricted to constant roots.

Use truncated Perron at half-integer endpoints, height X^3, initial real part 1+1/log(2Z), then shift to 1/2+eta (eta small depending on epsilon,C). Coefficients bounded by 1, so truncation error O(Z log²(2Z)/X³), with the usual endpoint difference if Z integer. Horizontal integrals are negligible since D is X^small at height X³. Vertical integral O(Z^(1/2+eta) X^small log X); choose eta and u sufficiently small, absorb Z^eta<= (3X)^eta. Subtract endpoint partial sums to prove (34.3). This proof never uses a uniform statement for products of two shifted f values.

## 3. Full one-sided profile transfer on the short-cutoff triangle

Suppose 0<a<1, 0<b<1 and a/2+b<1/2. With F,G as in section 0, define
    c_X(n)=z^Omega(n) prod_{p|n} phi(log p/L)  (n squarefree).
Then under GRH, uniformly |z|<=1 and for fixed smooth phi as above,
    sum_{n in I_2} c_X(n) A_F(n) A_G(n+2)
      = S (-G'(0))/L sum_{n in I} c_X(n) A_F(n)
         + o(X/L²).                                     (34.5)
The reverse direction also holds with the signed side's cutoff divided by two. There is no claim that the one-point sum on the right vanishes for nontrivial z. For z=-1, phi=1 on [0,2], the earlier one-point Möbius bound makes it o(X/L), agreeing with XXXIII. For other modes the main can be nonzero.

### 3a. Nonprincipal removal
The original pair is supported only on odd n: an even n and n+2 cannot both be squarefree. Expand A_F exactly as Q(n) sum_{d|n}mu(d)F, and truncate Q(n+2) by sum_{h<=Y,h²|n+2}mu(h), where Y=X^(gamma/4), gamma=1/2-a/2-b>0. Exceptional set size O(X/Y+sqrt X); the expanded product error is bounded by C_F,G tau(n)^2 tau(n+2)^2 on that set, so Cauchy and fixed divisor moments give O(X^(1-gamma/8+o(1))). Retain odd n and hence only odd d,e,h (the opposite divisor e comes from G). In a term put n=d m, q=lcm(e,h²); if gcd(d,q)>1 then dm=-2 mod q impossible as q odd. Otherwise m=-2 d^-1 mod q, reduced residue. The squarefree multiplicative identity
    f_{X,z,phi}(dm)=f_{X,z,phi}(d) f_{X,z,phi}(m) 1_{(d,m)=1}
holds for squarefree d, and odd m adds (m,2d)=1. The two smooth divisor weights are monotone log arguments with bounded C^1 norms, so their product has total variation O_F,G(1) on the interval. Character orthogonality and (34.3), followed by partial summation, bound the nonprincipal error per d,e,h by X^epsilon sqrt(X/d), uniformly. Summing costs
    X^(1/2+a/2+b+gamma/4+epsilon).
Take epsilon<gamma/4. All these errors are power smaller than X. The principal contribution is the exact reindexed expression
    sum_{n in I_2, n odd} c_X(n) A_F(n) K_{n,Y}(G),
    K_{n,Y}(G)=
      sum_{e<= (2X)^b,h<=Y; e,h odd; (eh,n)=1}
       mu(e)mu(h)/phi_Euler(lcm(e,h²))
              G(log e/log(n+2)).                        (34.6)
Here phi_Euler denotes Euler's totient, distinct from the smooth prime color. This is not a joint phase decorrelation. We have kept the full principal contribution, not replaced it by zero.

### 3b. Uniform evaluation of the principal kernel
Extend h to infinity, at cost O_G(L Y^-1/2) uniformly in n, using the elementary bound
    sum_{e<=D} 1/phi_Euler(lcm(e,h²))
      << L tau(h²)/phi_Euler(h²)
and the convergent tail sum (see XXXII §3). Extend e without changing the sum as G is supported [0,b]. For Re s>0 the e-Dirichlet model is exactly
    F_n(s)=prod_{p>2,p not dividing n} [1-1/(p(p-1))-p^(-1-s)]
          = zeta(1+s)^-1 H_n(s).                        (34.7)
At each odd p not dividing n, the local coefficient without p in e is 1-1/[p(p-1)], and with p in e it is -1/(p-1)+1/[p(p-1)]=-1/p, times p^-s. If p|n, neither e nor h can contain p. No p=2 factor. Thus
    H_n(0)= S prod_{p|n,p>2}(p-1)/(p-2).                  (34.8)
For uniform analytic control write H_n(s)=sum_r h_n(r)r^-s. For large X take u=1/log L (so u<.1 eventually). At p>2 not dividing n the ratio to 1-p^(-1-s) is 1-[p(p-1)(1-p^(-1-s))]^-1. Its absolute coefficient sum weighted by p^(u j) is 1+O(p^-2) uniformly. At p|n and at p=2 the local factor is (1-p^(-1-s))^-1. For p|n, p<=L², p^u<=e², and sum_{p<=L²} 1/p=O(log log L). For p|n,p>L², p^(-1+u)<= e²/L² and there are at most O(L) factors. Hence
    sum_r |h_n(r)| r^u << (1+log L)^C
uniformly n<=2X, with fixed C. The tail log r>D0(log L)² costs O(L^-D0 (log L)^C), for arbitrary fixed D0. On the remaining indices, by RH Mertens and Taylor (keep log(n+2) exactly),
    sum_m mu(m)/m G((log r+log m)/log(n+2))
      = -G'(0)/log(n+2)+O_G,D0(log^5 L/L²).
For a proof truncate m<=L^B with B large, use M(t)=O(t^.75) for the weighted tail by partial summation, expand G to first order on the retained m, extend the two convergent harmonic moments with the same Mertens bound. They are 0 and -1. The Taylor remainder summed absolutely is O(log^5 L/L²); on the far r tail the trivial bound O_G(L) suffices. This proves
    K_{n,Y}(G)= -G'(0) H_n(0)/L
                  + O_G((1+log L)^C'/L² + L Y^-1/2).     (34.9)
All errors uniform n<=2X. The entire principal kernel is not identically constant in n; (34.8) is the exact local correction.

### 3c. Average the local correction with the actual weighted profile
For P^-(n)>exp(sqrt L), H_n(0)=S(1+O(L exp(-sqrt L))) from (34.8). On the complementary set H_n(0) is bounded by (1+log L)^C from its absolute coefficients. The one-dimensional concentration (34.1) makes its weighted contribution to sum |A_F(n)| times this correction O(X/L * (log L)^C/sqrt L)=o(X/L). Thus
    sum_{n in I_2, n odd} c_X(n) A_F(n) H_n(0)
       = S sum_{n in I} c_X(n) A_F(n)+o(X/L).
Even n omitted on the left have P^-(n)=2 and their one-point absolute mass is O_F(X/L²), also by (34.1); the at most two missing endpoint terms are X^o(1). Multiplying (34.9) by |A_F| and summing using (34.1) gives relative error o(X/L²), proving (34.5). All constants may depend on fixed F,G,phi,a,b, but not z.

## 4. Entire count marginal in total variation, and finite log-factor profiles

First choose phi identically 1 on [0,2]. Since (34.5) is uniform for |z|<=1, its coefficient extraction on |z|=1 gives, for each r,
    sum_{I_2,Omega(n)=r} A_F(n) A_G(n+2)
      = S (-G'(0))/L sum_{I,Omega(n)=r} A_F(n)
         + o(X/L²).
The absolute sum of these errors over ALL r is o(X/L²): for fixed R sum the finite coefficient errors for r<=R; the tails are O_F,G(2^-R X/L²) by (33.1) and (34.1), then R->infty. Hence (34.5) holds with c_X(n)=u_X(Omega(n)) for ARBITRARY possibly moving |u_X|<=1, not merely fixed roots. It includes all one-sided Fourier modes of any fixed modulus at once.

For nonconstant phi, extract the same coefficients after multiplying phi by z. For each fixed r, the products prod_{i=1}^r phi(x_i), x_i=log p_i/L, span a self-adjoint algebra (product corresponds to multiplying phi, include phi=1 on [0,2]). On the compact space of sorted r-tuples in [0,2] with sum <=2, this algebra separates points: distinct multisets have different multiplicities at some coordinate, choose a smooth function taking a value strictly between 0 and 1 near that coordinate and 1 at the other finitely many distinct coordinates. Stone–Weierstrass gives uniform approximation of any continuous profile function on this compact set by finite combinations of such products. Coefficient extraction isolates r exactly, so the approximant does not introduce uncontrolled high-count tails. Therefore (34.5) holds for any fixed bounded function Phi_r of the sorted log factors, continuous for each r. Truncate r and use the exponential norm on both measures to remove the count cutoff. There is no need to assume joint Dickman or distribution of two colored profiles. The replacement log p/L -> log p/log n costs o(1) uniformly on fixed count compact sets. This is weak convergence of weighted one-sided profile measures, not uniform convergence for arbitrary moving discontinuous functions of the full factorization.

We can explicitly identify the one-point profile constants, independent of twin primes. For r>=1 fixed, x_i>0, sum x_i=1, set
    a_F(x)=sum_{J subset [r]} (-1)^|J| F(sum_{i in J}x_i).
For bounded continuous symmetric Phi_r (a sorted test can be symmetrized), let
    b_r(F,Phi)= (1/r!) integral_{x_i>0, sum x_i=1}
                 a_F(x) Phi_r(x) dx_1 ... dx_{r-1}/(x_1...x_r),
with r=1 interpreted as a point mass at (1). Then
    L/X sum_{n in I,Omega(n)=r} A_F(n) Phi_r(profile(n))
       -> b_r(F,Phi).                                   (34.10)
Proof for fixed least log fraction >=eta>0: sum ordered prime tuples and divide by r!, let the last prime be in [X/(p1...p_{r-1}),2X/(p1...p_{r-1})). Its log fraction differs by O(1/L) from 1-sum_{i<r}x_i. PNT uniformly at last-prime size >=X^(eta/2) gives X/[(p1...p_{r-1}) L x_r](1+o_eta(1)); the fixed boundary strip in log coordinates can be sent to zero by Mertens on the first r-1 reciprocal prime sums. Their Riemann sums tend to product dx_i/x_i on the compact truncated simplex by partial summation. Repeated primes are negligible: all factors >=X^eta, number of integers divisible by p² for some p>=X^eta is O(X/X^eta+sqrt X), and weights for fixed r bounded by 2^r||F||. The exact log n versus L and profile weights have uniform o(1) difference at fixed r. For r=1 use PNT. Finally let eta->0: the discarded actual mass is O_F(eta X/L) by (34.1); absolute integrability follows also from the finite-difference bound |a_F|<=2^r N_K(F) min_i x_i. For fixed r the integral of min_i x_i against product dx_i/x_i on the simplex is finite (order the smallest coordinate and integrate the other small coordinates, giving at most fixed powers of log(1/min_i x_i); at least one coordinate >=1/r). This proves (34.10). By exponential norm, sum_r |b_r| converges with exponential tail. In particular b_1=F(0), sum_r b_r=-F'(0) by (34.2). These explicit signed marginal constants are generally NOT an equidistribution of Omega modulo M on the weighted rare population. They are all available without resolving any double-colored pair.

## 5. Fixed-degree short selector and exact connected covariance criterion

There is a simplification of XXXIII (33.5). No approximation to the balanced polynomial is needed. For ANY fixed 0<delta<1/3 simply take
    F_delta(t)=(1-t/delta)_+^9, B=A_{F_delta}, B0=9/delta.
At primes B=1 exactly and on nonsquarefree integers B=0. For even fixed M>=2 put G_M=1_{Omega=1 mod M}, W=G_M B. All nonprime differences between W and P occur at Omega>=M+1; |P|<=|B| pointwise. The exponential norms (33.1), (34.1) immediately give
    sum_I |W-P| <<_K 2^-M N_K(F_delta) X/L,
    sum_{I_2} |W(n)W(n+2)-P(n)P(n+2)|
        <<_K 2^-M N_K(F_delta)^2 X/L².                  (34.11)
Proof for the pair: if both endpoints prime the two products equal; otherwise P P'=0, and any nonzero W W' with a composite requires total count>=M+1. There is no sign restriction on B. N_9(F_delta)<=9! delta^-9 for delta<1. Thus for any prescribed error epsilon, choose M even sufficiently large, of order O(1+log(1/delta)+log(1/epsilon)), with universal constants (K fixed). The degree remains 9, no degree tending to infinity as delta shrinks. All divisors in B are <=n^delta. Both approximations at the prime and twin scales hold with error <=epsilon after this fixed choice. Fourier mode count M is fixed before X; no claim when M or delta depend on X.

Write m_X=(L/X)sum_I W and beta_X=(sum_I W)/(sum_I B), which is real and bounded for large X by (34.2), since sum_I B=(B0+o(1))X/L. We have m_X=1+O(epsilon)+o(1) by (34.11) and PNT. Define D_X(n)=W(n)-beta_X B(n), with exact zero one-point mean on I. By (34.5) with u_X=G_M and with u_X=1, in both orientations (3delta/2<1/2),
    sum D_X(n) B(n+2)=o(X/L²),
    sum B(n) D_X(n+2)=o(X/L²),
    sum B(n) B(n+2)=(S B0²+o(1)) X/L².
Consequently
    sum W(n)W(n+2)
      = S m_X² X/L² + sum D_X(n)D_X(n+2) + o(X/L²).      (34.12)
Unlike an expansion dropping all one-sided nontrivial root modes, this has the CORRECT centered main term near S, not B0²/M² times S. The residual depends on the actual joint pair law only. If for fixed parameters and fixed c>0 on unbounded scales
    (L²/X) sum D_X(n)D_X(n+2) >= -S m_X² +epsilon+c,
then (34.11)-(34.12) imply T(X)>=(c+o(1)) X/L². For a fixed margin c0>0, a lower bound >=-S+c0 suffices if epsilon is chosen small enough relative to c0 (since m_X>=1-epsilon-o(1) with (34.11) normalized constants absorbed into epsilon). No such lower bound is proved.

Equivalently, write b_{r,X}=(L/X)sum_{I,Omega(n)=r} B(n) and
    M_{rs,X}=(L²/X)sum_{I_2,Omega(n)=r,Omega(n+2)=s} B(n)B(n+2).
These are signed real entries. The matrix
    K_{rs,X}=M_{rs,X}-S b_{r,X} b_{s,X}
has row and column sums tending to 0 in l1, by section 4 and sum_r b_{r,X}->B0. Its total absolute mass has an exponential count tail uniformly, by (33.1) and (34.1). The b_{r,X} converge in l1 to the explicit constants (34.10). Thus the missing double phase has been isolated as a connected finite-count covariance at the required scale; all row/column profile marginals are actually available. For sufficiently large fixed R, ignoring indices r+s>R costs as small a prescribed error as desired. No positivity of M entries is assumed. No claim that zero row/column sums constrain the gated block sufficiently.

## 6. Exact obstruction to completing with these one-sided laws alone

For the short-cutoff strategy let delta>0 be sufficiently small, and define on I the rough squarefree pool
    R_X={n: Q(n)=1, P^-(n)>(2X)^delta}.
The ordinary dimension-one lower fundamental lemma at level X^1/2 gives #R_X >> X/(delta L), with a constant bounded below uniformly for sufficiently small fixed delta, subtracting the square-divisible exceptions O(X/(2X)^delta+sqrt X). PNT gives #primes in I~X/L. Choose delta small enough that #R_X>=2 #primes for large X. Every prime in I is in R_X. Set P0=#primes, R0=#R_X,
    h(n)= 1 on primes,
          -P0/(R0-P0) on R_X\primes,
          0 otherwise.
Then |h|<=1, sum h=0, and for EVERY smooth F supported in [0,delta],
    sum h(n) A_F(n)= F(0) sum h(n)=0,
exactly, because on R_X the only allowed divisor is 1. Define the synthetic positive measure on INDEPENDENT arithmetic integers n,m in I,
    mathcal M_X(U,V)= (S/X)sum_{n,m in I}(1-h(n)h(m)) U(n)V(m).
It has zero prime-prime mass, but for arbitrary bounded u_X(n) (not even necessarily multiplicative),
    mathcal M_X(u_X A_F,A_G)
      = (S/X)sum_I u_X A_F sum_I A_G
and analogously in reverse, exactly, for all short F,G. This follows by product factorization and the exact orthogonality on the uncolored side. Using (34.2), it matches (34.5), all the one-sided count and smooth profile laws, all uncolored and prime-mixed leading terms on this short class, and all one-point actual arithmetic profiles. The synthetic measure does not impose m=n+2 and is NOT a countermodel to the authorized arithmetic hypotheses. It proves only that the complete set of these one-sided marginal identities and nonnegativity cannot, as algebraic constraints, force a twin pair.

The older synthetic parity coupling in XXXIII §5 also extends to arbitrary bounded u_X: replace h by lambda, use sum lambda A_G=O(X^(.5+b/2+eps)) for b<1 by the one-point Möbius expansion (no need for pair triangle in that one-point bound). For G with b<1 its correction to any one-sided weighted law is o(X/L²), by (34.1), and no prime-prime survives. The new rough-pool model gives EXACT orthogonality at finite X within the short class, while the parity model handles wider supported uncolored weights asymptotically. Neither model asserts anything about actual consecutive arithmetic.

In particular the new (34.5) is useful for eliminating spurious marginal tasks and defining the connected estimate, but does not solve the central simultaneous nonprincipal phase estimate. Green64 (30.6) concerns the special shifted-product weights w_rho,kappa(mn-2), which cannot simply be replaced by A_F(n) A_G(n+2); those weights require actual marked reserve factors. The zero-trailing obstruction in XXXI remains. The permitted fixed-form two-point Elliott/Chowla estimates supply o(X) or unspecified fixed logarithmic savings, not the missing connected lower bound (34.12), even though delta is small. New arithmetic cancellation across actual joint factor profiles or a different argument distinguishing the synthetic models is still required. No use of EH/GEH/higher Chowla. No proof of infinitude obtained.

## 7. Executed finite audit and persistence

[relative-factor-profile-audit.mjs](https://github.com/tara-sooo/A166944-Lean/blob/c153635097f5d75ccfc42bd850bcb68418b44e0a/research/grh-prime-leaves/relative-factor-profile-audit.mjs), commit c153635097f5d75ccfc42bd850bcb68418b44e0a, blob 243eb067a48d264da1c89817af2e064a01fa296b; exact remote readback. Executed in chat ECMAScript (not Node/Lean). 20 local prime-relative squarefree checks at 10 primes 3..31; 16 exact BigInt finite principal-reindex identities with 1,864 expanded terms (four types of one-sided test); 42,680 CRT equivalences. Fixed degree 9, delta=.23, M=4 tested on n<=320002: 320001 exact-prime/tail-support selector checks, 4334 surviving composite cases, three slab tail inequalities (small finite M not the required asymptotic accuracy choice). Weighted finite count matrix gate matches direct sum. Rough pool at X=30000, divisor cap13: 5655 squarefree rough, 2812 primes, 13 exact centered short-divisor orthogonality tests and 9 nonnegative synthetic cells, prime-prime cell exactly zero. 11 finite Fourier coefficient checks with nonconstant prime-log color. These check algebra and finite inequalities, not analytic estimates, limiting profile integrals or Lean. This note and audit are on research/min-grh-prime-leaves only; no main/unconditional branch changes. No independent proof review or claim of novelty.
