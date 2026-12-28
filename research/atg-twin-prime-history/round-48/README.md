# Round 48 — 実高タグ固定素点での作用素収縮と同じSelberg平方による有限位相

## 実高タグの作用素
- high-tag-fourth-moment-holonomy.md: 真固定shiftの四辺holonomy。閉路二次式の線形係数は一致し、定数差は6(a−b)(c−b)。非退化閉路は全単元torusで固定点ゼロ、個別非主指標の完全和も平方根評価。固定weightの四次trace/rank、有限residue支えの任意位置依存weightのrow/column squared mass恒等式。後者を物理graphへ押す費用は未証。
- high-tag-small-shift-alignment.md: 小さな数値shift族の二次指標に対し、同時平方剰余と加法箱から最大特異値near oneの有限対照。四次rankと最大normは別。
- fixed-high-tag-fibre-moment.md: 原companionの実mark symmetrization を保持し、数値dilationの各row atom、全order非主指標の根反復（根が単独で出ない）、逐次条件付きpath count、長い全root intervalでのq-CRT、k-coset Holder、全χ合算Parsevalにより、**片側固定高q、q∤kのhomogeneous residue incidence** に対する実rawを含むgraph pairingの任意対数節約を導出。q≈xはX/qの正の固定冪余裕とN|k|Dmax=o(q)が必要。真m-sparse principalもSchurでpower-small。元のgraph/CRTの外部入力依存。同じqを両側にpinするq|k、全q和、自然1/qに対する相対精度、nonraw homogeneousとliteralの接続は未達。
- HighTagFourCycleKernel.lean, high-tag-four-cycle-lean-replay.txt: 9有限整数補題（閉路係数差、非退化固定点、供給済みBezoutのmod型、反復根）。Lean4.33.1、Werror/hasSorry禁止、exit0、独立再生も標準公理のみ。文字和・解析は形式化外。

## 素数atomの比較条件
- half-divisor-parity-and-full-model-tag-law.md: 全Dが固定冪で<√xのmodel pin L1と、半divisor Möbius log/単一parity。実balanced tagの正上界でstrict cutoffへ縮約。
- selberg-square-finite-phase-prime-atom.md: 既存Selberg平方 U_R を保ったまま proof-only hard rough を小因子energyで除去し、高Ω tailを任意小固定精度に落とす。元logrough cohort上で硬rough gateを別途置かず、対数個のfinite unit phaseで真prime atomに接続。model主項も全pin law上で評価。
- selberg-small-tag-factorial-energy.md: 元平方のforced multi-pin exact conditional diagonal、全固定階乗moment小因子上界を真母集団・模型双方に確立。

独立監査済み。固定qの絶対節約とモデル/primitive核の実成果は新しいが、本番の真隣接素数に対する相対符号付き比較を結論しない。双子素数予想は未証。
