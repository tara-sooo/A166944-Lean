# Sharp-enough upper scale for the genuine signed three-factor exchange

2026-12-28. This note complements `exact-swaps-s-unit-height-and-false.md` §§4–5. It concerns only original integer swaps, not free products of hypothetical prime labels. No twin-prime lower bound is claimed.

For q>3 prime let F(q)=q−2e(q), with e(q)=±1 according to q=±1 mod6, extending F completely multiplicatively. A true lower swap is n≡5 mod6 with F(n)=n+2 and F(n+2)=n. The preceding note proves that every prime factor of such n is an actual twin endpoint (from F²(n)=n). If Ω(n)=3, including multiplicities, the number of lower-sign factors is odd. Three lower-sign factors are impossible since (a+2)(b+2)(c+2)−abc>2, even without any endpoint condition. Thus a three-factor true swap has the genuine form

    n=a(u+2)(v+2),   n+2=(a+2)uv,

where a,u,v are actual lower twin primes, not arbitrary prime labels. Its exact signed exchange equation is

    (u−a)(v−a)=(a+1)².                                    (1)

## 1. Unconditional count O(B^(1/3)) of this entire sector

Let n≤B. The two differences in (1) have the same sign. They cannot both be negative, since then their absolute values are each strictly less than a and their product is less than a²<(a+1)². Hence u,v>a, and

    n=a(u+2)(v+2)>a³,    a≤B^(1/3).

For each a, an ordered positive divisor of (a+1)² uniquely determines the pair (u,v) in (1); allowing both orders only overcounts. Therefore the count is bounded by

    Σ_{a≤B^(1/3), a,a+2 prime} τ((a+1)²).

We can use the primality of the common parameter a as well to get a log-free upper bound. The elementary inequality τ(m²)≤d_3(m) holds prime by prime, since 2k+1≤(k+1)(k+2)/2 for every exponent k≥0. We claim

    Σ_{a≤Y,a,a+2 prime} d_3(a+1) ≪ Y.                       (2)

To prove this, split the sum into usual dyads y/2<a≤y. For each ordered triple factorization of a+1, choose its two smallest factors and denote their product by d, keeping the largest factor k. Then d≤(y+1)^(2/3) and a=d k−1. The choices of the two small factors are bounded by d_2(d), with an absolute permutation factor of 6. Discard their ordering restrictions. Both forms d k−1 and d k+1 must be true primes. At fixed d, their actual variable interval has scale y/d≥c y^(1/3), and outside prime divisors of 2d they have two distinct roots. The standard two-linear-form Selberg upper sieve (as in R09 and R13's prime-form moments) bounds their joint count by

    ≪ y/(d log²y) · F(d),    F(d)=∏_{ell|d,ell prime}(1+C/ell),

with absolute fixed C. The sieve level is a small power of y/d, so log(y/d)≍log y uniformly, and on this dyad both prime values are much larger than all tested primes. The fixed prime 2 and inadmissible residue cases merely affect the upper constant.

The elementary harmonic sum is bounded by

    Σ_{d≤(y+1)^(2/3)} d_2(d)F(d)/d ≪ (log y)².

Indeed enlarge it to the positive Euler series over primes ≤y+1; each local factor is 1+F(ell)Σ_{k≥1}(k+1)/ell^k=1+2/ell+O(1/ell²). Mertens controls the product. Thus the contribution of this dyad to (2) is O(y), and the geometric sum of the dyads proves (2). Taking Y=B^(1/3) gives the claimed actual bound

    #{n≤B: n is a true swap, Ω(n)=3} ≪ B^(1/3).             (3)

This is a count of distinct original integers, and includes repeated endpoints (u=v). It is independent of the finite-twin hypothesis, abc, and unproved simultaneous-prime lower bounds. The prime conditions on u,v and their partners were discarded only for an upper estimate.

For comparison, the earlier general nonterminal true-swap error is O(B exp(−(1/4)√(log B loglog B))). The three-factor population (3) is exponentially smaller on the log B scale: B^(1/3)/(B exp(−(1/4)√(log B loglog B)))→0. Thus even an ideal positive construction confined to this family could not provide the dyadic mass needed to beat that false-error scale. This is a scale obstruction, not a statement that the true three-factor family must be finite unconditionally.

## 2. All parameter choices of (1) are a prescribed small prime tuple

For completeness, the exact positive parameterization explains the issue with standard prime-tuple supplies. Put (u−a)/(a+1)=h/k in lowest terms with positive coprime integers h,k. Equation (1) gives v−a=(a+1)k/h. The integrality of both differences implies h|a+1 and k|a+1, hence a+1=hk t with t a positive integer. The complete family is then

    a+1=hk t,   u+1=h(h+k)t,   v+1=k(h+k)t.                 (4)

Conversely (4) with h,k,t positive and (h,k)=1 gives (1). The lower-prime sign conditions force 6|t: for each prime ell=2,3, at least one of hk, h(h+k), k(h+k) is a unit modulo ell, by coprimality of h,k; each of the three centered quantities must be 0 mod ell. This proof retains the actual lower/upper assignments.

Consequently for fixed h,k, the genuine three-factor swap asks for simultaneous primality of the six SPECIFIED linear forms in t (with t a multiple of 6):

    hk t−1, hk t+1, h(h+k)t−1, h(h+k)t+1,
    k(h+k)t−1, k(h+k)t+1.                                 (5)

If h=k then coprimality forces h=k=1, shortening (5) to the four specified forms t±1 and 2t±1, i.e. the displayed two-twin-pair example of the preceding note. Otherwise the three positive coefficients are different and all six forms are genuinely distinct. These tuples are locally admissible (choosing t divisible by a given prime makes its forms ±1), but admissibility is not a proof that every prescribed form is prime infinitely often.

A bounded-gap/Maynard theorem selects some sufficiently many prime forms from a larger admissible family. It does not select ALL these particular four or six forms, and repeating the source groups cannot trivialize that selection. Ordinary BV and Hughes prime/Cramér comparison concern the specified average/one-site or marked slots, not an unconditional simultaneous lower for these fixed twin pairs. More importantly, even granting every such prescribed prime pattern whenever local conditions permit would not alter the much smaller absolute upper scale (3) for the original swapped integers. One must not relabel the number of possible parameters, the numbers of prime factors across different patterns, or a count with some partners not proven prime, as a count of true swaps of the required size. The known fixed-palette examples remain valid checks, but neither their recurrence nor these linear-form descriptions supplies the missing growing true-cross mass.

Thus this concrete three-factor route cannot cross the proposed log-power or subexponential-error threshold by abundance of its own composite configurations. A new positive method would have to address a different source of genuine swaps (in particular a genuine supply of new actual terminal pairs); none is established by this analysis.
