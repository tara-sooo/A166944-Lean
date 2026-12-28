# Round 29 — 例外固有空間の共通化、実半素数の弱い十分評価、順序付き実経路

## 1. 双子素数に向けた算術比較の絞り込み

- [最小素因子が小さい冪領域の直接Buchstab評価](PARITY_POWER_ROUGH_SMALL_LEAST_BUCHSTAB.md)：候補の実分布から、第二近傍の固定冪粗さを保ちつつ第一近傍の小最小素因子領域を近正確に差し引く。深さを各素因子に合わせ、誤差は (O(e^{-c/\epsilon})) の尺度で、最初のcutoffの逆冪を失わない。これは最初のcutoffを直接上げることと同じ残余を与える。Round28の平衡域除去と合わせ、固定compactな中間冪領域だけが残る。
- [高い半素数領域の実switched level](PARITY_HIGH_SEMIPRIME_SWITCHED_LEVEL.md)：第二マスクを課す前の同一実半素数集団の主項を厳密に求め、全高領域のBuchstab係数がlog2であることを利用。小固定正冪のswitch後分布があれば上界の係数2未満で十分（低・中領域は別）。同じ実半素数上で任意の固定対数冪までのswitched分布を示し、その粗さ主項も得た。現在の最小因子pin後の標準上篩は必要精度に達しない。固定正冪のswitch後分布は未証。
- [実大素因子個数と片側実素数残余](macro-counts-and-one-sided-prime-residual.md)：Round28の局所円筒からさらに、固定数の実大素因子個数条件を含む比較を固定相対精度で示した。またDirichlet GRHを外部入力に、片側の残余が真の素数という大域条件を明示的な高さ範囲で完全に払う。両側の真素数残余や全ordinary factor slotsにそのまま拡張できない。
- [同一真四行の代数とaggregate例外固有空間](masked-four-row-spectral.md)：真の割当条件を保持し、非平衡時には異なるnを持つ共有矩形が存在できないことを示した。Cauchyで使う全導体を一つの演算子へまとめ、共通の正の例外固有空間の次元を O((U/V) · log^C x) まで縮小する二つの計算を得た。これは導体の冪因子を除去する実構造定理である。実proxy差のこの空間への射影に必要な評価は未証明。単なる非退化矩形の不在からexpansionを仮定しない。なお初期稿の対角gcdに関する誤りは監査の指摘により撤回し、隣接gcdと積のgcdに限定した修正版のみ保存する。

第一近傍のprime抽出に対する第二近傍の正冪粗さの供給でさえ、現在は上記の残余評価が必要である。これに加えて、[Round26のprime-forcing coset選別](../round-26/small-level-signed-transfer.md) に必要な実大域素因数条件の支払いも未完であり、第二近傍の固定小冪roughnessそのものを双子素数証明とはしない。

## 2. 実経路の順序付き訪問

- [相対精度を持つ実consecutive prime tags](ordered-relative-prime-tags.md)：加速到着測度の両側相対domination（任意固定逆対数冪のadditive誤差付き）を得る。離れたlog-height箱で指定した素数合同類と、最後の任意実tag集合に対し、同じ実lineageの順序付き連続訪問を近相対精度で評価する。任意の中間部分集合では積の法則が偽になる実対照も含む。
- [途中のfar訪問を飛ばす全実ordered tag法則](skipped-far-ordered-tag-law.md)：細胞Green上界・下界を比較し、途中任意のfar訪問を許す全部の順序付きtuple期待数まで積法則を得る。稀な合同類や実終端tagに関する条件付きイベント版も扱う。near込みへの移転には追記の制限がある。最後の真終端tagが実際に十分な質量を持つことを要求する点は変わらず、未知終端の供給そのものではない。

## 3. 有限代数のLean検証

[MaskedRowKernel.lean](MaskedRowKernel.lean) は実マスクの逆三乗coboundaryの分母を払った合同、三次式と判別式・実単根枝に対応する導関数合同、四行の行列式、共通allocationとmaskを持つ短列の一致など、純粋整数の17定理を形式化。Lean 4.33.1で warningAsError / hasSorry禁止、CLI exit 0、全宣言の公理は標準3公理以内。独立再生も成功。実行記録は [masked-row-kernel-lean.txt](masked-row-kernel-lean.txt)。素数分布・相対Type II・解析的射影評価はこのLean結果に含まれない。

外部定理（公式#011、公式Dirichlet GRH、Hughes等）は各稿記載の範囲で採用。AR統括・研究員による紙上の新結果とLean有限核を区別する。双子素数の無限性は引き続き未証明である。

前回: [Round 28](../round-28/README.md)。
