# Genuine full-profile correlation averaged over independent prime translations

This result concerns the **raw arithmetic correlation**, with true common full ordinary profiles on both sides. Averaging the actual translation independently of those profiles permits a stronger gain than the fixed-shift ideal norm estimate. It is not a polynomial opposite-divisor Type II theorem: the required independence of the shift is stated explicitly below. In particular no assertion is made about the q-dependent higher residue label or allocation in the R100 polynomial-pin problem.

We use external Dirichlet GRH, the elementary product/partition argument of R99 for actual Wrough integers, and the local Fourier-to-Mellin identity and all-center decomposition of R52 (whose precise inequality and proof were saved there). No new arithmetic independence of the two profiles is assumed.

## 1. Statement

Let L=log x, H=log L, W=exp(sqrt L), and take U=x^{u+o(1)}, V=x^{v+o(1)}, X asymp U V with fixed positive height margins u,v. The true row m is in [U,2U], alpha(m)=I_prime(m)-B(m) I_Wrough(m), where B is the true complete log-cell ratio, on log cells of width Delta=x^{-eta} for a sufficiently small fixed eta>0. Cell choices and actual interval trimming are those of R99; in particular this is a new legitimate finer proxy, not a power-discrepancy assertion about an arbitrary old coarser proxy.

Fix beta<kappa<1/2, where the actual moving weight ell=L^beta has the R92 geometric margins. Consider

    F(n)=Psi(n/X) sum_{m h=n} alpha(m) C(h),

where Psi is a fixed smooth compact height cutoff and the complete actual other source factors, ordinary prime slots, phases, restrictions and moving group weight are included in C(h), supported h~V. Assume only |C(h)| <= exp(O(ell H^2)) L^C tau(h)^C. This is the actual pointwise magnitude bound of the moving carrier; the group primes are below W and so are in h, not m. Let G be the complete actual other endpoint sequence, or any sequence with squared norm <= X exp(O(ell H^2)) L^C and polynomially comparable position support. Both F and G are fixed before the translation is selected.

Take Q=x^delta with 0<delta<log X/log x bounded away from equality, and j a nonzero W-smooth integer of subpower size (fixed j permitted). Give actual primes q in (Q,2Q] their normalized positive reciprocal weights w_q. Then, for some fixed c>0 and all large x,

    | X^{-1} sum_{q~Q prime} w_q sum_n conj(F(n)) G(n+jq) |
       << exp(-c L^kappa).                                          (1)

Any fixed additional smooth height factors of the two endpoints, already included in F,G, are allowed. If the weights or profiles are changed with q, (1) does not by itself estimate the resulting sum.

## 2. Principal row control at three distinct Mellin time ranges

Choose a with 1/2<a<1-kappa and set R=exp(L^a). The actual Wrough density in a fine polynomial-long log cell is V(W)=prod_{p<=W}(1-1/p) with relative error exp(-c_1 sqrt L H). Indeed use two consecutive Bonferroni truncations of degree h asymp c_2 sqrt L with c_2>0 fixed sufficiently small. The omitted positive gap is <=(e sum_{p<=W}1/p /h)^h=exp(-c_3 sqrt L H). All divisor moduli and the number of terms are <=W^{h+1}=x^{c_2+o(1)} (the squarefree products are distinct integers), and a cell of length U Delta has power-long margin over this level. The CRT rounding errors are power-small after normalization by the true V(W). GRH prime counts on the same cells have fixed-power relative error. It follows uniformly on the actual row that

    B(m)=1/(V(W) log m)+O(exp(-c_4 sqrt L H)).                     (2)

Let b(m)=1/(V(W) log m). Replace B by b, then remove from that rough part the integers with largest prime <=R. The replacement for F is negligible in its full L2 norm at scale sqrt X exp(-c_5 L^{1-a}H). For the first change use (2) and the ordinary fixed divisor moments. For the second change a literal Rankin bound gives

    sum_{m~U, P^+(m)<=R}1/m << exp(-c_6 L^{1-a} H).

