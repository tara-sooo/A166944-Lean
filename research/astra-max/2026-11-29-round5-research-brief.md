# Astra Max 第5回研究引き継ぎ — 初出順位積・最終待機・双子素数の直接抽出

2026-11-29 JST。対象: `tara-sooo/A166944-Lean`、ブランチ `research/min-negative-lean-live-survival`、Issue #10（親 #1）。
第5回の数学的基準スナップショット: `11f332d946bd0c48e5f9bcbec22f676e92eeb913`。作業開始時に現HEADと差分を確認する。

## 1. 今回の目的

最終目標は無条件の双子素数予想の証明、独立検証、Lean形式化。第4回では旧Target Eの密度下界が成立しないことを証明し、総発火回数・新出素数積の個別上限を必要としない初出順位積 D による直接十分条件に置き換えた。

第5回の主課題は、既存の実HIGH集団から、初出順位積を過度に増やさず、長い最後のidleを許す実中心へ到達する根の下界を得ることである。D制限そのものの成立可能性も研究する。第4回と同じように十分条件が不適切と分かれば、反証を明示し、より実軌道に適合する十分条件または別の直接証明に進む。十分条件・上界の追加だけを終了成果にしない。

今回の配分の目安（固定ノルマではない）: 実到達下界40%、Dの成長と停止解析25%、終端評価・符号化の改善20%、単一根の直接証明10%、初期の依存命題確認5%。完全証明に到達した場合は全依存関係の検証と形式化に必要な時間を優先する。

## 2. 必読資料と過去の成果

以下は第4回の原ノート4本。定義、例外集合、定理の量化は原文に従う。第4回の報告や本引き継ぎはその代用ではない。

