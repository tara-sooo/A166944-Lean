# Astra Max 第4回研究引き継ぎ — 高密度HIGHの大域的上方輸送と直接双子素数十分条件

2026-11-29 JST。対象リポジトリ `tara-sooo/A166944-Lean`、研究ブランチ `research/min-negative-lean-live-survival`、Issue #10（親 #1）。
研究基準スナップショット: `5f75beaf077ff5112b8cf40068d50e845d4b270e`。これは第4回投入前の基準であり、新しいコミットがあれば差分を確認する。

## 1. 研究目的と今回の優先順位

最終目標は無条件の双子素数予想の証明、独立検証、Lean形式化。今回の主対象は、既に占有された密度規模の実HIGH集団を、発火を続けながら以前の最大高さを超える固定指数へ輸送する原理、およびその原理を近平方根での双子素数抽出へ結合することである。

最初に以下の最新の直接十分条件（§4）を調べ、制約が強すぎるなら条件自体を緩和するか、別の直接証明経路（§7）を採用してよい。0.35 pilot、M85（0.4）は有用な中間目標だが終了条件ではない。出発集団を取り直して低指数からのHIGHを構成すること、既存の小さい相対増分や有限長の発火列を増やすことだけでは今回の核心を解いたことにならない。十分条件の追加より、それを満たす実軌道の正の密度下界に優先的に推論予算を使う。

現状はプロジェクト内の暫定評価4.84～4.85付近。静的 .3381、既存高密度HIGH .2855～.2856 などの解析的成果は研究ノートのpaper-level deductionで、独立専門家による全依存関係の検証は未実施。実first-.35の密度下界、M85、近平方根への正の割合の輸送、双子素数予想はOPEN。今回の文書は既存成果を再整理した研究指示であり、新たな証明やLean検証ではない。

## 2. 過去のAstra投入とその後の進展

- 第1回（11/28）: 3素数積の供給、任意の固定指数 sigma<.3 の静止first-heightを構成したpaper-level結果。使用上限による中断時に5/16への拡張を探索。その後の通常モデルでPascadiの2因子切り出しを利用した5/16の論証が追加された。
- 第2回（11/28）: 両側rough対の指数1/3突破、.324/.334、cofactor位相による静止-or-HIGH、近平方根での双子素数抽出条件を得た。通常モデルによる因子別・variable/reverse Buchstabの拡張で静的指数.3381に達した。単なる片側marginal下界の強化だけでは両側相関を強制できないという抽象反例も得ている。
- 第3回（11/29）: 多項式規模の第一HIGHの後に、任意固定kの実発火とその後のfirst-.28315への静止上昇を構成。k(R)→∞の遅い対角化が可能。固定移動量ごとの近平方根終端上界が直接証明の候補になった。既存.2855集団における固定指数の上昇下界ではない。
- 第3回以降: 定量的に長い固定/適応型発火列、局所因子を保存する相対篩、疎な合同関係を扱う素数積分布、逆向き素数積構成による二つのHIGHの固定指数差を導出。新規に構成した集団は既存の高密度HIGHとは区別する。最新の第一出現重み付きmacro-word評価では、既存の.2855～.2856集団にまで結果を移すことができた。

