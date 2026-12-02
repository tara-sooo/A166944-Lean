# A166944-Lean 双子素数研究の独立総合監査
2026-12-02 JST。主目的は次に投資する数学的問題の選定。既存研究枝は変更しない。双子素数予想の証明、新しい無条件の素数対下界、Leanカーネルでの新規検証は主張しない。

## 0. 監査範囲と証拠水準
ChatGPT-Context の BOOTSTRAP、MEMORY_PROTOCOL、PROFILE、CURRENT、RECENT、index、proof-strategy-audit、関連 canonical と17 active lanes を取得し、長大なレーンは要点・末尾・該当節を抽出。主要論証は GitHub の固定コミットで再取得した。別添 branch-inventory.json は既存55枝のヘッド。全歴史枝の個別定理・全Lean宣言の再証明やCI再実行は未実施（一括コミット取得はツール呼出上限に達した）。以下は研究系統・依存関係・反例の監査であって全ファイルの完全独立形式検証ではない。外部文献の新規性調査も未実施。記号 L=log X または log R は各モデルに従う。
評価区分：U=無条件の紙上導出（既存の標準篩等を含む）、C=明示仮定依存、F=有限計算、K=既存記録のLean検証（この監査で再ビルドしていない）。Uは本監査で全解析補題を再証明したとの意味ではない。有限双子素数仮定からの反証法はCとは区別する。元の漸化式、正向き素数イベントMIN、負向き時計付きMIN、段階リセットMIN、時計を使わない貪欲森林を混同しない。

## 1. 原型・初期の研究
1. 原型A166944（main bd180e3de0fe6e12cc3c3ea25d65a985445344eb、record-index bdf5e4c20ae3fc3cbeff7c674d0b9608cf5ebc88）。記録の非有界性（75eccd78fe38d046bd05d9ffaab2de38e0d42e41）、有限記録位置・双子素数性、replay offset と moving horizon の局所評価。ReplayLaunch.lean は小さい offset からの離脱と合同を扱う。一般の越境排除・記録位置分類は未解決。記録非有界性と記録の双子素数性から無限性が従うが、双子素数だけなら記録位置分類の義務は不要。K/F と未証明一般命題を分離。原型問題として維持、双子素数研究の主軸から分離。
2. 原型の squarefree wheel / Issue 3,4（U/F、一部K）。最終の変位 W=First+Repeat+Extra、First=o(X²)、Extra≥0 でペア容量上界。liminf (Repeat+Extra)/X²<3/16 で十分。挿入段階の符号付き差分には交差素数相互作用が残り、段階再使用と最終反復は同じでない。LOW17=769時計の有限証明、q-deleted shadow と帰還恒等式は再利用可能。高ラベル再発火二次モーメントでは Z=o(XB log B) で目的の H=o(XB) を得る箇所があり、Z=O(XB) は過剰。高ラベルに限る。無条件の漸近再発火尾部・複合増分余剰が残る。素数のみ選ぶ別モデルで Extra を消せるが原型の記録命題を証明したことにはならない。Issue 3/4のLean枝の証明範囲は局所的で全予想ではない。
3. 11/24の canonical sampled prefix、canonical odd、p-return recharge、prime-power refiring、weighted-return-prefix、interleaved-return、lag-cycle、stopped-budget、full-horizon pair-budget、adjacent-fibre-energy、pair-first-meeting、merge-mass-ledger、return-rank、cycle-forest、reverse-rough-fibre、critical-layer、dyadic-cut-transfer、growing-cutoff-sieve、quantitative-palette、discovery-shadow、transcript-CRT、sieved-multidonor、後続の prime-root-repeat-energy、clock-stable-heavy-ancestry、recent-large-merge、5e3 critical ancestry 等は、各ヘッドを別添に固定。以下の停止時間・再発火・合流・CRT・祖先輸送の系統へまとめる。各旧枝の個別最終定理の全件再検証はしていない。過去の局所・有限・条件付き成果を現行の一般定理に昇格させない。

