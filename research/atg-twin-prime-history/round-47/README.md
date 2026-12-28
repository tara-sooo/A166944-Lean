# Round 47 — 対数個の位相、近分離rough slot、実高タグ

- logarithmic-factor-count-phase-tail.md: 同一実母集団に対する低いproduct pin upperと部分集合の対数積平均から、硬粗さ I_ρ 上で Ω≥C log(1/ρ) の実・模型tailを自然尺度で任意固定精度まで抑える。R45の位相数 O(1/ρ) を O(log(1/ρ)) に縮め、既存の低支持符号付き多項式と接続。
- subpower-palette-rough-slot.md: companionのrough slot代替で、元の growing ordinary bands のうち exp(L/(log L)^4) 以下の ordinary palette をrough slotから除外。完全分離ではないが、重複可能帯はO(log log L)となり、同じ元幾何で正の shifted model を維持しつつ、端点normの不足を正の対数冪だけ減らす。五根 unsigned scale は維持。外部解析入力依存。
- private-tags-and-compact-actual-lag-energy.md: 固定物理座標の全真prime tagで共有anchorとfree productが一意。real same-column内のm高因子ラベル私有性、真Nprime tested energyで小・最上端合成tagを除去、same/near-n等の真物理ブロック評価。各tagごとに元αの符号消去を仮定していない。
- high-prime-tag-residue-cayley.md: 実高q因子タグのunit residue Cayley incidenceを厳密同定。仮想の全residue mixtureはJacobi平方根混合を持つ一方、同じkernelのgeneric Schur insertionは平方根損、実固定shiftは部分置換。三者を区別する。全物理重みへの相対比較は未達。
- AnchorTagCayleyKernel.lean と anchor-tag-cayley-lean-replay.txt: 12有限整数補題（高タグ私有性、全タグで数値anchor/free product一意、homogeneous cross numerator、供給済みBezout下の固定shift residue条件）。Lean4.33.1 Werror/hasSorry禁止 exit 0、標準公理以内。Jacobi和・解析的prime supplyは形式化していない。

新候補とタグの局所構造は前進したが、真の符号付き高混合比較と双子素数予想自体は未証。
