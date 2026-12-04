# A166944 原問題への横断統合 — 第1巡の研究指示

2026-12-04 JST。目的は OEIS A166944（同じ記録の主張を表す A166945）の無条件証明。R1/R2 は追加された研究資産であり、唯一の攻略法ではない。既存の双子素数研究 U1/U2/C1/C2/G/V と Dudeney 研究は継続し、変更しない。以下は新設する独立研究系統の初回計画であって、既存の open target が解決されたとの主張ではない。

## 1. 共通の出発点

- 原型の共通基点： [bd180e3](https://github.com/tara-sooo/A166944-Lean/tree/bd180e3de0fe6e12cc3c3ea25d65a985445344eb)。README、AGENTS.md、RESEARCH_PROTOCOL.md、GATE_MAP.md、REACH.md、Issue #1 を読む。紙上研究を行う場合も、原問題の定義・既存Leanの仮定を変えない。正式な child Issue を使用する作業は AGENTS.md の割当・検証規則に従う。
- [LtS A166944](https://lefttosolve.com/p/OeisA166944.conjecture)、[A166945](https://lefttosolve.com/p/oeis-a166945)、[R1 PR #753](https://github.com/lefttosolve2/open-math-agents/pull/753)、[R2 PR #19450](https://github.com/lefttosolve2/open-math-agents/pull/19450)（R2 head 003a91f879101ba7480426f91fa8a3d45cc2ea12、merge a75d7c5b975ddeee218b6259e5e488fd57d5a59d）。R1下位帰着 #17891, #122784, #123259 も原文から調査する。外部の最新解決状況、下位帰着のマージ状態、正確な formal statement、ライセンスは実作業の時点で照合する。必要な少数ファイル・PR差分のみ取得する。
- [独立総合監査（55枝）](https://github.com/tara-sooo/A166944-Lean/blob/9d073f9c31366e20f9bb45efd2b8efa35596a1e8/research/independent-comprehensive-audit/README.md)、[資産台帳（61枝・19レーン）](https://github.com/tara-sooo/A166944-Lean/blob/6e108eb75966d99fed1cb3fdb35b0db1675f64a6/research/twin-prime-proof-redesign/assets.md)、[枝の固定台帳](https://github.com/tara-sooo/A166944-Lean/blob/6e108eb75966d99fed1cb3fdb35b0db1675f64a6/research/twin-prime-proof-redesign/snapshot.json)、[第五巡統合計画](https://github.com/tara-sooo/A166944-Lean/blob/2e4cf772b6374f38c686e184c6d18830b3ba826f/research/twin-prime-round-five/README.md)。これらの監査時点以降の各枝の成果も、必要に応じて固定コミットを取得する。台帳だけを新たな定理の証拠にしない。原漸化式の論証から離れた MIN、負時計、森林、篩、直接ゼロ、条件付き解析の成果も除外しない。
- Context を取得可能な担当者は BOOTSTRAP と [証明方針監査](https://github.com/tara-sooo/ChatGPT-Context/blob/main/context/projects/ai-math-lean--proof-strategy-audit.md) を読む。取得不可でも以下の共通方針で実行できる。私的資料は公開成果へ転載しない。

最終目標は全ての厳密な差分記録 R>5 が greater twin prime であること。既存の非有界性と含意の形式証明は [RecordBarrier](https://github.com/tara-sooo/A166944-Lean/blob/75eccd78fe38d046bd05d9ffaab2de38e0d42e41/A166944/RecordBarrier.lean)、[TargetDefs](https://github.com/tara-sooo/A166944-Lean/blob/75eccd78fe38d046bd05d9ffaab2de38e0d42e41/A166944/TargetDefs.lean) を参照。双子素数が無限であることだけを得る独立経路は重要だが、全記録の主張を解いたことにはならない。原型を解くことを主目的とし、より短い独立の双子素数経路が生まれた場合は別成果として保持する。

## 2. 共通の研究方針・完了条件

実際に使える定理を横断的に組み合わせ、数学的な証明、反例、厳密な部分評価を得る。残る補題の件数、閾値の余裕、実測成功率は完成率でない。「元の予想と同程度に難しい命題」に置換するだけの帰着を主成果としない。必要・十分・同値・逆向きの含意、仮定の量化範囲と適用可能な実軌道を調べる。弱い命題が常に証明しやすいとは限らない。既存の強い不変量や構造を生かすほうが有利なら採用する。各担当は新しい方法と別経路を自由に選んでよい。

原漸化式、素数選択MIN、負向きMIN、リセット森林、時計なし貪欲、人工緩和配置の間の移送は定義を照合し証明する。固定有限履歴のCRT liftは無限実軌道でも絶対尺度保存でもない。平均・密度・上界篩から実軌道の訪問下界を自動的に得ない。合成増分を素数へ置換して同じ軌道とみなさない。有限範囲、紙上論証、仮定付き定理、Leanカーネル検証を明示する。仮定付き副成果は既存の五仮定の正確な定式化の範囲内で別記し、無条件の証明に混入させない。

新しい帰着を提案する場合、実際に削除できた旧義務と、残る義務の正確な数学的内容を示す。過去の反例に再び抵触しないかを調べる。相互に比較不能な経路は残す。最後の残差を言い換えるだけで終わらず、少なくとも一つの実質的な評価を試みる（失敗時もその具体的な障害を保存）。最終目標の Lean 検証には正確な target、既存の pinned 環境、#print axioms、禁止された公理・sorry 等の不存在を確認する。紙上の数学研究を先行してよいが、Lean 検証済みと混同しない。

## 3. 初回の具体的な候補：R2 × signed travel × reuse

ここは採用義務ではない。初回の独立検証と比較対象にする。

正準記録 r>=7 において d(r+2)=r, a(r+2)=3r とし、真の記録であることも保持する。初期状態 (s0,C0)=(r+2,2r-2)、C(s)=a(s)-s。R2 の早期上界は r+2<n<=2r で d(n)<=r を保証する。R2 の locked は、この区間で C-1,C+1 が素数の状態に達すれば次の非単位増分が C+1、時刻 C+3、次の a=3(C+1) となることを保証する（r+2<=s<=2r<=C+2）。単位差分はその間続き、C+1>r。R2 の next_of_sparse の全体を使わず、この二補題の厳密な内容を再利用してよい。R2 の H1/H2 は d(r+2)=r の全候補に量化し、偶奇別に数える。真の正準記録に限った一つの直接条件で足りる。

非単位増分ごとに直前のイベント時刻 s、直前のオフセット C、距離 g、増分 e、次状態 (s+g,C+e-1)。実 first-hit 条件より e は奇数、各素因数 p|e に対し g<=2p。偶数発火で e|C-1、奇数発火で e|C+1。C は偶数。参照 [TravelFactors](https://github.com/tara-sooo/A166944-Lean/blob/bd180e3de0fe6e12cc3c3ea25d65a985445344eb/A166944/TravelFactors.lean)、[CanonicalTravel](https://github.com/tara-sooo/A166944-Lean/blob/bd180e3de0fe6e12cc3c3ea25d65a985445344eb/A166944/CanonicalTravel.lean)、[ReuseCongruences](https://github.com/tara-sooo/A166944-Lean/blob/bd180e3de0fe6e12cc3c3ea25d65a985445344eb/A166944/ReuseCongruences.lean)。

### 3.1. 低位・合成増分のポテンシャル

行 s mod 6、列 C mod 6 = 0,2,4 に V を定義。

|s|0|2|4|
|---|---:|---:|---:|
|0|37|0|1|
|1|26|0|0|
|2|33|0|3|
|3|28|0|0|
|4|35|0|5|
|5|24|0|36|

e=3 または奇数合成数で 7g<=3(e-1)+V(next)-V(prev)。e<49 では e の最小因子による g の上限、先行3発火禁止、終点の3適格性と3|eの同値を使う。以下の再現コードで許容276遷移を全検査した。e>=49 の合成数では 7g-3(e-1)<=14 sqrt(e)-3(e-1)<=-46 で、V の差の絶対値は37以下。これは原漸化式に適用する紙上＋有限補題で、今回 Lean 形式化なし。全状態を mod 210 以上に拡張する場合は既存のポテンシャル・実遷移を利用し、必要な効果を示す。

### 3.2. 費用と再発火の区間

素数増分 p>=5 について rho=max(0,7g-3(p-1)+V(prev)-V(next))。キー (p,(s+g) mod 2,C mod 420)。窓 (r+2,2r] 内の同じキー初出費用を F、以後の費用を R とし、全イベントの距離 T、オフセット総増加 E とする。初出の定義は費用ゼロのイベントも含む。7T<=3E+37+F+R、a(s)<=3s から E<=2T+6 なので T<=55+F+R。

実 first-hit の平方根距離 g<=2 sqrt(C+1)<=2 sqrt(4r+1) より、正費用の素数は O(sqrt r) 以下。キー数は素数ごとに固定有限、個々の費用 O(sqrt r)。標準的な素数計数上界から F=O(r/log r)=o(r)（漸近評価。明示的有限閾値はまだ導出していない）。

同キー連続再発火の前オフセット差は lcm(420,p) の正の倍数。rho<=11p+40。p=5,7 を個別に確認すれば、3rho<=lcm(420,p) は全 p>=5 で成立する。正費用再発火の半開区間 I=(C-3rho,C] は同キーで互いに素、窓のオフセット範囲 [C0,Cend] 内に収まる。O=sum |I|-|union I|、H=E-|union I| とすると 3R=E+O-H。従って T<=171+3F+O-H。

### 3.3. 証明すべき候補と限界

W=2 floor(sqrt(4r+1))。双子中心に一度も到達しなければ最後の状態でも少なくとも片側が合成数、その最小因子による次回発火は距離 W 以内。最後の未完了区間は W 未満なので T>r-2-W。従って次のいずれかで次の正準双子記録が生成される。

- 有限形 F+R<=r-57-W。
- 十分大きな全真の正準双子記録で R<=(1-delta)r（固定 delta>0）。
- 同じ範囲で O-H<=(1-delta)r。

後二者は未証明。漸近主張から全記録の証明に進むには、有効な閾値までの有限橋または別の被覆論証が必要。既存の [VerifiedBoundaryRecordExtension](https://github.com/tara-sooo/A166944-Lean/blob/bd180e3de0fe6e12cc3c3ea25d65a985445344eb/A166944/VerifiedBoundaryRecordExtension.lean) は記録値 11751795061、時刻11751795063までを証明している。接続に必要な seed の a(r+2)=3r も確認すること。閾値を自動的にその値に置いてよいわけではない。

平方根時計 F_clock(s)=sqrt(2s+1) を使う別の R2 改良も比較対象：非双子状態で距離 g<=2sqrt(C+1)<=2sqrt(2s+1) なら F_clock の変化<2。非双子状態が窓全体で持続するためには 2(N+1)>sqrt(4r+1)-sqrt(2r+5) が必要。従って逆向きの不等式は十分条件で、漸近係数 1-1/sqrt(2) vs R2 の1/4。回数制限を緩めるだけでは残差が容易になるとは限らない。

O-H の実軌道上の制御は既存の Hall、affine thread、重辺変位と本質的な難所を共有する。同キー区間の非重複だけでは異キー重複を抑えない。非有界な任意初期状態からの twin witness を得ることは全正準記録の回帰とは別。前回の会話の数値報告のうち、大規模イベントジャンプ計算はここで再現していないので根拠に用いない。

## 4. 第1巡の独立担当

全担当は上の共通資料と自分に関係する既存枝を取得し、下の方針を出発点に、実際に証明・反例探索・経路変更を行う。担当名は既存の双子素数 U1/U2/C1/C2/G/V と区別してこの系統内で使用する。枝は初回に各担当がこの統合ノートの固定コミットから新設する。既存枝の変更、mainへのマージ、他担当の作業変更、LtSでの claim/投稿はこの指示の対象外。

|担当|初回研究課題|次巡へ渡す具体的な結果|専用ブランチ|
|---|---|---|---|
|A 帰着・経路短縮|R1/R2の仮定と既存 CanonicalRecord/QuietReturn/HalfWindow/TravelTarget/GATE_MAP の正確な依存を比較。第3節を独立に証明または修正し、正準帰納・最終有限橋を構成。R1 H1/H2の下位帰着とR2のlockedを混合できるか調べる。|全称域を狭めた実際の含意、旧経路にない新しい部分定理、有限橋の正確な残り。互いに比較不能な経路の表。可能なら軽量Lean証明。|research/a166944-lts-A-reductions|
|B 再発火・組合せ論|第3節の費用を起点に、TravelPhases210、RebalancedOverlapBudget210、RebalancedAnchorWindows210、CreditHall210、ResidualGrowthWindows210、affine-thread の適用範囲を照合。異キー区間の重複・負費用・未使用容量を同じ実軌道上で評価。時計・絶対座標・同じ実素因数を維持する。|実質的な費用上界、実際の再発火族の排除、または先に破綻する不等式と明示的反例。別のポテンシャルや片側収支も可。|research/a166944-lts-B-refiring|
|C 動的篩・軌道構造|LOW17/q-deleted shadow、負MIN、停止待機、逆時間、局所断面、選択自由度・強制点、U2/Gを横断。原GCDの合成増分境界・最早発火・正準起点を保った転用補題を作る。長い非双子実軌道を仮定して強制点の訪問または飛越し容量を評価。|実時計への移送定理、到達可能性を用いた部分排除、実軌道と緩和反例の区別。有限状態の一般化だけで済ませず巨視的収支に何が寄与するかを示す。|research/a166944-lts-C-dynamics|
|D 解析的整数論|過去の多形式篩・critical displacement、実半素数強制点、U1/C1/C2/Vの Chen/Vaughan/符号評価、五仮定の副産物を調査。原軌道上の再発火源・最小素因数と窓内占有への移送を試みる。平均から選択された軌道への移送に必要な重みを保持。直接双子素数への別経路も原目標と区別して保存。|実同一母集団での新しい算術評価、既存定理の適用条件と誤差、残りの片側評価。単なる分布予想の追加を主成果としない。条件付き結果は分離。|research/a166944-lts-D-analytic|
|V 独立監査|第3節全体の証明、正負符号、276遷移、実測値、R2との接続、Fの漸近・有限閾値を独立検査。既存の証明方針監査の観点から、他担当の候補が元の難問以上の義務を作るか、CRT反例と実現性、平均から個別への飛躍、量化の過剰化を調べる。必要なら新しい反例を構成し、自ら修正または短縮する。|独立再証明、反例・修正式・削除可能な義務、各経路の正確な条件。計算の再現結果とLean検証の有無。|research/a166944-lts-V-audit|

統合担当（この枝 research/a166944-lts-integration を継続）は5担当の成果を固定SHAから読む。各主張の仮定・対象・実際の論理的含意を照合し、重複する費用を二重計上しない。成立した数学を組み合わせ、残る義務を可能な範囲で実際に処理した後に第2巡を作る。帰着の数や実測値だけで研究配分を決めない。新しい有効な手法が出たら配分を変更してよい。既存研究資産の更新は成果枝を直接読む。

## 5. 実行と引き継ぎ

このファイルの固定コミットURLと担当名だけを各会話に渡す。各担当は自分の独立ブランチに論証（証明できた部分、反例、残差）、参照した固定資料、必要な再現コードと実行結果、次の再開点を保存する。リポジトリのAGENTS.mdに従い、形式化する場合は pinned Lean環境・正確な定理名・buildコマンド・公理検査も残す。新しい数学的成果がなくても、具体的な不成立箇所と再現できる反例や次の候補を記録する。巨大リポジトリの全面clone・不要な全枝checkoutを避ける。独立会話での紙上研究でもよい。実際に agent を起動したことや、CIが通ったことはこの計画からは推定しない。

次巡の統合へ返すのは担当名、固定コミットURL、結論の短い要約。成果は遠隔取得して照合できる状態にする。LtSの提出・claim、外部への告知、既存枝の統合は別途明示的な指示に従う。

## 6. 再現コード（第3節の有限検査）

Python 3、外部ライブラリなし。以下は2026-12-04に実行した検査と同じ条件の再現コード。6,000,000 項までの逐次GCDで、r>=139, 2r<=6,000,000 の真の正準記録を検査した（15件。過去の会話の16件という記載を訂正）。有限検査は無限範囲の証明ではない。

~~~python
from math import gcd, isqrt
V = [[37,0,1],[26,0,0],[33,0,3],[28,0,0],[35,0,5],[24,0,36]]

def hit3(n,c):
    return (n%2==0 and n%3==0 and (c-1)%3==0) or (
        n%2==1 and (n-2)%3==0 and (c+1)%3==0)

def prime(p):
    return p>1 and all(p%d for d in range(2,isqrt(p)+1))

count = 0
for e in range(3,49,2):
    p = next((p for p in range(2,e) if e%p==0),e)
    if e!=3 and p==e:
        continue
    for s in range(6):
        for c in (0,2,4):
            for g in range(1,2*p+1):
                n=s+g
                if any(hit3(s+j,c) for j in range(1,g)):
                    continue
                if (e%3==0)!=hit3(n,c):
                    continue
                if e%3==0 and (n if n%2==0 else n-2)%3!=0:
                    continue
                count+=1
                assert 7*g-3*(e-1)+V[s][c//2]-V[n%6][((c+e-1)%6)//2]<=0
assert count==276
N=6000000
a=2
M=2
start=None
rows=[]
for n in range(2,N+1):
    e=gcd(n if n%2==0 else n-2,a)
    a+=e
    if start and n<=2*start[0] and e>1:
        r,s,C,F,R,seen=start
        g=n-s
        cn=a-n
        raw=7*g-3*(e-1)+V[s%6][C%6//2]-V[n%6][cn%6//2]
        if e==3 or not prime(e):
            assert raw<=0
        else:
            k=(e,n%2,C%420)
            z=max(0,raw)
            if k in seen:
                R+=z
            else:
                F+=z
                seen.add(k)
        start=(r,n,cn,F,R,seen)
    if start and n==2*start[0]:
        r,s,C,F,R,seen=start
        assert F+R<=r-57-2*isqrt(4*r+1)
        rows.append((r,F,R))
        start=None
    if e>M:
        M=e
        if n==e+2 and a==3*e and e>=139 and 2*e<=N:
            start=(e,n,a-n,0,0,set())
assert len(rows)==15
print(count, rows)
~~~

実行結果（r,F,R）：

~~~
276
(139,6,0), (313,152,0), (661,0,0), (1321,84,0),
(2659,132,0), (5419,362,0), (10891,330,0),
(22039,1690,0), (44383,66,0), (88801,1279,0),
(177841,96,0), (355723,2962,114), (713833,206,0),
(1427749,9758,240), (2860771,13523,90)
~~~

第3節の一般不等式と最終未証明評価の数学的監査を第1巡で行う。今回の計画は新しいLean定理、A166944の証明、双子素数予想の証明、全61枝の再検証を主張しない。
