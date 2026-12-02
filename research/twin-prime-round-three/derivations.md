# 第三巡の数学的論証

2026年12月3日（日本時間）。固定した指数のもとで $X\to\infty$ とする。以下は既存定理を入力とした紙上の導出である。参照する六つの固定論証は [研究計画](README.md) の資料表に掲げた。

## 1　U1 と C2 の全残差

$I=(X,2X]$, $L=\log X$, $S=2\prod_{\ell>2}(1-(\ell-1)^{-2})$, $U=SX/L^2$, $D=\sqrt X\exp(-\sqrt L)$。$P(n)=\mathbf1_{\mathbb P}(n)\log n$ とし、
\[
 A_D(n)=\mu^2(n)\sum_{d\mid n}\mu(d)(\log(D/d))_+,\qquad
 G_D(n)=A_D(n)-P(n).
\]
平方自由な $n$ では $G_D(n)=\sum_{a\mid n}\mu(a)(\log(a/D))_+$。平方自由でない $n$ では $A_D=G_D=P=0$。右重み $w$ には、素数指示 $P_0=\mathbf1_{\mathbb P}$、または第二巡の $W_\alpha=P_0+\mathbf1_{\mathcal B_3(\alpha)}$ を使う。$\mathcal B_3$ は $I+2$ 内で最小素因数が $X^\alpha$ を超える相異なる三素数の積、$3/11\le\alpha<1/3$ は固定。$N_w=\sum_{m\in I+2}w(m)$。以下の Type I 計算は同じ半水準分布を持つ固定した因子型の線形結合にも使える。

$0<v<u$, $u+v<1/2$, $Y=\lfloor X^u\rfloor$, $Z=\lfloor X^v\rfloor$ を固定指数で選ぶ。C2 の Vaughan 恒等式を
\[
 I_1(n)=\sum_{d\mid n,d\le Y}\mu(d)\log(n/d),\quad
 I_2(n)=-\sum_{dc\mid n,d\le Y,c\le Z}\mu(d)\Lambda(c),\quad
 II(n)=\sum_{dc\mid n,d>Y,c>Z}\mu(d)\Lambda(c)
\]
と書く。$n>Z$ で $\Lambda=I_1+I_2+II$。$R(w)=\sum_I G_D(n)w(n+2)$, $\mathcal V(w)=\sum_I II(n)w(n+2)$ とする。任意の固定 $H>0$ について、無条件で
\[
 \sum_I (I_1+I_2)(n)w(n+2)=S N_w+O_{u,v,\alpha,H}(X/L^H),\qquad
 \boxed{R(w)+\mathcal V(w)=O_{u,v,\alpha,H}(X/L^H).} \tag{1}
\]

**Type I の証明。** $M(y)=\sum_{d\le y,\ 2\nmid d}\mu(d)/\varphi(d)$ とする。その Dirichlet 級数は $F(s)=H_0(s)/\zeta(1+s)$ である。素数 $2$ の商は $(1-2^{-1-s})^{-1}$、奇素数の商は $(1-\ell^{-s}/(\ell-1))/(1-\ell^{-1-s})$。固定 $\delta=1/4$ で $H_0=\sum h(j)j^{-s}$ は $\sum|h(j)|j^\delta<\infty$ を満たし、$H_0(0)=S$。一つの奇素数 $\ell$ も除外した $M_\ell$ は、さらに $(1-\ell^{-s}/(\ell-1))^{-1}$ を掛ける。追加の係数ノルムは $[1-\ell^\delta/(\ell-1)]^{-1}$ 以下で $\ell\ge3$ に一様である。

古典的なゼータ零点のない領域による Mertens 和の評価と部分和分から、任意の $A$ に対し $\sum_{j\le y}\mu(j)/j=O_A((\log(2y))^{-A})$。上の畳み込みを $j\le\sqrt y$ とその補集合で分ければ $M(y),M_\ell(y)$ にも同じ評価が成立する。対数重み付き和は部分和分で収束し、$F'(0)=S$ により $\sum_{d\le y,\,2\nmid d}\mu(d)\log d/\varphi(d)=-S+O_A((\log(2y))^{-A})$。C2 の GRH によるべき節約を要求する箇所はここにはない。[Apostol, Introduction to Analytic Number Theory, §4.9, Mertens 和と Walfisz の評価](https://vladimirbozovic.net/univerzitet/bozovic/wp-content/uploads/2020/10/Introduction-To-Analytic-Number-Theory-Apostol.pdf)

