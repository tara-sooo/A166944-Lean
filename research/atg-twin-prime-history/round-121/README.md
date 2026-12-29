# Round 121　同じ隣接整数で、符号を調べる範囲を絞る

2026年12月30日。基点は [Round 120 の d571ba81](https://github.com/tara-sooo/A166944-Lean/commit/d571ba81950f5c5368e33c597000ebccb5547b01) です。[R117 の方針見直し](../round-117/R115-strategy-review-ja.md) に沿って、同じ整数の組と同じ重みの中で、どの部分にどれだけの上界を払えるかを調べました。今回は [R120 の非対称な重み](../round-120/asymmetric-semiprime-matching-and-largest-factor-removal.md) を固定しています。R117 の Chen 重みから得た定数は足していません。

**双子素数の無限性は未証です。** 今回の紙上の論証では、R120 の十分条件で使う $0.54$ を維持したまま、調べる対象を次の二通りに絞れます。どちらの和についても、$0.54$ 以下という評価そのものは残っています。

## どの和を調べるのか

$L=\log x$、$H=\Pi_2x/L$、$M=H/L$ とし、$\Pi_2$ は双子素数定数です。区間 $x/2\le n\le x-2$ の各組を $(m,y)=(n,n+2),(n+2,n)$ の両向きで数えます。$m$ が約数和を展開する側です。

$$
 U(m)=\sum_{\substack{d\ell k=m\\d>x^{.48},\ \ell>x^{.01}}}\mu(d)\Lambda(\ell),
 \qquad F(y)=A(y)-1_{\mathbb P}(y).
$$

$A(y)$ は $y=rs$ が異なる素数 $r<s$ の積で、$r>x^{.01}$ のときだけ非零です。$r\le x^{.48}$ では $\log r/\log y$、それより大きければ $1$ です。R120 の残りの和 $R$ は、素因数が重複込みで3個以上、最大素因数が $x^{.52}$ 以下の $m$ について $U(m)F(y)$ を足したものです。

1. **$R_{34}$** では、$m$ を平方自由に限り、すべての素因数を $(x^{1/3650},x^{.52}]$ に、個数を3〜34個に絞ります。相手側は変えません。
2. **$T_{34}$** では、さらに $m$ で $x^{.48}$ を超える素因数を高々1個とします。3因子のときは相手の半素数だけを残します。4〜34因子では相手の素数も半素数も残します。

両向きの合計について、次の誤差を得ます。

$$
 \limsup_{x\to\infty}\frac{|R-R_{34}|}{H}\le .001530210098,
 \qquad
 \limsup_{x\to\infty}\frac{R-T_{34}}{H}\le .009342710098 .
$$

二つ目の評価は片側だけです。$R_{34}\le.54H$ を任意に遠い区間で示せれば、その列の十分先で少なくとも $.005M$ 組の双子素数が得られます。$T_{34}\le.54H$ を示す場合は少なくとも $.0014M$ 組です。[条件・定数・残る差の一覧](ledger.md) に、元の恒等式からの導出と他の打ち切り位置も示しました。

## どこで小さくなるのか

| 部分 | 方法と限界 |
| --- | --- |
| [指定した小さい約数を持つ部分](short-divisors.md) | $1<b\le x^{36/3650}$ の平方自由な約数を指定すると、短い二つの和の主項が消えます。法の指数は $3649/7300<1/2$ です。$b=1$ にはこの消去が効きません。 |
| [小さい素因数が一つでもある部分](bands.md) | 約数の重複を含め、素数を大きい範囲から順に包除します。未処理の小さい素数に対する条件を正確に保つと、符号付き和の誤差は $0.000483H$ 未満に収まります。 |
| [35因子以上](fourier-tail.md) | 一つの $m$ の約数和をまとめてからフーリエ展開します。全素因数に共通する周波数で位相差の積が現れ、絶対値の総和を $0.001048H$ 未満に抑えられます。[47因子以上の別評価](degree-47.md) では最小の素因数で約数を対にします。 |
| [3因子と相手の素数](triples.md) | 上界を押し上げるのは大きな素因数が2個ある場合に限られます。その正の部分の上極限は $H$ 単位で $1/128$ 以下です。4因子以上で大きな素因数が2個あると寄与は消えます。 |

いずれも漸近的な評価です。$R_{34}/H$ 全体について今回の粗い符号付き上界は上極限で $9.25$ 未満にとどまり、必要な $0.54$ との間に大きな差があります。次の具体的な比較対象は、$T_{34}$ 内で必ず非負になる3因子と半素数の組と、4因子以上の両符号の寄与です。

## 検証範囲

[再現手順と実際の整数例](finite.md) に、Lean 4.33.1 で確認した有限部分、Python で有理数として検算した定数、符号の反例を分けて記しました。[実行記録](replay.txt) の27本の公理照会は標準3公理の範囲内です。素数分布、篩、フーリエ積分から得る漸近評価は紙上の論証であり、Lean の検証対象外です。

## SHA-256

<details>
<summary>README 以外の19ファイル</summary>

```text
e43af15cc8eeb362e9dbee6d202c4d195c10c6bb4b7191e6a1e8853d60f72fcf  Bands.lean
ea85e91b21a4d05513245bd2793f62a4be881e0f7665965d252108d9c87cc9f4  Divisors.lean
b7387ac3d03de5c79c0b49d4c6c96ca794885b1dedc739b114b0aa7b1a8a0f9f  Phase.lean
b072e0b721c99fba62c550d018248b4d61dc4eff3962dae9ac56a5d09d649d34  Triples.lean
de0d4e27ca78cbd48ba18c1a967cb9db03a76fe2b84935ade5d46e417352df37  bands.md
4b1c65d91db5d746c5e83b9e11d0f136d8d8e472ac94e577a2e740ec0d1d1c1b  certify.json
fe8920935ebf9c929e8a8d700fbbab67cf51086a879c5fa51f7f49eecd20b283  certify.py
04e7e5fab25b4b0e2b40e5271619c80535662e348f86561c428bff1a577ce11b  degree-47.md
74b11b1c22b3ffbcc2f3c9b93dedd300f946fbce5056531c7762d510a4d03321  finite.md
6b6db52f2250a83473bcd38dda162a0e91ea81b65cd4ec413e9b20bf7417f5fa  fourier-tail.md
fc51bbb6dca9c1558434ba4001ed7fc3f60f8e034a8ed500b33dc06b513c7b83  fourier.json
04353adcb8eb23c8394965c0e83d1076c869239b4fb254e4fa3e9e19097a4f9e  fourier.py
ebe13cd7547113ad23533380e9a0bb05c630cd00755a1a0fbc950baddf808629  ledger.md
11d984386656aa034c88e466bf48b454ef44623471e59c60190794cb84365916  records.json
8ade5dc9c02f24697ec519eb3328db1ea885b94f91e07053cf2ba46ed0dc6ef4  records.py
7dc5922c72cfa0d0e36f878131958b863f805e75e527f4da1d203b47f171dfa3  replay.txt
360c0e631c23d508139ed1475d0434f261c7fb65bf0e3a59e64f6bb3ac539e51  short-divisors.md
49cd336bf0806dec141a0a67048c2be3ab2b519a7d18369024c53de0b8750dce  triples.md
65bb881c7a13f082826e67b3f881ec89778eed7327a73a76e3a8c75dcc4422ab  verify.sh
```

</details>
