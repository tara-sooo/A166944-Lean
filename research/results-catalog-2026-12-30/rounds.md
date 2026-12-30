# ATGの各ラウンドから原本を開く

R02–R150はすべて[R150固定版](https://github.com/tara-sooo/A166944-Lean/tree/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history)に残る各ラウンドのREADMEを直接開く。タイトルは原文のまま。ファイル数はそのラウンドのディレクトリ配下の現存ファイルで、結果・定理の個数ではない。

**R01には `round-01/` ディレクトリがない。** ここでは[当時の固定コミット](https://github.com/tara-sooo/A166944-Lean/commit/ac1fe6e3c88105112850aedb57e1742155d7f254)で確認した [Packets.lean](https://github.com/tara-sooo/A166944-Lean/blob/ac1fe6e3c88105112850aedb57e1742155d7f254/research/atg-twin-prime-history/Packets.lean)、[有限データ](https://github.com/tara-sooo/A166944-Lean/blob/ac1fe6e3c88105112850aedb57e1742155d7f254/research/atg-twin-prime-history/results.json)、[照合コード](https://github.com/tara-sooo/A166944-Lean/blob/ac1fe6e3c88105112850aedb57e1742155d7f254/research/atg-twin-prime-history/verify.py) を案内する。R150時点で研究ディレクトリ直下に残る22ファイルには後から加わったものもあり、R01の成果数とはしない。

詳しい経緯は[転機別の案内](atg-reading-guide.md)、最終判定は[R150](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-150/README.md)へ。

## R02–R25

| 回 | 原本の表題 | ファイル | うち .lean |
|:--|:--|--:|--:|
| R02 | [ATG history research: first independent checks (2026-12-27)](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-02/README.md) | 188 | 10 |
| R03 | [Round 03 · Signed transfer and seven traces](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-03/README.md) | 9 | 2 |
| R04 | [Round 04 · Prime populations for the seven traces](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-04/README.md) | 11 | 4 |
| R05 | [Round 05 · What survives the last trace](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-05/README.md) | 17 | 6 |
| R06 | [Round 06 · 同じ差216を、有限素点と実数でどう区別するか](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-06/README.md) | 16 | 7 |
| R07 | [Round 07 · 素数4個の行列式と、同じ比が現れる回数](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-07/README.md) | 15 | 6 |
| R08 | [Round 08 · 異なる比を持つ4素数と正方形のテンソル](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-08/README.md) | 24 | 8 |
| R09 | [Round 09 · 同じ集団で繰り返す素数の並びと、中心の添字が保持する情報](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-09/README.md) | 16 | 4 |
| R10 | [Round 10: what can share the same actual starting prime?](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-10/README.md) | 17 | 2 |
| R11 | [Round 11 · One physical prime, the exact missing trace, and a two-label tensor](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-11/README.md) | 13 | 1 |
| R12 | [Round 12 · When the same starting prime has a true second prime](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-12/README.md) | 13 | 1 |
| R13 | [Round 13 · Counting actual twin pairs with a fixed local rule on both integers](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-13/README.md) | 14 | 1 |
| R14 | [Round 14 · One 5-adic price, with no varying local cutoff](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-14/README.md) | 12 | 1 |
| R15 | [Round 15 · Global parity of the actual two-step history](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-15/README.md) | 11 | 1 |
| R16 | [Round 16 · How much of two neighbouring integers actually survives?](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-16/README.md) | 12 | 1 |
| R17 | [Round 17 · What complete adjacent histories tell us, down to the two endpoints](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-17/README.md) | 7 | 2 |
| R18 | [Round 18 · Sharp positive counts without using twin-prime rows](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-18/README.md) | 5 | 0 |
| R19 | [Round 19 — actual non-twin progressions, two private generations, and a common operator](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-19/README.md) | 9 | 1 |
| R20 | [Round 20 — sharp logarithmic pressure on true, nonterminal branches](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-20/README.md) | 3 | 0 |
| R21 | [Round 21: Collatz first passage versus the actual twin-prime boundary](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-21/README.md) | 8 | 0 |
| R22 | [Round 22 — actual prime starting states, orbit invariants, and external comparisons](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-22/README.md) | 8 | 0 |
| R23 | [Round 23　素数履歴の到達時刻と、近似不変量が本物の境界を見分ける限界](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-23/README.md) | 7 | 0 |
| R24 | [Round 24 — 算術微分はどの尺度で双子を識別するか](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-24/README.md) | 4 | 0 |
| R25 | [Round 25 — 温度の不足と符号の不足を分離](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-25/README.md) | 7 | 0 |

## R26–R55

| 回 | 原本の表題 | ファイル | うち .lean |
|:--|:--|--:|--:|
| R26 | [Round 26 — 任意に小さい固定レベルの正の篩モデルを構成](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-26/README.md) | 8 | 0 |
| R27 | [Round 27 — 実偶数履歴の第二近傍と合同位相の消去](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-27/README.md) | 6 | 0 |
| R28 | [Round 28 — 局所残余での相対比較、実履歴の全占有期待値・全固定モーメント](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-28/README.md) | 8 | 0 |
| R29 | [Round 29 — 例外固有空間の共通化、実半素数の弱い十分評価、順序付き実経路](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-29/README.md) | 9 | 1 |
| R30 | [Round 30 — 真閉路のholonomyと高次trace、低導体を払った後の残余](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-30/README.md) | 6 | 0 |
| R31 | [Round 31 — 非零holonomyを含む第四traceの範囲拡大、正の比較の高域化](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-31/README.md) | 6 | 0 |
| R32 | [Round 32 — 同一実配分での冪縮小、上端篩切断、正支持増幅](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-32/README.md) | 5 | 0 |
| R33 | [Round 33 — 実Rayleighの固定冪スライス切断と、残る射影の構造](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-33/README.md) | 7 | 0 |
| R34 | [Round 34 — Macro積の切断と真の高導体block](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-34/README.md) | 5 | 0 |
| R35 | [Round 35 — 実ordinary因子から中間導体全域を除去、真harmonic配分費用の回収](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-35/README.md) | 7 | 0 |
| R36 | [Round 36 — 真macro粗さを払った自然比較、平方根導体境界、古典的無条件support](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-36/README.md) | 5 | 0 |
| R37 | [Round 37 — 自然重み付き平方根導体境界と、primitive実cylinder](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-37/README.md) | 6 | 0 |
| R38 | [Round 38 — 閉路とprimitive局所値の有限核をLeanで検証、条件付き射影障害](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-38/README.md) | 6 | 1 |
| R39 | [Round 39 — 遠方導手への縮約、polylog群の固定冪符号比較、浅い実履歴](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-39/README.md) | 4 | 0 |
| R40 | [Round 40 — 固定群・小定数精度の実グラフ比較と真の自然密度](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-40/README.md) | 7 | 0 |
| R41 | [Round 41 — 真alphaの全指標対角を除去、理想絶対費の定数化と実共同rough窓](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-41/README.md) | 6 | 0 |
| R42 | [Round 42 — 実一素数共同比較、相対導体群の全体消去、真prime atomを保持する外部marker](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-42/README.md) | 6 | 0 |
| R43 | [Round 43 — 実DFT二重Parseval、全候補relative omission、18有限定理のLean](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-43/README.md) | 8 | 1 |
| R44 | [Round 44 — 全実ATG parity candidateのcyclic-class正モデル主項を接続](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-44/README.md) | 8 | 0 |
| R45 | [Round 45 — 正の有限位相ゲートと真第二素数上の比較](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-45/README.md) | 12 | 1 |
| R46 | [Round 46 — 完全モデル分布・真素数条件付き局所根・実高タグ](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-46/README.md) | 11 | 0 |
| R47 | [Round 47 — 対数個の位相、近分離rough slot、実高タグ](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-47/README.md) | 7 | 1 |
| R48 | [Round 48 — 実高タグ固定素点での作用素収縮と同じSelberg平方による有限位相](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-48/README.md) | 9 | 1 |
| R49 | [Round 49 — 共通gの平坦gaugeと排他的複合タグ、真tag自然尺度](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-49/README.md) | 7 | 0 |
| R50 | [Round 50 — 実最大タグ・全導手projected trace・再戦略評価](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-50/README.md) | 8 | 0 |
| R51 | [Round 51 — 自然unsigned二端タグ尺度と最大タグの強化](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-51/README.md) | 8 | 1 |
| R52 | [Round 52 — 多項式shiftの絶対比較、exact-low正集団、実相対導手range](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-52/README.md) | 9 | 0 |
| R53 | [Round 53 — 実素数の逆経路で、どこまで偏りを減らせるか](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-53/README.md) | 12 | 3 |
| R54 | [Round 54 — 同じ素数の木でどこまで全ラベルを訪問できるか](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-54/README.md) | 15 | 4 |
| R55 | [Round 55 — 二つの母集団の分散差と双子素数](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-55/README.md) | 14 | 3 |

## R56–R80

| 回 | 原本の表題 | ファイル | うち .lean |
|:--|:--|--:|--:|
| R56 | [Round 56 — 実履歴の次元一様共分散、23無訪問、全素点rank](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-56/README.md) | 7 | 0 |
| R57 | [Round 57 — actual zero gates and calibrated rank false rows](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-57/README.md) | 6 | 0 |
| R58 | [Round 58 — signed reverse trace gap and exact moving arithmetic populations](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-58/README.md) | 9 | 1 |
| R59 | [Round 59 — weighted signed contraction and the actual Laplace scale](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-59/README.md) | 6 | 0 |
| R60 | [Round 60 — general terminal pressure and exact joint genealogy entropy](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-60/README.md) | 6 | 0 |
| R61 | [Round 61 — moving terminal compactness and real high-frontier transfer](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-61/README.md) | 6 | 0 |
| R62 | [Round 62 — the critical pressure is the actual terminal window](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-62/README.md) | 9 | 0 |
| R63 | [Round 63 — classical terminal leaf fugacity and genuine double low-factor comparison](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-63/README.md) | 6 | 0 |
| R64 | [Round 64 — positive physical stops, intermediate-factor strips, and source limitations](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-64/README.md) | 6 | 0 |
| R65 | [Round 65 — actual false removal with the model prime atom retained](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-65/README.md) | 10 | 1 |
| R66 | [Round 66 — actual macroscopic terminal-jump laws and physical prime-band pruning](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-66/README.md) | 7 | 1 |
| R67 | [Round 67 — iterated-log genuine low-history sources and strict partial prime comparisons](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-67/README.md) | 6 | 0 |
| R68 | [Round 68 — fixed-proportion rare-root supply and actual high-factor scale law](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-68/README.md) | 6 | 0 |
| R69 | [Round 69 — residue-grammar criteria, exact finite countertests, and source-transfer limits](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-69/README.md) | 22 | 1 |
| R70 | [Round 70: actual rare sources, growing residue relations and physical pruning](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-70/README.md) | 6 | 0 |
| R71 | [Round 71: actual joint state flow, exact last-layer controls, and nonlocal genealogy](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-71/README.md) | 7 | 0 |
| R72 | [Round 72: genuine relative extraction beyond half, beyond 5/8, and near-full moderate sources](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-72/README.md) | 7 | 0 |
| R73 | [Round 73: near-full mixed relative extraction and the remaining true signed boundary](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-73/README.md) | 7 | 0 |
| R74 | [Round 74: predetermined relative mixed sources, actual residual budget, and opposite-roughness cost](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-74/README.md) | 6 | 0 |
| R75 | [Round 75: fixed-power rough composite sources, exact marked laws, and true edge masks](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-75/README.md) | 6 | 0 |
| R76 | [Round 76: power-precision rare exact laws, genuine macro labels, and one-corner comparison](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-76/README.md) | 6 | 0 |
| R77 | [Round 77 — exact signed rare marked event; whole-carrier distribution; common-column residual](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-77/README.md) | 4 | 0 |
| R78 | [Round 78 — relaxed Collatz transfer, genuine near-full joins, and long-cell arithmetic](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-78/README.md) | 6 | 0 |
| R79 | [Round 79 — recursive near-full real certificates and actual mixed-cross removal](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-79/README.md) | 7 | 0 |
| R80 | [Round 80 — precise near-full conditional law, near-full rate upper bound, and physical comparisons](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-80/README.md) | 7 | 0 |

## R81–R100

| 回 | 原本の表題 | ファイル | うち .lean |
|:--|:--|--:|--:|
| R81 | [Round 81 — actual conditional marker profiles and exact physical residuals](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-81/README.md) | 6 | 0 |
| R82 | [Round 82 — unmarked real-data controls and residual covariance diagnostics](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-82/README.md) | 7 | 0 |
| R83 | [Round 83 — common dynamics, actual local repair and the surviving prime comparison](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-83/README.md) | 11 | 2 |
| R84 | [Round 84 — bounded repair tails, real stopping populations, and an actual signed moment obstruction](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-84/README.md) | 9 | 1 |
| R85 | [Round 85 — actual relative cylinder repair, true prime support, and matching pruning](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-85/README.md) | 6 | 0 |
| R86 | [Round 86 — true terminal geometry and actual ordinary Collatz comparison](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-86/README.md) | 5 | 0 |
| R87 | [Round 87 — sharp repair clocks and genuinely quenched prime-history phase law](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-87/README.md) | 4 | 0 |
| R88 | [Round 88 — actual terminal first-arrival clock and growing exact low-ordinary comparison](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-88/README.md) | 3 | 0 |
| R89 | [Round 89 — moving-probe full-profile superlogarithmic comparison and actual clock contrasts](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-89/README.md) | 7 | 0 |
| R90 | [Round 90 — loglog-square actual rough-neighbor breakthrough and optimal fixed-carrier ideal scale](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-90/README.md) | 6 | 0 |
| R91 | [Round 91 — variable-cofactor marker transfer crosses the half-plane real lifetime boundary](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-91/README.md) | 2 | 0 |
| R92 | [Round 92 — audited NEW moving-physical-mark carrier, subexponential roughness, and true literal lifetime endpoints](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-92/README.md) | 6 | 0 |
| R93 | [Round 93 — full actual terminal harmonic readout and the symmetric uniform ideal cost barrier](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-93/README.md) | 3 | 0 |
| R94 | [Round 94 — exact real zero-temperature boundary of actual lifetime pressure](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-94/README.md) | 2 | 0 |
| R95 | [Round 95 — exact genuine superlogarithmic shell cells, actual root-moment floor, and finite-scale cold clock](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-95/README.md) | 4 | 0 |
| R96 | [Round 96 — real zero-fugacity correction and genuine centered-row projections](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-96/README.md) | 4 | 0 |
| R97 | [Round 97 — literal terminal endpoint and clock at arbitrary moving cold fugacity](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-97/README.md) | 3 | 0 |
| R98 | [Round 98 — actual reverse extraction and the exact relaxed/true terminal separation](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-98/README.md) | 3 | 0 |
| R99 | [Round 99 — true full Wrough character cancellation and actual full-length observable projection](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-99/README.md) | 3 | 0 |
| R100 | [Round 100 — exact same-carrier normalization, polynomial-pin disintegration, and actual conditional covariance](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-100/README.md) | 6 | 0 |

## R101–R125

| 回 | 原本の表題 | ファイル | うち .lean |
|:--|:--|--:|--:|
| R101 | [Round 101 — common-profile prime-shift averaging and relative actual polynomial raw cancellation](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-101/README.md) | 5 | 0 |
| R102 | [Round 102: a genuine moving-profile Chen source and partial polynomial-pin comparisons](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-102/README.md) | 4 | 0 |
| R103 | [Round 103: the literal divisor modulus, actual Chen profiles and prescribed padding](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-103/README.md) | 4 | 0 |
| R104 | [Round 104: an additional actual target prime in the literal raw switch](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-104/README.md) | 3 | 0 |
| R105 | [Round 105: when short Collatz meetings identify genuine twin edges](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-105/README.md) | 4 | 1 |
| R106 | [Round 106: exact low-profile Chen mass, allocation, and partial signed pins](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-106/README.md) | 7 | 0 |
| R107 | [Round 107: what persists on genuine prime roots with composite neighbors](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-107/README.md) | 6 | 0 |
| R108 | [Round 108: unconditional hard-rough composite controls and the actual Collatz collision bias](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-108/README.md) | 5 | 0 |
| R109 | [Round 109: genuine high descendants at arbitrary depth, not just the first prime children](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-109/README.md) | 6 | 1 |
| R110 | [Round 110: an actual least neighbor prime and only two or three factors at the original cutoff](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-110/README.md) | 5 | 0 |
| R111 | [Round 111: the live determinant removes a one-third cutoff on eligible raw rows](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-111/README.md) | 6 | 0 |
| R112 | [Round 112: true ancestors for correlated leaves, with hard roughness all along a distinguished tree](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-112/README.md) | 4 | 0 |
| R113 | [Round 113: a real rare-source transfer at every depth, and one fewer possible neighbor factor](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-113/README.md) | 4 | 1 |
| R114 | [Round 114: Which information on a genuine prime-root population survives conditioning?](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-114/README.md) | 4 | 0 |
| R115 | [Round 115: actual prime genealogies in the relaxed Collatz graph](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-115/README.md) | 4 | 1 |
| R116 | [Round 116: new genuine prime correlations and honest parity limitations (in-flight results for the R115 review)](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-116/README.md) | 9 | 1 |
| R117 | [Round 117: the R115 strategic reassessment](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-117/README.md) | 5 | 0 |
| R118 | [Round 118: a positive true margin for the same Chen sign comparison](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-118/README.md) | 8 | 0 |
| R119 | [R119: reduce the same signed test to one explicit large-product residual](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-119/README.md) | 9 | 0 |
| R120 | [ATG Round 120: both orientations of the same adjacent integers](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-120/README.md) | 10 | 0 |
| R121 | [Round 121　同じ隣接整数で、符号を調べる範囲を絞る](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-121/README.md) | 20 | 4 |
| R122 | [Round 122　3因子の寄与を4因子以上の約数和と比較する](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-122/README.md) | 17 | 4 |
| R123 | [Round 123　4因子までの負の寄与を捨てると目標に届かない](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-123/README.md) | 21 | 6 |
| R124 | [Round 124　同じ最小素因数のもとで5・6因子の増加分を差し引く](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-124/README.md) | 24 | 5 |
| R125 | [Round 125　密度1の合流と、同時に残る二つの例外](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-125/README.md) | 9 | 1 |

## R126–R150

| 回 | 原本の表題 | ファイル | うち .lean |
|:--|:--|--:|--:|
| R126 | [R126 — 二つの実素因子で分けた Chen 符号と、補集合での相殺](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-126/README.md) | 22 | 1 |
| R127 | [R127　双子素数に必要な符号と、二つの予想の証拠を返す時計](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-127/README.md) | 12 | 1 |
| R128 | [Round 128　何が足りないかを、二つの主軸で検査する](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-128/README.md) | 17 | 1 |
| R129 | [R129　同じ Chen 符号の5因子層を全域で除去／一つの整数列で二つの予想を試験](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-129/README.md) | 17 | 1 |
| R130 | [R130　差2の両端を同じ通常コラッツ成分に置く／元のChen符号比較の残りを狭める](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-130/README.md) | 16 | 1 |
| R131 | [R131　実際の親素数と子・二つのコラッツ軌道／六因子補正の訂正](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-131/README.md) | 18 | 1 |
| R132 | [R132: 同じ符号和を保った範囲の削減／通常 Collatz の密度と判定](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-132/README.md) | 12 | 1 |
| R133 | [R133: 元の符号和を保ち、二つの大きな素因子を持つ障害の一族を消す](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-133/README.md) | 12 | 1 |
| R134 | [Round 134：正の上界だけを組み替える方法の限界と、真の符号差に必要な値](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-134/README.md) | 10 | 1 |
| R135 | [Round 135：差2の両側の素因子を名前付きで残した符号比較](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-135/README.md) | 13 | 1 |
| R136 | [Round 136：名前を保ったまま、最終比較に残る領域を切り分ける](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-136/README.md) | 11 | 1 |
| R137 | [R137 — 両方の実素因子を別々に観測したとき、全域で何が比較できるか](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-137/README.md) | 9 | 1 |
| R138 | [R138　差2の両端から、小さい素因子を同時に除く](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-138/README.md) | 5 | 0 |
| R139 | [R139　両端が粗い残余を、最大32因子または30因子に絞る](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-139/README.md) | 3 | 0 |
| R140 | [R140　平方根での正確な反射と、中間判定](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-140/README.md) | 9 | 1 |
| R141 | [R141　双子素数の未決の符号を有限個の実プロファイルに絞る](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-141/README.md) | 3 | 0 |
| R142 | [R142　差2の両端を同時に平方根まで比較する](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-142/README.md) | 4 | 0 |
| R143 | [R143　差2の相手を一つの積として見たときの、実際の負の寄与](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-143/README.md) | 5 | 0 |
| R144 | [R144　真の差2での平方根境界を平滑化なしで越え、成功判定を一点に戻す](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-144/README.md) | 8 | 0 |
| R145 | [R145　全終端を直接持つ素数：二つの指定先への本当の到達と、必要な逆向き評価](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-145/README.md) | 3 | 0 |
| R146 | [R146　全終端を持つ親と、双子側の未決項はどこで重なるか](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-146/README.md) | 2 | 0 |
| R147 | [R147　残りの評価を一つに絞るための判定](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-147/README.md) | 3 | 0 |
| R148 | [R148　素因子を一つ指定したときの、高次数項の実符号](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-148/README.md) | 3 | 0 |
| R149 | [R149　重複を除いても残る二つの実集団と、その符号](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-149/README.md) | 2 | 0 |
| R150 | [R150　最終判定：選言は未証。研究はここで一旦休止する](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-150/README.md) | 4 | 1 |
