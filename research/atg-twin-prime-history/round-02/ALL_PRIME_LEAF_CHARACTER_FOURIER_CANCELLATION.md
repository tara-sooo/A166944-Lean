# Full cancellation of fixed finite leaf characters on the actual prime sequence

2026-12-27. This is a further analytic consequence of the exact all-prime relation, not a proof of infinite terminal rank. It uses the external theorem of Hughes, arXiv:2612.15815v1, Theorem 3, the classical upper and lower lattice sieve / Brun–Titchmarsh / Siegel–Walfisz estimates, and Granville–Harper–Soundararajan, [A new proof of Halász's theorem and its consequences, arXiv:1706.03749](https://arxiv.org/pdf/1706.03749), Corollary 1.7. The earlier note ALL_PRIME_LEAF_CHARACTER_MULTIPLIER_RIGIDITY gives the fixed-multiplier and prime-band moment argument used below. The new point is to handle slowly growing character conductors, then use the repulsion of distinct primitive characters to cover ALL conductor costs of the Cramér expansion.

Let e(n)∈{−1,+1} denote n modulo 6 for (n,6)=1, F(n)=n−2e(n). Let g be a unit-circle valued completely multiplicative function on these units, of fixed finite order m, satisfying

    g(p)=g(F(p)) for every prime p>3.                           (1)

Then, unless g is identically one, there exists c_g>0 such that for each sign σ=±1,

    sum_{Y<p≤2Y, e(p)=σ} (log p) g(p) ≪_g Y (log Y)^(-c_g).   (2)

For any fixed finite quotient of genuine terminal colour vectors, every character Fourier test is such a g. A nontrivial quotient character is not identically one because the actual terminal pairs realize every basis colour. Fourier inversion and (2) therefore give the genuine joint equidistribution on each sign separately:

    #{Y<p≤2Y, e(p)=σ, Φ(p) mod G = a}
       = #(Y<p≤2Y: e(p)=σ)/|G| + O_G(Y/(log Y)^(1+c_G)).     (3)

Here G is any fixed finite quotient of a fixed finite set of terminal colour coordinates (or any other fixed finite quotient of the colour group). If there are finitely many twin pairs, the whole colour vector can be used. Constants are not uniform in growing G, and (3) does not contradict finite rank.

## 1. Pole-distance rigidity for the genuinely slowly growing conductors

Extend g by zero at 2 and 3 for multiplicative mean-value estimates. For a primitive Dirichlet character χ of conductor d, put

    D²(g,χ n^{it};Y)
       = ∑_{p≤Y} (1−Re(g(p) χ̄(p) p^{-it}))/p.

We prove that if g is neither 1 nor χ_12 on the unit group of modulo 6, then for any fixed 0<b<1/2 there is c>0 with

    min_{primitive χ, d≤(log Y)^b, |t|≤log Y}
            D²(g,χ n^{it};Y) ≥ c log log Y                  (4)

for all sufficiently large Y. The implied constant may depend on g,b. The character χ_12 here is the real character on units given by χ_4 χ_3; it obeys (1).

### 1a. Large enough conductor and |t|≤1: local Möbius-character variation

First work on a slab of height Z with d≤L^b, L=log Z, H=log L. As in §4 of the earlier multiplier note, use disjoint prime bands [A,2A) between H² and H³. On each take X_A=Z/A, r ranging over ALL primes of that band, n∈[X_A,2X_A], n≡1 mod6. Write

    L_r(n)=F(rn)=rn−2e(r),
    I_r(n)=1_{(L_r(n),P(w))=1},     w=L^B,
    S(n)=∑_r I_r(n),              P=π(2A)−π(A) ≍ A/log A.

Take fixed B larger than b and the requirement in Hughes Thm3. We may increase it later. All prime factors of d lie below w. On I_r=1, χ(L_r(n)) has modulus one. Put

    z_r(n)=g(rn)(rn)^{-it} χ̄(L_r(n)),
    B_χ(n)=∑_r I_r(n)(1−Re z_r(n)).

For distinct primes r,s in the band, the relative phase z_r ̅z_s equals the fixed unit phase g(r) ̅g(s)(r/s)^(-it) times the conjugate of χ(L_r(n)/L_s(n)). We show that a positive fraction of multiplier pairs have a uniformly non-degenerate character ratio in their two simultaneous Cramér tests, irrespective of their fixed unit phase.

Fix a sufficiently large constant prime threshold ℓ_0 and a sufficiently large fixed integer J so that ℓ^J is larger than a fixed large constant for every small prime ℓ<ℓ_0. Set D_0=∏_{ℓ<ℓ_0} ℓ^(J+2). If the primitive conductor d does not divide D_0, at least one of its local primitive components is of a prime ℓ≥ℓ_0, or is of exponent a≥J+3 at a prime ℓ<ℓ_0.

In the first case exclude pairs with ℓ|rs or ℓ|(r e(s)−s e(r)); for each fixed r≠ℓ these conditions require s≡±r mod ℓ. If ℓ≤√A, Brun–Titchmarsh bounds their proportion by O(1/ℓ), small by the choice of ℓ_0. If ℓ>√A, trivial integer counting of these two classes gives proportion O(log A/√A). The possibility r or s equals ℓ costs O(1/P). Thus a fixed positive fraction (say at least 1/2 for large Z) is good. In the second case exclude s≡±r mod ℓ^J for each r; the constant modulus BT bound is again a small fraction by the choice of J. For the remaining pairs the determinant

    D=2(r e(s)−s e(r))

has v_ℓ(D)≤J (including the extra 2 factor), hence a≥v_ℓ(D)+2. Denominators r,s are not divisible by the fixed ℓ once A is large.

For an ℓ≥5 with primitive component of exponent a=1 and ℓ∤rsD, the map L_r/L_s sends the non-excluded n residues modulo ℓ bijectively onto the unit group except the single leading-coefficient ratio r/s. Its nonprincipal character sum consequently has absolute mean at most 1/(ℓ−2). For a component of conductor ℓ^a with a≥v_ℓ(D)+2 there is exact cancellation. In a unit-denominator class, set k=a−v_ℓ(D)−1≥1. The change n→n+ℓ^k u, as u traverses the residues of the high digits within that class, gives

    (L_r(n+ℓ^k u)/L_s(n+ℓ^k u))/(L_r(n)/L_s(n))
       ≡ 1 + ℓ^(a−1) c u mod ℓ^a,       ℓ∤c.

Indeed the linear derivative numerator is D, and the next term has valuation at least 2k+v_ℓ(D)≥a. A primitive character modulo ℓ^a is nontrivial on the final subgroup 1+ℓ^(a−1)u; every u mod ℓ is met equally in the high-digit average. The unit tests stay unchanged because k≥1. This argument also works at ℓ=2 or 3 with the restriction n≡1 mod ℓ. Thus the local average is zero. For the first large-ℓ case with a≥2, v_ℓ(D)=0, so the same cancellation applies.

Use CRT on modulus lcm(6,d), conditioning on the two unit tests at all primes dividing it and on n≡1 mod6. All other local factors of the ratio character have absolute mean ≤1. Apply the two-form lattice sieve to the primes ≤w not dividing 6d. The signed model count is evaluated by a chosen upper block approximation; its absolute error against the true indicator is at most the upper-minus-lower count. Fixed sufficiently large block depth makes this small relative to the unsigned two-form product. Summing the lattice errors over the ≤6d residue classes and polylogarithmic sieve moduli is harmless, since d≤L^b. Consequently for each good pair

    E_n[I_r I_s(1−Re(z_r ̅z_s))] ≫ H^(-2),                (5)

uniformly in χ,t,g,r,s. Here the baseline two-test product is bounded below by c H^(-2), since all local tests are admissible and each modulus prime ≥5 excludes at most two roots. All moments are normalized by the n-slab cardinality.

The unweighted fourth moment from the earlier prime multiplier proof is

    E S^4 ≪ (P/H)^4.

This uses the mean singular product over prime multipliers: for a bounded fixed power of W(r e(s)−s e(r)), expand by ∑_{d'|det} C^{ω(d')}/d'; for d'≤√A, BT bounds the prime progression by O(A/[φ(d')log A]); the sum ∑ C^{ω(d')}/(d'φ(d')) converges. For d'>√A the uniform tail is A^(-1/4+o(1)) by the divisor bound. Hölder over the ≤6 pair factors treats the fourth moment. Repeated multiplier indices reduce to fewer distinct factors, and P/H≫1.