原資料:
- [第1回3素数積](https://github.com/tara-sooo/A166944-Lean/blob/5f75beaf077ff5112b8cf40068d50e845d4b270e/research/2026-11-28-min-negative-three-prime-supply.md)
- [第2回1/3突破](https://github.com/tara-sooo/A166944-Lean/blob/5f75beaf077ff5112b8cf40068d50e845d4b270e/research/astra-max/2026-11-28-round2-rough-pairs-past-one-third.md)
- [第2回位相・双子素数条件](https://github.com/tara-sooo/A166944-Lean/blob/5f75beaf077ff5112b8cf40068d50e845d4b270e/research/astra-max/2026-11-28-round2-cofactor-phase-high-and-twin-criterion.md)
- [第3回実発火列](https://github.com/tara-sooo/A166944-Lean/blob/5f75beaf077ff5112b8cf40068d50e845d4b270e/research/astra-max/2026-11-29-round3-growing-firings-after-polynomial-high.md)
- [第3回引き継ぎ（力学・既存十分条件・文献・Leanの詳細）](https://github.com/tara-sooo/A166944-Lean/blob/5f75beaf077ff5112b8cf40068d50e845d4b270e/research/astra-max/2026-11-29-round3-research-brief.md)

## 3. 厳密な力学と量化

L=log R、Pi_R=2 C_2 R/L²。canonical birth A∈[R,2R]∩6ℤ、初期(x,n)=(A,3−A/2)、h=x/2+n。時計を1進めたn'について、偶数なら plus: p|x+1, n'≡0 mod2p、奇数なら minus: p|x−1, n'≡p+2 mod2p を満たす奇素数の最小が実winner。なければidle。発火 x'=x−p+1、h'=h+1−(p−1)/2。idle h'=h+1。ラベルp≤2h+3（適用時の高さ・符号・off-by-oneは原証明で確認）。固定中心での次発火までの待機は任意の空間候補pに対して≤2p。発火後のピンは (c_+,b_+)=(0,0), (c_−,b_−)=(2,3) として x≡c_s mod p, h≡b_s mod p。

G=A−x はbirthからの総gain。first-HのageはH−3+G/2。HIGH着地(x0,h0)からのsuffix gain g=x0−x、経過wに対して h=h0+w−g/2。両者を区別する。上向き増分は最大1。実first-H以前にその高さに達していないことが必要で、再到達をfirstとして数えない。合流は物理状態(x,n)の一致であり、xだけの一致は一般に不十分。同一高さ断面ではx一致が物理状態一致。有限時刻の実winnerと適格候補の違いを守る。

出発集団: 既存の孤立した実first HIGH、固定符号s、r∈[R^a,R^c]、x0=r(v−1)+c_s、h0=r+b_s、A=x0+r−1、vとrv−2sが固定多項式rough。とくにplusの[.2855,.2856]集団はΩ(R/L²) canonical roots。より独立の[.283,.2835]供給（prime v、反対側R^.2865 rough、原ノートの係数 .00028 Pi）も候補。新しく構成した低密度集団と混同しない。元のpaper-level下界の依存定理を確認して使用すること。

## 4. 最優先の直接十分条件（新規、OPEN）

原資料: [既存高密度HIGH上の第一出現macro評価 §§1–4](https://github.com/tara-sooo/A166944-Lean/blob/5f75beaf077ff5112b8cf40068d50e845d4b270e/research/2026-11-29-min-negative-high-density-macro-transport.md)。この文書を最初に読む。

固定 a0=.05、十分小さい固定 c0>0 に対して s_cut=floor(c0 log log L)、Q_s=2∏_{3≤p≤s_cut}p ≤(log L)^a0。macro eventとは p>s_cut の実発火（多項式規模の発火を意味しない）。小ラベルのみの連続blockはfloor(x/Q_s)を変えず、gain<Q_s、発火回数≤Q_s/2。idleも許す。従って j macro eventsのラベル・符号とj+1小block gainで全空間変位を符号化できる。

J=floor(kappa log L/log log L)、kappa=2.8。
P=∏{suffixに初出する相異なるmacro prime p : p≠r}。再出現を何度も掛けない。元のrは自由既知記号。Jは再出現を含むmacro発火回数であり、distinct prime数ではない。

固定 B0>0、H=floor(sqrt R/L^B0)、rho=.5−.2856−.001=.2134。次の命題を証明すれば双子素数の無限性が従う（依存するsource lowerとsieve upperの独立確認を含む）。

**Target E:** 無限に増大するR列において、既存plus .2855–.2856集団のΩ(R/L²) canonical rootsが、真のfirst-Hを、suffixのmacro数≤J かつ P≤R^.2134 のまま実現する。

この条件では別途変位候補数、低gain、distinct endpointの仮定は不要。小blockのwallとラベル上界から g≤J max(R^.2856,R^.2134)+(J+1)Q_s=o(H)。総Gもo(H)である。数える対象はrootなので終端の合流はこの直接上界では別に除く必要がない。M85のdistinct endpoint目標とは異なる。

既存上界の仕組み: 各新macro primeの初出に空間CRTピン1/p、再出現には選択数だけを課す。Jまでの総重み E_J≤(J+1)Q_s[C Q_s(log L+J+1)]^J=L^(kappa(1+a0)+o(1))。ここで2.8×1.05=2.94<3。固定r,wordについて vのCRT progressionで旧二形式と新終端二形式を上から篩う。非双子素数のY-rough終端（Y=H/L^C0、C0>0固定）なら新しいleast prime t∈[Y,sqrt(2R+O(1))] の追加ピンがあり、逆数和O(log L/L)。上界は
    O((R/L²) L^(−3+kappa(1+a0)+o(1)))+o(R/L²)=o(R/L²).
誤差予算 c+rho+.5=.999<1。決定的な点は有限双子素数仮定下で、この制約を満たす経路からY-rough終点がほとんど存在できず、完全event wait/gain不等式を使って初回の複雑度超過が(2+o(1))Y以内、first-H以前に起きることである。first-Hでの長いidleは同じwait/gain式からも導ける。旧sourceと新終端の相異なる線形形式、衝突素数、繰返しピン、素数tが他のピンと異なること、重み付き語の総数とCRT誤差を再点検する。finite-twinsを仮定した上界から無条件の生存下界を循環的に導かない。

このTarget Eは十分であって必要ではない。発火回数capは通常の軌道に比べて極端に小さい可能性がある。真の出力における重み・実際に占有された語・first-use prime productの相関・最後の大waitを利用した鋭い上界へ置換する、capを外す、異なる直接十分条件へ移る等を認める。単にcapを突破する経路を多数作ることは双子素数証明に向かう生存下界ではない。

## 5. 現在実際に得られている長期継続（今回の出発点）

同じ高密度集団について、任意固定0<gamma<1、kappa0(1+a0)<2gamma を満たす J0=floor(kappa0 log L/log log L) を選べる。Y0=exp(L^gamma)、P0=exp(2L^gamma)。上界と時計の大素因数除去により、o(R/L²)を除く実rootは subpower時間内に J0 macro eventsを実行し、別途 D=floor(L^(2gamma−eps1)) を超えるgainを達成する。後者の停止点とJ0番目のmacro発火の遅い方まで同じpathを継続する。全gainと絶対高さ変化は R^o(1)、高さ比h/h0=1+o(1)。J0のcapは2未満の任意係数まで取れる。J0番目の時点までの新出prime積はsubpower。ただし遅い方の停止でJ0を超えるmacro数を無条件に上から抑えた結果ではない。

さらに近接anchor対を除くことでΩ(R/L²)の実物理状態非交差prefixを確保（非同期接触も対象）。同じrootsを再出発させず、既存stopped HIGHに接続:
- elapsed T=floor(R^.04) または gain≥D_poly=floor(R^.20) まで。D_poly指数+.04×2=.28<.283。最後のovershoot R^(.24+o(1))。依然 h/h0=1+o(1)。
- stretched-time版 T=exp(L^beta), gamma<beta<1。gain branchでは厳密に増加するrecord labelsが≥(.10−o(1))L^(1−beta)。TIMEとGAINのどちらに正の割合があるかは未証明。

この成果を出発点とし、同じroot上でmacroscopicな上向き増加を示す。特に「macro発火が多数ある」→「heightが上昇する」は未確立である。g増加、時計の経過、過去最高高さの更新はそれぞれ別の量。新しい大きなlabelの存在が直ちにH到達を与えるのは、発火直前高さの下界を適用でき、その発火が実winnerである場合だけ。

関連資料:
- [無条件macro深度とmedium分岐の合成](https://github.com/tara-sooo/A166944-Lean/blob/5f75beaf077ff5112b8cf40068d50e845d4b270e/research/2026-11-29-min-negative-unconditional-macro-depth-after-high.md)
- [長い適応型wordの第一出現重み・古いピンのq合同charge](https://github.com/tara-sooo/A166944-Lean/blob/5f75beaf077ff5112b8cf40068d50e845d4b270e/research/2026-11-29-min-negative-first-use-macro-entropy-terminal.md)
- [trimmed停止と相対的正増分](https://github.com/tara-sooo/A166944-Lean/blob/5f75beaf077ff5112b8cf40068d50e845d4b270e/research/2026-11-29-min-negative-trimmed-stopped-high-and-positive-increment.md)
- [途中の実到達からの三段階relay](https://github.com/tara-sooo/A166944-Lean/blob/5f75beaf077ff5112b8cf40068d50e845d4b270e/research/2026-11-29-min-negative-later-arrival-relay-and-three-stage-transport.md)

## 6. 大域的な輸送下界：研究課題の具体化

A. 既存[.2855,.2856]源からH=floor(R^.35)へのΩ(R/L²) distinct canonical first-H sites、総G≤4H。次はH=floor(R^.4)のM85。同じsourceに限らず新規供給でもM85を満たせばよいが、既存sourceの輸送定理と区別する。M85単独では双子素数は従わない。

B. 単一の局所停止定理を反復するだけでは足りない。既存のlater-arrival relayは、指数 t+delta+2kappa<a 等の条件で密度を保つTIME/GAIN二分岐を与えるが、TIMEの正割合も、h0に匹敵する増分も一般には保証しない。GAIN分岐を実到達の構造と結合し、同一の経路上で符号付き高さ変化と総gainの関係を評価する必要がある。

C. 固定総予算Bでのmin-plus高さ断面は、同じ(h,x)に至る祖先Aのうち最小Aのみを保持することで厳密合成できる。N_{j+1}=N_j−e_j−m_j（予算超過、合流損失）。複数段を通じて総損失を制御し、実際に占有された状態で遷移下界を得る。固定割合ずつ失う議論をO(log R)段繰り返せばΩ(R/L²)の密度を維持できない。
[高さ断面min-plus](https://github.com/tara-sooo/A166944-Lean/blob/5f75beaf077ff5112b8cf40068d50e845d4b270e/research/2026-11-28-min-negative-height-section-minplus-and-terminal-defect.md)

D. 調べる方向: 実経路のfirst-entry/last-exitによる逆向き数え上げとbasin制御、発火符号/位相と待機の符号付きポテンシャル、停止時刻に応じた相対的篩、first-use chargeを改良した占有語の重み付き上下界、再出現ラベルの相関によるエントロピー減少、実経路から得るrenewal型評価。これらは候補であって既存定理ではない。実winnerの優先順位、停止時刻による選択バイアス、物理状態合流を明示して導出する。単純な独立ランダムモデルのドリフトを実整数軌道の下界として扱わない。

E. まず小さく正しい構造を見つけたら次の段階に適用する。狙うのはh/h0→1を超える固定指数の上昇または、より強い直接双子素数十分条件。もし輸送全体の原理が見つかれば .35 と .4 を飛び越えてよい。

## 7. 代替の直接証明経路（全て下界OPEN）

1. 固定/重み付きsuffix displacement: 既存HIGH sourceからの真のfirst-H、H=sqrt R/L^B0、g≤.6(H−h0)。非双子素数のroot数は固定gにつき O(R log L/L^5)。源から独立に指定した非負重みw_R(g)、W_R=∑w_R>0 に対して、実成功rootの重み和 B_w が B_w/W_R=omega(R log L/L^5)（対応比の非有界limsupでも十分）なら双子素数。単一fiberでも可。広い変位範囲なら上界も増加し、重みの減衰を無視できない。最新macro経路と比較してより有望なら採用。
[変位相関・重み付き十分条件 §4](https://github.com/tara-sooo/A166944-Lean/blob/5f75beaf077ff5112b8cf40068d50e845d4b270e/research/2026-11-29-min-negative-displacement-entropy-and-terminal-correlation.md)

2. 完全eventの普遍wait/gain bound:
    W≤17G/8+395/12−(1/8)∑(p−281)_+ .
ここでW,Gは当該連続完全event blockの待機とgain。非双子素数終点ならS=sqrt(2R+1)、T=ceil(8S)で
    17G_T−∑(p−281)_+ ≥8(T−2S)−790/3 .
無限増大するslabで厳密な違反を示せばよい。特に全birth-to-TのG_T/T<6/17を固定正余裕で示せば十分。単一root witnessでよい。近平方根の密度下界や合流の問題を回避できる別ルート。
同じ資料の単一cap M=1 record optimizerの直接条件: T~sqrt R/L^B0、N~R/6、P*_1/(8NT)=omega(log L/L³)。正のfull-path recordを持つ物理binの十分な数でもよい。既存Lean generic optimizer identityと解析的bridgeの証明状態を区別し、original outgoing cost/retirement定義を使用。
[mod2310 potential と単一cap §§1–6](https://github.com/tara-sooo/A166944-Lean/blob/5f75beaf077ff5112b8cf40068d50e845d4b270e/research/2026-11-28-min-negative-mod2310-and-single-cap-gain-record.md)

3. 密度とdistinct endpointによる別の終端: 静止first-.334 source≥.09 Pi_RからH=floor(R^.4985)、総canonical G≤.6H、≥.0423 Pi_R distinct first-H sitesを無限増大するslabで実現。既存非双子素数上界係数 .042007478 Pi_R（pre-error）を越える。選んだ.09 Pi_R sourceの47%に相当する異なる地点で十分。静的源と実HIGH源は別。合流を除く必要あり。より適切な閾値・源密度に更新してもよい。
[variable product Buchstab §§2,5](https://github.com/tara-sooo/A166944-Lean/blob/5f75beaf077ff5112b8cf40068d50e845d4b270e/research/2026-11-29-min-negative-product-variable-buchstab-and-direct-high.md)
[reverse Buchstab・両合成数終端](https://github.com/tara-sooo/A166944-Lean/blob/5f75beaf077ff5112b8cf40068d50e845d4b270e/research/2026-11-29-min-negative-reverse-buchstab-and-double-composite-terminal.md)

## 8. 第3回後の構成・障壁：既に試したことを重複させない

- 逆向き素数積 n=qv に第一HIGH rの条件を移した二段階の下界: (A,B)=(.0005,.241),(.001,.237),(.002,.229),(.003,.221),(.005,.205),(.008,.185),(.01,.175),(.015,.164),(.02,.153),(.03,.132),(.05,.092),(.06,.072)。基本Ω(R/L^4)、固定型の増加するword付きR L^(-4-o(1))。第二HIGH後のtiny rough pair/idleを追加した固定型R L^(-6-o(1))、適応型k=L^1/5または十分小c_*L^1/4でR^(1-o(1))。元の最高点を超える固定指数差は実現するが、既存.2856集団の輸送ではない。
- optional second-landing pairから次のuが大きいならTheta=.5−A−B−.001のfirst-heightへ。最終行で.367、直前行で.357。ただし大きい枝の正割合は未証明。medium枝にも増加するmacro深度を構成したが、これで.367が無条件になるわけではない。
- 適応型high p=.24992付近から正の多項式増分も得られたが、増分の指数はpよりはるかに小さい。高い既存sourceの最高点突破ではない。旧pinをfree扱いにして失う因子をq合同chargeで抑える相対篩を利用する場合、条件付きq-marginalと同じunpadded Euler factorを確認する。
- 普通の固定cutoff、短い移動量alphabet、静止rough siteの供給だけでは大域的な実軌道の下界にならない。理想level5/8の片側marginalだけではjoint .365/.4を強制できない抽象kernelがある。算術的反例や全手法の不可能性定理ではない。
- 既存の高density HIGH後の形 r(v−1) に対して、Rakhmonov arXiv:2504.19316v1 Thm1.2 はunshifted因子の長さ≥d^2.5、d≤x^(1/(3+eps))等の条件を要し短いunshifted rには不足。Yang arXiv:2608.13299v2 は自由整数lの積lpを扱いl+1 prime条件を勝手に加えられない。Li arXiv:2611.29075v1 Thm1.1/1.4（2026-11-21）は固定非零剰余と分離された重み、8/15のbilinear levelは本件の可変剰余両側下界を直接与えない。Pascadiのsmooth convolutionも因子係数の独立性が必要。これらは最新noteでの適用可能性screenであり、この引き継ぎ作成時に原論文を再検証していない。別の範囲や新定理への適用を検討する余地は残る。
- above-halfの固定剰余分布を可変剰余やラベル依存重みへ無条件に転用しない。Selbergの正値はstrict margin、exact defect g_l(1−g_l)、支持level、actualnessの競合除去を別々に検証する。人工paddingは終端の新規局所根と重なる場合があり、相対評価にそのまま使えない。現在のunpaddingの処理を参照。

資料:
[逆向きmacro relays](https://github.com/tara-sooo/A166944-Lean/blob/5f75beaf077ff5112b8cf40068d50e845d4b270e/research/2026-11-29-min-negative-reverse-product-macro-relays.md) / [適応wordとoptional terminal](https://github.com/tara-sooo/A166944-Lean/blob/5f75beaf077ff5112b8cf40068d50e845d4b270e/research/2026-11-29-min-negative-reverse-macro-optional-terminal.md) / [強制buffer exit](https://github.com/tara-sooo/A166944-Lean/blob/5f75beaf077ff5112b8cf40068d50e845d4b270e/research/2026-11-29-min-negative-reverse-macro-forced-buffer-escape.md) / [one-sided adaptive dispersion](https://github.com/tara-sooo/A166944-Lean/blob/5f75beaf077ff5112b8cf40068d50e845d4b270e/research/2026-11-29-min-negative-one-sided-adaptive-dispersion-and-explicit-long-relays.md) / [unpadded terminal](https://github.com/tara-sooo/A166944-Lean/blob/5f75beaf077ff5112b8cf40068d50e845d4b270e/research/2026-11-29-min-negative-adaptive-unpadded-relative-terminal.md)。

## 9. 実行順序と検証

1. §4の十分条件と出発集団の既存lower、§5の実際のprefixを短く独立点検。最初のmacro数、prime product、gain、過去最高高さを同じrootについて追跡し、制約がどれほど強いか把握する。
2. 実占有に対する大域評価でTarget Eまたはより強い代替定理を直接狙う。具体的な数学的障壁があれば反例/必要条件を明示し、他のtransportまたは§7へ移る。既存の分布定理の微改善だけを目的としない。数値検証は仮説選択、定数監査、反例探索の補助として使う。
3. .35/M85を達成した場合、その時点で研究を終えず、同じ原理を近平方根へ適用するか、別の直接十分条件と結合する。M85の総G≤4Hは直接条件の低gainとは異なる。
4. 十分条件の下界を証明できたら、全依存命題の定量化・循環・外部定理の条件・実winner/actualness・誤差・根の重複と量化を独立に監査し、無条件の完全証明をまとめる。利用可能な独立レビューを行い、Lean形式化を進める。独立性がない検査は独立専門家の検証と区別する。
5. 検証可能な小さな成果が出るごとにGitHubへcommitし、次の段階に進む。commitを終了条件にしない。実際に利用可能な推論予算内で可能な限り連続して研究する。

最新実行済みaudit:
- [macro word entropy audit](https://github.com/tara-sooo/A166944-Lean/blob/5f75beaf077ff5112b8cf40068d50e845d4b270e/research/lean/negative_min_macro_word_entropy_audit.mjs): wall 5796件、first-use DP 18、q-pin 900172、local-ratio 37560、有限二HIGH proxy root 123。有限代数・実軌道の検査。
- [high density macro audit](https://github.com/tara-sooo/A166944-Lean/blob/5f75beaf077ff5112b8cf40068d50e845d4b270e/research/lean/negative_min_high_density_macro_transport_audit.mjs): 5614 finite first HIGH、4322 combined stops、30295 events、1134 repeats、8052 same-sign pair checks、74 contacts（71 asynchronous）。proxy cutoffを使った有限検査であり、漸近下界の検証ではない。same-prime near-contactの検査は0件。
- 既存Lean coreの有限力学・optimizer identity、解析的研究ノート、実行済み有限検証を区別する。今回の最新解析的定理について新たなLean build/独立専門家レビューはない。

## 10. 保存・継続

AGENTS.md、README、RESEARCH_PROTOCOL.md、Issue #10、親Issue #1を確認し、この研究ブランチのみ変更。mainや他研究ブランチを変更しない。外部調査前に tara-sooo/ChatGPT-Context の BOOTSTRAP.md、関連検証・探索プロトコルを参照。原論文の定理番号・version・適用範囲・剰余類・指数余裕を記録する。研究成果、完全な証明ノート、検証コード、実行結果を逐次commitし、remote readbackを確認する。既存の資料を必要以上に複製しない。

終了時には、最強の新規命題（無条件・条件付き・反例・探索結果の区別）、それを利用した次の段階、未証明の具体的命題、独立検証とLeanの状態、commitとIssue更新を報告する。双子素数予想の解決を主張するには最終の十分条件そのものの無条件下界または別の完全な証明が必要。有限検査や上界だけでは代替できない。
