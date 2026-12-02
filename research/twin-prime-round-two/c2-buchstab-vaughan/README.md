# C2 第2巡 — Buchstab–Vaughan の Type I 評価と全切断整合型の有理 LP

2026-12-03 JST。独立枝 base a99b3510ca4d82b467a6cda627bb7f305d557742。元の C2 指示は 6e108eb75966d99fed1cb3fdb35b0db1675f64a6、前回 C2 は 4b841dbe0ba38d148600b95142792a136eb80cbf。既存枝へ書き込まない。紙上導出＋有限監査。最終の条件付き双子素数証明は未達。

## 0. 固定資料・入力
- [原計画 chen.md (4),(5)](https://github.com/tara-sooo/A166944-Lean/blob/6e108eb75966d99fed1cb3fdb35b0db1675f64a6/research/twin-prime-proof-redesign/chen.md)、同 README.md, analytic.md。
- [前回 C2 §§1–5](https://github.com/tara-sooo/A166944-Lean/blob/4b841dbe0ba38d148600b95142792a136eb80cbf/research/twin-prime-proof-redesign/c2/README.md)。
- [XXXVII §§0–4](https://github.com/tara-sooo/A166944-Lean/blob/b596e9099d45c19f9c5a1606404a0833396323b1/research/grh-prime-leaves/two-marked-residuals-and-weighted-sieve.md)、(37.1),(37.3),(37.6),(37.10)。継承する GRH (33.7) の coprimality 付き Möbius AP と基本補題 E(s)≪exp(-c s log s)。
- [第2巡 analytic.md (1)–(9)](https://github.com/tara-sooo/A166944-Lean/blob/a99b3510ca4d82b467a6cda627bb7f305d557742/research/twin-prime-round-two/analytic.md)。未シフト素数積の半水準 BV、B_k≤(4J_k+o(1))U を継承。同 README の C2 追加指示も対象。
- [C1](https://github.com/tara-sooo/A166944-Lean/blob/7d7e258385d7083bfea692fa627a1652341e68f5/research/twin-prime-c1-switching/README.md)、[V](https://github.com/tara-sooo/A166944-Lean/blob/844fbf0283d8ff8da36a38f3ea239de2388afef2/research/twin-prime-proof-redesign/V-independent-audit.md)。
許可五仮定のうち Dirichlet GRH と固定形式 Elliott/Chowla を使用。他は追加・強化なし。外部文献新規調査、継承解析定理の全再証明、新規 Lean build、第三者レビューはなし。以下の BV は第2巡 (1) と通常素数 BV を入力とする。

## 1. 固定輪・二誤差・最小因子
I=(X,2X], L=log X, U=S X/L², S= twin singular series, z=X^(3/11), omega=exp(2pi i/3), f=omega^Omega, g=2Re(conj(omega) f)∈{-1,2}。P(n)=1_prime(n)log n、A_D=mu² L_D、G_D=mu L_(n/D)、P=A_D-G_D。
    F_D(y)=sum_I A_D(n)g(n+2)1_{P^-(n+2)>y}
    E_p=sum_I G_D(n)g(n+2)1_{P^-(n+2)>y}
    E_r=sum_{p prime in I,y<P^-(p+2)<=z} log p g(p+2)
    H(z)=F_D(y)-E_p-E_r.
固定 D,y では finite periodic weights、mu² と f の固定アフィン Elliott で F_D(y)=o(X)。H(z)/L=2Re(conj(omega) S_mode)+O(X/L³)（S_mode は原計画 (4) の複素和）。F_D/L=o(X/L) で止まる。両 E の項絶対値和は固定 y で ≫_y X（固定輪 prime AP と目標 rough 上界）、符号付き誤差は別。
    1_{P^-(m)>y}-1_{P^-(m)>z}
      =sum_{y<q<=z prime,q|m}1_{P^-(m/q)>=q}.
最小 q 一意、q² の重複にも対応。squarefree 例外を高い粗性で除く総数 O(X/z+sqrt X)。g(qk)=2Re(f(k))。固定 q・固定輪・整数重みなら Elliott。実 prime(qk-2) を入れる、増大する q を足す、いずれも固定相関からは出ない。
無着色の最小 q 計数は q∈(X^delta,X^delta'], d<=X^gamma の prime AP -2 mod qd で GRH 総誤差 O(X^(1/2+delta'+gamma+o(1)))。delta'+gamma<1/2、gamma/delta' 大なら前回 §2 の基本補題により主項 S e^(-EulerGamma)(1/delta-1/delta')X/L² と相対 O(E) 誤差。delta'=3/11 では gamma/delta'<5/6。他の変動符号を同じ GRH AP に挿入しない。
有限監査 D30,y7, X=2^16,2^18,2^20: 最大 F/X=-.0013585242, E_p/X=.0006436507, E_r/X=-.0975424887, H/X=.0955403138。二誤差を独立に計算。

## 2. 正の指数帯での符号付き Type I の実評価
3/11<=a<b<=1/2 固定。B_k[a,b] は p=n が実素数、m=n+2 squarefree, P^-(m)=q in (X^a,X^b], Omega(m)=k (k=2,3) の個数。最小 q を除いた k_res=m/q の符号 lambda(k_res) は二因子で -1、三因子で +1。
未シフト積列 P_2[a,b],P_3[a,b] は右窓 I+2 の同じ条件で左素数を課さない。w(m)=1_{P_3}-1_{P_2}。
    D_ab=B_3[a,b]-B_2[a,b]=sum_{p in I}w(p+2).
    J2[a,b]=log(b/(1-b))-log(a/(1-a)),
    J3[a,b]=integral_a^min(b,1/3) log((1-2t)/t) dt/(t(1-t))
(積分区間が空なら0)。両未シフト列の個数は (Jk+o(1))X/L。固定境界 X^(1/3),sqrt X のすぐ上の倍率有限の帯は漸近で o(X/L)、有限実験では存在し得る。q が sqrt X 以下である帯の定義と全域 B2 の境界は区別。
次の一般評価は任意の固定線形結合 w（未シフト prime、上記 P2,P3、粗性 alpha での P2,P3 全域）に成立。w の総和を (J_w+o(1))X/L とする。全域は端点上の倍率有限帯込み。BV は第2巡 (1) と通常素数 BV から成立し、切断区間の端点にも一様（証明の箱・境界誤差が端点に一様）。任意の固定 A,k について
    sum_{odd r<=X^eta} tau(r)^k |r_w(r)| <<_{A,k} X/L^A, eta<1/2,
r_w(r)=sum_{m≡2 mod r}w(m)-sum w/phi(r)。
根拠: BV の任意対数冪と trivial |r_w(r)|≪X tau(r)/r、Cauchy と divisor moments ∑tau(r)^(2k+1)/r≪L^C。log(n) の重みは部分和分、短区間の任意端点も同じ誤差（区間数が対数冪なら A を先に拡大）。

Vaughan 恒等式（Dirichlet convolution の代数恒等式、n>V0）を用いる。U0=floor(X^u), V0=floor(X^v), 0<v<u, u+v<1/2。
    I1(n)=sum_{d|n,d<=U0} mu(d) log(n/d)
    I2(n)=-sum_{dc|n,d<=U0,c<=V0} mu(d)Lambda(c)
    II(n)=sum_{dc|n,d>U0,c>V0} mu(d)Lambda(c)
    Lambda(n)=I1(n)+I2(n)+II(n).
証明: Lambda=mu*log=mu*1*Lambda、mu_{>U0}*1=epsilon-mu_{<=U0}*1、Lambda_{<=V0}(n)=0 for n>V0。以下 T_I(w)=sum(I1+I2)w(n+2), T_II(w)=sum II w(n+2)。
奇数 n のみ（w は odd m に台）。I1 の d 法、I2 の dc 法に重み付き BV を適用、I2 の法ごとの係数は O(L tau(r))。誤差は任意対数冪。

主項の I1: M(Y)=∑_{d<=Y,d odd}mu(d)/phi(d)。GRH から M(Y)=O(Y^-eta0) for fixed 0<eta0<1/2。具体的に Dirichlet series
    sum_{(d,2ell)=1}mu(d)/(phi(d)d^s)
       = zeta(1+s)^(-1) H_ell(s)
は ∑|h_ell(k)|k^eta0≪1 uniformly in odd prime ell（ell 除外なしも可）。除外 prime の局所因子 (1-p^(-1-s))^-1、有効 prime の商は (1-p^-s/(p-1))/(1-p^(-1-s))、差は O(p^-2+eta0)。GRH の Mertens partial sum for mu(n)/n =O(Y^-eta0) と畳み込みで主張。除外なしの H(0)=2 prod_{p>2}(1-1/(p-1)^2)=S。従って ∑_{odd d}mu(d)log d/phi(d)=-S、尾 O(Y^-eta0 log Y)。n∼X で log n M(U0) は power-small、I1 の主項は S sum w+o(X/L)。
I2: c=ell^j odd prime power。inner ∑_{odd d<=U0}mu(d)/phi(dc) =
    [M_ell(U0)-ell^-1 M_ell(U0/ell)]/phi(c),
M_ell は (d,2ell)=1 の和。ell<=V0、v<u より uniform power-small ×1/phi(c)。∑_{c<=V0}Lambda(c)/phi(c)≪log X。I2=o(X/L)。この解析には一変数 GRH のみ、実素数条件を符号の GRH 内部に入れていない。

結論（新しい実整数 Type I 評価）:
    T_I(w)=(J_w+o(1))LU.                         (C2.1)
    sum_{p in I} w(p+2)/U = J_w + T_II(w)/(LU) + o(1).  (C2.2)
prime power left の寄与 O(sqrt X L²)=o(LU)、log p/L の除去は上界篩により prime-side count O(U)（当該 w の全型）。Buchstab signed band は J_w=J3-J2。例えば a=.29,b=.32:
    J2=.141612244678..., J3=.034895034892...
    T_I/(LU) -> -.106717209786...
残りは n=qa-2=dc times integer の実方程式上の Type II。特に q は qk=m の実最小因子、n の Vaughan d,c と混同しない。通常 Elliott を増大する d,c,q の平均に使うことは不可。II は prime n 上では零で、composite n の寄与である。
第2巡 (3) の同一帯への上界を使う（限定三因子も同じ BV と sieve）と
    -3 J2 - J3 <=liminf T_II(w)/(LU)
       <=limsup T_II(w)/(LU)<=J2+3J3
（真の値はこの区間、正の節約未達）。(C2.2) の左辺は未解決。Type I 計算を full signed prime count と報告しない。

## 3. 原 (4) と奇数型への誤差込み双対
alpha in [3/11,1/3)、A=T+B2+B3、G=sum_{p in A_sf} g(p+2)=2T-B2-B3。w_g=2 1_prime-1_{P2}-1_{P3}（目標粗性）。C2.1 により J_g=2-J2(alpha)-J3(alpha)。
    T/U=(A/U+J_g+T_II(w_g)/(LU))/3+o(1).        (C2.3)
alpha=3/11 の C1 A_lo/U=a0=(7/2)log(23/21)。T_II(w_g)/(LU)>-a0-J_g with fixed margin along unbounded sequence is sufficient. T_II 未評価、全複素相殺不要。平方例外は o(U)。
より小さい三因子混入を使う第2巡の W_alpha=1_prime+1_{P3} は H_alpha=T+B3=(A-K)/2。J_w=1+J3(alpha)。
    T/U=1+J3+T_II(W_alpha)/(LU)-B3/U+o(1).
    T_II(W_alpha)/(LU)>-1+3J3(alpha)             (C2.4)
with fixed positive margin along unbounded sequence suffices, by B3/U<=4J3+o(1)。これは LP 双対係数 +1 on H, -1 on B3 の実誤差込み証明。alpha=.32: J3=.003604281983758..., threshold -.989187154048726...。厳密には積分値を使う、数値は表示用。簡単な保守的十分閾値 -1+25/1536 (J3>=0,4J3<=25/1536) でもよい。T=0 の下では Type II は [-1-J3,-1+3J3]+o(1)。この狭い帯の上端を越す必要がある。次の実研究で狙う数値を固定した。

## 4. すべての固定粗性切断と低粗性通常平均に整合する有理 LP
前回モデルは y=X^delta ごとの反結合だった。今回は一つの X ごとの pair measure で切断を共有し、さらに Type I の新しい実評価も保存する。
h=(log L)^2, w0=X^(1/h), K0=10。I を整数長 H_j∼X/L^K0 の O(L^K0) 個の区間 J_j に分割（端が極端に短くならないようほぼ均等）、右窓 J_j+2。R_t=mu²1_{P^->t}。S_t=2 prod_{2<p<=t}(1-1/(p-1)^2)。
LP atoms (n,m) は実整数ラベルを持つが差2は課さない。実分布 x^real_{n,n+2}=1。R_{w0}(n)R_{w0}(n+2)=1 の実 atom のみ削除。他はそのまま保持。各 bin j 内の n∈J_j,m∈J_j+2, 両 R_{w0}=1, gcd(n,m)=1 に
    x^new_{n,m}=S_{w0}/H_j (1-lambda(n)lambda(m)).
加え、それ以外に新しい atom は置かない。重みは非負有理数（整数 X,H_j、有限 Euler 積）。全 twin atom を除去し、追加部は opposite parity なので T*=0。LP は前回の N,U,W,Pi interval rows と Chen/C1/Round2 inequalities、今回の Type I rows を含む。区間誤差は既存 O(E) envelope（未明示定数の全数値を同一にした主張ではない）、power-small または o(U)/o(LU)。小例 (0,4,0),(2,1,1) は A=M1=4, T+B2≥3 共通、M2 は0,3。前者は有理解。

### 4.1 固定輪の相関も同時に保持
実削除質量 O(X/(log w0)^2)=O(h²X/L²) by dimension2 upper sieve (level X^1/4)。追加質量も O(h²X/L²)：各 bin の rough integers O(H_j/log w0) by dimension1 fundamental lemma, CRT O(X^1/4) per bin; weight O(1/H_j)。
任意 |F(n,m)|<=1 の二点 observable の差は O(h² X/L²)=o(X)。固定 D,y の有限周期 A_D g も定数倍、片方に log n の重みを付けても O(h²X/L)=o(X)。特に通常平均 Chowla/Elliott の固定差2の全 bounded observables の誤差級では反結合の局在を検出できない。固定 cutoff での rough/sf parity correlation は Elliott（mu と mu の固定輪）で o(X)。対角化で w_slow→∞, w_slow<=loglog X を十分ゆっくり選べば actual Z_11(w_slow)=o(X V_2(w_slow))。変更分 O(h²X/L²)=o(X V_2(w_slow)) なので同じ相対相殺を hybrid も満たす。これは固定輪の定理を polynomial cutoff に一様化した主張ではない。
model は実 shift 方程式に反する artificial coupling。連続整数 EP や Jacobsthal、全 shift に関する coherent arithmetic model、五仮定の論理独立性は主張しない。この質量比較は bounded pair observations の射程だけ。

### 4.2 任意の固定 delta>0 の XXXVII rows
y=X^delta は eventually w0 より大。両 R_y の実 atom はすべて置換領域で、bin 内の前回反結合を R_y に制限したもの。S_{w0}/S_y=1+O(1/w0)（有限積尾）。
各 bin・mark a について
    A_{j,a}=sum_{n∈J_j,a|n}R_y(n),
    C_{j,a}=sum_{n∈J_j,a|n}R_y(n)lambda(n)
    A_{j,a}=(1+O(E(gamma/delta)))H_j V(y)/a+e_{j,a},
    C_{j,a}=O(E(gamma/delta) H_j V(y)/a)+e'_{j,a}.
a<=X^alpha, alpha+gamma<1、誤差全 mark で power-small in X。証明は前回 C2 §4.1 の一次元 CRT・sieve、GRH μ(h) on n=a d h（sqrt(X/(ad))）をそのまま bin 端点に使用。bin 数は対数冪、H_j∼X/L^K0 なので power slack は保つ。平方例外の mark 重複は X^o(1) で fixed delta なら power-small。
N,U,W,Pi の前回積公式を bin ごとに S_{w0}/H_j で適用。主項は sum H_j=X、prime residual Q_{ab} は bin によって exact partition（J_ab arbitrary interval）。主誤差 O(E) は bin 数を余分に掛けない。加法誤差は trivial A_{j,a}≤H_j/a+1, Q_{ab}≤O(X/b), reciprocal mark sums O(log X) により対数冪の損だけ。互いに素でない組は raw count O(X²/y+X log X+X) × O(L^K0/X) × X^o(1), power-small。よって (37.1),(37.3),(37.6) および逆向き全行の同じ envelope を任意固定 delta で同時に満たす。いずれの指数にも strict slack、delta はそれぞれの既存定理の許容範囲。O定数まで既存の未明示定数と同一という主張ではない。

### 4.3 Chen・C1 スカラー上下界と XXXVII (37.10)
左 prime と右 polynomial rough alpha≥3/11 では anti parity は右二因子のみ。各 bin 左 prime count (1+o(1)) H_j/L uniformly by classical PNT on length X/L^K0 (standard zero-free region error)。右 semiprime count を全 bin に足し、gcd 例外なし。従って A*=B2*=(2J2(alpha)+o(1))U, T*=B3*=0, K*=A*。alpha=3/11 では A*/U=2log(8/3)>.3184012、B2*≤4J2、B3*≤4J3、Chen 明示下界も満たす。任意帯の B2/B3 上界も同じ。alpha=0.32 の H*=0。
前回未検証の (37.10) も今回比較した。左 unique small prime mark p∈(X^.005,X^.01], residue product of two distinct primes >X^(1/8)（左3因子で奇）、右 unique small b∈(X^.015,X^.02], prime residual（右2因子で偶）。これらは全て w0-rough。未シフトの左 J_L X/L, 右 J_R X/L:
    J_L=integral_.005^.01 log((1-t-1/8)/(1/8)) dt/[t(1-t)],
    J_R=log(.02(1-.015)/(.015(1-.02))).
両積列の bin counts は (J_L+o(1))H_j/L, (J_R+o(1))H_j/L uniformly: 固定内域の最大 prime interval に PNT with zero-free error, length∼H_j/cofactor (固定 log-power fraction), 端近傍の指数帯を Chebyshev/PNT 上界で狭くしてから外す。より明示的には ordered product の全因子を先に選び最後の prime の interval を [X_j/P,(X_j+H_j)/P] と順序条件で交差、relative log-power length の bin でも PNT の absolute error を log-power より小さく取れる。切断境界を跨ぐ prime interval を最大因子の順序で処理、等因子除外 power-small。共通因子除外も polynomial 因子なので power-small。
モデル係数は 2 J_L J_R≈.7921350223 > (37.10) の K/S≈.3575612480。厳密比較: J_L≥log2 log6。XXXVII の c_theta exact formula で 8 e^-EulerGamma c_theta=2B、B=log(2.76/(8/3))/.47 -(3-1/.47)log((.47-1/3)/(.47-1/8))。第一項<.1、第二項<log3（逆比<3、係数<1）。B<.1+log3<log6。よって 2J_L J_R>2B log2 J_R。左 residual has exactly 2 primes だけで lower bound を満たす。既存 §4 の実 lower bound を勝手に semiprime×semiprime と読まない。

## 5. 新しい Type I 実評価も保存することの証明
本節が前回単一切断反結合からの追加。w(m) は §2 の固定 polynomial-factor types の任意固定線形結合、全成分が右 R_{w0}=1。実分布と hybrid は R_{w0}(n)=0 で一致。置換領域の Type I を両分布で直接比較する。u=.2,v=.1,gamma=.1 を選べば u+v+gamma=.4<1/2。一般に 0<v<u, u+v+gamma<1/2 でも同じ。
bin の代表点 n_j で log(n) を log(n_j) に置換、誤差 O(L^-K0 ∑tau(n))=O(X L^(1-K0))。hybrid でも一左整数の総追加度数 O(1) (右 bin 長×O(1/H_j)) なので同じ。よって I1+I2 は r<=X^(u+v) の divisor weights c_j(r) へ集約でき |c_j(r)|≪L tau(r)。置換領域は n squarefree, w0-rough なので r odd squarefree w0-rough に制限。∑|c_j(r)|/phi(r)≪L^C。
各右成分集合 B_{k,j} (size B_{k,j}) について、実の
    Q_{j,r}=#{n in J_j:R_{w0}(n)=1,r|n,n+2 in B_{k,j}}
をまず squarefree 条件なしで小 prime <=w0 の linear sieve (density 1/(p-1), r coprime) で上下。modulus r d<=X^(u+v+gamma) の product BV（r rough, d smooth の分解一意）を divisor weights 付きで適用。主項
    Q_{j,r}=B_{k,j} V_P(w0)/phi(r)+error
で、全 j,r の |c_j(r)| 重み付き絶対誤差 O_A(X/L^A) for each fixed A。理由: sieve relative E(gamma h) は任意対数冪より小（h=(log L)^2）、主項重み和 polylog。BV の arbitrary log saving は bin 数 polylog を吸収。左 squarefree 例外は O(X/w0+sqrt X) 個、各 n の mark/coeff multiplicity ≤L tau(n)^C、divisor moment+Cauchy で O_A(X/L^A)（w0 grows faster than any log power）。ここで fixed delta の X^o(1) max divisor bound を subpower cutoff に流用しない。
hybrid の同一行は gcd 除外前
    Q^*_{j,r}=(S_{w0}/H_j)(A_{j,r}-(-1)^k C_{j,r})B_{k,j}.
A,C は §4.2 と同じ一変数整数統計で cutoff w0。CRT rounding 総 O(X^(u+v+gamma) L^C)、GRH μ sum 総 O(X^((1+u+v+gamma)/2+epsilon) L^C) from sqrt(X/(rd))。relative E(gamma h) と squarefree 例外は上と同じ log-small。したがって weighted l1 で Q^* 主項 = B_{k,j} V_P(w0)/r。r/phi(r)=1+O(L/w0) で差は log-small。gcd 除外は右の全 prime factors >X^c (fixed c>0) なので O(X^(1-c+o(1))+X^o(1)) after mass weights and divisor multiplicity, hence o(X/L)。A,C の加法誤差を B/H_j=O(1) 倍するだけでよい。
従って full Type I が actual と hybrid で同じ asymptotic (C2.1) になる。log(n) の代表点置換の誤差も o(LU)。同じ手順は固定線形結合・指定最小因子帯の全てに個別に適用。これは Type I rows を追加しても T=0 が可能という具体的実行可能解。Type I の数値定数を無視した LP ではない。全未知 Type II は依然として自由、実差2の値を証明していない。

## 6. Type II の数値と継続判定
hybrid の Buchstab signed band は D*/U=-2J2[a,b]、C2.1 を満たすため
    T_II^*(w)/(LU)=-J2[a,b]-J3[a,b]+o(1).
a=.29,b=.32 で -0.176507279571。alpha=.32 の奇数型 W* は H*=0、T_II^*(W)/(LU)=-1-J3=-1.003604281984。C2.4 の上側閾値との距離 4J3≈.014417127935。T=0 feasibility with all rows persists. これは true Type II の推定値ではない。
低粗性固定輪での通常平均相殺、全 XXXVII marked rows、(37.10)、Chen/C1 bounds と new Type I が一つの LP 緩和で両立する。新たに実整数上で T_II(W)/(LU)>-1+3J3 の固定余裕（または C2.3 の片側改善）が出れば次へ進む。具体的には d>U0,c>V0 の bivariate convolution を qk-2=dc r 上で扱う。固定 affine Elliott のみでは moving coefficients に必要な誤差 o(X/L) を得られない。現在 full signed prime-residual row の新しい正下界は未達。EP/Jacobsthal からこの行を評価する導出も未達。Type I の追加のみで条件付き証明にならないことを明示した。

## 7. 再現
node audit.mjs (standard JS, no deps)。同関数を V8 で実行して audit.json を保存。194852 件の Vaughan 恒等式を浮動小数点許容 1e-9 で検証、三尺度の帯集計、固定輪二誤差を照合。最大 X=1048576、U0=16,V0=4:
- .29–.32 signed band Type I/(LU)=-.1332169431, Type II=.0293058622, actual weighted=-.1039110809, B2=973,B3=244.
- alpha=.32 odd W Type I=1.2256940561, Type II=-.2273303864, actual weighted=.9983163332, H=6999.
有限誤差・小さな U0,V0 は漸近証明ではない。X512, H128, w0=5 の toy hybrid: weights 45/2048, actual twin 12→0, removed46, added1968 nonzero atoms, total variation upper numerator182768/2048; fixed low wheel signed and mass discrepancies ≤TV を整数確認。指定 small LP 2解も exact integer check。CLI Node 自体は未実行。§4.3 の係数は本体の厳密比較＋別 V8 数値積分、監査 JSON の係数は §2–3 用。新規 Lean や独立解析査読は未実施。
