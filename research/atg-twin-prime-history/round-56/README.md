# Round 56 — 実履歴の次元一様共分散、23無訪問、全素点rank

R55固定commit [59dbcde](https://github.com/tara-sooo/A166944-Lean/commit/59dbcdefcb1a9842aa96ca6865b46f3e6eb0f79a) を引き継ぐ。双子素数の無限性は未証。

- [uniform-history-covariance-and-moving-root-charge.md](uniform-history-covariance-and-moving-root-charge.md): R55 scalar bound を有限次元の個数に依らず、局所rewardの高さ/shift上限に依存させる。全internal visitsの任意符号和と独立2符号により次元増大でもFrobenius rank-one terminal式を保つ。真のmoving高root rewardによる独立共分散差は√log X。非終端根の分布差として有意だが必要なlog X/(loglog X)^Bより小さく、同schemeではこれ以上の合法な増幅を得ない。
- [local-covariance-and-pratt-control.md](local-covariance-and-pratt-control.md): 真の低素因子付値の二集団共分散差は正半定値の明示Euler項、移動次元でも一様O(1)。全共分散差への単調性はない。通常のPratt p−1履歴では同様の局所正項があっても大terminal項なしに相殺される対照（明示外部解析入力）。
- [zero-history-largest-child-depth.md](zero-history-largest-child-depth.md): 固定内部23の無訪問集合の古典的上篩base、正確なlargest-child stop depth K。任意固定mで無条件 #Z_{K≥m}≪_m X/log^{m+2}X。従って真primeの23無訪問数=2T₂+O(X/log³X)。非双子寄与の強化、正供給未証。
- [zero-history-growing-largest-child-depth.md](zero-history-growing-largest-child-depth.md): 独立監査役の増大深度J≈loglog X/(20 logloglog X)評価。Hughes不要の古典baseと実smooth Rankin/多線形上篩。無条件K≥Jの尾、有限双子時の全ゼロ根上界 X exp(−c(loglog X)^2/logloglog X)。これを超える実ゼロ母集団があれば高terminalを局在化できる。
- [terminal-compensated-rare-count-deviations.md](terminal-compensated-rare-count-deviations.md): 真高terminalのliteral log frontier mass B_Yを補償したzero-slope観測量の全固定モーメント。下側線形偏差を持つ逆log密度の希少実root上、未知高terminalをほぼ全枝log質量に局在化（F=0ならほぼ全質量）。上側線形偏差はsuperlog稀。Banthia両原典とFordの手法比較も記録。独立rare cohort供給は未達。
- [full-internal-diagonal-and-adelic-rank.md](full-internal-diagonal-and-adelic-rank.md): 全実内部visit vectorの三角逆、prime unionの固定有限素点/有理rank1判定とprime-source zero判定。all-place false unionをO(X(loglog X)^C/log³ X)に抑える。単一block-diagonal整数テンソルのSmith/価格・全有限素点valuation合計を同じ配置で厳密に読む。独立のrank1上界/zero正下界は未証。

以上は紙上論証。外部定理の依存・適用範囲、有限/漸近の区別は各稿で保持。R55の既存Lean有限定理は別途復旧した4.33.1で再生する。共分散差の目標規模の独立lowerまたは無訪問/zero-rankの実正供給が残る。
