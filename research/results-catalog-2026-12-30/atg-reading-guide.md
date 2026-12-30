# ATG R001–150 読書案内：8つの転機

**固定コミット `c08ec3ad8ea92518994e1d2aee1b26264da713ee`。** 全ラウンドの索引ではなく、方法が変わった理由と成果を理解するための入口。初回R01の3ファイルは研究ディレクトリ直下にあり、独立した `round-01/` はない。

双子素数予想・通常のコラッツ予想・少なくとも一方が真という選言はいずれも未証明。まず [R150最終判定][150] と [技術的引き継ぎ][handoff] を読むと、今回の到着点が分かる。

## 1. 初期資料・R02：実整数の下降経路と有限証明

6の倍数の両隣を調べ、その実際の素因子に応じて下降する。当初の目的は、十分な始点を真の双子終点へ分離して運ぶことだった。切断面の境界停止と経路の合流が障害になる。

[Packets.lean][packets] は抽象的な合流費用の有限証明。[R02の逆数核][reciprocal] では実整数経路の階数が高くても全始点が一つの境界に吸収され得ることを確認した。[R02全体案内][02] に各局所評価がある。

続いて、素数 \(p>3\) の隣を、\(p\equiv5\bmod6\) なら \(p+2\)、\(p\equiv1\bmod6\) なら \(p-2\) とし、素数なら停止、合成数なら全素因子に枝分かれする別の履歴を扱う。[PrimeHistoryEnvelope.lean][envelope] がその有限履歴の存在を証明する。終端数無限の証明ではない。

## 2. R03–21：アデール比較から、実際の組を測る統計量へ

履歴の葉、トレースや比を共有する多数の真素数を構成し、各有限素点の階数不足と大域費用を比較した。[R09の中心付き5地点テンソル][centre] は、証人の重複や分母を扱う特定配置では予算に余裕が残ると示す。Etoの比較定理の指定条件を用いた紙上結果で、ATG全般の不可能定理ではない。

[R13の二点統計][13] は同じ完全乗法的重みを \(n,n+2\) に施し、双子以外の誤認の総量を小さくした。模型で得た正の参照量を実際の母集団へ移す下界は未証。[R21の初到達分布][passage] では実履歴の下降過程を確率的に比較した。Hughesの外部定理を用いた結果である。[境界の対照][common21] にあるように、似た下降法則は \(p-1\) の履歴にも成立するが、その終端は2だけである。

## 3. R26–54：同じ候補上の正の模型主項と、相対符号比較

「模型では正、有限双子の仮定下では真の量が非正」となる同一候補・同一重みを作ったのが [R44の全候補比較][44]。必要な真の素数側への比較は未証である。

[R48の固定高ラベルでの収縮][48] と [Selberg平方・有限位相][48phase] では、実配置を保って多くの項を評価した。ただし固定ラベルごとの任意対数冪の絶対節約は、全ラベルの和や自然な逆素数重みに対する相対精度へ自動では移らない。有限Lean検算は閉路・合同式の補題で、実際の素数相関を証明したものではない。

## 4. R55：二つの分散の差で双子素数を測る

実履歴に内部素数23が現れる回数を \(F(n)\) とする。[R55の分散差][55] では、素数母集団と6と互いに素な整数の母集団を比較し、各分散 \(V_P,V_A\)、素数数 \(N\)、素数側平均 \(\mu_P\) に対して

\[
T_2(X)=\frac{N}{2\mu_P^2}(V_P-V_A)+O(X/(\log X)^{2+\delta})
\]

を得た。Hughes等の外部解析入力に基づく漸近定理である。必要なのは個々の分散の大きさではなく、差の独立な下界。[有限検算][55finite] では逆に、\(X=64\) の双子組数は3なのに主項が負となることも確認している。有限の符号を漸近下界に代用できない。

## 5. R58–80：有限終端を仮定した圧力と、実履歴の供給

[R69の有限状態文法][69] は有限な終端から生成する木に葉の重みと剰余類を付け、順序付き・順序なしの木の収束条件と容量の限界を調べた。有限標本の重みは探索値であって真の漸近係数ではない。合同条件を満たす木の全てが真素数になるわけでもない。

[R72の真の親素数の抽出][72] は特定の希薄な子を持つ親の相対下界を平方根の範囲を超えて調べた。Pascadi・Hughes・Dirichlet GRH等の外部入力付き。[R79の実際の木の構成][79] へ進むと、指定した高い子や状態を保つ真の履歴の供給が強まった。内部の親を増やすことと、新しい双子終端を増やすことは別である。

## 6. R78–115：Collatzとの共通理論

ユーザーが示したPrice・Crnjakの証明は緩和Collatzに関するもの。[R78の原典比較][78] では、有限被覆と両端縮約を実履歴に移せる範囲と、素数性を移せない範囲を確認した。