右重みの未シフトの分布には第二巡 (1) と V の共通部分区間版、素数指示には通常の Bombieri–Vinogradov を使う。$m=n+2$ は奇数なので法は奇数のみ。$I_1$ の主項は各 $m$ に $M(Y)\log(m-2)-\sum_{d\le Y,\ 2\nmid d}\mu(d)\log d/\varphi(d)$ を掛けたもの。$\log(m-2)$ は全法に共通の端点で部分和分する。$I_2$ の法 $r=dc$ ごとの係数の絶対値は $\sum_{c\mid r}\Lambda(c)=\log r$ 以下。$r\le YZ<X^{1/2-\delta'}$ で分布誤差は任意の固定逆対数冪に収まる。固定 $c=\ell^j$ の主項では
\[
 \sum_{d\le Y,\ 2\nmid d}\frac{\mu(d)}{\varphi(dc)}
 =\frac{M_\ell(Y)-\ell^{-1}M_\ell(Y/\ell)}{\varphi(c)}.
\]
$\ell\le Z$, $Y/\ell\gg X^{u-v}$, $\sum_{c\le Z}\Lambda(c)/\varphi(c)\ll L$ なので $I_2$ も主項を残さない。これで第一式を得る。最後に $II+G_D=A_D-I_1-I_2+(\Lambda-P)$。V の実個数版 $\sum_I A_D(n)w(n+2)=S N_w+O_H(X/L^H)$ と素数冪の寄与 $O(\sqrt X L^2)$ から第二式が従う。[V §2](https://github.com/tara-sooo/A166944-Lean/blob/46fcce1d0e15fb03d2aa618b9beb7668557b6229/research/twin-prime-round-two-V-audit/README.md)・[C2 §2](https://github.com/tara-sooo/A166944-Lean/blob/06a710beb13dee3f79091122353946a21114bb66/research/twin-prime-round-two/c2-buchstab-vaughan/README.md)

(1) は右重みを揃えた全和の関係である。左の約数箱や最小因子帯を個別に切るときは、その制限下の二つの混合項も改めて評価する。全和の差を局所的な節約として予算に足すことはできない。

## 2　無条件の主試験を実素数と一つの最小因子に絞る

$w=P_0$ を選ぶ。$T=\#\{n\in I:n,n+2\text{ ともに素数}\}$、固定 $1/3<\gamma<1/2$ とする。以下の二つは、どちらも右側 $n+2$ が実素数の集団である。
\[
 E_\gamma=\sum_{\substack{n\in I,\ n+2\in\mathbb P\\
                    \mu^2(n)=1,\ P^-(n)\le X^\gamma}} A_D(n),\qquad
 Z_\gamma=\sum_{\substack{n=qr\in I,\ n+2\in\mathbb P\\
                    X^\gamma<q<r,\ q,r\in\mathbb P}}\log\min(q,D).
\]
$E_\gamma$ の左整数は全て合成数。$n$ が平方自由で $P^-(n)>X^\gamma$ なら、$X^{3\gamma}>2X$ なので素数か異なる二素数の積である。$A_D(p)=\log D$、$A_D(qr)=\log\min(q,D)$ は $r\ge\sqrt n>D$ による。従って
\[
 (\log D)T=\sum_I A_D(n)P_0(n+2)-E_\gamma-Z_\gamma
           =S N_{P_0}-E_\gamma-Z_\gamma+O_H(X/L^H). \tag{2}
\]

**半素数の費用。** $t=\log q/L$ とし、第二巡 (1),(3) の半水準上界を、未シフト積 $qr$ の小因子を固定指数帯に制限して用いる。今度は $qr+2$ を篩うので剰余は $-2\bmod d$。分布証明の非主指標の位相が単元 $-2$ に変わるだけで、大篩・主指標・境界誤差は同じである。固定幅の分割上で $\log\min(q,D)/L\le t$、上リーマン和を取り、その後で幅をゼロへ送る。$q$ と $\sqrt X$ の間の定数倍率の端部は固定した任意の薄い終端帯の上界に含められる。すると
\[
 \limsup Z_\gamma/(LU)\le 4\int_\gamma^{1/2}\frac{dt}{1-t}
                         =4\log(2(1-\gamma)). \tag{3}
\]
これは積そのものに対する分布から得る正の上界であり、左の符号係数に半水準超を適用していない。[第二巡 §§1–2](https://github.com/tara-sooo/A166944-Lean/blob/a99b3510ca4d82b467a6cda627bb7f305d557742/research/twin-prime-round-two/analytic.md)

$\gamma=3/7$ を選ぶ。$SN_{P_0}/(LU)\to1$, $\log D/L\to1/2$ なので
\[
 \boxed{\ \liminf E_{3/7}/(LU)<1-4\log(8/7)
                   =0.4658744295019\ldots\ \Longrightarrow\ T>0
         \text{ on unbounded scales}. \ } \tag{4}
\]
厳密な差 $\eta$ を持つ列では $T\gg_\eta U$。この条件は極めて疎な双子には強い。有限尺度の上界 $Z_\gamma^+(X)$ を実際の篩係数で与えれば、(2) で $S N_{P_0}-E_\gamma-Z_\gamma^+\ge cX/L^k$ とする V 型の縮小余裕も使える。(3) の $o(1)$ のまま精度を上げることはできない。$\gamma$ を動かすと $E_\gamma$ 自体が変わる。ここでの選択は $q$ に半水準まで $1/14$ の指数幅を残し、無条件の半水準だけで正の予算を作るためである。

**全約数の符号を保持する式。** $n=qa$ として $q=P^-(n)$ を一度だけ選ぶ。$a>1$ は平方自由、$P^-(a)>q$ である。$d,qd$ を組にすると
\[
 A_D(qa)=\sum_{d\mid a}\mu(d)\min\{\log q,(\log(D/d))_+\}
 =\int_{D/q}^D\left(\sum_{d\mid a,\ d\le t}\mu(d)\right)\frac{dt}{t}. \tag{5}
\]
これを $qa\in I,\ qa+2\in\mathbb P$ 上で足したものが $E_\gamma$ である。一意な最小因子の条件を捨てると同じ整数を何回も数える。小さい $qd$ の素数条件には BV が使えるが、$P^-(a)>q$ や残りの符号重みの処理が別に要る。

別の厳密な集約も鋭い元の対数で使える。平方自由な合成数 $n=prm$ の異なる二つの素因数（例えば小さい順の二つ）を固定し、$b=\log p,c=\log r$ と置くと
\[
 G_D(n)=\sum_{e\mid m}\mu(e)K_{b,c}(\log(D/e)),\qquad
 K_{b,c}(x)=|[0,b]\cap[x-c,x]|. \tag{6}
\]
実際、$(b+c-x)_+-(b-x)_+-(c-x)_++(-x)_+=K_{b,c}(x)$。支持は $D/(pr)<e<D$、高さは $\min(b,c)$ 以下。これで人工的な約数帯の平滑端を挿入する必要がなくなる。残る $\mu(e)$ と $n+2$ の素数性には相関があり、$K\ge0$ だけでは (4) は従わない。

### 2.1　全約数で消える小さい最小因子域

任意の固定 $c,H>0$、$y=c\log L$ とする。(2) の $E_\gamma$ のうち $P^-(n)\le y$ の**全寄与**は無条件に $O_{c,H}(X/L^H)$ である。従って (4) の $E_{3/7}$ は $c\log\log X<P^-(n)\le X^{3/7}$ に制限してよい。

実際、$p=n+2$ は奇素数なので $n$ は奇数。$P_y=\prod_{3\le\ell\le y,\ \ell\ {\rm prime}}\ell\le L^{O_c(1)}$ である。少なくとも一つの因子を持つ指示関数を $-\sum_{t\mid(P_y,n),\,t>1}\mu(t)$ に展開する。$t$ の個数も対数冪である。固定した $1<t\mid P_y$ について $\mu^2(n)=\sum_{k^2\mid n}\mu(k)$ を $k\le L^B$ に切る。尾は V の平方因子切断と同じ Cauchy–Schwarz 評価を使う。具体的に $k>L^B$ の平方因子を持つ整数は $O(X/L^B+\sqrt X)$ 個、尾と切断約数和の積は $O(L\tau(n)^2)$。$B$ を大きく取れば総和は任意の固定逆対数冪に収まる。

$m=[t,k^2]$ とする。偶数 $k,d$ は寄与しない。法 $[m,d]\le tL^{2B}D$ の素数分布へ BV を適用する。固定 $t,k$ と法に対して平方自由な $d$ の個数は高々 $2^{\omega(m)}$、$k,t,m$ は全て対数冪以下。従って残る主項は、各 $k$ に対し $N_{P_0}\sum_{d\ {\rm odd}}\mu(d)(\log(D/d))_+/\varphi([m,d])$ である。

この和の係数に $\varphi(m)$ を掛けた Dirichlet 級数は
\[
 \prod_{\ell\mid m}(1-\ell^{-s})
 \prod_{\ell>2,\ \ell\nmid m}(1-\ell^{-s}/(\ell-1))
     =\mathcal H_m(s)/\zeta(1+s).
\]
$m>1$ なので $\mathcal H_m(0)=0$。$\delta=1/4$ とすると、$\mathcal H_m(s)=\sum h_m(j)j^{-s}$ は $\sum|h_m(j)|j^\delta\ll_\xi m^{\delta+\xi}$ を満たす。$\ell\mid m$ の各局所ノルムが $(1+\ell^\delta)/(1-\ell^{\delta-1})$ 以下で、他の素数は §1 の絶対収束積による。古典的な $U_*(v)=\sum_{i\le v}(\mu(i)/i)\log(v/i)=1+O_A((\log(2v))^{-A})$ と畳み込み、$j\le\sqrt D$ と尾を分ける。主項の $d$ 和は
\[
 \frac{\mathcal H_m(0)+O_{A,\xi}(m^{\delta+\xi}L^{-A})}{\varphi(m)} .
\]
十分小さい $\xi>0$ で $m^{\delta+\xi}/\varphi(m)\ll_\xi m^{-1+\delta+2\xi}$。$m\ge k^2$ より $k$ 和は一様有界、残る $t$ 和は任意に大きい $A$ で吸収する。これで主張を得る。$y=X^\epsilon$ に伸ばすと $P_y$ の大きさがこの証明の許容範囲を超える。

### 2.2　中間帯のうち三因子の寄与が小さい部分

$P^-(n)>X^{1/4+\rho}$（固定 $\rho>0$）、$n$ が相異なる三素数の積の場合、十分大きい $X$ では三つの因子が全て $D$ 未満で、どの二因子の積も $D$ より大きい。従って $A_D(n)=\log(n/D^2)=2\sqrt L+O(1)$ が点ごとに成り立つ。右が実素数なら $n,n+2$ の両方が固定正冪まで rough なので、通常の二次元上界篩を小さい固定正冪まで適用してその個数は $O_\rho(X/L^2)$。この型の全寄与は $O_\rho(\sqrt L\,U)=o(LU)$ である。同じ帯の二因子型は正の重み $\log\min(q,D)$ が残る。中間域全体をこの三因子の節約で置き換えることはできない。

## 3　一点経路に渡す最初の rough 中心の位置

$m(x)=\min(P^-(x-1),P^-(x+1))$, $M_{\rm rec}(w)=\min\{x\in6\mathbb Z_{>0}:m(x)>w\}$ とする。$x-1$ と $x+1$ の素数性も到達性も定義に含めない。次は C1 の切替と G の定義を結んだ系である。
\[
 \boxed{\quad M_{\rm rec}(w)\ll_\epsilon w^{16/5+\epsilon}
                 \quad(\epsilon>0,\ w\text{ sufficiently large}).\quad} \tag{7}
\]

**証明。** 固定 $0<\alpha<5/16$。$N=X^{3/8},M=X^{5/8}$ とし、素数 $q\in(6N/5,5N/4]$, $r\in(M,6M/5]$ の積 $m=qr$ を取る。各 $m$ は一度だけ現れ、$6X/5<m\le3X/2$、母数 $\asymp X/L^2$ は通常の素数定理から従う。この一つの箱で $m-2$ の $X^\alpha$-rough なものを下から数える。

$2\alpha<\theta=5/8-\sigma<5/8$ を選ぶ。Iwaniec の下界線形篩の剰余重みは、固定の近似精度でレベル $X^\theta$ の有限個の well-factorable 成分の和である。各成分を $Q_1=NX^{-\delta}$, $Q_2=X^\theta/Q_1$, $Q_3=1$ とし、第3列は $1$ のみに置く。奇数法・篩素数の上限の制限は完全乗法的な支持条件として各因子に入る。二進分割後も Pascadi 命題4.4 の (4.15) を満たす。具体的に非自明な二条件の左辺の指数は
\[
 3/8+\theta+\delta=1-\sigma+\delta,\qquad
 5\theta-9/8+5\delta=2-5\sigma+5\delta .
\]
先に $\delta<\sigma/4$、次に論文の $\varepsilon>0$ を十分小さくして $Q_1\le N X^{-\varepsilon}$, $N^2Q_2Q_3^2\le X^{1-15\varepsilon}$, $N^2Q_2^5Q_3^2\le X^{2-40\varepsilon}$。固定剰余は $2$、両係数列は $1$ 有界。$q$ の列は粗性条件と定義4.3の Siegel–Walfisz 条件を満たす。小さい法は素数定理の算術級数版、大きい法は自明な上界、追加で $(q,d)=1$ としたときに除かれる素数は高々 $\omega(d)$ 個である。[Pascadi, Definition 4.3, Proposition 4.4, §5](https://arxiv.org/pdf/2505.00653v2)・[Lichtman, Theorem 2.10](https://arxiv.org/pdf/2109.02851)

ここでは篩に使う各素因数が $X^\alpha$ 以下で、$q,r>X^\alpha$。主項の互いに素な条件は自動的であり、奇素数 $\ell$ で局所密度が $1/(\ell-1)$、$2$ は元々除かれる。その積は $\asymp 1/L$。$\theta/\alpha>2$ なので下界篩関数 $f(\theta/\alpha)>0$。近似精度をその正値に合わせて固定すれば、$O_A(X/L^A)$ の分布誤差を引いても $\gg_\alpha X/L^3$ 個の異なる積が残る。端点の素数まで排除するため、必要なら篩上限を $\lfloor X^\alpha\rfloor+1$ とする。生存した $m$ は奇数で、$3$ が $m,m-2$ のいずれも割らないので $m\equiv1\bmod6$。よって $x=m-1\in6\mathbb Z$、$m(x)>X^\alpha$。$X=(w+1)^{1/\alpha}$ として $\alpha$ を $5/16$ に十分近く固定すれば (7) を得る。端点で $f(2)=0$ になるので $\epsilon=0$ の一様主張にはしていない。

この構成に現れる点は $x+1=qr$ が合成である。使用したのは最小値 $M_{\rm rec}(w)\le x$ の向きだけである。任意の $0<\epsilon<1/5$ を固定すれば、記録は G の共通素数候補の定理 H-c が記録上に課していた $w^{17/5+\delta}$ 以上の帯から外れる。一方、H-a の整数補因子飽和は小さい法でなお起こり得る。候補を消せるという逆命題はない。$q_+(w)$ を $w$ の次の素数とすれば、成功条件 $M_{\rm rec}(w)<q_+(w)^2-1$ は、両隣の合成数なら少なくとも $q_+(w)^2$ という事実による。$w$ が非有界なら成功する双子も非有界。実際、任意の大きい双子の小さい方を $p$ として $w=p-1$ と置けばこの条件は成立するため、条件自体は無限性の言い換えである。研究すべき追加情報は、記録より小さい全ての6格子点が既に消えているという事実と、記録の隣数の実因子の両方を使う不等式である。[G §§4–5](https://github.com/tara-sooo/A166944-Lean/blob/2f0baf2bf9ec14bbb3ebf67af2efcdc1e1a65f3d/research/g-cofactor-hall/README.md)

## 4　条件付きの符号目標を選び直す

$\alpha_0=3/11$, $A=T+B_2+B_3$ を、左が実素数 $p$、右 $p+2$ は平方自由で $\alpha_0$-rough な同一母集団で数える。$K=\sum\lambda(p+2)=B_2-T-B_3$。C1 の実下界と実上界の係数を $a_0=(7/2)\log(23/21)$, $b_3=\iint 2/[h_3(t,u)tu(1-t-u)]\,du\,dt=0.25151506\ldots$ とする。$h(t)=\min(1-t,(2+3t)/5)$, $h_3=\max(h(t),h(u),h(1-t-u))$、積分領域は $\alpha_0<t<u<(1-t)/2$。

$J_2=\log(8/3)$、$J_3=\int_{\alpha_0}^{1/3}\log((1-2t)/t)\,dt/[t(1-t)]=0.07620145\ldots$。固定差の素数・素数積が通常の因子密度で並ぶという**研究目標選択用の予測**では $(T,B_2,B_3)/U$ の係数は $(1,J_2,J_3)$ となる。従って $K/U$ の予測は $-0.09537219\ldots$。C1 の個別上下界から要求した $a_0-2b_3=-0.18462890\ldots$ より上である。予測は許可仮定に含めない。ここから得る判断は、古い $K$ 単独の十分条件には研究枠を優先配分しない、というもの。

共通重み $M=K-A/2$ を選ぶ。二因子のとき $+1/2$、素数と三因子のとき $-3/2$。厳密に
\[
 2T=A/2-M-2B_3.
\]
従って $\liminf M/U<a_0/2-2b_3=-0.34382951\ldots$ で十分である。半水準のみを使う場合は $b_3=4J_3+o(1)$ に相当する大きい上界係数を代入する。これは同じ三つの型の線形結合であり、評価を分けると情報を失う。C2 の局在反結合では $T^*=B_3^*=0$ なので $M^*=A^*/2\ge0$。実差2で固定幅の負値が出ればこの特定のモデルを排除できる。一方、$M<0$ だけでは三因子によって説明される余地がある。

実母集団で使う右重みを $w_M=\tfrac12\mathbf1_{\mathcal B_2}-\tfrac32(P_0+\mathbf1_{\mathcal B_3})$ とする。§1 の Type I の証明と上界篩、素数冪の除去により、$M/U=J_M+\mathcal V(w_M)/(LU)+o(1)$、$J_M=J_2/2-3(1+J_3)/2=-1.12388754\ldots$。必要な Type II **上界**は $\liminf \mathcal V(w_M)/(LU)<a_0/2-2b_3-J_M=0.78005803\ldots$。旧奇数型の Type II **下界**とは右重みが異なる。どちらか一つの実証で足りる。ここまでの代数、Type I、判定式はいずれも無条件。条件付き研究では、残った実差2の Type II に限って許可五仮定を使う。

## 検証の範囲

[verify.py](verify.py) は対数の和を指数化した有理数で各整数の Vaughan・補約数・最小因子・二標識の等式を厳密に検査する。三つの区間で計21,504整数、平方自由合成数10,857個。二つの素数積の箱を積列挙と6格子の直接列挙で照合した。条件付き恒等式は整数、表示定数だけが数値積分・丸めである。有限検査の $D$ と $w$ は恒等式と分類を調べる設定で、漸近誤差の検証は紙上論証による。標準 Python で本ディレクトリの「python3 verify.py」を実行すると [verification.json](verification.json) を再生成する。新しい Lean 宣言は含まない。
