# 素数積の平均分布と、三因子だけが混入する判定

2026年12月3日（日本時間）。以下は今回の紙上導出です。六担当の固定ノートは [研究計画](README.md) の資料表にあります。

## 1　対象

$I=(X,2X]$, $L=\log X$, $\mathfrak S_2=2\prod_{\ell>2}(1-(\ell-1)^{-2})$, $U=\mathfrak S_2 X/L^2$ とします。$p\in I$ は実素数です。$\alpha\in[3/11,1/3)$ を固定し、$p+2$ が平方自由で最小素因数 $P^-(p+2)>X^\alpha$ のとき、型を素数、異なる二素数の積、異なる三素数の積に分けます。個数を $T,B_2(\alpha),B_3(\alpha)$ と書きます。全ての双子は全ての切断で残るので $T$ は $\alpha$ に依存しません。大きい $X$ では四因子はあり得ません。$A_\alpha=T+B_2+B_3$ とします。

$$
J_2(\alpha)=\int_\alpha^{1/2}\frac{dt}{t(1-t)},\qquad
J_3(\alpha)=\int_\alpha^{1/3}\int_t^{(1-t)/2}
   \frac{du\,dt}{tu(1-t-u)} .
$$

順序は $q<r<s$ で、三因子を一回ずつ数えます。シフト前の素数積 $m\in I+2$ の個数は、C1 §3 の素数定理と部分和分により各 $(J_k(\alpha)+o(1))X/L$。以下の $o(1)$ は固定 $\alpha$ に対するものです。

## 2　C1 の上界から GRH を外す

