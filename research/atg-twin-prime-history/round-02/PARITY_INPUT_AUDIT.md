# What logarithmic Liouville estimates and Chen primes do (and do not) give here

**Status:** arithmetic comparison and elementary deductions. It does not use a theorem about prime pairs on adaptive trajectories. The relevant actual-integer upper and lower bounds are in [the two-legal-edge paper](LEGAL_TWO_EDGE_ENDPOINTS.md).

## 1. The exact signed statistic and a sufficient logarithmic version

On one macroscopic slab of size comparable to `X`, let `W_X(u)` count all marked two-edge histories with the specified origin and intermediate conditions ending at `u` (without its terminal roughness test). The band uniqueness gives a bounded multiplicity. Set `sigma(u)=λ(u-1)λ(u+1)`. At `T=sqrt(X)/10` the two neighbors have at most two prime factors each. Split `W_X(u)1_{p(u)>=T}` into three nonnegative counts: `A` for two primes, `M` for only one prime, `E` for two semiprimes. If `B` is the unsigned count and `C` the sum weighted by `sigma`, then exactly

`B=A+M+E,   C=A-M+E=B-2M,   (B+C)/2=A+E.`

This is valid also with weights `1/u` on the same slab. The legal-edge paper gives `M+E ≪ X/(L⁵ H²)` and `E ≪ X/(L⁶ H²)`. The same sieve without the final large pin gives `sum W_X 1_{p(u)>=y} ≪ X/(L⁴ H²)`, matching its weak-supply lower bound. In particular, if the near-square count had order `X/(L⁴H²)`, **its own normalized Liouville correlation would tend to +1, not 0**. General ambient cancellation is not the sign bias one expects on this selected set.

For a precise averaged test, take integer `w_j` so `X_j=6 floor(w_j²/48)~2^j`, and use origin slabs `[X_j/4,X_j/3]` with the usual harmless endpoint padding or trimming. Let `L_j=log X_j, H_j=log L_j, T_j=sqrt(X_j)/10`. If the following positive quantities are unbounded as `J→∞`, there are infinitely many twins:
$$
\frac{1}{J}\sum_{J<j\leq 2J} L_j^6 H_j^2
\sum_u \frac{W_{X_j}(u)}{u}\,\mathbf{1}_{p(u)\geq T_j}\,\frac{1+\sigma(u)}{2}.
$$
Indeed under finiteness all these exits are false eventually, and the inner positive sum is `O(1/(L_j⁶H_j²))` by the two-semiprime estimate. In fact exceeding the corresponding upper-bound constant by a fixed margin suffices. Equivalently for a broad logarithmic range covering a factor of two in `log X`, the unnormalized sufficient lower order is `ω(1/(L⁵H²))`; the weak-supply harmonic scale there is `Θ(1/(L³H²))`. A zero logarithmic-density statement on the ambient integers is vacuous for this question: even summing the *absolute* weak-supply weights over all geometrically increasing slabs gives a convergent series `Σ_j O(j^(-4)(log j)^(-2))`.

## 2. Tao's actual scope, including a useful case

