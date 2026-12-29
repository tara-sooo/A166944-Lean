# A short Collatz meeting certifies a genuine twin edge, and a fixed four-step translated test is exact

This paper is about the **actual prime children** of the lower orientation of the ATG graph. Suppose p>3 is prime with p=5 mod 6. The right neighbor N=p+2 is coprime to 6. Its prime-child labels are the actual prime divisors q of N. The terminal edge is the case q=N. We do not assume that a terminal occurs arbitrarily high. Write T(n)=n/2 for n even, and T(n)=(3n+1)/2 for n odd. Every T-step is one or two ordinary Collatz steps. A synchronous four-step test means four T-steps on *each* side, not four applications of the unaccelerated map.

Two different reductions below should not be conflated. The unshifted test is necessary only up to a natural-scale *absolute* exceptional bound and sufficient pointwise. A finite family of common translations gives an exact pointwise, and consequently infinitude-level, equivalence requiring neither a density assumption nor GRH. Both tests use genuine prime-child labels as input. They do not construct one passing label at any new height.

## 1. No short meeting at any proper child, without an averaging assumption

More generally, let p+2=sq with p,q,s positive integers and (s,6)=1. If T^i(p)=T^j(q) for some i,j<=h, then

  s=1, or p<=5·18^h.                                                (1)

A length-i word with a odd steps has 2^i T^i(p)=3^a p+B, 0<=B<=3^i-2^i. This follows by appending its actual next step: an even step leaves the offset unchanged, an odd step sends B to 3B+2^i. Let b,C give the analogous data at q and j. A common value forces

  (2^j 3^a s-2^i 3^b)q = 2^(j+1)3^a + 2^i C - 2^j B.

If s is a nontrivial six-unit the coefficient is a nonzero **integer**: equality would make s divide 2^i 3^b. Thus q<=4·6^h. Also T^i(p)>=p/2^i, and T^j(q)+1<=(3/2)^j(q+1). Therefore p<=3^h(q+1)<=5·18^h. This proves (1). In particular this excludes all proper prime children, not just almost all the children in a selected near-full factor construction. No asymptotic independence or primality theorem enters this step. It sharpens the population-specific contrast in R86 section 4 and R89, at a shorter time horizon, by giving a uniform zero, including isolated integer coincidences. The same argument works with the signs changed for the other orientation with the corresponding bounds, but the supplied formalization is stated only for p+2.

For the dyad X<p<=2X take h=floor(c log X) with any fixed 0<c<1/log 18 (natural logs). For large X every real short meeting with any prime child is a true twin. Let W_0(X) count p for which at least one such child meets the parent by time h. If T_2(X) counts actual lower twins, then

  0 <= T_2(X)-W_0(X) <<_c X/(log X)^(5/2).                        (2)

The lower inequality is (1). For the reverse error only, use R86 "True prime tuples and Collatz phase repair" section 2 or the R87 compatible-chart upper on the translation +2: the exceptional set *without a synchronous affine merging certificate by h* is a union of classes mod 2^h with cardinality O(2^h/sqrt(h)). All good classes give genuine equal integer orbit values. The ordinary two-linear-form upper sieve in each such class, uniform at this depth, is O_c(X/[2^h (log X)^2]); alternatively apply R86's ready-made true twin cylinder estimate. This proves (2). Differences within finitely many small exceptions are immaterial. The compatible-chart theorem is the earlier project paper proof, not ordinary Collatz convergence. Its sieve upper does not use GRH. Equation (2) does **not** say that an arbitrary sparse infinite collection of twins contains infinitely many unshifted fast meetings; an absolute error can cover an infinite sparse set.

## 2. One uniformly bounded shared adjustment gives a pointwise exact criterion

There is an elementary, deterministic finite cover not requiring the paper-level repair theorem:

  T^4(16k+8) = 3k+2 = T^4(16k+10)                                   (3)

for every k>=0. Indeed the first four-step path goes through 8k+4,4k+2,2k+1 and the other through 8k+5,12k+8,6k+4. Let t(p) be the unique number between 0 and 15 making p+t(p)=8 mod16. If N is prime, q=N guarantees a four-step meeting of the equally translated starts p+t(p), q+t(p).

Conversely, for any single t with 0<=t<=15, suppose T^4(p+t)=T^4(q+t). Keeping the common translation itself fixed on both trajectories, their two word formulas give

  (3^a s-3^b) q = (3^b-3^a)t + 2·3^a + C-B.                        (4)

Again s>1 makes the integer coefficient nonzero. Here 3^a,3^b<=81 and 0<=B,C<=65; a crude uniform bound is q<=2754. Meanwhile p<=81(q+t+1)<=224370. Therefore, for p>225000 and (p+2,6)=1,

  p+2 is prime
  iff some actual prime child q|p+2 passes T^4(p+t(p))=T^4(q+t(p))
  iff some actual prime child q|p+2 and some t in {0,...,15}
      pass T^4(p+t)=T^4(q+t).                                      (5)

Nothing in the argument requires p to be prime until these input rows are called twin-prime roots. The integer certificate works for any label predicate (the Lean theorem takes an arbitrary predicate on the candidate divisors). On true prime roots the witness that passes must be the neighbor itself. In particular (5) implies the exact logical equivalence

  infinitely many twin primes
    iff for at least one FIXED t in {0,...,15}, infinitely many genuine
    lower-oriented prime-parent/prime-child pairs pass this four-step test.