By (5), the expected sum of the pair gaps over all ordered pairs is ≫(P/H)^2. Pointwise that sum is ≤4 S B_χ, because |z_r−z_s|²≤2(|z_r−1|²+|z_s−1|²). Also 0≤B_χ≤2S. Let M=P/H. For a sufficiently large constant K, the contribution of S>KM to E[S B_χ] is at most 2 E S^4/(K² M²) and can be made smaller than half its required lower bound. On S≤KM use S B_χ≤KM B_χ. We obtain

    E B_χ ≫ P/H.

Cramér normalization c_w≈H gives a model lower ≫X_A P≈Z/log A on each band. The sum over all bands is ≫Z while every output lies in [Z−2,4Z+2].

We now transfer this to actual primes. The shift in m=rn is −2e(r), fixed within each r; the test r|m has two multiplicative summands and the mod-6 sign test is a fixed two-character sum. The extra periodic factor χ̄(m−2e(r)) is expanded over residues m mod d. Each residue indicator has a multiplicative expansion of coefficient L1 norm ≤2^{ω(d)}: at a prime power ℓ^k||d, when v_ℓ(a)=v<k the test v_ℓ(m)=v is a difference of the multiplicative masks 1_{v_ℓ(m)<v+1} and 1_{v_ℓ(m)<v}; on that valuation the unit part m/ℓ^v has the residue constraint given by character orthogonality modulo ℓ^(k−v), extending each local character to value 1 at ℓ and multiplicatively to other primes. When the residue is zero modulo ℓ^k, use 1−1_{v_ℓ(m)<k}. Multiply these local expansions. Orthogonality has coefficient L1 norm one; the valuation masks cost at most 2 per prime. Therefore the periodic factor has expansion L1 norm ≤ d 2^{ω(d)}. Incorporating g(m)m^(-it) gives bounded multiplicative functions, as required by Thm3; the real part is handled by the complex estimate. Its uniform error summed over all r and bands is

    O_η(Z L^(-1/2+η) H³ d 2^{ω(d)}) = o(Z)

