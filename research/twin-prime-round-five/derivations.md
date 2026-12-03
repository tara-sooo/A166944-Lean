# 第五巡の数学的論証

2026-12-03 JST。第四巡の六つの固定稿は [入力表](README.md) に記した。以下は既存の紙上論証からの系である。判定式の右辺を実際に越えた場合だけ双子素数の結論が出る。区間 $I=(X,2X]$、$L=\log X$、$\mathfrak S=2\prod_{\ell>2}(1-1/(\ell-1)^2)$、$U=\mathfrak S X/L^2$ とし、$T(X)$ は $n\in I$ で $n,n+2$ がともに素数である個数とする。

## 1　実素数上の大きな法を削る

### 1.1　片方の端点を最初から素数に固定する

$Y=\lfloor X^{1/5}\rfloor,\ V_0=\lfloor X^{1/20}\rfloor,\ Q=\sqrt X\exp(-\sqrt L)$ を一つの選択として固定する。右端の素数を $p'=n+2$ と書く。奇数 $k$ に対して

$$
P_X=\sum_{\substack{p'\in I+2\\p'\ {\rm prime}}}\frac1{\log(p'-2)},\qquad
E_k=\sum_{\substack{p'\in I+2\ {\rm prime}\\p'\equiv2\bmod k}}\frac1{\log(p'-2)}
       -\frac{P_X}{\phi(k)},\qquad
a_k=\sum_{\substack{dc=k\\d>Y,\ c>V_0}}\mu(d)\Lambda(c).
$$

$|a_k|\le\sum_{c\mid k}\Lambda(c)=\log k$。第四巡C2の (IV.3–4) を通常の素数指示に適用すると、任意の固定 $A>0$ に対して

$$
T(X)=\mathfrak S P_X+\sum_{\substack{Q<k\le 2X\\k\ {\rm odd}}}a_k E_k+O_A(X/L^A). \tag{1}
$$

適用を確認しておく。通常のBV定理が、C2の (IV.2) で必要な共通部分区間での素数指示の分布を与える。Vaughan の恒等式で左端を $\Lambda(n)/\log n$ とし、左端が合成素数冪の場合は $O(\sqrt X\log X)$ で除く。小さい $d$ または $c$ の主項は (IV.3) の $\mathfrak S P_X$。奇数の $dc\le Q$ は (IV.4) で消える。大きい $dc$ も中心化できる理由は、任意の $Q\le K\le 2X$ で $\sum_{k\le K,\ {\rm odd}}a_k/\phi(k)=O_A(L^{-A})$ となることにある。

実際 $c=\ell^j$ は奇素数冪で、$K/c>Y$ のとき、$\phi(c)\sum_{Y<d\le K/c,\,d\ {\rm odd}}\mu(d)/\phi(dc)$ は
$$
M_\ell(K/c)-M_\ell(Y)-\ell^{-1}\{M_\ell(K/(c\ell))-M_\ell(Y/\ell)\},\quad
M_\ell(t)=\sum_{d\le t,\,(d,2\ell)=1}\frac{\mu(d)}{\phi(d)} .
$$
$M_\ell$ は一様有界で、$t\ge2$ で任意固定逆対数冪まで減衰する（C2-IV §3 と第三巡 §1 の Euler 積）。$\ell\le\sqrt Y$ なら四引数とも $\ge\sqrt Y$、それ以外は $\ell^{-1}\le Y^{-1/2}$ を使う。$\sum_{c\le K}\Lambda(c)/\phi(c)\ll L$ を吸収する。この計算は $K$ に対する素数分布定理を必要としない。従って $Q,2X$ の差にも使える。$P_X\sim X/L^2$ なので (1) の主項を $U$ で割った極限は1である。[C2第四巡 §3](https://github.com/tara-sooo/A166944-Lean/blob/7a0d17e222b29da9e05bc52cacd9f8d754b25cef/research/twin-prime-round-two/c2-buchstab-vaughan/round-four.md)・[第三巡の無条件 Type I 計算](https://github.com/tara-sooo/A166944-Lean/blob/748dbf1840d5905837550f075e3246d077936ba0/research/twin-prime-round-three/derivations.md)

### 1.2　平方自由で合成の法だけが残る

$c>V_0$ が真の素数冪 $\ell^j,\ j\ge2$ の項、または $c=\ell>V_0$ で $\ell\mid d$ の項は、(1) の実項と中心化項の双方で $O(X^{1-\xi})$ になる。ここで $\xi>0$ は固定できる。実項は各 $n\le2X$ の約数重複を $O_\epsilon(X^\epsilon)$ とし、$c\mid n$ の個数を $2X/c$、$\ell^2\mid n$ の個数を $2X/\ell^2$ で抑える。$\sum_{\ell^j>V_0,\,j\ge2,\,\ell^j\le2X}\ell^{-j}\ll L^2 V_0^{-1/2}$ は平方根以下の底では最初の該当冪からの幾何級数、平方根より大きい底では二乗逆数和から従う（ここでの平方根は $\sqrt{V_0}$）。中心化項には $\phi(cd)\ge\phi(c)\phi(d)$、$\sum_{d\le 2X}1/\phi(d)\ll L$ を使う。重なり $\ell\mid d$ では $k$ が $\ell^2$ の倍数であることも使う。よって残す係数は、奇数平方自由の $k$ 上で厳密に

$$
a_k=-\mu(k)\sum_{\substack{\ell\mid k,\ \ell\ {\rm prime}\\
                   V_0<\ell<k/Y}}\log\ell . \tag{2}
$$

素数 $k$ ではこの係数はゼロになる。$k$ の因数の奇偶と実素数の同じ剰余類のずれが残る。確認用に $\Lambda(n)=-\sum_{k\mid n}\mu(k)\log k$ だけを使うと、$X<k\le2X$ の素数法で実部分に $T(X)$ 自身が丸ごと再登場する。この自己参照を除いて実合成数上で解析できる点が (2) を選ぶ理由である。

### 1.3　Maynard の絶対値付き分布を使える集合

正の固定余裕 $\rho$ を取る。法 $k$ が整数の積 $k=k_1k_2$ と書け、$s_i=\log k_i/L$ が
$$
s_1+2s_2\le1-\rho,\quad 12s_1+7s_2\le4-\rho,\quad
20s_1+19s_2\le10-\rho                                           \tag{3}
$$
を満たすとき、この集合を $\mathcal G_\rho$ とする。全ての奇数法について
$$
\sum_{k\in\mathcal G_\rho,\ Q<k\le2X}|a_k E_k|\ll_{\rho,A}X/L^A .\tag{4}
$$
Maynard, *Primes in arithmetic progressions to large moduli I*, Theorem 1.1 は固定剰余 $a$ で二因子それぞれの上限までの絶対誤差を**二重に**合算する。本件は $a=2$、両因子は奇数。各因子を二進箱に分け、(3) の余裕で箱上端による定数倍と $100\varepsilon$ を吸収する。法の複数表示は絶対値の上界に入る。共通端点 $t\in[X+2,2X+2]$ で同じ指数余裕があり、部分和分で $1/\log(t-2)$ を戻す。先に各共通端点で誤差の和を評価し、それから積分する。$|a_k|\le L+O(1)$ と箱数は任意逆対数冪の精度で吸収できる。[Maynard の原論文 Theorem 1.1](https://arxiv.org/pdf/2006.06572)・[出版版](https://doi.org/10.1090/memo/1542)

例えば $\rho=1/100$ とし、$s_1\in[.058,.060],\ s_2\in[.446,.450]$ と取る。最悪端で三つの左辺は $.96,3.87,9.75$。積の指数は $.504$ から $.510$。両因子を異なる素数とすれば (2) は $-\log k_1$ であり、この長方形には実際に非零係数がある。法全体に一律 $.51$ の分布水準を仮定する必要はない。

さらに $2X/3<k\le X$ の奇数法では $n\in I$ に奇数倍 $n=kr$ が存在しない。$E_k=-P_X/\phi(k)$ で、§1.1 の係数和を両端で引けば**この帯の総和**も $O_A(X/L^A)$。平方因子をもつ法の除去誤差は §1.2 に含む。十分大きな $X$ で (3) の集合とは交わらない（例えば一番目と二番目の制約だけでも $s_1+s_2<1$ に固定余裕がある）。

以上から、(1) の和を $Q<k\le2X$ のうち、奇数平方自由合成、(3) 外、かつ $(2X/3,X]$ 外に限定できる。この残りを $\mathcal D$ と書く。全域の $\limsup\mathcal D/U>-1$ は $\limsup T/U>0$ と同値であり、証明すべき段階はこの不等式に**新しい片側評価を供給すること**である。実主項で $\mathfrak S P_X+\mathcal D\ge\eta X/L^j$ がある固定 $j,\eta>0$ と非有界列で成り立てば、(1) で $A>j$ を選べる。こうした条件はいずれも単なる無限性より多くの双子を要求する。

### 1.4　終端の実半素数帯で負の費用を計上する

$X<k=qr\le2X$、$q,r$ は素数で $.30<\log q/L\le.31$ とする。$q<r$、(2) は $-\log k$、$n=kr'$ は $r'=1$ だけ。ここで
$$
\mathcal D_{\rm cell}
=-\#\{X<qr\le 2X,\ X^{.30}<q\le X^{.31},\ qr+2\ {\rm prime}\}
 +P_X\sum_{k\ {\rm in\ cell}}\frac{\log k}{\phi(k)} .             \tag{5}
$$
未シフト二素数積の半水準分布と一次元上界篩で第一項の個数は $(4J+o(1))U$ 以下。ここでは被篩数 $k+2$ に対し剰余 $k\equiv-2$ を使う。二素数積のBV証明はこの固定単元にも適用できる。局所密度 $1/(\ell-1)$、$X^{1/4}$ まで篩えば全ての実素数を含み、篩水準と篩限の対数比が2に近づく上界線形篩の係数は4。積を因子箱で分ける手順と端の誤差は [第二巡V §1,3](https://github.com/tara-sooo/A166944-Lean/blob/46fcce1d0e15fb03d2aa618b9beb7668557b6229/research/twin-prime-round-two-V-audit/README.md) による。ここで $J=\int_{.30}^{.31}dt/[t(1-t)]=\log(217/207)$。第二項の係数は $(\log2)J+o(1)$。実際 $\phi(qr)/(qr)=1+O(X^{-.30})$、$\log(qr)=L+O(1)$、内側の素数逆数和は $r\in(X/q,2X/q]$ で一様に $(\log2+o(1))/((1-t)L)$。素数定理と部分和分を $q$ にも適用する。

従って $\mathcal D_{\rm cell}/U\ge-(4-\log2/\mathfrak S)J-o(1)$。$\mathfrak S\le3/2$（素数3の因子）と $\log 2>2/3$ より費用は $(32/9)J<17/100$。最後の不等式は $\log(1+10/207)$ の三項上界で有理確認できる。補集合 $\mathcal D_*=\mathcal D-\mathcal D_{\rm cell}$ に対する $\limsup\mathcal D_*/U>-.83$ は十分。これは**一つの帯だけ**の費用計上であり、補集合の符号は未評価。補因子 $r'=1,3,5,\ldots$ を固定して $n=r'k$ とし、$r'k+2$ を実素数に保つことで同種の切替ができる。$r'$ を増大させる場合は使う定理の剰余・係数依存と誤差を足し戻す必要がある。

## 2　四つ以上の小素因数に残る符号

この節では左端 $p\in I$ を実素数とし、$m=p+2$、$D=X^{1/4}$、$z=X^{.249}$、$\alpha=3/11$ とする。$A_D(m)=\mu^2(m)\sum_{d\mid m}\mu(d)(\log(D/d))_+$、$s=\#\{\ell\mid m:\ell\le z,\ell\ {\rm prime}\}$、$P_2$ は相異なる素因数の無順序対のうち積が $z$ 以下の数、$B=1-s+P_2$。active は厳密に $D$ 未満の素因数。$B_i$ は $P^-(m)>X^\alpha$ の平方自由な $i$ 因子型の個数、$M=B_2/2-3(T+B_3)/2$。V4.2 の低最小因子の全符号和の許容誤差を $.001LU$ として、先に固定 $\delta<1/8$ を選ぶ。

V4.4 は $T/U\ge v_0-J_4/(LU)-M/(2U)-o(1)$ を与える。$v_0=118016906320871536166946543187/389276785363857408000000000000$。$J_4$ は $m$ 平方自由、$s\ge2$、active が四つ以上、$q=P^-(m)>X^\delta$ での $BA_D$ の実符号和。$q>X^{1/8}$ では二素因数の積は $X^{1/4}>z$ なので、**この母集団に限り** $B=1-s$。U1-IV の型別評価のうち active 三個の二行は V の定数に支払い済みである。残る四行の正費用は
$$
c_{4H}=\frac1{15}+\frac{13}{10800}+\frac2{405}+\frac1{75600}
       =\frac{4129}{56700}.
$$
同じ高域の実負部 $N_H^{(4)}=\sum[-BA_D]_+$ を戻す。$K$ は $J_4$ のうち $X^\delta<q\le X^{1/8}$ の符号和とする。従って
$$
\frac{T}{U}\ \ge\ v_0-c_{4H}
       -\frac{K-N_H^{(4)}}{LU}-\frac{M}{2U}-o(1),\qquad
v_0-c_{4H}=.2303477793528\ldots .                              \tag{6}
$$
よって右の共同統計 $(K-N_H^{(4)})/(LU)+M/(2U)$ の下極限 $<.23$ で十分。閾値を .30 から単に下げたわけではない。正費用を支払って $K$ を中間最小因子に限定し、高域の負部を捨てずに残した。C1 の $\beta=.24$ の .49 は元の単一標識での別の十分条件である。[U1 第四巡 §3](https://github.com/tara-sooo/A166944-Lean/blob/c212d777af0a9ab3698aea11fad69c6b021a554b/research/u1-signed-divisor-dispersion/round-four.md)・[V 第四巡 §2](https://github.com/tara-sooo/A166944-Lean/blob/518cda79a07a96d086bec5ec9fa4df26e469a24b/research/twin-prime-round-four-V-audit/README.md)

**四個ちょうどの積分の端。** 対数指数 $0<a\le b\le c\le d<\theta=1/4$ とし、$F(t)=t_+$、$H(t)=F(t)-F(t-a)-F(t-b)+F(t-a-b)$ とする。$0\le H\le a$ なので、四因子の $A_D/L=H(\theta)-H(\theta-c)-H(\theta-d)+H(\theta-c-d)$ の絶対値は $2a$ 以下。四つの active だけでは積が $X$ 未満になるので、$m>X$ の行には少なくとも一つ外部因子がある。$\int_{0<a<b<c<d<\theta} a\,da\,db\,dc\,dd/(abcd)=\theta$ で、四個の素数密度に対する小因子端は可積分。四個のとき $|B|$ も絶対定数以下で、外部因子の指数は $\theta$ 以上。これで V の型別篩積分を四個まで拡張する際に、$\delta\downarrow0$ で一律に発散するという障害は除ける。実素数上の積分定数と、五個以上の符号付き補集合は研究課題である。

## 3　密度を要求しない経路で、時計が飛び越す点を数える

閾値 $w$ の最初の rough 中心を $M_{\rm rec}(w)=\min\{x\in6\mathbb Z_{>0}:P^-(x-1),P^-(x+1)>w\}$ とする。$M_{\rm rec}(w)$ より前は全被覆である。$I_H\subset[X,2X]$、長さ $H\ge X/L^K$（固定 $K$）をそのような区間とし、$w\le X^{.345}$。U2-IV は、各向き $e=\pm1$ に対して
$$
x+e=qr,\quad x-e=uv,\quad X^{.251}<u\le w/L^C,\quad
X^{.345}<q\le X^{.498},\quad u<q<r<v
$$
を満たす相異なる実素数四つをもつ中心を $> \mathfrak S H/(50L^2)$ 個強制する。$C>0$ は固定。V の $>3\mathfrak S H/(50L^2)$ は $w\le X^{1/3}$ の別の指数帯で、二つを加算しない。[U2 第四巡 §1–4](https://github.com/tara-sooo/A166944-Lean/blob/c1eb6e71e86fce7b6aa01eff119c67f093d0b96c/research/u2-mellin-weighted-overlap/round-four.md)・[V 第四巡 §3](https://github.com/tara-sooo/A166944-Lean/blob/518cda79a07a96d086bec5ec9fa4df26e469a24b/research/twin-prime-round-four-V-audit/README.md)

**短い区間への移送。** $h=X^\lambda,\ 0<\lambda<1$ を固定する。$I_H$ を長さ $[h,2h]$ の区間に分割し、端で長さ $O(h)$ を捨ててよい。それぞれの向きについて、$\gg_\lambda H/h$ 個の区間は $\gg_\lambda h/L^2$ の強制点を含む。証明は平均と一様上界による。どの小区間でも、これらの中心は $x-1,x+1$ がともに $z=h^\nu$-rough である。$0<\nu<\min(.251/\lambda,1/100)$ を固定。次元2の上界篩を長さ $2h$ の実整数上で用いると個数は $\ll_\lambda h/L^2$。実際、素数 $\ell>3$ ごとに除く類は二つ、平方自由 $d$ で端数は $O(2^{\omega(d)})$、$d\le h^{1/2}$ の重み付き端数総和は $O(h^{1/2}\log^{O(1)} h)$。主項は $O(h/\log^2 z)$。全区間の合計に U2 の下界を入れて小数の重い区間だけで供給を支えられないことが従う。固定の向きごとの主張で、両向きが同じ短区間に多いとは限らない。任意に指定した一つの多項式短区間にも移せない。[Ford, Sieve methods](https://ford126.web.illinois.edu/sieve2023.pdf)

**実経路との接続。** 初回後の上限を前記録 $R=w$ に下げ、実際にゼロへ至る G の経路を使う。$\lambda>.345$ とすれば、一歩 $\le w-1=o(h)$。経路が横断する $I_H$ を選ぶと、空間の切り口を初めて越す実着地点で長さ $[h,2h]$ に区切れる（例えば刻み $3h/2$、端の $O(h)$ を除く）。従って上の多点供給は実経路の横断した多数の区間にも成り立つ。区間内部で中心を**踏む**か、跳躍の両端の間に**飛び越す**かは区別する。

- 踏んだ強制中心で上限 $w$ に適格な素因数は $u$ だけ。実時計の位相にかかわらず次の変位は $u-1$。
- 奇素数 $\ell\ge5$ の跳躍の始点を $A$、割る側を $\sigma=\pm1$（$\ell\mid A+\sigma$）とすると、偶数 $A\equiv\ell-\sigma\pmod{2\ell}$、着点は $A-\ell+1$。内部の偶数の剰余は $\sigma=+1$ で $2,4,\ldots,\ell-3$、$\sigma=-1$ で $4,6,\ldots,\ell-1$。強制中心では $x\equiv u+e\bmod 2u$。よって **$e=+1$ の点は自身の $u$ の跳躍で飛び越せない**。$e=-1$ で自身の $u$ が飛び越せるのは $A=x+2,\ \sigma=-1$ の場合だけ。
- 経路の各跳躍に半開区間 $(A-\ell+1,A]$ を割り当てれば、通過した全強制中心が一度ずつ計上される。次は $e=+1$ で、違うラベル $\ell\ne u$ の実勝者が飛び越せる点数を、同じ区間・同じ経路で上から数える。合同条件に始点の最早発火時刻・同着規則も課す。$R$ 上限の式を元の $p=m(M_{\rm rec}(R))$ 上限の経路に重ねない。[G 第四巡 §1–4](https://github.com/tara-sooo/A166944-Lean/blob/66d19f0dc9f57a7e476e61f43a94ac9c8abf63a7/research/g-cofactor-hall/round-four.md)

強制点の訪問・他ラベルの飛越しの総容量に矛盾はまだ得られていない。非双子記録があるときだけ生じる全被覆、位置 $M_{\rm rec}(w)\ll_\epsilon w^{16/5+\epsilon}$ と $p^2\le M_{\rm rec}(w)+1$、実際のゼロ終点を残して攻める。局所の遅い連鎖だけなら G は任意長の合法例を構成しており、終点が正で位置も極端に大きい。より平方根に近い $w>X^{.345}$ の記録には U2-IV §5 の片側が実素数の母集団・従来の直接ゼロを残す。無限に一組を得る経路は、解析の $T\gg U$ と独立に存続する。

