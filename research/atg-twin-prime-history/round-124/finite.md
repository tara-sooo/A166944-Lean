# Reproducible finite checks

Use Lean 4.33.1 and Python 3.12.16. Run `sh verify.sh` here with [R121](../round-121/README.md), [R122](../round-122/README.md) and [R123](../round-123/README.md) present as siblings. [The driver](verify.sh) compiles the required dependencies in a temporary directory, treats warnings and `hasSorry` as errors and checks five JSON outputs byte for byte. See the [execution log](replay.txt).

| Lean file | Results | Scope |
| --- | ---: | --- |
| [Product.lean](Product.lean) | 6 | Pairing across the product cutoff, telescoping, exponent reserve |
| [Pin.lean](Pin.lean) | 16 | Finite log-coordinate inequalities for five and six slots |
| [Transfer.lean](Transfer.lean) | 9 | Shared triples, possible extensions and payments |
| [Margin.lean](Margin.lean) | 6 | Row maximum, two-edge multiplicity, differences and conditional implications |
| [Rows.lean](Rows.lean) | 4 | Products, integer cutoffs and direct subset sums |

All 41 axiom reports are contained in `propext`, `Classical.choice` and `Quot.sound`. The four theorems on integer data in `Rows.lean` use no axioms. The log-coordinate inequalities in Lean use rational variables, with hypotheses specified in the files. Identifying the coefficients on prime products, the inequalities for real logarithms, the analytic estimates and the asymptotic conclusions are paper arguments.

[geometry.py](geometry.py) enumerates $3^6$ assignments of edges on four slots and $2^{10}$ families of triples on five slots, retaining the incidence constraints. It checks the opposite-pair implications, the counts of two- and three-edge families, the excess of triple incidences and the rational moment identities. See [geometry.json](geometry.json). [product_cost.py](product_cost.py) and [pin_budget.py](pin_budget.py) check the analytic constants by rational bounds and outward rounding. Their results are in [product_cost.json](product_cost.json) and [pin_budget.json](pin_budget.json).

[grid.py](grid.py) checks the coefficient bounds on a separate rational grid by direct enumeration of complementary subsets. Take every partition of 100 into five or six positive parts, divide by 100, then run a second case adding .005 to the least slot and subtracting .005 from each of the next two before sorting. Equal coordinates retain distinct slot indices. There are 76,450 five-slot tests counting both passes, including 11 cases in the exceptional range $t+d>.46$ of the pinned bound. For six slots the code restricts to the pinned cases, 70 tests. These are checks of inequalities in coordinates, with no assertion that the grid points arise from prime factorizations. See [grid.json](grid.json).

## Changes on the two R123 segments

[actual.py](actual.py) uses segmented factorization and exact comparisons of integer products for log signs, enumerating all relevant divisors. The test uses the actual partner on each orientation with squarefree $m$ and $P(y)=1$ or $A(y)>0$. Each range has 131,072 consecutive $n$, with both orientations tested. The table splits the five-factor changes $W\le0<W'$ and counts the six-factor changes $W'\le0<W''$.

| $x$ | Inclusive $n$ range | Five turns | In $\mathcal P$ | Outside, all back to $W''\le0$ | New six turns outside |
| --- | --- | ---: | ---: | ---: | ---: |
| $2^{26}$ | 33554432–33685503 | 768 | 10 | 758 | 13 |
| $2^{44}$ | 17592185913343–17592186044414 | 1044 | 7 | 1037 | 158 |

Only 17 of these 1,812 five-factor changes are in $\mathcal P$. All 1,795 outside changes are offset by $X$. The comparison $W''\le W$ was checked on both possible coefficients on all 4,685 eligible outside five-factor rows. Of the 1,029 eligible outside six-factor rows, 171 turn positive. These are finite checks. The $2^{26}$ segment has $\sigma<.99$ and lies outside the asymptotic sign argument's stated domain. In that segment the code checks the outside comparison and the applicable subset identities directly. The pinned maximum bounds are tested only at $\sigma>.99$.

At $x=2^{44}$ take $m=17592185914401=3\cdot7\cdot17\cdot37\cdot227\cdot5867107$ with $y=m-2=188609\cdot93273311$. The actual partner is $A$. The pair coefficient $Y_A/L=65/2$ takes a positive $W$ to a negative $W'$. The triple coefficient on $A$ is $-300$, making $W''>0$ again. See [actual.json](actual.json) for the complete records. This is why (10) cannot simply be extended to six factors.

## Pinned examples with $x=2^{32}$

All six examples in [the output](actual.json) have $\sigma>.99$ and $X=0$. Primality and partner membership are checked in Python.

* The two cases $m=3446283695,3472750805$ with $y=m+2$ have $f=g=2$. One has a semiprime partner and the other a prime partner. Both turn from positive to negative.
* At $m=5\cdot47\cdot53\cdot59\cdot4703=3455976035$ with $y=m+2=1951\cdot1771387$, the raw and singleton coefficients vanish. The triangle gives $W'=8L A(y)$. Replacing the final slot by 4751 gives $m=3491248595$ with prime $y=m+2$ and $W'=2L$.
* At $m=5\cdot47\cdot53\cdot59\cdot61\cdot79=3541218055$ with $y=m-2=157\cdot22555529$ we have $f=10$ and $g=0$. The payment $Y_A/L=-60$ attains the bound for the increase. The row $m=4086473045$ with prime $y=m+2$ has $Y_P/L=-15$.

The field `pair_A_twice` is twice $Y_A/L$. The field `transfer_P_twice` is twice the triple coefficient on the prime side in units $L$. Fields `old`, `new` and `post` give the signs of $W,W',W''$ for the actual partner.
