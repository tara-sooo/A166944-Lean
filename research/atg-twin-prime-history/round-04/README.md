# Round 04 · Prime populations for the seven traces

2026-12-27. Continued from [37f9711](https://github.com/tara-sooo/A166944-Lean/commit/37f9711c86bd486d4e05f04608a22b4e474ca270) on the designated history branch. **Twin-prime infinitude is still unproved here.** This round supplies paper arguments, four small Lean modules and an exact finite replay. There is no change to the canonical A166944 theorem.

## 今回の到達点

前回の [7次までのトレース](../round-03/seven-traces.md) を $F=T_7$ とします。$L=\log X$、$H=\log L$ とします。

1. [通常の素数での分布](normal-order.md)を調べました。Hughes のシフト素数に関するプレプリントの定理3を使うと、ほとんどすべての素数で $F(p)/\log p$ は一定の正の値 $c_F$ に近づく、という紙上の議論が得られます。双子素数が有限という仮定は使いません。
2. [双子素数を含まない集団の下界](cohorts.md)を得ました。例えば $X<p\le2X$ で $p+2$ を $7^{\lfloor(2/5)\log_7 X\rfloor}$ の倍数に固定し、$p\equiv5\bmod6$ とすると、$F(p)/\log p$ が通常の $3/5$ に近づく素数が $\gg X^{3/5}/\log X$ 個得られます。一般に $0<\theta<5/12$ で、比率 $1-\theta$、個数の指数 $1-\theta$ という下界です。比率をゼロに近づけるところまでは届きません。
3. [全素数での重み付き評価](moving-weight.md)では、十分大きい固定定数 $b$ に対して次の式を導きました。$\pi_2(I)$ は小さい方の素数が区間 $I$ に入る双子素数の組数です。

$$
\sum_{X/2<p\le X}\exp\!\left(-b\frac{H}{L}T_7(p)\right)
=2\pi_2((X/2,X])+O\!\left(\frac{X}{L^2 H}\right).
$$

同じ式が $T_7$ を履歴の起点の和 $S$ または $\log(M(p)/p)$ に替えても、それぞれ十分大きい定数で成立するという議論です。要点は [余因子を動かしたときの高次モーメント](sieve-moments.md) と、小さい余因子が出たときに元の素数条件を保持したまま隣の数をもう一段分解することです。

**残る問題**は、この大きい $b$ で左辺が $X/(L^2H)$ を無限に大きい倍率で超えるスケールを作ることです。$T_7(p)\le L/H$ の個数について同じ下界が出ても十分です。小さい $b$ で通常の素数から得られる下界には、双子素数以外の寄与が含まれます。定数の範囲をそろえた比較は [§6](moving-weight.md#6-the-remaining-gap-with-constants-kept-in-the-same-regime) にあります。

前回の「$T_7=o(\log X)$ の素数が $X^{1-o(1)}$ 個」という別の十分条件も残ります。今回は個数の対数因子まで評価する代わりに、より具体的なしきい値を使っています。

## What the tensor retains

For any prescribed finite cluster size there are many actual primes with a common cofactor, common upper-leaf multiset, the same dimension and identical first seven cyclic contractions. Their eighth traces and determinant defects can be separated by order $\log\log x$ in the parameter scale. This uses the growing coefficients allowed in Maynard's Theorem 3.4. **Equality does not imply smallness** of the shared traces. See [the construction and its restrictions](cohorts.md#3-exact-equality-in-arbitrarily-large-prime-clusters).

The concrete example has upper leaves $7,7,7,7,7,7,7,7,181$ in each tree. The same normalized matrix construction gives

| Root | Eligible neighbour | Traces 1–7 | Trace 8 |
| --- | --- | --- | --- |
| 1043428979 | $181\cdot 7^8$ | all zero | 0 |
| 1043428621 | $181\cdot (7^8-2)$ | all zero | $16/5764801$ |

Both roots are prime. Neither belongs to a twin pair. The previous inverse-square obstruction continues to apply at their equal dimension.

## Evidence boundary and replay

* [ActualPair.lean](ActualPair.lean) builds both histories from the earlier actual eight-leaf tree and verifies the primalities and the composite neighbours by kernel reduction and elementary arguments.
* [PairTraces.lean](PairTraces.lean) verifies the full product recursion for two explicit matrices after clearing the common denominator 1267, and the trace values through order nine. The correspondence of these entries with the general tree construction follows from the displayed diagonal and closure formulas of Round 03.
* [CyclicJets.lean](CyclicJets.lean) proves the first differing coefficient rule for rational sequences satisfying Newton's recursion. [LiftForms.lean](LiftForms.lean) checks the two-level determinant tests, including the necessity of excluding even multipliers in the unrestricted family.
* [replay.py](replay.py) reproduces [replay.json](replay.json) with integer and rational arithmetic. It builds 82023 actual trees through $2^{20}$ plus three larger examples. For primes up to 4096, all generated trees with at least eight leaves and the three examples, it compares direct matrix powers to the coefficient recursion. The finite 491520 cross tests are an additional diagnostic.
* The normal order, moving exponent, sieve estimates, progressions and prime cluster counts are **paper arguments** using the references in the individual notes. They have not been checked in Lean or independently reviewed. In particular the numerical replay does not test their asymptotics.

From the repository root, use the pinned Lean 4.33.1 and Python 3.10+ with the standard library.

```sh
set -e
cd research/atg-twin-prime-history/round-04
out=$(mktemp -d)
export LEAN_PATH="$out"
lean --version
(cd ../round-02 && lean -DwarningAsError=true -o "$out/PrimeHistoryEnvelope.olean" PrimeHistoryEnvelope.lean)
(cd ../round-03 && lean -DwarningAsError=true -o "$out/EightLeaves.olean" EightLeaves.lean)
lean -DwarningAsError=true -o "$out/ActualPair.olean" ActualPair.lean
lean -DwarningAsError=true PairTraces.lean
lean -DwarningAsError=true LiftForms.lean
lean -DwarningAsError=true CyclicJets.lean
python3 replay.py > "$out/replay.json"
cmp replay.json "$out/replay.json"
```

Checked on Lean 4.33.1 (819816b2e0a3bf405af45ae5c7af2491d8f5bee6). The following are the inspected `#print axioms` outputs by group.

| Namespace | Theorems | Axioms |
| --- | --- | --- |
| `ATG.ActualPair` | `prime_p`, `prime_q`, `same_leaves` | `propext`, `Quot.sound` |
| `ATG.ActualPair` | `composite_neighbors`, `seven_zero`, `eight_and_nine`, `actual_gap` | none |
| `ATG.ActualPair` | `matrix_product` | `propext`, `Classical.choice`, `Quot.sound` |
| `ATG.LiftForms` | `example_collision` | none |
| `ATG.LiftForms` | `composition`, `distinct_at_one_multiplier`, `same_level`, `cross_iff`, `odd_cross` | `propext`, `Classical.choice`, `Quot.sound` |
| `ATG.CyclicJets` | `lower_congr`, `first_difference`, `trace_congr`, `eighth_gap` | `propext`, `Classical.choice`, `Quot.sound` |
