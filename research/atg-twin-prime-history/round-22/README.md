# Round 22 — actual prime starting states, orbit invariants, and external comparisons

2026-12-28. **[日本語の文献比較・結論（9件）](primary-literature-comparison.md)**. Neither twin-prime infinitude nor Collatz convergence is proved. This is a paper checkpoint, not a new Lean build.

1. [Individual root boundaries](individual-root-boundaries.md): actual conditional mean-square/total-variation estimates, finite-threshold resolution and its obstruction, not just an average entrance law. Includes the critical cutoff `Y=(log X)^(1/2)`.
2. [Boundary pin lifting and Gram eigenvalues](harmonic-pin-lifting-gram.md): rare actual prime progressions recover existing independent hitting profiles; no unbounded new rank follows. The analytic inputs are the shared mean-square result and [the published Dirichlet GRH theorem, formalization #384](https://github.com/openai/math/blob/main/lean/docs/384.md).
3. [Edge algebras, Cesàro and near returns](edge-algebras-and-near-returns.md): true prime edge irreducibility is automatic even with known different harmonic functions; a corrected occupation metric, a fixed-gap bounded-time estimate in the actual Collatz map, and a positive arithmetic-derivative observable with a precise unresolved error.
4. [Arithmetic derivative and signed transport](bradshaw-signed-derivative-transport.md): independent compatible-family count, a soft prime-neighbour filter, and the signed depth law of the actual stopped history.
5. [Lagneau and Julien](lagneau-julien-collatz-audit.md): finite-time constraints, difference between the gap-6 refutation and the gap-2 question, and the missing converse in a Goldbach-radius formulation.
6. [Zaman and Danesh/Bianchetti](EXTERNAL_COLLATZ_TWIN_CRITERIA_AUDIT.md): primary-source identities checked against explicit prime/false cases.

Previous checkpoint: [Round 21](../round-21/README.md). Conditional deductions cite [Hughes's Thm 3/7](https://arxiv.org/html/2612.15815v1); its full proof is not re-established here. The prime harmonic calculation is on the directed, size-biased Markov kernel, not on an undirected edge algebra or a resampled tree.
