# What four-factor removal costs, and why dropping everything fails

Use the [R120 identity](../round-120/asymmetric-semiprime-matching-and-largest-factor-removal.md), [R122 (12)](../round-122/ledger.md) and the [new pair marks](pair-signs.md). All sums over $(m,y)$ take both orientations of $n,n+2$ on $x/2\le n\le x-2$. The two-log sums $Q_{PP}, Q_{AA}$ and the twin count $N_2$ count each physical pair once. Put $L=\log x$, $H=\Pi_2 x/L$, $M=H/L$, $\beta=2(1-\log(33/16))>.552162321546$. Then
$$
       2N_2/M\ \ge\ Q_{PP}/H=\beta+Q_{AA}/H-R/H+o(1).
$$

## 1. The old positive four-factor sum

Let $D_4^+$ be the sum of $\max(W,0)$ on degree four in $\mathcal D$ with the R122 singleton marks already subtracted. Write $Y_{i:j}$ for the sum of the new $Y$ on $\mathcal D$ through degrees $i$ to $j$. We have $Y\ge0$ through degree four, $W-Y\le0$ there, so
$$
       D_4^+ +Y_{5:J} \ \le\ Y_{1:J}.
$$
This bounds the old positive four-factor mass together with a *signed* higher-degree sum. It includes the R122 triangle on both actual partner types. The pair-only column below bounds $\limsup |Y_{1:J}|/H$ by the full rough sum and its omitted tail. A large four-factor mass forces a compensating negative higher-degree pair sum. Subtracting that negative sum can increase the new upper.

## 2. Full accounting

Use the original $R_J$ and the singleton sum $Z_J$ on $\mathcal D$ through degree $J$. Let $C_J$ be the restricted R122 sum and $S_J$ the [new restricted sum](pair-signs.md). Write $K_4$ for minus the sum of $W'=W-Y$ through degree four, and $K_{5:J}$ for minus the sum on the discarded degrees-five-through-$J$ rows. All these restrictions are on $\mathcal D$. Put $K_J^{\rm all}=K_4+K_{5:J}$, both parts nonnegative. The exact equations are
$$
 \begin{aligned}
 R_J-Z_J &= C_J-G_J,\qquad G_J\ge0,\\
 C_J-Y_{1:J} &= S_J-G'_J,\qquad G'_J\ge0,\\
 G_J+G'_J &= K_J^{\rm all},\\
 R-S_J+K_J^{\rm all} &= (R-R_J)+Z_J+Y_{1:J}.                  \tag{9}
 \end{aligned}
$$
For the second line, put zero on every previously discarded row before subtracting $Y$. Through degree four this new discarded value is nonpositive by $Y\ge0$ and $W'\le0$. Above degree four $Y=0$ on previously discarded rows, and the additional removal has $W'\le0$.

The [short-modulus and tail estimates](bounds.md) give the following limsup bounds. The column $e_J$ bounds $\lvert R-S_J+K_J^{\rm all}\rvert/H$. All entries use exact fractions before outward rounding. The small-factor terms together cost at most $.001680595451$ and repeated primes cost zero in this normalization. See [pair_budget.json](pair_budget.json).

| $J$ | Original tail | Singleton tail | Pair tail | Pair-only with small factors | $e_J$ |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 34 | .000088208436 | .004511803370 | .282977179409 | .284504993454 | .289257786664 |
| 36 | .000004884765 | .000255888177 | .016600434922 | .018128248968 | .018541803314 |
| 37 | .000001141353 | .000059934384 | .003923328901 | .005451142947 | .005665000088 |
| 38 | .000000268025 | .000014005347 | .000918884451 | .002446698497 | .002613753272 |
| 39 | .000000063708 | .000003289653 | .000214742866 | .001742556912 | .001898691676 |

One cannot use the error for the old $R_{34}$ or $C_{34}$ after changing the coefficient.

## 3. An obstruction on the actual rows

In one orientation with $g=P$ the [prime-only upper](response.md) has multiplier 4. Since $\sum P(m)\sim x/(2L)$, this gives $\limsup N_2/M\le4$, hence $\limsup Q_{PP}/H\le8$. The independent [pinned cofactor lower](credit.md) gives $\liminf K_4/H>8.15$ even counting just its $A$ partners. Consequently for $J=37,38,39$, by (9),
$$
 \liminf\frac{S_J-Q_{AA}}H
 \ \ge\ \beta+\liminf\frac{K_4}H-8-e_J
 \ >\ .69 .                                                   \tag{10}
$$
The same bound still holds upon subtracting $K_{5:J}$ on the left. In particular **$S_J\le .54H$ fails for all sufficiently large slabs**, even if $Q_{AA}$ is first deducted. This conclusion concerns the specific pair weights of this round. It does not decide the R122 singleton-only test, the uncorrected sum, or the infinitude of twins.

## 4. Tests that remain open

It is enough to retain the actual favorable terms. Define
$$
             T_J=S_J-K_J^{\rm all}-Q_{AA}.
$$
Each row below is a separate unproved hypothesis on an unbounded sequence of slabs. The consequent count holds for sufficiently large members of that sequence.

| Hypothesis | Consequence |
| --- | --- |
| $T_{37}\le .54H$ | $N_2\ge .0031 M$ |
| $T_{38}\le .54H$ | $N_2\ge .0045 M$ |
| $T_{39}\le .54H$ | $N_2\ge .005 M$ |

Indeed $2N_2/M\ge\beta-e_J-T_J/H-o(1)$. For each $J$ the **stronger** test $S_J\le8.69H$ also suffices by (6), since $Q_{AA},K_{5:J}\ge0$. In between, $S_J-K_4\le .54H$ suffices. The new numerical threshold does not by itself decrease the analytic difficulty. The lower (10) explains why sign removal alone cannot supply the required upper.

The [new estimate below 3.381](response.md) concerns $R_{34}/H$. Even a perfect nonnegative upper on $Q_{AA}$ cannot drive that argument below the bare term by dropping $Q_{PP}$. The next comparison should estimate $S_J$ against the **same** discarded terms. In particular the [five-factor sign changes](finite.md) recommend grouping those rows with the terms they compensate before applying a positive majorant.

[Balance.lean](Balance.lean) checks the finite algebra and rational implications with slack for limits. Prime distribution and all limit estimates in this note are paper arguments.
