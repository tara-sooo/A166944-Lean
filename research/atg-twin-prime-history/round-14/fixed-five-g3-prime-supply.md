# Positive actual G2 and G3 supply for the fixed depth test at five

2026-12-28. This gives new positive lower bounds in the genuine fixed-depth prime sets, including an additional affine small-roughness condition on G2 that can be transferred into actual G3 primes. It uses the externally stated Hughes Theorems 12 and 36 from [arXiv:2612.15815v1](https://arxiv.org/html/2612.15815v1); their cited analytic hypotheses and formal-proof status are as stated in that preprint, not independently certified here. The proof does not derive a lower bound on the full f3(n)f3(n+2) population above its false ceiling or imply twin infinitude.

Work on integers coprime to 6, with the functions extended by zero at multiples of 2 or 3 for convenience. This does not change any of the following primes or their eligible descendants. For prime q>3 set e(q)=±1 according to q=±1 mod6, D(q)=q−2e(q), and let f_0(n)=1_{5∤n}. Define f_{j+1} completely multiplicatively by f_{j+1}(q)=f_j(q)f_j(D(q)); G_j is its prime support for q>3. We use these actual arithmetic definitions, not a periodic replacement for G2 or G3.

The sets are nested. For q>5, f_1(q)=1 iff D(q) is coprime to 5. Thus G1 consists of the six allowed reduced classes modulo30, excluding 7 and 23. In particular all large primes q≡±1 mod30 belong to G1. The following implication is exact:

    if q>5 is prime and f_j(D(q))=1, then q∈G_(j+1).          (1)

Indeed the hypothesis forces f_i(D(q))=1 for each i≤j by nesting, and f_0(q)=1, so use the recursion inductively. We will always impose these conditions via the actual prime factors of the single eligible integer D(q).

Write l=log X, h=log l at a dyadic scale X<q≤2X (changing the dyad endpoint convention affects no assertion). There is a fixed K≥1 such that for both signs ε=±1

    #{X<q≤2X:q prime, q≡ε mod30, q∈G2} ≫ X/l²,              (2)
    #{X<p≤2X:p prime, p≡ε mod30, p∈G3, D(p) composite}
       ≫ X/(l³ h^K).                                        (3)

Every counted G2 prime in the proof has composite D(q) with a fixed number of prime factors in G1. Every counted G3 prime in (3) has squarefree D(p) with exactly K+1 distinct genuine G2 factors. In particular these are real nonterminal pipes of the fixed-depth test, not only measurements on presieved model integers. The lower bound (3) is deliberately weaker than the B/L³ false ceiling in the question and does not count the two-site f3 predicate: it puts G2 factors, not G3 factors, into D(p).

The useful intermediate result, stronger than (2) alone, is the following uniform small-cutoff transfer. Fix b>0, let 2≤w≤l^b, and let a≥1 satisfy a≡1 mod30 and every prime factor of a exceed w (a=1 allowed). Then for either ε, uniformly in a and w,

    #{X<q≤2X:q prime, q≡ε mod30, q∈G2,
                  P^−(a q−2ε)>w} ≫_b X/(l² log w).          (4)

We only need (4) for w a fixed positive power of l and a of fixed polylogarithmic height. The congruence proof also permits larger a in the stated admissible-coefficient class; no estimate for primes in progressions of modulus a is being assumed. The additional affine form is allowed to be rough rather than actually prime in (4). The three-generation construction will make it a true prime by a separate correctly marked transfer.

## 1. A simple positive G2 population by standard bands

Use Hughes Theorem 12 with fixed c=2, 0<ϑ<1/2, 0<κ<min(ϑ,(1−2ϑ)/3), and any fixed error exponent A>2. That theorem supplies fixed K_2 and cutoff exponent B_2. At scale X take its first K_2 standard disjoint prime bands, with log lower endpoint w_1=l^κ, successive factor 8c, upper log endpoint c w_i. Let b_0 denote a product of one prime from each of these bands (we use b_0 for the multiplier, not the cutoff exponent b), retaining only the factors r≡1 mod30. These factors belong to G1, and b_0≡1 mod30. PNT in this fixed reduced class and partial summation give

    Σ_{b_0 admitted} 1/b_0 ≍ 1                              (5)

with constants depending on K_2 and the fixed band parameters. Every b_0=X^o(1) uniformly.

