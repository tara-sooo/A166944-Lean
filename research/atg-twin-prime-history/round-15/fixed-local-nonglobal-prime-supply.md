# Local squares at arbitrarily prescribed fixed places, but nonsquares on many actual prime rows

2026-12-28. Independent audit and strengthening of the Round 15 proposed fixed-place comparison. The analytic lower bound uses the external stated Hughes Theorem 7, [arXiv:2612.15815v1, §1](https://arxiv.org/html/2612.15815v1), under its own stated literature hypotheses. We do not independently certify that preprint or its Lean formalization. This is a counter-supply to inferring a genuine square merely from square tests at a fixed finite set of places; it does not preclude a different genuinely simultaneous adelic inequality.

Use the completely multiplicative arithmetic map from Round 14:

    Gamma(n)=n F(n),  F(n)=∏_{r^k||n} D(r)^k,
    D(r)=r−2e(r),  r prime>3, e(r)=±1 according to r=±1 mod6.

All arguments below are coprime to 6. For an actual prime q>3 this gives exactly

    Gamma²(q)=q D(q)^2 F(D(q)).                             (1)

If q is a twin endpoint, D(q) is prime and Gamma²(q)=(qD(q))². Otherwise D(q) is composite. Its factors are at least 5 and their labels and eligible neighbors are strictly less than q for a nonterminal: if e(q)=1 then D(q)<q; if e(q)=−1 then each prime factor r≤(q+2)/5, so also r+2<q. Since q∤D(q), it follows that v_q(Gamma²(q))=1. In particular on every such nonterminal true prime it is an ordinary positive integer nonsquare (indeed a nonsquare at its own prime place q). This uses the actual value, not a choice of local lift.

## 1. Strong fixed-M lower bound, even with squarefree and rough eligible neighbor

Fix any integer M divisible by 24 and write d=1/φ(M)>0. Define the fixed completely multiplicative indicator

    a_M(n)=1_{every prime factor of n is 1 mod M}.

Fix 0<ρ<1/2. At height X let L=log X and z=exp(L^ρ); the case of fixed z≥2 is admitted too, and will give the original slightly larger exponent. Define the scale-dependent multiplicative function

    f(n)=a_M(n) μ²(n) 1_{P^−(n)>z}.

The odd-Ω predicate on this same support is (f−λ f)/2, where λ(n)=(-1)^Ω(n) is Liouville's function. The odd predicate itself need NOT be multiplicative; the two functions f and λ f individually are, and both are bounded in modulus by a_M.

There are, for all sufficiently large X (depending on fixed M,ρ), at least

    ≫_{M,ρ} X / L^{2−d(1−ρ)}                             (2)

DISTINCT primes q∈(X,2X] with q nonterminal, q≡−1 mod M, and whose true eligible neighbor D(q)=q+2 is squarefree with odd Ω(D(q))≥3 and all prime factors ≡1 mod M and >z. For fixed z the lower bound is ≫_{M,z} X/L^{2−d}. These primes simultaneously satisfy

    Gamma²(q)≡1 mod M,       v_q(Gamma²(q))=1.             (3)

One may drop the squarefree and roughness requirements to recover the original proposed counter-supply. In particular this does not rely just on rare composite neighbors with many repeated very small terminal factors.

### Apply Hughes to two functions, not to the parity selector directly

By the prime Mertens theorem in the fixed progression 1 mod M, the majorant F=a_M in Hughes Theorem 7 satisfies its condition (1.1) with harmonic-density parameter δ=d, C=1 and some fixed E_0(M). The interval version follows by subtracting the two bounded-error prime reciprocal asymptotics. The theorem allows the multiplicative function to depend on X, and applies separately to f and λ f. Since Σ_{r≤X}a_M(r)/r=d log L+O_M(1), take w=L^b with a sufficiently large FIXED b as required by the theorem, and apply at both endpoints with the SAME cutoff and functions (enlarge b if needed). The comparison for our parity-selected shifted primes is therefore

    Σ_{X<q≤2X,q prime} (log q) (f(q+2)−λ(q+2)f(q+2))/2
       = Σ_{X<n≤2X} Λ_w(n) (f(n+2)−λ(n+2)f(n+2))/2
           + O_{M,η}(X L^(−1+d/2+η))                      (4)

for every fixed 0<η<1/2. For z=exp(L^ρ) choose η strictly below d(1/2−ρ), which is positive because the parameters are fixed; for fixed z choose η<d/2. This is exactly the theorem's claimed absolute error, with a true positive fixed δ unlike the varying sparse depth predicate of Round 13. No bound is asserted for M growing with X.

### Positive model mass, with elementary uniqueness and no independent prime-pair claim

Fix 0<ε_0<1/2, and fix sufficiently small θ>0 with θ<ε_0. Restrict the model neighbor to D=A r, where A≤X^ε_0 is squarefree, Ω(A) is even, and all its prime factors belong to the finite set

    P={r prime: z<r≤Y=X^θ, r≡1 mod M}.

The remaining factor r is a true prime ≡1 mod M, in the interval X<A r−2≤2X. In particular r∼X/A≫X^{1−ε_0} is larger than √(2X+2) for sufficiently large X, hence larger than all factors of A and automatically >z. This gives squarefree D with odd Ω as intended. The positive harmonic weight of the chosen A is

    Σ_A 1/A ≫ (log Y/log z)^d ≍_{M,ρ} L^{d(1−ρ)}           (5)

if z=exp(L^ρ), and ≫ L^d for fixed z. Here is a uniform proof of retention by parity and size, rather than assuming that either restriction is costless. The unrestricted squarefree Euler total is Z_P=∏_{r∈P}(1+1/r)≍_M(log Y/log z)^d by Mertens. Normalize 1/A by Z_P over all products from P; this is a product of independent Bernoulli variables with Pr(r|A)=1/(r+1). Its expected log A is at most Σ_{r≤Y} log r/r=O(log Y)=O(θ L), by the elementary prime Chebyshev bound or Mertens. Choose θ sufficiently small relative to ε_0 that Markov gives Pr(A>X^ε_0)<1/4. The probability of even Ω(A) is (1+∏_{r∈P}(1−1/r)/(1+1/r))/2≥1/2 exactly. Thus their intersection retains at least one quarter of Z_P, proving (5). In particular the even restriction does not require any parity theorem for prime shifts.

For each such fixed A, count true primes r≡1 mod M in the indicated interval which also have A r−2 w-rough. As A≡1 mod M, all these latter integers are −1 mod M, so the sieving conditions at primes dividing M pass automatically. At primes ell∤M, if ell|A (necessarily ell>2), no root is excluded; otherwise there is one forbidden reduced root r≡2/A mod ell. Apply the dimension-one lower sieve on prime r in the fixed progression mod M, using BV at scale X/A≥X^(1−ε_0) and a fixed positive power of that scale as the level. The cutoff w=L^b is polylogarithmic, so the fundamental-lemma ratio tends to infinity uniformly over all A≤X^ε_0. The local density product is at least a fixed positive M-dependent factor times 1/log w. Its uniform count is therefore ≫_M X/(A L log w). This uses only maximum reduced-class BV errors for prime r as the residue classes vary with A, not a PNT for a modulus containing the potentially tall A. Multiplying by c_w=∏_{ell≤w}ell/(ell−1)≍log w gives the contribution ≫_M X/(A L) to the actual positive Cramér model.

There is no overcount between distinct A or r: the integer n+2=A r has the unique prime factor r>√(2X+2), after which A is uniquely determined. Every such model integer contributes weight 1 to the odd squarefree supported predicate, and has n=A r−2 in the actual dyadic range. By (5) the model sum in (4) is therefore ≫ X L^(−1+d(1−ρ)), or ≫X L^(−1+d) at fixed z. This is a positive model main LOWER bound, and is strictly larger than the actual absolute comparison error in (4) for the chosen η. No assumption that the true pair r,A r−2 is prime was used in the model calculation; the needed q primality is exactly the transferred conclusion (4).

Thus the same actual prime sum is ≫X L^(−1+d(1−ρ)). Remove its log q weight (at most log(2X)) to get the count in (2) before excluding twins. Classical two-linear-form upper sieve bounds the true twins by O(X/L²); the fixed positive factor L^{d(1−ρ)} dominates that upper bound, so the same lower still holds for nonterminal q. Their squarefree odd Ω(D(q)) must be at least 3. This proves (2). All factors ≡1 mod M imply D(q)≡1 mod M, hence q≡−1 mod M and e(q)=−1; for each r|D(q), e(r)=+1 and D(r)=r−2≡−1 mod M. Therefore F(D(q))≡(−1)^Ω(D(q))=−1 mod M. Substitution into (1) gives Gamma²(q)≡1 mod M. Its valuation at the honest root q is exactly 1 by the first paragraph. This proves (3).

The stronger squarefree/rough mask still satisfies all hypotheses of the external comparison, because the functions f and λ f are multiplicative and their majorant stayed the same FIXED a_M. Thus no varying positive-density majorant or uncontrolled shrinking δ has been introduced. If desired a cutoff z=L^C for any fixed C>0 can also be used in this argument, giving the intermediate lower ≫_M,C X L^{−2+d}/(log L)^d.

## 2. Stable local square roots, and precise quantifiers over places

Let q be one of the primes just proved, N=Gamma²(q), and let ell be a prime divisor of M with k=v_ell(M). The congruence N≡1 mod ell^k has the following exact local implications:

* For ell odd, N is an ell-adic unit. The polynomial X²−N vanishes modulo ell^k at 1 and has unit derivative 2 there. Hensel's lemma lifts to a root in Z_ell congruent to 1 modulo ell^k.
* At ell=2 we have k≥3 since 24|M. The stronger Hensel criterion v_2(1−N)≥k>2v_2(2)=2 yields a root in Z_2 congruent to 1 modulo 2^(k−1). Thus N is a square unit in Q_2; changing only residue information above the specified power cannot destroy the square-unit property.
* At the real place N>0, so there is a real square root. At the actual varying place q the valuation is odd, and there is no Q_q square root.

Consequently any finite prescribed set of finite places and any finite prescribed congruence precision at those places can be covered by choosing a FIXED multiple M of 24 and those prime powers (one extra binary digit if a specified 2-adic root precision is needed). The theorem then gives infinitely many actual nonterminal q with the corresponding stable local roots, yet with nonsquare N. It does NOT assert that a single such N is a square at every finite place, or that its proof is uniform as M grows.

There is also a useful rigorously nonuniform diagonal formulation. Choose increasing fixed M_j=24∏_{ell prime,ell≤j}ell^j. Apply (2) for each fixed j and choose an increasing sequence of actual nonterminal primes q_j, each sufficiently large for its own fixed-M_j theorem. Then N_j=Gamma²(q_j)≡1 mod M_j, so N_j tends to 1 in Z_ell for EVERY fixed ell, and is eventually a square at each such fixed ell with a local root tending to 1. Nevertheless v_{q_j}(N_j)=1 for every j. This exhibits every fixed finite-place precision test, even eventual convergence at all fixed places along one sequence, without global squareness at any row. The sequence cannot be used to claim a simultaneous square at the varying obstructing prime, nor a new prime pair, nor a uniform height-scale result for M_j.

In particular, the obstruction concerns fixed-place square tests on actual prime-history values and their p-adic stability, not merely arbitrary integer counterexamples or a finite-residue model. It does not rule out a genuinely global comparison recording the moving q place and the archimedean budget on the same arithmetic object.