The quantifier over the finite menu can be moved outside infinitude by finite pigeonhole. There is a precise limitation: for x=16k+r, the difference T^4(x+2)-T^4(x), in the order r=0,...,15, is
```
8k+2, 1, -6k-1, -6k-1, 6k+3, 24k+12, -6k-2, 4,
0, 3, 6k+6, -18k-12, 18k+18, 72k+72, -26k-25, -72k-70.
```
This table follows by four substitutions: on an affine integer Ak+B with even A use (A/2)k+B/2 when B is even, and (3A/2)k+(3B+1)/2 when B is odd. Starting with (16,r) and (16,r+2) always leaves an even A until the last substitution. Consequently, for true terminal pairs, a *specified* t selects exactly the residue p=8-t mod16. The finite detector has zero false positives on the entire prime-child graph, but its sixteen channels do not create sixteen independent chances for prime supply. This is not an implication from the ordinary Collatz conjecture, and it is not an assertion that the right-hand side is easier. A projected graph that includes composite child labels could always choose q=N in (3): **actual prime** labels, and not just arithmetic reachability of the entire neighboring integer, are indispensable.

## 3. Quantitative obstruction on the actual padded Chen population

Here only use the earlier R103 actual positive Chen estimate, with its specified external Dirichlet GRH and standard sieve inputs. Fix one admissible prescribed pad a (a=1 permitted) and the moving exact predecessor factor cells d of R103. Use its positive weights lambda_d for p in [x/2,x-2], p=11 mod12, and define

  M_a = sum_d lambda_d P_d/phi(d) · (1/phi(a)) prod_{r|a}(1-1/r).

Where needed choose the existing fixed cutoff/pad exponents with slack so that ad<=x^theta for some fixed theta<1. The Chen event is that p is a genuine prime and N=p+2 has at most two prime occurrences, all >=x^(1/8). Its non-log-weighted (with the actual lambda_d retained) mass is >>x M_a/(log x)^2. On this **very same** positive population, all but O(x M_a/[(log x)^2 sqrt(h)]) of the weight has T^i(p)=T^i(p+2) for some i<=h, with h=floor(c log x) for sufficiently small fixed c>0. But for every one of its semiprime alternatives neither genuine prime factor of p+2 meets p in this horizon, by (1). The comparable estimate holds for weighted true twins failing the unshifted prime-child test. A twin alternative can have all its mass below the absolute error; no lower on twins is used here.

Proof of the weighted error: let E be the R86/R87 bad set of 2^h residue classes from section 1. Fix d and a compatible residue therein. The forced positive pins p=1 mod da and p=11 mod12 with that residue give one class of modulus comparable to da·2^h. Thus p is a genuine linear form in an integer running through O(Y) consecutive values, Y comparable to x/(da·2^h), of polynomial height with uniform margin. Drop exact higher-valuation tests for this upper. For primes r>=5 away from ad, sieve out the two distinct classes p=0,-2 mod r; this is legitimate up to Z=x^sigma with small fixed 0<sigma<1/8 because p is prime and N is x^(1/8)-rough. For r<=min(x^zeta,Z) not dividing d impose also p != 1 mod r, an actual required part of the exact predecessor profile. These are three distinct classes. Primes dividing da and the fixed primes 2,3 can be omitted. No independence of the prime conditions is assumed.

The ordinary Selberg square on these unions of at most three residue classes gives O(Y prod_{r<=Z}(1-nu(r)/r)), uniformly. To see the margin, use the diagonal square proof in R86 section 1 with R=Y^epsilon_1, epsilon_1 sufficiently small, and take sigma still smaller. CRT rounding is O(R^4(log x)^C). In the reciprocal main-term product supported on r<=Z the average of log of the squarefree index is sum (nu(r)/r)log r<=3 log Z+O(1); choose 3 log Z less than half log R to retain a fixed fraction of the product on indices <=R. Y is uniformly polynomially long, so its rounding term is negligible even relative to any fixed inverse-log power. Mertens gives the two-form product O((log x)^(-2)); removing r|ad changes it by a bounded factor uniformly, since the original selected d primes are >=(log x)^20, pad primes are >=x^tau, and log(ad)=O(log x). For the extra class the ratio of local factors is (r-3)/(r-2), bounded in product by a fixed constant times prod(1-1/(r-1)) on the same unselected range. Extending this product from min(x^zeta,Z) to x^zeta costs only a constant depending on fixed zeta,sigma (Mertens). Because d,a are squarefree and disjoint, the factors (1-1/r) for r|d or r|a in M_a convert 1/phi(da) exactly to 1/(da). This proves, for each bad class and after summing d with its actual weights, O(x M_a/[2^h (log x)^2]). Summing O(2^h/sqrt(h)) classes proves the claimed error. Nonnegative summation over admissible pad families also gives its direct sum-of-weights version; different pad labels are not presumed disjoint. The same bound applies a fortiori to actual twin rows. This argument used only upper sifting of a known rough neighbor, not a lower for simultaneous primality.

Thus under the finite twin hypothesis, for all sufficiently large slabs a positive actual marked population has rapid ordinary meeting with the entire **composite** neighboring integer, and no rapid meeting with any of its true prime children. Unconditionally this is a dichotomy: either the actual twin alternative contributes substantially, or the actual composite-neighbor obstruction does. The finite-cover identity (5) remains exact regardless. No proof of either principal conjecture is claimed.

## Verification boundary

FastPrimeChildJoin.lean contains the actual Collatz map and its words, the unequal-length no-false-positive height test, the four-step residue template and translated converse, the finite cover and its prime-label equivalence. The standard elementary divisor predicate is defined in the source. Lean 4.33.1 (core only) was used with warnings and hasSorry promoted to errors; ten displayed declarations have only standard axioms. The analytical size estimates (2) and section 3, the cited R86/R87 dynamical results and R103 Chen inputs, and the elementary finite-pigeonhole infinitude corollary are paper arguments, not represented as additional Lean theorems.