Fix a sign ε and put q=b_0 s+2ε, where s is an actual prime in the reduced class s≡−ε mod30. It is in G1. The q interval X<q≤2X puts s in an interval I_s of scale X/b_0=X^(1−o(1)), and q≡ε mod30 automatically. Choose the inner model w_i=l^{b_i} satisfying the theorem's fixed exponent requirement. The Cramér-model quantity Σ_s Λ_{w_i}(b_0 s+2ε) on these true s primes is ≫X/(b_0 l): on prime s, the small-roughness lower sieve for b_0 s+2ε to w_i is one-dimensional and has product ≫1/log w_i. At 2,3,5 the specified mod30 class already passes; for ell>5, either its one forbidden residue is a unit or there is no forbidden class (in fact all b_0 factors exceed w_i eventually). The fundamental lemma at a fixed positive power of X/b_0 and BV for s give the uniform prime count. Multiplication by c_{w_i}≍log w_i gives the displayed model lower. The varying coefficient b_0 affects at most the choice of reduced residue mod the sieve divisor, and is not multiplied into that divisor as an extra modulus.

Apply Theorem 12's second L1 estimate at shift ν=−2ε, with product weight ξ(r)=1_{r≡1(30)}, restricting the absolute outer h-sum to the genuine primes s≡−ε mod30. The discrepancy from Λ_{w_i} to Λ is O(X l^-A). By (5) the total true log-weighted mass is ≫X/l. Each s>X^(1−o(1)) is the unique prime factor larger than √(2X+2) of q−2ε; the distinct marked band factors b_0 are then uniquely determined. A resulting q (including a possible prime power) occurs at most once. Prime powers contribute O(√X l²), negligible. Thus there are ≫X/l² distinct actual primes q, with D(q)=b_0 s a product entirely of G1 primes, so q∈G2 by (1). Both signs are covered by the same construction with the indicated s class. This proves (2).

## 2. The uniform extra roughness on G2, proof of (4)

We give the full signed-sieve comparison since a naive extra filter on q would not be covered by a theorem that only compares the unfiltered inner sum.

Fix b and take w≤l^b; the case of bounded w is covered directly by a fixed number of local exclusions, or by imposing roughness through l^b instead when the coefficient permits it. In the proof below w may vary, and all constants can be uniform by using a sieve level ≥ a sufficiently large fixed power of w and ≤ a fixed power of l. Choose a fixed lower dimension-one beta-sieve parameter s_0 sufficiently large (independent of X,a,w). Its weights λ_d^- at level D_0=w^{s_0} (or its integer part) are supported on squarefree d made of primes 5<ell≤w, with |λ_d^-|≤1, and minorize 1_{(a q−2ε,P_w)=1}. The candidate q≡ε mod30 and a≡1 mod30 make the form a q−2ε≡−ε mod30, so no small-prime 2,3,5 tests remain. We will apply these weights to actual q, not assume the extra affine condition on q can be included in the unweighted marked theorem.

Use a new invocation of Hughes Theorem 12 with an error exponent A'>b s_0+4, obtaining fixed K_2', B_2' and standard bands as in §1. Choose w_i=l^{b_i}, b_i>max(b,B_2'), so that all marked primes r in b_0 and the cofactor prime s exceed both w_i and w. Again retain only r≡1 mod30 and s≡−ε mod30, and write q=b_0 s+2ε.

For each squarefree d≤D_0 of these small primes the extra divisibility condition is

    a q−2ε≡0 (mod d)  ⇔  b_0 s≡2ε(a^(-1)−1) (mod d).        (6)

