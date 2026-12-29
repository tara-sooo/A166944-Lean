# R57: a conditional O(1) per dyad for the all-place two-composite rank false union

This is the independent auditor's additional Diophantine comparison for the R56 full internal diagonal. It uses the public OpenAI/math #383 integer abc result as an external theorem, not as a locally rebuilt Lean dependency. Its exact integer statement is recorded in the official [scope](https://github.com/openai/math/blob/main/lean/docs/383.md) (blob 334a744541872e4c28e074fb3c2d1cdd132a1112): for every positive real epsilon there is a uniform K_epsilon with c<=K_epsilon rad(abc)^(1+epsilon) for coprime positive integers a+b=c. The project has not independently rebuilt this external proof.

Let C_B be the full internal vector of R56. On a both-composite center n,n+2, equality mod ell, for a prime ell, is equivalent by the integral triangular inverse to every nonterminal raw exponent on both sides being divisible by ell. Both integers are units modulo 6 and coprime. Under a finite actual terminal palette E, put R_E=prod_{q∈E} q. It follows that

    rad(2 n (n+2)) <= 2 R_E (n(n+2))^(1/ell).

Apply the stated integer abc with a=n, b=2, c=n+2 and epsilon=1/4. For every ell>=3, uniformly,

    c <= K_(1/4) (2 R_E)^(5/4) c^(5/6),
    hence c <= K_(1/4)^6 (2 R_E)^(15/2).

All such centers are in one finite set, even when ell varies. Rational-rank false diagonals have zero nonterminal raw exponents and fall in the same bound (or the usual S-unit equation).

For ell=2 write n=s u² and n+2=t v² with coprime squarefree s,t supported on the finite palette E. There are finitely many s,t. If st=1 then s=t=1 and v²−u²=2 is impossible. Otherwise D=st is nonsquare and

    alpha=t v+u sqrt(st),    Norm(alpha)=2t.

In the integral order Z[sqrt(st)] choose an integral Pell unit epsilon_0>1 of norm one. Multiplication by its integer powers and inverses preserves the order and norm. Multiplication of a positive alpha by a suitable epsilon_0^{-k} places it in [1,epsilon_0). Its conjugate is 2t/alpha, so both integral coefficients of the normalized representative are bounded; there are only finitely many representatives. For X<n<=2X, alpha is between two positive constant multiples of sqrt X (s,t fixed), so each resulting geometric unit orbit has O_{s,t}(1) elements in this dyad. Sum the finitely many choices.

Therefore under the finite-palette alternative the **union over all finite places and rational rank of both-composite false diagonals is O_E(1) per dyad**, with the ell>=3 part even absolutely finite under the indicated abc input. For ell=2 alone the Pell bound is per dyad and does not imply only finitely many rows over all scales.

There is also an unconditional-on-palette-size quantitative implication of the same external abc. For any actual both-composite rank-one center at ell>=3, replace R_E by the product of the actual terminal primes dividing n(n+2). The calculation gives this product >> n^(2/15) with absolute fixed constants. The ordinary two-form upper sieve yields sum_{q∈E,q≤Y} log q << Y/log Y. Thus the largest actual terminal factor in such a center is >> log n loglog n for large n. An unbounded sequence of both-composite rank-one centers for ell>=3 would force twin infinitude by this height witness. Neither this positive sequence nor a positive rank excess in R56 is proved here.

Finally the same abc argument cannot be applied to the one-prime-source zero readout to claim an O(1) exceptional count: its other integer is itself prime of radical comparable to X. The required saving of the radical on *both sides* is absent. This is a genuine restriction of the Diophantine comparison.
