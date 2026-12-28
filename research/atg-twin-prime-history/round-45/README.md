# Round 45 — 正の有限位相ゲートと真第二素数上の比較

前提は Round 44 の全物理候補重みでの正モデル主項。未解決の最終真素数比較を保ったまま、余分な算術条件を減らし、同じ真第二素数集団での実評価を進めた。

## 成果

- `positive-rough-cyclic-comparator.md`: 全因子合同類を保持する場合、硬い rough gate とごく狭い least-factor 帯への上篩だけでも正の十分条件を得る。符号付き多項式を必要としない代替。
- `aggregate-factor-count-cyclic-comparator.md`, `all-prime-factor-count-signed-comparator.md`: 全因子合同類を有限 Fourier 位相 Ω mod d に置き換える。固定大 d の rough threshold、狭帯の偽合成削除、全素数の低支持符号付き rough 下多項式（指数 O(log d/d)）。Ω 位相自体の全候補移送は未証。
- `five-root-class-supported-rough-columns.md`, `full-source-group-harmonic-pins.md`: 真の二隣接列に必要な五根混合上篩と群全体の pin 上界。自然な unsigned 尺度を回収。符号付き小定数の比較ではない。
- `PARITY_PLUS3_TRUE_PRIME_HIGH_PIN_AND_QUADRATIC.md`: 真 N2 素数かつ N1 logrough の同一全候補で、小固定冪 high pin 上界、非負二次形式と固定幅削除。
- `PARITY_PLUS3_TRUE_PRIME_LOG_PIN_LAW.md`: 同集団の対数範囲 high-only pin の相対 L1 漸近。固定冪精度への拡張ではない。
- `PARITY_PLUS3_TRUE_PRIME_COMPACT_NEIGHBOR_LABELS.md`: 同集団の正割合で N1 が合成かつ固定冪コンパクト帯に真素因子を持ち、異なる実ラベルも多数存在。指定因子、least-factor、全硬粗さの正下界とは別。
- `fixed-class-relative-blocks-and-false-energy.md`: 固定合同類の物理 DFT 格子。上位 ordinary slots を真のまま固定数自由化し、d=1, v≤1/3 の tested energy において偽合成を小相対誤差で除去。真 N2 素数上の高混合項は残る。
- `FiniteFactorCountGate.lean`, `finite-factor-count-lean-replay.txt`: 有限整数積・Ω count・狭帯・供給済み巡回順序・論理ゲートの11定理。Lean 4.33.1, warningAsError, hasSorry禁止で実行 exit 0、独立監査も同結果、標準公理以内。素数分布や解析比較は形式化していない。

すべての数学稿は独立監査済み。公開 #011/companion と GRH 等を使う部分は外部解析入力依存。双子素数予想の証明は得ていない。R46 では有限位相の実モデル主項、高導体の真素数上の混合比較、固定fragment の符号付き共同移送へ進む。
