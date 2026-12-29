# R73: the missing divisor endpoint at the exact prime-atom scale

This investigates extending R72's actual antisymmetric response to the absent unit divisor. The endpoint can be isolated by exact positive proxy normalization and a low-part temperature, with a genuine model boundary of the right S-scaling. It lies outside the literal fixed-power Type II range. We prove the precise support and uncertainty budgets, not a new true endpoint transfer.

## 1. Exact proxy normalization, including the small-cell issue

Keep N=2u+3, P=N-2, original full a_x=A(u)Psi(u/x), fixed class C, and

    L=log x, H=log L, W=exp(sqrt L), w=L^Aw, Aw>3,
    V(y)=prod_(p<=y)(1-1/p),
    dT=a_x 1_C 1_(P prime) I_w(N),
    dM=a_x 1_C I_w(P) I_w(N)/(L V(w)),
    S=X_A/(phi(C)L^2), B_i=sum d i asy S L V(w).

Let e_s=V(s) for the roughness cutoff s, and c_s(I) be the ORDINARY full log-cell ratio of the prime count above s to the s-rough count, with the existing full-cell convention before any actual factor restrictions. Where needed a cell intersecting the cutoff itself has its prime numerator restricted to primes strictly above s. On cells with positive denominator put B_s=c_s I_s and alpha_s=I_pr I_s-B_s. On polynomial heights and s=w or W the extra prime restriction is redundant. Define the exact reciprocal normalizer

    v_s(m)=1/(L V(s) c_s(I(m)))

where c_s is positive. Thus on a real s-rough m in such a cell

    v_s(m) B_s(m) = 1/(L V(s))                        (1)

EXACTLY, not just to a relative rough-density approximation. On fixed compact polynomial heights the original full-cell PNT and rough fundamental lemma give

    v_s(m)= (log m/L)(1+O_A(L^-A))

with the usual choice of the full-cell precision after A.

For the original W and compact polynomial factor intervals, v_W alpha_W is also a legitimate ordinary discrepancy coefficient. This can be checked directly, avoiding a circular choice of full-cell precision. The normalizer is bounded, constant on each full cell; the principal coefficient has exact mean zero in each such cell. For a nonprincipal logarithmic-modulus character, prime counts and W-rough counts in any subinterval of the cell have arbitrary-log error by the ordinary largest-prime decomposition and Siegel-Walfisz (the free prime always exceeds W; the complementary reciprocal integer sum costs at most L). Summing over the fixed log-power number of cells and doing Mellin partial summation still permits arbitrary-log precision. For the principal character the ratio cancels every complete cell at frequency zero, and across a cell the relative Mellin variation is O(L^B Delta_L); choose the full cell log width Delta_L=L^-S1 sufficiently small after the required B. Partial endpoint cells cost their ordinary positive prime and proxy counts, also negligible. Principal characters are 1 on the rough support for these moduli. Thus the ordinary alpha hypothesis is preserved on the original compact W-rough factor intervals. This says nothing about applying the original Type II with a true Pprime cross-mask, which remains a separate problem.

At the SMALL W-rough heights m=W^u with u>1 fixed, one cannot silently use the polynomial-height Mertens ratio for c. The ordinary finite-product count (the Buchstab density) gives, uniformly for u in a fixed compact subinterval of (1,infinity),

    c_W(I) = (1+o(1))/(u D_1(u)),
    D_1(u)=1/u + sum_(j>=2) (1/j!) *
       integral_(t_i>=1, sum t_i<=u-1)
           (prod_(i<j) dt_i/t_i)/(u-sum t_i).

This follows from the ordinary ordered prime-product count in a full log cell, using PNT in the last prime's fixed-log-relative interval at height at least W, then the prime harmonic integrals for the other factors. Only finitely many j occur for fixed u, and the boundary of the simplex can be treated by its small-width positive upper, as in R29/R67. The density is the ordinary Buchstab function in this normalization, not an asserted true-column ratio. In particular for 1<u<2 there are only prime W-rough integers, so c_W=1 and alpha_W=0 exactly when the full cell stays in that range. The differing normalizer is

    v_W(m)=(1+o(1)) e^gamma u D_1(u) log W/L.