If any ell|d also divides a, the left condition is impossible (ell≥7). Under the stated a hypothesis this cannot occur at the selected primes, but that case would cost zero. If the right residue is nonunit modulo d (e.g. a≡1 mod a prime divisor of d), there are no solutions since b_0 and s are coprime to d. Otherwise use Dirichlet-character orthogonality on this ONE reduced residue of b_0 s. The coefficient absolute sum of the expansion is 1, and each term twists the allowed product weight ξ(b_0) by χ(b_0), still a product of weights of modulus at most 1 on the band primes. The outer s-weight χ(s), restricted to the genuine cofactor primes in their mod30 class, is bounded by 1. Hughes Theorem 12 gives a discrepancy O(X l^-A') per d, uniformly in d and a, for the true Λ(q) versus Λ_{w_i}(q) sums with (6). This is the precise source of the required uniformity: only arbitrary product coefficients and arbitrary bounded restriction in the outer L1 sum, NOT varying affine shifts or a theorem uniform in an unknown number of congruences. Our affine shift is always ν=−2ε.

The sum of these discrepancies against λ_d^- has absolute value at most O(D_0 X l^-A')=o(X/(l log w)). Thus it suffices to give a lower bound for the signed model sum with the SAME λ_d^-.

### Local density of the model sequence, for each fixed b_0

Let I_s be the prime s interval from X<b_0 s+2ε≤2X, of length ≍Y=X/b_0. Put

    X_(b_0) = c_{w_i} li(I_s)/φ(30)
                    · ∏_{5<ell≤w_i}(1−1/(ell−1))
              ≍ X/(b_0 l).

For d≤w^{s_0} and the admissible fraction in (6), first fix the one reduced s-class modulo d, then impose the inner q-rough condition up to w_i. In every ell|d that is possible, this s-class is distinct from the unit class making q=b_0 s+2ε divisible by ell, since in it q≡2ε/a≠0. All these ell lie below w_i. Thus the conditional Euler factor, relative to the original inner rough model density, is exactly 1/(ell−2). If a≡1 mod ell the count is zero. Define the multiplicative density on squarefree d by

    g_a(ell)=0 if ell|a or a≡1 mod ell,
               1/(ell−2) otherwise, for ell>5.

Uniformly for all such d, b_0 and a, the model progression count is

    Σ_{s prime, s≡−ε(30), s∈I_s, d|(a(b_0 s+2ε)−2ε)}
         Λ_{w_i}(b_0 s+2ε)
        = X_(b_0) g_a(d) + O_M(X/(b_0 l^M))                (7)

for every fixed M. To justify this precision, use the dimension-one fundamental lemma for the inner roughness at w_i, at sieve level Y^c/d for a sufficiently small fixed c>0, and CRT on genuine prime s. The logarithmic level-to-cutoff ratio tends to infinity like l/(b_i h), so the upper/lower fundamental-lemma errors are smaller than any fixed inverse log power. BV with arbitrary fixed log saving at prime scale Y bounds the remaining progression errors uniformly: the moduli are 30[d,e] with d at most a fixed power of l and e at most Y^c/d, and each retained e has at most one unit root because it only concerns the one inner form. The maximum over reduced classes covers every value of a,b_0; terms sharing primes with d are incorporated into the already fixed local factor and may be omitted from the extra sieve. The base interval length is comparable to Y uniformly; multiplying by c_{w_i}≍h costs only a loglog factor, absorbed by choosing BV saving stronger. These standard fundamental-lemma estimates work on prime s in a fixed mod30 class and do not invoke any positive distribution theorem for G2. This proves (7), including classes with no solutions.

Now g_a(ell)≤1/(ell−2) has the uniform dimension-one upper product bound for a lower sieve; its product V_a(w)=∏_{5<ell≤w}(1−g_a(ell)) is ≫1/log w. Apply the lower fundamental lemma for λ_d^- at the fixed sufficiently large s_0, with this actual g_a. (The weights can be chosen for the standard dimension-one bound; their boundedness and support are all the discrepancy argument needs.) It gives Σ_{d≤D_0} λ_d^- g_a(d)≫1/log w uniformly. Sum (7) against these weights with M>bs_0+3, then over all admitted b_0 with harmonic sum (5). The signed lower-sieve model mass is ≫X/(l log w). This is a positive main term for the signed LOWER weight itself, not only for the unsigned model count.

By the preceding marked transfer it follows that the true Λ(q)-weighted extra-rough count is at least this quantity. For each q the product b_0 and prime cofactor s are unique as in §1, because s>√(2X+2), so there is no factorization multiplicity. Remove prime powers at cost O(√X l²), and remove the log weight at cost O(l). Every remaining q has the indicated composite eligible integer entirely supported on actual G1. This proves (4). In the trivial bounded w case the same finite CRT or bounded-level sieve applies. We have not asserted that a q−2ε is an actual prime in this lemma.

## 3. Move this real population one layer outward to G3

Now let x be the dyadic starting point for the desired G3 roots, l=log x, h=log l again. Use Hughes Theorem 36, the explicitly stated lower-start extension of Theorem 12 in §10, with a fixed saving exponent A_out=4 and fixed c=2, ϑ,κ as before. It gives fixed K, B_out and C_flat. Choose w=l^b for a fixed b exceeding B_out. Increase C_flat if needed so C_flat>b+2; Theorem 36 explicitly permits any larger fixed start constant. Use its bands with start w_1=C_flat log l and take their FIRST K bands. This is essential: the marked factors now are at fixed polynomial-logarithmic heights, rather than at exp(l^κ). Successive log endpoints multiply by 8c. Each selected band contains primes at heights between l^{c_i} and l^{c_i'} with fixed positive exponents (depending on the band and fixed parameters). These primes exceed w, and their products a satisfy a≤l^{C_*} for a fixed C_* uniformly.

Retain only r∈G2, r≡1 mod30 as band primes, the product weight ξ(r)=1_{r∈G2,r≡1(30)}. These are true prime values, not a hypothesis of regularity. The positive bound (2) gives, in each selected band,

    Σ_{r in that band} ξ(r)/r ≫ 1/h.                        (8)

In detail the full ordinary dyads in the band have count ≫Y/(log Y)^2, yielding reciprocal mass ≫1/(log Y)^2 per dyad. Summing these dyads over a fixed log-height ratio gives ≫1/log(lower height)=≫1/h. The starting threshold of (2) is fixed and all these dyads tend to infinity. Thus Σ_admitted a 1/a≫h^-K. The band count is fixed K; no unjustified choice K=1 or variable K is used. The lower-start theorem is what makes the cost only h^-K instead of l^(-constant K).

Fix a target sign e=±1 and put p=a q+2e with cofactor sign ε=−e. Every admitted a≡1 mod30, and all its prime factors exceed w. For the model root p rough to w, use (4) on the true q∈G2, q≡ε mod30 at height X=x/a. Since a≤l^{C_*}, log X=l+O(h), the same cutoff w is at most a fixed power of log X and the hypotheses of (4) hold uniformly. Its extra affine form a q−2ε is exactly a q+2e. The exact q interval ((x−2e)/a,(2x−2e)/a] differs from (X,2X] in at most O(1) endpoints, negligible against the positive lower from (4). Multiplying that lower by c_w≍log w gives

    Σ_{q prime,q∈G2,q≡−e(30), x<a q+2e≤2x} Λ_w(a q+2e)
       ≫ x/(a l²).                                         (9)

The external Theorem 36 L1 estimate applies with shift ν=−2e and the original product weight ξ on its fixed K bands. Restrict the absolute outer cofactor sum to the actual q∈G2 of the specified sign. This restriction is precisely allowed by the theorem; there is no dependence on a inside it beyond the explicit affine expression and interval. The error is O(x l^-4). By (8)–(9) the model lower is ≫x/(l² h^K), which dominates that error for the fixed K. Thus the true Λ-weighted output mass has that same positive lower. Uniqueness holds again: q=x/l^{O(1)}>√(2x+2) whereas the K distinct factors of a are fixed-polylogarithmic and in disjoint bands; every physical p and its actual p−2e determine q and a uniquely. Prime powers selected by Λ cost O(√x l²), and divide by O(l) for the true-prime count. This proves (3) for each sign in the stated mod30 class.

Every factor of D(p)=a q is an actual G2 prime: the marked factors are r∈G2, r≡1 mod30 and q is the actual true G2 cofactor of sign −e. Thus p∈G3 by (1). The eligible integer is squarefree and composite. No prime-factor restriction on q's other side was inserted as a model assumption; its G2 membership was already proved on actual primes via the inner marked lower sieve. This is a strictly positive real G3 population, not merely an equivalence under finite twins.

## 4. What this does NOT yet prove

The G3 lower (3) counts prime roots with eligible integer supported on G2. It does not certify that all those factors are in G3, and hence it does not transfer directly to f3(p)f3(p+2)=1. In particular p being G3 alone is not sufficient for the two-site f3 test. To iterate (4) one more generation would need a corresponding extra-roughness estimate for true G3 primes, requiring a two-extra-form/cofactor comparison at the inner marked layer with controlled simultaneous sieve signs. Simply applying the one-form proof a second time without paying that sign/level cost would be invalid. The explicit lower here remains below the B/l³-scale false upper cited in the question, even on its own prime-root measure, and does not yield a contradiction under a finite-twin assumption.

Finally Hughes Theorem 7 with F=f1 does have fixed harmonic density 3/4 and allows the usual much smaller relative model error for a G2-level count (the log-weighted error is O_η(X l^(-5/8+η))). Formula (2) instead uses the stronger marked conclusion in a very explicit sparse composite sector, so it does not require a full Selberg–Delange evaluation of that periodic-prime-support model. For F=f2 or f3 the stated upper prime counts yield a convergent prime harmonic sum, hence no positive fixed δ is admissible in that theorem for those exact majorants. The δ=0 comparison gives only O_η(X l^(-1+η)); it cannot transfer a twin-scale main term with small enough guaranteed absolute error, and no such model positivity is asserted here. The new positive inputs are the actual marked G2, its extra affine small-roughness transfer, and actual G3 above, not an inference from their harmonic convergence alone.
