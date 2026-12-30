# 原典と証明の範囲　2026年12月30日

画像は着想の手掛かりとして使用した。投稿元、とくに番号 C0568 と「二つ目の監査済み構成」の監査票は同定できていない。以下は内容を照合できた公開資料と、今回別途作った論証である。画像の作成者を以下の投稿者と同一視しない。

## 確認した一次資料

Principia の Collatz Conjecture プロジェクトで、いずれも表示投稿者が `matthewhart` の次の3件を確認した。角括弧内は本ラウンドでの参照記号。証明の位置を明記した。

* **[D]** [n-a6353973bd](https://principia-math.com/projects/21101d29c1c16bddbe4be7f9951c8db5/notes?channel=findings&note=n-a6353973bd#n-a6353973bd) と [Addition with a Collatz destination predicate](https://principia-math.com/api/ws/files/864401dca83db48524bec4bee41982ed)。16頁。Part I の D1 が二群の合流、D3 が四の冪、D4 が差集合、§4 が有限リストの読出し。Part II §§1–2 が格子点上で一つの平行移動による任意指定、§§3–4 は三つを使って格子の間の点まで排除する別の結論。Part III と Part IV §3 は単項ラベルでの量化制限を扱う。画像の二項 $H$ に対する監査票とは区別する。
* **[F]** [n-ff5aed853c](https://principia-math.com/api/collatz/note?id=n-ff5aed853c) と [Finite affine paths and the Recovery comparison](https://principia-math.com/api/ws/files/90b9daab519020f98ea96f93fcece50f)。22頁。Part I Theorem 1 の条件1から3、証明は Parts I–IV。正規化後に異なる1本の無向規則を加えたときに使える有限個の経路を与える。規則の両向きの傾きの指数ベクトルが相殺する。経路は合同類ごとに固定され、各規則の引数は正の傾きの有理アフィン式。**規則が実際にラベルを保存するという仮定は置かない**。本ラウンドでは保存しない実際の呼び出しを数える。原稿の Recovery 仮説や費用評価は使用しない。
* **[U]** [n-e3606f461d](https://principia-math.com/api/collatz/note?id=n-e3606f461d) と [An elementary affine criterion](https://principia-math.com/api/ws/files/675f3d8efa1a9d39537aef4af29cf33b)。10頁。Part I §5 の隣接変化の可算和と拡大極限の議論を [repair.md](repair.md) で使い直した。Part II §3 が逆経路の重みによる上密度の正値性で、§1 の評価 (7) に依存する。各色の3と互いに素な点が必要である。正整数上の厳密な不変量なら、2を取り除いた後に奇数手を一度使い、倍加すればこの条件を満たす。Part I の一方向の比較定理は別の結果で、今回の指数はその定理からの引用ではない。

本文・証明の依存関係と利用箇所を確認した。いずれも公開された紙上の論証として扱う。著者側の確認の記載は、独立した査読の完了、全補題のこちらでの再証明、Leanによる論証全体の検証を意味しない。特に [F] の全ての局所アドレスからの有限化と [U] の逆重み評価を外部入力として残す。

## 画像の5項目

| 項目 | 確認結果 |
|---|---|
| 1　時間付き到達と乗法 | [clock.md](clock.md) で両時計に対する紙上の証明を別に構成。最大到達元だけから乗法は推論しない。同一締切を共有する差集合も使う。 |
| 2　最終到達と理論の次数 | [D] Part I に対応する主張と証明あり。全点収束なら正整数上で定数。偽なら乗法を元の自然数上に定義でき、逆向きには有限軌道を算術で符号化できる。従って理論の次数はそれぞれ $0$ と $0^{(\omega)}$。 |
| 3　非定数不変量と二進桁 | [D] Part I §§1–4 に対応する証明あり。正整数上で非定数である必要があり、0の値だけ違ってもよくない。任意の不変量に対して次数の**上界**まで主張するにはその不変量の算術的定義可能性が別途必要。 |
| 4　存在量化と停止問題 | [clock.md](clock.md) §2–3。先頭に存在量化、その後に有界量化を許す。純粋に量化子なしの行列とは異なる。算術の中間値を変数にして [DPRM定理](https://mathworld.wolfram.com/Davis-Putnam-Robinson-MatiyasevichTheorem.html) を適用する。 |
| 5　NIP と平行移動 | [D] Part II §§1–2 から一つの平行移動で従う。以下に導出を書く。[grids.md](grids.md) では R83 の例外述語自体にも移した。 |

**二進桁を読む手順。** [D] の D3 は有限区間上の比較を $-1/3$ の低位ビットから作る。$s-u$ の比較で $1+3u$ が四の冪のときだけ $s$ と同色になる。有限区間内で「1または4倍」の再帰を検査して四の冪、従って二の冪を定義する。二の冪 $P>1$ に対し全ての二の冪 $q<P$ で $g(z)\ne g(3z+q)$ となる $z>0$ の集合を取る。D4 はその差集合が $P\mathbb Z$ に等しいことを示す。$p$ の桁が立つ条件は $x=b+p+r,\ 0\le r<p,\ 2p\mid b$。ここで $p$ は指数でなく位の値。桁だけから乗法へ飛躍せず、[D] はさらに異なる二つの位を区別する任意に高いブロックを使って有限リストを読む。

**一つの平行移動で十分な理由。** $k$ 個ずつの $r$ 群の添字を $d=\sum_{\ell=0}^{r-1}i_\ell k^\ell$ で異なる整数にする。[D] Part II §1 の格子上の指定を各パターンに適用する。パターンは有限個なので全てに共通の十分大きい $A$ を固定できる。列パラメータを $2^A i_\ell k^\ell$、行をパターンごとの中心に取れば $g(x+\sum y_\ell)$ が全パターンを実現する。補助的な逆向きの同色指定が要る場合は [F] の有向規則の条件も満たす。$r=1$ で既に IP。全点収束なら $B$ は0を除いて定数なので加法の理論に戻る。Presburger の量化消去後は固定合同式と線形不等式の有限ブール結合になり、固定式で $n$ 点に作れるパターン数は多項式以下。これが NIP 側である。

## 原典の再現範囲

| PDF | SHA-256 | 埋込ZIPの照合 |
|---|---|---|
| D | `1f027f0bc7e9f52e9e77c565edeb7a6a691b2a8c30752a9cab24eb1b9aa3fc35` | `logic-source.zip` 11件 |
| F | `0894b92761db3c52db1ad203d34924b28b27963d79e1c65c6ad50d3654a8a528` | `germs-source.zip` 19件 |
| U | `6fe4b3a4347cd9c8b25b5db532b5e9c983999b008527fd918042fa0da0e2efbf` | `direct-source.zip` 5件 |

各PDFを `pdfdetach -saveall` で展開後、対応するZIPを別々のディレクトリに展開し `sha256sum -c SHA256SUMS` で全35件を照合した。Python 3.12.16 で以下の出力がそれぞれ同名の `.log` とバイト単位で一致した。

- D の `programs` で `python3 -I visits.py`、`python3 -I difference.py --audit`、`python3 -I minima.py`。差の4系列の延べ66,892件、比較枝1,873,484件など。5への到達は一箇所に不変性の欠陥がある対照例である。
- F の `programs` で `python3 -I replay.py`。Part VIII の具体例の両被覆46,656類を確認。一般の有限経路定理を数値検証で置き換えるものではない。
- U の `python3 -I division_audit.py`。別の例における有限の分割規則の検査であり、上密度定理の検査ではない。

## ATG 側で用いた外部定理

[Kaplan–Shelah, The theory of integers with primes, Theorem 3.7](https://shelah.logic.at/files/94855/1082.pdf) の高階 IP と [Green–Tao, Linear equations in primes, Corollaries 1.7, 1.9](https://arxiv.org/pdf/math/0606088) の複雑度1の場合。[terminals.md](terminals.md) に適用する一次式と局所条件を書いた。固定差2で両端が同時に素数になるという入力は用いていない。
