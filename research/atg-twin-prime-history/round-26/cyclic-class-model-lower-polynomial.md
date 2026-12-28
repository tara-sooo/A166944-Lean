# A positive Cramér lower-sieve polynomial for a high-order residue class, without a fictitious multiplicative main term

R26. This is a positive result for the exact Cramér MODEL, not for true twin-prime roots. It identifies one signed weighted comparison to be supplied. It avoids the nonmultiplicative polynomial-divisor profile proved in the companion negative-class note; in particular no standard fixed multiplicative local main is assumed for the new F cohort.

## 1. Prime forcing in one residue class, and the statement

Let M be a sufficiently large prime, m=M−1, δ=1/m, and choose a primitive root a modulo M with a≠2. Set Q=6M. Let C consist of primes r>3 with r≡a (M), and put F_C(n)=1 if all prime factors of n lie in C, and zero otherwise. Thus prime density δ is fixed once M is chosen. Use only n=p+2 satisfying n≡1 (6), n≡a (M). Both n and p=n−2 are then units mod Q. On such F_C-supported n we have Ω(n)≡1 (mod m), with multiplicities.

Write L=log X and fix

    ρ = 2/(m+1),    z=X^ρ.

Because n≤2X+2, no composite F_C-supported n in that class can have all prime factors >z: a composite would need at least m+1 factors, whose product exceeds X². Hence the C-sifting indicator in this row is exactly the actual primality indicator of n.

Let w=L^B, with any fixed B sufficiently large for the external Hughes comparison, and Λ_w the usual Cramér roughness weight on the other integer p. We show the following with absolute constants: there exists an integer m_0 fixed independently of M, and for all sufficiently large M and then sufficiently large X depending on M and B, a signed squarefree C-divisor polynomial

    P_X(n)=Σ_{d|n} λ_d,       support d≤X^{θ_M+o(1)},
    θ_M = ρ (4m_0+6) → 0 as M→∞,

such that P_X(n)≤1_{P^-_C(n)>z} pointwise and

    Σ_{X<p≤2X integer, p+2 in the prescribed class}
             Λ_w(p) F_C(p+2) P_X(p+2)
        ≫ X/[φ(Q) L].                                      (1)

The o(1) in the exponent is as X→∞ after M fixed. Thus a strictly positive comparison target exists on the actual integer Cramér model, at an arbitrarily small FIXED power level, without imposing the false multiplicative-main condition. The corresponding true-prime weighted comparison is not proved.

## 2. An upper bound for model pins plus the remaining roughness

Choose a fixed sufficiently large W_M depending on M. For all t≥W_M the Mertens estimates in the class C have stabilized so that the difference between Σ_{r≤t, r∈C}1/r and δ loglog t and its limiting additive constant is ≤δ, and the square-reciprocal tail can be made ≤δ. This threshold is allowed to be arbitrarily ineffective and large in M; it is fixed before X.

For a squarefree product d of C-primes all >r, with r≥W_M and d≤X^{θ} for θ≤1/10, let

    M(d,r) = Σ Λ_w(p) F_C(p+2) 1_{d|p+2}
                         · 1_{no C-prime ≤r divides (p+2)/d},

over the same model row interval and fixed class. We need only r≤z. Take M sufficiently large that ρ is smaller than a suitably small absolute positive power-sieve cutoff exponent. Then uniformly in these d,r,

    M(d,r) ≪ [X/(d φ(Q) L)] (L/log r)^δ
                        ∏_{ℓ|d}(1+C_0/ℓ),                  (2)

with the displayed constants ABSOLUTE after X is sufficiently large depending on M. Here and below M(d,r) is a Cramér-model sum, not a true shifted-prime estimate.

Proof of (2): write n=p+2=d b, with b in an interval of length Y=X/d and one fixed unit class mod Q. Sieve this actual integer variable b. The F_C condition implies that b has no prime factor outside C; impose this only to y=(Y/Q)^ε0, a sufficiently small absolute fixed power. The remaining low-C condition imposes b≠0 modulo each C-prime ≤r; take M large and θ≤1/10 so z<y for large X. Finally impose the p-model roughness at w, which is much smaller than y. At any prime ℓ∤Q the zero root of b is forbidden by either of the first two tests; the p-test forbids the nonzero root 2/d when ℓ∤d, and no root when ℓ|d. These roots are distinct when both occur. At primes dividing Q the prescribed class makes both forms units. All pins d have primes >r and belong to C.

A standard dimension-at-most-two Selberg upper sieve on this integer progression (cutoff y, with a larger sufficiently small fixed power of Y/Q as its divisor level) bounds the raw count by an absolute constant times Y/Q times its local product, with power-small rounding. This follows, for example, by keeping half of the full squarefree Selberg Euler denominator below its truncation using the expected log modulus ≪log y; all root counts are at most two. The constant is independent of M, since the sieve operates on the progression parameter and discards the fixed primes dividing Q. The rounding is negligible uniformly here because Y≥X^.9, Q is fixed, and all relevant main factors are fixed powers of L.

