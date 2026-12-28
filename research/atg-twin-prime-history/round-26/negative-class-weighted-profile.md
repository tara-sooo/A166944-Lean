# Fixed residue-supported prime successors: dense supply and actual nonmultiplicative high-divisor profile

R26. We use the externally stated Hughes comparison and elementary/classical sieve and mean-value results. The distinction is between the true dense one-shift cohort, its attainable high-divisor comparison, and a standard multiplicative-main half-dimensional lower sieve. No new twin prime is asserted.

## 1. Setup, genuine dense supply and odd-factor gate

Fix a modulus Q divisible by 6 and a nonempty subset C of its unit classes, generating the full unit group, of relative prime density 0<δ<1. Let F(n) be the completely multiplicative indicator that every prime factor of n belongs to C. Fix a unit class a0 mod Q such that a0−2 is also a unit. For X<n=p+2≤2X+2 define

    A_d(X)=Σ log p F(p+2) 1_{d|p+2},

where p is a TRUE prime in (X,2X] with p+2≡a0 (Q). The factor F includes the condition prime to Q. The corresponding Cramér sum is M_d(X) with Λ_w(p) in place of log p on true primes, and integer p in the same interval and class.

For the requested real-character example use Q=30, C={7,13,17,23}, the negative classes of the quadratic character mod 5 on the units of 30, δ=1/2, and a0=13. The set C generates U(30): a character equal to 1 on the entire negative coset is trivial on both the index-two kernel and its other coset. Then p≡11 mod30 is prime-compatible, and χ(p+2)=−1 implies that in this F cohort Ω(p+2) is odd, counted with multiplicity. If every negative prime factor exceeds X^(1/3+ε), the mate must be prime. An arbitrary real character without checking the root class would not work: for instance the negative class of the quadratic character mod 3 is n≡2 mod3, forcing p=n−2 divisible by 3.

For classical fixed-residue semigroup counts, Selberg–Delange gives, for every unit c mod Q,

    Σ_{Y<n≤2Y, n≡c(Q)} F(n)
        ∼ C_F Y/[φ(Q)(log Y)^(1−δ)],                         (1)

where C_F>0 is independent of c. Indeed in the Dirichlet series of Fψ the exponent of the principal singularity is φ(Q)^(-1)Σ_{c in C}ψ(c). For the principal character this is δ, and for every nonprincipal character its real part is strictly smaller than δ, since C generates the group. Factorization into fixed Dirichlet L-functions and an absolutely convergent higher-prime-power factor gives the ordinary fixed-modulus Selberg–Delange input. No uniformity in Q is required for (1).

The Cramér main M_1 will be evaluated below. Since the fixed-class selection can be expanded in the characters ψ mod Q on F(n), all with majorant F, Hughes Theorem 7 applies with density δ (Mertens in the fixed classes) and gives

    A_1=M_1+O(X L^(−1+δ/2+η)),   L=log X,                   (2)

for each fixed η>0. We fix η<δ/2. The positive actual cohort therefore has log-weighted size asymptotic to a positive constant times X L^(δ−1), i.e. actual prime count ≍X/L^(2−δ). In particular the real-character cohort has ≍X/L^(3/2) genuine prime roots, with the exact odd-factor condition above. This is a positive supply before the crucial large roughness cut.

## 2. The actual Cramér weighted high-divisor profile

Let w=L^B be a sufficiently large fixed polylogarithmic model cutoff. Uniformly for d=1 or a product of a fixed number of distinct C-primes each ≥X^u, with 0<u≤v<1 fixed and d≤X^v,

    M_d(X) ∼ K_C X/[d (log(X/d))^(1−δ)],                     (3)

with the SAME K_C>0 as for d=1. Here and below all such high divisors exceed w. In particular at a polynomial d the logarithmic factor is not constant.

To prove (3), put Y=X/d and write n=p+2=d m, m in ((X+2)/d,(2X+2)/d], m≡a0 d^{-1} mod Q. Since F(d)=1, F(n)=F(m). Put H=log L, R_0=exp(log Y/H²). The F-supported part with largest prime ≤R_0 contributes negligibly: Rankin at 1−1/log R_0 gives

    #{m≤3Y:F(m)=1, P^+(m)≤R_0}
      ≪_Q Y exp(−H²) (log R_0)^δ.

This follows from the truncated reciprocal product, since the shift changes its log by O(1), using Σ log r/r≪log R_0. Multiplication by Λ_w≪log w does not spoil negligibility.