[R83の書換え商][83] は通常Collatzの合流成分が一つ、ATG終端対が無限という目標を同じ代数的枠に置くが、階数の条件は逆方向で同値ではない。[R87の根ごとの終端分布][87]、[R88の到達時間][88] はHughesにより実履歴の法則を精密化したが、終端有限とも両立する。

[R115の距離定理][115] では真の高い素数履歴間の**無向**緩和Collatz距離を対数規模で評価した。有向の短い経路や通常Collatzの全始点収束とは違う。有限語はLeanで確認したが、外部の緩和Collatz証明一式を独立再構築したとはしていない。

## 7. R117–142：差2を固定した符号付き勘定

[R124の台帳][124] は実素数・半素数の対で有利な寄与を評価し、残る符号付き上界を明示する。負の項に正の上篩をそのまま使えば不等号の向きが逆転する。

[R126の偶奇対照 \(C^*\)][126] は本物の素因数と多くの篩主項を保つが、差2を強制しない非負測度。双子項なしで既知の比較に一致するため、欠けた条件を特定できる。実固定差2の反例ではない。[R137の両素因子テスト][137] と [R138の全域・粗い部分の区別][138] は追加観測の限界を検証した。

[R140の平方根反射][140] は一定以上の奇数因子次数の寄与を点ごとに消す。[R142の両端行列][142] の全行列主項も同じ純粋な対照と両立する。有限代数や重みの精密化は進んだが、全残余の真の符号は得られなかった。

## 8. R143–150：最後に固定した未解項と、共同軸の壁

[R143の合成平方根重み][143] は一度ずつ数える実際の対の積 \(n(n+2)\) を対象とする。9次多項式による全体主項は \(+1M\)、\(M=\Pi_2x/\log^2 x\)。[R144の低次数評価][144] まで組み合わせ、双子以外の合計4因子以下の寄与を \(-0.9016M+o(M)\) 以下にした。合計5因子以上の符号付き総和 \(R\) に対して、

\[
N_2(x)/M\ge1.9016-R/M+o(1)
\]

が得られる。無限に大きな区間で残余をこの閾値より一定幅だけ小さく抑える独立上界が、**なお未証**である。この閾値は方法の十分条件。[R143の対照計算][143model] は全体主項だけでは閉じない理由を示す。[R147の欠けた一項][147] でも他の全次数の独立値から素数×素数の項は決まらないと確認した。

共同軸の [R137の実素数族][selector] から [R145の実供給][145] では、有限終端とCollatz反例を仮定すると、全終端を直接持つ固定数列で親と実素因子の成分が異なる例が素数規模で生じる（外部GRH・合流・前像密度入力付き）。これに反する評価を**全終端の有限性から**導けなかった。[終端境界の試験][145boundary] も、狭い実集団の終端分布で成分を代用できないことを示す。[R149の重複を除いた実集団][149] では一世代奥の終端指定を高次数項に入れたが、異なる二成分のどちらも正の寄与にとどまった。二つの予想の選言は未証のままR150で研究を休止した。

## もう二つの読み筋

### 実在する素数祖先だけを追う（R108–117）

[R108][108] → [R110][110] → [R112][112] は、GRHなしで真の素数を始点に選べる経路。R108は指定した二つの最小素因子を持つ平方自由な隣数が3〜6因子、R110は指定した最小素因子 \(q>x^{1/8}\) を持ち、残りが1または2素因子という実母集団を得た。R112ではこの供給を固定有限木へ組み立て、所定の高さ窓の実葉タプルを指定最小子として実現する多数の真の親を得る（葉の逆数重みで例外が任意固定対数冪より小さい）。古典BFI等の無条件解析定理に基づく紙上証明で、積分定数の有限検算とは別である。指定内部頂点は非終端であり、新しい双子を供給しない。

転換理由は [R117戦略見直し][117] にある（R115時点の判定をR117に記録）。この実祖先供給やATG模型を増やすのではなく、既に正の下界がある通常Chen篩を出発点にし、**同じ真素数・差2・重みのメビウス符号和**を片側から評価する方針を選んだ。

### 論理・計算可能性の接点を追う（R125–132）

[R125][125] の対照は、時計を外した通常Collatzの1到達述語を加法に加えると、予想真ならPresburgerの範囲、偽なら乗法が定義できる一方、ATGの真終端の直接整除関係だけを加法に加えた還元構造は、双子有限ならPresburgerの範囲、無限なら乗法が定義できる、という**逆向きの二分法**。Collatz側の乗法は外部原稿[D]、ATGの実直接辺から整除への抽出はGreen–Taoを用いる紙上結果。元の全素数構造や任意時刻到達述語とは区別する。両構造の複雑性が必ず一致する、または必ず異なるという非循環な定理は得られておらず、真偽を結ぶ含意も未証である。

