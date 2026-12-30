# Opposite-symmetry half-products are exactly parity balanced

Use R140--142's actual odd fixed-difference-2 half-slab, `L=log x`, `M=Pi_2 x/L^2`, both orientations, and `C(X,Y)=sum X(m)Y(y)/M`. Not the separate R139 raw-Vaughan ledger. This note studies the proposed same-parent product `Psi(m)=W_f(m)W_g(m)`, with each W the literal squarefree half-divisor weight. We establish an exact *ordinary signed mass balance* across the two factor-count parities. It implies that even the usual independent-product main coefficient for the missing true shifted comparison would be compatible with the opposite-parity countermeasure C*. We also locate the actual modulus sector preventing a direct half-level proof. Neither this ordinary mass theorem nor the model calculation is a true shifted-product asymptotic.

## 1. The exact polynomial theorem

Let f,g be arbitrary fixed real polynomials satisfying

    f(1-t)=-f(t),  g(1-t)=g(t),
    f(0)=g(0)=1, f(1/2)=g(1/2)=0.                              (1)

We do not require nonnegativity for this theorem. Put

    w_b(t_1,...,t_k)=sum_{S subset [k], t_S<=1/2} (-1)^|S| b(t_S),
    t_S=sum_{i in S}t_i, t_i>0, sum_i t_i=1,
    J_k= 1/k! int_{simplex} w_f(t)w_g(t) / prod_i t_i dt_1...dt_(k-1).

For k=1 use the degenerate integral equal to the value at t_1=1. These are the ordinary genuine distinct-prime-product coefficients from the literal half-slab (see R135 and R140); J_k may be signed. Complementing S shows that on odd k, `2w_f` is the unrestricted f finite difference; on even k, `2w_g` is the unrestricted g finite difference. Consequently `J_k=0` identically for odd k>deg f and for even k>deg g. Also the half function b_+(t)=b(t) on t<=1/2 and zero above is Lipschitz, by (1). Pairing subset terms with and without the smallest t_i gives

    |w_f w_g| <= 4^(k-1) Lip(f_+) Lip(g_+) (min_i t_i)^2.       (2)

Thus every contributing fixed-degree simplex integral is absolutely convergent, including its shallow boundaries. The signed sums over k are finite.

**Theorem.** Under (1), the ordinary odd and even signed masses of Psi are exactly equal:

    S_odd = sum_{k odd} J_k = sum_{k even>=2} J_k = S_even
          = -g'(0)/2 - (1/2) int_0^(1/2) f(t) g''(t) dt.      (3)

In particular (3) is not specific to the adopted degree-eleven f. If one changes to any other pair of fixed opposite-symmetry polynomials satisfying (1), the same exact parity balance holds.

**Proof.** Write f(t)=sum_j c_j t^j, g(t)=sum_j d_j t^j. For any polynomial b define the following normalized Beta half integral, including its endpoints:

    B_b(j,A) = (j-1)!/[(A-1)!(j-A-1)!]
              * int_0^(1/2) s^(A-1)(1-s)^(j-A-1)b(s) ds, 0<A<j;
    B_b(j,0)=b(0)=1, B_b(j,j)=0.

The beta formula arises exactly from partitioning the positive simplex into two sub-simplices, one indexed by a subset S and the other by its complement, at fixed sum s. The full Dirichlet monomial integral before restriction is `prod_i (a_i-1)!/(j-1)!`. In the odd k case expand the complete f difference. Every surviving monomial has all exponents a_i≥1 and sum j, with coefficient

    (1/2)(-1)^k c_j j!/prod_i a_i!.

Multiply by the remaining half-sum w_g, divide the integrand by the reciprocal prime-product density denominator prod t_i, and integrate. For a subset of size l with `A=sum_{i in S}a_i`, the monomial integral equals the full Dirichlet integral times `B_g(j,A)`. Let `T(z)=-log(1-z)`, `T_l(A)=[z^A]T(z)^l`, with `T_0(A)=1_{A=0}`. Grouping the compositions by l and A gives the finite exact formula

    J_k = (-1)^k/(2 k!) sum_{j>=k} c_j j
                sum_{l=0}^k (-1)^l binom(k,l)
                sum_{A=0}^j T_l(A) T_(k-l)(j-A) B_g(j,A),       (4)

when k is odd. For even k>=2, precisely the same formula with `d_j` and `B_f` interchanged is valid. All sums are finite because of the complete polynomial difference; (2) independently justifies the integrals. For odd k=1 formula (4) gives one via f(1)=-1, and no invalid zero-dimensional Beta density is required because only A=0 or j occurs.

Now sum (4) over odd k for each fixed j. The signed subset coefficient after removing the common factor -1/2 becomes the coefficient of `u^A v^(j-A)` in

    sinh(T(v)-T(u)) = ( (1-u)/(1-v) - (1-v)/(1-u) )/2.         (5)

For j=1 its A=0 coefficient is 1 and its A=j coefficient -1, multiplied by B_g(j,j)=0. For every j>=2 the weighted A sum is

    (1 - B_g(j,1) + B_g(j,j-1))/2.

