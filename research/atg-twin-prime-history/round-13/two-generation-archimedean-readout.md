# An untagged depth-two test and an Archimedean whole-tree moment

At a genuine lower prime p=5 mod 6, use its original tree, whose terminal pairs are (t,t+2). Put b_−(p)=product of the lower labels t, b_+(p)=product of the upper labels t+2, including repetitions. Do not presume b_−(p)≤p (p=23 has b_−=25). Our common Archimedean statistic and scales are
```
W(p)=(1+2/p)b_−(p)/b_+(p),   L=log B, H=log L, T=L^α for any fixed α>0, K=ceil(T L²).
```
Here B/2<p≤B. Integers b_− and b_+ are two evaluations of the *same* leaf list, not two independent samples. The Kth power is an ordinary scalar moment, equivalently a tensor power of two scalar evaluations, not a new application of an adelic comparison axiom.

For a prime q>3 write e(q)=+1 or −1 according as q=1 or 5 mod 6, and D(q)=q−2e(q), its **one** eligible neighbour. For an integer v>1 let P^−(v) denote its least prime divisor. Define
```
G_T={prime q>T : P^−(D(q))>T}.
```
We do not ask whether D(q) itself is prime. Let A_2(B) count the actual lower primes p for which every prime divisor of p+2 belongs to G_T. Denote actual dyadic twin count by T₂(B). Then, without assuming twin-prime infinitude,
```
0 ≤ A_2(B) − T₂(B) ≪_α B/(L² H),                          (1)
0 ≤ Σ_p W(p)^K − T₂(B) ≪_α B/(L² H).                       (2)
```
The input of the first test needs only two arithmetic generations and a polylogarithmic roughness level, not membership in any list of terminal primes. The second uses just the ordinary ratio of the two endpoints of the real leaf list. Both measure the true parent population to absolute o(B/L²), **not** automatically to relative precision. Neither is a lower bound on that population.

## A uniform mixed upper sieve

All sieve bounds below are upper bounds on genuine integer data, not independence assumptions. The elementary Selberg majorant used e.g. in [Round 09](../round-09/repetitions.md) applies when at each prime the number of forbidden residues is at most three. On an interval of length X take a small fixed power X^ν as the sieve range (ν>0 sufficiently small), optionally truncating some of the extra forms at a smaller local level. The Euler product up to this range gives an upper bound to within an absolute constant: in the usual reciprocal sieve denominator, the squarefree weight has expected log modulus at most O(3 log(X^ν)); the standard Selberg cutoff at a larger fixed power retains a positive fraction by Markov. The absolute square-remainder is negligible by taking the cutoff sufficiently small relative to X. Primes 2,3 are harmless and can be omitted. Write F_s(m)=∏_{ell≤s,ell|m}(1+C/ell), F=F_infinity and take C sufficiently large for the upper bounds.

First, on a dyad Z≤r≤2Z, Z≳T, split the sign of r. Sieve r to a small power of Z and its one eligible neighbour to min(T,Z^ν). This gives O(Z/(log Z log T)) elements of G_T, as log min(T,Z^ν) is comparable to log T. Thus Σ_{r∈G_T,r≤2B}1/r≪(1+H)/log T≪1. With d≤T^(1/10), fixing any reduced residue of r modulo d instead gives
```
O(Z F(d)/(d log Z log T)).
```
Apply the same sieve in an interval of length ≍Z/d≥Z^0.8. The local factors differ only at primes dividing 2d; if the neighbour is forced divisible by a prime ≤T, there is no rough solution.

Choose z=T^c with an absolute positive c sufficiently small. The preceding progression bound implies, uniformly for any 1≤t≤2B,
```
Σ_{r∈G_T, r≤2B} F_z(tr±1)/r ≪1.                              (3)
```
To prove it, normalize the positive squarefree divisor expansion of F_z(m) to a probability law. Each prime divisor ell≤z of m is included with probability C/(ell+C); hence E log d ≤ C Σ_{ell≤z} log(ell)/ell ≤ C′ log z, uniformly even in m. Choose c < 1/(25 C′). Markov shows that the terms d≤T^(1/10) carry at least half the full mass, for every input m. Thus twice the positive truncated sum is a pointwise upper bound. The condition tr≡∓1 mod d gives at most one reduced residue. The coefficients are bounded by C^omega(d)/d, and the progressions bound the contribution in a dyad by O(1/(log Z log T)) times the convergent Σ C^omega(d)F(d)/d². Sum the dyads as above. There is no zero argument of F_z since r>T.