[Tao, *The logarithmically averaged Chowla and Elliott conjectures for two-point correlations*, Theorems 1.2–1.3, pp. 3–5](https://arxiv.org/pdf/1509.05422#page=5): for a fixed pair of nonproportional affine forms the logarithmically weighted Liouville product over `X/omega<n<=X` is `o(log omega)` as `omega→∞`. The nonasymptotic Elliott version permits varying one-bounded multiplicative functions satisfying its stated nonpretentiousness condition, for a tolerance parameter sufficiently large depending on the desired accuracy **and the forms**. It is not correct to object solely that a cutoff-dependent function varies.

Indeed the purely terminal mask `g_T(n)=λ(n)1_{P⁻(n)>=T}` is multiplicative and vanishes on primes below `T`; for any fixed tolerance, the divergent sum of their reciprocals verifies the required distance from every twist as `T→∞`. Applying the logarithmic result on fixed forms grants an **ambient-scale** upper bound `ε log omega`. It neither normalizes by the sparse rough support nor supplies a positive roughness lower bound. In the paper's proof of Proposition 2.1 the small-absolute-value/support regime is itself handled by an absolute-value estimate. Our actual `W_X` imposes restrictions at the *other shifted centers* `x,a,u-2`. On expanding its pins the base slope is `30qrl >= X^(8δ)`; the sieve introduces further varying moduli. Neither an arbitrary such history weight nor accuracy relative to `1/(L⁵H²)` is part of Theorem 1.3. Our individual cuts have length comparable with `sqrt X`, not the theorem's interval with growing logarithmic span.

**What is genuinely available.** If the entire history filter is frozen at a fixed finite wheel and fixed list of pins and labels, its bounded nonnegative multiplicity `W` is periodic. This includes fixed endpoint presieves. If its period is `m` and mean `d>0`, then
$$
\sum_{X/\omega<u\leq X}\frac{W(u)}{u}\,\mathbf{1}_{\sigma(u)=+1}
=\bigl(d/2+o_W(1)\bigr)\log\omega.
$$
Partition `u=mv+c`; the pair `mv+c-1,mv+c+1` has determinant `2m≠0`. Replace the harmonic denominator by `1/(mv)` at a summable cost and apply Tao for each of the finitely many classes; the unsigned periodic mean is elementary. By a diagonal choice the *relative* conclusion persists for some arbitrarily slowly growing sequence of fixed admissible filters of positive mean on ranges `omega=sqrt X`. This supplies real equal-sign configurations of frozen or slowly evolving descriptions. The scale at which the diagonal becomes valid may depend arbitrarily on the filter and its density: it gives **no polynomial marks, no prescribed `R asymp LH`, and no near-square cutoff**. Equal signs on a weakly presieved pair can come from two composites.

[Pilatté's power-saving improvement](https://arxiv.org/abs/2310.19357) concerns an unweighted shift-one Liouville pair. The [OpenAI ordinary fixed-form result and its exact scope](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/lean/docs/007.md) removes logarithmic averaging for fixed forms, with form-dependent implied constants; it also gives ordinary qualitative cancellation under its uniform nonpretentiousness hypothesis for fixed multiplicative functions. It would in particular allow the same fixed-wheel conclusion on macroscopic ordinary intervals, by subtracting endpoint partial sums. Neither statement gives relative cancellation or a favorable sign surplus on our changing multi-center weight. No claim that those source theorems are logically incapable of any new application is intended.

## 3. What a Chen lower bound supplies

[Green and Tao, *Restriction theory of the Selberg sieve, with applications*, §6, Theorem 6.1 and footnote 3](https://www.numdam.org/article/JTNB_2006__18_1_147_0.pdf#page=20) state a quantitative dyadic Chen lower bound, in their formulation using Iwaniec's notes: at least a constant times `Y/log²Y` primes `p∈(Y/2,Y]` have `p+2` prime or a product of two primes both greater than `p^(3/11)`. They distinguish Chen's original `1/10` cutoff from this version. [Wu's original double-sieve research](https://arxiv.org/pdf/0705.1652#page=4) gives related quantitative `prime + at-most-two` estimates for the fixed shift. We do not treat a Goldbach sum theorem as a shift-two theorem.

For the unmarked centers `u=p+1` this gives actual polynomially rough pairs with one prime side, and `u∈6Z` once the bound excludes 2 and 3 from the neighbors. It is a relevant control population. The theorem does not place these centers inside the above marked incoming histories; the harmonic sizes of the two ambient sets alone give no positive intersection estimate. Its factor threshold is a fixed exponent less than one half, not `sqrt(X)/10`. Most decisively, every **nontwin** Chen pair has exactly one prime side and is counted with `sigma=-1`; even an abundance of marked Chen pairs by itself would give no lower bound whatsoever for `(B+C)/2`. The separate small-power roughness established in the two-edge paper does not assert a prime side or sign control.

## 4. A deterministic limit of the both-semiprime alternatives (no parity average)

There is an elementary complementary conclusion at a much narrower top threshold. For any fixed `0<c<sqrt 2`, all sufficiently large lattice centers `u` satisfying
$$
p(u)\geq\sqrt{u+1}-c(u+1)^{1/4},\qquad \sigma(u)=+1
$$
are genuine twins. To see it let `m=sqrt(u+1)`. All factors of either neighbor are at least `m-c sqrt(m)`, so a composite neighbor has exactly two odd factors. If both are composite write `u±1=s_±²-d_±²`, their integer half-sum and half-difference coordinates. The larger factor is at most `m²/(m-c sqrt m)=m+c sqrt m+O_c(1)`, hence `d_±²≤(c²+o(1))m`. The two squares `s_±²` are at distance at most `2+(c²+o(1))m`, but if distinct they are at distance at least `(2-o(1))m`. Thus the midpoints coincide and the two squares `d_±²` would differ by 2, impossible modulo 4. Distinct Liouville signs characterize the remaining mixed prime/semiprime possibility. This is a deterministic zero-false band of width on the order of `u^(1/4)` in the factor cutoff; **nothing here proves there are such sign-positive readouts on unbounded scales**.

## 5. Finite checks, independent of the asymptotics

`verify_legal_endpoints.py` generates marked histories from the three small CRT pins and checks them back against the original integer moves and factor counts. It also enumerates the local two-variable forbidden areas in the modular hyperbola argument. The practical `y=120,R=9` knobs are not used to estimate an asymptotic constant. At `w=200011`: 29 histories, 29 disjoint, near-root five twin and four mixed. At `w=600011`: 254 histories, 229 distinct roots, 229 distinct endpoints, all 229 greedily disjoint; the near-root **history** classifications were 36 twin, 25 mixed, 2 both-semiprime. For example `u=11414478630` occurs with a genuine marked two-edge prefix and same Liouville signs although its neighbors are both semiprimes. Both runs also agreed with enumeration on 450 finite-field local area checks. These computations test translations, signs, and feasibility; they do not supply cancellation, an unbounded witness, or a verification of the sieve's asymptotics.

