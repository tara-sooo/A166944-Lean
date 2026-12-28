# Round 37 — 自然重み付き平方根導体境界と、primitive実cylinder

実双子素数無限は未証明。各稿の真物理対象、外部定理入力、未証範囲を区別する。

## 1. 自然重み付き比較でも中間導体を除去

[weighted intermediate and low removal](weighted-intermediate-and-low-conductor-removal.md)：R36 branch-aware自然規格c_{d,e}での真W/√cに対して、実短AP DFTの正規化Parsevalを使い、tiny B_eの逆数を素朴に払う固定冪損を回避。R36の **V<f≤√(UV/S)/L^B** の全中間primitive成分除去を同じ自然weighted作用素かつd別圧縮で維持。元の真α・GRHの低導体grid energyも同じ規格で評価し、strict unbalanced triangle範囲では低f≤Vと中間域のgapもない。Weighted row/column macro上界が証明された固定冪S regimeに限定。全高導体の符号付き比較を証明したものではない。

[weighted complementary top moment](weighted-complementary-top-moment.md)：小余商b=q/fのblockにも自然weighted規格を移し、元の真e,d,n-dependent DFTを保持した符号付き残余の正確な式を記述。top b=2単独の作用素と全kept residualの作用素を区別し、character diagonalとphysical diagonalを混同しない。必要な残余energyは、per-factor dyad主項に対して逆対数冪J節約を得るには **U T_*/L^(1+2J)**（T_*はR36の自然Gram尺度）。ここまで到達できるが、その不等式自体は未証明。

## 2. 真primitive fragmentの局所cylinder

- [two-prime cylinder](PARITY_FRAGMENT_TWO_PRIME_CYLINDER.md)：同じ実determinant式内で他のm,m′,cofactorを固定した両prime slotsは独立でなく、一定の幅条件下でfragment sまで動かしても一意。独立prime-modelの同じχ再利用の第四モーメントはs^-2でありs^-4ではないことを明記。実aggregateに別の平均が必要。
- [primitive CRT cylinder](PARITY_PRIMITIVE_FRAGMENT_CRT_CYLINDER.md)：raw full maskを変えない真unit条件を入れた上で、primitive p²指標の符号付き局所平均が正確に1/p²となるfree integer z-cylinderを得た。同じ真m,m′、真両prime slots、固定t/mark labelsに対し Σ F_s(z)=Z/(Q_base s²)+O(2^ω(s))。小因子側の明示height条件内では本物のrelative s^-2saving。大α側や未固定多slot・arbitrary dampingを付した物理残余の比較ではない。

## 3. 古典的無条件の移動ラベル多重度

[classical uniform multiplicity](classical-uniform-multiplicity-amplification.md)：R36の古典的support amplificationをrandom thinning上篩と実比例log-heightの子孫帰納へ結合。Hughes・GRHや子孫独立性なしで、既存真t≤2 L^c, c<β*=0.6412…に対し、ある固定ζ>0について典型rootの実木内の出現数がL^ζ log L以上となる、一様逆対数冪失敗率を得た。全t同時保証はc<β*/(1+β*)、大部分tはc<β*。新規双子端点の供給と同一視しない。

前回: [Round 36](../round-36/README.md)。
