# Replaying the finite checks

With Lean 4.33.1 and Python 3.12.16 on the path, run `sh verify.sh` from this directory. Keep [R121](../round-121/README.md) and [R122](../round-122/README.md) as sibling directories. The [driver](verify.sh) builds the needed Lean modules in a temporary directory with warnings and `hasSorry` treated as errors. The Python scripts use the standard library only. The three JSON outputs are checked byte for byte. See the [replay log](replay.txt).

| Lean file | Results | Scope |
| --- | ---: | --- |
| [Four.lean](Four.lean) | 12 | Short-pair geometry and upper inequalities on four log coordinates |
| [ShortTriple.lean](ShortTriple.lean) | 8 | Five and six coordinates without a short triple, and the seven-slot cutoff |
| [Pairs.lean](Pairs.lean) | 11 | Alternating sums, changing the log slot, upper-range multiplicities |
| [Witness.lean](Witness.lean) | 4 | Products, cutoffs and actual subset sums in a five-factor example |
| [Credit.lean](Credit.lean) | 7 | Pinned cofactor inequalities, widths and rounded subtraction |
| [Balance.lean](Balance.lean) | 6 | Signs of the comparison, three implications, obstruction to deletion |

All 48 printed axiom checks are within `propext`, `Classical.choice` and `Quot.sound`. The four witness checks use no axioms. The coordinates in the inequalities are rational variables. Passing to actual prime factors and real logs, prime distribution, the linear and Selberg sieves, the integrals and limits are paper arguments.

[Pair costs](pair_budget.py) reuse the rational R122 kernels with a new smoothing scale, presieve and partner multiplier. [Credit and response](credit.py) use the same lower and upper logarithms, round the strip contributions outwards and check the thresholds. See [pair_budget.json](pair_budget.json) and [credit.json](credit.json).

## Two segments of actual consecutive integers

[The enumeration](pair_records.py) reuses R122's segmented factorization and exact integer comparison of log products. It enumerates complementary subsets directly. An eligible orientation has squarefree $m$ and either a prime $y$ or $A(y)>0$. All primes exceed $x^{1/3650}$ at both scales. All 67,543 eligible orientations passed. The columns for a sign change count only the actual partner. On omitted rows the code tests both potential coefficients.

| $x$ | Inclusive $n$ range | Examined orientations | Eligible | Degree 4 | $W>0$ to $W'\le0$ at 4 | $W\le0$ to $W'>0$ at 5 |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| $2^{26}$ | 33554432–33685503 | 262144 | 40623 | 7035 | 2816 | 768 |
| $2^{44}$ | 17592185913343–17592186044414 | 262144 | 26920 | 6652 | 2438 | 1044 |

The 5,254 positive four-factor rows include 798 R122 triangles. In the two segments the pin in [the lower bound](credit.md) gives 5,217 and 4,284 eligible orientations with $A(y)>0$ respectively. Of those, 4,874 and 4,143 require a full or partial payment in that proof. Those inequalities are checked by integer products. The rest are charged as full losses.

## Examples with different roles

The [records](pair_records.json) store each pair as $[p,q,2\lambda_A,\lambda_P,V_Q]$. Sample signs are for the actual partner type.

* With $x=2^{44}$ take $m=1301\cdot1409\cdot1493\cdot3313=9067123544681$ and $y=m+2=707153\cdot12822011$. No pair is below the lower-range cap. The three upper marks have value 1. They subtract $3L A(y)$, turning a positive $W$ negative.
* With $x=2^{32}$ take $m=3\cdot8999\cdot159017=4292981949$ and $y=m+2=7687\cdot558473$. Here $3\cdot8999=26997$ lies strictly between the integer cutoffs 26987 and 42055. The old entry is zero, the upper mark gives a full unit in $K_4$. Restricting upper marks to two factors above $x^{.18}$ would lose it.
* With $x=2^{26}$ take $m=3\cdot7\cdot107\cdot109\cdot137=33554451$ and $y=m+2=61\cdot550073$. The old coefficient vanishes. The only nonzero pair term has $V_{21}=-2$ because the empty subset and three singletons are admitted. Thus $W'=5L A(y)>0$. [Witness.lean](Witness.lean) checks the arithmetic, with primality checked separately by Python.
* At the same scale $m=33554769=3\cdot23\cdot29\cdot41\cdot409$ has prime $y=m+2$. The old entry is zero and $W'=2L>0$.

The sign reversals show why the new coefficients require fresh bounds. These counts imply no asymptotic frequency.
