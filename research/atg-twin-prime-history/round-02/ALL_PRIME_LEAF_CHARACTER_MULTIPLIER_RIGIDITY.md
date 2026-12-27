# A quantitative all-prime rigidity test from common multiplier populations

2026-12-27. This is a partial necessary consequence of the actual all-prime leaf relation, using Hughes arXiv:2612.15815v1 Theorem 3 (external theorem). It does not prove that the terminal colour rank is infinite. All distributions below are on actual primes/integers. No inference about finding the factors of an unknown integer is made.

Let e(n)∈{−1,+1} be the representative of n modulo 6 for (n,6)=1, and F(n)=n−2e(n). On positive units n≥5 this is an involution in adjacent pairs. Let g be ANY unimodular completely multiplicative function on the units, satisfying

    g(p)=g(F(p)) for every prime p>3.                         (1)

For example every character of the terminal vector Φ has (1), whether there are finitely or infinitely many terminal colours. Let ρ(z)=1−Re(z). Fix a prime q>3 and δ>0. There are constants c,C_q>0 such that, uniformly in all such g with |g(q)−1|≥δ and all sufficiently large Y,

    sum_{Y−2<p≤C_q Y+2} (log p) ρ(g(p))
            ≥ c Y / log log log Y.                           (2)

Consequently,

    sum_{p≤Y} ρ(g(p))/p ≫_{q,δ} (log log Y)/log log log Y.    (3)

The same result holds if g depends on the slab, within the stated uniform assumptions. For a finite colour rank r and a character θ staying a fixed distance away from the identity on the colour torus, one can choose q from the finitely many fixed actual twin terminals; the constants are then uniform on that compact part. This is an actual general quantitative oscillation condition, not yet an obstruction to finite rank.

## 1. Two multiplier classes and a common small-sieved population

Use L=log Y, H=log L, A=ceil H, X=Y/A. Let U be a subset of [A,2A]∩{r:(r,6)=1}, of cardinality ≫_δ A, on which all g(r) lie in one arc of diameter ≤δ/10; such a subset exists by a fixed finite circle partition. Let V=qU. The sets are disjoint because q≥5, and lie in [A,2qA]. Their g-values are separated by at least δ/2, since g(qr)=g(q)g(r). These choices are independent of the variable n below.

Fix w=L^B with B large enough for Hughes Thm3, and set c_w=∏_{ℓ≤w}ℓ/(ℓ−1) ≍ H. For n∈[X,2X], n≡1 mod6, define

    I_r(n)=1_{(r n−2e(r), ∏_{ℓ≤w}ℓ)=1},
    S_1(n)=sum_{r∈U} I_r(n),     S_2(n)=sum_{r∈V} I_r(n).

For distinct r_1,...,r_k with k≤4, the simultaneous linear tests are locally admissible. At 2,3 they all pass because n≡1 and (r_i,6)=1. At any prime ℓ≥5, each nonzero coefficient r_i gives at most one excluded residue; a zero coefficient automatically passes. Thus the number ν_ℓ of excluded classes lies in [0,k], and for k=2 their lower sieve product is ≫H^(-2) uniformly, with a positive constant. Fundamental lemma upper/lower lattice sieves with fixed dimension and fixed sufficiently large depth at w=L^B have moduli at most L^C for fixed C, so all rounding errors are o(X H^(-D)) for any fixed D required here, even after the O(A^4) tuple sums. Normalize by the cardinality X/6+O(1) of the n-slab.

For k≤4 the upper product is

    O_k(H^(-k) · ∏_i W(r_i) · ∏_{i<j} W(r_i e(r_j)−r_j e(r_i))),   (4)
    W(m)=∏_{ℓ|m, ℓ prime≥5}(1+C_0/ℓ).

Here all determinants are nonzero: equality r_i e(r_j)=r_j e(r_i) for positive distinct r_i,r_j is impossible. Away from primes dividing these coefficients and determinants there are exactly k distinct excluded roots. At an exceptional prime the relative factor over 1−k/ℓ is ≤1+C_0/ℓ, for sufficiently large fixed C_0 (including ℓ=5). The fixed Mertens baseline product gives H^(-k).

