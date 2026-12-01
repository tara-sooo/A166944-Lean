# Lane XXXI — zero-trailing physical obstruction with exact prime-like cell marginals

2026-12-02 JST. Continues XXIV and XXX. The authorized five assumptions (Dirichlet GRH, ordinary two-point Chowla, corrected ordinary two-point Elliott, consecutive joint Dickman, Jacobsthal bound) and established Green64 methods remain unchanged. No new conjecture. This is a paper-level obstruction and an exact fixed-gap reduction, not a twin-prime proof. The obstruction concerns a specific generalized operator and coefficient class, not the impossibility of proving twins under the authorized hypotheses.

## 1. Exact physical zero-trailing variant

Reopened the pinned Green64 source at 43f0988e15c2e1b9fb28b931e6fbb0cf9f7a70cc, [marked-correlation.md](https://github.com/inozemtsev/formal-math/blob/43f0988e15c2e1b9fb28b931e6fbb0cf9f7a70cc/proofs/green64/docs/marked-correlation.md), M0–M3, T6–T7, M18a–c, M20; [physical-lift.md](https://github.com/inozemtsev/formal-math/blob/43f0988e15c2e1b9fb28b931e6fbb0cf9f7a70cc/proofs/green64/docs/physical-lift.md), L1–L8. The original carrier has M=J+1 marks per group and is not changed or contradicted.

Consider the hypothetical zero-trailing analogue with M=J, fixed J>=1, the same disjoint prime groups P_g, V_g=sum_{p in P_g}1/p bounded above and below, G=O(log L), min primes >=exp(L^.1), max <=exp(L^.4), L=log X. Keep the shared-coordinate/auxiliary-prime rules of M18b–c (including the auxiliary ban and nonempty freed sets), k=1, zeta=0. Source and target carry J ordered distinct divisors per group. Position interval [X,2X), with the reachable neighborhood if needed. Write m0=prod V_g^-J. Restrict both endpoint tests to positions whose ENTIRE marked part is squarefree with exactly J distinct primes per group; on that sector every state at n has the same unordered full mark product D(n). Write a=n/D(n). This is a natural sector for lifting two bare mark-free prime cores by J common marks, but is not the whole carrier. Any fixed bounded or polynomial-log bounded comparison kernels and polynomially many patterns are allowed in this obstruction; they must not depend on the random core test.

For a raw frame, D_s=D_t=D_f=D, so a'=a+2. In any comparison frame with nonempty freed coordinates, D_s cannot equal D_t: if they are equal, choose a source prime r at a freed coordinate. It divides both positions, but is absent from D_f because source marks are distinct and auxiliaries are banned from both endpoints. Since r>2, this contradicts r|2D_f. If the products differ, then

    D_t (a'-a)=(D_s-D_t)a+2D_f.
    |a'-a| >= X/(D_s D_t)-2D_f/D_t = X^(1-o(1)).       (31.1)

Indeed all three products are exp(O_J(L^.4 log L))=X^o(1). This applies on the whole exact-J squarefree sector, regardless of permutation, character/cell kernel and sign. In particular no comparison connects equal core integers or core integers at gap 2. This is a physical arithmetic distinction, stronger than the abstract M1 full-degree example.

## 2. A real prime-like discrepancy that defeats the proposed saving

Put y=exp(sqrt L), R(a)=1_{lpf(a)>y}, V(y)=prod_{p<=y}(1-1/p). Restrict core tests to the union of complete logarithmic cells of width L^-S meeting [X^.9,3X], with S fixed and sufficiently large; all their integers lie in [X^.89,4X] eventually. This contains every core used in (31.1) and the raw frames. Let P(a)=1_prime(a), and pi_C=(sum_{a in C}P(a))/(sum_{a in C}R(a)) be the **actual** complete-cell prime proxy ratio. On each such cell, under GRH and the dimension-one fundamental lemma, pi_C=(1+o(1))/(V(y)log a) uniformly, and 0<=pi_C<1/2 eventually. Only elementary prime PNT in polynomial-lower cells and rough sieve are needed here. Write B(a)=R(a)pi_C, and take all tests zero outside these cells.

The graph on actual R-rough integers with edges {a,a+2} is a matching plus isolated vertices: any triple a-2,a,a+2 contains a multiple of 3. Independently per component, on a singleton choose it with probability pi_C; on an edge {a,b}, choose only a with probability pi_{C(a)}, only b with probability pi_{C(b)}, otherwise neither. This is feasible because both marginal probabilities are <=1/2. Let Z(a) be the resulting artificial prime indicator and alpha(a)=Z(a)-B(a). Then:

    E alpha(a)=0,
    E alpha(a)alpha(a+2)=-B(a)B(a+2),
    E alpha(a)alpha(b)=0 if a,b belong to distinct components. (31.2)

Z contains no gap-2 pair. The test is real, |alpha|<=1, supported on y-rough cores (hence mark-free and L^B-unit for every fixed B). It has the same one-point expected prime proxy as genuine primes. The artificial designation Z need not agree with primality or multiplicativity.

Use c(n)=1_exact_J_squarefree(n) alpha(n/D(n)) as both position-fibre endpoint coefficients, with raw and comparison matrix defined in section 1. All norms are <=sqrt X X^o(1), and in fact <=sqrt X times a fixed constant for the first dyad and comparable neighborhood: sum_n m0 #lists(n) <= (O(X)+max D) m0 sum_lists 1/D = O(X). This follows by counting multiples of each distinct list product; number of lists and max D are X^o(1). The sup bound is 1.

For each raw distinct ordered list product D, averaging source/target permutations gives exactly one target ordered list per source and permutations, and M-|S_g|=0; both endpoint dampings equal 1 on the restricted sector. The covariance sum is minus the rough two-form main term divided by V(y)^2 L^2. Uniformly in D, the number of a with X<=Da<2X and D(a+2)<2X, R(a)=R(a+2)=1 is

    (1+o(1)) (X/D) V_2(y),
    V_2(y)=(1/2)prod_{3<=p<=y}(1-2/p).

This is the dimension-two fundamental lemma, e.g. sieve level X^.1, with CRT remainder O(1) for every admissible class and y=X^o(1); level can absorb the fixed-dimensional divisor coefficients. Exclusion of the two boundary integers is negligible. Uniform pi_C pi_C'=(1+o(1))/(V(y)^2 L^2) here because log D=o(L). Also V_2(y)/V(y)^2 -> 2C2 where C2=prod_{p>2}(1-1/(p-1)^2). Summing over distinct lists with weight m0 gives

    E <f,A_raw f> = -(2C2+o(1)) X/L^2,
    E <f,A_cmp f> = 0,                                  (31.3)

since m0 sum_lists 1/D =1-o(1) by the original harmonic-law collision bound and (31.1) separates comparison components. The comparison identity holds even with arbitrary fixed signed kernels. Thus a two-sided arbitrary-log saving or a lower bound better than the whole negative main term is false on this sector for generic bounded core discrepancies. The analogous signed-position estimate of M20 with no trailing marks cannot simply be restored by improving the generic moment bound.

## 3. Uniform discrepancy and exact complete-cell normalization, not just mean zero

For any deterministic complex coefficient w(a), |w(a)|<=1, block independence and Hoeffding for real and imaginary parts give

    Pr(|sum w(a)alpha(a)|>X^.6) <=4 exp(-c X^.2).

Each block has at most two vertices and bounded range, there are O(X) blocks. Include every integer interval, every character of modulus <=X^C and the phases exp(2pi i theta a) or a^(it) with |t|<=X^C, for any fixed C. Discretize theta on an X^-4 mesh and t on an X^-(C+4) mesh. All nets have polynomial size, and phase-sum interpolation errors are o(1) by summing the elementary derivative bounds. The union bound gives probability 1-exp(-c' X^.2) for simultaneous absolute X^.6+o(1) cancellation. The same holds for reciprocal weights by Hoeffding directly (sum of squared ranges O(X^-.89)) or just rescaling the weights by X^.89, yielding X^-.29+o(1) uniformly. Thus (30.3) holds by a polynomial margin for arbitrary fixed B; even high-frequency and additive tests of this bounded class do not fix the obstruction.

Include deterministic partitions into X^o(1) actual truncated-history words (as in XXX) by adding each cell indicator to the test family. Sum the separate errors; arbitrary bounded functions of those words retain polynomial savings. This statement concerns deterministic tests independent of the random choices, not arbitrary functions encoding Z itself.

The total physical pairing has absolute size X^(1+o(1)) uniformly in Z: each position has X^o(1) ordered mark states, each row has at most X^o(1) target lists per fixed frame data, auxiliary probability and permutation sums <=1, all remaining factors are at most X^o(1). Thus the contribution of the bad concentration event to the expected pairing is o(X/L^2). There exists a choice satisfying the simultaneous discrepancies and signed pairing <=-(2C2-o(1))X/L^2 (the expectation on the good event has that upper bound).

One can also require EXACT counts equal to actual primes on every complete cell. First delete selections on the O(number of cells) matching edges crossing cell boundaries. Then in each cell remove surplus selections or add a vertex from an unused component until its selected count equals sum P on that cell. For additions keep boundary vertices unused. There are enough unused components, since pi_C=o(1), each component has <=2 vertices, and each cell has X^.89 L^-O(1) rough vertices or more. On the good event the number of changes is <=O(number of cells)(X^.6+O(1))=X^.6+o(1). The repaired Z is still twin-free and its discrepancy has **exact zero cell mean**. It changes the additive weighted tests by <=X^.6+o(1), reciprocal tests by <=X^-.29+o(1). For the physical pairing, each changed core affects only X^o(1) positions and states (all possible distinct mark products), each with row/column absolute mass X^o(1); total change X^.6+o(1)=o(X/L^2). This proves the claimed obstruction even with the exact complete-cell normalization and simultaneous actual-prefix masks.

These are artificial prime-like tests, not a model of all five authorized conjectures on actual multiplicative arithmetic. In particular the random set cannot be substituted for actual primes in the multiplicative identity XXIV (24.3). The obstruction rules out the proposed generic zero-trailing comparison based solely on the stated one-point discrepancies and bounded coefficient assumptions; it is not a logical independence result for the conjectures.

## 4. Exact actual-prime covariance reduction (no Green weight, no pin averaging)

On I=[X,2X), retain y, R, B and use the genuine alpha_P=P-B. Under GRH, the two mixed sums each have asymptotic

    sum_{n,n+2 in I} P(n) B(n+2)
      ~ (X/L) V'_2(y)/(V(y)L) ~ 2C2 X/L^2,
    V'_2(y)=prod_{3<=p<=y}(1-1/(p-1)).

Indeed a prime n (large) is a unit in every small-prime modulus. Sieve out the residue n=-2 mod each odd p<=y by the dimension-one fundamental lemma at level X^eta for fixed sufficiently small eta<1/2. GRH prime AP error O(sqrt X L^2) times the sieve coefficient sum O(X^(eta+o(1))) is negligible; n+2 is already odd. For the reverse orientation use residue +2. The same two-form rough sieve as above gives sum B(n)B(n+2)~2C2 X/L^2. (V'_2/V and V_2/V^2 both tend to 2C2.) The endpoint differences are negligible.

Expanding the product, exactly,

    T(X)=sum_{n,n+2 in I}P(n)P(n+2)
        = sum_{n,n+2 in I}alpha_P(n)alpha_P(n+2)
             +(2C2+o(1))X/L^2.                        (31.4)

Consequently an unbounded sequence with real covariance >=-(2C2-c)X/L^2 for some fixed c>0 proves twin-prime infinitude. This isolates the **actual** unweighted fixed-gap prime discrepancy (no moving p or weighted-product domain). The signed same-band XXIV target can be viewed as a dilated averaged form of this issue, not as a separate source of generic cancellation. The artificial repaired Z gives precisely the full negative main term in (31.4), although it meets all the discrepancy tests in section 3. Therefore even allowing an arbitrary-log gain on all those one-variable tests cannot by itself supply the positive gap.

A concrete next route must use information special to the genuine core factorization, e.g. the joint sign/roughness of actual multiplicative functions in (24.3) at the rare-event scale, or a new arithmetic estimate of the genuine fixed-gap covariance. Ordinary fixed-function Elliott/Chowla without the needed relative/growing-parameter control has not supplied it. The present result prevents spending more effort on a universal zero-trailing M1/M20 generalization with the old generic endpoint assumptions. It does not exclude a theorem restricted to actual prime discrepancies that uses their multiplicative structure. Neither (31.4)'s gap nor the XXVIII ancestry loss gap is proved.

## 5. Audit and scope

[zero-trailing-matching-audit.mjs](https://github.com/tara-sooo/A166944-Lean/blob/d3dcfab29ed4e27afeae8363e94b097dcbd184f4/research/grh-prime-leaves/zero-trailing-matching-audit.mjs), commit d3dcfab29ed4e27afeae8363e94b097dcbd184f4, blob 58ce7a7ff1a0f3f652ba9ab3ed26f50498ee8d60. Executed in chat ECMAScript runtime, not Node/Lean. Finite two-group J=1 carrier, N=1,000,000, primes 5,7,11 and 13,17,19. 13,992 physical positions, 4,449 rough core vertices, 3,204 raw frames, 235 comparison frames; minimum comparison quotient difference 474; exact covariance -1/64 per raw frame and zero per comparison frame with pi=1/8, exhaustive local choices. One deterministic sample selected 558 core vertices with no adjacent selections. Separate exact count repair: 53 cells, 4,497 rough vertices, target 529, 550 initial, 53 additions and 74 removals, 7 boundary edges, final 529, exact each-cell count and no twin. The finite prescribed target in the repair test is floor(rough count/8), not actual prime count; the latter is a paper-level construction at asymptotic pi=o(1). No analytic or Lean verification, no claim of literature novelty. Sieve/GRH inputs are the same Kedlaya GRH AP estimate and Ford dimension-one/two fundamental lemma recorded in the branch README and XXIX/XXX; no new public source search used. Other branches untouched.