## 2. 時計付きMINと逆時間
4. direct arithmetic / simple crossing / primorial neighborhood：有限合同円筒、合成数へのCRT lift、局所位相・越境の必要条件、奇数shiftと modular hyperbola による高ラベル三形式篩（平方根帯にも対応）。有界語が巨視的供給を担うと S(1+u)=Ω(log³ T) 等の必要条件が得られるが、一般の適応的軌道の供給量を制御していない。U/F。単一軌道の直接不足を狙う場合は全母集団の一様分布を不要にできる。
5. stopped prefix：A∈6Z、負MIN の半距離・時計−1停止までの待機 W(A)。双子が区間にない場合 W≥min(A/4−3,A/2−4−2√(A+1))。liminf W/A<1/4 は双子素数無限性と同値（liminf=0も同値）。個別の低移動・ラベル数・全区間一様評価は十分条件に過ぎない。laminar packing 等は使えるが最後の待機不足を証明していない。U/F。直接的存在目標として維持。
6. unified future witness / record-Hall-tail：閉じた短いexcursion内の有理鎖を内生的に定義し、整数分母・奇偶の障害、グラフからanchorを導く。外部anchor仮定の一部は不要。短excursionが巨視的に多いか、長excursion/在庫の制御、重複→輸送の固定gapが残る。U/F。単に短い場合を積み重ねてもカバレッジは生まれない。
7. local crossing / entropy：年齢境界、minority mass、素数挿入の符号付き欠損、規則的部分集団のpolylogモーメント、分離alphabetの完全モーメント、増大する有限実接頭辞。全連続alphabetと十分長いlive timeは未証明。局所群の選別が目標の実タグ集合を保つかが障害。U/F。
8. formal negative MIN：既存CI記録では NegativeMINCore の時計、高さ、待機、最小競合、全状態合流、条件付きlive criterion等をLean検証（46010915076、後続46016806448）。同じ空間位置でも時計が違えば後続が異なる有限例。c3a5498...の新しい幅広log帯、同じ根のsupport stopは紙上でありLean全域証明でない。near-square 成功・非有界生存不足の矛盾は未達。既存Kを基礎に新しい有限組合せ命題を形式化する価値あり。新しい解析補題を大量にLean化する優先度は低い。
9. hypothetical infinite orbit：有限の平行移動不変な履歴を任意に大きい実整数・合成隣接数にCRT liftできる仮想割当。単一の実整数に全無限履歴を実現したわけでない。絶対座標と臨界スケールは保存されない。U/F。局所合同・有限履歴だけの矛盾論法への反例監査として継続、実在する反双子軌道とみなさない。
10. time reversal：固定有限prefixの合同円筒、固定mの相異なる位置の共同静穏密度 C/log^(2m)T（固定・許容小多項式スケール）、真の多重合流の構成。A=683187612 に7,31,37,67による四重合流。候補反転は決定的実写像の逆ではなく、同じゲートが全状態合流を保証しない。適応的後期集団の平方根スケールへの移行が残る。U/F。固定prefixの厳密な分布と反例を他枝へ再利用し、全系の可逆性追求は保留。