For example put s=d H/log R with fixed 0<d<1-a, use U^-s prod_{p<=R}(1-p^{-1+s})^-1. The log of the product is O(H+L^d) by real prime harmonic summation (even the all-integer bound for the weighted tail suffices with a loss O(H L^d)), while s log U has size L^{1-a}H. Cauchy with any fixed ordinary divisor moment gives the same exponential order with a smaller constant when the summand carries tau(m)^C. Explicitly the squared convolution contribution on m in this set is bounded by exp(O(ell H²)) times sum_{m~U, smooth} tau(m)^C * (X/m) L^C, using tau(mh)<=tau(m)tau(h) and the fixed divisor-moment bound for h. Since 1-a>kappa>beta, all such costs are absorbed. The prime component m~U is unchanged. Denote the remaining **actual** row by alpha_R=I_prime-b I_{P^->W, P^+>R}. By exact full-cell centering, the two cut-cell bounds, (2), and the above Rankin bound, every row subinterval has normalized unsigned-in-magnitude signed sum <= exp(-c_7 L^{1-a}H). Bounded-variation partial summation therefore gives

    |A(t)|=|sum alpha_R(m) m^{-1+it}|
          << exp(-c_7 L^{1-a} H)(1+|t|).                         (3)

Here and below the sum may be over any cut interval or carry the original smooth row factor.

For the intermediate times partition the actual rough m by its largest prime VALUE p>R, write m=b0 p. If p repeats, b0 retains p and the allowed endpoint is p>=P^+(b0), not a fictitious squarefree condition. In the genuine prime interval of height U/b0, GRH twisted PNT in the principal case, with its oscillatory prime-integral main, gives a reciprocal sum bounded by L^C[(b0/U)^{1/2}+(1+|t|)^{-1}]. This holds after the real partial summation for the smooth b(m); the same bound applies to the prime row. Summing over b0<=2U/R gives

    |A(t)| << L^C[ exp(-L^a/2)+(1+|t|)^-1].                     (4)

There is also the long time, square-root-plus-subpower version

    |A(t)| << exp(C_0 sqrt L H)[ U^-1/2+(1+|t|)^-1],              (5)

uniformly at any fixed polynomial imaginary height. To see this use the exact finite cycle-index expansion of R99 with K=O(sqrt L), for the Wrough product and separately for the same product with all primes <=R; their difference is the retained rough row. For the principal prime-block polynomial the GRH twisted prime main at s=sigma+i v shifted by it is bounded on 1/2+1/L<=sigma<=1+1/L by L^C[1+U^{1-sigma}/(1+|t-v|)]. This follows by the real prime-integral and its integration by parts; the prime-power and GRH square-root errors have a fixed log bound in the reciprocal block. For the blocks with merged exponent >=2 the absolute reciprocal bound is L^C, exactly as in R99. In the finite-product half-integer Perron integral bend the contour to

    sigma(v)=max(1/2+1/L, 1+1/L - log(1+|v-t|)/log(2U)).

No singularity is crossed, since the actual polynomials are finite. On this curve each prime-block factor is L^C, the path-length element is O(dv) and U^sigma(v) << sqrt U+U/(1+|v-t|). The integral of 1/((1+|v|)(1+|v-t|)) is O(log(2+|t|)/(1+|t|)); the plateau sqrt U costs only a fixed polynomial in L from the height exp(L²). The same absolute finite-polynomial support bound and truncation/horizontal estimates as R99 apply: the total possible support is exp(O(L^1.5)), negligible against this chosen truncation. The 1/g! cancels the absolute partition sum g!, and the exponent/term count is exp(O(sqrt L H)). This gives (5) upon division by m and real smooth partial summation. For nonprincipal characters of a W-smooth modulus, alpha_R instead satisfies the uniform U^-1/2 exp(O(sqrt L H)) bound of R99, by the same difference of finite prime ranges and smooth coefficient.

Choose T1=exp(c_8 L^{1-a}H) with c_8 small, T2=exp(C_2 sqrt L H) with C_2 sufficiently large compared with C_0. On |t|<=T1 the squared integral using (3) is exp(-c_9 L^{1-a}H). On T1<|t|<=T2, (4) gives the same order because a>1/2, and the (1+|t|)^-2 tail costs O(1/T1). Beyond T2 the decaying part in (5) gives an even smaller integral; the U^-1 part is paid by the ordinary mean value of the remaining factor polynomial, as below. These cutoffs are chosen with strict margins, before x, and are not limits of an assumed density model.

## 3. Actual Fourier energy around all W-smooth rational centers

