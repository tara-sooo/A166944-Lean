# Finite checks and their scope

From the repository root with the pinned Lean 4.33.1 on the path and Python 3 (tested on 3.12.16), run

```sh
cd research/atg-twin-prime-history/round-121
sh verify.sh
```

The [driver](verify.sh) creates an empty temporary module directory, compiles the four modules with one job, warnings as errors and the hasSorry diagnostic promoted to an error, then regenerates all three JSON outputs and compares them byte for byte. It uses Lean Std, the Python standard library and ordinary shell tools. No Mathlib build or network call is needed. The recorded version and axiom output are in [replay.txt](replay.txt).

## Kernel checks

There are 27 named `#print axioms` queries. Each returned a subset of `propext`, `Classical.choice` and `Quot.sound`.

| File | Selected theorem names | Exact scope |
| --- | --- | --- |
| [Bands.lean](Bands.lean) | `error`, `shortBound`, `telescope`, `zero` | Alternating prefix error, absolute truncated prefix, ordered product with exact suffix, cancellation under a supplied invariance |
| [Divisors.lean](Divisors.lean) | `pair`, `singleRank`, `matched`, `exchanged` | Subset pairing, exclusion on a growing chain, the two formal log coefficients and the log exchange identity |
| [Phase.lean](Phase.lean) | `factor`, `normProduct`, `margin` | Factorization on rational coordinate pairs, squared norms, a conditional rational inequality |
| [Triples.lean](Triples.lean) | `twoLarge`, `oneLeft`, `nonneg`, `margin` | Exact signs on complementary lists, vanishing for nonempty small lists, a second conditional rational inequality |

The recursive subset sums count slots. Their interpretation as squarefree divisors uses distinct prime factors on paper. Integral thresholds use the floor of the relevant real cutoff. Formal integer log weights record linear coefficients. No computation of real logarithms in Lean is needed for those identities. The rational margins have explicit hypotheses. For the second margin the endpoint constant $1/128$ is used as a budget, with any positive excess tending to zero included in the error. These lemmas do not establish the distribution estimates, Fourier inversion, real integral bounds or any twin-prime lower bound.

## Reproducible computations

* [certify.py](certify.py) → [certify.json](certify.json) checks the elementary sieve constants, geometric series, power-range integral bounds, the 47-factor alternative and its remaining margin. The logarithm upper uses the odd series for twice the inverse hyperbolic tangent after range reduction, with a geometric bound on the remainder. The lower bound on Euler's constant uses $H_{200}-\log(201)$, where $H_{200}$ is the harmonic sum. Exponential uppers include the indicated geometric tail.
* [fourier.py](fourier.py) → [fourier.json](fourier.json) imports the same rational operations and checks the Laplace and cosine bounds, partner sieve multiplier, cutoffs 30 through 34, absolute bound on the surviving terms and the two-large-prime triangle. Displayed upper bounds are rounded up and lower margins down.
* [records.py](records.py) → [records.json](records.json) enumerates actual pairs for the sign tests below. The script checks primality by trial primes through the requisite square root, uses integer powers to compare cutoffs and enumerates every complementary subset for each marked prime.

## Pointwise sign tests

At $x=2^{36}$ the program takes distinct primes in $[3100,4700]$ for degree three and $[89,239]$ for degree five, searching the common interior of the slab. It retains a first match for each orientation and each of two partner types, prime or semiprime with both factors above $x^{.48}$. For example,

| $m$ | Prime factors of $m$ | $y=m+2$ | $U(m)/\log m$ | $U(m)F(y)/\log m$ |
| ---: | --- | ---: | ---: | ---: |
| 34395156137 | 3109, 3119, 3547 | 34395156139 prime | 1 | −1 |
| 36772030409 | 89, 97, 101, 181, 233 | 36772030411 prime | −3 | 3 |
| 39702890681 | 3109, 3187, 4007 | 181759 × 218437 | 1 | 1 |
| 36957833039 | 89, 101, 103, 179, 223 | 182201 × 202841 | −3 | −3 |

All coefficients of the individual $\log\ell$ agree within each example. The signs above therefore follow by exact integer counts. Even a prime partner does not fix the sign of the full term.

The exceptional positive case of [the three-factor argument](triples.md) also occurs. At $x=2^{41}$, $m=3\cdot839999\cdot840523=2118115438431$ has $m+2$ prime. Both larger primes exceed $x^{.48}$. The coefficient list is $(-1,0,0)$, giving $U(m)F(m+2)=+\log 3$. The second orientation is represented by $3\cdot839999\cdot840023$ with its prime neighbor two below. These finite examples test signs on the literal support. They provide no frequency estimate and no onset for any asymptotic assertion.