if b<1/2 and η is fixed sufficiently small, using 2^{ω(d)}=d^{o(1)}. We explicitly do NOT assert this comparison for arbitrary larger log exponents.

On the actual prime side p=F(m), (1) gives g(m)=g(p), and m^(-it)=p^(-it)+O(1/Z) for |t|≤1. Let D_B(F(p)) be the number of distinct prime divisors of F(p) in [H²,H³]. It bounds the number of multiplier representations. As in the earlier note, SW for the unit progressions modulo 6rs yields ∑_p log p · D_B(F(p))²≪Z, because ∑_{H²≤r≤H³, prime}1/r=Θ(1). The O(1/Z) phase approximation error is negligible even with multiplicity. Transfer of the positive model lower, followed by Cauchy and 0≤ρ≤2, yields

    sum_{Z−2<p≤4Z+2} log p · (1−Re(g(p)χ̄(p)p^{-it})) ≫ Z   (6)

uniformly when d∤D_0, d≤(log Z)^b, |t|≤1. No hypothesis on g other than (1), unimodularity on units and complete multiplicativity was needed for this large-conductor part.

### 1b. Fixed small conductors

For each of the finitely many primitive characters with d | D_0 and fixed real |t|≤1, suppose first there is some fixed integer s≡1 mod 6d with g(s)s^{-it}≠1. In the earlier prime multiplier proof use r prime≡1 mod6d, n≡1 mod6d, and V=sU instead of qU. The count of the full prime box is ≍_d A/log A by SW and the phase classes are formed for g(r)r^{-it}. Both outputs F(rn),F(srn) are ≡−1 mod6d; the target χ is the same unit value at each. Therefore multiplier phase separation proves (6), with the fixed output slab [Z−2,4sZ+2], constants depending on s and the lower distance of g(s)s^{-it} from 1. The determinant estimates are unchanged with the fixed s factor stripped at a constant cost, and the same finite periodic expansion transfers it. The modulus restrictions on n have only fixed cost.