The local product is at most the product of the first zero-root restrictions and the p-rough restrictions separately; at a two-distinct-root prime 1−2/ℓ≤(1−1/ℓ)^2. Multiply by the Cramér normalizer c_w. Its p-rough factor cancels except at ℓ|d (costing at most ∏(1+C_0/ℓ)) and ℓ|Q, where it changes 1/Q to 1/φ(Q). The other, zero-root product is exactly

    ∏_{ℓ≤y, ℓ∤Q}(1−1/ℓ) ·
                   ∏_{r<ℓ≤y, ℓ∈C}(1−1/ℓ)^−1.

The first product is ≪1/log y with absolute constant since Q=6M has Q/φ(Q) bounded absolutely. By the choice of W_M the second product is ≪(log y/log r)^δ with absolute constant: the residue-class Mertens CONSTANT cancels in this ratio between two endpoints ≥W_M. Also log y is between two fixed positive multiples of L. This proves (2). In particular we have not incorrectly treated the residue-class Mertens constant as uniformly bounded in an increasing modulus.

## 3. A signed block polynomial and its positive omission decomposition

Use exact inclusion-exclusion on the finitely many C-primes ≤W_M; denote this exact zero-one indicator by I_0. Its divisor product is a fixed (possibly very large) constant depending on M, contributing only o(1) to any exponent in X.

Partition the remaining C-primes up to z into log-half blocks with upper endpoints z^{2^(−j)}, j=0,1,..., truncating the last lower endpoint at W_M. Let r_j=max(W_M,z^{2^(−j−1)}) be the lower endpoint of block j, and N_j(n) its distinct hit count. The blocks have log-endpoint ratio at most two. Use the even and odd Bonferroni terms

    U_j=Σ_{i=0}^{2(m_0+j)} (−1)^i binom(N_j,i),
    Δ_j=binom(N_j,2(m_0+j)+1),
    I_j=1_{N_j=0}.

Then U_j≥I_j≥0 and 0≤U_j−I_j≤Δ_j. Define

    I=I_0 ∏_j I_j,
    P_X=I_0[∏_j U_j − Σ_j Δ_j ∏_{k≠j} U_k].

The ordinary telescoping nonnegative product inequality shows P_X≤I pointwise. For the converse error bound, the useful fact is a pointwise NONNEGATIVE decomposition:

    0≤I−P_X
      ≤ I_0 Σ_{∅≠S} |S| (∏_{i∈S}Δ_i)(∏_{j∉S} I_j).       (4)

Indeed I−I_0∏U≤0; in each subtracted gap term use U_k≤I_k+Δ_k and expand products of nonnegative functions. Each gap set S occurs |S| times. Thus (4) does not appeal to an unproved cancellation of a signed sieve remainder.

Each Δ_i is a positive sum over divisibility by a product d_i of R_i=2(m_0+i)+1 distinct primes from its block. For a term with gap set S and j=max S, all blocks BELOW j and I_0 exclude precisely all C-primes ≤r_j. Discard any other zero-root exclusions. Its entire pin product d=∏_{i∈S}d_i is squarefree, supported in C and has every factor >r_j. It follows that the model expectation of this term is bounded by M(d,r_j) of (2), not by an assumed multiplicative table.

Both the expansion of P_X and this positive error expansion have bounded total divisor height: the log of their pin products is at most

    log z · Σ_{i≥0} 2^(−i) (2(m_0+i)+1)
          = (4m_0+6) log z.

The extra fixed I_0 divisor product costs o(L). This proves the advertised support bound. The block divisors are uniquely expanded; P_X may be signed, but its error terms in (4) are nonnegative.

## 4. Uniform-in-order omission bound and strict positive model main

By the choice of W_M the weighted harmonic prime sum in any one active block is bounded by an absolute C_1 δ,

    Σ_{ℓ in C, block i} (1+C_0/ℓ)/ℓ  ≤ C_1 δ.

The ratio of its log endpoints is at most two and the fixed-class Mertens remainder and reciprocal-square tail are ≤δ. Consequently summing a block's R_i pins with their factors from (2) costs at most

    ν_i = (C_1 δ)^(R_i)/R_i!.