For every remaining m take its unique largest prime r>R_0, and write m=b r. For each fixed b, the interval I_b for r enforces m in the stated dyad and r≥P^+(b), r>R_0; its upper endpoint is O(Y/b)=O(Z_b), with Z_b≥R_0/3 whenever nonempty. The prescribed class of r mod Q is a unit class determined by b,d,a0, and must lie in C (otherwise this contribution is absent). On these actual primes r impose the small roughness test on d b r−2. At each prime ℓ≤w not dividing Q, if ℓ|d b the test is automatic; otherwise it removes one nonzero residue of r. The fixed class prime to Q gives unit p at every prime of Q.

The fundamental lemma on this dimension-one small cutoff and BV on true prime r give the uniform weighted main

    c_w li(I_b)/φ(Q) · ∏_{ℓ≤w, ℓ∤Qdb}(1−1/(ℓ−1)),
    c_w=∏_{ℓ≤w}(1−1/ℓ)^−1,

with error O_A(Z_b L^−A) for arbitrary fixed A. To check the uniformity, log Z_b≫L/H², w is polylogarithmic in Z_b, the sieve level can be a small fixed power of Z_b, and the maximal reduced-class BV error handles every coefficient d b. Fixed Q and the fixed residue are included in the sieve moduli. The interval may be shortened at P^+(b) or an endpoint; maximum-endpoint estimates have the same absolute error measured at Z_b. Thus no short prime interval theorem is assumed. The sum of all these errors is negligible, since Σ_{b≤2Y,F(b)=1}1/b≪L^δ. Replacing li(I_b)/φ(Q) by the actual number of primes r in that interval and class costs the same allowable error by Siegel–Walfisz.

The displayed multiplier is B(w) H_w(d b), where

    B(w)= Q/φ(Q) · ∏_{ℓ≤w, ℓ∤Q}(1−1/(ℓ−1)^2),
    H_w(k)=∏_{ℓ|k, ℓ≤w, ℓ∤Q}(1−1/(ℓ−1))^−1.

For large X all primes dividing Q are below w. Because r>w and either d=1 or P^-(d)>w, H_w(d b)=H_w(m). B(w) tends to a fixed positive constant. We have recovered the weighted original semigroup count with the new multiplicative weight F(m) H_w(m) and the fixed class modulo Q, not an assumption about correlations of prime r and d b r−2. The omitted smooth part in this weighted count is still negligible, since H_w≪log w.

Now F H_w = F * b_w, where b_w is nonnegative squarefree multiplicative, b_w(ℓ)=1/(ℓ−2) for C-primes ℓ≤w, and 0 otherwise. These functions are dominated by b_∞ with Σ b_∞(e)/e^(1−a)<∞ for any fixed 0<a<1. In the weighted count apply (1) to each fixed divisor e in the convolution. For e≤Y^(1/2) the summands are dominated by O(Y b_∞(e)/(e(log Y)^(1−δ))), and for larger e the trivial count and Rankin give negligible contribution. Dominated convergence, w→∞, and the uniformity among the finitely many unit classes show that the leading constant is C_F times Σ b_∞(e)/e. This proves (3), uniformly as Y≥X^(1−v) tends to infinity. Combined with (2) it proves the stated dense supply.

## 3. A weighted actual high-tuple transfer, not BV for bare primes

Let a tag assign any number in [0,1] to each tuple of a fixed bounded number of distinct actual C-primes q_i≥X^u, with product d≤X^v (0<u≤v<1 fixed). Use each tuple once, so the tag of n is its sum over these divisors. In particular the number of summands on one physical n is bounded in terms of u and tuple length. Then the Round 21 first-mark method gives for some fixed c>0 and every fixed A>0

    Σ_d tag(d) A_d(X)
      = Σ_d tag(d) M_d(X)
          + O_A((X/L^(1−δ)) L^−c Σ_d tag(d)/d + X L^−A).   (4)

This holds for arbitrary rare tags in the specified high ranges. It is a weighted shifted-prime estimate derived here from externally stated Hughes Theorem 12 and Lemma 14; it is not standard BV on p alone.

Here are the necessary modifications of the earlier rare-prime-tag proof. Choose fixed original Hughes bands between exp(L^κ) and exp(L^ϑ), ϑ<1/2 and κ sufficiently small. They lie below every tagged q_i. For the first K0 marked bands, the tag on n=b h equals the tag on h, F(bh)=F(b)F(h), and F(b) is a product of C-prime restrictions. The first-mark weight ρ_T(h) and F(h) and the bounded tag are cofactor-side weights. The prescribed n class modulo Q is a unit and is selected by fixed character expansion with bounded absolute coefficient mass. Theorem 12 thus gives arbitrary additive inverse-log accuracy for the first-mark part. Summing the O(H^K0) possible T is absorbed by choosing its saving exponent first. The first-mark weight is exactly one outside the marker-square/insufficient-mark defects, and is always between zero and one.