If no such s exists, g(s)=s^{it} for all positive s≡1 mod6d. Since g has finite order, the ratio for consecutive s,s+6d in that progression shows t=0: the resulting roots of unity (1+6d/s)^{it} tend to 1, hence are exactly 1 eventually, which for fixed real t forces t=0. Then g factors through a Dirichlet character ψ on units modulo 6d by multiplying two congruent unit numbers by a common inverse class. We recall the algebraic classification on these units. For each sign e and each allowable prime residue p, the relation ψ(p)=ψ(p−2e) follows from (1) and Dirichlet's theorem. Independent CRT choices imply that each local ratio ψ_ℓ(p/(p−2e)) must be constant over its allowed local variable. At ℓ≥5 this ratio argument ranges over all units y with y≠1 modℓ; the constant must be 1 since one can choose two such residues whose product also differs from 1, and multiplication then also handles y≡1. At 3 it ranges over the coset y≡−1 mod3, so ψ_3 is principal or χ_3. At 2, for exponent at least 2 it ranges over y≡3 mod4 (solve (y−1)(p−2e)=2e), forcing ψ_2 principal or χ_4; exponent 1 is trivial. The product of the two constant local ratios must be 1. Hence ψ is principal or χ_12 on the unit group.

At a prime q>3 dividing 6d, choose a true prime p with v_q(F(p))=1 and F(p) coprime to the other prime divisors >3 of 6d. This is an admissible fixed unit CRT class of p (p and F(p) both units modulo 6), and Dirichlet's theorem supplies it. Since g now agrees with ψ on all units modulo 6d, the identity (1) gives g(q)=ψ(q), using that ψ=1 or χ_12 itself satisfies (1). Thus g is one of the excluded functions on the entire unit group. For the g under consideration, a suitable s must exist for every |t|≤1 and each fixed d | D_0. By continuity in t and compactness of [−1,1], a finite list of such s and a fixed separation suffice. This makes the constants and the size of the fixed-ratio slab in (6) uniformly bounded over these small characters and bounded t.

### 1c. Integrate slabs, and cover the required larger archimedean t

Fix b<b'<1/2 and choose γ∈(b/b',1). To prove (4) for d≤(log Y)^b, use (6) with exponent b' on disjoint fixed-ratio slabs of base height Z from exp((log Y)^γ) to a fixed fraction of Y. All d are then within (log Z)^b'. The reciprocal weighted contribution from each slab is ≫1/log Z, so summing gives ≫(1−γ)log log Y, uniformly for |t|≤1.

If 1≤|t|≤log Y, no shifted-weight argument is needed. On primes not dividing 6d, all g values have m-th power one. The elementary inequality |1−z^m|≤m|1−z| on the unit circle gives

    D²(1,χ^m n^{imt};Y) ≤ m² D²(g,χ n^{it};Y) + O_g(log log log Y).

The omitted primes of the conductor have reciprocal weight O(log log(3d))=O(log log log Y) in this log-power conductor range (indeed the maximum is even smaller). The sum Re∑_{p≤Y} χ(p)^m p^{-1−imt} is bounded above by O(log log log Y): compare it to log|L(1+1/log Y+imt,χ^m)| up to O(1). For a nonprincipal primitive component of χ^m, periodic partial sums give |L(1+1/log Y+imt,χ^m)|≪ log(d(|mt|+2)) times the harmless imprimitive Euler factors; even a fixed power of this bound suffices. For a principal component, the elementary zeta bound ≪log(|mt|+2) applies away from t=0; the missing Euler factors are again harmless. Thus the left distance is ≥H−O_g(log H), proving (4) in the remaining range. This requires no uniform Vinogradov–Korobov estimate because only |t|≤log Y is needed.

## 2. Repulsion covers every modulus of the Cramér block sieve