A cell crossing W itself can use the restricted numerator above W; every actual W-rough position in such a cell is prime, so its alpha vanishes. Empty cells need no normalizer. Near the lower W height and up through C_1 x, on any cell containing actual W-rough rows the ratio is positive (below W^2 both counts coincide; on higher full cells use prime PNT). Moreover v_W is uniformly bounded: ordinary upper sieve to min(W,m^c0) on a polynomial-relative log cell (fixed c0>0 small) gives c_W >> log W/log m there, and below W^2 the exact ratio gives the bound. At all these heights log W tends to infinity fast enough for the prime cell estimates.

For the MUCH smaller w=L^Aw, a full log cell with very small m can have no prime but a composite rough integer; one cannot postulate a reciprocal c_w there. In the w-endpoint identity below only m=N~x actually contributes, so no reciprocal at those small cells is used. The ghost m=1 has no ordinary prime proxy in either scheme.

These ordinary ratio checks do not enlarge the original #011 Type II factor height range: it requires fixed polynomial margins for BOTH factors and W-rough row support. The subpower small-cell calculation and the w-rough counterpart are arithmetic statements, not new analytic input for that theorem.

## 2. Exact missing-pair algebra and the w-endpoint normalization

Write R_s for the actual part of N supported on primes strictly above s, and a_s=N/R_s. Every actual s-rough divisor m of N is exactly a divisor of R_s, and its companion n=N/m has s-rough part R_s/m. If K(m,d) is antisymmetric under swap, then on every real row with R_s>1,

    sum_(m|R_s,m>1) K(m,R_s/m) = -K(1,R_s).            (2)

Thus if the needed ordinary normalizers exist on the terms with nonzero K, the signed normalized response equals the corresponding prime-divisor response PLUS the explicit missing-pair boundary

    K(1,R_s)/(L V(s)),

because the proxy is subtracted in alpha_s. This is a literal finite divisor identity, including repeated powers, not a model complement law. In a polynomial-support symmetric kernel as in R72, both endpoints are excluded symmetrically, K(1,R_s)=0, and this boundary never appears.

An exact selector for the missing pair is

    K(m,d)=1_(m>1,d=1)-1_(m=1,d>1).

Only m=R_s,n=a_s contributes among m>1. Equation (2) has right hand side 1 (since K(1,R_s)=-1), so its signed boundary contribution is NEGATIVE 1/(L V(s)) on R_s>1. This is why the missing unit proxy cannot be silently set to zero after mirroring. Defining a ghost proxy with that constant is an algebraic accounting convention; it is not an ordinary cell test at m=1.

First take s=w, so every N in our two populations is itself w-rough and R_w=N, a_w=1. Only m=N,n=1 has a nonzero actual term. Its exact response is

    F_i^w = sum d i [v_w(N) 1_(N prime)-1/(L V(w))]
          = Pi_i - B_i/(L V(w)) + O(S/L),             (3)

where Pi_i=sum d i 1_(N prime); the last error follows from the polynomial-height normalization v_w(N)=1+O(1/L) and the ordinary model/true prime-atom upper O(S). This is an exact natural S-scale boundary expression. In particular under a finite-twin assumption Pi_T=0 eventually, so F_T^w=-B_T/(L V(w))<=-c_1 S with a genuine positive c_1 from the established logrough true-prime lower.

For the MODEL the boundary cancels at this scale. With the fixed class convention, joint logrough unit-root product is

    K2(w)=V_{1,C}(w) K_{P|N,C}(w),
    V_{1,C}=prod_(p<=w,p outside fixed class)(1-1/(p-1)),
    K_{P|N,C}=prod_(p<=w,p outside fixed class)(1-1/(p-2)).

