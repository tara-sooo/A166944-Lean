# Round 06 · 同じ差216を、有限素点と実数でどう区別するか

2026-12-28。履歴ブランチの [6b85e31](https://github.com/tara-sooo/A166944-Lean/commit/6b85e312b0935bc688feb46c75a891e9c164d92e) から継続しました。**双子素数予想の証明は未完成です。** 今回は、2個の素数の差に関する局所評価を計算し、異なる比の個数から終端色の総数を回復する紙上の議論を得ました。漸近評価と Lean で確認した有限部分は分けて示します。

## 1. 同じ有限素点の評価を持つ2例

$p<q$ はともに $5\bmod 6$ の素数で、$p+2,q+2$ は合成数とします。$a=\gcd(p+2,q+2)$ で割り、$p+2=ab,\ q+2=ac$ と書きます。下の2例では、どちらも $c-b=216=2^3 3^3$ で、実数としても $216(c-b)\le b$ です。

| $(p,q)$ | $a$ | $(b,c)$ | 最初に異なるトレース | $M(q)/M(p)$ |
| --- | ---: | --- | ---: | --- |
| $(1206323,1211723)$ | 25 | $(48253,48469)$ | 4次 | $48469/48253$ |
| $(9950063,9951143)$ | 5 | $(1990013,1990229)$ | 3次 | $1$ |

$M(p)$ は履歴の終端に現れる双子素数の上側を重複込みで掛けた整数です。行列から $M(p)=p/\det(I-H_p)$ で求められます。最初の例では共通部分を取り除くと、両側とも上側の素数だけが残ります。2番目では両方に非終端の素因数があり、最終的な葉の色と個数は完全に一致します。

[有限素点の比較](comparison.md)で用いた2行2列の行列に対しては、この2例はすべての有限素点で同じ値を持ちます。[1例目の検証](Pair216.lean)と[2例目の検証](Truncated216.lean)には、素数性、実際の履歴、分母を払った行列のべき乗が含まれます。

## 2. 何を数えるか

$Q=6^n,\ h=Q^2$ とします。正の既約分数 $v/u$ に対し、条件を次のように固定します。

$$
v\le 2^h,\qquad Q\mid v-u,\qquad 0<Q(v-u)\le u .
$$

有限素点2と3で同時に1に近く、実数でも $1<v/u\le1+1/Q$ です。$(X,2X]$ 内の上記の素数対から得る **異なる既約分数** を数えます。同じ比が何組の素数から得られても1回です。

| 個数 | 使う比 | 追加条件 |
| --- | --- | --- |
| $N_n(X)$ | $c/b$ | $a>1$、同じ葉数 $d$、共通部分を除いた葉数 $d-d(a)$ までトレース一致 |
| $E_n^{=}(X)$ | $M(q)/M(p)$ | 同じ葉数 |
| $E_n(X)$ | $M(q)/M(p)$ | なし |

最後の2行は、比を約分してから上の条件を課します。常に $N_n\le E_n^{=}\le E_n$ です。

[7・13・19だけで検査できる無限個の段階](area.md)を $n\in\mathcal G$ とします。$2^h\le\log X$ として、上側の双子素数 $u\ge7$ の総数が有限の $R$ 個なら、この段階に沿って

$$
N_n(X)\asymp E_n^{=}(X)\asymp h^{R-3},
\qquad E_n(X)\asymp h^{R-2}
$$

となります。定数は実際の色の集合に依存します。上側の双子素数が無限個なら、3種類の個数はすべて、任意の固定べき $h^A$ を最終的に超えます。全段階を使う場合は、$\log(1+E_n)/\log h$ の下極限が有限の場合に $R-2$、無限の場合に $+\infty$ です。

**残る問題**は、増え続ける終端色を先に仮定せず、検査済みの段階でこの商が非有界になることを示すことです。固定した色のリストから下界を作る方法だけでは、そのリストに対応する固定べきまでです。小さな区間で大きな個数が観測されたことも、この下界を保証しません。

## 3. 証明の構成

1. [比の個数と実素数への移行](ratio-count.md)。有限個の上側の素数の積を、実数の対数区間と法 $Q$ の剰余で分類します。Maynard の定理でどの2本の一次式が素数になっても、元の比の有界なべきが得られるようにします。
2. [局所的な面積の制約](area.md)。7、13、19以外の指数を固定して、2次元の整数ベクトルを得ます。合同条件から $Q\mid12\Delta$、実数側から $|\Delta|\le96Q$ が、所定の2本との行列式について成立します。隣り合う段階を比較すると、独立な2本を持つ段階が無限にあります。
3. [ATG の局所評価](comparison.md)。Eto の有限素点の規則を使い、2点に置いた行列の値を Smith 標準形から計算します。尺度をゼロに近づけたときの欠損率に行列式の付値が現れます。固定した尺度での欠損は飽和するので、深い整除性をそのまま比例加算することはできません。
4. [トレースを途中で打ち切る場合](truncation.md)。共通部分を除いた葉数 $m$ がいくらでも大きい場合にも、最後の $\lceil\log h\rceil$ 次を除くと、葉の色別個数が全く同じ素数対から少なくとも $2^{h/5}$ 種類の比を作れるという紙上の構成です。最後の1次を除く場合に同じ漸近的主張はしていません。
5. [行列式から得る比](envelopes.md)。$M(q)/M(p)$ を約分して数えることで、4の構成が作る比1を除外します。葉数やトレースの一致を要求しない場合の指数も求めます。

## 4. 有限検査

$(65536,131072]$ の対象素数2,198個、計2,414,503組の比較です。$N_n$ は行列多項式による直接判定と、上側の素因数だけを使う除数列挙で、各比の出現回数まで一致しました。

| $Q$ | $N_n$ | $E_n^{=}$ | $E_n$ |
| ---: | ---: | ---: | ---: |
| 6 | 801 | 12715 | 31953 |
| 36 | 22 | 390 | 983 |
| 216 | 0 | 7 | 14 |
| 1296 | 0 | 0 | 0 |

これらの $X$ は漸近的な下界で使う $2^h\le\log X$ を満たしません。[再現結果](replay.json)には別の3区間での $N_n$、2例の行列計算、最初の24段階の独立なベクトルも収録しました。対数の判定は有理数の上下界で行っています。

## Lean scope and reproduction

Use the repository's pinned Lean 4.33.1 and Python 3.10+ with the standard library. From the repository root run

```sh
cd research/atg-twin-prime-history/round-06
sh verify.sh
```

[verify.sh](verify.sh) rebuilds the needed dependencies and seven new Lean files in a temporary directory with `-DwarningAsError=true`. It runs [replay.py](replay.py) and compares its JSON output byte for byte. Tested with Lean commit `819816b2e0a3bf405af45ae5c7af2491d8f5bee6`. Inspected `#print axioms` outputs are grouped below. P denotes `propext`, C denotes `Classical.choice` and Q denotes `Quot.sound`. Namespaces start with `ATG`.

| File | Declarations | Axioms |
| --- | --- | --- |
| [AnchorOrder](AnchorOrder.lean) | `cycle` | P |
| AnchorOrder | `descend` | P, Q |
| AnchorOrder | `two`, `three`, `mixed` | P, C, Q |
| [LocalArea](LocalArea.lean) | `add`, `scale` | P, Q |
| LocalArea | `horizontal`, `mixed_area`, `separation` | P, C, Q |
| [Packing](Packing.lean) | `exact_coord`, `bounded`, `reconstruct`, `capacity` | P, C, Q |
| [Overlaps](Overlaps.lean) | `line`, `cofinal` | P, C, Q |
| [PowerPairs](PowerPairs.lean) | `residue` | P |
| PowerPairs | `split`, `actual`, `proper_factors` | P, Q |
| [Pair216](Pair216.lean) | `common`, `make`, `left`, `right` | P, Q |
| Pair216 | `contacts` | P |
| Pair216 | `first_three`, `fourth` | none |
| [Truncated216](Truncated216.lean) | `primes`, `histories` | P, Q |
| Truncated216 | `contacts`, `truncated` | none |

The general matrix interpretation, real strip estimates, construction of overlap points, comparison of tensor functionals and prime-cluster estimates are paper arguments. The Lean results cover the algebraic and logical implications with their stated inputs, plus the two prime certificates. No change is made to the canonical A166944 target.
