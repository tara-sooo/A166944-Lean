# Round 05 · What survives the last trace

2026-12-28. Continued from [eb23a06](https://github.com/tara-sooo/A166944-Lean/commit/eb23a0642eca4cacd26e1fe12d661a873a4f6186) on the history branch. **双子素数予想は未解決のままです。** 以下の漸近評価・同値性・ATG への適用は紙上の議論です。Lean で確認した命題は末尾に列挙しました。A166944 の本体や正準定義には変更を加えていません。

## 素数を識別する最後のトレース

素数 $p\ge5$ に対し、$p\bmod6$ が 5 なら $D(p)=p+2$、1 なら $D(p)=p-2$ とします。$D(p)$ が素数なら停止し、その双子素数の大きい方を葉の色として記録します。合成数なら素因数を重複込みで全部たどります。色ごとの葉数を $\Phi(p)$、その総数を $d(p)$、Round 03 の行列の $j$ 次トレースを $F_j(p)$ とします。

今回の主対象は $(X,2X]$ の **$D(p)$ が合成数の素数だけ** です。合同類も一方に固定できます。

* [最後の1次を残す構成](same-window.md)では、葉数 $d$ と $F_1,\ldots,F_{d-1}$ が一致する集団を作ります。各集団内で $\Phi$ の差が張る空間の次元を求め、その最大値を $R_X$ とします。上側の双子素数 $u\ge7$ が全部で $R$ 個なら十分大きい各区間で $R_X=R-1$、無限個なら $R_X\to\infty$ です。あと1個、$F_d$ まで一致させると元の素数が決まり、差分階数は必ずゼロになります。
* [3個の素数を共有するテンソル](shared-root-tensor.md)では、同じ集団の基準点 $p$ と別々の $q,t$ から作った差を正方形の両対角線に配置します。Eto の preflat の規則を使うと、有限の場合の値は最終的に $4\log(R-1)$、無限なら発散します。係数を変化させても値が変わらないケースも検討しました。多くの根をまとめるだけで未知の色が増えるわけではありません。
* [逆方向の実験](trace-fibres.md)では、すべての色の個数を同一に保ったまま、1次から8次までのトレースのアフィン次元を8にできます。既知の有限個の色で実現できるため、トレースの独立性だけから新たな色の存在を結論することはできません。[補助的な倍率の調整](balancing.md)には、指定した一色の成分だけを差として取り出す方法もあります。

## 2個の素数で試せる条件

[共通因子の消去と近接条件](close-pair.md)で、同じ葉数の $p,q\equiv5\bmod6$ について $p+2=ab,\ q+2=ac,\ a=\gcd(p+2,q+2)>1$ と置きます。共通部分を除いた葉数 $m=d-d(a)$ までトレースが一致することと、$bc$ の全素因数が上側の双子素数であることは同値です。したがって、この一致から $d-1$ 次までの一致も戻せます。

$L=\log X,\ H=\log L$ とします。上の条件を満たす $X<p<q\le2X$ で、さらに

$$
c\le L,\qquad (q-p)/X\le H^{-A}
$$

となる組を、**任意の固定 $A>0$ について、いくらでも大きい $X$ で得る**ことが、双子素数の無限性と同値になります。有限個の色では対数の一次形式の下界がこの近さを妨げます。逆向きでは、十分な色を先に用意してから Maynard の定理を適用します。$A$ の増大に応じて新しい色を仮定せず、この組を構成する部分は未解決です。[近似一致を使う別の条件](close-pair.md#3-a-version-allowing-approximate-traces)も示しました。

## 抽出公式の誤差

[Round 04 の入力の点検](round-04-audit.md)と[しきい値ごとの篩](threshold.md)を分けました。$I=(X/2,X]$、$\pi_2(I)$ は小さい方が $I$ に入る双子素数の組数です。任意の固定 $A>0$、$1\le T\le A L/H$ に対し、紙上の評価は

$$
\#\{p\in I:T_7(p)\le T\}
=2\pi_2(I)+O_A\!\left(\frac{X T}{L^3}\right).
$$

$T=L/H$ で前回と同じ誤差、$T=1$ で $O(X/L^3)$ です。さらに、$D(p)$ の最大素因数も非終端である根に限れば $O_A(X H^C T^2/L^4)$ です。小さい余因子が2回続く場合も親の素数条件を保持し、最後に4本の一次式を同時に篩にかけます。

左辺を $XT/L^3$ に比べて非有界な倍率まで増やす下界は得ていません。しきい値が小さいことと複数の根でトレースが一致することは別の条件です。ATG の評価からその下界が従うという主張もしていません。

## Finite evidence

[replay.py](replay.py) uses the standard library and the preceding round's matrix and sieve routines. [replay.json](replay.json) is the deterministic output. The census constructs 43,388 actual prime trees from 5 through 524,288. Rank columns below use the single lower sign and composite neighbours on $(x/2,x]$. The fibre calculation here fixes degree and **eight** traces, even for degree less than eight.

| $x$ | roots | ordinary rank | largest degree | maximum difference rank at 8 |
| ---: | ---: | ---: | ---: | ---: |
| 8192 | 166 | 32 | 5 | 0 |
| 65536 | 1161 | 140 | 7 | 0 |
| 524288 | 8107 | 645 | 8 | 0 |

The zero ranks are forced by the degree bound on these samples. [Five larger prime roots](shared-root-tensor.md#4-a-finite-witness-and-the-obstruction) have degree 9, zero first eight traces and two disjoint bases after projection to the colours 7 and 61. The replay checks exact matrix powers and all 32 coefficients of two restricted tensors. Among 4,919 pairs tested for the common-factor identity (through 8,192 plus the ten pairs from the five-root witness), 358 matched and all tests agreed in both directions. The replay also checks 186,624 four-form instances, nine actual prime replacements and exact determinant identities. The small index sets in those determinant checks are algebraic tests, with no assertion that Maynard supplies those particular indices.

## Lean scope and reproduction

Use the repository's pinned Lean 4.33.1 and Python 3.10+ from the repository root.

```sh
cd research/atg-twin-prime-history/round-05
sh verify.sh
```

[verify.sh](verify.sh) builds into a temporary directory with `-DwarningAsError=true`, including the previous dependencies, and reproduces both Round 04 and Round 05 JSON outputs via `cmp`. Checked with Lean commit `819816b2e0a3bf405af45ae5c7af2491d8f5bee6`. The inspected `#print axioms` results are grouped here. In this table P means `propext`, Q means `Quot.sound` and C means `Classical.choice`. All namespaces are under `ATG`.

| File and namespace | Checked declarations | Axioms |
| --- | --- | --- |
| [ProfileRank](ProfileRank.lean) | `repeat_history`, `build`, `realize` | none |
| ProfileRank | `repeat_score`, `row_formula`, `difference`, `recovered_pair`, `no_affine_relation` | P, C, Q |
| [TraceCutoff](TraceCutoff.lean) | `recover`, `physical`, `separates`, `last_gap` | P, C, Q |
| [Residual](Residual.lean) | `reduced` | P, Q |
| Residual | `residual_divisors` | P, C, Q |
| [StarSeeds](StarSeeds.lean) | `lift`, `seeds` | P, Q |
| [FiveRoots](FiveRoots.lean) | `make`, `certificate` | P, Q |
| [FourForms](FourForms.lean) | `offset` | P, Q |
| FourForms | `composition`, `four_distinct` | P, C, Q |

The Lean results concern finite lists and scores, the Newton identities with explicit input hypotheses, actual prime and history certificates, and affine determinants. The infinite prime counts, preflat comparisons, spectral tail, general matrix interpretation, and applications of external theorems are paper arguments. The rank criteria are for the eligible-neighbour genealogy, not a formal equivalence for the canonical A166944 recurrence. No novelty or final-solution claim is made.