There are just the two disjoint admissible unit roots at p>=5; fixed primes are dealt with by the prescribed class. The R44 ordinary joint-logrough main gives B_M= (1+o(1)) S L K2(w)/V(w), using the same normalization of phi(C). The R46 full-model fixed-count law (exact prime coefficient in its +3 shifted orientation) gives Pi_M=(1+o(1)) S K2(w)/V(w)^2: its prime coefficient is V_{1,C}/V(w), and its other low-root conditional product is K_{P|N,C}/V(w). Thus F_M^w=o(S). This is a genuine comparison OF THE BOUNDARY EXPRESSIONS, not a lawful way to compare F_T^w with F_M^w by the old theorem.

In fact (3) uses BOTH forbidden extrapolations: w-rough alpha rather than the requisite W-rough support, and m=N,n=1 beyond all fixed polynomial factor margins. On the small endpoint the ordinary prime proxy is 0/undefined; the ghost normalization was accounted for explicitly. On the large endpoint the term I_pr(N) on true Pprime rows is exactly the original atom. Paying a congruence distribution at n=1 alone does not evaluate that prime test. Thus even though (3) is a strict actual sign under a finite-endpoint hypothesis, it is not a new legal Type II contradiction.

## 3. Original W, exact contamination and a compensated boundary

Now s=W as required by the old row support. Write a=N/R (the entire W-smooth part, still w-rough). Under the same two measures the low-product tail

    mu_i(a>X^epsilon) = O_A(B_i L^-A)                   (4)

