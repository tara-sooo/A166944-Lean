# The actual Eisenstein shifted-prime support: logarithmic-level distribution and a dominant split prime

2026-12-27. This note uses the stronger stated results of Scott D. Hughes, [*Two-point Chowla and multiplicative functions at shifted primes*, arXiv:2612.15815v1](https://arxiv.org/pdf/2612.15815), in their precise ranges, and classical analytic number theory. Its new conclusions are paper deductions conditional on accepting those published theorem statements with their cited literature hypotheses; this is not an independent Lean verification of that work. All counts below concern actual rational primes, not a representation-weighted norm model. The target P₂ with this prescribed field still is not supplied.

Let L=log X, H=log L, and use the same actual support S_X as in the Eisenstein audit: m=p+2, X<p<=2X prime, p≡5 (mod 6), m squarefree and every prime divisor of m split in Q(sqrt(-3)), i.e. congruent 1 modulo 3. Let

    b(n)=1_{n squarefree, all prime divisors congruent 1 mod 3}.

This is multiplicative, including b(1)=1. A large prime p with b(p+2)=1 already satisfies p≡5 mod 6, so the predicate is precisely the desired support. All such m are primitive Eisenstein norms by the class-number-one norm property; there is no norm-representation multiplicity in the count.

## 1. A stronger one-site theorem gives an asymptotic for S_X itself

Do not use just the uniform bounded-function estimate of Hughes Theorem 3. Its error is indeed too large for this sparse support. His Theorem 7, p. 3, with majorant F and harmonic-density parameter δ, improves the log-weighted prime/Cramér comparison error to

    X L^{-1-δ/2+η} exp(sum_{q<=X} F(q)/q).

It applies to F=b, divisor bound C=1, δ=1/2, fixed E0 from Mertens in the progression 1 mod 3. All the interval lower bounds (1.1) of that theorem hold with this E0 because the prime reciprocal summatory function in that progression is (1/2)log log y plus a bounded error. Thus for ANY multiplicative f, even depending on X, with |f|<=b, and a sufficiently large fixed B, w=L^B, the comparison on a dyadic slab has absolute error

    O_η(X L^{-3/4+η}).                                      (1)

The two cutoff endpoints may use the same w by enlarging B; it lies within the required range. Hughes's Corollary 8 does the analogous sums-of-two-squares application. His Theorem 7 explicitly cites (among its analytic inputs) Pollack's sieve bound, and the paper gives formal proofs with named literature hypotheses. We use that result here as an external analytic theorem, not merely its stronger conclusion inferred from RH.

For the present b the ordinary integer asymptotic follows by the usual Selberg–Delange method:

    B_b(Y)=sum_{n<=Y}b(n)=c_b Y (log Y)^(-1/2)
                         +O(Y (log Y)^(-3/2)),              (2)
    c_b = (1/sqrt(pi)) lim_{s->1+}(s-1)^(1/2)
                           product_{q≡1(3)}(1+q^{-s}) >0.

Indeed B(s)=∏_{q≡1(3)}(1+q^{-s}) equals ζ(s)^{1/2} L(s,χ_3)^{1/2} times an Euler product absolutely convergent for Re s>1/2, with χ_3 the fixed nonprincipal character modulo 3. The factor at 3 is a harmless fixed factor. This identifies the positive constant and also the twisted series used below.

Put

    C_b = 3 c_b ∏_{q>=5, q≡2(3)} (1-1/(q-1)^2)
                 ∏_{q≡1(3)} (1-1/[(q-1)^2(q+1)]).           (3)

Then the actual shifted-prime norm count satisfies

    |S_X| = C_b X/L^{3/2} + O_η(X L^{-7/4+η})               (4)

for fixed 0<η<1/4. This uses the stronger comparison (1) and the model evaluation of §2, not a claim that the original shifted quadratic-form proof alone gave an asymptotic. The factor 3 in (3) is essential: both 2 and 3 are automatically absent from p=m-2 on the support b; dropping the modulus-three character in a generic one-place expansion without accounting for it would give a wrong constant.

## 2. Evaluate the model with enough uniformity in genuinely split divisibility moduli

Here we give a direct model calculation avoiding any interpretation of the source Lemma 18 as already covering b. It will also prove the actual logarithmic-level distribution in §3.

Fix ν>0 and let d<=L^ν be squarefree, with all prime divisors split. Enlarge fixed B in w=L^B to exceed ν and the bound required in (1). Then every prime dividing d is <=w. On writing m=d n, b(m)=b(n)1_{(n,d)=1} since b(d)=1. Write M=X/d; the translated dyadic range for n has length M+O(1) and log M=L+O(H). The Cramér model sum is

    T_d = sum_{X<p<=2X, p integer} Λ_w(p)b(p+2)1_{d|p+2}
        = c_w × sum_{n in the translated range} b(n)1_{(n,d)=1}
                   1_{q∤d n-2 for all q<=w},
    c_w=product_{q<=w} q/(q-1) ≍ H.

On the b-support, d n≡1 mod 3 and is odd, so the tests at 2,3 always pass. The tests at q|d always pass as well. For each other prime q>=5 a forbidden root is the unique unit n≡2 d^{-1} mod q. For any squarefree ℓ on these primes we require n in the corresponding one unit class modulo ℓ, with (ℓ,6d)=1.

**Uniform auxiliary progression calculation.** Let U_ℓ(d) be the sum of b(n)1_{(n,d)=1} on that translated dyad and unit root. Its principal main term is

    c_b M / sqrt L × product_{q|d}(1+1/q)^(-1)
                  × phi(ℓ)^(-1)
                  × product_{q|ℓ, q split}(1+1/q)^(-1).     (5)

We justify the errors for the full range needed below, namely squarefree ℓ made of primes <=w and ℓ<=exp(O(H²)). First use multiplicative character orthogonality modulo ℓ. The principal term is the ordinary count of b(n) with (n,dℓ)=1 divided by phi(ℓ). Its Dirichlet series differs from B(s) by the Euler product over split primes q|dℓ of (1+q^{-s})^{-1}. Write this correction as ∑_r u(r)r^{-s}. Uniformly in d,ℓ with their prime supports <=w,

    sum_r |u(r)|r^{-1+1/sqrt L} ≪ H^{C1},
    sum_r |u(r)| log r /r ≪ H^{C1}.

The first is the product of (1-q^{-1+1/sqrt L})^{-1} over a subset of q<=w and follows from Mertens since log w=O(H); the second follows by differentiating the positive local series, with ∑_{q<=w}log q/(q-1)=O(H). Convolve (2) with u(r), expand log(M/r)^{-1/2} about log M for r<=sqrt M, and use the first bound as a Rankin estimate for the remaining r. This gives the principal count with an error O(M H^{C2}/L^{3/2}) before the division by phi(ℓ). Replacing log M by L makes the same type of error.

For nonprincipal χ modulo ℓ, the twisted series is L(s,χ)^{1/2}L(s,χχ_3)^{1/2} times an Euler product absolutely convergent for Re s>1/2 and the finite coprimality factors for dℓ. Both primitive characters here are nonprincipal, because (ℓ,3)=1 and χ is nonprincipal. At Re s>=1-c/sqrt L the finite factors at q<=w are bounded by H^{O(1)}, as are the absolutely convergent factors by a fixed constant. In the usual zero-free rectangle |Im s|<=exp(sqrt L), Re s>=1-c/sqrt L for conductors <=3 exp(O(H²)), there is at most one exceptional primitive real character with a zero there: this is the classical zero-free region together with Landau–Page applied to the conductors, whose logarithms are O(H²)≪sqrt L. For every nonexceptional primitive factor the half-powers are analytic in the rectangle; the standard truncated Perron/zero-free contour applied to this series bounds the sum by O(M exp(-c' sqrt L)). One can use T=exp(c'' sqrt L) and a half-integer endpoint: on the contour L(s,χ)≪L^{O(1)} by the elementary truncation of its Dirichlet series at a power of conductor times height, and the horizontal/truncation errors decay exponentially as well. This is the same small-conductor Selberg–Delange contour principle used in the proof of Hughes Lemma 18, here with the following explicit handling of a possible exceptional character to accommodate the slightly larger polylogarithmic modulus range.

If an exceptional conductor q* occurs, Siegel's theorem implies q*>L^A for every fixed A and sufficiently large X: take its epsilon<1/(4A+4) in the lower bound for the distance of a real zero from 1. Its occurrence among χ or χχ_3 requires q_eff=q*/gcd(q*,3) to divide ℓ, and for each ℓ at most two induced characters contribute this way. Bound these twisted sums trivially by B_b(2M)≪M/sqrt L. When summing absolute congruence errors over ℓ the cost is

    ≪ (M/sqrt L) sum_{ℓ smooth sf, q_eff|ℓ} 1/phi(ℓ)
    ≪ (M/sqrt L) H/phi(q_eff),

or zero if q_eff cannot divide a supported squarefree ℓ. This is smaller than every fixed required logarithmic power of M (ineFFECTIVE constants, as usual). No GRH is necessary for this model calculation. The same possible exception is used across all ℓ in the single specified range, not reselected as an uncontrolled error per modulus.

Apply the fundamental lemma of the sieve to the forbidden unit-root tests in T_d. For example use the source's block-sieve (Prime Predecessors, Lemma 8.1) with fixed dimension bounds and even depth h=2ceil(H), so the range of ℓ is w^{4h+2}=exp(O(H²)). The local density in (5) is

    g_0(q)=1/(q-1)                 for inert q>=5,
    g_0(q)=q/[(q-1)(q+1)]         for split q,

with q|d excluded from the sieve. The usual local density inequalities hold (all q>=5). The relative sieve-model error is O(exp(-h)). Summing all congruence remainders with absolute coefficients <=1 is legitimate: for the principal errors use sum_{ℓ smooth sf}1/phi(ℓ)≪H, for the nonexceptional errors the number of ℓ is exp(O(H²)) while the saving is exp(-c' sqrt L), and the exceptional conditional estimate above is summable. Multiplication by c_w adds only O(H). Consequently, uniformly for d in the fixed logarithmic power range,

    T_d = C_b X / sqrt L × g(d)
                      + O(X H^{C3}/(d L^{3/2})),             (6)
    g(d)=product_{q|d} (q-1)/(q²-q-1).

Here extending the model's local product above w costs O(1/w) relative and is absorbed by choosing B sufficiently large. To verify the constant and this local factor: at 2,3 the Cramér factor is 2·(3/2)=3 with no bad root. At an inert q>=5 the factor is [q/(q-1)](1-1/(q-1))=1-1/(q-1)^2. At a split q it is [q/(q-1)](1-q/(q²-1))=1-1/[(q-1)^2(q+1)]. If a split q divides d, there is instead the fixed divisibility factor (1/q)(1+1/q)^(-1)=1/(q+1) and no bad root. Dividing that by 1-q/(q²-1) gives precisely (q-1)/(q²-q-1). This proves (6) on the actual model integers with squarefree split support, including small-conductor congruence constraints.

## 3. Actual conditional distribution on S_X, at a genuine logarithmic level

Let 0<ν<1/4. Set d range to squarefree split d<=L^ν. For each such modulus, the exact identity

    b(m)1_{d|m} = sum_{e|d} μ(e) b(m)1_{(m,e)=1}             (7)

expresses the shifted-prime test as a finite sum of multiplicative functions bounded by the SAME majorant b. Apply (1) to each summand with η<1/4-ν. The actual logarithmically weighted count for this d differs from T_d by O(τ(d) X L^{-3/4+η}). Since ∑_{d<=D}τ(d)≪D log(2D), summing absolute errors over d<=L^ν gives o(X/sqrt L). The model error in (6) is also summable, O(X H^{C3+1}/L^{3/2})=o(X/sqrt L), since ∑_{d<=L^ν}1/d=O(H). Therefore the true prime-weighted divisibility counts are distributed with total absolute error o(X/sqrt L) and local density g(d), on this genuine family of split moduli. There is no assumption here that the final norm support was already well distributed.

On [X,2X] removing log p multiplies the main term by 1/L and changes the weighted sum by O(1/L²) times its total positive weight. Summing that correction over the moduli is harmless since ∑_{d<=L^ν}g(d)≪H. In particular d=1 proves (4). The small fixed-power-log saving in (4), summed against g(d), remains o(X/L^{3/2}). We obtain the actual conditional distribution statement

    sum_{d<=L^ν, d squarefree split-only}
       | #{m∈S_X: d|m} - g(d)|S_X| | = o(X/L^{3/2}).         (8)

This is a genuine increase in the information about the final unweighted S_X indicator, rather than just congruence distribution for the pre-sieved p+2 sequence. It is not near the polynomial level required for the hoped-for half-dimensional lower sieve at sqrt X. Formula (7) costs τ(d) and the per-function Hughes error is X L^{-3/4+η}; one cannot extend their termwise summation to polynomial d. Furthermore the log-weighted mass expected when the other site is genuinely prime or nearly-square semiprime is X/L, already below that uniform comparison error. This gap must not be hidden by the larger main term of S_X itself.

## 4. A stronger endpoint-location result using the independent prime-band amplification

Hughes Theorems 12 and 36 (pp. 5, 40) give a different, much stronger comparison on a **prescribed fixed number K0 of distinct band-prime slots**. They state, with L^B<=w<=exp(L^{1-κ}) and any product weight ξ(a) of modulus <=1 over the slots,

    sum_h |sum_{a∈A_T, X<a h-ν<=2X}
                   ξ(a)(Λ-Λ_w)(a h-ν)| ≪_A X L^{-A}.         (9)

Here a is the product of one prime in each selected band, the band log ranges are separated and have fixed relative ratio, and K0 depends on the fixed saving parameters. Theorem 36 allows the low band start C^flat H, with C^flat enlarged arbitrarily after the other fixed parameters; standard start in Theorem 12 is at L^κ. The paper explicitly gives in the paragraph after Theorem 12 the application of (9) restricted to PRIME h, obtaining prime pairs averaged over a; its proof of Corollary 37 states the low-start argument. These are already asserted by the primary source; our new restriction is the prescribed split color and the actual squarefree support.

Set ν=2. Take A>3 and fixed admissible band parameters and K0. Choose ξ(p)=1_{p≡1 mod3} at each slot; this is exactly an allowed product weight, so a is split-only and squarefree (its prime slots lie in disjoint bands). Restrict the outer variable h to primes r≡1 mod 3. This is legitimate under the sum of absolute values over h in (9), without any coefficient discrepancy assumption on the restriction. For the low start, enlarge C^flat to exceed B and any fixed required sieve level exponent, so all factors of a exceed w, and

    L^{C_min}≤a≤L^{C_max},       r ≍ X/a ≫ sqrt X,

for fixed positive C_min,C_max. Moreover the band prime reciprocal sum in the split class tends to one half of each fixed band's full positive harmonic mass; hence

    sum_{a supported by ξ} 1/a ≍ 1.                           (10)

All constants may depend on the fixed K0, band geometry and saving, not X.

For each such fixed a, evaluate the **actual** prime-r Cramér sum by the standard fixed-power-log small-modulus sieve. The interval of r for X<a r-2<=2X has length X/a, with log r~L. In r≡1(3) every bad q≤w other than 2,3 is the single unit class r≡2/a(q), since q∤a; 2 and 3 impose no restriction on p=a r-2. The positive lower fundamental-lemma weights at level w^{O(1)} and Siegel–Walfisz for primes r give

    sum_{r prime, r≡1(3), X<a r-2<=2X} Λ_w(a r-2) ≫ X/(a L),

uniformly in those a. To check normalization, the unnormalized sieve product over q>=5 is ∏(1-1/(q-1))≍1/log w, which is canceled by c_w; r's prime progression main is ∼X/(2aL). The required relative error can be made small by fixing the sieve depth first. Its moduli are fixed logarithmic powers of X and the interval length is ≫X/L^{C_max}; SW errors are smaller than every required such power. This verifies the positive model rather than assuming it equals the actual pair count.

Sum over a using (10), then apply (9). The resulting Λ-weighted count on actual pairs p=a r-2 and prime r has lower bound ≫X/L. Every m=a r has exactly one prime r≫sqrt X, so r and the integer a are uniquely determined by m; the disjoint band slots avoid ordering multiplicity as well. Removing proper prime powers p costs O(sqrt X L^{O(1)}) in this weighted count. Hence

    #{m∈S_X: Ω(m)=K0+1, P^+(m)≥X/L^{C_max},
              all other prime factors are in the prescribed split bands}
          ≫ X/L².                                          (11)

The allowed increase of the low start ensures any specified fixed polylogarithmic lower cutoff for all the small factors, at the cost of a larger fixed C_max. Alternatively choose the standard start L^κ in Theorem 12 (fixed admissible κ>0). The first K0 bands then lie between exp(L^κ) and exp(C L^κ) for fixed C. The identical proof gives

    #{m∈S_X: Ω(m)=K0+1, P^-(m)≥exp(L^κ),
              P^+(m)≥X exp(-C' L^κ)} ≫ X/L².               (12)

Here X/a≥X exp(-C' L^κ), still well within the prime SW range for the polylogarithmic model sieve. This is a genuinely split-only squarefree supply with one dominant actual prime factor at the very top endpoint, different from the fixed-power rough family in the earlier audit. It does not reach fixed-power roughness in (12); the small factors remain subpolynomial. The paper does not assert K0=1; in particular the stated Corollary 37 construction uses a large K0 (its indication is >180). Setting K0=1 to turn (11) into P2 is unjustified. This is a precise missing low-mark-count strengthening, not an extra distribution theorem on the final norm sequence.

## 5. An unconditional factor-count refinement on the separately proved polynomial-rough norm cohort

This last elementary argument needs neither (1) nor (9). Use the genuine fixed-power rough result of `audit-eisenstein-rough-shift.md`: for small fixed κ>0 and suitably small fixed δ>0 there are ≥c sqrt(κ/δ) X/L² members of S_X with P^-(m)>X^δ. We improve the trivial Ω bound 1/δ without changing that support. Fix β, say β=1/2. For any split squarefree d<=X^β with all its prime factors >X^δ,

    #{m∈S_X: P^-(m)>X^δ, d|m} ≪ X/(d L² sqrt δ).           (13)

Indeed put m=d t and T=X/d≫X^{1-β}. Count t in its dyadic interval with d t-2 prime; also t has no inert prime divisors and no split factors ≤X^δ. Apply a single positive one-variable upper sieve: d t-2 avoids primes up to X^η, t avoids inert primes up to X^η, and t avoids split primes up to X^δ, with fixed η>δ sufficiently small that X^{10η}≪T (choose δ sufficiently small at the original rough stage). For q≥5 not dividing d there is one forbidden unit root from d t-2 and, when designated, a distinct zero root from t. If q|d, d t-2 is automatically nonzero mod q, costing a bounded product of 1+O(1/q), since the factors of d are all >X^δ. Omit 2,3 harmlessly. The Euler-product main is the product of L^-1 for primality, L^-1/2 for inert avoidance, (δ L)^-1/2 for split avoidance; the constant from the fixed η is independent of sufficiently small fixed δ. A fixed-depth upper sieve's usual lattice remainder is ≪X^{10η}L^C, negligible against T/(L² sqrt δ). This proves (13), which is only an upper bound and does not assert a two-sided distribution of S_X.

Let μ_X=sum_{X^δ<q<=X^β, q split}1/q ~ (1/2)log(β/δ), for fixed cutoffs. Suppose m in the rough S_X has Ω(m)≥R, and choose uniformly a k-subset of its distinct prime factors with k=floor(β R/4). Since m is squarefree, all these divisors are distinct. Its expected log-product is (k/Ω(m))log m <= (β/4)(L+O(1)). Markov implies that at least half the k-subsets have product <=X^β for sufficiently large X. Thus there are at least (1/2)binom(R,k) admissible d's for each such m. Sum (13) over the k-prime products d<=X^β. The elementary symmetric-function bound on reciprocal d gives

    # {m in rough S_X: Ω(m)≥R}
       ≪ X/(L² sqrt δ) × μ_X^k/[k! binom(R,k)]
       <= C X/(L² sqrt δ) (μ_X/(R-k+1))^k.                  (14)

First choose R≥4 μ_X (using a uniform fixed large-X bound for μ_X), and then (if necessary) increase R by O_β(log(1/κ)+1) so that 2^{-k} is smaller than a fixed multiple of sqrt κ. Equation (14) removes at most half the original lower bound. In particular one can retain ≫_κ X/(L² sqrt δ) of actual members of S_X with

    P^-(m)>X^δ,   Ω(m)<=C_β (log(1/δ)+log(1/κ)+1).           (15)

Constants here are independent of sufficiently small fixed δ after choosing the field and β. If the displayed bound ever exceeds the trivial 1/δ bound one can of course take the smaller; the improvement is substantive for very small fixed δ. No additional conditional BV, nor a lower on divisibility in the final norm support, was invoked for (13)–(15). This still leaves a bounded number possibly well above two.

## 6. Remaining obstruction

The new exact-field conclusions (4), (8), (11)–(12), and the independent positive refinement (15) are compatible with finite twin primes. The distribution range (8) is only logarithmic, the marked theorem (9) needs a large fixed number of slots, and the polynomially rough refinement (15) needs small fixed δ and does not give P2. The desired statement for the true prescribed split-only S_X at the near-square cutoff would require a different low-factor-count estimate, or a much stronger conditional level with appropriate error. The smaller-majorant theorem, despite its substantive power saving relative to the full norm support, does not resolve a fixed two-factor or true prime endpoint mass of logarithmic-weight scale X/L.
