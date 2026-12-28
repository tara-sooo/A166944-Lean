# Round 31 — 非零holonomyを含む第四traceの範囲拡大、正の比較の高域化

今回の中心はRound30の極端な不均衡域の評価を、実積が等しくない場合まで拡張すること。すべて紙上の評価であり、双子素数の無限性は未証明。

## 1. 実同一閉路の第四trace評価を拡張

- [固定冪rough proxyによる全固定偶数trace](fixed-power-proxy-all-even-holonomy.md)：Round30で設計した真・参照因子の行間相互既約性を使うことで、proper arcの零translationが非退化閉路で起こらないことを示す。実の因子共有表を任意固定kで扱い、以前の厳密holonomy高さ範囲で全固定偶数traceの正冪節約へ一般化。k増加が単調な利得を与えるわけではない。
- [小さい非零holonomyを含むtrace](small-nonzero-holonomy-trace.md)：実差Δがゼロでない枝では閉路方程式から初期頂点が一意に決まる。実積PとP−Δのordered factorizationを数え、非零枝の相対費用を V^k D^(3k)/U² に抑えた。零枝の処理と合わせ、**U≥V^(k/2)D^(3k/2)x^ε0** というより広い高さ条件で偶数traceの正冪節約を得る。特にk=4では v=log V/log x <1/3−2θ（D≤x^θ、固定の余裕あり）まで第四traceの正冪節約を拡張する。旧範囲v<1/4−θからの実質的改善で、全域でも射影の評価でもない。

## 2. 指標成分と実因子を払う比較

[固定冪proxyの精度改善と逆向きallocation](fixed-power-proxy-and-switched-allocation.md)：Dirichlet GRHを外部入力に、固定冪rough数の非主要指標Mellin平方根評価を対数損精度へ改善。元の実nが素数である列では低導体の除去範囲を max{V,√U V^(1/4)}/log^B x まで伸ばした。別に真のn,hを固定する逆向き比較によって、**実際のhの全大域因子係数を保持**したまま、e側の局所条件と一部実素因子pinを支払う。高さ条件あり、e側全ordinary積と高導体例外空間の相対評価は未達。

## 3. 同じ実半素数上の単一high-only比較

[実低域条件付きのSelberg二次式](PARITY_SWITCHED_LOW_CONDITIONED_QUADRATIC.md)：R30の一つのSelberg最適二次式を変更せず、すでに実分布が分かる低素数粗さを厳密に課してから上界を評価する。モデルの係数e^γ<2を維持、未知部分は全素因子が低cutoffを超える法だけになる。実条件付き分布は対数冪域まで確立、有限CRT法では旧条件より新条件が厳密に弱い対照を作成。対照は実物理半素数のfactor-size条件を満たす主張ではない。長い低cutoffを採る場合のd,rの互いに素という合同整理、短いcutoffでの強い対数分布の別版も記載。実固定正冪の単一正誤差とprime-forcing条件は未証。

## 4. 真の途中合同タグと既存端点の全経路

[全original経路ordered terminal events](all-original-ordered-terminal-events.md)：R29で得たfarのみのordered tuple期待数を強化。途中の指定合同類と最後の真端点集合に対し、nearを含む**全実経路**上の順序付き訪問期待数、および稀な途中タグでのイベント確率を、端点質量の自然尺度まで相対評価する。長いnear-runを任意対数冪尾部で支払い、短いnear到達を実marked block kernelと端点追加素数上篩で評価する。最後の実端点質量が所定下界を持つときの定理であり、その独立供給自体はまだない。

外部入力は前回と同様（公式#011、Dirichlet GRH、Hughes等について各稿で明示）。既存成果を変更せず別稿として追加した。Lean新規定理はない。残余は実proxy差の高導体・例外空間への射影、実半素数のhigh-only二次比較、真prime-forcing条件であり、途中のroughnessや高端点選別を解決済みとはしない。

前回: [Round 30](../round-30/README.md)。
