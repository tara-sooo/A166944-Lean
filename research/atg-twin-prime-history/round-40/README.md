# Round 40 — 固定群・小定数精度の実グラフ比較と真の自然密度

双子素数の無限性は未証明。独立数学監査済みの紙上評価であり、解析部分をLeanで再生したものではない。

## 1. 低い素数群の実グラフとexact count
- [PARITY_FIXED_GROUP_CONSTANT_GRAPH.md](PARITY_FIXED_GROUP_CONSTANT_GRAPH.md)：固定個数のpolylog素数群、J=H^a、任意指定の小さい固定定数誤差に向けた理想比較・物理moment・長coset endpoint pairingを再評価。CRT、memory、dirty transfer、equality rankを実予算で支払う。exact-count射影Pはmark-independentで元のdamped operatorの部分比較を保つが、任意位置のq0=1への拡張ではない。固定幅ordinary slot付きの真整数carrier ≍x/L も構成。真素数差分を含む全算術比較は未証明。
- [PARITY_FIXED_GROUP_GROWING_J_IDEAL_BARRIER.md](PARITY_FIXED_GROUP_GROWING_J_IDEAL_BARRIER.md)：固定probe数m・ellでJだけをいくら増やしても、共有座標の対称Hoeffding testと有限次数外挿により一般ideal normに J非依存下界 exp(-O((m+ell)G))。固定群の任意対数冪gainをこれだけでは得られない、小定数目標とは整合。
- [exact-polylog-group-count-carriers.md](exact-polylog-group-count-carriers.md)：M=H^aの真の指定素数集合と各v=1をpin。長い自由整数円筒ではprimitive符号付固定冪sまで各pinの相対主項を得る（(B+2)xi<nu）。別途、長い実単一素数APはDirichlet GRHで同じ正規化相対分布に全指定pinを移送。稀なexact countのfactorial正規化を誤差評価後に無理に割ることは不要。符号とprimalityの同時比較、二素数、全factorization-weightは未証明。

## 2. 自然重みでの実物理配分と二端密度
[constant-accuracy-prefix-and-joint-endpoint-norm.md](constant-accuracy-prefix-and-joint-endpoint-norm.md)：ordinary allocationの補助枝を固定上位で停止、元の真候補と全低slotを残したままFourier全変動を定数化。近対角帯を同一Gramと真上篩で任意小定数寄与まで削除。exact count状態の一端L²はZH_h/L²であり、一般のδ graph normだけでは二端積密度を出さない（実coreのsharpnessも確認）。長い共同CRT U²/Z>=power条件下、実ordinary/group pin付きの両rough整数を積密度H_hH_h'/L⁴で上から評価、ordinary共通因子を明示的に合算。まだ符号なし評価で、graph normとの単純積は不可。

## 3. 真alphaの短縮法
[alpha-tested-mobius-tail-and-far-contraction.md](alpha-tested-mobius-tail-and-far-contraction.md)：Dirichlet GRHと真のalphaのMellin-Besselを使い、high fでもMöbius縮約法r<=sqrt(UV/S)/L^Bを実tested energyから除去。近接導手を除いたfar二次形へ帰着。全character-gridのtrue alpha energyの大半が高導手に残る事実と、outerの縮約法除去は区別する。middle CRT残余の全除去・far交差比較は未証明。

## 4. 全葉真端点となる浅い履歴
[complete-shallow-terminal-tree-size.md](complete-shallow-terminal-tree-size.md)：実q<=sqrt(p+2)辺を残せば全非終端が少なくとも1子を持つ。log(p-2)の正確半減と正のshifted log budget。古典BVのみで全葉数・node数の平均のlog冪指数はβ*=0.641185...、しかし既知真端点ひとつの多重度も同一の平均指数を達成する。新端点供給にはならない。

前回: [Round 39](../round-39/README.md)。
