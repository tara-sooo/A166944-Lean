# Independent three-site pressure check and an exact common-divisor supply

Paper check of the lead's readout on the actual full-prime population of `round-11/one-root-content.md`, using the full exact-content law `round-12/true-residual-fibre-transfer.md` (1a). The actual E(p)=gcd(p+2,M(p)) is the full upper-supported part of p+2. No catalogue of unknown upper primes is used to define this measurement. This is not a new strict lower bound proving infinitude.

## 1. Fixed sites and exact finite price

Let N be the nonzero number of actual input primes, B→infinity, L=log B, Y=floor(B^sigma), 0<sigma<5/12, D_p=min(E(p),Y), k(d)=floor(log_2(B/d)), c_d=2^k(d). At the *fixed* sites (0,1/2,1) put

    T=sum_p c_(D_p) e_p @0 ⊗ e_p @1/2 ⊗ e_(D_p) @1.

For d with n_d=#{p:D_p=d}>0, its genuine class is a width-1/2 ordinary copy wire of dimension n_d at the first two points and a fixed pure unit vector at point 1, multiplied by c_d. Its local price at 2 and lambda=1/2 is .5log n_d−.5 k(d)log2. Classes have disjoint alphabets at ALL three points. Overall width is 1. The direct-sum law ([Eto, Definition 5.12](https://arxiv.org/html/2612.39031v1)) gives for every admitted local functional

    exp P(T)=sum_(d:n_d>0) sqrt(n_d / 2^k(d)).

This depends neither on a chosen representative root nor on the count n_d used to choose the integer weights: c_d uses only the actual dyadic residual scale B/d.

Normalize the pressure by A(B)=sqrt(B/N) exp P(T). Exactly

    A(B)=sum_d sqrt(d n_d/N) f(log_2(B/d)),
    f(t)=2^(fractional_part(t)/2),    1<=f<sqrt2.

## 2. Finite-palette asymptotic and the two-sided power spectrum

If the entire upper palette is a fixed finite S of size R≥1, for d<Y the uniform actual law in one-root-content.md (4) gives d n_d/N=C(d)+o_S(1) with C(d)=product_(q∈S, q∤d) (q−2)/(q−1). On the interior using every colour, C=1; the boundary costs O_S(L^(R−1)), and the uniform square-root error is o_S(1) per summand. The combined class d=Y, including any actual equality E=Y and all capped roots, contributes O_S(L^((R−1)/2)) by the capped-tail bound (include E=Y in that estimate). It is negligible. This handles the possibility that the numeric cutoff Y is itself supported on S.

The exponent simplex has cardinality (sigma L)^R/(R! product_q log q)+O_S(L^(R−1)). Its log_2(d) phases are asymptotically equidistributed mod 1. Indeed for each nonzero integer Fourier index j, sum first over the exponent of any fixed q in S. Each inner geometric sum is bounded by 2/|1−exp(2pi i j log_2 q)|, since q odd prime implies log_2 q irrational. There are O_S(L^(R−1)) outer exponent choices. The shift by log_2 B multiplies by a unit phase. Dividing by the simplex cardinality gives zero limit for every such j. Weyl's criterion and the bounded Riemann-integrable function f (one jump on the circle) give its mean 2(sqrt2−1)/log2. Therefore

    A(B) ~ [2(sqrt2−1)/log2] (sigma L)^R/(R! product_q log q).

If U is infinite, choose any fixed finite S first. For all S-supported d<Y the exact **full E** law of true-residual-fibre-transfer.md (1a) is uniformly >=c N/d for large B, since its Euler product is bounded below by a fixed positive constant. The product factors involve the full U, not a simulated partial-content tag. Summing those distinct true d classes gives A(B)≫_S L^|S|, and hence A(B)/L^a→infinity for every fixed a. This uses only the supplied exact-cohort theorem, not independence of primality.

