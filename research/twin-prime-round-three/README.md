# 双子素数予想　六報告を受けた第三巡の証明戦略

2026年12月3日（日本時間）。基点は [第二巡の計画](https://github.com/tara-sooo/A166944-Lean/tree/a99b3510ca4d82b467a6cda627bb7f305d557742/research/twin-prime-round-two)。目標は双子素数の無限性。このノートには第二巡の六つの固定成果、第三巡の横断的な導出、各担当が次に解く問題をまとめた。統合計画は継続ブランチ `research/twin-prime-strategy-synthesis` に巡ごとのファイルとして残す。

## 各担当に渡す依頼文

> [第三巡の統合ノート](https://github.com/tara-sooo/A166944-Lean/blob/research/twin-prime-strategy-synthesis/research/twin-prime-round-three/README.md) を読み、第二巡の横断成果を使って、自分の担当の第三巡研究を実行してください。現在の担当ブランチを継続し、残余命題の解消と証明経路の短縮を優先してください。得られた論証・反例・必要な検証と次の再開点を同じブランチに記録し、結果を保存したコミットのリンクを返してください。

新しい会話から始める場合は、上の依頼文に「担当は U1 です」のように一言添える。各担当は下表の枝の最新 HEAD から作業し、次巡の論証・必要なコードと出力を追加する。固定した第二巡の論証はこの下の資産表にある。

|担当|継続する研究ブランチ|第三巡で先に読む箇所|
|---|---|---|
|U1|[research/u1-signed-divisor-dispersion-2026-12-02](https://github.com/tara-sooo/A166944-Lean/tree/research/u1-signed-divisor-dispersion-2026-12-02)|[論証 §§1–2](derivations.md)、担当指示の U1|
|U2|[research/u2-mellin-weighted-overlap-2026-12-03](https://github.com/tara-sooo/A166944-Lean/tree/research/u2-mellin-weighted-overlap-2026-12-03)|[論証 §3](derivations.md)、担当指示の U2|
|C1|[research/c1-factorable-switching-2026-12-03](https://github.com/tara-sooo/A166944-Lean/tree/research/c1-factorable-switching-2026-12-03)|[論証 §§2–4](derivations.md)、担当指示の C1|
|C2|[research/c2-buchstab-vaughan-localized-lp-2026-12-03](https://github.com/tara-sooo/A166944-Lean/tree/research/c2-buchstab-vaughan-localized-lp-2026-12-03)|[論証 §§1, 4](derivations.md)、担当指示の C2|
|G|[research/g-cofactor-hall-2026-12-03](https://github.com/tara-sooo/A166944-Lean/tree/research/g-cofactor-hall-2026-12-03)|[論証 §3](derivations.md)、担当指示の G|
|V|[research/twin-prime-redesign-V-audit-2026-12-02](https://github.com/tara-sooo/A166944-Lean/tree/research/twin-prime-redesign-V-audit-2026-12-02)|[論証](derivations.md) の §3、§2.1、§1 の順、[検証コード](verify.py)|

各巡の終わりに担当者は、自分の継続レーンに成果コミットと未解決の再開点を記録する。次の統合担当は上表の六つの枝から成果を直接読み、参照したコミットを固定して次巡ノートを同じ統合ブランチに追加する。チャットでの引き渡しはノートまたは成果コミットの URL で足りる。形式の参考は [Dudeney 研究の第三巡総括・第四巡指示](https://github.com/tara-sooo/math/blob/dace6bc7dde0e4a58d646078647d4e1ee368990e/research/dudeney-reflections/round-04-synthesis.md)。

## 配分を変える理由

1. **無条件の主力は、片側が本物の素数で、もう片側の最小素因数が中間域にある符号和に置く。** U1 の $R$ と C2 の Vaughan の Type II は右重みを揃えると、任意の固定逆対数冪の精度で互いに符号を反転した全残差になる。C2 の Type I 主項はこの精度で無条件化できる。二つの全残差の改善を別々に足す予算は組まない。実素数だけを右に選ぶと三因子の混入を追う必要がなくなり、左に実在する最小因子を一つ公開できる。[導出 §§1–2](derivations.md)
2. **条件付きの主力は、実素数の隣で $K-A/2$ を共通の符号重みで直接評価する。** 五仮定で先に取るべきものは、真の差2上で局在反結合と値の違う混合統計である。C1 の上界は汚染量の計上に使い、C2 の Type I は既知項として取り除く。C1 の旧 $K$ 単独の閾値は、通常の因子密度で予測される値より負側にある。[導出 §4](derivations.md)
3. **疎な一組に備え、最初の rough 中心に二枠を残す。** C1 の指数 $3/8$ の素数積に下界篩を使えば、G の旧上界 $w^{11/3}$ は $O_\epsilon(w^{16/5+\epsilon})$ に下がる。G の素数余因子の飽和定理 H-c が記録に適用された高位置帯の外に入る。ここから先はその記録が双子であるか、別の到達点で容量が一つ不足するかを調べる。位置上界を作った積自体は合成である。[導出 §3](derivations.md)

## どこまで証明できれば終わるか

|経路|既に使える成果|次の十分条件と、その強さ|
|---|---|---|
|無条件・実素数と中間因子|$I=(X,2X]$, $L=\log X$, $U=\mathfrak S_2X/L^2$。$E$ は、$n+2$ が素数で $n$ が平方自由、$c\log\log X<P^-(n)\le X^{3/7}$ のときの $A_D(n)$ の和。$D=\sqrt X e^{-\sqrt L}$。これより小さい因子域は $O_H(X/L^H)$、大きい因子域の合成数は全て半素数で対数重みの上限は $(4\log(8/7)+o(1))LU$|$\liminf E/(LU)<1-4\log(8/7)=0.4658744295\ldots$。ある非有界な尺度列で $T(X)\gg U$ を与える。区間と上界篩の実係数を保存すれば逆対数冪の余裕も可能|
|条件付き・同じ素数母集団|$\alpha=3/11$, $A=T+B_2+B_3$, $K=B_2-T-B_3$, $M=K-A/2$。$2T=A/2-M-2B_3$|$\liminf M/U<a_0/2-2b_3=-0.34382951\ldots$。$a_0,b_3$ は C1 の漸近係数。精密には厳密な式を使う。中間の合格点は実差2で $M<-\eta U$、その時点で他の $T=0$ 配分も再検査する|
|無条件・一組|$M_{\rm rec}(w)=\min\{x\in6\mathbb Z_{>0}:P^-(x-1),P^-(x+1)>w\}\ll_\epsilon w^{16/5+\epsilon}$。同一幅 $h$ の窓では $q>h+1$ の後期消失素数が単射|非有界な $w$ で $M_{\rm rec}(w)<q_+(w)^2-1$、または非有界な位置の実窓で $|S|-|\bigcup_{x\in S} Q_x|\ge1$。前者は単独では予想と同値なので、より小さい中心の実被覆から導く補題が要る。固定密度は不要|

半水準超の定理は定められた因子分解可能な篩重みで用いる。実素数を条件とする符号付き係数に適用するには、その係数自体の分解または剰余の個別の評価が必要である。[Pascadi, Prop. 4.4, Thm. 5.4](https://arxiv.org/pdf/2505.00653v2)・[Lichtman, Thms. 2.10, 2.12, Prop. 5.5](https://arxiv.org/pdf/2109.02851)

## 第二巡の資産と使い道

|担当と固定論証|採用するもの|次の判断に影響する制約|
|---|---|---|
|[U1　同一整数内の符号反転](https://github.com/tara-sooo/A166944-Lean/blob/53e8b3bc18628b15f21807c2e8a9439fe3c480e1/research/u1-signed-divisor-dispersion/round-two.md)|固定の滑らかな正幅の約数帯で $O_f(X/L)$。選択した小素因数が3個以上の部分の係数は $O_f(\varepsilon)$|残る0–2個の定数は同時に小さくならない。鋭い帯の $O(XL^{1/3})$ は目標を超す。今回の (5),(6) は全約数上の別の分解|
|[U2　Mellin と物理重複](https://github.com/tara-sooo/A166944-Lean/blob/88c2efd4513cb5f2d305f3b87580b24698b2f954/research/u2-mellin-weighted-overlap/README.md)|実数 $s>0$ の正規化 Mellin 和では二つの形式を固定できる。LL・LH・HH は実在する互いに素な重複集団|$s$ の除去と符号付き尾、段階被覆の残額 $1+b(2U_\beta-J-1)>1$ が残る。理想係数 $9/16$ は生存率ではない。大区間での損失を短窓に比例配分できない|
|[C1　因子を選んだ切替](https://github.com/tara-sooo/A166944-Lean/blob/523e04cd6211294f66ed9c4dbf21f20f81058379/research/twin-prime-c1-factorable/README.md)|$\alpha=3/11$ で $B_3/U\le0.25151506\ldots+o(1)$、$T+B_2$ の下界係数 $0.06688616\ldots$。下界篩はシフトした rough 整数も供給する|$T+B_2$ と $T+B_3$ の混同は不可。三因子積の反対側が rough な係数 $0.05008557\ldots$ からは合成寄与を引く必要がある。一点の位置を上から決める用途では引く必要がない|
|[C2　Vaughan と局在反結合](https://github.com/tara-sooo/A166944-Lean/blob/06a710beb13dee3f79091122353946a21114bb66/research/twin-prime-round-two/c2-buchstab-vaughan/README.md)|実最小因子帯ごとの Type I と、固定輪・既存モーメント・Chen 供給・Type I を保つ $T^*=0$ の緩和モデル|モデルが外した条件は差2。固定輪の $o(X)$ の精密化だけで稀な $X/L^2$ の実母集団の符号は決まらない。五仮定の独立性の証明ではない|
|[G　候補集合と Hall 不足](https://github.com/tara-sooo/A166944-Lean/blob/2f0baf2bf9ec14bbb3ebf67af2efcdc1e1a65f3d/research/g-cofactor-hall/README.md)|同じ窓の $519090,519120$ で候補が共に $\{307\}$、よって少なくとも一組。粗い余因子帯の共通候補を生む H-a,b,c は方法の限界を示す|H-c は $\kappa<5/17$、対数冪の法、期限と帯幅等を仮定する。ここを外れることは成功条件ではない。H-a の合同類飽和や真の合成因子も残る|
|[V　半水準・実個数・上界篩・一点監査](https://github.com/tara-sooo/A166944-Lean/blob/46fcce1d0e15fb03d2aa618b9beb7668557b6229/research/twin-prime-round-two-V-audit/README.md)|混合項は $S N_w+O_H(X/L^H)$。動的 $\alpha=1/3-O(1/L)$ で $B_3=O(X/L^4)$。適合する上界の $3.4002754J_3$、有限 Hall 集合 $\{163\}$|精度を保つには実個数と実篩係数を使う。三因子上界を小さくしても奇数型 $H=T+B_3$ の下界は生じない。Richert 重みが素数指示と一致する領域では、正値の証明が元の問題を含む|

旧奇数型は比較用に残す。$\alpha=8/25$ では V の $b=0.012255551364\ldots$ を使い $\liminf R(W_\alpha)/(LU)<1+J_3-b$、または $\limsup\mathcal V(W_\alpha)/(LU)>-1-J_3+b$ が十分。C1 の因子選択でもこの領域の最大因子指数 $v\in[1/3,0.36]$ は $h(v)\ge3/5$ なので $b=(10/3)J_3$ を使用できる。小さい係数は混入上界の改善である。吸収に必要な実供給が得られたときにこの経路に戻る。

## 次の六担当への指示

各担当の開始点は本計画と上表の固定論証。成果には母集団、真の差2、尺度列、篩の符号、残余の向き、および全体に戻した誤差を記す。

|担当|初手と数学的手法|継続・切替の判定|
|---|---|---|
|U1　無条件の主力|(5) を $E_{3/7}$ に入れる。最小因子 $q$ を固定したまま、もう一つの素因数との (6) を用いる。まず固定の帯、例えば $X^{1/10}<q\le X^{1/7}$ を選び、$qa+2$ の実素数条件、$P^-(a)>q$、$(a,q)=1$ を保つ。$qd$ を一法にできる部分と積が半水準を越す部分の寄与を両方出す|合格は符号を保持した $LU$ 単位の**片側定数**と、補集合に移った損失の上界。固定箱の $O_f(LU)$ だけなら箱を増やさず、$q$ 固定の補因子切替に移る|
|C1　無条件解析の補助・条件付きの共通重み|大きい最小因子上の半素数費用 (3) を、真の $qr+2$ と $\log\min(q,D)$ を残して箱別に評価する。$q>X^{1/4+\rho}$ の三因子は §2.2 により小さい。次に $E$ の隣接帯と同じ篩係数で結合し、二因子費用を共通に引く。または C2 の $M$ に有効な、実素数を片側に保持した新しい混合行を出す|閾値に寄与する節約を同じ $X$ で証明し、独立上界を足した場合と比較する。$B_3$ の上界だけの再最適化や実素数条件を外した供給だけなら補助資料で終了|
|C2　五仮定による独立計画|$w_M$ の Type II を、二因子・三因子・素数を共通にしたまま Buchstab/Vaughan で展開する。最小因子と $dc$ の因子のどれが固定かを明記し、GRH は一変数まで、固定相関を用いるなら残りの素数条件の移送誤差を出す。まず一つの正幅帯で実モデルとの差を取り、同じ線形結合が他帯で失う量を求める|中間は実差2で緩和モデルを排除する片側不等式。全域で $M/U<-0.34382951\ldots$ に固定余裕、または同じ尺度で $A/2-M-2B_3>0$ が最終。Type I の再計算や新しい周辺モーメントだけなら停止|
|U2　物理区間の最小因子|第一記録の範囲 (7) で $x'<M_{\rm rec}(w)$ が小素因数で被覆される制約を具体的に使う。前巡の段階式では HH の下界と同じ $R_T$ 上で、各側の高い証人を実最小因子と余因子に切替えて上から数える。LL・LH を段階除去後にもう一度引かない|同じ実区間で証人容量と重複の差を $|R_T|$ と比較する。完全な被覆をなお許す場合、その被覆で同時実現が必要な具体的因子対を G に渡す。Mellin は無重みの物理上限まで尾を含めて戻せる場合に再開|
|G　疎な一組|証明書を試す対象は最小の実座標、または事前に定めた窓の生存集合とする。(7) を与えた半素数中心は既に片側が合成なので証明書探索対象から外す。有限双子を仮定した記録 $q_+(w)^2-1\le x\ll w^{16/5+\epsilon}$ で、偽の補因子候補をどの合同・期限・最小性で排除できるかを調べる。狭い帯でも実際の合成因子を候補に必ず残す|無限への中間条件は、適応期限または最小性が共通候補の帯を減らす**実記録上の**不等式。最終は非有界な窓で Hall 不足1。粗い帯に H-a が残るときは時計条件付き直接ゼロ着地の $A+1<p^2$ 型へ切り替える|
|V　独立監査|優先順は §3 の下界重み・局所密度・$6$ 格子と (7)、§2.1 の成長する小因子積と法の重複、§1 の GRH 除去、(3) のシフトの符号。次に C2 の新しい片側制約を満たす $T=0$ の配分を探す。必要なら有限代数部分を Lean 化する|誤りは最初の破綻する等号または原定理の条件を示す。既知の $T^*=0$ の一例の排除と、全ての $T=0$ 配分の排除を区別する。有限試験は再現コードと端点を添える|

条件付き研究には **Dirichlet GRH、通常平均の二点 Chowla、修正版の通常平均二点 Elliott、連続整数の最大素因数についての Erdős–Pomerance、指定法に対する Jacobsthal 上界** の全てを許す。固定形式から増大する係数への一様性、素数上に条件づけた相殺、Elliott–Halberstam は入力に加えない。後二つの指定仮定は、切替後に実際に連続二整数または一つの指定法が現れたときに使う。完成を優先し、仮定数は評価指標にしない。[正確な五仮定と適用範囲](https://github.com/tara-sooo/A166944-Lean/blob/6e108eb75966d99fed1cb3fdb35b0db1675f64a6/research/twin-prime-proof-redesign/chen.md)

## 保留する研究と再開条件

停止待機の $1/4$ 基準と時系列 MIN の直接ゼロは、疎な一組の代替として残す。記録最小値、逆像森林、エントロピー、臨界変位輸送、再発火、局所断面、素数選択自由度、六形式篩、段階補充は、実時計で合法な終点の供給または実変位を負担する部分への片側節約が示された時点で再開する。中間分岐の追加は全人工の停止木、直後の異なる分岐は172点の終点重複と両立する。全周期平均の短窓移送には物理区間内の lift 数が要る。既存 Lean 宣言と適用条件は初回台帳に保存されている。[研究資産表](https://github.com/tara-sooo/A166944-Lean/blob/6e108eb75966d99fed1cb3fdb35b0db1675f64a6/research/twin-prime-proof-redesign/assets.md)・[独立総合監査](https://github.com/tara-sooo/A166944-Lean/tree/9d073f9c31366e20f9bb45efd2b8efa35596a1e8)・[適応的 Fermat](https://github.com/tara-sooo/A166944-Lean/tree/37487c84df60b0d1835828c4f7c252cbf6c79a6d)・[六形式](https://github.com/tara-sooo/A166944-Lean/tree/ce8dc5c51d8c539afa80da27bdb15be89bb4ed83)・[増加深度と終点集合](https://github.com/tara-sooo/A166944-Lean/tree/863a8cf4dc3103f47ea0a8003d040317875272bf)

Friedlander–Iwaniec の漸近篩は、分布の剰余項に加えてパリティを識別する双線形評価を必要とする先例である。第三巡の比較対象は、その双線形仮定に相当する実算術を本列でどこまで示せるかである。Tao の対数平均定理は固定した二形式で成立し、U2 の Mellin の正規化を取り去る誤差までは供給しない。[Friedlander–Iwaniec](https://arxiv.org/abs/math/9811186)・[Tao](https://arxiv.org/abs/1509.05422)

[数学的論証](derivations.md)・[検証コード](verify.py)・[検証出力](verification.json)
