# Round 27 — 実偶数履歴の第二近傍と合同位相の消去

前回の小レベル符号比較を、公式公開成果 [#011](https://github.com/openai/math/tree/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Prime-Predecessors-with-an-Even-Number-of-Prime-Factors-September-17-2026) の実 parity-selecting candidate から調べた。このラウンドの成果は以下の紙上の評価・恒等式であり、外部入力の全証明を独立に再構築したものではない。新しい双子素数の無限供給はまだ証明していない。

## 1. 同じ実素数母集団の正の供給

原論文の非負重み a_x(u)=A(u)Psi(u/x)、X_A=Σ a_x(u) を保ち、N1=2u+1, N2=2u+3 とする。任意固定 a>0、y=(log x)^a について、N1 が真素数、2u が平方自由かつ偶数個の素因子、N2 が y-rough である実行の重み総量は ≫_a X_A/(log x · log y)。

- [対数冪の第二近傍粗さへの実移送](PARITY_TWOPOINT_LOG_ROUGH_TRANSFER.md)
- [全双子を除去した同じ実母集団の下界](PARITY_LOG_ROUGH_FALSE_SUPPLY.md)：真の双子行全体は O(X_A/(log x)^2)。除去しても上記の正の供給が残り、十分大きい固定 a なら平方自由な偽第二近傍を確保できる。従って固定対数冪の結果を単独で双子素数の供給へ昇格させられない。

## 2. 第二マスクの正冪レベルへ向けた厳密な簡約

- [dyad-adaptive Cauchy](PARITY_POWER_MASK_ADAPTIVE_REDUCTION.md)：D≤d<2D の各dyadで割当 E=U/(D L^K) を一度だけ変更する。D E V≈x L^-K。対角部の和は x L^C に抑えられ、従来の D の冪損失を除去できる。前後の両Fourier裾もdivisor momentによって扱う。非対角に残る合同と正規化は別。
- [正確な乗法的 coboundary と文字平均](divisor-mask-coboundary-and-character-average.md)：d が平方自由で (d,6)=1、k=dr、z=m'h、z+k=mh'、Q=2|k|d の実非対角行。Q_d は d の素因数だけで支持された Q の全部分とする。Phi(v)=v^-3 mod Q_d、Phi(v)=1 mod Q/Q_d の CRT 定義で、
  m'/m = Phi(z+k)/Phi(z) mod Q
  が元の追加マスクと厳密に一致する。共有dilationでは逆向きの完全乗法位相が相殺する。前稿の追加的な逆位相の Fourier/lift 修正に代わる簡潔な恒等式である。正規化指標平均から得る小時刻テストの保存、二乗文字写像の 2^omega(d) 多重度も整理した。素数proxyの一部比較はDirichlet GRHを外部入力として使う条件付きの評価であり、正冪rough proxyや高時刻積分全体に適用できない。
- [同じcoboundaryと一般グラフ相対評価の限界](PARITY_COBOUNDARY_AND_RELATIVE_GRAPH_LIMIT.md)：一般物理端点に対する Z/d² の評価には実合法raw間の明示反例を構成した。これは原論文の k が対数冪に収まる定理への反例ではなく、正冪 k への仮想的な一般化／coset 版の相対評価への反例である。また実 m,m' による数論的 core に対する反例でもない。実 core ではCRTから Z/(|k|d) の自然な密度尺度を得るが、Cauchy前の割当による精度改善と相殺し、さらに任意対数冪のキャンセルが要る。

## 3. 残余

対角部や逆数位相に新たな冪コストを課さなくてよくなった。一方、実因子の条件付き非対角における相対キャンセルは未証明である。一般端点に一様なグラフノルムを強めるだけでは解決できないことを上の反例が示す。これらは #011 の適用範囲を広げる途中結果であり、正冪レベルの第二近傍下界、まして双子の無限性とは区別する。Leanの追加結果はこのラウンドにはない。

先行: [Round 26](../round-26/README.md)。