For the power exponent let kappa be the actual upper-colour counting exponent. For d<Y, trivial progression counting gives d n_d/N≪L. If s>kappa and s<1, the number of U-supported d≤Y is O_s(Y^s), by the convergent supported-product Dirichlet sum. The capped term is at most O_s(sqrt(L Y^s)), since Y n_Y/N≪ L Y sum_(d supported, d≥Y)1/d ≪_s L Y^s. For kappa=1 use the trivial #classes≤Y and capped term≤sqrt Y. These prove limsup log A/L≤sigma kappa. For kappa>0, the ordinary squarefree smooth-product construction on the upper-colour subsequence from one-root-content.md (6), with d<Y, has at least B^(sigma(kappa'−1/D0)-o(1)) such d for each fixed kappa'<kappa and large fixed D0. The true exact law (1a) gives d n_d/N≳1 in each, not an aggregate count of partial-tag incidences. Send D0→infinity and kappa'↑kappa to prove the reverse exponent. For kappa=0 the fixed positive palette already gives lower exponent zero. Thus the claimed pressure spectrum is correct. These asymptotics rest on the cited exact-content/AP estimates; no new lower on kappa is obtained.

## 3. Exact divisor-incidence supply, without a separate full gcd label per root

Here is a same-layout equivalence providing a genuine alternative input for the pressure, without changing the monomial/height carrier or the prime population. Form a tensor S_* with the same first two p copies. At the last site its branch for p is

    \sum_(d | p+2 AND d | M(p)) c_d e_d         if E(p)<Y,
    c_Y e_*                                   if E(p)≥Y.

The symbol * is a fixed numeric-index-Y sentinel, distinct from all actual divisor labels d<Y. In the first case every actual common divisor is used, including d=E(p); this is not the set of divisors of a selected subpalette. The second case uses only the genuine cap event, not the exact value of E(p). The simultaneous divisor-incidence signals for the two true scalar entries p+2 and M(p) can be combined by the one equality contraction e_d⊗e_{d'}↦δ_{d=d'}e_d at the last site if those signals are available. No external factor search is needed for this abstract physical identity; the divisor condition is a supplied mathematical incidence.

There is a single fixed **integral** last-site map from T to S_*:

    e_d ↦ sum_(a|d) (c_a/c_d) e_a    for d<Y,
    e_Y ↦ e_*.

All ratios are nonnegative integral powers of 2 because a≤d implies k(a)≥k(d). Consequently P(S_*)≤P(T) at every admitted finite place (and H too). There is an exact reverse asymptotic restriction, with no place-specific choices: in S_*^tensor M, at site 1/2 project p-words to those having total input index sum sum_i D_(p_i)=s. At site 1 project words to total output index s, counting the sentinel as Y. Each surviving output d_i≤D_(p_i) and sums equal, so each is equal. The resulting tensor is exactly the corresponding slice of T^tensor M, including its original weights and physical p tags. Site 0 is unchanged. There are at most MY+1 slices. Their addition is an integral point map from the same-site direct sum, giving

    M P(T) <= M P(S_*) + log(MY+1).

Let M→infinity with the original B, Y, array and place fixed. Thus **P(S_*)=P(T)** for every admissible local or geometric functional, not merely an inequality in one chosen place. If only E<Y roots are retained, the sentinel is unnecessary and exactly the same proof gives equality between the true low-class pressure and the all-divisor-incidence tensor there. In particular this is an integral direction of supply from the compressed content tag and an equality of price for the real common-divisor incidence. The original root is not reselected across divisors, and the cap tail does not pretend to supply actual divisors of Y when Y is not a divisor of E.

This permits a future nonlocal lower bound to target instead the simultaneous divisor signals of the two original entries, with only the cap event required. It does **not** prove that those signals can be recovered by free point maps from their original small-dimensional scalar/height vectors. In particular having a p-tag at site 1/2 does not let site 1 perform p-dependent Bézout maps for free. The genuinely missing positive transfer is a lower of this same divisor-incidence pressure from the original physical input that exceeds its finite-palette law; the exact local pressure identities above do not provide it. No multiplicity, number-field degree, or arbitrary all-place sum has been used as a substitute.