**素数積の分布。** $k=2,3$ とし、各素因子が固定正冪以上で、上の順序・区間・粗性を満たす未シフト積の集合を $\mathcal B$ とします。任意の固定 $H>0$ に対し、ある $B(H)$ で $Q=\sqrt X/L^{B(H)}$ とすれば
$$
\sum_{\substack{d\le Q\\ d\ {\rm odd}}}
\left|\#\{m\in\mathcal B:m\equiv2\bmod d\}
-\frac{|\mathcal B|}{\phi(d)}\right|\ll_H X/L^H .\tag{1}
$$
同じ評価は二素数の小因子を固定指数帯に制限した場合にも成立します。以下は固定した剰余 $2$ についての直接証明です。既知の素数積に対する Bombieri–Vinogradov 型定理とも整合します。[Bombieri–Friedlander–Iwaniec, Theorem 0(b)](https://archive.ymsc.tsinghua.edu.cn/pacm_download/117/6385-11511_2006_Article_BF02399204.pdf)・[Bounded gaps between products of distinct primes, §3](https://doi.org/10.1007/s40993-017-0089-3)

一つの直積箱で素数一つの数列を $a_j$、残りの一つまたは二つの素数積を $b_j$ とします。支持の尺度を $M,N$ とすると $MN\asymp X$, $M,N\in[X^c,CX^{1-c}]$（ある固定 $c>0$）。各整数の重複度は高々 $2$ なので $\|a\|_2\ll\sqrt M$, $\|b\|_2\ll\sqrt N$。指標直交性の非主項を導手 $r>1$ と $d=rs$ に分けます。誘導指標に伴う $\mathbf1_{(j,s)=1}$ は両方の係数に残します。$\phi(rs)\ge\phi(r)\phi(s)$、$\sum_{s\le Q}1/\phi(s)\ll L$ です。

固定 $s$、$R<r\le2R$ の原始指標について、二つの指標和の積に Cauchy–Schwarz と乗法的大篩を適用します。$1/\phi(s)$ を外に残した上界は
$$
\ll R^{-1}\sqrt{(R^2+M)(R^2+N)MN}
\ll \sqrt X R+\sqrt{XM}+\sqrt{XN}+X/R .\tag{2}
$$
大篩の重み $r/\phi(r)$ から $1/R$ が出ます。$L^K<r\le Q/s$ では $K,B$ を十分大きく取れば、導手の二進区間と $s$ を合計しても任意の固定逆対数冪を取れます。$1<r\le L^K$ では、素数一つの列の非主指標和に Siegel–Walfisz を両端で適用し $O_{K,A}(M/L^A)$ とします。$(j,s)=1$ を課して失う素数は $O(\log(2s))$ 個。残りの因子は $O(N)$、小導手・指標の合計は対数冪なので同じ結論です。導手 1 の主項は互いに素な積の個数です。これを $|\mathcal B|$ に戻す誤差は全法で $\ll XL\sum_{\ell\gg X^c}\ell^{-2}$。実際、$\ell\mid d$ を固定すると除外される積は $O(X/\ell)$、$\sum_{d\le Q:\ell\mid d}1/\phi(d)\ll L/(\ell-1)$ です。[乗法的大篩、定理16.2](https://kskedlaya.org/ant/chap-largesieve2.html)

箱の端も (1) の精度で処理できます。全域では因子のラベルを付けてから $k!$ で割り、等しい因子を除きます。小因子の区間制限は、下側閾値を変えた二つの粗性集合の差でも処理できます。因子の端点に合わせ、倍率 $1+L^{-F}$ の格子を使います。積の端をまたぐ箱からの余分な整数は $O(X/L^F+1)$ 個、重複因子のある積は $O(X^{1-c}+\sqrt X)$ 個で、一整数のラベル数は高々 $k!$。誤差集合 $\mathcal E$ の実剰余による過剰寄与は $\ll_k\sum_{m\in\mathcal E}\tau(m-2)\ll_k (|\mathcal E| X L^{O(1)})^{1/2}$、主項側の過剰寄与は $\ll|\mathcal E|L$。固定 $H$ ごとに先に $F$ を選び、箱数 $L^{O_k(F+1)}$ を決めた後に $K,B$ と Siegel–Walfisz の精度を選びます。これで端数を含め (1) が成立します。

**実素数条件を課した上界。** (1) を奇数法上の上界線形篩に入れます。$v=\sqrt Q$, $s_{\rm sieve}=2$, $F(2)=e^\gamma$ とし、密度 $g(\ell)=1/(\ell-1)$ の積は $(\mathfrak S_2 e^{-\gamma}+o(1))/\log v$。$m-2$ が素数ならこの篩を通るので
$$
B_k(\alpha)\le(4J_k(\alpha)+o(1))U,\quad k=2,3.\tag{3}
$$
この方法は C1 が GRH で出した上界係数を無条件で与えます。別途、C1 §2 の一変数の切替後の法 $sW$ も、$s\ll X^{5/11}$, $W=(\log X)^{O(1)}$ なので通常の素数に対する BV の範囲です。固定 $W$ で $s\mapsto sW$ は単射、$W$ 個以下の剰余類の合算は対数冪損です。GRH の法別べき誤差を主張する必要はなく、合計 $O_H(X/L^H)$ で主項計算には足ります。実素数 $sa-2$ と $a$ の因子型の共分散はどちらの適用にも残ります。

$\alpha_0=3/11$ では、C1 §4 の無条件下界は $\liminf A_{\alpha_0}/U\ge a_0=(7/2)\log(23/21)$。これは $4/7$ 未満の well-factorable 水準と下界線形篩から従います。従って
$$
\liminf (T+B_2(\alpha_0))/U\ \ge a_0-4J_3(\alpha_0)
  =0.0135954\ldots .\tag{4}
$$
Chen 型供給はもともと無条件です。ここで無条件化したのは C1 の特定の明示係数と、そこに至る三因子上界です。既知の最良定数の比較はしていません。[Lichtman, 定理2.2・2.10](https://arxiv.org/pdf/2109.02851)・[Green–Tao, 定理6.1・脚注3](https://www.numdam.org/article/JTNB_2006__18_1_147_0.pdf)

一例として、$\alpha_1=273/1000$ に粗性を上げると、(4) から失うのは小因子が $(X^{\alpha_0},X^{\alpha_1}]$ に入る二因子型だけです。(3) をこの帯に適用した係数上界は $4\int_{\alpha_0}^{\alpha_1}dt/[t(1-t)]=4\log(728/727)<4/727$。C1 の有理下界 $a_0-4J_3(\alpha_0)>0.01019$ だけでも $\liminf (T+B_2(\alpha_1))/U>0.00468$ が従います。この連続性を $\alpha=0.32$ まで外挿できる下界はまだありません。

## 3　奇数個の素因数を持つ候補を数える

平方自由で最小素因数が $X^\alpha$ を超え、$\lambda(m)=(-1)^{\Omega(m)}=-1$ となる整数の指示を $W_\alpha(m)$ とします。$\Omega$ は重複込みの素因数の個数です。実素数 $p\in I$ に対して
$$
H_\alpha=\sum_{p\in I}W_\alpha(p+2)=T+B_3(\alpha)
     =\tfrac12(A_\alpha-K_\alpha),\qquad
K_\alpha=\sum_{p\ {\rm counted\ in}\ A_\alpha}\lambda(p+2).\tag{5}
$$
二因子型は係数ゼロです。$\alpha=1/3-\varepsilon$ では $J_3$ の積分領域の面積が $3\varepsilon^2/4$、被積分関数は $1/\alpha^3$ 以下。従って
$$
\limsup B_3/U\le 4J_3(\alpha)\le 3\varepsilon^2/\alpha^3,\qquad
4J_3(1/3-\varepsilon)=81\varepsilon^2+O(\varepsilon^3).\tag{6}
$$
展開は $X\to\infty$ の後の $\varepsilon\downarrow0$ で、動く粗性についての一様評価は用いません。例えば $\alpha=8/25=0.32$ なら右辺は厳密に $25/1536$。この同じ母集団で $\limsup H_{8/25}/U>25/1536$ なら (3) と (5) から双子が非有界に得られます。固定した正の余裕があれば、その区間列上では $T\gg U$ まで従います。実際の $4J_3$ を使えば判定は少し緩みます。この選択は検査用で、最適指数という主張はありません。Chen の供給は $T+B_2$ であり、(5) に必要な $T+B_3$ の下界はそこからは出ません。

## 4　既評価の項と、符号が残る一項

$D=\sqrt X\exp(-\sqrt L)$、$P(n)=\mathbf1_{\mathbb P}(n)\log n$、$L_y(n)=\sum_{d\mid n,d\le y}\mu(d)\log(y/d)$、$A_D(n)=\mu^2(n)L_D(n)$、$G_D(n)=\mu(n)L_{n/D}(n)$。V が再証明した恒等式は $P=A_D-G_D$ です。次の比較は無条件です。$N_W=\sum_{m\in I+2}W_\alpha(m)$、$N_P=\#\{m\in I+2:m\text{ は素数}\}$。
$$
\sum_{n\in I}A_D(n)W_\alpha(n+2)
 =\frac{N_W}{N_P}\sum_{n\in I} A_D(n)\mathbf1_{\mathbb P}(n+2)
      +O_{\alpha,H}(X/L^H),\qquad N_W/N_P=1+J_3(\alpha)+o(1).\tag{7}
$$
証明では $\mu^2(n)$ を $\sum_{u\le L^B,u^2\mid n}\mu(u)$ に切ります。V §2 の平方因子の台の見積りと約数モーメントにより、両方の有界な対象で誤差を $O_H(X/L^H)$ にできます。$[d,u^2]\mid n$ を法にまとめると各係数は $\ll L\sum_{u\le L^B}\tau(u^2)$、最大法は $DL^{2B}<\sqrt X/L^C$（任意固定 $C$）。偶数法は両方で寄与ゼロ。奇数法には (1) と素数の BV を使えます。$W_\alpha$ は未シフトの素数列と三素数積列の直和であり、実剰余 $2$ で両者の基準量は各列の個数を $\phi([d,u^2])$ で割ったものです。従って差の主項は消えます。V §2 の一様部分区間版を部分和分すると、右辺の素数和は $(\mathfrak S_2+o(1))X/L$ です。$N_W/N_P$ の $o(1)$ を V の任意逆対数冪の誤差と取り違えないようにします。

ここで $R_\alpha=\sum_{n\in I}G_D(n)W_\alpha(n+2)$。実素数の重みは $\log p=L+O(1)$、$H_\alpha=O(U)$ は (3) と双子の古典的二次元上界篩から従います。よって (5),(7) から
$$
\frac{T}{U}=1+J_3(\alpha)-\frac{R_\alpha}{LU}
                         -\frac{B_3(\alpha)}{U}+o(1).\tag{8}
$$
例えば $\liminf R_\alpha/(LU)<1-3J_3(\alpha)$ が得られれば (3) と合わせて十分です。$R_\alpha$ の符号改善は未証明です。$\alpha$ を変えた差には $T$ が残らず、三因子部分だけを詳しく評価しても $T$ の下界は出ません。$W_\alpha$ を再び素数と三因子に分け、両方の符号を個別に評価する方法では、前者に元の固定差の難所がそのまま戻ります。

分散の新しい実験対象は
$$
R_\alpha=\sum_{\substack{X<da\le2X\\ a>D}}\mu(a)\mu^2(da)
            \log(a/D)\,W_\alpha(da+2).\tag{9}
$$
例えば $X^{1/5}<d<X^{1/4}$ に限り、$da+2$ 上の粗性・因子数の奇偶を保持して $d$ について集約し、小因子を最小順に露出するか、同じ $a$ の符号を保つ片側評価を試します。ここで $e\in(X^{1/5},X^{1/4}]$ が $da+2$ を割ることは $W_\alpha=1$ と両立しません。U1 の元の二軸箱は丸ごと外れ、その絶対値下界もそこでの仮想的な節約も移せません。この配置で新たに生じる交差項または全域収支への実数値での節約を示すことが次の課題です。(7) は位置を特定する比較であり、(9) の評価ではありません。