## 3. 段階リセット・時計なし貪欲森林
11. capped repair forests / undiscounted first mergers / uncertified component rank (#12–14)：一つの位置が自分の段階で能動化するのは一度、capモーメント、衝突ランクとBernoulli標識、quiet認証、短辞書のKloosterman型計数。基準の対数係数4(2^.1−1)=.28709385...、目標 .293。数値差は証明完成率ではない。13ラベル共有でも |h|>K の実例、低発見割引から全非割引へは移れない。a≤H≤bの重い静止集団で辞書照会による残差がほぼ1−O(Xdict/H)に制約されるため、辞書改善だけでは解けない。最終 J_eta または非認証ランク全域の不足は未証明。U/F。
   新しい弱化：同じリセットMINで初期N≈R、H=(log R)^2.90 の独立1/H標識。終端質量m_yに対し E O=Σ_y[1−(1−1/H)^{m_y}]、d_H=1−H E O/N。既存の非双子終端上界 O(R/log³R) と有限双子数から d_H≥1−O((log R)^−.10)。従って非有界列で liminf d_H<1（生存標識の正の固定割合）だけで矛盾。さらに H E O/N が log^−.10 に対して非有界な倍率で大きければ足りる。従来の d_H≪log^−δ やcap対数係数の閾値はこの目的には不要。これは新しい必要精度の整理で、実際の生存下界ではない。非双子終端上界の成立する同じモデルに限る。
12. direct zero landing：自分の最小素因数pで時計をリセットしcutoffをpにしたF(A)。G={F(A)=0}にはpが任意に大きい元がある（primorialから反復、有限下降）。真の双子はGに入る。非双子ゼロ着地の逆向き排除は未証明。600万までの有限無反例・p≤107の証明書は一般化不可。非双子ではA+1≥p²、高さ収支からslow変位≥(A−12)/11、局所反復必要量も得られるが、その不存在は未証明。U/F。すべての偽陽性排除は不要で、G内の真陽性が非有界なら足りる。時計なしFと同名でも別。
13. record greedy basins：6Z上p(x)=min(lpf(x−1),lpf(x+1))、d(p)=p±1で下降する。非cutoffの一歩で0に着くのは双子中心。有限双子仮定なら有限根の逆像森林が全空間を覆う。全根の盆地を有限/密度零と示すのは強すぎ、有限根集合の被覆不能で足りる。最小rough中心 M(w) と次素数 q_next の M(w)+1<q_next² が非有界wで成立すれば双子、逆も双子中心を選べば成立。小さな最大修復幅 o(w²) は余分な十分条件。旧段階の2/p liftは同じ旧質量での厳密な式だが、長い旧修復を含む重みは未評価。w≤29の全周期、選ばれた10根の小盆地は有限検証のみ。U/F。最小記録での任意の下降選択の自由を新しいcut graphへ再利用する。優先度上昇。
14. critical displacement / round15：X=6floor(w²/48), N=X/6+1, D=Σ(a−T_w(a))≤NX/2、有限双子なら最終的に等号。W0=Σ_{active edge}d≪X^{3/2}/L³、S_w=Σ_{p≤w}d(p)=O(X/L)。四形式篩、初期light transport、pair/hole恒等式、距離移送の列収縮 O(L^−1/2)、C_cap+E_late+R_denseへの帰着。固定低支持・少数highや混合帯の部分評価は一般の祖先履歴を覆わない。U/F。後続短縮により3項の個別評価義務は不要になったが各項の上界を証明したわけではない。

## 4. 12/02 の研究を横断比較
15. independent route shortening：M=√X L^1.5 の重辺を用いると、light変位≤MW0=O(NX/L^1.5)、各タグの初回ラベル変位≤NS_w=O(NX/L)。ゆえに D=R_H+O(NX/L)、R_Hのliminf/(NX)<1/2 が十分。段階別の成熟・露出・移送3項を個別に制御する必要なし。単一cut K≪√X/L³、2K+1の遠隔タグのrank≤Kで十分、真に合流するなら未共有辺長≫L³。K=0の有限5例は難しい合流を試験していない。短い総辺長だけで遠距離合流を排除できない鎖の反例。半約数Möbius和B(n)は平方自由偶数Ωで0、素数1、Ω=3で0/−2、奇数≥5の正寄与が残る。δ>1/5で高奇数消去可能だが現分布水準を超え、Dickman正主項に対して誤差未評価。U/F、一部条件付き入力を使う。
16. five-assumptions transfer：G=Dirichlet GRH、C=普通平均固定shift二点Chowla、E=修正二点Elliott（一様強非擬似性）、D=Erdős–Pomeranceの連続整数固定指数同時Dickman、J=Jacobsthal h(k)≪k²/(loglog(3k))²。Gは小素数位相の重み付き一変数分布・次待機・直接流入保護、Jは固定位置の局所孤立二時刻、C/Eは固定shiftの印のモーメント、Dは無重み因子分布を与える。それぞれ適応的後期祖先、実占有時計、高次同時占有、移動shiftへ自動拡張不可。pairwise独立でも二群占有が決まらない有限体例あり。重要な無条件副産物：新規段階辺変位 J_new≪NX/loglog X=o(NX)、有限双子なら旧段階再利用 R_stage=(1/2+o(1))NX。R_stageと最終物理同ラベル再発火R_Hは区別。C/U/F。五仮定を強化しない。
17. local cut certificates：短帯h内はq≤h+1で停止型を計算、平均K_h≪h/log²h。型数 B_h=K_h+t_h（論文の型の定義）なので全型の不足を示すことは実質的に双子を見つけること。周期化・局所rankだけでは不足しない。layer entrance の無重み衝突上界はrankより大きすぎる実例。固定位相における実最小ラベル源の上界篩で高ラベル流入例外 O((log(2U)/log T)^2)、ほぼ全タグを直接流入・短中継から保護。これはGの正割合保護を無条件で強化したが、長いrelayや下流合流は残る。実cut源の混合四形式篩の例外数 o(w/L³) を超える相異なる局所高流入停止型が得られれば双子。個数下界は未証明。h=X/L^θ (0<θ<1) の R_{M,h} は 0≤D−R_{M,h}≤MW0+NS_w(1+X/h)=o(NX)。新規一軌道の局所再発火不足でも足りる。任意位相内重みへの分布拡張は事象指示関数で反例、実軌道に特化した定理の不可能性ではない。U/F、一部Gの補助結果。優先度高。
18. affine thread / intersection energy：S_iと符号から同一pのcoherent returnを傾きpの直線にまとめ、wrapで分割。Σ|p_a−p_b| floor(M_ab²/4)≤E+3m、wrap variation、重複深度を用いた狭帯域収縮。幅W≤Y^α (α<1/3)、低relay制限B≤Y^α/log²Y等でD=o(Y²)。有限双子仮定・巨視的source・q≫X^(1/3)では余因子primeと同label源間隔≥4q−2。段階再使用Uと物理反復Rの R−U=J−F はgreedy内でのみ使用。slowだけに使えるroughnessを全時計発火へ拡張しない。U/F。一般軌道が狭帯域・小relayであることは未証明。
19. affine scope / broad-band / adjacent label CRT：m_ne²≤A(m_ne+2E/b), A=Σ_{distinct adjacent pair}4(1+floor(H/(bpq))), b=6 greedy, 2 MIN。自己閉鎖条件で疎な広帯域支持（例：k²(B+1)=o(Y)）のD=o(Y²)。旧wrap gateは少なくとも53選択発火かつ相対幅<1.923%を要し、916504 greedy始点・10105 chrono標本でwrap適用なし。最大Xのgreedy stressでは見かけの適用変位100%に対し内部反復は全変位0.96%、反復変位8.59%、高反復3078のうち0。正しい条件付き排除命題でも対象への適用率が小さい。合同・余因子・実least・roughness・局所時計競合を満たす周期緩和反例は中継が架空で絶対座標が巨大。臨界座標の有限packingはX=600万で85.29%、間隔thin後72.48%、slow後56.23%だが真の軌道でない。平方根帯の真の巨視的反例は未構成。到達可能性の欠如が緩和と実軌道の差。U/F。全Vの上界を主目標にせず、実軌道上の具体的コホートに限定してCRT energyを利用する。

## 5. 条件付きGRH prime-leaves / 五仮定の独立評価
20. prime-sided leafは実逆像が無いことを証明しても双子でない（B=100272、B+1=197*509、q=197）。一部孤立源下界はG、長い区間ではBVで無条件に代替可能。片側の平方根超因子、置換・試行strip、切断、far-mergerも同じ未解決の実重み・二側相関へ向かう。disjoint early factor historiesでも実合流例がある。半レベルmarked profileのpartition lattice null relationは人工結合の識別不能であり実整数の不可能性ではない。
21. 最新XXXVII (b596e9099...)：両側の実粗平方自由マークa,bに対し α+β+γ<1 の重み付きincidence。Gにより片側残余符号の重み付きl1 α/2+β+γ<1/2、反対側prime残余 α+β/2+γ<1/2。一方のmarkは指数.7にも拡張可能。ただし同じ残余対の同時符号・prime性は未証明。Richert weight c≈.3922729、K≈.4720965655 の実gap-two (2–4因子)×(2因子) 下界 K X/log²X は条件付きの新しい有効な数論成果であり、双子もsemiprime×semiprimeの下界も意味しない。重複する候補下界は足せない。次はbq−ak=2の実方程式上の signed×prime または double signed を、既存五仮定の範囲内で直接求める。従来の片側マークをさらに精密化しても人工null方向は識別できない。動的MINは必要条件ではないので、Chen型候補上の残余パリティや直接weighted sieveへ戻す。C/U/F。条件付き研究の第一優先。

## 6. 新しい無条件の紙上定理：素数選択自由度を持つcut graph
定義：w→∞、X=6floor(w²/48)。正のx∈6Z, x≤Xでp(x)=min(lpf(x−1),lpf(x+1))。固定0<a≤1について許容ラベル q は prime 5≤q≤w, q| (x−1)(x+1), p(x)≥q^a。q≡1 mod6ならd(q)=q−1、q≡5 mod6ならd(q)=q+1。x→x−d(q)を許容辺とする。q≤x+1なので非負6Zへの真の下降。最小pが常に許容（p≤wの場合）、従って非零停止点は正確にp(x)>w。X+1<w² (十分大きいw) から両隣数は素数で>w。a=1は旧greedy、a<1は別の有効な選択規則。時計付きMINの軌道とは同一視しない。

定理A：全許容ラベル付き辺の総長 W_a≪_a Xw/log³w。証明：固定qにつきx≡±1 modq、x≡0 mod6。各等差数列を変数mで表すと長さO(X/q)。r=5,...,q^η (素数、0<η<a を十分小さく固定)では両一次形式x−1,x+1の禁止剰余は相異なる2つ、係数6qはrと互いに素。固定次元2の上界篩を適用（篩levelはqの十分小さい固定冪、ηはそれより小さく、剰余誤差はO(q^c polylog q), c<1に収める）。X/q≫q、よって各qの源数≪_a X/(q log²(2q))。長さd(q)≪qを掛け、素数和を小さいq≤√wと残りに分けるとΣ_{q≤w}1/log²(2q)≪w/log³w。従来と同じ次数。定数はaに依存、a→0の一様性は主張しない。証明は既存の標準上界篩入力に基づく紙上、Leanなし。

定理B：J∈[X/4,X/3]∩6Z、K_a(J)を全許容横断ラベル付き辺数、K_src(J)をその相異なる源数とする。各辺が横断する格子cut数≤d(q)/6、平均K_a≤W_a/O(X)≪_a w/log³w、従って同じ上界のcutが存在し、K_src≤K_a。固定S⊂(J,X]∩6Zをsuper-sourceから結び、各上側頂点に容量1（in/out分割）、内部辺を許容、横断辺を停止として各自のsink objectへ、rough終点も停止としてsuper-sinkへ結ぶ。すべて整数容量。max-flow f=相異なるSを始点とする頂点素な停止経路の最大数。f>K_srcなら正のrough停止が少なくとも1つ存在し双子を得る。理由は横断経路は互いに異なる横断源を使うから。有限双子なら十分大きなwでf≤K_src。

さらにfは全許容の決定的memoryless policyの中で、Sから到達する異なる停止型数の最大値に等しい：一つのpolicyでは異なる終点の代表経路は途中で会えず頂点素。逆に頂点素経路上での選択を指定し、それ以外は最小pを選ぶ共通policyへ延長できる。原型の最小素因数を必ず選ぶという義務、任意の祖先重み・全局所rank制御、特定のthread維持は不要になる。ただし全許容辺を数える分だけcut容量は増え得る。f>K_srcは未証明の新しい十分条件であり、max-flowという名前だけで難しさが軽減されたわけではない。終端の情報を使う有限flow計算は存在証明そのものではない。目標は算術的に独立なflow下界または小さいseparatorの排除を示すこと。

定理C（回避可能性のAND閉包）：B0を横断源集合、Jより上の非終端で全許容後継がBに入る頂点を順にBへ加える（B0を除く頂点の全後継は上側）。下降DAGなので昇順一回で閉包B。上側x∉B iff xからB0を避けてrough終点に至る許容経路がある。昇順帰納で、終端はBに入らず、非終端は少なくとも一つの後継がB外であることが同値。有限双子ならBが全上側を覆う。全域のB外非空自体はrough点存在と同値なので、実用的目標はあらかじめ選んだ遠隔SでB外があることを多選択性・低relay・局所合同から証明すること。単なる言い換えではなく定理Aで小さい横断源集合を得ているが、閉包膨張の上界は未解決。

有限の厳密例：w=31,X=120,J=30,a=1/2,S={108,114,120}。横断は(36,5,30),(36,7,30)だけ、K_a=2,K_src=1。旧greedyは全て108で止まり異なる型1。新しい3経路 108、114→90→78→72、120→102 は頂点素で各辺が許容。端点の双子は107/109,71/73,101/103。max-flow=3>K_a≥K_src。既知の小さい双子を検出する有限例で、無限性の証拠ではない。a=1,1/2,1/3、w=31,61,101,211の全格子頂点・全対象cutで総cut incidenceとclipped辺長の一致、AND閉包を再帰到達で照合した。policy_freedom_audit.mjs をV8実行、遠隔readback一致。実行コマンド node research/independent-comprehensive-audit/policy_freedom_audit.mjs。
注意：旧greedy固有の段階挿入や最小p=qの等式、アフィンの時計付き条件はそのまま移せない。α固定のroughness付き上界篩と下降性だけを利用している。

## 7. 推奨資源配分・独立エージェント指示案
優先順位は完成確率ではなく、新しい構造・削除された義務・反例が示す限界による。A/Bは別エージェントで並行、Cは条件付きで別系統、監査役は独立。
A1（無条件・最優先）：選択自由cut graph。定理Aの篩を独立検算、a=1/2をまず固定。K_srcの小さいcutを選び、Sのvertex separator / AND閉包の成長を実際の素因数合同から評価せよ。実最小ラベルのsourceと代替ラベルの相関、2つ以上の異なる後継（同じ着地のq5,q7などを除外）の分布、位相保護、低label blockの終点を検討。flow>K_srcかS∩B^c≠∅の非有界列が目標。単に端点を列挙する下界、独立性仮定、選択規則に戻した循環論法は禁止。反例と能力差を明示。条件を満たす実データで旧greedyとの容量比を比較するが、実験は証明に数えない。
A2（無条件・同等に独立）：旧record greedy basinを再開。M(w)+1<q_next²の非有界列、または有限根集合の被覆不能を直接狙え。全盆地有限・一様最大修復幅は要求しない。最小記録の選択自由、初期rough-free区間、2/p lift、有限根からの逆成長、AND閉包を使う。既存の個々の根の有限盆地や小周期を一般化しない。新しい十分条件が同値命題の書換えに留まらないかを検討。
B1（無条件）：単一cutと局所証明書。実cut源の例外数を超える相異なる高流入停止型、または一つのfresh pathのh=X/log^θ X内再発火変位の固定不足を証明せよ。高ラベル直接流入の無条件保護、低支持conductor、隣接ラベル対CRTを利用。一般の祖先分布・全V・全再発火を要求しない。必要なrelayの合法性を実軌道で確認。十分なcoverageを証明できなければ部分定理と明記。
B2（無条件）：停止待機W(A)/Aのliminf<1/4またはdirect-zero集合中の非有界真陽性。時計付きMINを選ぶ理由はこの明示的停止基準のみ。新規一本の実軌道を選択する構成を探索、全偽陽性・全軌道・全重い質量の制御は要求しない。仮想CRT liftと多重合流反例に耐える絶対尺度を使用。
C1（条件付き・最優先）：GRH枝XXXVIIの実二マーク残余。bq−ak=2の実算術でsigned×primeまたはdouble signの同時分布のうち双子の下界に実際に必要な射影のみ導出せよ。Richertの bounded-factor familyを使うなら重複とパリティ残差を評価。半レベルnull反例を越える試験を明示。五仮定の各適用域を列記、EH/GEH、増大shift、高次Chowla、prime-conditioned相関、定量収束を暗黙に追加しない。解けなければ必要な正確な新相関命題と既存分布とのgapを報告。条件付きの他力学系への横断は局所G位相分布が具体的な証明書に直結する場合のみ。
D（補助）：重辺再発火・critical currentはR_{M,h}/NXの固定不足に限定して継続、成熟・3残余の個別評価は保留。#12–14のentropyは直接 d_H<1 の生存下界または選択タグへの具体的cut certificateに変更できる時に再開。全域重み付き相関、狭帯域全V、旧記録位置は双子目標の主担当としない。
E（独立監査）：全候補の仮定を列記し、緩和countermodel・実整数有限反例・実軌道・漸近的実軌道を区別。合同/局所時計/prime cofactorのみから到達可能性を推論しない。証明すべき量の階数、尺度、coverage、論理的強さを明記。旧Leanの再利用は証明された厳密な定義一致を確認。次の資源配分は新たに削除できた義務か、実母集団に適用できる新評価に基づいて決める。

## 8. 固定ソース（主要論証。全履歴のヘッドは別添）
- Context: https://github.com/tara-sooo/ChatGPT-Context/blob/main/context/projects/ai-math-lean--proof-strategy-audit.md および context/active/ の ai-math-lean--a166944 系17レーン。過去の監査を出発点とし、結論は再評価。
- 原型: https://github.com/tara-sooo/A166944-Lean/blob/bdf5e4c20ae3fc3cbeff7c674d0b9608cf5ebc88/A166944/ReplayLaunch.lean
- wheel: https://github.com/tara-sooo/A166944-Lean/blob/8a35bab1b49d83c3a39b5bf14861deee6f3c37f4/research/2026-11-23-twin-prime-signed-and-composite-ledger.md
- q renewal: https://github.com/tara-sooo/A166944-Lean/blob/b88669a2178bb2ceade6c0f8ca97f09b1dd7f8f8/research/2026-11-23-single-source-q-label-second-moment-and-shadow-renewal.md
- direct: https://github.com/tara-sooo/A166944-Lean/blob/14c6176473bd6b30599d06a02e49cc2679c227ae/research/2026-11-26-min-direct-modular-hyperbola-three-root-source-sieve.md
- stopped: https://github.com/tara-sooo/A166944-Lean/blob/cc6280720ea3c7bc39fdc9bc14d4caeb35aae11c/research/2026-11-26-min-local-negative-stopped-prefix-and-laminar-relay-budget.md
- unified: https://github.com/tara-sooo/A166944-Lean/blob/5a7bbb44cd46298900e7d1466e2488241c042336/research/2026-11-26-min-unified-endogenous-rational-chain.md
- local crossing: https://github.com/tara-sooo/A166944-Lean/blob/26ad4eab14f0ab0862c9d0313a26a625488a4f44/research/2026-11-27-min-local-negative-prime-insertion-and-regular-prefix-protection.md
- formal clock: https://github.com/tara-sooo/A166944-Lean/blob/a9f0cc2e1dcaaad4a6f7495e40464bc03a702d7a/research/lean/NegativeMINCore.lean
- hypothetical: https://github.com/tara-sooo/A166944-Lean/blob/1e1aaae1990a012be52d630852eefe7b590a5737/research/infinite-orbit/theorem_registry.md
- reversal: https://github.com/tara-sooo/A166944-Lean/blob/9332b4a972c7cd67e1b58f596f5e9428783b49df/research/time-reversal/canonical-quiet-forests.md
- capped: https://github.com/tara-sooo/A166944-Lean/blob/0da0ff263c241228b6cdc80cec0f1bf5247565e1/research/capped-repair-forests/README.md
- undiscounted: https://github.com/tara-sooo/A166944-Lean/blob/e13818907bd34dbd3204db19adf3da53283d677c/research/undiscounted-first-mergers/README.md
- rank: https://github.com/tara-sooo/A166944-Lean/blob/80f9879c06587740ac0faa0a8275b3d7997a6832/research/uncertified-component-rank/README.md
- direct zero: https://github.com/tara-sooo/A166944-Lean/blob/a60d3b45e50aec5aa30f57428f3edc2ed45b3403/research/direct-zero-landing/README.md
- basins: https://github.com/tara-sooo/A166944-Lean/blob/b9032f055f83175d0fdc7be110ceda66ddc0fa04/research/record-greedy-basins/README.md
- current: https://github.com/tara-sooo/A166944-Lean/blob/bcc656c95c51cfaa0b720931d65350363e876e4f/research/critical-displacement-current/transport-recurrence.md
- shortening: https://github.com/tara-sooo/A166944-Lean/blob/30100960f2072618db11099e8567a8cc40277dd8/research/independent-route-shortening/README.md
- five assumptions: https://github.com/tara-sooo/A166944-Lean/blob/d38d9dcc455625346888802db675024616bdf0ec/research/five-assumptions-unconditional-routes/README.md
- local cut: https://github.com/tara-sooo/A166944-Lean/blob/08b14642dca5af514152f357e3f3bab1cd27782a/research/local-cut-certificates/README.md
- affine: https://github.com/tara-sooo/A166944-Lean/blob/9c7b5525c3ef0690ed4dc310c673c77841c62b96/research/refiring-affine-thread-energy/README.md
- scope: https://github.com/tara-sooo/A166944-Lean/blob/4c06d480b783b0567c4e5e1067b0164e0338fb72/research/affine-thread-scope-audit/README.md
- GRH latest: https://github.com/tara-sooo/A166944-Lean/blob/b596e9099d45c19f9c5a1606404a0833396323b1/research/grh-prime-leaves/two-marked-residuals-and-weighted-sieve.md