We need the average of the singular correction, not its worst value. For every fixed integer b≥1,

    W(m)^b ≤ sum_{d|m, d squarefree} C_b^{ω(d)}/d,
    sum_{1≤|m|≤C A} W(m)^b ≪_{b,C} A.

The latter follows on interchanging sums from the convergent product ∑_d C_b^{ω(d)}/d². Each nonzero determinant in (4) is a sum or difference of two of the r's, up to sign; fixing one such magnitude leaves O_q(A) pairs in the entire multiplier box. Thus each factor W(r_i) or W(nonzero determinant) has bounded mean for every fixed power on the full tuple box of distinct indices (allowing both fixed choices of the signs). Hölder over the finitely many factors gives a total singular correction O_q(A^k) summed over all distinct tuples in that box. Restricting to U,V does not increase this positive absolute upper bound.

Apply this to the first, second and fourth moments (repeated indices in the fourth moment reduce to at most four distinct factors). The uniform pair lower bound yields

    E[S_1 S_2] ≫_δ A²/H² ≫_δ 1,
    E[(S_1+S_2)^4] ≪ ∑_{k=1}^4 (A/H)^k ≪ 1.

By Cauchy applied to S_1 S_2 and its support, the probability that S_1 S_2>0 is ≫_δ1. For any n in that event, two passing tests r∈U and s∈V give

    |g(rn)−g(sn)|=|g(r)−g(s)|≥δ/2.

Since |z−1|²=2ρ(z) for |z|=1, at least one has ρ≥δ²/32. Hence multiplication by c_w gives the weighted lower bound on one common actual integer population

    sum_{r∈U∪V} sum_{X≤n≤2X, n≡1(6)}
             c_w I_r(n) ρ(g(rn)) ≫_{δ,q} H X ≍ Y.            (5)

No independence of the multiplier tests was assumed.

## 2. Transfer the positive bad mass to actual primes using (1)

For each r let m=r n; then m≡e(r) mod6, r|m, and the local sieve argument is exactly F(m)=m−2e(r). Thus r contributes a shifted Cramér sum on m∈[rX,2rX] with these conditions. In order to apply Hughes Theorem 3 (fixed shifts ±2), write

    1_{r|m}=∏_{ℓ^a||r}(1−1_{v_ℓ(m)<a}).

For each prime power, the test v_ℓ(m)<a is a multiplicative function (value 1 at 1); expanding the product uses 2^{ω(r)} multiplicative functions of modulus ≤1. The mod-6 class on m is a fixed linear combination of the two Dirichlet characters on the unit group modulo 6, extended by zero off units. Finally ρ(g(m))=1−Re g(m); extend g completely multiplicatively arbitrarily at 2,3 if needed. Thus every summand in this finite expansion satisfies the uniform bounded-function hypotheses of Thm3. The translated cutoff endpoints are permitted by using the same sufficiently large fixed B, since r≤2qA and log(rX)~log Y. Changing an endpoint by a bounded number of integers is harmless; equivalently one may take the exact translated endpoints directly.

The sum of absolute comparison errors for all r in (5) is at most

    O_η(Y L^(−1/2+η) ∑_{r≤2q A}2^{ω(r)})
       ≪ Y L^(−1/2+η) A log(2A)=o(Y).

On the true prime side p=F(m), hence m=F(p) and g(m)=g(p) by (1). Forgetting all interval, sign and membership restrictions other than r|F(p) only enlarges the nonnegative weighted sum. Put

    D(m)=#{ r∈U∪V : r|m }.

All true primes counted lie in [Y−2,4qY+2]. We have proved

    sum_p (log p) ρ(g(p)) D(F(p)) ≫ Y.                       (6)

## 3. Control actual divisor multiplicities and obtain (2)

