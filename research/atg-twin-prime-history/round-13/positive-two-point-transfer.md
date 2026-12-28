# A two-point test on all integers, and its one-sided comparison threshold

Let L=log B, H=log L; fix 0<α<1 (for example α=1/2), T=L^α. Take B sufficiently large. At a prime q>3, set e(q)=1 for q=1 (mod 6), −1 for q=5 (mod 6), and D(q)=q−2e(q). Write P_T for the product of the primes at most T. On integers coprime to 6 put

```
Γ(n) = n ∏_{q^k ∥ n} D(q)^k,          g_T(n)=1_{gcd(Γ(n),6P_T)=1}.
```

Set g_T(n)=0 on nonunits. This is one nonnegative completely multiplicative function: at q>3 its value is 1 precisely if both q and D(q) are T-rough. Its **prime values** are given by residue classes modulo the single predetermined M=6P_T, with log M=O(T)=o(log B). Its values at composites do not in general depend only on n mod M. There is no need to tell the function whether a neighbour is prime or whether any label belongs to a preselected twin list. Since D(q)≤(7/5)q, log Γ(n)≤2 log n+Ω(n)log(7/5)=O(log n). These are integer size and congruence statements.

## 1. Both primality labels can be removed

Write I=(B/2,B] and let T₂(B) be the number of actual twin pairs (p,p+2) with p∈I, p=5 (mod 6). Unconditionally,

```
0 ≤ Σ_{n∈I, n=5 (6)} g_T(n)g_T(n+2) − T₂(B) ≪_α B/(L² H).        (1)
```

Every true pair is counted. If an accepted pair is not twin, one of the two integers is composite. Write that side as aq, with q its largest prime factor and a>1. Both q and every prime factor of a belong to G_T={prime r:g_T(r)=1}. The other integer aq+2 or aq−2 must avoid **every** prime ℓ not in G_T, even though we do not require it to be prime. In the three-form upper sieve of [the companion proof](two-generation-archimedean-readout.md#counting-accepted-composites), keep the same range, Y≈B/a≈q: sieve q up to Y^ν, D(q) up to z=T^c, and aq±2 up to Y^ν except at ℓ∈G_T. Dropping one forbidden residue at such ℓ>T costs at most ∏_{ℓ∈G_T, ℓ≤2B}(1+C/ℓ)=O_α(1), by the proved harmonic bound. There is no independence assumption about the two integers. The exceptional local factors divide 2a(a±e(q)), with a±e(q) nonzero. The interval, weighted divisor truncation at d≤T^(1/10), smallest cutoff, and largest-factor bands are otherwise unchanged, for either sign. Both choices of composite side together give the stated bound. This proves (1) by an upper sieve rather than by treating g_T on n and n+2 as independent.

## 2. A measured positive comparison term (model, not true primes)

Take w=L^A for fixed A≥α and Λ_w(m)=1_{gcd(m,P_w)=1}∏_{ℓ≤w}(1−1/ℓ)^(−1). Put C₂=∏_{ℓ>2}(1−1/(ℓ−1)²). There is an unconditional asymptotic for the following sum over actual integers with precisely the same prime rule on the neighbour:

```
Σ_{m∈I, m=5 (6)} Λ_w(m) g_T(m+2) = (C₂+o_{A,α}(1)) B/L.          (2)
```

For m+2=q prime in the required class 1 mod 6, Λ_w(m)>0 already forces D(q)=m to be T-rough. Count these actual primes q in I+2 with q−2 w-rough. On q=1 mod 6 the sieve density is ∏_{5≤ℓ≤w}(1−1/(ℓ−1)); the Bombieri–Vinogradov theorem and the dimension-one fundamental lemma give relative error o(1), since log(B^c)/log w→∞ for any fixed 0<c<1/2. Equivalently one may use upper and lower Brun truncations of order C log log B: their maximal modulus is exp(O_A((log log B)²)), and the unweighted remainder at each squarefree modulus concerns a single class 2 mod d, 1 mod 6. Applying ordinary Bombieri–Vinogradov to the distinct 6d gives absolute O_A'(B/L^A') for any fixed A'. The main density for q=1 mod 6 contributes 1/2; multiplying the sieve factors by Λ_w's normalization contributes 3∏_{5≤ℓ≤w}(1−1/(ℓ−1)²), so the total factor tends to 2C₂. The interval has length B/2, not B. This is the main term in (2).

