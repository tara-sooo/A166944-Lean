# One genuine physical table, three fixed sites, one finite-place pressure

This is an **exact measurement and reduction**, not a new lower bound establishing unbounded terminal supply. The nontrivial prime-distribution input is the true-content law in [the accompanying fibre paper, (1a)](true-residual-fibre-transfer.md). The local tensor calculation uses only the scalar, wire, tensor-product, direct-sum, and local-map laws of [Eto, definitions and asymptotic comparisons](https://arxiv.org/html/2612.39031v1); it does not assume an inequality just because a table has been given the name “tensor”.

Put Q=6^n, h=Q², B=2^h, L=log B and H=log L. Let N be the number of actual primes p in (B/2,B] congruent to 23 modulo 30. Thus N~B/(16L). At the *same p* set D_p=min(E(p),Y), with Y=floor(B^σ), 0<σ<5/12. E(p) is the actual common divisor content of the two entries p+2 and M(p). The single tag Y is an explicit overflow cell; there is no assumption that Y divides p+2. At the three real sites 0,1/2,1 use the integer tensor
```
T_B = sum_p 2^floor(log_2(B/D_p)) e_p ⊗ e_p ⊗ e_(D_p).         (1)
```
The dyadic weights in (1) are inserted, not fortuitous original 2-divisibilities of a history matrix. They depend only on the physical scale and each row's content, **not on any multiplicity of a fibre or on a chosen catalogue of twins**. The start is never resampled. Let P denote any admissible 2-adic local prefunctional at λ=1/2.

## I. Price and a construction using two literal marginal tables

Let n_D be the number of p with D_p=D. A D-block is a wire of size n_D between 0 and 1/2, tensored with the fixed unit vector at 1 and multiplied by the displayed dyadic scalar. It has price (log n_D)/2 − floor(log₂(B/D)) (log 2)/2. Distinct D-blocks have disjoint labels on each active leg, including the two p legs; the width of all three sites is 1. Hence
```
exp P(T_B) = sum_(D:n_D>0) sqrt(n_D / 2^floor(log_2(B/D))).     (2)
```
In particular the formula applies to the finite-place evaluator itself, not just to an upper bound by the global product formula.

The tag need not be furnished as the answer to a palette-membership test. For each of the *same actual rows* use the two integer incidence vectors with components 1_(a|p+2) and 1_(a|M(p)) for 1≤a≤B+2. Keep p copied at the first two sites in both tables. Tensor the two tables and at the first two sites project equal p,p' onto p and unequal pairs to zero. At the last site keep equal divisor indices and kill the others. These are integral local maps. The resulting last component in row p is sum_(a|E(p)) e_a. On that single site the ordinary divisibility zeta matrix on 1,...,B+2 is unitriangular over the integers, with integral Möbius inverse. It sends e_E to this vector. Applying its inverse, then the cap map e_E→e_min(E,Y) and the fixed dyadic diagonal, produces (1). No high-prime place chooses a different physical p. The Möbius step preserves every finite-place price; the equality projections, cap and dyadic map are **one-way**. This construction alone gives no reverse lower bound on (1) from the prices of the individual input tables. Nor are Archimedean costs of an inverse diagram declared free.

There is also a two-way exact comparison for the *joint* common-divisor signals below the cap, with overflow as a sentinel: compare [the simultaneous type-slice proof](common-divisor-incidence.md). This does not invert the map that first enforces matching rows and divisor indices on the two independent marginal tables.

## II. The finite-palette benchmark and arbitrary sparse infinity

Let W_B = sqrt(B/N) exp P(T_B). If the complete set of true upper twins has finite size R, then
```
W_B ~ [2(sqrt(2)−1)/log 2] · (σL)^R /(R! product_(q upper) log q).    (3)
```
There are at least the 102 certified upper primes. If instead the true set is infinite, W_B/L^a tends to infinity for **every** fixed real a, even if its counting exponent is zero. Thus, in the extended sense,
```
P(T_B)/log log B → R−1/2  (R finite),   or +infinity (R infinite).       (4)
```
The prime place, λ, real sites and code for the weights in this test stay fixed. One must still prove a lower bound with unbounded coefficient to infer infinitely many twins. The proven lower from the existing 102-colour certificate has only the fixed coefficient 101.5 in (4).

Proof. With μ_D=n_D/N, each term in W_B is sqrt(D μ_D) times 2^({log₂(B/D)}/2), in [1,sqrt(2)]. At a nonoverflow D in a fixed complete palette, [Round 11, (4)](../round-11/one-root-content.md) gives D μ_D = 1+o(1) uniformly whenever D uses all R primes, and O_R(1) uniformly otherwise. Nonoverflow values on the coordinate faces number O_R((1+L)^(R−1)). The overflow term is at most sqrt(2Y Pr(E≥Y))=O_R((1+L)^((R−1)/2)), using the capped-tail estimate there and the possible single boundary value. The leading labels therefore range over the full-dimensional lattice simplex with sum a_q log q < log Y. It has volume asymptotic (σL)^R/(R! product log q).

Since B is a power of two, the rounding factor is f(−log₂ D), f(x)=2^({x}/2). Translation of the exponent simplex by any one basis vector changes only O_R((1+L)^(R−1)) points. For every nonzero integer k, the normalized exponential sum for k log₂ D therefore equals its multiple by exp(2π i k log₂ q) plus o(1); this multiplier is not one for an odd prime q. Weyl's criterion and the Riemann integrability of f give the exact average ∫₀¹2^(t/2)dt=2(sqrt(2)−1)/log 2. This proves (3). If the palette is infinite take arbitrarily many *fixed* true colours before taking B to infinity. Uniform (1a) gives D μ_D bounded below by a positive constant for every product of these colours below the cap: the infinite exclusion product is positive by the convergent Brun reciprocal sum. These are distinct **full** D values, not projected labels merged into overflow. Counting their simplex proves (4).

## III. Power scale

Let κ=limsup_x log(1+#upper primes through x)/log x. Then
```
limsup_n P(T_B)/L = σ κ.                                          (5)
```
Every nonoverflow label is upper-supported. For such D≤B^σ, Brun–Titchmarsh on modulus 30D gives D μ_D ≪_σ D/φ(D)≪1 since every prime of D belongs to the set with convergent reciprocal sum. For every s>κ there are O_s(Y^s) supported D≤Y by the convergent Euler product; if κ=1 the trivial count suffices. The overflow contribution is at most sqrt(2V_σ), whose upper exponent is σκ/2 by [Round 11, (6)](../round-11/one-root-content.md). For κ>0 use the [already established growing smooth squarefree products](../round-11/one-root-content.md) below B^(σ−ε), omitting the one exceptional prime and using the uniform (1a). There are at least B^((σ−ε)(κ−o_ε(1))) in the limiting-exponent argument (take the fixed smoothness exponent sufficiently large and then let all margins go to zero). Each gives a normalized contribution bounded below: the PNT is needed for actual primes, not just possible labels. This proves (5), with (3) or the fixed-colour lower giving the zero-exponent case. The logarithm of sqrt(B/N) is O(H), irrelevant here.

**What a proof still needs.** Part I makes the local functional an honest fixed readout of the physical table, not a source of independent prime truth. The known direct-sum formula and the finite-colour asymptotic are compatible. The upper palette can grow only through additional exact tags in these rows. No inequality has been established that forces P(T_B) beyond every constant multiple of H, or that bounds the cost of reversing the equal-index projections just from the two marginal tables. A finite or extremely accurate approximate trace is not the missing lower bound; see [the simultaneous congruence control](physical-pivot-recovery.md).


**Check against the actual adelic bound.** At the other finite primes all inserted scalars are units. The trivial scalar evaluator gives H₀(T)=log(sum_D sqrt(n_D)), and the λ-normalized loss at 2 is at most log(max_D c_D)≤L. In contrast, the actual coefficient norm has log at least log c₁ + (log n₁)/2 = L + (log N)/2 + O(1); the positive density of exact E=1 follows from (1a) and the convergent reciprocal sum. Thus the raw adelic height inequality leaves slack of order L even for this exact local readout. It supplies no independent lower bound forcing the price in (4) to grow.