## Counting accepted composites

At a false accepted p write n=p+2=aq, q the largest prime factor of n, a>1. Every prime factor of a belongs to G_T. Split q by integers j≥1 with
```
B^(1/(j+1))<q≤B^(1/j).
```
For large B every composite has q≤(B+2)/5<B, so these bands cover it. Fix a and one sign of q. The forms q and aq−2 must be prime, while q−2e(q) is z-rough. The interval in q has length on the scale Y=B/a≍q and log Y≫ L/(j+1). Up to a fixed small power of Y the first two forms have distinct generic roots; below z the third form contributes one further root except at divisors of 2a(a−e(q)). Since c can be chosen smaller than ν/2, we have z≤Y^ν even at Y≈T, the resulting upper bound is
```
≪ B(j+1)^2/(a L² log z) · F(a) F_z(a−e(q)).                   (4)
```
The third form cannot be identical to the prime-output form as a>1. F(a)=O_α(1): all its prime factors exceed T, the reciprocal sum of primes between T and max(T,L) is O_α(1) by Mertens, and factors above L contribute at most O(log a/(L log L)).

The smallness of the largest prime is not paid by applying (4) with one worst j. On band j, a≥B^(1−1/j)/2 and P^+(a)≤B^(1/j). Tilt its harmonic weight by a^(j/(10L)). This costs a factor O(exp(−(j−1)/10)), with j=O(L/log T). Every remaining individual prime has tilt factor ≤exp(1/10). Peel one r|a (overcounting a is legitimate), put t=a/r and apply (3) to the tilted r-sum; its tilt factor is bounded. The rest contributes at most the Euler product over G_T∩[T,B^(1/j)] at 1−j/(10L). It is bounded uniformly since each tilted prime contributes at most exp(1/10)/r and Σ_{G_T}1/r≪1. Thus the sum in a retains the exponential decay in j even with the actual singular factor F_z(a−e(q)). Summing (4) costs O(Σ(j+1)^2 exp(−(j−1)/10))=O(1). This proves the upper bound in (1). A true twin has q=p+2∈G_T, so contributes one.

## The whole-tree Archimedean comparison

At a terminal lower p the only leaf is (p,p+2), hence W(p)=1 exactly. At a false lower p the factorization n=∏_{i=1}^k q_i has k≥2 (with multiplicity). Every prime child has a lower terminal descendant t_i≤q_i: this follows from strict descent at nonterminal steps and the terminal orientation. All leaf ratios (t+2)/t exceed one. Therefore
```
log(b_+/b_−) ≥ Σ_i log(1+2/q_i) ≥ 2log(1+2/sqrt n)>log(1+2/p).
```
For the middle inequality choose any two factors, whose product is ≤n, and use convexity of x↦log(1+2exp(−x)). In particular 0<W(p)<1 on every false row. If any leaf t≤T, the loss is even at least log(1+2/T)−log(1+2/p), so W(p)^K≪exp(−c' L²). If all leaves exceed T, all immediate children q of p are larger than T and their eligible neighbours are T-rough (every prime child of those neighbours has a lower leaf ≤its size; for terminal q the other twin is also >T). Thus every such row is already counted in (1). Summing proves (2).

**What is still missing.** A lower bound for the two-generation survivors or the moment in (2) genuinely larger than the error on arbitrarily high windows implies twin-prime infinitude. The one-generation lower sieve gives many roots with p+2 rough but does not control the arithmetic of q−2e(q) at every prime factor of p+2. Two signs are not freely choosable tests at each q. A product of local probabilities in place of that condition is not a proof. For the equivalent completely multiplicative rule and its symmetric two-point comparison, see [the companion note](positive-two-point-transfer.md).