For m+2=aq composite as before, m=aq−2 now need only be w-rough. Sieve q to Y^ν, m to min(w,Y^ν), D(q) to z. The normalization is O(log w), and log w/log min(w,Y^ν)=O_{A,α}(1) uniformly since Y≳T. The dyadic factor (j+1)²/L² becomes (j+1)/L. The identical positive harmonic sum over a therefore bounds the entire composite contribution by O_{A,α}(B/(L H)). The local factors here do not involve the unknown distribution of twins.

## 3. The measured deficit that is not established

Use Λ(m) for the von Mangoldt function. On this dyadic shell log m=L+O(1), prime powers of exponent ≥2 contribute O(B^{1/2}L²), and the composite-neighbour estimate in [the companion proof](two-generation-archimedean-readout.md) applies to true prime m. Thus

```
Σ_{m∈I, m=5 (6)} Λ(m)g_T(m+2) = L·T₂(B) + O_α(B/(L H)).           (3)
```

Here we used the elementary upper twin sieve T₂≪B/L². In (2) and (3) the congruence is also automatic for any term with (m,6)=1 and g_T(m+2) nonzero. Consequently it suffices that for some fixed ε>0 on arbitrarily high dyads the signed deficit on this single predetermined family obey

```
Σ_{m∈I, m=5 (6)} (Λ_w(m)−Λ(m)) g_T(m+2) ≤ (1−ε) C₂ B/L.         (4)
```

This is a sufficient, quantitative lower-density route, not an equivalence with the bare assertion of infinitely many twins. For the printed [Hughes Theorem 7](https://arxiv.org/html/2612.15815v1), take F=g_T, C=1, δ=0 in (1.1); its prime harmonic sum is O_α(1). On a dyadic interval the printed log-weighted error is O_{η,α}(B L^{−1+η}) for each fixed η>0 and its choice of the fixed sieve exponent. A differing endpoint can be treated with the same parameter using the interval form of the proof; in any case even this target bound is too large. Fixed δ>0 with (1.1) uniformly for these majorants is impossible by their bounded total prime harmonic sum. No uniform η→0 result, numerical constant below C₂, or sign is supplied by that theorem. The individual eligible-neighbour congruences or a product of independent marginal means do not prove (4). The unproved matter is at the true, coupled inputs n and n+2, not in the evaluation of the main term of (2).


## 4. A control explaining why the sign of (4) matters

The [matching composite lower bound](DEPTH_TWO_GT_HUGHES_AND_FALSE_MASS.md), using Hughes Theorem 12, is attained on actual prime inputs, all with a composite neighbour, at T=√L. Here is also a control that does **not** use that preprint. Define g° by deleting the true upper twins (prime q with q−2 prime) from the allowed prime values of g_T and extending completely multiplicatively. Then the two-point count for g° is at most the composite bound in (1); it contains no true pair. Yet its Cramér-model main term in (2) stays exactly the same to relative o(1). On the prime-neighbour portion the deletion removes at most O(B/L²) upper twins, each weighted by at most O(log w)=O(H). The entire composite-neighbour portion of the original model is O(B/(L H)). Both are o(B/L). Similarly every bounded prime harmonic test changes by at most Σ_{q>T, q upper twin}1/q ≪1/log T by the elementary twin upper sieve. The modified g° **does not satisfy the original exact prime congruence rule**. This does not disprove a more precise comparison for g_T; it explains why the comparison must use that exact structure rather than only its known first-order model or bounded harmonic data.
