# Growing-modulus local-square counter-supply on actual nonterminal primes

2026-12-28. Strengthening of the Round 15 fixed-M counter-supply. The positive lower bound below uses the externally stated Hughes [Theorem 12, arXiv:2612.15815v1](https://arxiv.org/html/2612.15815v1), under its own cited literature hypotheses; no independent certification of that preprint or its Lean proofs is asserted. This constructs genuine nonsquares with increasing local square information, not new twin primes.

Use Gamma(n)=n F(n), F completely multiplicative with F(r)=D(r)=r−2e(r) at primes r>3. For a prime p>3 the actual iterated value is

    N(p)=Gamma²(p)=p D(p)^2 F(D(p)).

As in `FIXED_LOCAL_SQUARE_NONGLOBAL_PRIME_SUPPLY.md`, on a nonterminal p the valuation at p itself is exactly 1. If D(p)=p+2 consists of primes 1 mod M, M a multiple of 24, and has odd total factor count, then D(p)≡1, p≡−1, F(D(p))≡−1 mod M. Consequently N(p)≡1 mod M. These statements use exactly the actual prime factors of D(p).

**Theorem.** There exist fixed positive constants γ and κ, and a fixed odd integer J≥3, such that, for all sufficiently large X with L=log X, UNIFORMLY for integers

    24|M,    M≤L^γ,

there are at least

    ≫ X/(L² φ(M)^J)                                         (1)

DISTINCT actual primes p in (X,2X] with p≡−1 mod M, D(p)=p+2 squarefree and composed of exactly J primes, all ≡1 mod M and exceeding exp(c L^κ) for a positive fixed c. All such p are genuine nonterminals. Hence their N(p) satisfy

    N(p)≡1 mod M,   v_p(N(p))=1.                            (2)

The constant γ can be chosen so that γ J is any prescribed sufficiently small positive number, by choosing it smaller after the fixed marked-slot count J is known. The bounds are uniform in the indicated M; in particular they do not require a different asymptotic threshold for each M. The permissible M growth is a fixed power of log X, not a fixed power of X. The proof will use the ordinary standard subpower bands of Theorem 12, not any stronger unstated prime-distribution theorem at a polylogarithmic BAND scale.

## 1. Choose the actual source parameters before the modulus growth

Fix once c_b=2, 0<ϑ<1/2 and 0<κ<min(ϑ,(1−2ϑ)/3). Fix an error exponent A_0>1, e.g. A_0=3, in Hughes Theorem 12. It supplies a fixed K=K_0≥1 and fixed cutoff-exponent requirement. Choose w=L^b for sufficiently large fixed b in the theorem's allowed range. Use its standard bands (source §2)

    w_1=L^κ, w_(i+1)=8c_b w_i,
    P_i={prime r: exp(w_i)<r≤exp(c_b w_i)},

with N_* maximal such that c_b w_(N_*)≤L^ϑ. For large X, N_*→∞ and both its first K bands and its (K+1)st band are available. Set h_par=0 if K is even, h_par=1 if K is odd, and J=K+1+h_par. This gives an odd J≥3 (K≥1 is used here). Finally choose γ>0 sufficiently small that

    1+γ J < A_0.                                          (3)

This resolves the dependence of K on the requested log saving: γ is chosen LAST. There is no demand that K remain bounded when the error exponent is later changed.

For any admissible M, let the allowed band primes be the actual primes r≡1 mod M. For each of these finitely many bands (including the extra one when needed) their reciprocal mass is

    V_i(M)=Σ_{r∈P_i,r≡1(M)}1/r ∼ log(c_b)/φ(M),            (4)

uniformly over M≤L^γ. Indeed at every endpoint and intermediate height t≥exp(L^κ) the modulus satisfies M≤(log t)^(γ/κ). The classical Siegel–Walfisz theorem for prime progressions with any fixed polylogarithmic modulus exponent therefore gives uniform estimates. More explicitly one may use a fixed log-power saving (log t)^(-B_1) relative to t; partial summation on the band gives harmonic absolute error O(w_i^(1−B_1)) while its main is log(c_b)/φ(M)≥log(c_b)/L^γ. Choose B_1>1+γ/κ. This proves (4) with an ineffective but common starting point (the same type of dependence as Siegel–Walfisz). No SW assertion at a prime band of size merely L^fixed with modulus L^γ is being used.

Let A be a product of one allowed prime from each of the first K bands, each factor separately prescribed 1 mod M. This is exactly the A_I object of Theorem 12 for I={1,...,K}, with product weight ξ(r)=1_{r≡1(M)}; it is permitted to depend on M and X. Denote it by a when fixed. If h_par=1, let s run over the allowed primes from the UNUSED (K+1)st band, and otherwise put s=1 with harmonic weight 1. The extra slot is placed in the unrestricted cofactor h=s b_0, not in the source's marked family; it is only needed to adjust the parity. Restrict b_0 to genuine primes b_0≡1 mod M, b_0>X^0.9. Every such prescribed h with x<a h−2≤2x at this scale forces b_0=X^(1−o(1)), as all band multipliers are X^o(1). Hence the b_0>X^0.9 restriction is eventually automatic. The h-condition is a condition on h alone using this specified extra band and actual factorization, independent of any particular a. It is a legitimate restriction in the absolute outer sum of Theorem 12. If s=1 this is simply the restriction to true prime cofactors.

By (4),

    (Σ_{a allowed}1/a)(Σ_{s allowed or s=1}1/s)
        ≍ φ(M)^(-(K+h_par)),                              (5)

with constants uniform in M. Band disjointness gives distinct prime factors in a and s; the variable prime b_0 is much larger than all of them.

## 2. Genuine prime cofactor in progression, and the Cramér-model lower bound

For a fixed a,s put C=a s, so C≡1 mod M and C=X^o(1). The model integer p=C b_0−2 in (X,2X] requires b_0 in a dyadic-scale interval of length comparable to Y=X/C=X^(1−o(1)). Restrict b_0 to ACTUAL primes 1 mod M there. To pass the Cramér cutoff, require P^−(C b_0−2)>w. At primes ell|M this condition already passes: C≡b_0≡1 mod ell, so C b_0−2≡−1. For ell∤M (and ell≥5 since M contains 2,3), if ell|C there is no forbidden root; otherwise there is one forbidden unit residue b_0≡2/C mod ell. Thus the local roughness product is uniformly bounded below by a constant times 1/log w (removing exclusions only increases it).

On genuine prime inputs b_0, apply the dimension-one lower sieve with cutoff w=L^b, level Y^(1/3), and BV in the combined congruences modulo M d, with (M,d)=1. Uniformity as M grows is harmless here: M≤L^γ while Y=X^(1−o(1)), so M Y^(1/3) lies well within the ordinary BV range for prime scale Y. There is at most one reduced class modulo M d for each retained squarefree d; sum maximum reduced-class errors over those moduli by BV with an arbitrarily strong FIXED log saving. In particular this absolute error is o(Y/(φ(M)L log w)) since φ(M)≤L^γ. The fundamental-lemma ratio log(Y^(1/3))/log w tends to infinity uniformly, so its main is positive. This is a sieve on actual primes b_0 and their small-cutoff affine roughness, not a lower bound on the simultaneous actual primality of b_0 and C b_0−2. It gives

    #{b_0 actual prime 1 mod M: X<C b_0−2≤2X, P^−(C b_0−2)>w}
        ≫ X/(C L φ(M) log w),

uniformly over the indicated a,s,M. Multiplying by c_w=∏_{ell≤w}ell/(ell−1)≍log w yields

    Σ_{b_0 prime, b_0≡1(M), X<a s b_0−2≤2X} Λ_w(a s b_0−2)
        ≫ X/(a s L φ(M)).                                 (6)

The coefficient C affects the forbidden congruence for b_0, not an additional factor of the progression modulus. This is why one need not assume a distribution theorem modulo a tall product of band primes.

Summing (6) over the allowed a,s and using (5), the marked model sum with the prescribed real-cofactor restriction is at least a constant times

    X/(L φ(M)^J).                                         (7)

The constants are uniform for M≤L^γ, and the additional factor 1/φ(M) from the true large prime cofactor has been included. This is one fixed K-subset of source bands; no need to sum over all subsets or prescribe each of their primes individually.

## 3. Apply the actual marked theorem, count physical primes, check parity

Use Theorem 12's second L1 estimate (shift ν=2) exactly as stated:

    Σ_h |Σ_{a∈A_I,X<ah−2≤2X} ξ(a)(Λ(ah−2)−Λ_w(ah−2))|
       ≪ X L^(-A_0).

Its uniformity includes the product weight ξ and arbitrary restriction of the h-sum by taking a subset of its actual terms. In the parity-adjusted case our allowed h=s b_0 has a UNIQUE such representation: b_0>X^0.9 is its unique large prime factor and the other prescribed factor lies in the unused extra band. Thus the real h-restricted model sum here is EXACTLY the sum in (7), not a sum over many representations of h. The theorem transfers it to a true Λ-weighted sum with absolute discrepancy O(X L^(-A_0)), uniformly in M. By (3), the lower in (7) is at least a fixed constant times X L^(-1−γJ), which dominates that error.

There is also no overcount at the FINAL integer output m=ah−2. Its neighbor m+2 has a unique prime factor b_0>X^0.9. Each factor in the predetermined first K disjoint bands and optional unused extra band is thereafter uniquely determined by this same actual integer. Thus every m contributes at most once. This argument applies just as well to possible prime powers m selected by Λ; those contribute O(√X L²) in total, negligible compared with (7). Removing them and then the log weight (at most log(2X)) gives (1) distinct actual primes p.

All factors of D=p+2 are 1 mod M. There are exactly K+h_par+1=J distinct factors, with J odd ≥3; each is either in one of the subpower bands or is the unique large prime. Consequently p≡−1 mod M forces e(p)=−1, its eligible neighbor is the indicated composite D, and Γ²(p) is a unit congruent to 1 mod M. The nonterminal valuation at the honest root p is 1: no prime factor r of this composite D, nor D(r)=r−2, can reach p. These are the precise statements (1),(2), on one set of actual physical roots. They are not a separate local model of the prime condition.

## 4. A genuinely growing simultaneous collection of places, and the remaining limit

Take, for example, M(L)=24 lcm(1,2,..., floor(c_1 log L)) with sufficiently small fixed c_1>0. The elementary Chebyshev upper bound on log lcm gives log M(L)=O(c_1 log L)≤γ log L by choosing c_1 small. Thus the theorem applies to this growing modulus on EVERY sufficiently large dyad. All finite primes ell≤c_1 log L are genuine prescribed local places here. At an odd ell|M, the root 1 mod ell^{v_ell(M)} lifts by Hensel to a square root of N(p) with the same precision. At ell=2, v_2(M)≥3 and the stronger criterion gives a root congruent to 1 modulo 2^{v_2(M)−1}. This also covers increasing precision at every fixed ell as L→∞, while the actual obstruction moves with p. There are at least X/L^{2+γJ} such physical nonsquare rows up to the fixed constant of (1). Given any fixed positive ε, decrease γ after J is fixed to obtain a lower bound ≫ X/L^{2+ε} with a growing collection ell≤c_1 log L of sites. These are uniform height-slab statements in the specified regime, strictly stronger than an unquantified diagonal of fixed-modulus results.

They still do not make N(p) a square at every place: at its honest root p it is a nonsquare of odd valuation. No approach using a growing modulus beyond a fixed power of L follows from this theorem or comparison. In particular the harmonic cost φ(M)^J in (7) must remain below the fixed log-power error; we solved the cost/slot-parameter issue by taking γ small AFTER K_0 was fixed, not by assuming a bound on K_0 as a function of A_0.

The limit at the desired true atom is explicit. Theorem 12 fixes K_0≥1 (see its source §2 defining marked subsets), and Theorem 36's lower-start version retains this same fixed positive number of marked slots. It does not permit K_0=0. Every counted p+2 necessarily has a>1 endowed with actual marked factors; indeed our odd adjustment makes it squarefree with ≥3 factors. Therefore true twin roots, for which p+2 itself is prime near X, have zero contribution to every one of these marked sums. Removing the parity adjustment or decreasing the exponent γ does not change that support fact. The earlier fixed-M Theorem 7 comparison cannot simply be made uniform with δ=1/φ(M) shrinking: its fixed positive saving margin disappears (and fixed-parameter constants must also be respected). No legal route from the marked theorem to an unmarked K_0=0 true-atom estimate is asserted. The new conclusion is a uniform growing-place COUNTER-SUPPLY, not a prime-pair lower bound or a proof of the twin conjecture.