For either defect fix the real tag divisor d and Y=X/d≥X^(1−v). Write n=d m. On the insufficient-mark event the remaining band primes in C outside at most K0 exceptional bands do not divide m; all primes outside C up to y=Y^c0 are prohibited by F(m). On actual prime p=d m−2 impose also its primality on this scale. All band primes are ≤y for a sufficiently large X. There are at most two forbidden roots per prime, distinct when both exist (a root m=0 and the nonzero root of d m−2). The elementary fixed-dimensional Selberg upper sieve thus has factors: one ordinary prime root up to y, an additional root at the density 1−δ outside-C primes, and an additional forbidden factor at the marked C primes outside the exceptional bands. Omitting the finitely many fixed-Q primes and the bounded number of tagged high primes costs only a harmless factor. With Δ=(ϑ−κ)log c_band/log(8c_band)>0 in the band notation, the harmonic C-band mass is δ Δ H+O(1). Thus the true log-weighted defect is

    ≪_Q (X/d) L^(δ−1) L^(−δΔ+o(1)),

including the H^K0 choices and the negligible sieve rounding. The model upper has the same order by using the first-form cutoff only to w, whose factor cancels Λ_w, while retaining the outside-C and depleted-band exclusions. The marker-square defect is negligible by BT in modulus d ℓ² and by counting the corresponding integer progressions for the model: log(X/(d ℓ²))≳_v L and Σ_{ℓ≥exp(L^κ)}1/ℓ² is exponentially small. These estimates are uniform in d and save relative to the actual harmonic tag mass, not just absolute errors on separate q's. Proper prime powers in Λ(p) cost negligible absolute error since the first-mark weights and total tag are bounded. This proves (4) with, e.g., c<δΔ fixed. No claim is made that the same transfer covers divisors made arbitrarily from the small marker primes.

## 4. A genuine obstruction to a standard multiplicative-main half sieve

For any fixed interval I⊂(0,v), let its prime tag be q∈C with log q/L∈I. By (3),(4), Mertens in the fixed C-classes, and (2),

    Σ_{q in I} A_q/A_1 → δ ∫_I dt/[t(1−t)^(1−δ)] = μ(I). (5)

If I,J are disjoint such intervals, with sup I+sup J<1, the tuple version of (4) gives

    Σ_{q in I, r in J} A_(qr)/A_1
         → δ² ∫_I∫_J dt ds/[ts(1−t−s)^(1−δ)] = μ_2(I,J). (6)

Both limits use one actual p per row and sum its genuine factor incidences; no independent factor sampling is substituted. Since 0<δ<1 and t,s>0, the second integrand is strictly larger than the product of the first two marginal integrands: 1−t−s < (1−t)(1−s). Therefore μ_2(I,J)>μ(I)μ(J).

Suppose a standard multiplicative-main divisibility approximation A_d=A_1 g_X(d)+r_d were valid on the squarefree C divisors to any fixed polynomial level X^θ, with Σ_{d≤X^θ}|r_d|=o(A_1), even allowing the multiplicative function g_X to depend on X. Choose disjoint nonempty I,J with sup I+sup J<min(θ,1). Summing the first-power errors forces Σ_I g_X(q)→μ(I) and Σ_J g_X(r)→μ(J). Summing the squarefree product errors and multiplicativity forces the limit in (6) to be μ(I)μ(J), a contradiction. Thus on this actual F-weighted cohort that ordinary multiplicative-main absolute remainder condition cannot hold at ANY fixed positive polynomial level. In particular the natural g(q)=1/(q−1) already misses the polynomial-q first moment by a fixed positive amount times A_1. This is stronger than a lack of a known theorem: the proposed main-term shape is wrong even in the actual rare-tag moments.

For the quadratic-negative case δ=1/2, the desired half-dimensional sieve has density 1/2 for its NEGATIVE small-prime exclusions and would ordinarily require the sifting level above z≈X^(1/3), by Iwaniec's half-dimensional sieve (Acta Arith. 29 (1976), 69–95). Ordinary BV on bare p does not provide this extra F-weighted distribution. Moreover the just-proved nonmultiplicative profile prohibits using its standard multiplicative local main with a small absolute remainder. This does not prohibit a different model comparison of suitable pointwise lower sieve weights (see the separate model-polynomial note). None of (1)–(6) transfers that final unmarked prime atom or yields actual new twin endpoints.

Primary external analytic comparison: Hughes, arXiv:2612.15815v1 (https://arxiv.org/html/2612.15815v1), Theorems 7 and 12, Lemma 14. The fixed-dimensional upper sieves and fixed-modulus Selberg–Delange evaluation above are classical inputs, while the high-tag weighted comparison and its two-marginal obstruction are the deductions specific to this note.
