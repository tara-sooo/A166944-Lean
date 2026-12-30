# A166944-Lean　研究成果の案内

**記録値について何が証明され、どこからが未証なのか。** それを原本で確かめるための日本語索引です。2026年12月30日、ATGのR150確定後に作成しました。新しい定理を追加したり、既存研究を再開したりしたものではありません。

## 先に結論

- **A166944本体。** 差分の新記録は上限なく現れます。すべての記録値 \(R>5\) で \(R,R-2\) が共に素数であるという元の予想は未証です。この予想を仮定すれば双子素数は無限にある、という向きは [TargetDefs.lean](https://github.com/tara-sooo/A166944-Lean/blob/bd180e3de0fe6e12cc3c3ea25d65a985445344eb/A166944/TargetDefs.lean) で確認できます。逆の向きは使っていません。[有限範囲の検証](https://github.com/tara-sooo/A166944-Lean/blob/bd180e3de0fe6e12cc3c3ea25d65a985445344eb/REACH.md) は全記録についての証明とは別です。
- **双子素数とコラッツ。** [R150最終判定](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-150/README.md) は「少なくとも一方は正しい」を未証としています。差が2の対で素因子数の合計が4以下の寄与を評価できましたが、5以上の全寄与には必要な上界がありません。[未解項の式と再開条件](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-150/proof-status-and-restart-conditions.md) に、何が新たに証明できれば先へ進めるかを明記しました。

## 読みたいものから選ぶ

| 知りたいこと | 案内 |
|:--|:--|
| 数列の定義、正式な目標、Leanで検査された範囲は？ | [本体と形式化](main-and-formalization.md) |
| 記録の推移、MIN・森林・時計・経路の研究はどこにあり、原過程に何を戻せていない？ | [A166944の研究経路](orbit-research-routes.md) |
| 双子素数の旧C1/C2・U1/U2・G担当、ATG以前の成果は？ | [双子素数研究の先行枝](prime-routes-before-atg.md) |
| ATGはどの転機を経てR150で休止した？ | [転機をたどる](atg-reading-guide.md) ／ [各ラウンドの原本](rounds.md) |
| 枝名やファイル名から直接探したい | [86枝の入口](branches.md) ／ [枝台帳](branches.tsv) ／ [全ファイル・版の台帳](files.tsv) |

## 「証明済み」の読み分け

[有限の到達範囲](https://github.com/tara-sooo/A166944-Lean/blob/bd180e3de0fe6e12cc3c3ea25d65a985445344eb/REACH.md)、[仮定を置いた場合の帰着](https://github.com/tara-sooo/A166944-Lean/blob/bd180e3de0fe6e12cc3c3ea25d65a985445344eb/GATE_MAP.md)、[誤りを撤回した記録](https://github.com/tara-sooo/A166944-Lean/blob/bd180e3de0fe6e12cc3c3ea25d65a985445344eb/THE_MISSING_INPUT_CORRECTION.md) はそれぞれ別の成果です。[R150の再生手順](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-150/verification.md) でも、Leanで検査した10宣言と、4本の数値検算、外部結果を用いる紙上の議論を分けています。模型上の反例・有限の実験・研究計画・外部の採否報告を、実際の整数についての無条件証明には数えません。

**収録範囲：** 整理開始時の既存86枝の先端を固定しました。同じ枝をまたぐ重複を除くと **3,874個のパス、3,924通りのファイル版** です。main・R150のどちらからも開けない版が1,249通りあり、旧枝も残したまま引けるようにしました。[数え方・検索例・対象外](scope-and-use.md)。