We now use (4) to pass the full Cramér comparison, despite its larger moduli. Let N be a dyadic cutoff comparable to Y, L=log N and H=log L. The sieve moduli d below will be squarefree, coprime to 6, and bounded by exp(O(H²)). Consider all primitive Dirichlet characters of conductor ≤exp(C H²). There is at most one distinct primitive character χ_* which for some |t|≤L has D²(g,χ_* n^{it};N)<c_1 H, where c_1>0 is a sufficiently small fixed constant less than the lower bound constant in (4). Indeed if two distinct primitive characters have such small distance, the ordinary triangle inequality for the weighted Euclidean phase norm (remove primes dividing their conductors and 6) gives squared mutual distance ≤4 c_1 H. But their quotient is nonprincipal on units modulo the lcm of their conductors. Uniformly for the difference |t_1−t_2|≤2L, the primitive/nonprincipal Dirichlet L trivial bound gives log|L(1+1/L+i(t_1−t_2),χ_1 
χ̄_2)|=O(log H), since the logarithm of the lcm conductor and height is O(H²). Missing Euler factors at the primes of the lcm have total reciprocal contribution O(log H). The same Euler product comparison as above therefore shows mutual squared distance H−O(log H), impossible for 4c_1<1/2. This argument allows differing real frequencies but only ONE primitive character; it is not an assertion about a fixed exceptional modulus uniformly in all N.

If the exceptional χ_* exists, its conductor d_* exceeds L^b by (4). Passing from primitive to induced characters modulo 6d changes the distance by at most ∑_{p|6d}1/p=O(log H) in the above modulus range. Therefore for every 6d not divisible by d_*, every char modulo 6d has distance ≥(c_1/2)H, including at all |t|≤L. If there is no exception this holds for all moduli.

Apply Granville–Harper–Soundararajan Corollary 1.7 to f=g (extended by zero at 2,3), their class C(1) of completely multiplicative 1-bounded functions. Its Dirichlet-series quantity M_{6d} is at least (c_1/2)H−O(1): at σ=1+1/L the Euler logarithm satisfies

    log|F_χ(σ+it)| ≤ H−D²(g,χ̄ n^{it};N)+O(1);

the denominator |σ+it|≥1 in that theorem is harmless. Comparing Euler sums at σ to the prime harmonic sum truncated at N costs O(1). Their AP theorem applies because N≥(6d)^4 with ample margin. Consequently every reduced residue a modulo 6d obeys, for all nonexceptional moduli,

    |∑_{n≤N, n≡a mod 6d} g(n)|
        ≪ (N/φ(6d)) [ L^(−c_2) + H²/L ]
        ≪ (N/φ(d)) L^(−c_3)                                (7)

for fixed positive c_2,c_3. The constants are uniform over those moduli; the few large logs in the theorem are bounded by O(H²). Finitely many dyadic endpoints can be handled separately.

## 3. Full actual prime Fourier cancellation

In the Cramér model restrict to m units of a given sign σ=e(m), and put p=F(m)=m−2σ. At primes 2,3 the sieve always passes. For the primes 5≤ℓ≤w=L^B use the pointwise block upper/lower approximations of depth proportional to H as in earlier notes. Their weights have modulus ≤1 and consist of squarefree d coprime to6 with d≤exp(O(H²)). The approximation error against a bounded complex function g is controlled by the upper-minus-lower positive lattice counts; after multiplying by c_w≈H it is O(N L^(−c_4)) for some fixed c_4>0 (the raw rounding terms are exp(O(H²)), and the relative block product error is exp(−cH)). Each signed term tests one unit progression m≡σ mod6, m≡2σ mod d and so lies exactly within (7).

The total over the nonexceptional moduli is

    ≪ N L^(−c_3) c_w ∑_{d|P(w), sf}1/φ(d)
    ≪ N L^(−c_3) H².

If d_* exists, the exceptional moduli require d_*|6d; either impossible or d_eff=d_*/gcd(d_*,6) divides d. Trivial absolute lattice counting on these classes, with D_*≥L^b/6, gives their total

    ≪ N c_w ∑_{d|P(w), d_eff|d}1/φ(d) + exp(O(H²))
    ≪ N H²/φ(d_eff) + exp(O(H²))
    ≪ N L^(−b+o(1)).

The reciprocal-φ smooth sum bound is just the finite Euler product ∏_{ℓ≤w}(1+1/(ℓ−1))≪log w, with the obligatory squarefree d_eff factor extracted; if d_eff cannot divide such a squarefree d the contribution vanishes. Thus the complete sign-restricted Cramér weighted sum is O(N L^(−c)) for some c>0.

