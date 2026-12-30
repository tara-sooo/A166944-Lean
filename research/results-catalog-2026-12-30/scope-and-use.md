# 収録範囲、版の数え方、検索例

## 保存点

対象は整理開始時（2026年12月30日）の `tara-sooo/A166944-Lean` の既存86ブランチ。各枝先をフルコミットで固定し、GitHubの再帰ツリー86件がすべて非切詰めで、submodule エントリが無いことを確認しました。[枝・コミット・treeの一覧](branches.tsv)に保存しました。主な保存点：

| 枝 | 固定コミット | ファイル数 | うち .lean | うち .md |
|:--|:--|--:|--:|--:|
| main | [bd180e3de0fe](https://github.com/tara-sooo/A166944-Lean/tree/bd180e3de0fe6e12cc3c3ea25d65a985445344eb) | 383 | 207 | 77 |
| ATG全150ラウンドの保存枝 | [c08ec3ad8ea9](https://github.com/tara-sooo/A166944-Lean/tree/c08ec3ad8ea92518994e1d2aee1b26264da713ee) | 2,674 | 334 | 1,465 |

整理専用の新しい枝・この索引自体は対象外です。**履歴を一本化していません。** 古い枝、証明ファイル、実験や訂正の記録、Issue、mainは変更しません。各枝先でファイルが存在したことを網羅した台帳であり、祖先コミットから削除された全ファイル、全タグ、PR・Issueの本文、外部サービスの現況をすべて再調査したものではありません。文中の一部の旧コミットは、既存の証拠を指すために別途参照しています。

## 数え方

| 区分 | 枝をまたいだ延べ出現数 | 異なるパス | 異なる（パス、Git blob） |
|:--|--:|--:|--:|
| 全ファイル | 63,277 | 3,874 | 3,924 |
| Lean原本（.lean） | 17,837 | 342 | 379 |
| Markdown（.md） | 19,787 | 1,963 | 1,969 |

同じパス・同じblobのものは一度だけ載せ、どの枝で読めるかを全て保持しました。44個のパスには二つ以上の版があります。mainとR150の両方を見ても拾えない版は**1,249**です。このスナップショットでは異なるblobも3,924ですが、同一パスの別版を識別するため、集計の単位は（パス、blob）です。ファイル数、宣言数、異なる数学的な定理の数は一致しません。たとえばATG専用ディレクトリだけでは1,410ファイル・122 Leanファイルで、ATG枝全体とは別の数です。

## 台帳の使い方

- [branches.tsv](branches.tsv) の `id` は B001=main、B002=ATG R150、その後の既存枝を名前順に割り当てた番号です。フルcommit、対応するtree、各拡張子の数、同一（パス、blob）でmainと一致するもの、その枝だけにある版の数、当時の先端コミット題名を収録。先端コミット題名は枝の全体像ではありません。
- [files.tsv](files.tsv) をファイル名・ディレクトリ名で検索してください。1行が1版です。`open_on` が指す枝のフルcommitを `branches.tsv` で引くと、`https://github.com/tara-sooo/A166944-Lean/blob/<commit>/<path>` がその版の原本です。`branches` はその同じ版のある全枝です。`B012-B014;B020` ならB012, B013, B014, B020の4枝を意味します。
- [branches.md](branches.md) は各枝にひとつ、[rounds.md](rounds.md) はR01の当時の原本3本とR02–R150の各READMEへ、直接クリックできる入口を設けています。

たとえばローカルコピーで `grep -F 'VerifiedBoundaryRecordExtension.lean' files.tsv` は記録の有限検算、`grep -F 'FinalHandoff.lean' files.tsv` はR150の条件付き論理を探します。単に .lean があるだけではビルド済みの証拠にならないため、再生記録を必要とする場合は各ガイドから原本の検証条件を確認してください。

## 内容を読む際の境界

- **形式化済み／有限証明書**：何の仮定でどの範囲を示す宣言かを確認します。全379版のLeanファイルをこの整理で再ビルドしたわけではありません。
- **条件付き定理・紙上の解析**：外部入力・固定したパラメータ・観測対象を明記した文書にリンクします。別のモデル・別の枝で得た係数は単純には合算できません。
- **計算・対照模型**：正確な有限計算でも、真の差2の整数対や全Collatz初期値への移送は別の命題です。
- **訂正・外部連携・計画**：[本体の訂正記録](https://github.com/tara-sooo/A166944-Lean/blob/bd180e3de0fe6e12cc3c3ea25d65a985445344eb/THE_MISSING_INPUT_CORRECTION.md)は旧提案の上書きを禁止する手掛かりです。[A166945・LtSの連携計画](https://github.com/tara-sooo/A166944-Lean/blob/2286036cdeb3a4c6e417e77128fde053fcf41c2e/research/a166944-lts-integration/round-01.md)や[他プロジェクトの手法調査](https://github.com/tara-sooo/A166944-Lean/blob/bd180e3de0fe6e12cc3c3ea25d65a985445344eb/FLT_METHOD.md)は、このリポジトリが外部の問題を解いたという証拠ではありません。外部プラットフォームの採否やビルド状況も、元資料の日時と環境に限って読みます。

## 分野の境界に置かれた資料

- [GRH prime-leaves の原著ノート](https://github.com/tara-sooo/A166944-Lean/blob/b596e9099d45c19f9c5a1606404a0833396323b1/research/grh-prime-leaves/README.md)。逆向きの森で片側が素数の孤立候補を供給する条件付きの紙上結果です。反対側が素数であることは結論ではありません。
- [#768476 の奇数境界版](https://github.com/tara-sooo/A166944-Lean/blob/e01362696cae40241f6f45874e6562d4cbc81d6a/A166944/RecordBarrier.lean)。同名のmainファイルとは版が異なります。旧版や外部への帰着を開くときは、ファイル名だけでなくコミットも合わせてください。
- [Astra時期の初期研究説明](https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/astra-max/2026-11-28-research-brief.md)。負時計MINの第一到達集合を対象とするM85は**中間課題**と明記されています。ATG R01の記録や、双子素数の十分条件そのものではありません。
- [外部連携の当時の状況訂正](https://github.com/tara-sooo/A166944-Lean/blob/bd180e3de0fe6e12cc3c3ea25d65a985445344eb/PROVE2ME_STATUS.md)。同名でもミッションとLeanの版が別の項目があります。外部の現在の採否については、この整理では判定していません。