For j=2 the two middle terms cancel, as they should. This follows by reading (5): A=0 and A=j give coefficients +1/2 and -1/2 respectively, the latter contributes zero; A=1 gives -1/2 and A=j-1 gives +1/2 for j>=3, all others zero. Therefore

    S_odd = -(f'(1)+f'(0))/4
            -(1/4) int_0^(1/2) g(t)(f''(t)-f''(1-t)) dt
          = -f'(0)/2 -(1/2) int_0^(1/2) g(t) f''(t) dt.      (6)

The signs here are important: from the normalized Beta density, `B_g(j,1)=(j-1) int g(t)(1-t)^(j-2)dt`, and `B_g(j,j-1)=(j-1) int g(t)t^(j-2)dt`. The first derivative identity uses antisymmetry of f. Integrate (6) by parts twice using (1): `int g f'' = -f'(0)+g'(0)+int f g''`, yielding (3)'s last expression.

In the even case the coefficient generator, after removal of the common +1/2, is instead

    cosh(T(v)-T(u))-1 = ( (1-u)/(1-v) + (1-v)/(1-u) )/2 - 1.

There is no degree-one term. For every j>=2 the weighted A sum now is

    (1 - B_f(j,1) - B_f(j,j-1))/2.

At j=2 the middle exponent has coefficient -1, agreeing exactly with the two displayed subtractions. Consequently

    S_even = (g'(1)-g'(0))/4
             -(1/4) int_0^(1/2) f(t)(g''(t)+g''(1-t)) dt,

which equals (3) by symmetry of g. This proves both identities without any interchange over infinitely many degrees. QED.

## 2. The precise adopted product and actual source meaning

For the accepted `f(t)=F(1-2t)`, with

    F(s)=(30800s^3-114576s^5+186252s^7-143220s^9+42525s^11)/1781,
    g(t)=(1-2t)^2,

both signs are eliminated above degree eleven: on even k>=4 the W_g factor vanishes; on odd k>=13 W_f vanishes. Here the even mass is just the true semiprime mass with weight `A_Psi=A_f A_g`:

    I = S_even = int_0^(1/2) A_f(t) A_g(t)/[t(1-t)] dt
               =4 int_0^(1/2)(1-f(t))dt =2695/3562.

The theorem says S_odd=I also. In particular the *whole* ordinary Psi mass in units x/(2L) is 2I, not I+1. The companion Fraction calculation (4) gives the exact odd-degree accounting

    k      J_k
    1      1
    3      -8283/28496
    5       3773/113984
    7       8921/683904
    9       187/170976
    11      7/227968
    sum     2695/3562.

This is an actual ordinary weighted-prime-product main: for fixed h>0 use PNT/Mertens on genuine distinct-prime interval products with all factors>x^h and exact factor logarithms, using the standard ordered-box and final prime interval argument of R135. The coefficient for each k is J_k restricted to t_i>=h. For the discarded shallow part choose the largest prime as the last slot and the smallest prime q<=x^h as a marked one; (2) supplies `(log q/L)^2`. As in the audited R140 tensor fixed-degree tail proof, the remaining k-2 reciprocal prime sums cost `O_k((1+log(L/log q))^(k-2))`, while the actual last prime interval on a dyad costs `O_k(x/(L*product of other primes))`. Partial summation gives a relative shallow bound by `O_{f,g,k}(int_0^h t(1+log(1/t))^(k-2) dt+o(1))`. This tends to zero, proving the full ordinary coefficient, by finitely many degrees only. The same proof in C* matching blocks uses the true final prime in its interval of relative width exp(-L^(.25)), exactly as in the audited R140 tensor note; its length remains polynomial at each fixed k after choosing the largest prime last. No assumption of a genuine independent *shifted* profile probability is in this argument.

## 3. Why even an unbiased full-product transfer would not break the existing parity control

On a fixed h-rough population, C* uses the genuine actual separate-coordinate ordinary profiles, the arithmetic factor, and the parity multiplier `1-(-1)^(k+l)` for parent and opponent degrees. The multiplier is exactly two for opposite parity and zero for same parity; C* does not impose the literal shift relation. Over both orientations its ordinary unmultiplied normalized product coefficient for parent bare mass I_1 and opponent bare mass I_2 is 2 I_1 I_2, as in R140 tensor Eq(7). The model with *no* such parity multiplier (the usual parity-unbiased independent-product expectation) would therefore give, for a true P opponent,

    C_unbiased(Psi,P) main = 2(S_odd+S_even)=4I.

The parity control instead gives `C_*(Psi,P) main=4 S_even=4I`, since P is odd. For a true semiprime opponent with any fixed bounded weight A_c(t)=O_c(t) at the small endpoint, its ordinary weighted coefficient is a_c, and the same two expectations give respectively `2a_c(S_odd+S_even)` and `4a_c S_odd`, both equal 4a_c I. The h-to-zero passage follows from the finite-degree (2) bound and A_c's shallow tail; the subpower parity gate omitted in C* carries o(M) of these particular weighted pairings. In particular the explicit new predictions for the adopted polynomial product are

    C_*(Psi,P) -> 5390/1781,
    C_*(Psi,A_f) -> (5390/1781) a_f,
    C_*(Psi,A_g) -> (5390/1781) a_g.                           (7)