For a W-smooth modulus d=x^o(1) and inverse arc-width B0 of fixed positive polynomial height, B0/X power-small, use the actual local Fourier-to-Mellin identity of R52 with the shortened time X/B0 and the exact gcd-sector sum over all a mod d. It applies to the genuine product F_R with alpha_R, since m is a unit modulo d. In a gcd sector g|d, h=g h0, the reciprocal coefficient squared sum is <=exp(O(ell H²))L^C tau(g)^C/(g V) and the pointwise reciprocal sum is <=exp(O(ell H²))L^C tau(g)^C/g. Consequently its time integral has bound exp(O(ell H²))L^C tau(g)^C[T/(g V)+1/g²] on every interval of length T, by the ordinary Dirichlet polynomial mean value (all fixed phases and true coefficients retained). Smooth height cutoff separation costs fixed log powers and Schwartz tails; translations of the time interval do not affect this mean bound. Exactly as in R52 (7)-(10), complete additive/character orthogonality cancels the number of nonprincipal characters with their 1/phi(d/g) factor. There is at most one principal row character per gcd sector; its extra weight is <=g L^C and sum_g tau(g)^C/g is bounded by a fixed power of L. Thus (3)-(5) and the genuine nonprincipal square-root bound yield

    X^-1 sum_{a mod d} integral_{|b|<=1/B0}
               |Fhat_R(a/d+b)|² db
     << exp(O(sqrt L H)+O(ell H²)) [d/B0+d/U+d(B0/X)^2]
        + exp(-c_10 L^{1-a}H).                                  (6)

In the first bracket the term d/B0 is from T/(UV), d/U from the short mean-value remainder, and d(B0/X)^2 from the exact local Fourier-to-Mellin approximation. These are precisely the R52 terms, now with the whole-Wrough square-root plus subpower cost. The principal low/intermediate/high-decaying squared contributions are paid once by the preceding time split and pointwise true residual factor bound; the principal U^-1 term is part of the first bracket. No coarse multiplication by d of the principal exception is used. All the first-bracket terms are power-small when d is subpower and B0, X/B0, U have fixed polynomial margins. The original F-F_R can be handled by its GLOBAL L2 error after the Fourier union is formed; it need not be paid once per denominator.

## 4. Actual prime-shift averaging

Define the genuine normalized multiplier K(theta)=sum_{q~Q prime} w_q e(j q theta). Use Dirichlet approximation for j theta=a/r+b, 1<=r<=sqrt Q, |b|<=C/(r sqrt Q), reduced a/r. The normalized reciprocal prime sum in this range obeys

    |K(theta)| << L^C [1/phi(r)+sqrt(r/Q)(1+Q|b|)]
               << L^C [1/phi(r)+sqrt(r/Q)+r^-1/2].                (7)

Indeed r<q so no nonunit primes in the interval; expand the additive phase in reduced-unit multiplicative characters using the exact Gauss coefficients whose l1 norm is <=sqrt(phi(r)). GRH for each nonprincipal prime character gives O(sqrt Q L^C) in counting normalization, and real partial summation for the smooth harmonic weight and e(bt) costs 1+Q|b|. The normalized principal Gauss coefficient is mu(r)/phi(r); its bounded main and prime-count error are covered by (7). On r>exp(L^kappa), the bound is exp(-c_11 L^kappa), uniformly also at r=sqrt Q.

The remaining arcs are contained in the union over r<=exp(L^kappa) of ALL rational centers with d=|j|r and B0 comparable to |j|r sqrt Q. Each d is W-smooth (including the assumed j), of subpower size. There are exp(L^kappa) such denominator families. In (6) all first-bracket terms are power-small, since B0=x^{delta/2+o(1)} and delta<log X/log x with margin, while 1-a>kappa makes their summed principal exception still exp(-c L^{1-a}H). It follows that the actual union's F_R energy is << X exp(-c L^{1-a}H). The global approximation error from §2 gives the same true F energy bound on this union. Finally use the exact additive Fourier pairing for the common sequences F,G. Outside this union apply (7) and the GLOBAL L2 norms. Inside the union use |K|<=1 and Cauchy with the just-proved actual F energy and the true G norm. Since beta<kappa all moving magnitude factors are harmless. This establishes (1).

An analogous averaged result for a uniform interval of actual integer shifts uses only the elementary geometric multiplier and the denominator j (or zero), with the same centered-row energy proof.

## 5. Arithmetic boundary of this improvement

The improvement is an actual full-profile raw pairing with an independently averaged translation. It does not use the uniform ideal norm, and so need not contradict its fixed-frequency lower or the positive individual-root moment floor. In the real polynomial opposite-pin problem, however, the shifts k=qj carry a q-dependent higher residue label of modulus about q², the individual e-integrality relation, and the true pulled-back allocation and endpoint masks. Those actual q-dependent phases cannot be dropped from a signed sum or passed through (7) by taking absolute values. The uniform bounds in (1) concern common profiles; an arbitrary coefficient depending on q and n can align with the shift phase. To use this architecture in that problem one needs a new exact separation of the q-dependent higher label, or a different positive combination of tests that genuinely produces an independent prime-shift average. No weighted Chen lower, true adjacent-prime lower, or new terminal endpoint is claimed.
