# Astra Max 第3回研究引き継ぎ — 長期上方輸送から無条件の双子素数予想へ

2026-11-29 JST。対象: tara-sooo/A166944-Lean、Issue #10（親 #1）、branch `research/min-negative-lean-live-survival`。
研究基準スナップショット: `6bfff67f28096c166849a9aed99ce8780f471516`。
現状の研究水準は暫定4.84。最終目標は無条件の双子素数予想の証明、独立検証、Lean形式化。今回のAstra Max投入は、個別の指数・係数の改善より、最終証明につながる一般原理の発見を優先する。0.35は最初の実証目標、M85は中間目標であり、どちらも終了条件ではない。

## 1. 今回の任務と優先順位

**主任務A: 実際のcanonical軌道の長期上方輸送の下界を証明し、近平方根高さまで一般化する。** 現在の停止定理におけるGAIN分岐を排除・活用するか、異なる大域的な構造により、正の高さ増加と累積移動量・合流損失を同時制御する。固定段数の停止型コネクタや静的種の増加だけでは目標を満たさない。目標A0、A1、A2を順に（またはより強い定理から一括で）証明する。

**代替任務B: 双子素数予想に直接つながる単一capの報酬下界・重み付き生存下界・厳密な低ゲイン証人。** Aの方法に本質的な障壁が見つかれば、既存の終端上界を再利用して直接証明へ進む。Aより短い証明鎖が得られるなら優先してよい。

**補助任務C: 両側素因数相関の新しい下界。** 動的輸送への有用な初期分布、またはA/Bの障壁を解消する場合に取り組む。0.3381から0.35への静的改善のみで終了しない。より高い静的指数への一般化が見込める場合は独立の証明経路として発展させてよい。

利用可能な研究時間はAを中心に投入し、BとCへの移行は数学的な手応えに従って行う。固定の時間配分は指定しない。各補題・計算・コミットは中間チェックポイントとして扱い、得られた結果を次の証明に利用する。停滞時は関連論文、別の解析手法、反例、別の数学的構造を検討し、同じ行き詰まった探索の反復は避ける。必要な独立検証を含めて、可能な限り多段階に連続して進める。

## 2. 前2回の成果と現在位置

- 第1回（11/28、ユーザー報告34m46sで利用制限により中断）: Wuの分布定理を利用した3素数積の種。任意の固定指数 sigma<.3 における静止初到達の密度下界の論証を保存。その後、通常GPT-6.2でPascadiの普通二因子下界篩への適用を進め sigma<5/16 を得た。
- 第2回（11/28、35m19sで中断）: 14コミット、5研究ノート、2 Python検証コード。両側交換による .324（Wuのみ）、.334（Pascadi併用）の静止初到達密度下界、位相選択付きHIGH二者択一、近平方根の双子素数抽出条件。Pascadiの単位因子の解釈を原論文のdyadic規約とLemma5.6から確認。その後の通常GPT-6.2の因子別篩・variable/reverse Buchstabにより静的指数 .3381 まで改善。
- 第2回以降の最新成果: 累積移動量別の四形式上界、合流の二次・三次階乗モーメント、短時間のrough-entry帰着と小ゲイン予算の障壁、.35/.3265静止-or-HIGH、trimmed停止定理、実際の途中発火からの多段階relay。いずれも長期上方輸送下界そのものは未達成。
- 現在、指数 .35 のpilot、M85、双子素数予想はいずれもOPEN。既存解析はpaper deductionと有限検証が主で、独立した専門家による全証明検証は未実施。Lean coreに有限力学・最適化の検証済み部分があるが、解析的下界は未形式化。

