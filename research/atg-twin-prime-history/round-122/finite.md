# Reproduction and finite evidence

From a checkout with this directory and its R121 sibling, use Lean 4.33.1 and Python 3 (tested on 3.12.16).

```sh
cd research/atg-twin-prime-history/round-122
sh verify.sh
```

The [driver](verify.sh) sets a fresh temporary module path, rebuilds the three R121 dependencies, checks the four new modules with one job and errors on warnings and hasSorry, and regenerates both JSON files for byte comparison. Only Lean Std, the Python standard library and shell tools are needed. [replay.txt](replay.txt) includes versions and 29 current `#print axioms` queries. Each returned a subset of `propext`, `Classical.choice` and `Quot.sound`.

| File | Queries | Content |
| --- | ---: | --- |
| [Marked.lean](Marked.lean) | 10 | Subset sums with an extra mark, vanishing, three- and four-slot formulas, integer thresholds |
| [Signs.lean](Signs.lean) | 9 | Sign inequalities under the indicated graph counts and weights |
| [Pivot.lean](Pivot.lean) | 4 | Complementation of alternating sums and change of distinguished slot in rational coordinates |
| [Ledger.lean](Ledger.lean) | 6 | Symmetric weight inequality, exact accounting and conditional margins |

The interpretation as squarefree divisors, graph classification on actual integers, analytic estimates and twin-prime lower bound are outside the kernel checks.

[budget.py](budget.py) uses [R121's arithmetic](../round-121/certify.py) and [Fourier checks](../round-121/fourier.py), and computes lower logarithms by range reduction and the first 24 positive terms for twice the inverse hyperbolic tangent. [Bounds](budget.json) are rounded outward. A negative margin means that cutoff does not suffice at the indicated target.

[records.py](records.py) factors every integer in two segments by a segmented sieve through the square root of the largest element. It tests both orientations with squarefree $m$ and actual prime or weighted semiprime $y$. Every prime at these scales exceeds $x^{1/3650}$. It enumerates all complementary divisor subsets and compares log-linear expressions by integer products. Semiprime weights on their support are strictly positive. No rounding of logarithms enters the sign checks.

| $x$ | Inclusive $n$ range | Orientations examined | Eligible | Positive original triples with $A$ | Four-factor (7) with $A$ / $P$ |
| --- | --- | ---: | ---: | ---: | ---: |
| $2^{26}$ | 33554432–33685503 | 262144 | 40623 | 2171 | 33 / 14 |
| $2^{44}$ | 17592185913343–17592186044414 | 262144 | 26920 | 1274 | 553 / 198 |

All 67,543 eligible orientations passed. The script also refactors the two [R121 prime-partner triples](../round-121/records.json) at $x=2^{41}$. Both old $+\log 3$ contributions become zero. Examples from the [records](records.json) illustrate the change.

* At $x=2^{26}$, $m=33554491=43\cdot281\cdot2777$ has $y=m-2=3389\cdot9901$. The original coefficient on $A(y)$ is $\log m$. Two marks make it $\log m-2L<0$.
* At $x=2^{44}$, $m=17592185913771=3\cdot7\cdot125707\cdot6664093$ has $y=m-2$ prime. The mark on 3 gives $-1$, so the corrected contribution is $+\log(3\cdot6664093)$.
* At that scale $m=17592185913531=3\cdot769\cdot1511\cdot5046703$ has $y=m-2=184057\cdot95580097$. This triangle contributes $(3L-\log5046703)A(y)>0$.

The output contains both signs for both partner types above degree four. The segments test both slab endpoints and the cofactor-dependent cutoff. The counts provide no frequency estimate.