[R129][129] は通常の1到達と、\(n+1\) が真の双子の小さい端点 \(t>3\) で割れることを一つの0–1列 \(S(n)\) にした。外部Monks定理と有限合流式から「5連続の0がない」ことが通常Collatzと同値、任意長の1連続は双子無限と同値。整除だけの密度をθとすると、下Banach密度はCollatz真ならθ、偽なら0、上Banach密度は双子無限なら1、有限ならθ。一方の語の条件から他方を導けない。有限合流式のみLean確認。

[R132][132] は別の論理的接点。外部AxiomMathの正の奇数先祖密度定理から、上自然密度1の1到達なら通常Collatzが従う。さらに**普通の自然密度が存在するという条件**の下、Taoの初到達分布比較を用いて、1到達集合の判定と密度の精度指定近似がTuring同値となる。密度存在・判定不能性そのもの、またこれを通じた双子との含意は主張しない。

## 目的別の読み方と検証

- 全体を知る：R150 → R143 → R145。
- 篩・ATG：R02 → R09 → R44/R48 → R124/R126 → R143。
- 確率・履歴統計：R55 → R69 → R87/R88 → R142。
- Collatzとの接点：R78 → R83 → R115 → R137 → R145。

[FinalHandoff.lean][lean150] と [再生・検証範囲][verify150] は、公式Lean 4.33.1による有限の論理・整数勘定の核と証明書の検査範囲を示す。解析定理や両予想の証明ではない。外部入力は各論文に明記され、内部独立監査は外部査読や外部依存全体の再ビルドを意味しない。


[150]: https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-150/README.md
[handoff]: https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-150/proof-status-and-restart-conditions.md
[packets]: https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/Packets.lean
[reciprocal]: https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-02/reciprocal-kernel.md
[envelope]: https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-02/PrimeHistoryEnvelope.lean
[02]: https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-02/README.md
[centre]: https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-09/centre.md
[13]: https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-13/positive-two-point-transfer.md
[passage]: https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-21/whole-first-passage.md
[common21]: https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-21/common-boundary-obstruction.md
[44]: https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-44/full-carrier-cyclic-signed-comparator.md
[48]: https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-48/fixed-high-tag-fibre-moment.md
[48phase]: https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-48/selberg-square-finite-phase-prime-atom.md
[55]: https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-55/variance-gap.md
[55finite]: https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-55/finite.md
[69]: https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-69/terminal-gated-tree-capacity-and-obstructions.md
[72]: https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-72/relative-prime-extraction-beyond-half-and-near-full-single-tag.md
[79]: https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-79/README.md
[78]: https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-78/relaxed-collatz-certificates-and-genuine-prime-tree-shadowing.md
[83]: https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-83/rewriting-boundaries-persistent-rank-and-transport-tightness.md
[87]: https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-87/actual-root-harmonic-variance-and-oriented-tv.md
[88]: https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-88/actual-log-share-terminal-hitting-time-and-quenched-joint-clt.md
[115]: https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-115/two-sided-relaxed-collatz-distances-on-actual-prime-genealogies.md
[124]: https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-124/ledger.md
[126]: https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-126/parity-countermeasure-for-the-fixed-chen-ledger.md
[137]: https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-137/whole-raw-rectangle-kernel-and-rough-mask.md
[138]: https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-138/r138-whole-kernel-versus-physical-low-union-copy.md
[140]: https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-140/README.md
[142]: https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-142/r142-two-ended-half-kernel-model-and-absolute-compactification.md
[143]: https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-143/combined-product-critical-half.md
[144]: https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-144/r143-combined-prime-three.md
[143model]: https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-143/r143-combined-half-pure-parity-model-exact-accounts.md
[147]: https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-147/generalized-moments-and-the-one-missing-cell.md
[selector]: https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-137/computable-component-selector-with-fixed-terminal-children.md
[145]: https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-145/prime-scale-cross-edges-with-logarithmic-ordinary-hits.md
[145boundary]: https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-145/r145-relative-complete-terminal-boundary-obstruction-on-pinned-components.md
[149]: https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-149/README.md
[lean150]: https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-150/FinalHandoff.lean
[verify150]: https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-150/verification.md
[108]: https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-108/README.md
[110]: https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-110/README.md
[112]: https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-112/README.md
[117]: https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-117/README.md
[125]: https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-125/README.md
[129]: https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-129/README.md
[132]: https://github.com/tara-sooo/A166944-Lean/blob/c08ec3ad8ea92518994e1d2aee1b26264da713ee/research/atg-twin-prime-history/round-132/README.md
