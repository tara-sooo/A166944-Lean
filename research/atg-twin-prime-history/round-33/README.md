# Round 33 — 実Rayleighの固定冪スライス切断と、残る射影の構造

実双子素数の無限性は未証明。今回の結果は同じ実物理母集団上の定理または明示した対照であり、外部入力の範囲は各稿に記載した。独立監査を実施した。

## 1. 実半素数上の固定幅切断

- [小radius条件と実整数対照](PARITY_SWITCHED_FIXED_WIDTH_RADIUS_CONDITION.md)：最大素因子がR^(1−δ)超の元Selberg係数を削るには、実q-tagged smaller-radius平方の定数上界があれば十分。既存の全固定対数冪周辺分布・固定冪pointwise上界・整数size条件だけではこの上界を演繹できないことを、実整数の対照分布で示す（真N1半素数・元Aの母集団を保持した反例ではない）。
- [元の実majorant latticeからの直接二次上界](PARITY_SWITCHED_FIXED_WIDTH_DIRECT_QUADRATIC.md)：上の不足条件を**実物理候補のassignment majorant**で新たに証明した。高素数のbad pattern全てに条件付けた上で、旧篩の正多項式の期待を真の旧排除事象の定数倍以下にする。これにより元の符号を保つ小radius平方そのものを絶対項和にせず評価し、真のq-tagged二次式の正しいorderを得る。従って十分小固定δについて最大素因子q>R^(1−δ)を含む全係数の実二乗誤差O(δ² K_hi)を得た。R32のsubpower幅より強い。元全平方の定数を2未満にしたわけではなく、切断後の単一Rayleigh比較が残る。最初の対照とは、元の物理assignment latticeという新しい情報を使うことで両立する。

## 2. 実行列の局所レバレッジと高導体mode

- [物理レバレッジ、短区間、二点粗さ](physical-leverage-local-blocks-and-roughness.md)：R32のS=L^Kまたはx^εを保った同じ行列で、正例外空間の各行レバレッジ≪(VS)^−1 L^C、良好三角行では≪(VS²)^−1 L^C。実offdiag辺を持たない短区間へ制限された射影のop norm²≪S^−1 L^C。二点の粗さを同一長いe進行上で上篩し、重み付きHilbert–Schmidt評価の特定対数指数を改善。異なる区間間の相関と実全局所から大域への射影は未達。
- [共通位相と選定高導体mode](common-phase-and-high-mode-frame.md)、[固定冪S補足](power-slack-common-mode-supplement.md)：実列のDFT位相を共通整数gridへ圧縮し、Mellin Besselで実低導体frameの配分K/Sによる費用を精査。選択したprimitive指標族C（高導体も可）×共通位相Mについて、|C|M≤√U/L^Cで元の実α射影の小ささを得る。固定冪Sでも成立する条件を明記。小さな実例外rankだけからその空間が少数指標族で張られるとは結論できず、ここが橋として残る。

## 3. 真のsupportのmoving-delay増幅

[moving delayと可変Bonferroni](moving-delay-support-amplification.md)：近端・遠端の二子上界を可変εで使い、実支持のharmonic massが小さい段階の損失をO(√mass+u^−ω)とした。ODE subsolutionと真のmoving cutoffにより、初期scaleからの増幅因子をm^−1へ改善。V_A=max(1,log(2Z),m^−σ)max(1,m^−1)でmiss≪V_A/log X。全実prime t≤(log X)^c, c<1/2の同じ木における同時訪問と、固定タグを訪問しない真prime集合の逆数和有限性を明示した。新規端点の供給・重みの相対濃度ではない。

前回: [Round 32](../round-32/README.md)。