For two r,s in the multiplier box, the test [r,s]|F(p) is, after choosing each sign of p, one unit progression modulo 6[r,s], since (rs,6)=1 and p≡2e(p) modulo [r,s]. Here 6[r,s]≪_q A² lies in the fixed-power-log SW range. Sum over each sign and use the prime number theorem in progressions with an error as small a fixed inverse log power as needed across O(A²) pairs. This gives

    sum_{Y−2<p≤4qY+2} (log p) D(F(p))²
      ≪_q Y sum_{A≤r,s≤2qA} 1/φ([r,s])+ o(Y).

In the sum, 1/φ([r,s]) ≤ gcd(r,s)/(φ(r)φ(s)), since the omitted common Euler factors only increase the right side. Use gcd(r,s)=sum_{d|r,s} φ(d) and φ(dm)≥φ(d)φ(m) to bound it by

    sum_{d≤2qA} φ(d) (sum_{A≤r≤2qA,d|r} 1/φ(r))²
        ≪_q sum_{d≤2qA}1/φ(d) ≪ log A.

Indeed the sum of 1/φ(m) over m∈[A/d,2qA/d] is bounded by a constant depending only on q; the m bounded case is also immediate. Cauchy in (6), using 0≤ρ≤2, now gives

    (cY)² ≤
      (sum_p log p · ρ(g(p))) (sum_p log p · ρ(g(p)) D(F(p))²)
      ≤ C Y log A · (sum_p log p · ρ(g(p))).

This is (2), with C_q=4q. Summing over disjoint constant-ratio slabs below Y, each contributing ≫1/[log Z·log log log Z] to the prime reciprocal sum at slab height Z, proves (3) by comparison with the integral of 1/(j log log j) over the slab index j. All constants depend only on q and δ and the fixed theorem/sieve parameters.

## Scope

The condition uses the exact relation for all real primes at the shifted locations and a common two-sided integer cohort. The multiplier amplification improves the single fixed-multiplier overlap lower bound (which would lose H in each slab) to a loss O(log H) using actual second moments of divisor multiplicities. It is uniform even for arbitrary unit-circle characters, but it concerns distance from the principal character, rather than from a growing family of Dirichlet or archimedean twists. Finite rank is compatible with such forced oscillation. A proof of an o(X/log X) upper bound for exact Φ equality at the two adjacent units, or another genuinely two-sided rank obstruction, has not been obtained here.

## 4. Stronger result: the logarithm of H loss can be removed

In fact, for every unit phase ω as well as every g satisfying the same uniform assumptions, the lower bound (2) strengthens to

    sum_{Y−2<p≤4qY+2} log p · (1−Re(ω̄ g(p)))
         ≫_{δ,q} Y,                                         (7)
    sum_{p≤Y} (1−Re(ω̄ g(p)))/p ≫_{δ,q} log log Y.          (8)

Thus there is a fixed positive normalized oscillation away from EVERY possible phase in each fixed-ratio slab, uniformly away from g(q)=1. The changes to the proof are important: use prime multipliers over many dyadic bands at the SAME final height, not one dense integer band.

Keep L,H,Y as above. Choose all disjoint dyadic prime bands [A,2A) with H²≤A,2A≤H³, of which there are ≍log H. In each use X_A=Y/A, and let U_A be a subset of the genuine primes in that band on which g(r) lies in one arc of diameter ≤δ/10, with P_A=#primes in band and #U_A≫_δ P_A. Set V_A=q U_A. Every P_A≍ A/log A ≫ H, uniformly. The old pair lower sieve and ball separation work on n∈[X_A,2X_A], n≡1 mod6. We justify that the singular corrections average over the PRIME multiplier boxes, not just integer boxes.

For distinct actual multipliers from (U_A∪V_A), write r_i=c_i u_i with c_i∈{1,q} and u_i prime in [A,2A). The individual factor W(r_i) is bounded uniformly. The determinant between two is c_i u_i e(r_j)−c_j u_j e(r_i), nonzero and of size O_q(A). Its fixed powers again have the expansion with weights C_b^{ω(d)}/d. A possible factor q in this determinant is harmless and may be removed at fixed cost.

