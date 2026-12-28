# Finite verification for frequency-type-triangular.md

## Kernel proof

`FrequencyType.lean` imports only `Lean`. It proves the universal finite-list claims used by the paper's same-direction interpolation:

* `same_direction_isolate`: for each position both outside outputs are at most the input, and each outside total equals the input total; both output lists equal the input list.
* `later_is_min`: an earlier frequency at least the later frequency charges the latter, i.e. the minimum.
* `min_exponent_bound`: for any nonnegative frequency n and list of other frequencies of length at most D, the sum of their pairwise minima with n is at most D*n.
* `sorted_exponent_eq`, `sorted_exponent_bound`: the exact prefix/suffix expression (#earlier)*n + sum(later), and its bound when the degree is at least the number of other labels.
* `denominator_residual_nonpositive`: with m−1 other labels the signed exponent 2 Σ min − 2 D n is nonpositive in the integers. All results allow zero frequencies.

Lean 4.33.1, `-DwarningAsError=true -EhasSorry`, exit 0. `#print axioms` reports only `propext, Quot.sound` (the minimum identity only `propext`). No analytic assumptions are imported; the finite kernel does not formalize the geometric/adelic functional statements.

## Independent integer replay

`check_frequency_type.py` uses the six fixed real roots already certified in [Round 09 finite.md](https://github.com/tara-sooo/A166944-Lean/blob/e4f788e/research/atg-twin-prime-history/round-09/finite.md). The script reconstructs only these given shared-pivot triples and their primitive ratio coordinates, not a new prime search. The 20 triples yield 19 actual cells on axes of sizes 8 and 7; one cell has two witnesses. Using Q=6, it checks the ratio spread by integer cross multiplication. For each D pair (7,6), (14,14), (9,8), it checks all length-1, length-2 and length-3 edge types, plus 21 full-support types. There are 1560 types per degree pair: 1559 nonuniform, 1503 with strictly positive frequency-rank gap, 123 distinct horizontal orders and 85 distinct vertical orders. For each type it checks:

* Exact central Bézout/gcd compression with integer quotient recovery, including the common-degree gcd-power identity and original Euclidean norm squared ≥ compressed norm squared.
* The integral linear forms, both same-direction triangular zeros, signed diagonal prefix products, exact frequency exponent and nonpositive residual.
* The full weighted product inequality, including the **nonuniform denominator** factor:

      product c_e^n_e * Q^(2(L1+L2)) * product_(axes i) u_i^(2(D_A-m_A+1)n_i)
          <= product X_e^n_e.

  All operations are on integers, and it checks strict inequality of `product c_e^n_e` and `product X_e^n_e` when L1+L2>0.
* The finite norm inequality `multinomial(N,n) * product X_e^(2n_e) <= (sum X_e^2)^N`, the finite weighted type bound underlying the Gibbs step.
* For the short types, 3078 axis-word checks per degree pair of the equal-index-total projection by direct enumeration. The two independent outer legs use precisely the same condition, which is also universally formalized by the Lean theorem. Full-support types use the general kernel theorem rather than enumerating exponentially many words.

There are 4680 type/degree product checks overall. The deterministic output is `frequency-type-check.json`. These are finite checks of the selected fixture, not a statement of the asymptotic type selection or all-place inequality.

## Replay

With Lean 4.33.1 and Python 3.10+:

```sh
LEAN=/path/to/lean ./verify-frequency-type.sh
```

The shell script runs the Lean kernel, regenerates the exact JSON and compares it byte-for-byte. `frequency-type-verify.txt` is the captured successful replay output from 4.33.1, exit 0. The proof that fixes a geometric type, takes the fixed finite-prime-set limit, and invokes the external adelic comparison remains the paper argument `frequency-type-triangular.md`.
