# Round 38 — 閉路とprimitive局所値の有限核をLeanで検証、条件付き射影障害

双子素数の無限性は未証明。今回のLeanは紙上の解析に使う有限整数・有限値列の核、射影稿は明示の条件付き結果である。

## 1. Lean 4.33.1で24有限定理を再生

[HolonomyPrimitiveKernel.lean](HolonomyPrimitiveKernel.lean)、[実再生ログ](lean-replay.txt)。import Std、Lean 4.33.1 (819816b2...)、`-DwarningAsError=true -E hasSorry`、exit 0。24定理全ての`#print axioms`は`propext`, `Classical.choice`, `Quot.sound`の部分集合以内である。同一SHA a2875c18310d5197cad0cac1e8dc124eb604dc82f93a32d7b02c0da6e01b82e1を独立監査役も別CLIで再生し、24/24・exit 0を確認した。

- 真閉三角のsigned holonomy式、非零product差からroot一意性。
- 共通分母因子のcross divisibility、非零なら絶対値がその共通因子以上。
- 可変fragmentの同一実determinant cylinderの供給Bezout条件からcross合同、短さ条件によりcross積一致、互いに素条件から整除。
- primitive局所値の**有限value list**（非単元1個、good unit1個、other units p−2個）のscaled signed mass=1、absolute mass=2p−3。Cartesian積のlengthは∏p、signed massは1、absolute massは∏(2p−3)。
- 任意の有限affine edge列に対する整数合成、den/num積、閉路holonomy、非零holonomy時の同一step列root一意性。

これはsupplied edgeやBezoutを入力とする有限核。実prime factor supply、primitive characterの同定、CRTへの実適用、traceの個数の解析評価、無限極限はLeanファイル内で証明していない。既存のRound29の有限mask kernelを変更していない。

## 2. 真weighted行列の高固有空間に関する条件付きテスト

[conditional-log-discrepancy-high-space-test.md](conditional-log-discrepancy-high-space-test.md)：同じ実Rrough weighted物理行列と実row leverageを保ち、その正例外空間が**十分な次元を持つという追加仮定**の下、低い固定対数冪指標・全cell制約を満たす有界テストベクトルを同空間で作り、高energyを残せることを示した。bad rowの切断費用も明示し、低成分のPSD高空間をさらに除く十分次元条件を別に記載。これにより低対数冪discrepancyとrank上界だけでは一般には射影を閉じないことが、この同一実行列に関して条件付きで明確になる。必要な**rank下界自体は未証明**、生成vectorは真prime proxyではないため、元の実比較への反例ではない。追加の真の素数算術が必要な箇所を測定する結果である。独立数学監査確認済み。

## 3. primitive実cylinder上のgroup dampingとparity

- [signed damping cylinder](PARITY_FRAGMENT_SIGNED_DAMPING_CYLINDER.md)：R37のprimitive CRT符号付き平均に対して、固定Qの自由整数座標上で、原group dampingと実素数冪のparityを差分展開・first-crossing Rankin truncationで処理。finite polynomialには固定冪sのrelative main、元の全group damping+parityには **log s≪L^(1−b*) log L** の明示subpower範囲まで同じsigned scaleの絶対誤差を得る。任意cofactor重みや固定冪sのfull dampingは未証明。
- [undamped mark polynomial](PARITY_FRAGMENT_UNDAMPED_MARK_POLYNOMIAL.md)：q0=1・untwisted raw markの有限積ならpower sのrelative比較が可能。しかし元graph絶対row-sum L^C boundを、同じ共有markと多数実target markをCRTで指定した真physical stateによりexp(c(log L)^2)へ破る。元のq0<1定理の仮定外であり、parityや別候補の正当化でもない。

前回: [Round 37](../round-37/README.md)。
