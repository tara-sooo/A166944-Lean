# R115 戦略棚卸し：調査範囲・証拠索引

この索引は「何を見たか」を記録する。ラウンド数を証明の個数や独立性と混同しない。R02–114の113件のREADMEを固定コミット [R114](https://github.com/tara-sooo/A166944-Lean/blob/116fc9b26af110e0eca12f06f64f32b6cfcb960d/research/atg-twin-prime-history/round-114/README.md) から本文単位で取得。初期の基礎監査文書17件も同じ固定版から確認した。R115本体と、着手済みだったR116追補には個別の固定参照を使った。既存ファイルを改変せず、横断論点は別の[戦略本文](R115-strategy-review-ja.md)に置いた。

## どこで判定が変わったか

| 範囲 | 主な到達 | 今後取り違えない点 |
|---|---|---|
| 基礎・R02–12 | 同じ根の真のラベル・有限テンソル観測、複数の合同条件と同時出現の違い | 局所的に可能なラベルから実際の双子が生じるとは限らない |
| R13–25 | 真の隣数の履歴、有限端点の判定・非終端の正の供給、温度・符号の分離 | 非終端の正の根は真の双子の正の下界ではない |
| R26–48 | 正の篩模型、実際の占有・シフト、原ATG物理候補で一方向の比較まで帰着 | 全重みと相対誤差を保持していない部分結果を足し合わせない |
| R49–55 | 原候補上の真のタグ、縮小した残余、R55分散差の真端点による校正 | 校正式／有限Lean核と、差が誤差より大きいことは別 |
| R56–80 | ゼロ／稀履歴の上界・測度、重み付き木、実素数祖先の構成、葉集合の密度費用 | 一部の葉・有限条件の正の供給は新しい終端を強制しない |
| R81–89 | 緩和と通常Collatzの区別、2進合流、停止時間、真の素数系譜の分布 | ほとんど全ての始点と全ての始点は別。有限終端の場合も平均法則は成立し得る |
| R90–101 | 動く真の履歴・低温端点、素因数が小さくない実行、固定されたプロファイルでの平均 | 真の片側または共通の相手と、両側の動く高い条件を区別 |
| R102–106 | 真Chenの前身プロファイル、無理のない行での実合同類、四手判定とLean | 履歴を精密に正規化しても素数と二素数積の重みはまだ分離していない |
| R107–111 | 真の合成隣数の対照、無条件の指定された最小素因子、全深度分離、実行での文字の直交性 | 両端とも動く中央範囲や原重み全体の誤差は未証 |
| R112–115 | 共通祖先の真の指定木、稀な実集合への移送、実次数集合の縮小、通常／緩和距離の対照 | 真の木でも内点は合成隣数に限られ得る。無向距離と順方向到達は別 |
| R116（追補） | 一つ先の専用保存：実素数パターン、狭二帯の3または4、局所的な費用／対照 | 3または4を1の供給に数えず、両側の個別正次数と任意の同時指定を区別 |

## 初期の基礎監査

- [audit-actual-landing-collar.md](../audit-actual-landing-collar.md) · `b3d6955b6343d7d7d3add323b11e580705caf811`
- [audit-atg-transfer.md](../audit-atg-transfer.md) · `e264c756bcb931eda6d7117f6597a4b0cb9c91da`
- [audit-chen-actual-landing-collar.md](../audit-chen-actual-landing-collar.md) · `48c5cb2ba7eea803a787832351d28b67dddfc826`
- [audit-chen-prime-cube.md](../audit-chen-prime-cube.md) · `cdbd3ececf17bd479a6606ae1b69dd494b01c1c3`
- [audit-common-palette.md](../audit-common-palette.md) · `a4f4cc5457936d774cf336e262755b5cc8f6ae77`
- [audit-deep-place-capacity.md](../audit-deep-place-capacity.md) · `db013d4cf4908226b661fb77804c453f9e4baca7`
- [audit-eisenstein-rough-shift.md](../audit-eisenstein-rough-shift.md) · `de4fb3211ad7461309a24fc3d200202f0489f848`
- [audit-frequency-band-leakage.md](../audit-frequency-band-leakage.md) · `46e88e4d9cb6740a99dd57d898199589efebb47e`
- [audit-fresh-boundary-readout.md](../audit-fresh-boundary-readout.md) · `022a0ea2db2ba2311448b2e6350d26a05de66399`
- [audit-leaf-character-rigidity.md](../audit-leaf-character-rigidity.md) · `67d3eb6f6fc1adfeba4e5490d55a814917f26e88`
- [audit-leaf-prime-support.md](../audit-leaf-prime-support.md) · `49448e8eb79c69f8ef69a28e726c661d93aa6205`
- [audit-legal-low-bridges.md](../audit-legal-low-bridges.md) · `798070834e48df974e2fd94c1aa62eabfa9ac02b`
- [audit-local-adaptive-readout.md](../audit-local-adaptive-readout.md) · `856b6d4f415dbc437fe345d9f2d47ca4b608684f`
- [audit-quadratic-flags.md](../audit-quadratic-flags.md) · `4ae3f66271131815d8e06c8e826e22a00e64cd96`
- [audit-serial-boundary-entropy.md](../audit-serial-boundary-entropy.md) · `c40bec141ca8e5e9af35367e2a023358aafa62c4`
- [audit-spectral-twin-projection.md](../audit-spectral-twin-projection.md) · `16cd399ef1ece59cafba84ec499ca07aa89cfaa4`
- [audit-square-valuation.md](../audit-square-valuation.md) · `8b886f9b76e255f9e4b5af76334d434ee2006bbb`

## 固定本文索引

各項は各ラウンドの README。添えた値はそのファイルの Git blob であり、コミットIDではない。丸ごと読み直したのはこれらの索引および基礎文書で、どの派生証明も今回新規に再現した、またはすべてLeanで証明した、という主張ではない。

- [R02: ATG history research: first independent checks (2026-12-27)](../round-02/README.md) · `c6866320927a4fadb8af6f4316cdc94c7dd61d96`
- [R03: Signed transfer and seven traces](../round-03/README.md) · `9c2d29ad78f1756db872a53114c602ea00e2d2ba`
- [R04: Prime populations for the seven traces](../round-04/README.md) · `04bf0164ff9ae8267214a6db5bcbe7e56fe55643`
- [R05: What survives the last trace](../round-05/README.md) · `67e749d60f729fdadfd08d953e3d97c53ab5b715`
- [R06: 同じ差216を、有限素点と実数でどう区別するか](../round-06/README.md) · `ea9f210462749a85b6b4f0c508dd54c248d608a6`
- [R07: 素数4個の行列式と、同じ比が現れる回数](../round-07/README.md) · `63f626c52f4bbae41aa180d6bb502c44ba7f7d82`
- [R08: 異なる比を持つ4素数と正方形のテンソル](../round-08/README.md) · `d3349f1516616b57c3b863f517aefdc3f02da891`
- [R09: 同じ集団で繰り返す素数の並びと、中心の添字が保持する情報](../round-09/README.md) · `ee1618811b0984f19ba3ce4644ad134aff58ac35`
- [R10: what can share the same actual starting prime?](../round-10/README.md) · `40767084b032b922686ffd74dbba40e78f9af6d7`
- [R11: One physical prime, the exact missing trace, and a two-label tensor](../round-11/README.md) · `f7b0da5a4445b51b9b5b170149c669bef92abb48`
- [R12: When the same starting prime has a true second prime](../round-12/README.md) · `5342122a8ef70135d5d29e8775a98b9f2164141c`
- [R13: Counting actual twin pairs with a fixed local rule on both integers](../round-13/README.md) · `dd7e2c4a42fe835ec691cc57a056fcc82563106c`
- [R14: One 5-adic price, with no varying local cutoff](../round-14/README.md) · `c5598faa26edb7458ee48a8dd210c88531eb103f`
- [R15: Global parity of the actual two-step history](../round-15/README.md) · `9ac624480fcdef22290583645e850720087112ea`
- [R16: How much of two neighbouring integers actually survives?](../round-16/README.md) · `d393479cce98a9ae8e052182bae4073f8db040fd`
- [R17: What complete adjacent histories tell us, down to the two endpoints](../round-17/README.md) · `4f9d3a90a149da5a1fdb25674bda9baea3cc8684`
- [R18: Sharp positive counts without using twin-prime rows](../round-18/README.md) · `8a8db327cf8d3b40f9cbdcc8cbed1927abd9f653`
- [R19: actual non-twin progressions, two private generations, and a common operator](../round-19/README.md) · `a57f047318c46f5fc68340406c4c398834e65be6`
- [R20: sharp logarithmic pressure on true, nonterminal branches](../round-20/README.md) · `724c3b7c8e4285dc819aec8678b78dd9b8ee9ff7`
- [R21: Collatz first passage versus the actual twin-prime boundary](../round-21/README.md) · `e273d30af7a07b9bc6e0f0a19579554cc75ad4f9`
- [R22: actual prime starting states, orbit invariants, and external comparisons](../round-22/README.md) · `f71c1419d991299014eb2eb522c6e03fe1b2d726`
- [R23: 素数履歴の到達時刻と、近似不変量が本物の境界を見分ける限界](../round-23/README.md) · `fa186123c56b3527afcb130a6310e206f52a868b`
- [R24: 算術微分はどの尺度で双子を識別するか](../round-24/README.md) · `e3433c35de946d4a3fce39bc629f37dcf3e44987`
- [R25: 温度の不足と符号の不足を分離](../round-25/README.md) · `8fd6e6fad9ed182f10d516d57eb37ff03e2753cc`
- [R26: 任意に小さい固定レベルの正の篩モデルを構成](../round-26/README.md) · `e41c0edfdcd6c6cd06da1021e8084fc8fa2890db`
- [R27: 実偶数履歴の第二近傍と合同位相の消去](../round-27/README.md) · `0f9413da6744c42c94f1bd0d9a5b0dda8d721994`
- [R28: 局所残余での相対比較、実履歴の全占有期待値・全固定モーメント](../round-28/README.md) · `6239d4e61851d32677d62d95b0b79f68f5dd3b75`
- [R29: 例外固有空間の共通化、実半素数の弱い十分評価、順序付き実経路](../round-29/README.md) · `4e0799e952ba63d3ab13fc54bbd60d014f66b87e`
- [R30: 真閉路のholonomyと高次trace、低導体を払った後の残余](../round-30/README.md) · `663078e9737e5cbe02f89d197b89e27c8a971b2b`
- [R31: 非零holonomyを含む第四traceの範囲拡大、正の比較の高域化](../round-31/README.md) · `1994ccf7e4b4ebddbe0115478cfda42b5cc04cc5`
- [R32: 同一実配分での冪縮小、上端篩切断、正支持増幅](../round-32/README.md) · `928736a389b1126f9c6b89b1bd44811fd635488d`
- [R33: 実Rayleighの固定冪スライス切断と、残る射影の構造](../round-33/README.md) · `2803b15a62afcb0837b9fa1306737bf011e8e0bc`
- [R34: Macro積の切断と真の高導体block](../round-34/README.md) · `709006d23c75576a2ece8826359e7a03934bf439`
- [R35: 実ordinary因子から中間導体全域を除去、真harmonic配分費用の回収](../round-35/README.md) · `e7541c79f052dc6e16c4ba0feef8b90694c17d14`
- [R36: 真macro粗さを払った自然比較、平方根導体境界、古典的無条件support](../round-36/README.md) · `6a9582b50e496c4bda20a7c986558621a31803a8`
- [R37: 自然重み付き平方根導体境界と、primitive実cylinder](../round-37/README.md) · `9c83cd2b4a66f979e76d70d5d65e8a6b9116d631`
- [R38: 閉路とprimitive局所値の有限核をLeanで検証、条件付き射影障害](../round-38/README.md) · `0c200f0e5e8fef3a5a6bf70d8c29ba245dc17f4d`
- [R39: 遠方導手への縮約、polylog群の固定冪符号比較、浅い実履歴](../round-39/README.md) · `137b794d04621070d742315c94564ec6d3b27e90`
- [R40: 固定群・小定数精度の実グラフ比較と真の自然密度](../round-40/README.md) · `4c925f8f3a02e403e8aab0d20b5379b9d362a3cd`
- [R41: 真alphaの全指標対角を除去、理想絶対費の定数化と実共同rough窓](../round-41/README.md) · `2877d23b37d2f167ebb67d86fb156d03eaa888e2`
- [R42: 実一素数共同比較、相対導体群の全体消去、真prime atomを保持する外部marker](../round-42/README.md) · `4d74ee469a8518f7ca4bb7c55854dfee660c28b6`
- [R43: 実DFT二重Parseval、全候補relative omission、18有限定理のLean](../round-43/README.md) · `61900bce5aa9a0d1cb07767450b4ff7af9b95ed9`
- [R44: 全実ATG parity candidateのcyclic-class正モデル主項を接続](../round-44/README.md) · `fb53d652141e776156e3ee6071a4a471fe8c6eeb`
- [R45: 正の有限位相ゲートと真第二素数上の比較](../round-45/README.md) · `4bdf70adce761ff7b2f3aad0934e0498c02d5e11`
- [R46: 完全モデル分布・真素数条件付き局所根・実高タグ](../round-46/README.md) · `d32678698166b09ee7c3088674e62f50d50268ff`
- [R47: 対数個の位相、近分離rough slot、実高タグ](../round-47/README.md) · `59d2c6847558d0dc9b5277edaa51710d2b882dfe`
- [R48: 実高タグ固定素点での作用素収縮と同じSelberg平方による有限位相](../round-48/README.md) · `3859ca510b3b1b878848acaf3b8e4059d0d92cf4`
- [R49: 共通gの平坦gaugeと排他的複合タグ、真tag自然尺度](../round-49/README.md) · `5366f3fad765d5946555dc6cbf7168c82f286e03`
- [R50: 実最大タグ・全導手projected trace・再戦略評価](../round-50/README.md) · `b6150a6dcdb22f92b985ff671dcd278e9081a3a6`
- [R51: 自然unsigned二端タグ尺度と最大タグの強化](../round-51/README.md) · `4f39011159c023822e1c92a2c1798e52f3b2b05d`
- [R52: 多項式shiftの絶対比較、exact-low正集団、実相対導手range](../round-52/README.md) · `c7258a3570d14abdd604ed0382bc6e43c1c128ef`
- [R53: 実素数の逆経路で、どこまで偏りを減らせるか](../round-53/README.md) · `83baeb76518796470ae0056e861be1b3440cdfa8`
- [R54: 同じ素数の木でどこまで全ラベルを訪問できるか](../round-54/README.md) · `e271a7a5778cc3985a3d4d93c63df243834be74b`
- [R55: 二つの母集団の分散差と双子素数](../round-55/README.md) · `b7c68d2ff35f6de470950f3f56d49a8e806cd86d`
- [R56: 実履歴の次元一様共分散、23無訪問、全素点rank](../round-56/README.md) · `92a5ef49a58457aa18ffb7fa51f9caa8aa36dd0e`
- [R57: actual zero gates and calibrated rank false rows](../round-57/README.md) · `c78da6dd02e7a8a05f33a5e8cd32d8b0bcd5d99a`
- [R58: signed reverse trace gap and exact moving arithmetic populations](../round-58/README.md) · `a18f2bc55a71ab5473c2d93f87ec920e29c5be05`
- [R59: weighted signed contraction and the actual Laplace scale](../round-59/README.md) · `15abb7f6feeae8655fd0174d32519cc2d3303b1a`
- [R60: general terminal pressure and exact joint genealogy entropy](../round-60/README.md) · `0c5b97e9f472f3813ee6ad1ea8d2d59465c781c1`
- [R61: moving terminal compactness and real high-frontier transfer](../round-61/README.md) · `416dd3bd3c055531c848f73ab741de5158556617`
- [R62: the critical pressure is the actual terminal window](../round-62/README.md) · `e9d3b31223445f17ebff4d7b025d885288f1221e`
- [R63: classical terminal leaf fugacity and genuine double low-factor comparison](../round-63/README.md) · `93d3da9d87b64aea8bd0b4ea0a42da4276c58334`
- [R64: positive physical stops, intermediate-factor strips, and source limitations](../round-64/README.md) · `f17f2cc0f8c9986b4211c9ad1ecba835b42caf2e`
- [R65: actual false removal with the model prime atom retained](../round-65/README.md) · `776ae3dda8cd2c45505c8f52866fba5b53a670a8`
- [R66: actual macroscopic terminal-jump laws and physical prime-band pruning](../round-66/README.md) · `45793ba73ebf8743db8b300384f982efd85cfe20`
- [R67: iterated-log genuine low-history sources and strict partial prime comparisons](../round-67/README.md) · `e26df85018a44f104d05702c6e4e14990cd0d07c`
- [R68: fixed-proportion rare-root supply and actual high-factor scale law](../round-68/README.md) · `f8af9ee54a0ad82a13d3a501eb520706ecce362c`
- [R69: residue-grammar criteria, exact finite countertests, and source-transfer limits](../round-69/README.md) · `90783f1c67d648abf152e3e2ba081bd64aba86e1`
- [R70: actual rare sources, growing residue relations and physical pruning](../round-70/README.md) · `ae3d076fcc48618ef3c9acff16a845f5959c5267`
- [R71: actual joint state flow, exact last-layer controls, and nonlocal genealogy](../round-71/README.md) · `e6cf296eb973f857aa10c71591f5326cc32af5f8`
- [R72: genuine relative extraction beyond half, beyond 5/8, and near-full moderate sources](../round-72/README.md) · `1e47911ae7a74bef5801cdff2b00c32092eac2e3`
- [R73: near-full mixed relative extraction and the remaining true signed boundary](../round-73/README.md) · `0541ba1460f4ea69d45c4205f544796531b4db08`
- [R74: predetermined relative mixed sources, actual residual budget, and opposite-roughness cost](../round-74/README.md) · `0a33579fa0e3f3221b5c3b421da1e897c1a52f2c`
- [R75: fixed-power rough composite sources, exact marked laws, and true edge masks](../round-75/README.md) · `47e144b263258139c38c0f4cdfaf574d29dd1520`
- [R76: power-precision rare exact laws, genuine macro labels, and one-corner comparison](../round-76/README.md) · `841ff0a9f26896d84e9293e37a64ddf072163e55`
- [R77: exact signed rare marked event; whole-carrier distribution; common-column residual](../round-77/README.md) · `4f922a9c140f40f154fe81b2f4e32af372439702`
- [R78: relaxed Collatz transfer, genuine near-full joins, and long-cell arithmetic](../round-78/README.md) · `1164b0f765be554bd4d37c79784e6f0a83f5c4cc`
- [R79: recursive near-full real certificates and actual mixed-cross removal](../round-79/README.md) · `2625c085dca0f001352eadda274511e1c972e443`
- [R80: precise near-full conditional law, near-full rate upper bound, and physical comparisons](../round-80/README.md) · `a17b8cb5faebd584dd62b7bb29e82423f82c5066`
- [R81: actual conditional marker profiles and exact physical residuals](../round-81/README.md) · `0c70bc72f202a281101f3df2c2dda0685db55805`
- [R82: unmarked real-data controls and residual covariance diagnostics](../round-82/README.md) · `2e5a2d61de3e1eae074ac24b4af1d4436e63f554`
- [R83: common dynamics, actual local repair and the surviving prime comparison](../round-83/README.md) · `5b5ca5d91d7c77435eaaff2bf071eebd383eaba8`
- [R84: bounded repair tails, real stopping populations, and an actual signed moment obstruction](../round-84/README.md) · `cac3a59754bf54e8487db951e2d08bd06ae1f841`
- [R85: actual relative cylinder repair, true prime support, and matching pruning](../round-85/README.md) · `eac748c8b73d52ab74f8fd9c9036f0ba7c442bbe`
- [R86: true terminal geometry and actual ordinary Collatz comparison](../round-86/README.md) · `4ee21adbebb355326c83c9532d4e815a3b283c15`
- [R87: sharp repair clocks and genuinely quenched prime-history phase law](../round-87/README.md) · `cf956f77070831252dd5293d00bc9e54d5f386da`
- [R88: actual terminal first-arrival clock and growing exact low-ordinary comparison](../round-88/README.md) · `bc33384a6259efddf258b8788279fbc3cc15c59e`
- [R89: moving-probe full-profile superlogarithmic comparison and actual clock contrasts](../round-89/README.md) · `7a03922d3ab0b9a9db77f4fca2cb524cd7cfdacc`
- [R90: loglog-square actual rough-neighbor breakthrough and optimal fixed-carrier ideal scale](../round-90/README.md) · `1b3f6de80456d1c0123ff8bb5459e6d6d62f2d11`
- [R91: variable-cofactor marker transfer crosses the half-plane real lifetime boundary](../round-91/README.md) · `a0e01f923a4a3ab720ddf1f295bbfe454fbf8929`
- [R92: audited NEW moving-physical-mark carrier, subexponential roughness, and true literal lifetime endpoints](../round-92/README.md) · `d99b8766ed1846ca3d211d5986ecdbc15f5067c8`
- [R93: full actual terminal harmonic readout and the symmetric uniform ideal cost barrier](../round-93/README.md) · `0eca2bb206969e7984cad6cbe772bdbe1425b404`
- [R94: exact real zero-temperature boundary of actual lifetime pressure](../round-94/README.md) · `2026bab5c18a3b1019606b154db6658e0aaa0a17`
- [R95: exact genuine superlogarithmic shell cells, actual root-moment floor, and finite-scale cold clock](../round-95/README.md) · `2bf36e3863f7c97504e000bb48041fdcf10a76f8`
- [R96: real zero-fugacity correction and genuine centered-row projections](../round-96/README.md) · `9662c169aac6632c17584974925c94c081c40dbd`
- [R97: literal terminal endpoint and clock at arbitrary moving cold fugacity](../round-97/README.md) · `162df71bacee9bd2c9c1453590ada67f82c4d29e`
- [R98: actual reverse extraction and the exact relaxed/true terminal separation](../round-98/README.md) · `89ce5f6153bfb882f2c6235a058f6d05327b217e`
- [R99: true full Wrough character cancellation and actual full-length observable projection](../round-99/README.md) · `8e5109ac00ce814fe61cd8c7c436179de5540aa7`
- [R100: exact same-carrier normalization, polynomial-pin disintegration, and actual conditional covariance](../round-100/README.md) · `4d4070c940e0708afc8766f4096ede7c351f00ab`
- [R101: common-profile prime-shift averaging and relative actual polynomial raw cancellation](../round-101/README.md) · `47edac982199021296af0e437dbeb227b527e8e3`
- [R102: a genuine moving-profile Chen source and partial polynomial-pin comparisons](../round-102/README.md) · `7e7b36091da1e98c143aaef56b5717973734c010`
- [R103: the literal divisor modulus, actual Chen profiles and prescribed padding](../round-103/README.md) · `70dacade5b5da952a7b01cdaa3cfc44325c01c30`
- [R104: an additional actual target prime in the literal raw switch](../round-104/README.md) · `93f453882c3939529c4aff7818b9cb6df4918b42`
- [R105: when short Collatz meetings identify genuine twin edges](../round-105/README.md) · `e4f61f588c25a36d150cabeaccc392804999b28d`
- [R106: exact low-profile Chen mass, allocation, and partial signed pins](../round-106/README.md) · `a8a2fa5db84be74faaa0ca0e52071b26b35f7505`
- [R107: what persists on genuine prime roots with composite neighbors](../round-107/README.md) · `7f8f7aede3c80cc8ef32232d5032e522b320ff2c`
- [R108: unconditional hard-rough composite controls and the actual Collatz collision bias](../round-108/README.md) · `33f2f9a47dda4bda8041609231de85daa07b7f2e`
- [R109: genuine high descendants at arbitrary depth, not just the first prime children](../round-109/README.md) · `d1cc30113048095be1fcfb0bed683f17799647b9`
- [R110: an actual least neighbor prime and only two or three factors at the original cutoff](../round-110/README.md) · `85db75134ed0bbfaf7412d62bddbdd010b32563d`
- [R111: the live determinant removes a one-third cutoff on eligible raw rows](../round-111/README.md) · `a455060824c02f13b5121558f75ef4661b10c4b6`
- [R112: true ancestors for correlated leaves, with hard roughness all along a distinguished tree](../round-112/README.md) · `e42d8979986511c0b6463afbb44b9ca76b0d8b7a`
- [R113: a real rare-source transfer at every depth, and one fewer possible neighbor factor](../round-113/README.md) · `bd56e343493f4e1147adffed245f8ea97c4cd9e4`
- [R114: Which information on a genuine prime-root population survives conditioning?](../round-114/README.md) · `d4d47ca9ee55fd54be607f2c5278e3bb48a1f98e`
- [R115: actual prime genealogies in the relaxed Collatz graph](https://github.com/tara-sooo/A166944-Lean/blob/d6d6879ae58bca165c6a4e5c138b5e0a3b097dcc/research/atg-twin-prime-history/round-115/README.md) · `0ff7822ff3b73a31ccd9c5ba56ee302d532fb824`
- [R116: new genuine prime correlations and honest parity limitations (in-flight results for the R115 review)](https://github.com/tara-sooo/A166944-Lean/blob/88a0cf9f1def00994e9a4ac3d4a8ed4d15652331/research/atg-twin-prime-history/round-116/README.md) · `13ca12457c34d58bd011395b6b155972e650079a`

## 形式化の読み方
有限の命題名・Lean版・検査範囲は各ラウンドの README と検証スクリプトに従う。特に R55（有限カーネルの既存6宣言＋新規20宣言）、R105（通常写像の有限語・平行移動・素因子ラベル）、R109（任意深度の算術補題に用いる3宣言）、R115（緩和整数操作の9宣言）、R116の有限交差等式と区別する。R116定数の有理区間計算の独立再生も、解析的篩定理全部のLean化ではない。公開 upstream の #384 公式形式化と、この専用branchでのLean 4.33.1再生も区別する。