Also log r_j≥2^(−j−1) ρ L. Thus the integrated error in (4), using (2) and positive pin summation, is at most an absolute constant times

    [X/(φ(Q)L)] ρ^(−δ)
      · Σ_{j≥0} 2^(δ(j+1)) ν_j
                       Σ_{S'⊆{0,...,j−1}} (|S'|+1)∏_{i∈S'}ν_i.
                                                               (5)

The inner sum is ≤exp(Σ_i ν_i)(1+Σ_i ν_i). Since δ≤1/2, absolute C_1 is fixed, and R_i grows linearly in i, the factorial bound gives Σ_j 2^(δ(j+1))ν_j≪exp(−c m_0) for absolute c>0 when m_0 is an appropriate large absolute constant. Finally ρ^(−δ)=((m+1)/2)^(1/m) is bounded absolutely. We obtain

    Σ model Λ_w F_C (I−P_X) ≪ e^(−c m_0) X/[φ(Q)L],         (6)

with absolute implied constant. This estimate explicitly avoids any uncontrolled dependence on M in choosing the number of Bonferroni terms. The fixed threshold W_M and the X from which the estimates apply MAY depend on M.

On the other hand I F_C in the stated residue class is exactly the TRUE prime n=p+2 indicator. Counting those true single primes n in the specified class with n−2 w-rough by BV and the dimension-one fundamental lemma gives

    Σ model Λ_w(p) F_C(n) I(n) ≫ X/[φ(Q)L],

with an absolute positive constant for all sufficiently large X depending on M,B. In detail the prime n is in a unit class mod Q and n−2 is already a unit there; the local product at ℓ∤Q for the n−2 test is 1−1/(ℓ−1). Normalizing by c_w gives the positive bounded-inverse product of 1−1/(ℓ−1)^2, together with Q/φ(Q)≥1. The sieve level can be a fixed small power of X and w is polylogarithmic. BV maximum-class errors are uniform after the fixed congruence factor, and any φ(Q) cost is harmless for this fixed M.

Choose m_0 ABSOLUTE so the error (6) is below half of this lower main, then choose M sufficiently large that the resulting θ_M≤1/10 and z<y as used above. This proves (1). This order of choice matters: choosing an unspecified M-dependent m_0 first would not justify θ_M→0. The fixed initial wheel W_M absorbed the nonuniform Mertens constants.

## 5. Exactly the remaining weighted comparison

The model calculation is positive for the same pointwise lower polynomial that would apply to true prime p, with no fictional multiplicative density for large divisors. The missing comparison is

    Σ_{X<p≤2X true prime, class} log p · F_C(p+2) P_X(p+2)
       − Σ_{X<p≤2X integer, class} Λ_w(p) F_C(p+2) P_X(p+2)
                       = o_M(X/L).                         (7)

A one-sided lower error smaller than the positive fixed-M constant in (1) would suffice. Since P_X≤I and I F_C is exactly the prime-neighbour indicator, (7) would yield a genuine twin lower. No such comparison has been established.

The ordinary BV theorem estimates bare shifted primes, not these F_C-weighted rows. Hughes Theorem 7 applies individually after expanding each fixed squarefree condition d|n by inclusion-exclusion into multiplicative F_C(n)1_{(n,e)=1}, but its log-weighted error is already O(X L^(−1+δ/2+η)) and cannot be summed over polynomially many d to achieve (7). Hughes Theorem 12's comparison on genuine marked supports does not transfer the positive unmarked atom in (1). The arbitrary-high-tag comparison of the companion note is for products of primes ALL above a fixed positive X-power, not the full signed polynomial in (7) containing arbitrarily smaller factors. These distinctions remain after making θ_M arbitrarily small but fixed.

For comparison, the original negative-quadratic case has order 2 and threshold z>X^(1/3). The above deliberately large-order choice is what allows sifting ratio 4m_0+6 while keeping the power level small; it does not assert the same small-level model construction for order two. Both settings still need an actual weighted prime comparison. There is no independent new twin supply in the present model theorem.

### Near-unit model sifting ratio for large fixed order

The above constants can even give a model polynomial at a power level almost equal to the necessary roughness cutoff. Replace the log-half blocks by log-ratio blocks with B_m=exp(sqrt(m)): their endpoints are z^{B_m^(−j)} and z^{B_m^(−j−1)}, with the same exact fixed wheel W_M at the bottom. Take m_0=0, hence gap degrees R_j=2j+1. We now have a block harmonic bound C(δ log B_m+δ)≪m^(−1/2), once W_M is chosen with the same relative Mertens precision. The estimate (2) is unchanged; for its maximum gap block j the factor (L/log r_j)^δ is at most ρ^(−δ) exp((j+1)/sqrt(m)). Replace ν_j in (5) by (C/sqrt(m))^(2j+1)/(2j+1)!. The sum in (5) is then O(m^(−1/2)), with the same absolute constants.

Choose, for example, ρ=(1+exp(−sqrt(m)))/(m+1). This is just above the genuine prime-forcing roughness threshold, with m fixed before X→∞, and ρ^(−δ) is bounded. For sufficiently large m the omission error is again less than half of the same reference prime main. The new divisor support exponent is

    θ_M = ρ Σ_{j≥0}(2j+1) B_m^(−j)
        = ρ (1+B_m^(−1))/(1−B_m^(−1))²
        = [1+O(exp(−sqrt(m)))]/(m+1),

plus the o(1) effect of the fixed wheel. Thus the exact Cramér-model positive polynomial can attain a sifting ratio arbitrarily close to one as the fixed order tends to infinity, with relative omission cost O(m^(−1/2)). This quantitative variant improves only the explicit model target; comparison (7) on the actual prime roots with these signed coefficients is still not available.
