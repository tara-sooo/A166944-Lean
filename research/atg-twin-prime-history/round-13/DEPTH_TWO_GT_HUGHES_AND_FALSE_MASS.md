# Sharp false mass and the actual Hughes comparison for the same depth-two predicate

2026-12-28. This is a new positive lower bound on a specified *composite* sector of the actual depth-two population, matched by an elementary upper bound. It also evaluates the genuine presieved comparison's main term, and locates the remaining analytic error. It does not prove new twin primes. The positive lower bound uses Theorem 12 of Scott D. Hughes, [Two-point Chowla and multiplicative functions at shifted primes, arXiv:2612.15815v1](https://arxiv.org/html/2612.15815v1), as an external theorem, subject to its stated literature hypotheses; we do not independently certify that preprint or its Lean proofs. The upper bounds and model evaluation below use classical sieve results only.

Let B→∞, L=log B, H=log L and T=√L (thus log T=H/2). Use the one eligible neighbor D(q)=q−2e(q), e(q)=±1 according to q mod6. Define

    G_T={primes q>T : P^−(D(q))>T},
    g_T(n)=∏_(q^k||n) 1_{q∈G_T},  g_T(1)=1.

This is the completely multiplicative 0/1 function in the question, including at prime powers. The two signs are not independent prime tests. Define, on the SAME dyad,

    A_2(B)=Σ_{B/2<p≤B,p prime,p≡5(6)} g_T(p+2),
    C_2(B)=Σ_{B/2<n≤B,n≡5(6)} g_T(n)g_T(n+2),
    Twins(B)=#{B/2<p≤B:p,p+2 prime}.

For a genuine lower prime p with g_T(p+2)=1, the integer p+2 is T-rough and p>T, so g_T(p)=1 automatically. In particular every A_2 root also appears in C_2. Twins are included in both, and not counted as false cases.

**Results.** Unconditionally,

    0 ≤ A_2(B)−Twins(B) ≤ C_2(B)−Twins(B) ≪ B/(L² log T).       (1)

Using the external Hughes Theorem 12 within its marked-band range, for a fixed integer K≥1 supplied by that theorem,

    #{B/2<p≤B:p actual lower prime,
       p+2 squarefree with exactly K+1 factors, all in G_T}
       ≫ B/(L² log T).                                         (2)

Consequently the false sectors of both A_2 and C_2 have order B/(L²H), conditional only on the stated external Theorem 12 for the lower bound. The positive supply (2) is NOT a twin supply. Moreover for w=L^b with any sufficiently large fixed b (as required by Hughes Theorems 3/7), the actual Cramér-model sum satisfies

    M_T(B;w):=Σ_{B/2<n≤B} Λ_w(n)g_T(n+2)
       ∼ 2 C_twin [li(B)−li(B/2)],                             (3)
    C_twin=∏_{ell>2,ell prime}(1−1/(ell−1)²).

Its composite (n+2) contribution is O(B/(L log T)). Its leading term comes from prime n+2 and the model, not actual primality of n. Theorem 7 applies with F=g_T, δ=0, and gives the comparison error O_η(BL^(−1+η)) with one logarithmic weight. It does NOT make that error o(B/L), which would be needed to transfer the leading term (3). Nothing in its hypotheses or proof gives a one-sided error of a better sign here.

## 1. Full singular-factor average, without losing loglog T

We use the same elementary fixed-dimensional upper sieve as round13/two-generation-archimedean-readout.md and R09 prime-form moments. Write F_u(c)=∏_(ell≤u,ell|c)(1+C/ell), F(c)=F_∞(c), with sufficiently large fixed C. At r in a dyad Z<r≤2Z, Z≥T/2, split e(r) into its two actual signs. Sieve r prime and r−2e(r) rough to min(T,Z^ν) for a small fixed ν>0. If additionally r lies in a reduced class mod d, d≤Z^(1/10), the variable interval has length ≍Z/d≥Z^0.9. The generic roots of the two forms are distinct apart from the fixed primes 2,3; any primes dividing d can remove a restriction or make the class impossible. Thus its actual count is at most

    O( Z F(d)/(d log Z log T) ),                             (4)

