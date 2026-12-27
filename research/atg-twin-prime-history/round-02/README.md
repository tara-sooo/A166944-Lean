# ATG history research: first independent checks (2026-12-27)

Base: `ac1fe6e3c88105112850aedb57e1742155d7f254`. **Twin-prime infinitude is not proved.** The earlier Lean file proves an abstract finite certificate only. A positive instance at every sufficiently large scale, or an appropriate independent arithmetic bound, is missing.

1. [Finite-place square audit](../audit-square-valuation.md) compares *every* admissible local price against a density-weighted average valuation for integer matrices with full square blocks and nonzero coefficients. Local integral invariance must be proved; the trivially valued crossing theorem alone is not enough. Even nonseparable coefficients consisting of distinct primes on the two paths before they meet do not make the adelic product bound stronger than its archimedean cost in this layout. This is **not** a no-go for all ATG tensors, sparse or different geometries. The separately verified [finite replay](../audit-partition-results.json) does not measure the value of an unknown functional.
2. [Three-fire screen](wedge.md) and [fixed branching-tree extension](tree.md) prove upper bounds on actual legal integer firings, not just arbitrary labelled forests. Three close, large, distinct-site firings on good cuts are rare even at the threshold exp(sqrt(log X)); the proof includes genuine repeated-prime cases. The more general rooted-tree result has a separate product range and constants depending on the fixed tree size. Neither estimates how much already-coalesced mass enters a single exceptional firing, and neither is the missing full absorption theorem.
3. To reproduce the exact finite checks (standard library only), run from the repository root:
   ```sh
   python3 -B research/atg-twin-prime-history/audit_partition.py
   python3 -B research/atg-twin-prime-history/round-02/check_wedge.py .
   ```
   The printed JSON is compared with `audit-partition-results.json` and `round-02/wedge-results.json` respectively. Finite checks exercise the arithmetic classification; they cannot prove a sieve estimate at all large scales.

The December ATG preprints and [Eto, arXiv:2612.39031v1](https://arxiv.org/abs/2612.39031) are used for specific stated definitions and theorems, not as assumptions that a proof for this conjecture already exists.
