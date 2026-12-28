# Round 35 — 実ordinary因子から中間導体全域を除去、真harmonic配分費用の回収

本roundも双子素数の無限性は未証明。外部定理入力、物理行列対象、未証比較は各稿に明記する。

## 1. 指定少数導体から、全中間高導体域の作用素除去へ

[実分母familyのgreedy grouping](grouped-high-conductors-greedy-removal.md)：R34は指定J個の高導体をJ費用で除去した。今回は同じ真原始指標成分を有理加法周波数へ移し、共通分母またはpairwise lcmの小さいfamilyのsynthesisの費用を一つのblockで払う。実ordinary slotの幾何的band高さからfの≤2D部分をx^{C_geom θ}で制御し、残る実素因数からgreedy divisorを取ることで、十分小θの下、**V<f≤√(UV/(S P0))/L^B** の全実原始導体の作用素除去を得た。P0=x^η0は実ordinary最大素因数上限でη0は先に大r0を選べば極小固定。R32の同じd別圧縮を保持。トップ導体f≈U/Sの全指標×位相dictionaryの作用素は単純な周波数synthesisだけでは縮まらないことも、実diagonalで明示。残るトップ域のB係数との共同作用と真α射影は未証明。

## 2. 実物理配分のharmonic正規化

- [実slot profileの行・列moments](harmonic-physical-slot-profile.md)：真n prime、真m R-rough、固定冪slack Sで、全低bandスロットの正のharmonic mass H_Q を保った一様行上界、条件付きh側の実slot count k_jを保った列上界を証明した。群のs-marksを実lcmで数え、d-maskのCRTも保持。e/hを勝手に独立化する場合に低bandごと2^r0の費用が現れることを明示。
- [真branch-aware harmonic Cauchy](branch-aware-harmonic-weighted-cauchy.md)：この費用を元のsmooth allocation branch partition（各実tupleの非負総和≤1）を使い回収。固定e_hiの真低branch profile B_eに対してΣ_e B_e/e≪H_Q。同じ物理Cauchyの外側・内側両方を重み付けして元のsplit entropyとK/Sの不要な損失を除いた。weighted Gramの冪rank、例外射影に必要な対数精度を自然harmonic scaleに合わせて再計算。ここまででは実macro roughnessの追加1/Lをまだ払っておらず、真の符号付き比較も未達。

## 3. 実Rayleigh係数のfactorization

[Macro切断後の分割と小fragment LS](PARITY_MACRO_TRIM_FACTOR_SPLIT.md)：残存lcm dがR²近傍ならsmall-prime部分に固定の対数質量があることからcanonical fragmentを作る。元の実λ_d=Σ_[e,f]=d ρ_eρ_fをgcd分割と補助Euler和で分ける。単純な一積への分解は実prime 2×2の非零detで否定され、複数積の分離とstandard well-factorabilityを区別。小fragmentのprimitive conductor LS条件を明示。

[滑らかな実係数分割](PARITY_MACRO_TRIM_SMOOTH_FACTORIZATION.md)：元R32点別上界を用いて硬cutoffを短い相対幅で平滑化し、同じ実signed testにおける絶対重み誤差を任意逆対数冪に抑制。高いMellin周波数を必要としない分離が得られる。この係数近似は実物理pairingの不足するrelative savingを自動で与えない。切断後の単一Rayleigh比較が残る。

## 4. 典型単一rootでの大部分ラベルとrare source罰金

[dyadic paletteと真tag condition](typical-root-dyadic-palette-and-tag-penalty.md)：R34全ラベル同時保証c<1/2とは別に、任意c<1に対し、同一の典型rootでT=(log X)^cの真prime dyadの大部分に定量的訪問・多重度下界を与える。真antichainのlog budget、実known-terminal dyadの質量を保った訪問下界、rare root tagに条件付けしたときの明示的罰金も得た。未知の真端点の生成には至らない。

前回: [Round 34](../round-34/README.md)。