uniformly in the class, Z,d. The log of the truncated roughness cutoff is comparable to log T even when Z≈T. A nonreduced class cannot be hit by a prime r>Z if d≤Z^0.1. In particular

    Σ_{r∈G_T,r≤2B} 1/r ≪ H/log T = O(1).                     (5)

Here and below q in a sum over G_T is a genuine prime, and no asymptotic twin theorem is used.

The key sharpened average, valid for every positive integer t (uniformly also in t), is

    Σ_{r∈G_T, Z<r≤2Z} F_T(tr±1)/r ≪ 1/(log Z log T),         (6)

hence the sum of this weight over T<r≤2B is O(1) by dyadic summation. Include a partial dyadic interval by positivity. In contrast to the smaller z in the preceding R13 proof, here the singular-factor product is kept all the way up to T. Expand its full finite squarefree divisor sum, with coefficient c(d)=C^ω(d)/d supported on d|∏_(ell≤T)ell. If d divides tr±1, and there is any solution, r lies in one reduced residue class mod d. For d≤Z^0.1 apply (4) and sum by the convergent product

    Σ_{d squarefree} C^ω(d)F(d)/d² < ∞.

For d>Z^0.1, discard primality and every roughness constraint; that ONE residue class in the actual dyad has at most 2Z/d+1 integer representatives, even if d is huge. Its harmonic upper count is O(1/d+1/Z). The total large-d error is at most

    O( Z^-0.05 Σ_{d squarefree} C^ω(d)/d^(3/2)
       + Z^-1 ∏_{ell≤T}(1+C/ell) )
       = O(Z^-0.05 + (log T)^C/Z),

which is o(1/(log Z log T)) uniformly for Z≥T/2 tending to infinity: log T≲log Z and powers of log Z are absorbed by powers of Z. This proves (6). In particular the potentially enormous divisors do not cause a large progression-rounding error; their positive coefficients sum to a fixed power of log T. Neither a pointwise bound on F_T(tr±1) nor cancellation between its coefficients is assumed. There is no zero argument since r>T.

## 2. Upper bound for all false two-site rows (hence also for actual prime roots)

Take a false row in C_2, and choose a composite member m of (n,n+2). Write m=aq with q its largest prime factor, so a>1, every prime factor of a is in G_T, and q∈G_T. The other member is m+2δ=a q+2δ with δ=+1 or −1. It is not required to be prime. Split q by j≥1,

    B^(1/(j+1))<q≤B^(1/j).