These are simultaneously exactly the unbiased independent-product coefficients. This is stronger than merely saying that the existing ordinary linear moments are compatible with C*: even proving the **new whole quadratic comparison at its ordinary expected main** against these sources would not exclude C*. The reason is the exact parity-balance theorem (3), not an assertion that existing AP knows (7) on the true difference-2 pairs. In the h-fixed truncated problem the restricted odd and even integrals can differ; the equality is proved for their full masses, and their shallow differences vanish as h decreases, so one should not impose exact equality at a particular fixed h. Individually or shape-restricted odd versus even signed product tests, unlike (7), can still distinguish the model; their actual natural-scale shifted comparison remains unpaid.

## 4. Actual divisor expansion: the concrete unpaid high union, and all single half-filters ruled out as an exact substitution

The direct product on a squarefree parent m has exact divisor pairs d,e<=sqrt(m) with terms `mu(d) mu(e) f(log d/log m) g(log e/log m)`; evaluating against true P or A requires the literal modulus `[d,e]`. On the sector `[d,e]<=sqrt(x)/L^B`, after the usual squarefree-mask expansion and log slack, the already verified R140 genuine P/product BV gives arbitrary-log transfer. The two-index weights group as divisor-power multiplicity of the lcm; their bounded polynomial log powers and exact (log m)^(-j) factors are treated as before. This is a signed comparison *of that selected low sector*, not of the whole product. The weights when grouped by lcm on the omitted sector are not automatically well-factorable. Existing R140 quadratic boundary estimates apply when the individual factors are near sqrt, not when their union is large.

There is a direct arithmetic obstruction to using the complement switch alone to restore all moduli. For squarefree m, separate the four disjoint cells by logs `a=log gcd(d,e)/log m`, `b=log(d/gcd)/log m`, `c=log(e/gcd)/log m`, `d_0=log(m/[d,e])/log m`. They sum to one. The four ordered pair representatives obtained by individually complementing d or e have union log heights precisely `1-a,1-b,1-c,1-d_0`. Thus if all four cell heights are below 1/2, **none** of these representatives has a half-level modulus; the same conclusion for any larger target exponent B<1 follows when each cell height <1-B. On genuine three-factor parents with all t_i in small distinct open bands around 1/3, take d=p1,e=p2. Both individual weights are strictly inside the half cut (their values are positive for the adopted f,g), but every complement representative has union height >5/8. In the actual lcm group `[d,e]=p1 p2`, its positive coefficient is exactly `f(t1)g(t2)+f(t2)g(t1)`, since the product p1p2 itself is outside the individual half cut and both single-prime divisors are inside. No midpoint damping or cancellation with other representations of this same lcm removes it. These ordinary genuine parent profiles exist in positive volume. This shows the direct complement switch fails on an open sector, and the currently available prime WF level <5/8 cannot justify a direct such modulus sum. It does not rule out a new global switching cancellation, or assert the existence of any specific number of true prime opponents in these profiles.

There is also no exact collapse of the product into a single half-filter while retaining the actual prime/semiprime values. Indeed suppose a fixed continuous single half-filter b satisfies `W_b=Psi` on every bare squarefree profile. Its prime value forces b(0)=1; its two-prime value forces uniquely

    b(t)=1-(1-f(t))(1-g(t))=f(t)+g(t)-f(t)g(t), 0<t<=1/2.

For the adopted f,g this candidate already has `W_b(1/4,...,1/4)=-9004839/3647488` although Psi is identically zero at degree four. Thus continuity yields distinct ordinary factor profiles of failure within any fixed h<1/4. More generally the candidate equals `g + f(1-g)` on the half range. For even sufficiently large k the g half-sum vanishes by symmetry and polynomial degree; the antisymmetric polynomial `f(1-g)` is nonzero by (1). The R140 all-even sign obstruction applies also with endpoint value zero: its Legendre integration by parts cancels the arbitrary F(1) exactly against the empty subset, and the first nonzero derivative monomial gives alternating nonzero even-degree simplex means as before. Thus the candidate has nonzero even sums for arbitrarily large k, while Psi always vanishes on even degrees beyond deg g. The attempted exact single-half identity fails for every nontrivial polynomial pair (1) if all degrees are allowed. This does not prohibit a new inequality or other arithmetic identity with an actual signed error estimate. Indeed the candidate has b'(0)=0, so its independently known true linear moment is zero at natural scale, unlike the nonzero product prediction (7); replacing Psi by b without checking the high-factor remainder would be an erroneous conclusion.

**Status.** The new theorem (3) and exact numerical certificate eliminate the enticing route that would merely evaluate the opposite-symmetry product at its ordinary expected coefficient and then claim a parity advantage. Literal complement switching also fails on the above open high-lcm sector. Neither result proves that a genuinely parity-sensitive *conditional* signed comparison is impossible. No actual whole-product transfer, positive signed surplus, or twin lower has been proved. This is an independently reproducible mathematical obstruction, with exact rational calculation and only the already audited R140 ordinary product and C* block laws applied to the now finitely supported Psi.