For d≤√A coprime to q, and either of the fixed choices of signs, the condition d | (±c_i u_i ±c_j u_j) for a fixed u_i gives one unit progression for the prime u_j modulo d: u_i≥A so is coprime to d, and both c's are invertible. Brun–Titchmarsh bounds its count by O_q(A/[φ(d) log A]). Summing over u_i gives a fraction O_q(1/φ(d)) of all P_A² pairs. For d>√A dividing a specified nonzero determinant m, the large-divisor tail is bounded uniformly by

    ∑_{d|m, sf, d>√A} C_b^{ω(d)}/d
       ≤ A^(-1/4) ∑_{d|m,sf} C_b^{ω(d)}/√d
       ≤ A^(-1/4+o(1)),

since m=O_q(A) and the elementary divisor bound gives ∑_{d|m,sf} C_b^{ω(d)} = A^{o(1)}. As ∑_{d sf} C_b^{ω(d)}/[d φ(d)] converges, the determinant's W(m)^b mean is uniformly bounded over the nonzero determinant pairs. Assign zero to pairs with forbidden repeated actual multiplier if enlarging the box. Both choices of c and of signs are finite, including the harmless q factor. Hölder over the full tuple PRIME boxes now gives O_q(P_A^k) for every k≤4, contradicting no arbitrary uniform equidistribution of g-coloured primes; positivity permits restriction to its chosen arc subsets.

Accordingly the mixed moment lower bound is ≫(P_A/H)² and the full fourth moment upper bound ≪(P_A/H)^4, since P_A/H→∞. By Paley–Zygmund a fixed positive fraction of n have S_1S_2≫(P_A/H)². By Markov using the fourth moment, one can also impose S_1+S_2≪P_A/H on a fixed positive fraction of n (enlarge the fixed constant so the excluded fraction is smaller than half the preceding lower bound). Hence on that positive fraction both S_1,S_2≫P_A/H. For any chosen ω, because the two groups are separated by δ/2, at least one entire group must have distance at least δ/4 from ω. More precisely, if one g(rn) in the first group lies within δ/4 of ω, all g(sn) in the second are at distance ≥δ/4 by their cross separation; if none does, the first group itself suffices. Thus this time a positive fraction of n has bad test weight sum ≫P_A/H, not just one. Cramér normalization yields for each band a lower bound c X_A P_A ≍ Y/log A. All bands have the SAME final prime height range [Y−2,4qY+2]. Summing over the ≍log H bands gives total model weight ≫Y.

Transfer (as in §2) is valid uniformly, and the total number of multipliers from the bands is O(H³). Each is prime or q times a larger distinct prime; the expansion for its divisibility uses at most four bounded multiplicative tests, and 1−Re(ω̄ z) has at most three Fourier terms of uniformly bounded coefficients. The total error O(Y L^(-1/2+η) H³) is o(Y).

Now the divisor count D(F(p)) over all the bands is at most twice the number of *distinct prime* factors of F(p) in [H²,H³]. Indeed each prime r is used in at most one band and the extra multiplier q r still requires r|F(p). The same SW argument with moduli 6 r s≪H^6 bounds the true second moment by

    sum_p log p · D(F(p))²
       ≪ Y [ (sum_{H²≤r≤H³, r prime} 1/(r−1))²
                + sum_{H²≤r≤H³, r prime} 1/(r−1) ] ≪ Y,

using Mertens (the reciprocal-prime sum tends to log(3/2)). This is the gain over §3: no integer divisor clustering logarithm. Cauchy as before proves (7). The same disjoint-slab reciprocal argument proves (8).

This strengthened all-phase result replaces the weaker (2)–(3) whenever needed. It still does not force an infinite rank; a genuinely dispersed finite-rank additive vector satisfies the same phase necessary condition, and no o(Y/log Y) upper bound for exact adjacent-vector equality follows from (7) alone.
