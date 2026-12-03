# C2 第三巡 — 共通符号重み、最小因子の低域除去、合同付き Type II 帯

2026-12-03 JST。第二巡の同じ枝を継続。開始 HEAD 06a710beb13dee3f79091122353946a21114bb66。第三巡計画 748dbf1840d5905837550f075e3246d077936ba0。条件付き双子素数証明は未達。新しい低域除去は無条件（BV、PNT、基本補題、V の混合主項）。局在反結合との比較に GRH の一変数 Möbius 和を使用。許可五仮定の追加・強化なし。以下は紙上導出と有限監査。

## 0. 固定入力と継承した定数
- [第三巡 README](https://github.com/tara-sooo/A166944-Lean/blob/748dbf1840d5905837550f075e3246d077936ba0/research/twin-prime-round-three/README.md)、[導出 §§1,2,4](https://github.com/tara-sooo/A166944-Lean/blob/748dbf1840d5905837550f075e3246d077936ba0/research/twin-prime-round-three/derivations.md)。第三巡は共通重み M を主対象。
- [U1-II](https://github.com/tara-sooo/A166944-Lean/blob/53e8b3bc18628b15f21807c2e8a9439fe3c480e1/research/u1-signed-divisor-dispersion/round-two.md)：同一整数内の符号差分、重複法の divisor weight BV。
- [C1-II §§2–3](https://github.com/tara-sooo/A166944-Lean/blob/523e04cd6211294f66ed9c4dbf21f20f81058379/research/twin-prime-c1-factorable/README.md)：well-factorable bounds a0=(7/2)log(23/21), a1=10/3, b2≈3.406992645, b3≈.251515062。真のシフト素数上の二・三因子上界。下界篩の粗整数供給を prime supply と混同しない。
- [V-II §§1–2](https://github.com/tara-sooo/A166944-Lean/blob/46fcce1d0e15fb03d2aa618b9beb7668557b6229/research/twin-prime-round-two-V-audit/README.md)：product BV、実未シフト個数 N_w による共通部分区間の主項、平方因子処理。
- [第二巡 C2](https://github.com/tara-sooo/A166944-Lean/blob/06a710beb13dee3f79091122353946a21114bb66/research/twin-prime-round-two/c2-buchstab-vaughan/README.md)：Vaughan と局在反結合、[XXXVII](https://github.com/tara-sooo/A166944-Lean/blob/b596e9099d45c19f9c5a1606404a0833396323b1/research/grh-prime-leaves/two-marked-residuals-and-weighted-sieve.md) の一変数 GRH μ AP と基本補題を継承。外部文献の新規検索・継承した定理の全面的再証明なし。

I=(X,2X], L=log X, U=S X/L², S=2 prod_{p>2}(1-1/(p-1)²)。右 m=n+2 の平方自由 X^(3/11)-rough 型の重み
    w(m)=w_M(m)= (1/2)1_{P2}-(3/2)(1_P+1_{P3}).
N_w=sum_{m∈I+2} w(m), N_abs=sum |w(m)|。両者は実未シフト個数。J2=log(8/3), J3=.07620144665...（積分定義は第三巡 §4）。
    J_M=J2/2-3(1+J3)/2=-1.12388754347...
    J_abs=J2/2+3(1+J3)/2=2.10471679648...
N_w=(J_M+o(1))X/L, N_abs=(J_abs+o(1))X/L。実 prime n 上の M=B2/2-3(T+B3)/2, A=T+B2+B3, 2T=A/2-M-2B3。C1-II の mcrit=a0/2-2b3=-.34382951227...、vcrit=mcrit-J_M=.78005803120...。固定正余裕で M/U<mcrit または V(w)/(LU)<vcrit なら十分。桁数は表示、証明は定義された積分係数。

## 1. 全残差を一つにし、切断 D を下げる
D=X^theta (0<theta<1/2 fixed; integer rounding harmless) とする。P(n)=1_prime log n, A_D(n)=mu²(n) sum_{d|n,d<=D} mu(d) log(D/d), G_D=A_D-P。第三巡 §1 の無条件 Type I 証明と V の混合主項の証明は、この D にも成立する：
    sum_I A_D(n)w(n+2)=S N_w+O_H(X/L^H).
理由: V の平方因子切断 k<=L^B、集約法 [d,k²]<=X^theta L^(2B) は半水準内。Euler 積の log 切断の尾は log D=theta L のため任意対数冪。部分区間 BV は共通端点で使う。Vaughan I1+I2 の主項も同じ S N_w なので
    R_D(w)+V(w)=O_H(X/L^H), R_D=sum_I G_D w.
prime powers are O(sqrt X L²); arbitrary H に吸収。したがって D は near-half に固定する必要がない。局所帯ではこの全和の等式を使わず、下で別に評価する。例 theta=1/4, gamma=1/5 を以後の低域除去に採用（theta+gamma<1/2）。最終 M/U=J_M-R_D/(LU)+o(1)。目標 R_D/(LU)>-vcrit（固定余裕）。

## 2. 新規: 左最小因子 <= X^delta の全寄与を任意小定数にする

y=X^delta, 0<delta<min(theta,gamma) sufficiently small, R_y(n)=1_{P^-(n)>y}（この記号は指示関数、残差 R_D と区別）。V_P(y)=prod_{2<p<=y}(1-1/(p-1))。E(s) は XXXVII の基本補題の相対誤差包絡 E(s)<<exp(-c s log s) for large s。delta fixed の後 X→∞。

**主張。** theta,gamma fixed, theta+gamma<1/2, 存在する絶対的/固定 theta,gamma 依存の C,c>0 により
    | sum_{n∈I, P^-(n)<=y} G_D(n) w(n+2) | / (LU)
      <= C J_abs [exp(-theta/(2delta)) + (theta/delta)^2 E(gamma/delta)] + o_delta(1).  (C2-III.1)
E の定数を数値的に固定していないので、特定の delta で誤差が小さいと数値断定しない。任意 eta>0 を先に与えれば、固定正の delta を十分小さく取り、limsup of this absolute normalized sum <=eta とできる。三つの右型を同じ符号重みのまま保持。個別の絶対項の和が小さいという主張ではない。

証明:
1. 高粗性上で A_D を評価。n は右 m odd から odd。squareful n with P^-(n)>y の個数 O(X/y+sqrt X)。|A_D|<=L tau(n)、平方因子を落とした際の重みも同じ。Cauchy と divisor moments により O_H(X/L^H) for fixed delta。n rough 上では d|n の全 d は y-rough。従って
    sum_{n∈I} R_y(n) A_D(n) w(n+2)
      = sum_{d<=D, odd, P^-(d)>y} mu(d) log(D/d) Q_d(w)+O_H(X/L^H),
Q_d(w)=sum_{n∈I,d|n} R_y(n) w(n+2)（Q_d の n は squarefree を課さない）。d=1 の rough は許す。
2. Q_d の各 nonnegative right component に odd small prime e<=X^gamma の上下基本補題。d と e は coprime by disjoint supports。実条件 n=d k, n+2=m≡2 mod de。右の素数指示または prime products への BV が適用される。主項 N_component V_P(y)/phi(d)。絶対誤差の加重総和は
    << E(gamma/delta) N_abs V_P(y) sum_{d<=D,y-rough} |mu(d)|log(D/d)/phi(d)
       +O_H(X/L^H).
分布誤差は de<=X^(theta+gamma) が半水準内、smooth/rough decomposition of modulus unique（一般に divisor weight を使っても V/U1 の BV が吸収）。共通区間なので modulus-dependent interval はない。signed w のため upper/lower を入れ替えるのではなく component ごとの誤差を N_abs で抑える。Mertens から sum |mu(d)|/phi(d)<=prod_{y<p<=D}(1+1/(p-1))<<theta/delta; V_P(y)<<1/(delta L)。よって normalized error <<J_abs (theta/delta)^2 E(gamma/delta)+o(1)。
3. 主要な符号付き d 和は
    C_y(D)=sum_{d<=D, odd, P^-(d)>y} mu(d) log(D/d)/phi(d).
Dirichlet series = H_y(s)/zeta(1+s), H_y(s)=H_0(s) prod_{3<=p<=y}(1-p^-s/(p-1))^-1、H_0 は第三巡 §1 の絶対収束積（H_0(0)=S）。よって H_y(0)=S/V_P(y)。H_y(s)=sum h_y(k) k^-s。
eta_y=1/log y (y large), eta_y<=1/4 とすれば
    sum_k |h_y(k)| k^eta_y << log y,
uniform y。H_0 の 1/4-moment は有限。除外 prime の係数ノルムの積は prod(1-p^eta_y/(p-1))^-1。p^eta_y<=e、比を eta_y=0 との積で比較すると log-ratio <<eta_y sum_{p<=y} log p/(p-1)<<1 (finite small primes individually, denominator uniformly positive for y large)。eta_y=0 の積は 1/V_P(y)<<log y。したがって
    V_P(y) sum_{k>sqrt D}|h_y(k)| << exp(-log D/(2 log y)).
4. U_*(v)=sum_{j<=v} mu(j)/j log(v/j)=1+O_A(log(2v)^-A) for v large, bounded for v>=1, zero for v<1（classical zero-free region; third round §2.1）。Convolution C_y(D)=sum_{k<=D} h_y(k) U_*(D/k)。k<=sqrt D の head は任意対数冪誤差×log y、tail は上の absolute moment bound。従って
    V_P(y) C_y(D)=S+O_H(L^-H)+O(exp(-theta/(2delta))).
特に H_y(0) の巨大な局所積は V_P(y) と相殺する。GRH を必要としない。delta fixed で指数項は定数であって o(1) と置換しない。
5. §1 の full A_D main から高粗性 A_D main を引く。低域 n は合成数（n>X>y）ゆえ P(n)=0, G_D=A_D。これで C2-III.1。Q_d の主項は N_w、誤差予算は N_abs。符号を保持する局所和である。

**動く cutoff の副結果。** y=exp(L/(log L)^2)（第二巡 hybrid の w0）では theta/(2delta)=theta(log L)^2/2, gamma/delta=gamma(log L)^2。両誤差は任意逆対数冪。squareful n の尾も y が任意 log power より大きいので divisor moments で同じ。Mertens と BV は同じ範囲で一様。従って低域全寄与 O_H(X/L^H) for every fixed H。同様、指定 H ごとに y=exp(L/(C_H log L)) で C_H を十分大きく選べる。第三巡 §2.1 の c log log X からの延長。n が左 prime であると仮定したわけではない。

**再設計した十分条件。** R_{>y}=sum_{P^-(n)>y} G_D(n) w(n+2)。任意 eta>0 に対し delta を選んで (C2-III.1)<=eta (limsup) とし、非有界列で
    limsup R_{>y}/(LU)> -vcrit + eta
を示せば条件付き双子素数無限性（厳密には eta に対して固定正余裕）。小さい最小因子の全帯を追わず、左の factor count<=floor((log(2X))/log y) の固定上限を持つ整数へ縮小。これは個別の寄与 R を全て小さくした主張ではなく、共通符号重みの低域を集約したもの。右 prime と right P2,P3 を独立の未知相関として解く必要なし。eta の選択次第で残る固定 exponent delta は非常に小さくなり得る。残余の正下界は未証明。

## 3. 新規: 実差2の正幅帯における共通 Type II とモデルとの差

Vaughan cutoffs Y=X^u, Z=X^v, 0<v<u<a<b<1/2, b+gamma'<1/2。a,b fixed sufficiently small compared to gamma' (e.g. fix a=b/2, u=a/2, v=a/4, gamma'=1/4, then choose b small)。左 min q=P^-(n)∈(X^a,X^b], n squarefree, n=q k with P^-(k)>q, q unique, n composite. 右 w_M unchanged. この帯では n の全 prime factors >Y>Z なので I1=log n, I2=0, Lambda(n)=0, pointwise II(n)=-log n. c=prime power, d の cutoffs は左 n のもの。右 m の最小因子とは混同しない。左 squareful を除いた帯は全 II に対しても無害：|II(n)|<=L tau(n)^2, q>X^a の square exceptions O(X^(1-a)+sqrt X), divisor moments により o(LU)。

B_q(w)=sum_{n∈I,P^-(n)=q} w(n+2)。q fixed and odd, q|n, all smaller primes forbidden. Apply the same product BV and fundamental lemma with e<=X^gamma', all e prime factors <q。実剰余 m≡2 mod qe, gcd(q,e)=1, q uniquely the largest factor of qe; no multiplicity from choice of q. For each component:
    sum_{X^a<q<=X^b} B_q(w)
      = N_w sum_q V_P(q^-)/(q-1)
        + O(E(gamma'/b) N_abs sum_q V_P(q^-)/(q-1)) + O_H(X/L^H).
V_P(q^-) excludes primes strictly less than q. Square exceptions cost o(U). Mertens and partial summation of prime counts give
    sum_q V_P(q^-)/(q-1)=(S exp(-EulerGamma)/L)(1/a-1/b)+o(1/L).
Therefore for the true common-weight Type II band:
    V_{a,b}/(LU) = c_ab + O(E(gamma'/b) e^-EulerGamma (1/a-1/b) J_abs) + o(1),
    c_ab= -J_M e^-EulerGamma (1/a-1/b)>0.                    (C2-III.2)
The signed count of right actual prime component is included throughout, not replaced by rough integer. Positive constant lower bound follows for sufficiently small fixed b since E→0. Normalized band is a real mixed statistic, though left prime never occurs there. For illustration a=.01,b=.02 gives central c_ab≈31.550866; we do NOT certify E at these sample exponents. General upper-bound error envelope epsilon_ab=C E(gamma'/b)e^-EulerGamma(1/a-1/b)J_abs with unspecified fixed C.

**Model comparison without extra congruence.** Second-round hybrid has w0=X^(1/(log L)^2), bins H_j∼X/L^10; in band q>w0 and m's factors>X^(3/11), all relevant original pairs were replaced. Model weight S_w0/H_j*(1-lambda(n)lambda(m)). For bin and q, A_{j,q}=# {n in bin: sf, min q}, C_{j,q}=sum lambda(n) on that set. Use one-variable fundamental lemma with q|n and all primes <q forbidden; A_{j,q}=H_j V(q^-)/q(1+O(E))+additive remainder. C_{j,q}=O(E H_j V(q^-)/q)+additive remainder via GRH μ of n/(qe) with coprimality. Here V(t)=prod_{p<t}(1-1/p) includes 2. Rounding total O(X^(b+gamma')polylog); signed GRH total O(X^((1+b+gamma')/2+eps)polylog), retain q^-1/2 e^-1/2 factors; square errors power-small. Hence total additive weighted remainder o(U) after multiplication by bounded bin ratios of right counts, polylog losses absorbed. For right component B_{j,k}, product formula S_w0/H_j (A_{j,q}-(-1)^k C_{j,q}) B_{j,k}; if k=1 prime, sign -1 as required. gcd deletion negligible since m's factors >X^(3/11), raw bad pairs O(X²/X^(3/11)+XL+X), times max bin weight O(L^10/X). S_w0 V(q^-)=V_P(q^-)(1+O(1/w0)); replacing q by q-1 costs power-small. Sum all bins. Model band satisfies SAME (C2-III.2), so true-model difference without extra congruence is O(epsilon_ab LU)+o(LU), not a strict sign. This is new comparison, no moving-form Elliott applied.

**Complement budget.** V=V_{a,b}+V_rest exactly (square exceptions negligible). Sufficient condition for V_total/(LU)<vcrit is V_rest/(LU)<vcrit-c_ab-epsilon_ab with fixed positive margin along an unbounded sequence. With illustrative exponents above, the central complement threshold is -30.77080796, not +.78005803. Positive Type II band must be offset elsewhere. Under the hybrid, V_total/(LU)=J2-J_M≈2.104716796 (second-round Type I preservation), so model remainder is J2-J_M-c_ab+O(epsilon_ab)+o(1). The common A_D residual in §2 may have tiny total on the same min-factor region, while Vaughan II on a sub-band has a large coefficient; the full identity does not identify these local residuals. Do not add their separate improvements. This favors the shortened R_{>y} route.

## 4. A genuine congruence-aware row distinguishes the previous hybrid, but not all T=0

Define on arbitrary pair measure x on left n,right m:
    C_ab(x)= -sum_{n,m} x_nm log(n) w(m) 1_{mu²(n)=1, q=P^-(n)∈(X^a,X^b]} 1_{m≡2 mod q}.
For actual shift x_{n,n+2}=1, the last indicator is automatic. C_ab(real)=V_{a,b}, so (C2-III.2) gives positive fixed lower bound in LU units when b small enough. For the old hybrid, all these left/right pairs are in replaced bins, and weight is O(1/H_j). For fixed left n the number of m in right bin with m≡2 mod q is <=H_j/q+1. Hence
    |C_ab(hybrid)| << L (X/X^a + L^10)=o(LU).
This is a strict real-model difference on a genuine positive-width band, with w_M and actual prime right component retained. It excludes the specific second-round model as soon as this extra row is imposed. It is a congruence constraint the model intentionally omitted; not a parity-correlation estimate of the prime-prime population. The band has no left primes. Restoring true pairs on that band cannot itself create twins. Whether one can restore all new congruence-aware rows while maintaining ALL prior moment envelopes is not proved. Do not claim this row plus old LP is infeasible, or all T=0 distributions eliminated. It identifies which arithmetic compatibility is missing and why matching only unconditioned band statistics does not suffice.

## 5. Scalar LP optimum and rational counterexample after M<0
Same C1-II interval bounds, asymptotic scaled T,B2,B3 nonnegative, A in [a0,a1], B3<=b3, B2<=b2, T+B2>=a0-b3. Under T=0,
    M=A/2-2B3 >=a0/2-2b3.
The bound is optimal for these scalar constraints: (T,B2,B3)=(0,a0-b3,b3) is feasible (a0>b3, B2 upper easily satisfied), at the endpoint. Rationals with strict margin approximate the minimum from above. These are only scalar rows, not all marked constraints. Explicit rational control
    (T,B2,B3)=(0,33/400,95/400), A=8/25, M=-63/200=-.315.
This meets all above scalar bounds, including Chen lower: a0<8/25 (log(1+t)<=t-t²/2+t³/3, t=2/21); b3>=144/605>95/400, since h3<=5/8 and t u v<=1/27, area=1/363; hence a0-b3<8/25-144/605<33/400. B2 upper b2>= (16/5)log(8/3) >33/400. Exact small LP exhibits negative M without twins; mcrit remains exact scalar threshold. Unlike prior full-label anti model, no claim that this triple extends to all marked rows. Needs a new actual mixed constraint to rule it out.

## 6. Finite verification and continuation
- round-three-audit.mjs / .json: three actual integer intervals X=2^16,2^18,2^20, exact integer exponents of prime logarithms in Vaughan II = -log n for 23,680 squarefree left composite band points; common signed weight, R partition, no local R+V identification. Toy exponents a=.12,b=.20,u=.08,v=.04 (finite checks; no asymptotic claim of small E), D=floor(X^1/4). For X=2^20: R_small/LU=-.2032686, R_band/LU=-.1678685, R_rest/LU=.4183175, R_total/LU=.0471805, Type II band/LU=1.1892439, actual M/U=-1.1000942. These finite values do not verify asymptotic C2-III.1/2. Low cuts 3,5,7,11,19,31 when <D also recorded.
- round-three-congruence-audit.mjs / .json: X=4096, bin H=512, w0=5, q∈(5,19], z=9. Scale numerator/8192 for doubled signed mass, exact ints. Actual band and congruence-aware row both -1064960; hybrid unconditioned -2058075, congruence-aware -216540, with 2204 of 19445 nonzero model atoms passing. Restoration of actual left-composite band creates zero twins. Actual interval has 70 twins; not an unbounded result. These are doubled unweighted signs (not logs), same compatibility test.
- All scripts dependency-free JS, same functions executed in V8 and saved as Node entry points. Run node round-three-audit.mjs and node round-three-congruence-audit.mjs. Node CLI itself not run here. New Lean/independent third-party analytic review/literature priority not claimed.

Resume: C2-III.1 gives arbitrary-small normalized contribution from the full left min<=X^delta sector at a fixed positive delta, and removes subpower sector to arbitrary log precision. Use common R_{>y} (not independent R and V) and target >-vcrit+eta. Need true signed high-min residual or another mixed constraint that also restricts the prime-side population. C2-III.2 and congruence row give a genuine localized model difference but no full prime-residual sign estimate; plain band difference does not yield a gain. The remaining joint arithmetic equation for min q left n=qk and m=n+2 of right specified factor type must be kept. GRH only on unshifted one-variable AP; Elliott/Chowla fixed form o(X) gives no X/L² rare-scale error; EP/Jacobsthal not applied to these forms. No strengthened assumptions. Conditional twin infinitude remains open.