holds for each sufficiently small fixed epsilon>0 and any fixed A. In fact there is an exponential-in-sqrt-L saving. On an exceptional row choose a genuine initial subset of the prime occurrences of a with product d between X^(epsilon/2) and X^(epsilon/2)W. It is a W-smooth w-rough divisor, possibly with powers, still below the fixed positive R68 pin margin. The uniform actual pin upper O(B_i/d) applies. Its reciprocal sum is bounded by Rankin with sigma=1/log W:

    sum_(d>X^(epsilon/2), P^+(d)<=W, P^-(d)>w) 1/d
      << exp(-c_epsilon sqrt L)
           prod_(w<p<=W)(1-p^(-1+sigma))^-1
      << exp(-c'_epsilon sqrt L) L^C.

This is the old R62 smooth-tail argument in the two established measures (the model pin proof pays the opposite logrough normalization exactly). It yields (4), and covers R=1. It is a true arithmetic upper on the original full A, not a smoothness assumption about N.

If a<=X^epsilon and R itself is prime, it is near-full and has height >=X^(1-epsilon+o(1)). The real R68 uniform free-largest/prime-neighbor upper, with a now its fixed multiplier, gives for each such a

    sum_(N=aR,R prime) d i << S/a.

Hence the unweighted R-prime but N-composite mass is at most

    S sum_(a>1, P^+(a)<=W, P^-(a)>w) 1/a + o(S)
             << S sqrt L/H.                            (5)

The upper includes repeated powers in a by the harmonic Euler product. The model opposite logrough case has exactly the same normalized free-prime bound. The R-ghost proxy boundary without low weight is B_i/(L V(W)) asy B_i/sqrt L asy S sqrt L/H. Thus (5) lives on its WHOLE scale, not a negligible correction to the desired twin-atom S. The fact that R is prime need not mean N is.

A simple rescaling of (1) cannot fix this: replacing L V(W) by L V(w) reduces the ghost term to S, but also multiplies the genuine endpoint prime coefficient v_W(N) by V(W)/V(w) asy H/sqrt L=o(1). It would lose the required true prime signal on the S scale at the same time.

There is however a precise positive compensation for the smooth-cofactor false terms. Take 0<c<=H^-2 and weight every physical row by c^Omega(a), where a is its actual low W-smooth part. Use the selector K(m,d) above; on its only nonzero actual endpoint m=R, n=a this weight is simply the bounded companion value c^Omega(n). On the actual projected m=R endpoint, the normalized signed response is

    F_i^W(c)=sum_(u:R>1) d i c^Omega(a)
                   [v_W(R) 1_(R prime)-1/(L V(W))].

It has the exact rare-atom budget

    F_i^W(c) = Pi_i - M_i(c)/(L V(W))
                              + O(c H S)+o(S),        (6)
    M_i(c)=sum d i c^Omega(a).

To prove this, the a=1 prime part gives v_W(N)=1+O(1/L) on actual N prime. For a>1 and a<=X^epsilon use (5)'s per-a upper, now with the tiny weight. The v_W multiplier is bounded, and

    sum_(a>1, w<P^-(a), P^+(a)<=W) c^Omega(a)/a
         = prod_(w<p<=W)(1-c/p)^-1 -1
         << c sum_(w<p<=W)1/p << cH.

The repeated low factors cause no error in this Euler identity. Larger a and R=1 cost o(S) by (4). This proves (6) on actual and model alike. The temperature here is on the LOW PART a, not the previous R69 temperature on all of N.

The true ghost mass is now the new explicit low-part statistic M_T(c)/(L V(W)). For it to be at least a fixed positive fraction of the natural atom scale S, one needs

    M_T(c) >> S L V(W) asy B_T V(W)/V(w)
                                    asy B_T H/sqrt L. (7)

This is a lower for the actual low-part fugacity (in the limit c->0, true avoidance up to W), not the original already known lower B_T with cutoff w. The false endpoint contamination in (6) is paid independently and negligible at c=H^-2. The unresolved boundary lower (7) and the signed endpoint comparison cannot be inferred from ordinary low-log pin data or R68 normal order.

## 4. The LOW-TILT model ghost has the exact S normalization

Unlike the true boundary, M_M(c) is accessible from the original ordinary congruence distribution. We give its main rather than assume a model-to-true shift law.

On squarefree N the low-content weight is exactly

    c^Omega(a)=prod_(w<p<=W) (1-(1-c) 1_(p|N)).

Interpret this product as the expectation of avoiding the additional N=0 roots at the primes p in (w,W] independently selected into a mask with probability 1-c. At the base primes <=w keep both actual logrough zero roots on P,N. For each fixed selection mask the original full-A unit-class congruence law and its weighted unit-root remainder (R44/R29) apply: use a growing even block-sieve depth of order H^2, with divisor level W^O(H^2)=x^o(1), still well below the fixed 1/2 level margin. There are at most two unit roots per base prime and one additional root per selected prime, with uniformly bounded density constants. The summed remainder is negligible relative to the FULL product, uniformly in the choice of mask (the worst all-primes mask has joint product asy V(w)V(W) up to fixed positive class constants). The ordinary relative block-sieve error is arbitrarily inverse-log small. Thus the expectation over the finite mask can be taken without an independence assumption about actual N.

In the model unit-residue product, each extra selected p above w has bad density 1/(p-1), so averaging its mask gives

    M_M(c) =
       B_M prod_(w<p<=W) (1-(1-c)/(p-1)) (1+o(1)).     (8)

The model squareful contribution changes the low exponent weight by at most one. Its mass O(B_M/w)+power-small from the true physical model pin upper is o(B_M V(W)/V(w)), uniformly in 0<c<=H^-2, so it does not affect (8). This explains why the squarefree product assertion in the first paragraph can be used here without changing the main.

The exact local factor quotient is

    1-(1-c)/(p-1) = (1-1/(p-1))(1+c/(p-2)).

Consequently the product in (8) equals V(W)/V(w) times 1+O(cH)+o(1), uniformly for c<=H^-2. It follows that

    M_M(c)/(L V(W))
       = B_M/(L V(w)) (1+O(cH)+o(1))
       = Pi_M + o(S).

Thus F_M^W(c)=o(S) in (6), with no false endpoint contribution of significant size, even though the proxy support is the original W-rough one. This is an actual normalization of the missing MODEL endpoint. It is not the same as a positive lower (7) on the genuine Pprime source. The latter has only the prior logarithmic-range exact pins, not the distribution of the simultaneous genuine prime condition to the above subpower sieve levels. Even a true lower for (7) by itself would not estimate F_T^W(c).

## 5. The fixed polynomial Type II range cannot see this moving endpoint

Suppose we try to keep only a legitimate original Type II block in the above divisor pairing: both genuine factors m,n have the fixed polynomial lower height x^beta, with beta>0 fixed. Take any moving near-endpoint cutoff gamma(x)->0 and keep only rows with n_>=R/m <=x^gamma(x), i.e. the complementary W-rough part is subpower. Then the actual companion n=a n_> is at least x^beta, so

    a >= x^(beta-gamma(x)) >= x^(beta/2)               (9)

for large x. This is exactly the W-smooth tail (4). The same conclusion applies with the variables interchanged to the missing partner. It is not a loss merely of a small fixed density. Even if we sum all actual W-rough divisors in these rows, R71's moment E_i tau(R)^2 << L^(3/2) and Cauchy with (4) show their total weighted mass is o(S L^-A) for every fixed A. Any bounded ordinary full-cell coefficient on the legal polynomial range can only decrease that upper. Thus the legal fixed-margin interior is asymptotically blind, at even arbitrary-log relative precision, to a genuinely moving subpower complementary W-rough endpoint. The compensation (6) cannot be pulled into it by a smooth low cofactor. On a legal symmetric compact factor-pair kernel the two small endpoints both have zero kernel value, so (2) has no ghost term to begin with.

To approach the endpoint one would have to allow beta itself to decrease so that n can be genuinely subpower, or add a different endpoint estimate outside the bilinear theorem. The original #011 factor-height parameter is fixed before x tends to infinity; the proof's power margins and discrepancy input cannot simply be applied at such moving heights. The boundary includes n=1 itself, for which the extracted m=N prime test on true Pprime rows is the target. An ordinary congruence or prime AP estimate for a fixed small n alone does not supply that simultaneous primality. Using the lower-cutoff w proxy as in (3) instead of the W proxy changes its global rough support, another unproved extension; ordinary full-cell centering by itself does not justify it.

The new exact endpoint identities (3),(6) separate the true atom at natural S-scale from the otherwise much larger W-ghost and its genuine smooth-composite contamination. The model boundary is known by (8). Within the existing Type II factor range the moving missing-partner contribution is rigorously negligible, not a hidden positive S term that can be recovered by normalizing an interior antisymmetric formula. The actual low-part tilt lower (7), and especially the true endpoint signed comparison beyond the old fixed-height range, remain unresolved. No twin-prime proof is claimed.

## 6. True matching boundary upper, and why fixed-temperature positivity is not enough

The true boundary M_T(c) in (7) has a matching ORDER upper even at c=0. This follows from R71's positive free-largest-factor/moment proof, not from a true low-prime comparison. Set A_L=sqrt L/H. Uniformly for 0<=c<=C_0 with any fixed finite C_0,

    M_i(c) << S sqrt L A_L^c
             asy B_i A_L^(c-1),      i=T,M.            (10)

Here c=0 means the indicator a=1, with the usual 0^0=1. To see (10), use the same R71 growing micro free-largest upper (valid for k<=L^(1/3), say), now with the multiplicative weight assigning c to prime occurrences in (w,W] and 1 to prime occurrences above W. When the genuine largest prime r>W is split off, this weight depends only on the remaining fixed multiplier D=N/r; when r<=W, all of N is W-smooth and the raw positive Rankin upper is negligible even for bounded C_0. Partition r into its logarithmic-exponent bands lambda~2^-j. For lambda down to L^-1/4 the free-largest bound is lambda^-C S/D. For lambda<=1/2 the necessary D>=const x^(1-lambda) is lambda-smooth in the sense P^+(D)<=exp(lambda L). Rankin with sigma=1/(lambda L) obtains the factor exp(-c_1/lambda), paying lambda^-C upon summing these bands. This perturbation costs a bounded Euler-product factor uniformly for the prime weights in [0,max(1,C_0)], since p^sigma<=e and the reciprocal-log prime sum bounds sum(p^sigma-1)/p. The still smaller largest-factor range has the same raw pointwise bound and smooth Rankin exp(-c L^(1/4)) of R71. Thus the required positive sum is bounded by a uniform constant times S multiplied by the unrestricted weighted harmonic Euler product

    prod_(w<p<=W)(1-c/p)^(-1) prod_(W<p<=C_1 x)(1-1/p)^(-1)
       asy exp(c(.5H-log H)+.5H) = sqrt L A_L^c.

Repeated low prime powers are included exactly, and all factors exceed w. Constants absorb the original fixed Aw. This proves (10), including the zero limit without dividing by c.

In particular

    sum dT 1_(a=1) << S sqrt L,
    M_T(c)/(L V(W)) << S(1+o(1))  for 0<=c<=H^-2.

These are genuine true upper bounds at the needed ghost scale, not lower bounds. Moreover the small-temperature lower required in (7) is equivalent up to a vanishing fraction to a genuine W-rough true-neighbor lower: writing M_T(c) as its positive polynomial in c, for 0<=c<=H^-2 and t=1/H,

    0 <= M_T(c)-M_T(0)
       <= (c/t) M_T(t)
       << cH B_T/A_L = o(B_T/A_L).                    (11)

The inequality holds because all nonconstant powers have (c/t)^k<=c/t; (10) bounds M_T(t) by O(B_T/A_L), since A_L^(1/H) stays bounded. The same conclusion holds on M. Thus a low-temperature positive TRUE ghost of order S at this small radius cannot be inferred by ordinary moment bounds and does not avoid the actual W-rough lower; it would already give that lower with the same scale. It would still not pay the endpoint signed comparison (6).

There is a useful quantitative tradeoff even if one uses a much larger FIXED positive c in order to get a true lower by normal order. R68 establishes

    Omega(a)/H = [Omega(N)-Omega_(>W)(N)]/H -> 1/2

in actual true-cohort probability. For fixed 0<c<1 the typical event, or Jensen with the corresponding integrability, gives

    M_T(c) >= B_T L^((.5+o(1)) log c)

in the lower logarithmic-exponent sense (equivalently take each fixed positive tolerance on the upper count, then let that tolerance decrease after x). Hence

    M_T(c)/(L V(W)) >= (S/H) L^((1+log c)/2+o(1))

up to the fixed geometric constants. In particular this true boundary lower exceeds S by a power of L if c>e^-1. But the smooth-cofactor FALSE endpoint upper from the same free-largest estimate is now only

    << S [prod_(w<p<=W)(1-c/p)^(-1)-1]
       << S A_L^c.

Comparing the two exponent budgets, the exponent in this upper exceeds the exponent in the available boundary lower by

    (c-1-log c)/2 > 0     for every fixed 0<c<1.

The upper does NOT assert that the actual false endpoint contribution is this large; it says the available positive method cannot prove its smallness relative to the known lower by this parameter choice. At c=1 the exponents meet, rather than giving a strict constant gap. For fixed c the model (8), with the same Euler comparison, has boundary asymptotic on precisely the order S A_L^c (its low primes contribute prod(1+c/(p-2)), asy A_L^c). The squareful model removal remains harmless for fixed c in [0,1]. This checks the model scale on both sides of this comparison and explains why it cannot manufacture a strict favorable sign.

Finally the uniform moment upper (10) yields the usual one-sided Poisson-rate Chernoff upper for the actual LOW count Z=Omega(a): for fixed 0<alpha<1/2 use t=2 alpha<1 to bound P(Z<=alpha H), and for alpha>1/2 use t=2 alpha>1 to bound P(Z>=alpha H). Both logarithmic rates are at most -I(alpha|1/2) with the notation of R68. At zero count (10) gives the more precise upper P(Z=0)<<A_L^-1=H/sqrt L. No matching lower follows. A fixed-c ghost lower of model order would require enough actual lower-count mass, e.g. a lower rate at the count tilted toward cH/2 with the appropriate subleading normalization. At the small radius c<=H^-2 that eliminates the smooth composite endpoint, (11) shows the precise need is a positive-fraction true lower P(Z=0)>>H/sqrt L. Even just a logarithmic rate bound L^(-1/2-o(1)) there would not guarantee the required H/sqrt L prefactor at a fixed positive S scale. It is not enough to have normal order or any of the previously proved upper deviation rates. And this boundary lower alone, if established, would still leave the signed true endpoint comparison in (6) outside the old fixed-range Type II theorem.
