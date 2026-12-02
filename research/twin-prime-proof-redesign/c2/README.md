# C2 — 固定輪の二誤差と XXXVII の全三系統に対する有理 LP 実行可能解

2026-12-02 JST。独立枝、base 6e108eb75966d99fed1cb3fdb35b0db1675f64a6。紙上導出・有限計算。条件付き双子素数証明、新規 Lean 検証、文献上の新規性認定は未達。以下の反例は緩和されたモーメント系への反例であり、実際の差2の整数列、五仮定の反例、あるいは五仮定からの証明不能性ではない。

## 0. 入力
- [再設計 Chen (4),(5),(7) と許可仮定](../chen.md)、[analytic.md](../analytic.md)、[C2 指示](../assignments.md) は固定 base。
- [XXXVII §§0–3](https://github.com/tara-sooo/A166944-Lean/blob/b596e9099d45c19f9c5a1606404a0833396323b1/research/grh-prime-leaves/two-marked-residuals-and-weighted-sieve.md) (blob ae9dfb6f121ad825bd69788cf7e1eaf50e6bacaf) の一次元基本補題、(33.7) の GRH Möbius 和（多項式サイズの coprimality）、素数 AP の GRH 誤差を継承する。これらの既存入力の独立再証明は今回行わない。外部文献追加調査なし。
- 許可範囲 G/C/E/D/J: Dirichlet GRH、通常平均二点 Chowla、修正版二点 Elliott、連続整数の同時 Dickman 則、Jacobsthal 上界。Elliott の非擬似性は chen.md が参照する XVIII の omega^Omega の結果を継承。EH、増大する法での Elliott、素数条件付き Elliott、高次相関、定量速度を追加しない。

## 1. 実モード、固定輪、誤差の別勘定
L=log X, I=(X,2X], z=X^(3/11), f(n)=omega^Omega(n), g(n)=2 Re(conj(omega) f(n)) in {-1,2}. A_t は I の素数 p で P^-(p+2)>t の集合、A=|A_z|。z^4>2X+2 なら T=(A+sum_{A_z} g(p+2))/3 (平方因子を含んでも成立)。閾値は sum g>-A。固定正余裕 eta X/L² を示せば定量的下界、非有界尺度で厳密に > なら存在のみ。

analytic.md の P(n)=1_prime log n、A_D=mu² L_D、G_D=mu L_(n/D)、P=A_D-G_D を使用。
    F_D(y)=sum_I A_D(n) g(n+2) R_y(n+2)
    H(t)=sum_I P(n) g(n+2) R_t(n+2)
    E_p=sum_I G_D(n) g(n+2) R_y(n+2)
    E_r=sum_{p in I, y<P^-(p+2)<=z} log p g(p+2)
    H(z)=F_D(y)-E_p-E_r.
ここで R_t は粗性のみ。D,y 固定では L_D、R_y は有限周期、合同類展開の後に mu² と f に通常平均 Elliott（固定形式、非比例）を適用でき F_D(y)=o_{D,y}(X)。H(z)/L=sum g+O(A/L)=sum g+O(X/L³)（二形式上界篩を継承）。固定輪 F_D/L の評価は o(X/L) にしかならない。E_p の符号付き評価は別問題であり、絶対値総和には固定 y の候補素数上で |G_D(p)|=log(p/D) が寄与し ≫_y X (固定法の素数定理)。E_r の絶対値総和も |g|>=1 なので固定 y では ≫_y X：固定粗性上の素数数は V_P(y) X/L(1+o(1))、目標粗性上は O(X/L²)。符号付き誤差についてはこの絶対値下界から符号や大きさを推定してはいない。

audit.mjs: D=30,y=7, X=4096,65536,1048576。素数・Omega・mu は最小素因子表で計算。固定輪と E_p,E_r,H の等式は実対数を使う浮動小数点対照。最大 X の F/X=-.0013585242, E_p/X=.0006436507, E_r/X=-.0975424887, H/X=.0955403138。絶対 E_p 項の和/X=.6411378169。目標型 (6965,6388,506), sum g=7036。固定輪の有限相殺は漸近誤差を証明しない。

## 2. Buchstab: 一意な最小因子で粗性誤差を評価
R_y(m)-R_z(m)=sum_{y<q<=z, q prime} 1_{q|m} 1_{P^-(m/q)>=q}. P^-(1)=infinity。q の重複を許すため >= とする。q は一意であり q²|m でも一回。従って E_r=sum_q sum_{k: qk-2 in I prime, P^-(k)>=q} log(qk-2) g(qk)。
g(qk)=2 Re(f(k)) (f は完全乗法)。q 固定かつ輪も固定で左を A_D にした整数和なら、k を固定合同類に分けて mu²(qk-2), f(k) の二点 Elliott が適用できる。実素数 qk-2 の指示には同定理を適用できない。q が増大する総和にも固定形式の o(X) を足すことはできない。

実素数 p に対し B_q=#{p in I:P^-(p+2)=q} を無着色で数える。q odd, p=-2 mod q、全ての odd primes r<q について p!=-2 mod r。1 次元篩を D_s=X^gamma で展開すると d squarefree, p=-2 mod qd、gcd(d,q)=1。GRH prime AP が実際に適用可能で各 d,q の誤差 O(sqrt X L^C)。固定 0<delta<delta'、q in (X^delta,X^delta']、delta'+gamma<1/2 なら全誤差 O(X^(1/2+delta'+gamma+o(1)))=o(X/L²)。基本補題を gamma/delta' が十分大きい領域で使えば
    sum_{q band} B_q =
    X/L sum_{q band} V_P(q^-)/(q-1)
      + O(E(gamma/delta') X/L sum V_P(q^-)/(q-1))
      + o(X/L²).
V_P(q^-)=prod_{2<r<q}(1-1/(r-1)), 2 の条件は大きな素数で自動。Mertens と PNT 部分和分で主項は
    (S e^(-EulerGamma)(1/delta-1/delta')+o(1)) X/L²,
S=2 prod_{r>2}(1-1/(r-1)^2)。
log p/L=1+O(1/L)。符号付き B_q の寄与は [-B_q,2 B_q] に入るが GRH の無着色評価は符号を決めない。例えば delta=.005,delta'=.01,gamma=.2 は許容され、十分大きな gamma/delta' は delta' をさらに小さくして確保可能。固定指数の帯を一つ外すだけで正の X/L² 規模を要する。q<=X^(3/11) の全域を同じ方法で正確に計数するなら gamma<5/22 で gamma/(3/11)<5/6。上記の基本補題の大きな篩パラメータを得られない。固定小 cutoff の篩で q の因子標識だけ数えることと、最小因子を正確に指定することは異なる。

GRH の一変数 Möbius AP は他側に変動する f や prime 指示がないときのみ使用（XXXVII の U,W の範囲）。p= qk-2 prime かつ f(k) を入れた B_q の符号はその対象ではない。Erdos–Pomerance の n,n+1 の最大因子同時分布はこの差2・最小因子・prime 条件ではない。Jacobsthal は個別法の rough 整数存在を与えるが、二側条件や符号付き個数は出さない。

## 3. LP の変数、実際に使える行
低い粗性 y=X^delta（delta 固定十分小）を取り、XXXVII の R=mu² 1_{P^->y}, V(y), V_P(y)=S_y V(y), V_2(y)=S_y V(y)^2。S_y=2 prod_{2<r<=y}(1-1/(r-1)^2) は有理数。I_2 の左窓 J_l と +2 の右窓 J_r（長さ X+O(1)）を使用する。

LP の atom は左・右それぞれの平方自由 y-rough な整数 n,m の因子型（全素因数の実ラベルを保持、順序なし）で gcd(n,m)=1。変数 x_(n,m)>=0 は度数で、n,m は実際にその因子型を持つ整数だが n+2=m を課さない。実際の差2分布を含む緩和。目的 T=sum_{n,m both prime} x_(n,m)。目標 A,B2,B3 は左 prime・右 P^->z を課して集計。粗性 z の平方非自由例は O(X/z+sqrt X)=o(X/L²) であり双子を失わない。

各互換 squarefree rough a<=X^alpha,b<=X^beta:
- N_ab=sum x 1_{a|n,b|m}; 主項 XV_2/(ab)。
- U_ab=sum x 1_{a|n,b|m} lambda(n/a), W_ab は右残余; 主項0。
- Pi_ab=sum x 1_{a|n,b|m,m/b prime in J_ab}, J_ab は XXXVII の任意のラベル依存区間; 主項 V_P Q_ab/phi(a)。
区間誤差は XXXVII (37.1),(37.3),(37.6) の範囲で入れる。重み w_ab in [0,1] は任意、joint でもよい。l1 制約は各行に e_ab>=±(row-main) を置き sum w_ab e_ab<=所定の誤差上界とする（必要なら全 w を許す）。未知の O 定数を勝手に精密定数にしない。以下は同じ O(E) 型・power-small 誤差包絡を満たす有理解であり、任意に縮めた数値区間についての主張ではない。主項は有限 Euler 積・prime count で有理、誤差区間は必要に応じ外向き有理丸め。Chen は A 又は T+B2 の下界 c X/L²、既存の (7) は実際の semiprime 帯の上界（モデルも同じ次数を持つ）。T=0 を制約に追加して可否を見る。

## 4. 有理解: 全標識保持の parity 反結合
次を明示的に代入する。
    x_(n,m) = S_y/X (1-lambda(n)lambda(m))
                if R(n)=R(m)=1, gcd(n,m)=1, n in J_l, m in J_r;
              0 otherwise.
X 整数なら各 atom は 0 または 2 S_y/X の非負有理数。両方 prime の lambda は -1 なので T=0。これは二側の全因子型独立を仮定する証明ではなく、一変数の実整数により構成した人工結合である。

### 4.1 一変数の marked uncolored / signed 予算
窓 J が上のいずれかで A_a=# {n in J:R(n)=1,a|n}, C_a=sum lambda(n) R(n)1_{a|n}。
任意の fixed alpha,gamma>0, alpha+gamma<1、D_s=X^gamma で
    A_a=XV(y)/a + O(E(gamma/delta) XV(y)/a)+e_a,
    C_a=O(E(gamma/delta) XV(y)/a)+e'_a,
    sum_{a<=X^alpha} (|e_a|+|e'_a|)=O(X^(1-kappa))
for some kappa>0 (fixed slack, delta; log factors absorbed)。
導出: n=ak, (a,d)=1。k の y-rough には一次元基本補題（密度 1/r）。A_a の CRT 端数は O(D_s) per a、平方因子の除外は全 a 合計 O((X/y+sqrt X) X^epsilon)（各整数の標識数 <=tau(n)）。C_a は lambda(n)mu²(n)=mu(n)、mu(ak)=mu(a)mu(k)1_{(a,k)=1}。粗性指示を上下篩で挟み、符号付き和への置換誤差は無着色の差の和で O(E XV/a + D_s)。d|k を露出して k=dt、mu(k)1_{(a,k)=1}=mu(d)mu(t)1_{(t,ad)=1}。GRH (33.7) で各和 O_epsilon(X^epsilon sqrt(X/(ad)))。d^-1/2 を保つため、a,d 全体の誤差は
    << X^(1/2+epsilon) X^(alpha/2) X^(gamma/2).
CRT 誤差 X^(alpha+gamma) と合わせ alpha+gamma<1 で power-small。ここでは二側の shift がないため一変数 GRH が正しく適用される。これは人工結合の実整数 marginal を計算するための定理であり、差2の相関を証明したものではない。

### 4.2 全三系統の誤差込み評価
一時 gcd 条件を省き、左 A_a,C_a、右 A_b,C_b を使う（窓の別は添字で表す）。直ちに
    N*_ab=(S_y/X)(A_a A_b-C_a C_b),
    U*_ab=lambda(a)(S_y/X)(C_a A_b-A_a C_b),
    W*_ab=lambda(b)(S_y/X)(A_a C_b-C_a A_b).
prime residual q=m/b in J_ab は lambda(m)=-lambda(b) なので
    Pi*_ab=(S_y/X)(A_a+lambda(b) C_a) Q'_ab,
Q'_ab は Q_ab から q|b を除いたもの（q>y, b squarefree y-rough）。Q' と Q の差は <=Omega(b)=O_delta(1) per b (uniform a)。
全 marked pairs で共通 prime factor r>y がある組数は
    <=sum_{y<r<=2X}(X/r+O(1))²
    << X²/y+X log X+X.
モデル重み O(1/X)、標識重複 tau(n)tau(m)=X^o(1) を掛けても O(X^(1-kappa'))。gcd 条件を戻す際の全 l1 誤差は power-small（任意 w、Pi の interval 選択も可）。窓端の O(1) も同様。

§4.1 を積の各因子に代入。相対誤差は O(E)（C_a C_b は O(E²)、E は有界な包絡でよい）。加法誤差は全 a,b に足しても power-small: A_a,|C_a|<=X/a+O(1)、sum_b A_b<<X log X、規格化 1/X。主項を相手に掛ける場合も同じ。Q_ab<<_beta X/(bL) であり、Q' の例外を足しても O(X^beta log X) 程度。a/phi(a)=1+O_delta(1/y)（高々 O_delta(1) 個の大素因子）なので Pi の 1/a を 1/phi(a) に移す総誤差も power-small。
従って任意 w_ab に対し
    sum w |N*_ab-XV_2/(ab)| << E XV_2 H_w+o(X/L²)
    sum w |U*_ab|, sum w |W*_ab| << E XV_2 H_w+o(X/L²)
    sum w |Pi*_ab-V_P Q_ab/phi(a)|
       << E V_P sum w Q_ab/phi(a)+o(X/L²).
XXXVII (37.1) の alpha+beta+gamma<1 は両一変数の alpha+gamma<1,beta+gamma<1 を含意。(37.3) の alpha/2+beta+gamma<1/2 と (37.6) の alpha+beta/2+gamma<1/2 も両一変数条件を含意（alpha,beta<1）。逆向きも同じ。したがって当該三系統の任意の許容ラベル選択・区間を同時に満たす。別の O 定数・power-small 誤差を取れるという漸近命題であり、XXXVII の証明が与える全ての未明示定数を数値照合したわけではない。

### 4.3 Chen 供給と実数モーメント
theta=3/11。右 z-rough squarefree と左 prime に制限すると反結合により右は偶数 Omega、しかも Omega<=3 なので正確に二因子。右の q<r, q>X^theta の semiprime 数は PNT と部分和分で
    (X/L) int_theta^(1/2) dt/[t(1-t)] + o(X/L)
    = (X/L) log((1-theta)/theta)+o(X/L).
導出: q<=sqrt(2X), r>q, X<qr<=2X。q の log 指数 t<1/2 の固定内域で r interval の prime count ~X/(q(1-t)L)、sum_{q}1/q は dt/t。sqrt X の倍率固定帯は O(X/L²)、端の狭い指数帯は Chebyshev 上界で O(epsilon X/L)。q=r を除く。左 prime 数 ~X/L、gcd 例外なし（左 prime>X、右 semiprime の各因子<X）。ゆえに
    T*=0,
    A*=B2*=(2 S log(8/3)+o(1)) X/L²,
    B3*=0,  sum g*=-A*.
これは chen.md にある次数下界 T+B2≫X/L² と両立し、指定数値 c<2 S log(8/3) の下界も満たす。より大きい明示定数・他の新しい統計が課された場合は再計算が必要。半素数の因子指数帯も (7) と同じ O((|J|+k/L)X/L²) を満たす。XXXVII §4 の両側合成 (2–4)×2 供給は本節の対象モーメント三系統に含めていない。実際、このモデルにも parity が反対で両側合成の組はあるが、§4 の指定帯・数値定数の全検証は行っていない。

小例: x=(T,B2,B3)=(0,4,0),(2,1,1) は両方 A=M1=4, T+B2>=3 を満たす。M2=0,3 で異なる。LP に T=0 を加えて前者が有理実行可能解。大規模モデルはこれを全標識つきに拡張するが、小例の両者が全ての新しい行も同一にするという意味ではない。

## 5. 新しい行と継続判定
(a) 低粗性の double residual signed Z_ab は反結合上で厳密に Z*_ab=-lambda(a)lambda(b) N*_ab。a=b=1 なら -N。もし実差2で Z_11>-N+eta X/L² が得られればこの具体的反結合を排除する。しかし T=0 を許す他の結合が残り得るため LP を再計算する必要。普通の Chowla の o(X) や固定輪 Elliott の o(X) は、この低粗性でも X/L² の誤差を与えない。既存 (37.4) の未知行そのもの。両側 rough を取らない固定条件の Chowla に対しては、この希少集合の O(X/L²) の寄与は o(X) に吸収される。

(b) 目標母集団の実整数で、一つの mixed row K=sum_{p in A_sf} lambda(p+2)=B2-B3-T を新たに評価する案。K*=A* なので反結合を除くには K_hi<A_lo で十分だが、三因子が増えるだけでも K は減る。T=(A-K)/2-B3 であるから
    A_lo-K_hi-2 B3_hi>0
は誤差を含む明示的双対証明（係数 1/2,-1/2,-1）になる。K の Buchstab 展開は §2 の g を lambda に換えたもの。prime 条件を保持した residual sign は GRH の無着色計数や (37.3) の一側符号には還元されない。B3 の上界は q<r<s と p=qrs-2 の実整数式で上界篩が利用可能だが、今回 K_hi の十分な評価は得ていない。

(c) 同じ低粗性で prime residual + opposite residual sign の行
    J_ab=sum_{n in I_2, a|n,b|n+2,R(n)R(n+2), (n+2)/b prime in J_ab} lambda(n/a)
は反結合上 J*_ab=lambda(a)lambda(b) Pi*_ab となる。特に a=b=1, J*=Pi*（右 prime なら左 even）。XXXVII (37.6) の Q_ab を固定しても、この符号をその一変数 GRH の内側に挿入することはできない。この行を低い粗性で実評価する試みが次の非自明な標的。目標粗性への Buchstab の誤差も独立に必要。単に a,b の色・サイズ・J_ab の分割を細分するだけでは §4 の反結合が全ての既存誤差を満たすので新情報にはならない。

EP と Jacobsthal の別経路は §2 の理由でここでの行を提供しないが、他の統計を導出する余地は否定しない。次の継続条件は実差2整数に対し (a) または (c) の片側評価を同じ X/L² 単位で出すか、(b) の収支を直接正にすること。全位相相殺や全因子分布は不要。モデルは仮定群からの論理独立性を証明しない。

## 6. 再現
node audit.mjs (依存なし)。保存結果 audit.json。固定輪三尺度、最大素因数ではなく最小素因子表で g,mu,primality を計算。小 X=512,y=3 の actual-label 反結合で互換標識ペアの N,U,W,Pi を全組列挙し、gcd 除外分を戻した積公式156件（非零151）を整数で検査。両側 prime の組ゼロ、除外された opposite-sign 非互換組524。小例二件も保存。実行は同一 JS 関数をツールの V8 で実行し、その関数を Node 用ソースに保存。Node CLI 自体、新規 Lean build、文献優先権、解析導出の第三者レビューは未実施。
