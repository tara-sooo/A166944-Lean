# Round 32 — 同一実配分での冪縮小、上端篩切断、正支持増幅

今回も実双子素数の無限性は未証明。以下の成果は各原稿に記載された外部定理入力・固定パラメータの下の紙上の結果で、独立監査役が数学的内容を確認した。

## 1. 同じ物理Cauchyの正固有空間を冪で縮小

- [固定対数配分と正第三モーメント](positive-cubic-rank-cauchy-threshold.md)：実第三traceの小ささだけでは絶対固有値第三モーメントを評価できない。そこで負固有値を支払う同じPSD Gramのdiagonalを、配分Kに依らないVL^Cで制御。FrobeniusのK係数を1と明示し、実Cauchy閾値VL^(K−A)で正例外rankを(U/V)L^(−2K+3A+C)まで低下させた。
- [固定冪slackによる実配分の強化](polynomial-slack-physical-triangle.md)：元#011の**非分離**smooth branchを使う限り、E=U/(DS), S=x^ε（十分小固定）も正当。全実slotの重み・第二mask・配分を保持したWに直接Cauchyを適用し、後段のFourier分離を不要にする。実閉三角の整数holonomy計数をD*=DSで実行し、圧縮費用・負固有値費用を含めた結果、正例外rankは **(U/V)x^(−2ε)L^(3A+C)**。v=log V/log x<2/5−9θ/5の任意固定strict subrangeでεを後選択できる。固定対数冪だけでなく本物の冪縮小である。ただし真αの射影評価は未証明。元Fourier法の全導体比較や全dyadを主張しない。

## 2. 実半素数のSelberg上端切断

[実点別上界と最大素因子の切断](PARITY_SWITCHED_TOP_DIVISOR_TRUNCATION.md)：低粗さを課した実半素数C_dについて、all prime factors>w、d≤x^(1/10)の固定冪範囲で C_d≪B0 g(d) を、同じ実素数箱上の固定pin上篩で証明。さらに最適Selberg係数そのもののradius recursionにより、最大素因子 q>R exp(−L^(1/3)) を含む係数の実二乗平均寄与が目標尺度より小さいことを確立。モデル側も同じ切断が可能で、L²三角不等式によって必要な係数2未満の条件を保存する。切断後は元の符号を保ったさらに小さいsupportの単一実Rayleigh比較が残る。切断多項式単体を点別上篩とする主張はしていない。

## 3. 真の支持集合の増幅

[正の直接support増幅](direct-support-amplification.md)：未知の二兄弟間の相対共分散を使わず、第一markの相対下界と近端二素数上篩のBonferroniから、タグを実際の木に訪問する支持集合を増幅。任意固定δ>0に対し有限実prime tag Aの reciprocal mass m, max label Z, V_A=max(1,log(2Z),m^(−δ/3))max(1,m^(−1−δ/3)) で miss≪δ min(1,V_A/log X)。したがって全既存端点t≤(log X)^c、任意固定c<1/2を同じ真rootの木に同時に含む。従来c<1/4の相対重み評価とは違い、存在することだけを評価する。新しい端点の独立供給ではない。

主要残余：固定冪の物理行列に残る実proxy差の正例外空間上の射影、実半素数上の切断後の正しい符号付き二次比較、さらに真双子原子の独立正下界。新規Lean定理はこのroundでは報告しない。

前回: [Round 31](../round-31/README.md)。
