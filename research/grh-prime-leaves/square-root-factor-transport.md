# Square-root factors on the actual prime sweep

Research branch `research/min-grh-prime-leaves`, following [the strict-record law](prime-sweep-record-law.md), base `01b8203a80f83a4b293e2ba615615b85d12191ef`. 2026-12-01 JST. Paper derivations and finite diagnostics have separate status. The target is Dirichlet GRH implying infinitely many twin primes.

## Exact detector before the final update

Use the fixed-7 seeds of lane X, uniform on the finite set C, with B in [3X/2,2X]. Put M=2X+1, Y=sqrt(M), and let S_y=R_y(B-6), including absorption at 0. For either sign define

    A_e(s) = sum_{Y<p<=M, p prime} 1_{p divides s+e},     e in {-1,+1}.

The argument s is a visited lattice point, 0 <= s <= 2X. At 0 use ordinary divisibility of ±1. Each sum is 0 or 1 because two factors >Y cannot divide a nonzero integer of magnitude <=M; multiplicities above Y are also one. At the end of the Y sweep, either S_Y=0, or both positive neighbors have no factor <=Y. In the latter case each is itself a prime >Y, and the very next chronological label is S_Y-1, a strict new record. Conversely every actual strict record >Y is such a twin-to-zero event. In particular, with G the requested bit, one has pointwise

    G = A_-(S_Y) = A_+(S_Y) = A_-(S_Y) A_+(S_Y).

These equalities involve a frozen endpoint, not the sequential list of fired primes. Under the unrestricted CRT comparison, the expected one-sided frozen count on this band is asymptotic to log 2, while the probability of any two-sided sequential activation tends to 3/4. The former uses the sum of 1/p and the latter the complement of the product of (1-2/p). They need not give the same extrapolation to actual integers. No value for the actual gate is inferred from either.

For any earlier cutoff v, the exact finite identity

    E G = E A_e(S_v) + E sum_{v<q<=Y, q prime} (A_e(S_q)-A_e(S_{q^-}))

holds with no independence assumption, including sweeps that reach zero. The changes are signed and only nonzero on actual stage activations. An estimate of net loss from a positive initial mass, strictly smaller than that mass on an unbounded sequence, would prove the target. In fact any nonempty gate on unbounded X suffices for infinitude, even when its probability tends to zero. The cutoff-dependent endpoint in this telescoping sum is the arithmetic difficulty.