1. [既知時計の決定論的再生と旧Target Eの排除](https://github.com/tara-sooo/A166944-Lean/blob/11f332d946bd0c48e5f9bcbec22f676e92eeb913/research/astra-max/2026-11-29-round4-clock-replay-and-target-e-obstruction.md)
2. [素数積による空間壁・初出順位積](https://github.com/tara-sooo/A166944-Lean/blob/11f332d946bd0c48e5f9bcbec22f676e92eeb913/research/astra-max/2026-11-29-round4-product-wall-and-fresh-event-ranks.md)
3. [二つのrough visitを利用した素数積上限の除去](https://github.com/tara-sooo/A166944-Lean/blob/11f332d946bd0c48e5f9bcbec22f676e92eeb913/research/astra-max/2026-11-29-round4-two-rough-visits-remove-product-cap.md)
4. [指数.35の大移動分類・低い観測高さでの直接双子素数条件](https://github.com/tara-sooo/A166944-Lean/blob/11f332d946bd0c48e5f9bcbec22f676e92eeb913/research/astra-max/2026-11-29-round4-pilot-large-jumps-and-earlier-twin-test.md)

[第4回の8ファイル差分](https://github.com/tara-sooo/A166944-Lean/compare/d14d380147b715a1ba3b412bdd42f642c4477150...11f332d946bd0c48e5f9bcbec22f676e92eeb913) / [Issue #10記録](https://github.com/tara-sooo/A166944-Lean/issues/10#issuecomment-7247636687)

第1回は3素数積による供給（.3未満、後続研究で.3125未満）。第2回は静的な両側rough対の1/3突破（.324/.334）、cofactor位相と双子素数終端条件。第3回は増加する回数の実発火とfirst-.28315の構成、固定変位型直接条件への道筋。通常モデルによる後続研究は静的.3381、実HIGH後の局所停止・多段階の実経路、適応型発火列、相対篩、first-use macro entropy、既存高密度.2855–.2856集団上の長期継続を導出した。これらの詳細と文献・代替条件は[第4回引き継ぎ §§2–9](https://github.com/tara-sooo/A166944-Lean/blob/11f332d946bd0c48e5f9bcbec22f676e92eeb913/research/astra-max/2026-11-29-round4-research-brief.md)を参照。旧§4 Target Eは下記の通り撤回する。第4回以前の未証明の輸送を成立済みとして再利用しない。

現在のプロジェクト内評価は暫定4.84–4.85。実first-.35の密度下界、M85（first-.4）、無条件双子素数、独立専門家検証、最新の解析的命題のLean形式化は未達。評価値は証明完成率ではない。

## 3. 出発集団・力学・量化

L=log R、ell=log L。既存のplus孤立first HIGH集団を使う。r∈[R^.2855,R^.2856]、着地X=r(v−1)、h0=r、canonical birth A=X+r−1∈[R,2R]∩6Z。旧sourceの二形式 v と rv−2 は固定多項式rough。既存paper-level供給 Ω(R/L²) roots は Wu (2004) Lemma 2.5 の適用を含む（第4回clock note §4および第4回以前のsource原証明）。独立確認する際は短い素数係数、長い因子の位相・剰余条件、篩水準と誤差を明示する。

時計n、中心x、高さh=x/2+n。初期は(x,n)=(A,3−A/2)。次のn'=n+1に対し plus: p|x+1, n'≡0 mod2p、minus: p|x−1, n'≡p+2 mod2p。適格な奇素数の最小が実winner。発火時x'=x−p+1、h'=h+1−(p−1)/2、非発火時h'=h+1。現在の空間候補pに対して次の実発火までの待機は≤2p。発火直前の高さとの必要関係 p≤2h_pre+3、実際の時計整数（着地からの到着高さh、全待機wなら2h+2w+1または2h+2w−5）を原証明で確認。

suffix gain g=X−x、総canonical gain G=A−x=r−1+g。経過時間wに対しh=r+w−g/2。first-Hは真の初回到達であり再到達ではない。物理状態(x,n)の一致が合流。固定高さではx一致と同値。canonical rootsの数と異なる終点数を混同しない。根を途中で再出発させず同じ実経路を扱う。

## 4. 第4回の決定的変更 — 旧Target Eは排除済み

固定a0=.05、十分小さいc0>0、s=floor(c0 log ell)、Q=2∏_{3≤p≤s}p≤ell^a0。macroはp>sの実発火（多項式規模の素数に限らない）。Jは再出現を含むmacro回数。Pは初期rを除く相異なる新出macro素数の積。

旧Target E: J≤floor(2.8 ell/log ell)、P≤R^.2134で、Ω(R/L²)根が近平方根へfirst-hit。第4回ではこの回数制限だけでも要求密度が成立しないことを証明した。具体的に、o(R/L²)例外を除き、同じ実根はsubpower time/gain内にfloor(36 ell/log ell)回のmacroを起こす。高さはr+R^o(1)。双子素数の有限性を仮定しない。したがって旧Target Eをそのまま復活させない。

既知ラベルと合同ピンから絶対時計・既知の候補の次waitが決定される。新出ラベルとその割込位置を指定すれば、既知ラベルの再発火列は決定論的に再生できる。既知の候補を全実winnerと取り違えず、未知候補が先に割り込める全位置を符号化する。fast候補の時計因子による逆数和、slow候補の両隣roughness、互いに異なる訪問点のjoint sieveを組み合わせることで、従来の粗いrepeat branchingを改善した。

## 5. 新しい量 D と壁

K=ceil((log ell)^2)。各 genuinely fresh macro prime p_i（初期rを除く）について、d_i=1+前のfresh発火（最初なら元HIGH）からp_iまでの既知ラベルによる完了移動イベント数。小素数発火も既出macro発火も数える。idle tickは数えない。D=∏_i K d_i、空積は1。最後のfresh発火以降の既知ラベルだけの区間ではDを増やさない。

空間壁: ある有限prefixで使用する小ラベルと新出macroラベルがすべてQPを割り、QP<r−3なら、初期rの再発火は空間的に不可能。g<QP。証明: 偶数境界のQP倍数を各ジャンプp−1が右から左へ越えられない。初期rに対する偶数変位ではg<r−3の範囲で両隣のr整除が起きない。回数がいくら多くても全完了wait W≤3g（2p≤3(p−1)）。最終idleが全既知ラベルの最大待ちより長ければ、最後のfresh後のrestricted pathが停止する一意のtrapである。trapの手前で未知ラベルが実際に割り込まないことは下界構成の核心であり、既知ラベル上のtrapの存在だけでは証明にならない。

D≤L^sigmaのときfresh数m≤sigma ell/log K=O_sigma(ell)。ただし発火総数はこれに限定されない。途中のrestricted path上の位置を数えるには追加site rankが必要。最後の吸収trapには追加rankが不要というのが現行証明の重要な点。

## 6. 現在の直接十分条件 — 第5回Target F（OPEN）

固定0<xi<1、H_xi=floor(sqrt R exp(−L^(1−xi)))。
固定2≤sigma<2+xi。
無限に増大するR列で、既存のplus HIGH根のΩ(R/L²)個がD≤L^sigmaのまま真のfirst-H_xiに達すれば、双子素数予想が従う（第4回ノート2–4とsource lowerの独立確認が必要）。

具体的な最初の目標は xi=.6, sigma=5/2:
    H_*=floor(sqrt R exp(−L^.4)), D≤L^2.5.
別途総発火回数、P、gain、変位候補数、distinct endpointsの上限を仮定しない。これは第4回で初めて得た新条件であり、旧Target Eとは異なる。

既存上界の内容:
- 既知時計を使うfast branchingとslow発火点のtiny Bonferroni penaltyにより、重み付きrank sum≤L^(sigma+o(1))。実際のrank分布の下界・確率法則を意味しない。
- 2つの大きな新出素数のprecenterまでを数える（2つ目の素数ピン自体はまだ掛けない）。fast大ラベルは時計因子で除去、slowは両側Y/2-rough（Y=exp(L^gamma)）。旧二形式と二訪問点の四形式のsieve loss L^(-2−4gamma+o(1))。sigma<4gamma<4なら密度scaleで例外。CRT誤差はrPまで、最大1つの先行大ピンでc+.5<1。無条件の例外評価である。
- 1つの巨大なp>V=exp(L^gamma')だけがある場合、pの再発火とrの復活を空間壁・薄いresonance帯で除去する。真のfirst-Hにはpの高さdropを回復する長い最終idleが必要なので、大発火precenterと回復のterminalという二つのrough visitsで排除する。したがってD制限first-H成功根のうちo(R/L²)例外を除き、P≤UV=R^o(1)、g<QP=R^o(1)、最終idle長(1−o(1))H。ここでU=Q exp(O_sigma(ell L^gamma))、gamma<gamma'<1。
- 残る非双子素数終点ではleast composite factor t∈[H_xi/5,sqrt(2R+1)]。sum 1/t=O(L^(-xi))。旧二形式＋新終端二形式＋tのピンとrank sumから non-twin root upper R L^(−4−xi+sigma+o(1)) + power-saving error=o(R/L²)。xi=.6,sigma=2.5なら指数−2.1+o(1)。
- xi=.6,sigma=2.5でgamma=.63,gamma'=.64を取るとg≤exp(2L^.64)が例外外で成り立つ。固定終点yとgからr|y+g、r候補は有界。従ってTarget Fから少なくとも ≫R exp(−2L^.64)/L² 個の相異なる双子素数中心が従う。これは下界が得られた場合の条件付き抽出数である。

第4回の無条件前進: 任意固定0<epsilon<2について、o(R/L²)例外を除く元根がD>L^(2−epsilon)に達する。到達時刻・gain・Pはsubpower、高さr+R^o(1)。このrank exitと36 ell/log ellのmacro stopは同じ根で追跡できるが前後順序の保証はない。Dの成長を止められることやL^2.5以下での成功下界はまだ得られていない。sigma<2での密度scale成功は双子終点も含め排除済み。

## 7. 第5回で解く具体的な問題

A. 最終trapの実到達下界（主目標）
第4回で得た初期のrank exitより先へ、同じoccupied rootsを継続する。D≤L^2.5の範囲で実際の最終idleを生じる根の下界を証明する。例外を除く成功根では最後のidle開始までのg, wがR^o(1)なので、長い距離の連続発火による上方輸送を前提にしない。

候補となる研究方向:
- 既知ラベルrestricted pathが停止するtrapへの写像を、未知ラベルによる最初の割込と組み合わせる。初出rankごとの実root数の下界、trapの占有率、早い競合発火がない条件を同時に数える。
- 順位積budgetの停止時刻を変数にした最小損失の反復原理、初出直前・直後の物理状態に対する分布、実際に占有された合同類の下界を探る。合同類の候補の数やupper sieveを実root lowerと混同しない。
- 既知時計と空間壁を利用してrankの消費を抑える構成、過去の初出pinを再利用する場合のexact correlation、最終restricted trapの両隣のroughnessを強制できる解析的条件を探索する。
- reverse/first-entry counting、占有語の重み付き上下界、局所移動からの全体transport。静的なrough pairの供給を使う場合は、実際のHIGH根からその中心へ到達することを証明する。
これらは研究候補であり証明済み命題ではない。

B. D制約自体の成立範囲
旧Target Eが失敗したことを踏まえ、D≤L^2.5の条件が密度scaleで成立可能かを独立に調べる。特にD>L^(2−epsilon)が早期に強制される結果を超えて、2.5または3に達するrankの無条件下界が成立するか、逆にrankを抑える構造があるか。Dの単調性は上限保存を意味しない。もしTarget Fが排除された場合は、その適用範囲（全終点/非双子のみ、root density、時間scale）を明記し、直ちにCまたはDへ進む。必要なら新しいsource集団・別の十分条件を選ぶ。

C. 終端評価の改善・複雑度指標の再設計
現行rank sum L^(sigma+o(1))を、実占有rankと時計・空間条件の相関から改善できないか。rankの単純積は記述上の上界であり、実際のd_i選択肢数とは一致しない可能性がある。初出間隔・同じpinの再利用・符号・複数rough visits・last idleからの逆制約を使い、許容sigmaを拡大するか、別の複雑度量へ置換する。大ラベルが複数ある経路のCRT水準、同じ素数の再出現、rankを追加すべき中間位置と最終trapの区別を保つ。非双子のみの追加pinを使う上界と、双子を含む全軌道上界の両方を比較する。全終点が排除されるような条件を直接目標にしない。

D. 単一根の経路（密度目標より弱い存在条件）
第4回product-wall note §2: S=sqrt(2R+1)、一つの既存HIGH根をceil(3S) suffix ticksまで走らせ、その間ずっとQP<r−3（Pはdistinct-new macro積）なら、g<r、W_complete≤3g、最後のidle>2S、ゆえに最終中心は双子素数である。無限増大するslabでこのような根を一つずつ得れば双子素数の無限性が従う。D制限なし。これを密度scaleのTarget Fと並行する、より弱い存在目標として扱う。単にprefix productがsubpowerという既存結果を3S ticks全体の上限に延長しない。

以前のmod2310 witnessも利用可能:
    W≤17G/8+395/12−(1/8)sum(p−281)_+ .
birth-to-Tの非双子終点に対しS=sqrt(2R+1), T=ceil(8S)なら
    17G_T−sum(p−281)_+ ≥8(T−2S)−790/3 .
厳密な違反を無限増大slabで得るか、G_T/T<6/17を固定正余裕で示す単一根で十分。[mod2310とsingle-cap](https://github.com/tara-sooo/A166944-Lean/blob/11f332d946bd0c48e5f9bcbec22f676e92eeb913/research/2026-11-28-min-negative-mod2310-and-single-cap-gain-record.md)
ほかに固定/重み付きsuffix変位・単一cap報酬・distinct-site型終端条件がある。[第4回引き継ぎ §7](https://github.com/tara-sooo/A166944-Lean/blob/11f332d946bd0c48e5f9bcbec22f676e92eeb913/research/astra-max/2026-11-29-round4-research-brief.md)から原ノートへ進む。

## 8. .35 pilot・M85との関係

.35 pilotは真のfirst-H=floor(R^.35)でΩ(R/L²) distinct physical sites、総canonical G≤4H。M85は同様のH=floor(R^.4)。いずれも未解決。第4回の.35結果は、D≤L^sigma (sigma<6)の成功根について、例外外でsubpower gainのみ、またはsubpower区間に挟まれた1回のgiant firingに分類できるというもの。さらに固定delta>0, sigma<5で総G≥delta R^.35の成功根はo(R/L²)。この上界は無条件で双子終点も含む。D制限のない.35やM85を排除しない。三rough-visitのCRT予算 .2856+2*.35=.9856 は.4にそのまま適用不可。

Target Fが得られれば途中の.35と.4のfirst-heightを同じ最終idle区間で横切る（例外外）。ただしroot数とdistinct centersを区別する。M85の密度規模distinct sitesは別の合流/逆multiplicity評価が必要で、Target Fの条件付き双子抽出数R^(1-o(1))から自動的にM85のΩ(R/L²) distinctを主張しない。M85を達成しても最終目標の証明ではない。直接証明に成功するならM85を飛び越えてよい。

## 9. 最初の短い監査と研究の継続

第4回の4ノートはpaper-level。初期の監査で、source lower、clock replayの一意性とtie、rankの定義と最終trap、product wallとr/p resonance、fast大ラベル除去の+1誤差、slow-site間の異なる形式、growing tiny sieveとfixed-dimension sieveの積、least factor tの範囲と独立性、Rankin和の指数を確認する。必要なら訂正して依存命題を更新。ここで研究予算を使い切らず、正しい構造を使って実到達の下界へ進む。

[第4回clock audit](https://github.com/tara-sooo/A166944-Lean/blob/11f332d946bd0c48e5f9bcbec22f676e92eeb913/research/astra-max/round4_macro_clock_audit.py)・[出力](https://github.com/tara-sooo/A166944-Lean/blob/11f332d946bd0c48e5f9bcbec22f676e92eeb913/research/astra-max/round4_macro_clock_audit.out)
[第4回rank recovery audit](https://github.com/tara-sooo/A166944-Lean/blob/11f332d946bd0c48e5f9bcbec22f676e92eeb913/research/astra-max/round4_rank_recovery_audit.py)・[出力](https://github.com/tara-sooo/A166944-Lean/blob/11f332d946bd0c48e5f9bcbec22f676e92eeb913/research/astra-max/round4_rank_recovery_audit.out)
Python 3.10+ 標準ライブラリで各scriptを同じdirectoryから実行。第4回ではpinned remoteから再実行し保存stdoutと一致。1280 finite HIGH roots、44014 literal ticks、30030 residue controls、31205 prefix incidencesを検査した。有限検査は漸近下界や独立専門家検証ではない。

数値調査を使うなら、単なる成功/失敗の割合でなく、初出毎のd_i、log D、P、g、h、過去の最高h、最終trapのqmin、実次winner・waitを同じrootで記録し、反例と正しい不変量の発見に使う。proxy cutoffや小規模Rから漸近指数を外挿して定理にしない。現行条件が成立しないなら、その証明を保存してすぐ次の十分条件を調べる。局所補題、正の小増分、追加の上界だけで停止せず、新しい結果を次の論証へ繋ぐ。利用可能な推論予算内で複数の研究段階を連続して行う。

## 10. 保存と最終検証

AGENTS.md、README、RESEARCH_PROTOCOL.md、Issue #10と親#1を確認。この研究ブランチのみ変更し、main/core/他研究枝を不用意に変更しない。外部調査前に tara-sooo/ChatGPT-Context の BOOTSTRAP.md と関連研究検証・探索プロトコルに従う。外部定理の仮定・version・定理番号・可変剰余/係数の独立性・指数余裕を原文で確認する。above-halfの分布を可変剰余へ無条件に転用しない。

成果、証明ノート、検証コード、実行結果を段階ごとにcommitし、remote readbackを照合する。commitは中間チェックポイントであり研究終了条件ではない。十分条件の下界または別の無条件証明が得られたら、全依存関係を検証し完全な証明へまとめ、独立検証とLean形式化を進める。実行できなかった検証は具体的に報告する。

終了時の報告: 最強の新規命題、無条件/条件付き/反例の区別、同じ根で次に適用できた結果、依然OPENな具体的下界、独立検証・Leanの状態、commit/Issue/実行記録。今回の引き継ぎ文書自体は既存結果の整理と研究方針であり、新しい数学的証明ではない。