Use Hughes Thm3 to compare it with the genuine shifted-prime sum. The sign restriction on m is the fixed mod-6 character combination, and g is bounded multiplicative; the shift is the fixed ±2. The uniform comparison error is O(N L^(-1/2+η)). On the actual prime side use (1) to replace g(F(p)) by g(p). Subtract the two endpoints for the desired dyad. This proves (2) when g≠1,χ_12. For g=χ_12, (2) follows directly from SW splitting each sign into its two reduced classes modulo12, whose χ_12 values have opposite signs. For g=1 the usual prime count is the principal Fourier term. Removing logarithmic weights by partial summation (or the same dyadic bounded variation argument using all cutoffs) and using Fourier inversion for each fixed finite quotient proves (3), including with a smaller fixed positive log-power error if necessary.

## Limit

The new conclusion is full actual joint finite-quotient uniformity with a power of log saving, not just a positive support or a principal-character distance. Its proof pays for a variable small conductor via the actual periodic shift expansion and uses repulsion, not a uniform arbitrary growing-modulus assumption. In the Eikonal colour problem finite rank is still compatible with equidistribution modulo every FIXED finite quotient. No assertion is made at quotients with size growing as a power of log Y, where an integer-valued rank obstruction might become available; no o(Y/log Y) bound on adjacent full-vector equality has been obtained.

## 4. Under a finite-rank assumption only: a modest growing quotient

The preceding argument can be made uniform over characters of order growing as a small power of H=log log Y, assuming the full terminal group has a fixed finite rank r. It remains far below log Y. Precisely, for every fixed β<1/2, the conclusions (2)–(3) hold uniformly for every integer Q≤H^β and the full quotient G=(Z/QZ)^r, in the following relative form:

    #{Y<p≤2Y, e(p)=σ, Φ(p) mod Q = a}
        = #(Y<p≤2Y:e(p)=σ)/Q^r · (1+O(exp(−c H^κ)))          (9)

with some c,κ>0 depending on β and the fixed terminal group, not Q or a. This is a conditional conclusion assuming finite rank, not a proof of its negation. It is valid for even Q as well; the exceptional possible Fourier character g=χ_12 is handled by SW as before.

Here are the uniformity details. For each of the finitely many d|D_0, the subgroup generated by the vectors Φ(s), s≡1 (mod 6d), lies in Z^r, and hence is finitely generated. Choose a finite list of actual such s's whose Φ values generate it (finite generation permits taking finitely many of the original generators). A nontrivial Fourier character g other than χ_12 cannot be one on all these s's: otherwise it is one on all s≡1 mod6d, and the periodic classification in §1b gives exactly 1 or χ_12. If its order is m≥2, some s in the fixed finite list therefore has |g(s)−1|≫1/m. Choose a fixed c_0>0 small enough using the logarithms of all the finite-list multipliers. Then

    |t|≤c_0/m  ⇒  |g(s)s^{-it}−1|≫1/m                          (10)

for at least one of the fixed list, uniformly. If instead |t|≥c_0/m and |t|≤L, the m-power argument of §1c gives distance ≫H/m² uniformly: |mt| is bounded away from zero and ≤mL, with m≤H^β, so even the trivial zeta/L bounds used there still give logarithm O(log H). The large-conductor argument in §1a is independent of the order.

For fixed small d and a fixed s from the list, we quantify the phase-separation argument with δ=|g(s)s^{-it}−1|≫1/m. One does not need to pigeonhole a narrow arc, which would cost further δ powers. Let U be the entire prime band in its fixed unit class modulo 6d and V=sU, n≡1 mod6d. Put h(r)=g(r)r^{-it}. For the two groups, the target χ(F(rn)) is the same fixed phase. The sum of all the relative phase gaps over r,u∈U is

    ∑_{r,u∈U} (1−Re(h(r) ̅h(su)))
         = P² (1−Re(h(s))·|P^{-1}∑_{r∈U}h(r)|²)
         ≥ c δ² P²,

