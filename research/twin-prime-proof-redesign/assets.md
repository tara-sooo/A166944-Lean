# 研究資産の再評価

[snapshot.json](snapshot.json) は既存61ブランチのヘッド、各コミットの内容を代表するファイルと blob、Context の19レーンと5正本の固定スナップショットです。旧監査時の55本から増えた枝も含みます。「Lean」は既存の宣言と検証記録、「紙上」は標準定理を含む研究ノートの導出、「有限」は範囲を限った計算です。今回の作業は全履歴の定理の再ビルドではありません。

|系統|使える定理・部分結果|制約、反例、研究上の判断|
|---|---|---|
|原型 A166944、記録位置、5E.3|差分記録は非有界。原型の全記録の双子性から双子無限が従う。有限範囲の記録・位置、移動地平線、再生等に既存 Lean がある|すべての記録が双子であることは双子だけの研究には余分。$M=139$ の実再生は単純なイベント数仮説への反例。原型の目標は独立に保存。[非有界性](https://github.com/tara-sooo/A166944-Lean/blob/75eccd78fe38d046bd05d9ffaab2de38e0d42e41/A166944/RecordBarrier.lean)・[含意](https://github.com/tara-sooo/A166944-Lean/blob/75eccd78fe38d046bd05d9ffaab2de38e0d42e41/A166944/TargetDefs.lean)|
|原型の輪、GCD 増分、Issue 3/4|初回使用・再使用・複合増分を分離する帳簿、q を除いた仮想時計、有限 LOW 証明。特定の高ラベルの二次モーメントなら $o(XB\log B)$ まで弱められる箇所がある|挿入段階の再使用と最終反復を同一視できない。複合増分を持たない変種の定理は原型に戻す補題が必要。[Issue 4](https://github.com/tara-sooo/A166944-Lean/tree/b88669a2178bb2ceade6c0f8ca97f09b1dd7f8f8/research)|
|正向きイベント、直接算術、短区間統合、将来の記録最小値|固定合同円筒、三条件 modular hyperbola 篩、合流後の最小不足を実後続鎖から定義、短い excursion の有理鎖・内生 anchor。浅い請求の上界|短い実経路が必要量を担うこと、深い請求への回復供給が未証明。将来最小値と、空間上の最初の rough 中心 $M(w)$ は異なる。[直接算術](https://github.com/tara-sooo/A166944-Lean/tree/14c6176473bd6b30599d06a02e49cc2679c227ae/research)・[記録最小](https://github.com/tara-sooo/A166944-Lean/tree/ad9a99e4a2c82efb66f5ba5f41985797d1a717e3/research)|
|負 MIN の停止待機・実時計|$6\mid A$ の停止接頭辞で $\liminf W(A)/A<1/4$ と双子無限は同値。$\liminf=0$ も同値。待機の重複を除く集計、時計・高さ・最小競合・条件付き生存に既存 Lean 宣言がある|同じ空間位置でも時計が違えば後続が違う。一つの非有界な始点列の構成に使用。全始点・全時間の待機上界は要求しない。[停止接頭辞](https://github.com/tara-sooo/A166944-Lean/blob/cc6280720ea3c7bc39fdc9bc14d4caeb35aae11c/research/2026-11-26-min-local-negative-stopped-prefix-and-laminar-relay-budget.md)・[Lean](https://github.com/tara-sooo/A166944-Lean/blob/a9f0cc2e1dcaaad4a6f7495e40464bc03a702d7a/research/lean/NegativeMINCore.lean)|
|直接ゼロ着地|自身の最小因子 $p$ で切断した時系列 MIN のゼロ着地集合には $p$ が非有界な元があり、双子はこの集合に入る。閉じた語の変位・時計予算と局所 conductor 制約|非双子では $A+1\ge p^2$ が必要。全偽陽性排除は不要。時系列の $p\le107$ の有限証明書と時計を毎回リセットする変種の有限範囲を混同しない。[直接着地](https://github.com/tara-sooo/A166944-Lean/tree/a60d3b45e50aec5aa30f57428f3edc2ed45b3403/research/direct-zero-landing)|
|時計なし記録最小・貪欲逆像森林|$m(x)=\min(P^-(x-1),P^-(x+1))$。正の $6$ 格子で最初に $m>w$ となる中心 $M(w)$ が、次素数 $q$ に対し $M(w)+1<q^2$ を非有界に満たすことと双子無限は同値。ゼロの直前は双子。旧周期の $2/p$ lift|有限根による全被覆不能で足りる。各盆地が有限・密度ゼロ、全位相の最大修復幅上界はいずれも追加負担。少数根の有限実験は無限列を与えない。[森林](https://github.com/tara-sooo/A166944-Lean/tree/8aed7dfdeeb9cf518b43cf9fb6d00c4bc4cc0733/research/record-greedy-basins)|
|仮想無限軌道、逆時間、語・CRT、帰還行列|固定した履歴の合同円筒、逆時計、静穏密度。$A=683187612$ に四重合流の実例。有限語・行列式で特定の合流様式を排除|有限履歴は巨大な合成隣数の整数へ CRT lift できるが絶対尺度・最小勝者競合・単一の無限軌道は保存されない。緩和反例は実整数の反双子例ではない。[逆時間](https://github.com/tara-sooo/A166944-Lean/tree/9332b4a972c7cd67e1b58f596f5e9428783b49df/research/time-reversal)|
|エントロピー、修復森林、非割引初合流、逆時間ランク|固定 alphabet と選別集団のモーメント、初合流ランク、cap、非双子終点上界。リセット版 $H=(\log R)^{2.90}$ の標識では消失率 $d_H$ の $\liminf d_H<1$ が十分|実重い祖先での長期生存と全 alphabet に戻す際の損が残る。固定辞書・共有ラベルが多くても遠距離の実例がある。$0.287\ldots$ と $0.293$ の差は達成率ではない。[ランク](https://github.com/tara-sooo/A166944-Lean/tree/80f9879c06587740ac0faa0a8275b3d7997a6832/research/uncertified-component-rank)|
|臨界変位、重辺再発火、局所断面|$W_0\ll X^{3/2}/\log^3X$ と初回ラベル予算から $D_{\rm disp}=R_H+O(NX/\log X)$。断面横断数 $K\ll\sqrt X/\log^3X$。$D_{\rm disp}<NX/2$ が非有界列で成立すれば十分。実流入の四形式上界もある|重い物理辺上のタグ別 $R_H$ と段階ごとの旧辺再使用は異なる。新規挿入辺変位 $\ll NX/\log\log X$ は無条件。辺長が小さい鎖でも遠距離合流できる。単一断面の遠隔タグに実合流下限・上限を要求する箇所が残る。[短縮](https://github.com/tara-sooo/A166944-Lean/tree/30100960f2072618db11099e8567a8cc40277dd8/research/independent-route-shortening)・[五仮定横断](https://github.com/tara-sooo/A166944-Lean/tree/d38d9dcc455625346888802db675024616bdf0ec/research/five-assumptions-unconditional-routes)|
|アフィン再発火・隣接ラベル・局所証明書|同一ラベルの実帰還を直線に乗せ、狭帯か小中継で変位節約。疎な広帯域の一部分、特定高ラベルの直接流入も評価|合同・時計の局所制約を満たす緩和配置でも中継が架空な例がある。適用できる集団が実変位のどれだけを負担するかの下界が再開条件。[適用監査](https://github.com/tara-sooo/A166944-Lean/tree/4c06d480b783b0567c4e5e1067b0164e0338fb72/research/affine-thread-scope-audit)|
|素数選択自由、AND 閉包、適応的迂回|固定 $a>0$ の許容 $q$ に対し $m(x)\ge q^a$ を要求するモデルで全辺長 $W_a\ll_a Xw/\log^3w$。横断源より多い頂点素な停止経路で双子。自由選択が実際に flow を増やす有限例|全始点を許すと閉包外存在が既に真の終点存在を含む。二高ラベル源の大部分が、次の高ラベル／真停止に指定した短中継だけでは到達しない前進上界がある。[総合監査](https://github.com/tara-sooo/A166944-Lean/tree/9d073f9c31366e20f9bb45efd2b8efa35596a1e8/research/independent-comprehensive-audit)・[前進障害](https://github.com/tara-sooo/A166944-Lean/tree/b3a10d39512bf845158a4a998252559b226d9ac5/research/cut-adaptive-prime-bypass-audit)|
|六形式篩、二段回避|取り除いた旧 0/1 短出口に代わる人工ゲートの局所平均は $\ll(H+1)L+B+1+h(\log L)^C/L^6$、全域の末項は $w(\log L)^C/L^{22/5}$。$L=\log X$、局所 $h=X^\kappa$, $\kappa<1/2$、$H,B$ は適切な小冪|$qr$ が臨界のとき全六形式の篩を一様には使えない。容量上界は真停止の供給下界を生まない。同じ cut で完全停止集合の個数が人工容量を上回れば十分。[六形式 §§4–7](https://github.com/tara-sooo/A166944-Lean/blob/ce8dc5c51d8c539afa80da27bdb15be89bb4ed83/research/cut-six-form-gate-peeling/README.md)|
|増加深度の分岐、終点集合の重複、段階補充|$t\asymp(\log\log X)^{1/4}$ 段の相異なる中間終点、一段補充と完全停止集合の和。$q>\operatorname{diam}E+2$ では初回重複ゼロ。全て人工の停止木を増大できる CRT 構成|多項式 rough な macro 終点を持つ始点の割合には $L^{-2+o(1)}$ の上界。$w=8009$ の実整数上で、直後の行き先が互いに素でも完全停止集合は同じ172個（真169、人工3）。旧周期の平均を物理 slab に無条件移送できない。[分岐・補充 §§3–7](https://github.com/tara-sooo/A166944-Lean/blob/863a8cf4dc3103f47ea0a8003d040317875272bf/research/reusable-branching-endpoint-overlap/README.md)|
|平方根直下・適応的 Fermat|各隣数 $n$ の許容最初の平方中心 $M_0$ から $F(n)=M_0-\lceil\sqrt{M_0^2-n}\rceil$ を作ると $m(x)>\max(F(x-1),F(x+1))$ は双子と同値。平方影なしで偽陽性排除、一平方窓では合成候補の側が mod 3 で決まる|$h=o(w)$ なら内部辺は $q\le h+1$ で確定。失敗候補の平均の小ささは成功窓の存在を与えない。任意始点・長さゼロを許した無限成功は元予想と同値。[単一点証明書](https://github.com/tara-sooo/A166944-Lean/blob/37487c84df60b0d1835828c4f7c252cbf6c79a6d/research/near-square-single-witness/README.md)|
|条件付き prime leaves、半約数、XXXI–XXXVII、Green64|片側残余、実セル共分散、二標識の非着色・片側符号・片側素数の法則。GRH 下の指定 $(2\text{–}4)\times2$ 因子族の正の下界。Green64 の実シフトで奇数 $\Omega$|葉 $100272$ の $+1$ 側は $197\cdot509$。旧半約数検出器には奇数個 $\ge5$ の正寄与が残る。両周辺から同時符号は出ない。人工 matching は統計の識別不足。XXXI の無条件化と Green64 の台の制約は各論へ。[実セル](analytic.md)・[三因子・原定理](chen.md)|

実装で直接参照できる Lean 宣言には `A166944Research.difference_records_unbounded`、`unbounded_greater_twin_primes_of_target`、`firstEvent_minimum_label`、`unbounded_of_liveGap`、`center_only_coalescence_false` があります。`unbounded_of_liveGap` に渡すのは元の `LiveGapTarget` です。新しい実区間での収支がその仮定を満たす証明がなければ、形式的な橋は架かりません。

## 物理区間における補充の保存式

固定した正の $6$ 格子区間 $V=(J,J+h]$ と始点 $S\subseteq V$ を選びます。許容辺は $x\to x-d(r)$、$r\ge5$ は $x^2-1$ を割る素数、$d(r)=r\pm1$ は $6$ の倍数。区間外への辺は使いません。素数を一つずつ昇順に追加し、新しい上限を $q_i$ とします。旧辺が残る全 replay に限ります。強制最小ラベルの時計、動く trap や窓にはそのまま適用できません。

$R_i=\{v\in V:m(v)>q_i\}$、$E_i=R_i\cap\operatorname{Reach}_i(S)$、$U_i=R_i\setminus E_i$。長さゼロも許します。$R_i\subset R_{i-1}$、$E_{i-1}\cap R_i\subset E_i$。新規捕捉を $C_i=E_i\setminus(E_{i-1}\cap R_i)$ とすると、
$$
 U_{i-1}=U_i\ \dot\cup\ C_i\ \dot\cup\ (U_{i-1}\setminus R_i).
$$
未到達点は、未到達のまま残る、rough なうちに初めて捕捉される、未到達のまま rough でなくなる、の三通りです。従って $\sum_{i>k}|C_i|\le|U_k|$。捕捉を段階間で二回使えません。$S=V$ なら初めから $U=\varnothing$。$q_i>h+1$ の素数を一つ追加しても、辺長は少なくとも $q_i-1>h$ なので $C_i=\varnothing$。複数の素数をまとめて追加する場合にも保存式は成立します。新規捕捉がゼロとなる十分条件は、その段階で加えた全ての素数が $h+1$ を越えることです。短い窓の後期では、低ラベルで既に捕捉した座標のうち一つが残ることが必要です。全ての始点について別々に数えた補充を同じ座標の供給として加えることはできません。

## 密度を要求しない代替

最初の rough 中心 $M(w)$ を使う案では、有限双子と仮定して現れる先頭の空区間を、各点の最小因子で一意に分類します。大小の素因子による被覆を同じ絶対座標で数え、重複の下界を差し引いた総容量が区間内の格子点より小さければ穴を得ます。固定輪の $2/q$ 損失からこの不等式は出ていません。

直接ゼロの非有界集合を使う案では、実勝者の再使用間隔・時計供給予算から、選んだ $A$ の最小因子と $A$ の平方根の差を評価し、$m(A)>V(A)$ か $W(A)/A<1/4$ の固定余裕を強制します。共有するのは同じ整数上の判定です。時計の異なる軌道を同一化する橋は仮定しません。一組の供給に成功すれば、平均経路の密度目標も人工容量の改善も不要になります。