For large B actual composite members here satisfy q≤(B+2)/5<B (in fact a>T), and q>T implies j=O(L/log T). If a is fixed, the q interval is at scale Y=B/a≍q and log Y≫ L/(j+1). Sieve the prime q to a small power Y^ν, sieve q−2e(q) to min(T,Y^ν), and sieve the OTHER member aq+2δ to Y^ν except that primes ell∈G_T need not be excluded there. That last sieve is legitimate because g_T(aq+2δ)=1 forbids every prime ell not in G_T from dividing the integer. The cost of allowing those exceptional primes is bounded absolutely by ∏_{ell∈G_T,ell≤2B}(1+C'/ell)=O(1) from (5). This is the full second prime-like logarithmic saving, despite not demanding primality of the other member.

Generic local roots of the three forms are distinct away from 2,3 and the divisors of a(a+δ e(q)). Indeed a>1 excludes any identical-form case. The loss for divisors of a is absorbed by F(a); a collision with q−2e(q) contributes F_T(a+δ e(q)) because that third form is only tested through T. The uniform three-form Selberg upper sieve therefore bounds this one a, one sign by

    ≪ B(j+1)²/(a L² log T) · F(a) F_T(a+δ e(q)).             (7)

All sieve levels are small powers of the actual q interval length; the log of min(T,Y^ν) is ≍log T as before. Local exceptions at 2,3 cost only an absolute factor. Small prime forms cannot themselves be equal to a sieving prime, since q∼Y and the other actual integer ∼B.

We must not declare F(a)=O(1) pointwise at T=√L. Instead bound its positive harmonic sum jointly with the singular factor. On this band a≥B^(1−1/j)/2 and P^+(a)≤B^(1/j); set s=1−j/(10L). Then a^-1≤O(exp(−(j−1)/10))a^-s. Also r^{j/(10L)}≤exp(1/10) for every allowed prime factor r≤B^(1/j). Peel one r|a, overcounting by all choices of such a prime is legitimate since the summands are positive. Writing a=tr gives F(a)≤F(t)F(r), and F(r)≤1+C/T. By (6), summed over the dyads,

    Σ_{r∈G_T,r≤B^(1/j)} r^-s F(r) F_T(tr±1) ≪ 1,

uniformly in t, since r^-s≤exp(1/10)/r. The remaining t-sum with factor t^-s F(t), over the multiplicative monoid of allowed primes, is at most the Euler product

    ∏_{r∈G_T,r≤B^(1/j)} (1+F(r) r^-s/(1−r^-s)) = O(1),

again by (5) and r>T. Thus summing these positive factors with the original a^-1 preserves the exp(−(j−1)/10) decrease. There is no assumed independence of F(a) and F_T(a±1). Sum (7) over j by the convergent Σ(j+1)² exp(−(j−1)/10), and over the two choices of the composite member and the sign of q. This proves (1). Only an upper bound is needed, so rows with both members composite or repeated factors may be overcounted.

## 3. Evaluate the actual model at this same predicate

Write c_w=∏_{ell≤w}ell/(ell−1)≍log w and Λ_w(n)=c_w 1_{(n,∏_{ell≤w}ell)=1}. Here w=L^b with fixed b>1/2; enlarge b below for the source theorem. For the composite m=n+2 in M_T, the argument of §2 changes ONLY its other-member test: sieve aq−2 to min(w,Y^ν) instead of the non-G_T-prime exclusions through Y^ν. Sieve q prime and q−2e(q) to min(T,Y^ν) as before. Since Y≥T/2 and b is fixed, log w/log min(w,Y^ν)=O_b(1). Upon multiplying by c_w, the three-form bound is

    ≪_b B(j+1)/(a L log T) · F(a) F_T(a−e(q)).

The same positive tilt and (6) give O_b(B/(L log T)) for the entire composite model contribution. This estimate uses a rough model integer, not a hidden extra prime.

If m=q is prime, q>B/2 and the model test Λ_w(q−2)>0 implies q≡1 mod6 (for large B) and q−2 is w-rough. Since w≥T, g_T(q)=1 automatically. The prime-m model sector is exactly

    c_w · #{B/2<q−2≤B: q prime, P^−(q−2)>w}.

On prime inputs q, the usual fundamental lemma of the dimension-one sieve with Bombieri–Vinogradov applies: w is a fixed power of L, the level can be a fixed power of B, so the ratio of log level to log w tends to infinity. The local density at ell>2 is 1−1/(ell−1), with no exclusion at 2. Consequently this prime-m sector is asymptotic to

    c_w [li(B+2)−li(B/2+2)] ∏_{2<ell≤w}(1−1/(ell−1))
       ∼ 2 C_twin [li(B)−li(B/2)].

The composite contribution just proved is o(B/L), hence (3). The finite Euler product computation keeps the factor 2 at ell=2. This derivation is a model asymptotic, not a prime-pair lower bound.

## 4. Hughes Theorems 3 and 7: exact applicability and remaining error

The source [arXiv:2612.15815v1, §1 Theorems 3 and 7](https://arxiv.org/html/2612.15815v1) explicitly allows multiplicative functions depending on the scale. For Theorem 7 set C=1 and use F=g_T. Its condition (1.1) is an interval lower bound for the prime reciprocal sum of a nonnegative multiplicative majorant F, with a fixed constant E_0 and 0≤δ≤C. With δ=0, E_0=0 it holds for this F. By (5) its exponential prime-sum factor is O(1). The theorem therefore gives

    Σ_{B/2<p≤B} (log p)g_T(p+2)
       = M_T(B;w)+O_η(B L^(−1+η))                         (8)

for every fixed 0<η<1/2. We apply the theorem at the two endpoints with the same g_T and same fixed-power w, large enough for the stipulated B_0 and lying in the required range at both endpoints. For a large p≡1 mod6 the shifted p+2 is divisible by 3, so the prime-side support of (8) is exactly A_2. The uniform bounded-function Theorem 3 alone has the weaker error B L^(−1/2+η).

There is no positive fixed δ for F=g_T with fixed E_0, since (1.1) from 2 to B would require a harmonic sum ≳δH−E_0 contrary to (5). If one chooses a larger majorant F and δ≥0 satisfying (1.1), the theorem's displayed error factor is bounded BELOW in size by a constant multiple of B L^(−1+δ/2+η): apply (1.1) to 2<q≤B. This is a lower bound on the size of the *guaranteed upper-error scale* in that theorem, not a lower bound on the actual discrepancy for this specified f. Even allowing δ to vary within [0,C] with fixed E_0 cannot make that displayed estimate o(B/L) for fixed η>0. The constants in the theorem include the fixed parameters (in particular η, C, E_0, affine form/shift), and there is no control allowing η→0 so as to obtain an o(B/L) error. Even an O(B/L) bound with unspecified constant would not imply the strict positive surplus required here.

The source proof matters: in §2, proof of Theorem 7 and estimate (2.6), the part supported on fewer than K marked prime bands is bounded absolutely by the Pollack-type estimate. On the present support the total harmonic weight of allowed band primes is O(1), so the band-avoidance term has no positive fixed density saving. Every actual prime q=n+2 near B in the leading model term of §3 is UNMARKED, since the band primes are all x^o(1). Thus the proof treats the leading model atom in this unmarked remainder, not in its strong marked comparison. It has no one-sided error sign usable to subtract that atom. Proposition 4 of the paper warns about the uniform comparison error in general; we do not claim that its signed counterexample directly applies to this specified nonnegative g_T.

This is the precise remaining comparison gap: (3) is positive at the one-log-weight twin scale, while (8) is insufficient by L^η at every fixed η. A new estimate of smaller absolute error at this particular g_T, or an appropriate strict one-sided version, would transfer a twin-scale lower bound using (1). The marked estimate below works at a different, explicitly composite layer.

## 5. A genuine lower bound in the actual FALSE sector, from all admissible fixed-size band subsets

We now use the same primary source's Theorem 12, which gives a much stronger L1 estimate over the actual cofactors when the input has a specified fixed number of marked slots. Importantly we do NOT choose that number to be 1, and do NOT drop the marking requirement. Set x=B/2, l=log x=L+O(1), choose once fixed c=2, 0<ϑ<1/2 and 0<κ<min(ϑ,(1−2ϑ)/3), and a fixed saving exponent A=3 in Theorem 12. It supplies fixed K=K_0≥1 and a fixed w-exponent requirement. Use its standard bands from §2:

    w_1=l^κ, w_(i+1)=8c w_i,
    P_i={prime r: exp(w_i)<r≤exp(c w_i)},
    N_* maximal with c w_(N_*)≤l^ϑ.

They are disjoint, N_*=Θ(H), and every band prime is larger than exp(l^κ)≫ every fixed power of L. Every product a of one prime from each of K fixed distinct bands is x^o(1), uniformly over all choices. Choose the model cutoff w=l^b with a sufficiently large fixed b meeting both Theorems 12 and 7 and b>1/2. It lies in all their allowed cutoff ranges for large B.

For any K-subset I of these bands, take the exact source family A_I of products of one prime from each. Use the permitted product weights

    ξ(r)=1_{r∈G_T, r≡1(6)},    ξ(a)=∏_(r|a)ξ(r),  a∈A_I.

The weights are at most 1 and may depend on the scale. There is no restriction requiring positive weight on most band primes. The harmonic mass of the good primes in EACH band satisfies uniformly

    V_i^G=Σ_{r∈P_i} ξ(r)/r ≍ 1/log T.                        (9)

For the lower bound in (9), partition the band into full ordinary dyads Z<r≤2Z. On r prime, r≡1 mod6, apply the dimension-one lower sieve to r−2 with roughness T. It is legitimate uniformly through all those dyads: log Z≥l^κ, so T=√L is at most a fixed power of log Z, with exponent depending on κ only. Bombieri–Vinogradov and the fundamental lemma at a small fixed power level of Z give ≫Z/(log Z log T) primes in each full dyad. The sum of 1/log Z over these full dyads is comparable to log c, uniformly for all bands as their log widths tend to infinity. The upper bound follows from (4) with d=1. This proves (9) without requiring actual twins at the band scale.

For fixed a with ξ(a)=1, restrict the cofactor h to a prime q∈G_T, q≡1 mod6, in the actual interval x<a q−2≤2x. Because a≡1 mod6, the model root is lower sign; q also has eligible neighbor q−2. Its scale Z_q=x/a=x^(1−o(1)) is much larger than every band prime. To evaluate a positive lower bound for this one fixed a, sieve on TRUE PRIME q for the two small-cutoff conditions

    P^−(q−2)>T,    P^−(a q−2)>w,

where now both cutoff parameters are fixed powers of L. The local sieve operates on reduced classes of q, already fixed to 1 mod6; at each ell≥5 there are at most two distinct forbidden unit classes, one from each test when relevant. If ell|a there is no forbidden class for the second form; if the roots coincide the lower bound only improves. In fact a's prime factors exceed w in the standard bands. The product of local densities is therefore at least a constant times

    ∏_{5≤ell≤T}(1−2/(ell−1)) · ∏_{T<ell≤w}(1−1/(ell−1))
       ≫ 1/(log T log w),                                   (10)

uniformly in the chosen a. At 2,3 the prescribed q≡1 mod6 and a≡1 mod6 already make both tests pass. The underlying prime interval for q has length comparable to Z_q; CRT moduli d for the sieve are bounded by Z_q^(1/3), and each d has at most 2^ω(d) reduced classes. The fundamental lemma of a dimension-at-most-two sieve gives a uniform relative lower bound, since log(Z_q^(1/3))/log w→∞. To see error uniformity in a, use maximum errors over reduced classes in Bombieri–Vinogradov at this prime scale, not a progression theorem with modulus a: the modulus testing divisibility of a q−2 is a congruence on q modulo d, not a*d. The weighted remainder with 2^ω(d) is harmless by Cauchy from BV with an arbitrarily strong fixed log saving and the elementary Brun–Titchmarsh upper bound E_d≪Z_q/(φ(d)log Z_q), using Σ_{d≤Z_q^(1/3)}4^ω(d)/φ(d)≪(log Z_q)^{O(1)}. The additional fixed modulus6 has no effect on the level. This proves uniformly in a

    Σ_{q prime, q∈G_T,q≡1(6), x<a q−2≤2x} Λ_w(a q−2)
       ≫ x/(a L log T),                                     (11)

by multiplying the lower sieve count with c_w≍log w. It is only a prime q with two SMALL roughness cutoffs, not a claim that a q−2 is already prime.

Use Theorem 12's second L1 estimate, exactly as stated for ν=2, our fixed K-subset I, and the indicated ξ:

    Σ_h |Σ_{a∈A_I,x<ah−2≤2x} ξ(a)(Λ(ah−2)−Λ_w(ah−2))|
       ≪_fixed x l^(−A).

The restriction of h to the actual prime q∈G_T with q≡1 mod6 is allowed by the absolute outer sum. It is an arbitrary restriction of that outer variable, not an extra primality assumption on the bilinear estimate. For the chosen subset, (11) gives the positive model mass ≫ x/(L log T)∏_{i∈I} V_i^G. Now sum this comparison over ALL the K-subsets of the N_* standard bands. Their total harmonic product satisfies, by (9),

    Σ_{|I|=K} ∏_{i∈I} V_i^G ≍ binom(N_*,K)/(log T)^K ≍ 1.      (12)

The constants may depend on the fixed K and band parameters. This sum over I is essential; a single fixed I would lose another H^K in the main term. The sum of the absolute comparison errors is O(x L^(-A) H^K)=o(x/(L log T)) since A=3 is fixed and K is fixed once the source theorem is invoked. Thus the resulting true Λ-weighted total is ≫ x/(L log T).

For uniqueness, in every counted configuration q>x^(1−o(1))>√(2x+2) for all large x, because a is uniformly subpower. It is the unique such large prime divisor of n=p+2, whereas the other K distinct prime factors, one from each selected disjoint band, uniquely determine I and a. Thus a given integer root n−2 occurs at most once over all direct products and all subsets in this summed comparison. This remains true for possible prime powers n−2 selected by Λ. Their contribution is O(√x L²), negligible, since there are O(√x L) prime powers and their weights are ≤O(L). Every remaining output is an actual prime p, lower sign, with p+2 squarefree and exactly K+1 distinct factors all in G_T. Removing its log weight costs at most L. This proves precisely (2), with its stated unique physical roots and not just an incidence sum. Since K≥1 these are all false cases of A_2. They are also false cases of C_2, because p itself is in G_T when its eligible neighbor is T-rough. Nothing here shrinks K to 1 or identifies a twin from this supply.

## 6. Ordinary rough Chen roots do not provide the missing layer

There is a further useful consequence of the positive upper argument on the genuinely rough Chen cohort. Fix any η_0>0 and consider actual lower primes with P^−(p+2)>B^η_0. For a composite accepted p+2, all prime factors used in the peel step of §2 now exceed B^η_0. The dyadic sum in (6) over r≥B^η_0 is O_(η_0)(1/log T), not merely O(1), because the sum of 1/log Z across the interval [B^η_0,2B] is O_(η_0)(1). The rest of the Euler product remains bounded. Thus in this same population

    #{p actual lower prime: p+2 composite, P^−(p+2)>B^η_0,
          g_T(p+2)=1} ≪_(η_0) B/(L² (log T)²).              (13)

This remains true when restricting to the ordinary Chen P_2 cohort (one or two prime factors with fixed-power roughness), including squares. Ordinary rough Chen lower bounds supply a large whole P_2 cohort, not largeness after requiring every prime factor q to have its separately signed D(q) rough to T. In fact (13) quantitatively shows how much of the false Chen cohort can pass this extra condition. If twins were finite, the accepted portion of such a large Chen cohort would be o(B/L²), completely consistent with Chen's ordinary theorem. The marked lower construction in §5 uses K+1 factors and subpower bands, and cannot be interpreted as a positive lower bound for that fixed-power rough Chen cohort. No independence or multiplication of conditional probabilities from Chen is permissible.

**Remaining target.** The exact classical-scale model signal (3) and a matching nonzero but smaller false layer (1),(2) are now separated on the actual depth-two predicate. The missing step is a positive actual A_2 or C_2 lower bound of order B/L², or any lower bound demonstrably exceeding the actual false sector O(B/(L²H)). Neither the presently stated uniform Hughes prime comparison nor ordinary Chen supplies that. This is a specific error and support gap, not a complexity or factor-recovery statement.