where P=#U (if Re h(s)<0 the left normalized expression is at least 1, also enough). The multiplier pairs are distinct because their physical coefficient sets are disjoint once s>2; here s≡1 mod6d, s>1 implies s≥7. The uniformly admissible pair LOWER sieve therefore gives expectation of the sum of the successful cross-pair gaps ≫δ²(P/H)².

Choose any fixed integer K≥4, as large as needed depending on β. The same prime multiplier upper moment argument works for this fixed K: omit all additional primes ≤K when making the upper sieve comparison, so at the remaining primes the baseline 1−K/ℓ is positive. The lost finite Euler factors are a constant depending on K. Each singular correction is still a fixed W-power; the determinant BT average and Hölder over the ≤K(K−1)/2 pair factors apply with constants depending on K and the finite s-list. Thus for total passing count S,

    E S^K ≪_K (P/H)^K.

For B(n) the sum of the bad weights ρ at passing multipliers, 0≤B≤2S and the sum of all pair gaps is ≤4SB. Truncate S≤C δ^{-2/(K−2)} P/H. The tail contribution to E S² is bounded by the K-th moment and can be made smaller than a fixed fraction of the required ≫δ²(P/H)² lower bound by choosing C large. On the truncated set bound by S times B directly. This gives

    E B ≫ δ^{2+2/(K−2)} P/H.

Cramér normalization and all the dyadic prime bands, at the SAME final scale, give total model bad weight ≫δ^{2+2/(K−2)}Y. The actual transfer error is negligible because δ≫1/m, m≤H^β, and all comparison losses are fixed logarithmic powers times L^(-1/2+η). The actual divisor multiplicity D(F(p)) is bounded by twice the prime factor count in [H²,H³], as before (with the fixed s replacing q on this application). Its K-th moment on genuine primes is O_K(Y) with log p weights: expand as at most K distinct prime divisors (repetitions only reduce their number), use SW for modulus 6 times their product ≤6 H^{3K}, and use the bounded reciprocal-prime sum. Consequently Hölder yields an actual slab lower

    ∑_p log p · ρ(g(p)χ̄(p)p^{-it}) ≫ Y δ^{2K/(K−2)}.

Explicitly, ∑ log p ρ D ≤ (∑ log p ρ)^(1−1/K) (∑ log p ρ D^K)^(1/K), with the latter moment O_K(Y); invert this after the transferred lower. The fixed s-list affects only constants and the fixed ratio of output slab endpoints.

Given any ε>0 choose K so large that 2K/(K−2)≤2+ε. Integrating fixed ratio slabs exactly as in §1c and combining the two archimedean ranges, we have uniformly for all these nontrivial nonexceptional characters of order m≤Q,

    min_{χ primitive, cond≤L^b, |t|≤L} D²(g,χ n^{it};Y)
         ≫ H/m^(2+ε) ≥ c H/Q^(2+ε).                         (11)

The large-conductor constants in §1a do not deteriorate with m. For the small-conductor branch the finite s-list handles all phases, and the m-power branch has mt bounded away from zero. Fix ε>0 sufficiently small that κ_0=1−(2+ε)β>0. The right side of (11) is then ≫H^κ_0. In the repulsion argument of §2, use a sufficiently small threshold multiple of H^κ_0 in place of c_1 H. The primitive exception remains unique because mutual distinct-character squared distance is H−O(log H), and its conductor remains >L^b. Removing the O(log H) contribution of induced zero primes is harmless compared with H^κ_0. GHS Cor1.7 therefore supplies the nonexceptional AP error exp(−c H^κ_0) times X/φ(d), up to its small O(H²/L) term. The Cramér sieve H² factor and the exceptional-conductor bound are absorbed by reducing c slightly. Hughes Thm3 completes actual-prime Fourier discrepancy

    ≪ (Y/log Y) exp(−c H^κ_0)

uniformly over all nontrivial characters of the quotient (χ_12 again obeys a smaller SW error). Fourier inversion each bucket gives this absolute error; multiplication by Q^r≤H^{β r} is absorbed by the same exponential factor. This proves (9).

Even this improved range Q≤(log log Y)^β is too small to exhaust the integer colour coordinates, whose available range is O(log Y) under the finite-rank positivity bound. In particular (9) does not imply a twin-prime contradiction, and does not control the joint two-point equality event at the sparse prime density 1/log Y.