過去の原資料（必要な部分だけ参照）:
- [第1回の3素数積](https://github.com/tara-sooo/A166944-Lean/blob/6bfff67f28096c166849a9aed99ce8780f471516/research/2026-11-28-min-negative-three-prime-supply.md)
- [第2回の1/3突破](https://github.com/tara-sooo/A166944-Lean/blob/6bfff67f28096c166849a9aed99ce8780f471516/research/astra-max/2026-11-28-round2-rough-pairs-past-one-third.md)
- [第2回の位相選択と双子素数十分条件](https://github.com/tara-sooo/A166944-Lean/blob/6bfff67f28096c166849a9aed99ce8780f471516/research/astra-max/2026-11-28-round2-cofactor-phase-high-and-twin-criterion.md)
- [旧第2回引き継ぎ](https://github.com/tara-sooo/A166944-Lean/blob/6bfff67f28096c166849a9aed99ce8780f471516/research/astra-max/2026-11-28-round2-research-brief.md)（古いOPEN目標を最新の静的成果と混同しないこと）。

## 3. 厳密な力学・目標の定義

L=log R、Pi_R=2 C_2 R/L^2（C_2は双子素数定数）。canonical birth A∈[R,2R]∩6ℤ、(x,n)=(A,3−A/2)、h=x/2+n。次時計 n'=n+1 が偶数なら p|x+1 かつ n'≡0 mod 2p、奇数なら p|x−1 かつ n'≡p+2 mod 2p を満たす奇素数の最小が実winner。候補がなければidle。発火で x'=x−p+1、h'=h+1−(p−1)/2、idleでh'=h+1。候補p≤2h+3。qmin(x)=min(P^−(x−1),P^−(x+1))。P^−は最小素因数。完全イベントの待機wは実winner pに対しw≤2p、任意の空間的候補qに対しw≤2q。発火着地ピンはplusで x'≡0,h'≡0 mod p、minusで x'≡2,h'≡3 mod p。

総ゲイン G=A−x（非減少、偶数）。birthからの経過時間 t=h−3+G/2。HIGH着地の高さh0からのsuffixゲインgとsuffix経過時間w_totalについて h=h0+w_total−g/2。**総Gとsuffix gを区別する。** 上方増分は最大1なので、実first-Hの軌道はそれ以前にすべての中間高さを通る。同じ物理状態 (x,n)=(x,h−x/2) から未来は一意。xのみの一致では一般に合流しないが、共通高さでのx一致は同一物理状態。初到達以前に同じ高さへ到達した軌道を再びfirstとして数えない。

### A0 — .35 pilot

既存の実HIGH源（例: .2855〜.2856のラベル帯）から H=floor(R^.35) への異なるcanonical first-H地点を Ω(R/L²) 確保する。総G≤4H。固定定数c>0で十分大R、または無限増大するR列上。新しいHIGH源を供給して解いてもよいが、旧HIGH群からの輸送を証明したと誤認しない。静的出生での達成もpilotとして記録するが、長期動的輸送の一般定理とは区別する。

### A1 — M85（OPEN）

H=floor(R^.4)、総G≤4H、canonical birthからの異なる実first-H地点 Ω(R/L²)。age=H−3+G/2≤3H。合流した祖先は1地点として数える。M85または同等以上の核心的な突破が水準4.85の基準。M85単独は双子素数予想を含意しない。

### A2 — 双子素数へ直接つながる輸送（OPEN）

既存の静的first-.334源として、各十分大slabで少なくとも .09 Pi_R の異なるA（両隣4R^.334-rough、G=0）が供給される。これは実HIGH着地群とは異なる。元のcanonical履歴から継続し、H=floor(R^.4985) まで、**総G≤.6Hで、少なくとも .0423 Pi_R の異なる実first-H地点**を無限増大するslabで構成する。例えば .09 Pi_R 個を選択した種群からその47%以上に相当する異なる到達点を得ればよい。任意の種群全体の47%という必要条件ではない。

既存の非双子素数上界（Wuのunrestricted product level d0≈4/7、固定小slack）は
    K_nt(theta) Pi_R + o(Pi_R),
    K_nt(theta)=4/d0 * log((1−theta)/theta).
theta=.4985 で pre-error .042007478 Pi_R の上界係数を得るので、.0423との厳密な余裕がある。適用条件を独立に確認すればA2から双子素数の無限性が従う。別の目標高さ・密度・厳密な余裕で同じ終端容量を超えてもよい。例: seed .3 の1.05 Pi_Rに対し theta=.4751 の上界 .697899353 Pi_R、seed .324 の .34 Pi_Rに対し theta=.4925 の上界 .210052512 Pi_R。上限G≤.6HはM85の4Hより強い。A1の達成後にこのゲイン条件を自動的に満たすことはない。

出典: [最新のseed密度と終端十分条件 §2,5](https://github.com/tara-sooo/A166944-Lean/blob/6bfff67f28096c166849a9aed99ce8780f471516/research/2026-11-29-min-negative-product-variable-buchstab-and-direct-high.md)。
[reverse Buchstabと非双子素数終端容量](https://github.com/tara-sooo/A166944-Lean/blob/6bfff67f28096c166849a9aed99ce8780f471516/research/2026-11-29-min-negative-reverse-buchstab-and-double-composite-terminal.md) は両側合成数の容量がtheta→.5で二次的に減ることを示す（prime/P2は残る）。両側合成数の上界だけで全non-twinを除外しないこと。

## 4. Aのための最新の道具 — 読む順序

### 4.1 実際の途中到達からのrelay（最優先で読む）

[later-arrival relay, §§1–5](https://github.com/tara-sooo/A166944-Lean/blob/6bfff67f28096c166849a9aed99ce8780f471516/research/2026-11-29-min-negative-later-arrival-relay-and-three-stage-transport.md)
[trimmed stopped HIGH, §§1–5](https://github.com/tara-sooo/A166944-Lean/blob/6bfff67f28096c166849a9aed99ce8780f471516/research/2026-11-29-min-negative-trimmed-stopped-high-and-positive-increment.md)

同一符号の実到達群 Ω(R/L²)、x0≡c_s mod r、h0=k r+b_s、(c_+,b_+)=(0,0)、(c_−,b_−)=(2,3)、r∈[R^a,R^c]、1≤k≤K≤R^kappa、2c+kappa<1。
T=floor(R^t)、D=floor(R^delta)、M=ceil(K T L^6)、E=(M+1)(D+1)。
t+delta+2kappa<a ならshell例外とnear-pairのo(R/L²)除去、最後の大ジャンプの競合グラフ修復により、密度規模の実物理状態非交差コネクタが残る。すべて高さ(1+o(1))h0、suffixゲイン≤E、時間≤T。

- TIME: Tまで完走し g<D。D≤Tなら高さ増分≥T/2（元のHIGH着地からの相対増分。canonical過去最高値の更新とは限らない）。
- GAIN: T以内にg≥D/2。delta>tなら少なくともD/4のゲインをラベルq−1≥D/(4T)が担う。実発火qを次の起点として再適用できる。大きい時計因子によるcut-clock fluxは実訪問状態とは異なる。

k=1の場合は t+delta<a（旧delta+2t<aから改善）。起点.2855に対してt=delta=.14、条件付き.3265源ではt=delta=.16が可能。TIMEが密度規模になる下界は未証明。

既存3段relayの例: .2855〜.2856源から(t,delta)=(.001,.283)のGAINなら実ラベル[.281,.285]・kappa=.006の新起点、(.001,.266)のGAINなら[.264,.274]・kappa=.023、次(.108,.108)でTIMEなら高さ増分≥R^.108/2（床関数の誤差を除く）。.3265の二者択一源からは(.005,.315)のGAIN→[.309,.321]、kappa=.042→(.110,.110)。いずれも分岐付きであり、TIMEの強制、元の高さと同程度の増分、または指数の増大を示していない。次relay起点は旧停止点以前に現れうるため、時間を機械的に足さない。分離は各段階内、全履歴の分離ではない。

**研究課題:** GAINを単なる失敗にせず、実到達の再利用・経路の全体ポテンシャル・最終ゲイン予算に結びつける。定数倍の高さ上昇を繰り返しても密度規模が残る補題、または直接固定指数を超える下界を探す。既存relayのパラメータ調整だけではh/h0→1の制約を超えない。

### 4.2 exact min-plus高さ断面と累積損失

[min-plus section transport, §§1,4,5](https://github.com/tara-sooo/A166944-Lean/blob/6bfff67f28096c166849a9aed99ce8780f471516/research/2026-11-28-min-negative-height-section-minplus-and-terminal-defect.md)

固定総予算Bのfirst-h断面ごとに最小canonical祖先Aを各xに保存する。同じ(h,x)からの未来は同じであり、最小Aは以後の総Gを最小にする。固定Bならこのmin-plus転送は厳密合成。段階ごとにB_j=4h_jとする場合は真の集合の下位集合になる。N_{j+1}=N_j−e_j−m_j（予算失敗と合流損失）。定数倍増高をO(L)回反復する場合は累積損失を定量制御する必要がある。一段ごとの固定割合損失を無条件に反復すれば密度規模を失いうる。clipped discounted flowは断面で厳密に合成できない（原ノートに抽象反例）。trialと実軌道の差はlast-defect sink-local評価で扱えるが、下界には占有された実経路が必要。

### 4.3 累積移動量別の相関、合流モーメント、短予算の壁

[HIGH displacement and terminal correlation, §§1–4](https://github.com/tara-sooo/A166944-Lean/blob/6bfff67f28096c166849a9aed99ce8780f471516/research/2026-11-29-min-negative-displacement-entropy-and-terminal-correlation.md)
[HIGH factorial moments and rough entry, §§1–5](https://github.com/tara-sooo/A166944-Lean/blob/6bfff67f28096c166849a9aed99ce8780f471516/research/2026-11-29-min-negative-high-factorial-moments-and-rough-entry.md)

first isolated HIGH源 A=ru−s、x0=r(u−1)+c_s、h0=r+b_s、r∈[R^a,R^c]、uとru−2sが固定多項式rough。固定suffix変位g、到達地点両隣Q-roughの源root数は O(R/[L²(log Q)²])。途中イベント数は不問。k本の異なるroot・指定g_i・共通Q-rough地点の階乗モーメント上界 O_k(R/[L^(2k)(log Q)²])（kc<1）。rの重複とcanonical birth mod6による退化除外も処理済み。k=3は.2856源で可、.35近傍の広い帯には一般にk=2まで。

固定多項式Q、gain alphabet S、K=|S|、実成功root数N、異なる終点数M_sの場合
    M_s ≥ N²/(N+C R K²/L⁶).
N≫R/L²、K=O(L²)ならM_s≫R/L²。逆に密度規模ならK≫L²。Sはゼロ近傍でなく大きなgを中心にしてよい。重みw(g)≥0、W=sum_g w(g)、U=max w、B=sum_selected w(g)なら
    M_s ≥ B²/(U B+C R W²/L⁶).
これらはroot数の下界を別途必要とする。Sが広い場合は同じ密度保証にならない。

完全イベントpotentialによるsuffix最終idle I≥H−h0−13g/8−395/12。g≤.6(H−h0)ならI≥(H−h0)/40−O(1)、終端roughが従う。g≤C L²なら最終地点への進入時刻≤(17/8)C L²+395/12。必要qmin≥H/3、十分qmin>2H+3。先行adaptive transcript theoremとの合成で十分小さい固定Cの低予算成功はo(R/L²)。したがって短予算の静止サイトを少数検出して終えず、より大きな変位帯または活動中の輸送を扱うこと。全小さなゲイン係数や大きい中心の狭帯が否定されたわけではない。

## 5. B — より短い直接証明経路（すべて下界OPEN）

[mod2310 potential and single-cap additive record, §§1–6](https://github.com/tara-sooo/A166944-Lean/blob/6bfff67f28096c166849a9aed99ce8780f471516/research/2026-11-28-min-negative-mod2310-and-single-cap-gain-record.md)

任意の連続した完全イベントblockについて、待機和W、ゲイン和Gに
    W ≤ (17/8) G + 395/12 − (1/8) sum_events (p−281)_+
が成り立つというpaper-level universal certificate。有限mod2310状態のpotentialと全大素数を覆う解析的tail。C++監査で2,668,050状態と148,495,530 lifted edges検証、Lean未形式化。高ラベル寄与が優越すれば係数は2に近づく。これ単独では高さ上昇の下界ではない。

B1: 単一cap報酬最適化。T≍sqrt R/L^B0（固定B0>0）、Y=floor(T/(log L)^a0)、0<a0≤1。報酬D=8/tick、状態費用 inc_Y=17*(winner−1) if 0<winner<Y, else 0。同期window、full-prefix physical cap M、N≍R/6。厳密なcost/observeAge/deathAge定義は原ノート§3–5及びcoreに従う（最終live状態からのoutgoing costを含む）。
    P(d)/(8 M N T) ≤ C twinCount([R−3T−6,2R])/N + O_B0(log L/L³).
M=1の最適値P*_1について、比
    [P*_1/(8 N T)] / [(log L)/L³]
が無限増大するR列で非有界なら双子素数の無限性。generic optimizerのfinite identityはLean coreで検証済み、解析upper bridgeはpaper deduction。P*_1は各physical observed binの実full-path recordProfit（0〜8）の最大値の総和。positive bin数の同オーダー下界でも十分。旧WeightedEstimate/CheapSurvivalの別の目的関数と混同しない。既知の双子素数の寄与や有限Rの割合を漸近下界に外挿しない。

B2: 厳密な単一root低ゲイン証人。S=sqrt(2R+1)、T=ceil(8S)。non-twin endpointは
    17 G_T − sum(p−281)_+ ≥ 8(T−2S) − 790/3.
無限増大するslabで実rootがこれに違反するなら双子素数の無限性。特にG_T/Tが6/17より固定正量小さければ十分（全イベントをbirthからTまで）。高ラベルgain優越時の閾値は3/8へ近づく。固定の既知twinでの証人は意味がない。

B3: first HIGH源の固定suffix移動量ごとのnear-square terminal pin。H=floor(sqrt R/L^B0)、g≤.6(H−h0)、non-twin root数は固定gにつき O(R log L/L⁵)（§4.3のdisplacement note §4）。重みw_R(g)は非負・源から独立に指定、W=sum w>0。実first-H低ゲインrootの重み和 B_w=sum_selected w_R(g) について
    B_w/W = omega(R log L/L⁵)
（対応する比が非有界）が十分。root数を数える上界なのでdistinct endpointを別途示す必要なし。任意の広い変位範囲を足し上げれば上界も増える。重み減衰を無視しない。B1/B2/B3のうち一つを解けばよく、同時成立は要求しない。

## 6. C — 新しい相関下界と静的代替

[phase-selected .35 pilot](https://github.com/tara-sooo/A166944-Lean/blob/6bfff67f28096c166849a9aed99ce8780f471516/research/2026-11-29-min-negative-phase-selected-035-pilot.md)

現在の最強静的指数は .3381（.0002 Pi_R、両隣4R^.3381-rough、G=0）。位相選択 b=.35,c=.3265 のpaper-level coefficient .0014 Pi_R は静止first-.35 OR 実HIGH r≥R^.3265 の二者択一。薄い上端stripを除き固定eta>0でr≤R^(.35−eta)、どちらかの枝 .0006 Pi_R、HIGHの符号を一つに選べばさらに定数因子。両分岐を独立に下から評価した結果ではない。

U_a={P^−≥R^a}, C_b={P^−≥4R^b}, E_a=U_a−C_b の両側交換
    C_b(n)C_b(m)=C_b(n)U_a(m)−E_a(m)U_a(n)+E_a(m)E_a(n), m=n+2
を使う。b=.35,a=.22で最後の実joint rejected-square
    #{A∈[R,2R]∩6ℤ: R^.22≤P^−(A±1)<4R^.35 (both signs)} ≥ .278 Pi_R
が無限増大するslabで得られれば、静的first-.35密度下界（gap .2767231465 Pi_R、固定誤差の余裕あり）。b=.4,a=.208では1.455 Pi_Rが十分。これらは別の領域・別の条件。前者は未証明、.35だけを狙う補助目標でありA2/Bの代替終着点ではない。

既存の限界: ideal level5/8でも片側marginal boundsのみの抽象kernelで静的.365/.4がゼロになり得る。これは実整数列の反例ではなく、既存の片側情報だけからjoint下界を強制できないことを示す。pinned matrixの追加相関は既に一部得られているが不足。最近の探索 a=.144,b=.35 で2.283891 Pi_Rの棄却平方下界候補 vs gap約2.847793 Pi_R、未達。固定cutoff・短い履歴の壁も既存。既に失敗した単純な片側篩の精密化や独立性の仮定を繰り返さず、条件付き分布・新しい混合合同相関・真の輸送に役立つものを探す。

出典:
- [factor-stratified bilateral and marginal obstruction](https://github.com/tara-sooo/A166944-Lean/blob/6bfff67f28096c166849a9aed99ce8780f471516/research/2026-11-28-min-negative-factor-stratified-bilateral-and-marginal-obstruction.md)
- [joint pinned bilateral correction](https://github.com/tara-sooo/A166944-Lean/blob/6bfff67f28096c166849a9aed99ce8780f471516/research/2026-11-28-min-negative-joint-pinned-bilateral-correction-and-asymmetric-supply.md)
- [variable product Buchstab](https://github.com/tara-sooo/A166944-Lean/blob/6bfff67f28096c166849a9aed99ce8780f471516/research/2026-11-29-min-negative-product-variable-buchstab-and-direct-high.md)
- [reverse Buchstab](https://github.com/tara-sooo/A166944-Lean/blob/6bfff67f28096c166849a9aed99ce8780f471516/research/2026-11-29-min-negative-reverse-buchstab-and-double-composite-terminal.md)
- [fixed squarefree prefix and Zheng input](https://github.com/tara-sooo/A166944-Lean/blob/6bfff67f28096c166849a9aed99ce8780f471516/research/2026-11-29-min-negative-squarefree-prefix-simultaneous-progressions.md)（固定混合prefix .3066、mode2 .302。長期輸送への適用は未証明）。

## 7. 研究を進める際の具体的な検討順序

(1) Aのsource-to-targetを厳密に定式化し、A0だけでなくA2まで通用する候補の不等式を設定する。実winner・実到達を仮定しない緩和グラフの上界と、実rootの下界を分離する。まず既存relayとmin-plusを短く独立に点検する。
(2) 予算失敗と合流損失の大域評価、first-entry/last-exitの逆向き数え上げ、記録ラベルの符号付きポテンシャル、実経路占有に対するsieve・transport・renewal型解析等を比較し、最も有望な構造を選ぶ。局所増分を大域的下界に変換できる条件を明示して、候補命題の反例を検査する。特に途中での選別による分布の変化、重複する履歴、下降後の再上昇、O(L)段の累積密度損失を扱う。
(3) 既存A0を証明できたら即座に同じ原理でA1/A2を検討する。A0の証明だけではA2に必要な総G≤.6Hは自動的でないため、十分条件の数値・量化を再評価する。難所がAに固有ならB1/B2/B3に切り替え、Cも必要に応じて利用する。
(4) どれかの無条件十分条件の下界を達成した場合、すべての依存定理と定数の余裕を独立に監査し、仮定の循環がない完全なpaper proofを組み立てる。別経路または独立レビュアーを利用できるなら使用し、反証を優先する検証も行う。Lean形式化へ進める。検証者が同じモデル・同じ証明生成過程のみなら独立検証済みとは扱わない。専門家査読・Leanがその場で実施できなければ具体的な未検証箇所を保存する。

この順序は研究の提案であり、実際に見つかった数学的構造に合わせて変更してよい。個別の補題・有限計算・上界を得ただけで最終報告に移らない。新しい数学的障壁は具体的な命題や反例・必要条件に落とし、別経路へ進む。

## 8. 文献・Lean・再現性

先行成果に依存する際には、原論文の定理番号・バージョン・適用条件・strict exponent slackを再確認する。特に:
- Wu 2004, Chen's double sieve, Acta Arith.114, Lemmas2.2,2.5,2.7,2.9,2.10（[原PDF](https://www.impan.pl/shop/publication/transaction/download/product/82961)）。
- Pascadi arXiv:2505.00653v2, Def4.3, Prop4.4 (4.15), Prop5.2, Lemma5.6（[原文](https://arxiv.org/html/2505.00653v2#S4)）。短変数の完全なSW条件、二つのordinary well-factorable成分と独立q pin、unitはdyadic parameter1/2。普通の下界重みをtriply well-factorableとみなさない。上界専用重みを下界に転用しない。
- Lichtman arXiv:2109.02851v2（[原文](https://arxiv.org/html/2109.02851v2)）、Zheng arXiv:2512.22798v1（固定追加squarefree progression、先行ノートのThm1.2表記差・3.1/3.2直接モードを参照）。Zhengの適用はpreprint依存で独立専門レビュー待ち。過去に撤回されたRatliff旧版の結果は使用しない。Yangのfree integerに根拠なくprime/rough indicatorを挿入しない。
- 研究開始時に [AGENTS.md](https://github.com/tara-sooo/A166944-Lean/blob/6bfff67f28096c166849a9aed99ce8780f471516/AGENTS.md)、README、RESEARCH_PROTOCOL.md、Issue #10および親#1を読む。外部調査ではContextのBOOTSTRAP、RESEARCH_VERIFICATION_PROTOCOL、RESEARCH_DISCOVERY_PROTOCOLに従う。
- Lean core: [NegativeMINCore.lean](https://github.com/tara-sooo/A166944-Lean/blob/6bfff67f28096c166849a9aed99ce8780f471516/research/lean/NegativeMINCore.lean)。既知のblob b0e26798535b2c997f1383c1dc37bbe560aac938、過去の成功CI [46122447492](https://github.com/tara-sooo/A166944-Lean/actions/runs/46122447492)、618宣言（private含む）。この引き継ぎでは新規ビルドを行っていない。[NegativeMINWeightedCriterion.lean](https://github.com/tara-sooo/A166944-Lean/blob/6bfff67f28096c166849a9aed99ce8780f471516/research/lean/NegativeMINWeightedCriterion.lean) は別の条件付きMathlib候補であり、無条件下界を含まない。新しい解析定理は未形式化。形式化ではsorry/admit/新axiom/未証明helperによるすり替えなし、exact targetと# print axioms（Leanでは `#print axioms`）を確認。既存coreの汎用最適化は再実装しない。環境はpinを守り、毎回のlake updateやfull buildを避ける。

## 9. 保存と最終報告

対象ブランチは `research/min-negative-lean-live-survival`。開始時に実HEADを確認し、基準snapshot以降の新成果があれば取り込む。main・兄弟研究ブランチを変更せず、既存coreや他の成果を上書きしない。並行実行の衝突を避け、必要な最小限のcheckout・共有キャッシュを使う。Issue #10に意味のある新成果と正確な残余命題を記録する。

研究ノート、証明、有限検証コードと実行結果を継続的にコミットし、remote readbackとcommit/blobを照合する。保存したら次の証明に進む。未完の調査でも次の実行に必要な正確な命題、式、仮定、検証結果、失敗理由を残す。実行制限に備え、長い計算や証明探索の前にも直近の成果を保存する。

最終報告には (i) 最強の新規成果とその数学的量化、(ii) A0/A1/A2/Bのどこまで到達したか、(iii) 未証明の核心命題、(iv) 独立検証とLeanの状態、(v) commitと成果物リンク、を含める。有限検証、paper deduction、条件付き定理、kernel検証済み定理を区別。4.85/5.0は研究水準の主観的目安であり、証明完成率や確率ではない。無条件のpaper proof全体が得られていない状態を5.0としない。

本資料は第3回の研究目標と既存結果を整理した引き継ぎであり、それ自体は新規数学定理やAstra Maxの実行結果ではない。
