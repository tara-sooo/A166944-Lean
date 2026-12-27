# Round 03 · Signed transfer and seven traces

Resumed from [1307ba8](https://github.com/tara-sooo/A166944-Lean/commit/1307ba89904396b15690737db050014e8660fc48) on 2026-12-27. **The twin-prime conjecture remains open in this work.** No result for the canonical A166944 target is asserted.

## 今回の到達点

前回の行列 $A_p$ は、適格な隣の数を素因数に分ける履歴を、重複も含めて保持します。各葉を双子素数の上側に置き換えた対角行列を $D_+$ とし、$M(p)=\det D_+$ とします。

* [符号付きの遷移](signed-transfer.md)で、双子素数が有限なら、固定した $\beta>0$ ごとに $\sum_{5\le p\le X}(p/M(p))^\beta=O(X^{1-\eta})$ となる紙上の議論を得ました。$\eta>0$ は $\beta$ と上側の素数の集合に依存します。前回の任意の固定対数べきの節約から進んだ点です。
* [7次までのトレース](seven-traces.md)に同じ評価を移しました。$H=I-A_pD_+^{-1}$ として $T_7(p)=\sum_{j=1}^7\operatorname{tr}(H^j)/(j\,32^j)$ は非負です。$T_7(p)=o(\log X)$ となる素数が区間 $(X,2X]$ に $X^{1-o(1)}$ 個あるようなスケールを無限に作れば、双子素数の無限性が従います。この集団の下界が未解決です。
* この十分条件は上側の双子素数の個数の上極限指数が1であることと同値です。非常に疎な無限集合まで捉える条件ではありません。また、$7^8-2$ は双子素数の端点でなくても $T_7=0$ になるため、単独の素数の判定にも使えません。

## Evidence and limitations

| Scope | Status |
| --- | --- |
| [SignedTransfer.lean](SignedTransfer.lean) | Lean checks the unique signed lift, source orientation, integer supersolutions for the dilation series, and the ordered-ring induction **given** the three bounds. |
| [EightLeaves.lean](EightLeaves.lean) | Lean checks primality of 5764799, compositeness at both offsets 2, its actual eight-leaf history and the explicit cleared matrix recursion. Powers 1 through 7 have trace zero and power 8 has trace 16 before division by $7^8$. The identification with the general matrix construction is by the displayed formulas. |
| [check_transfer.py](check_transfer.py) and [results.json](results.json) | Standard-library integer and rational checks for all 2880 unit residues modulo 5005 with a rigorous upper allowance for unseen endpoints. The numerical inequalities are checked in Python. The published Brun bound is an external input. |
| [replay_matrix.py](replay_matrix.py) and [matrices.json](matrices.json) | Independent matrix calculations for all 9590 primes from 5 through 100000 plus two larger examples. Checks at $k=1,2,32$ cover full adjugate support and the root units at $k=1$. |
| Transfer, logarithmic comparison, square prices | Paper arguments. Neither the analytic steps nor the full integer computation have been formalized in Lean. |
| Required lower bound | Open. No theorem of ATG providing it has been invoked. |

The two notes specify the use of [Platt–Trudgian](https://arxiv.org/abs/1803.01925) and [Eto](https://arxiv.org/abs/2612.39031). In particular the ordinary square value is constant for this entire inverse pencil. The arithmetic contraction comes from a simultaneous residue test on the true signed child product. The scalar cost of a denominator at one prime cannot be collected anew for every subtree.

## Replay

From the repository root with the pinned Lean 4.33.1 and Python 3.10+ on the path, use the following commands. The last command repeats the previous round's separate SymPy check.

```sh
set -e
cd research/atg-twin-prime-history/round-03
out=$(mktemp -d)
export LEAN_PATH="$out"
(cd ../round-02 && lean -DwarningAsError=true -o "$out/PrimeHistoryEnvelope.olean" PrimeHistoryEnvelope.lean)
lean -DwarningAsError=true SignedTransfer.lean
lean -DwarningAsError=true EightLeaves.lean
python3 check_transfer.py > "$out/results.json"
cmp results.json "$out/results.json"
python3 replay_matrix.py > "$out/matrices.json"
cmp matrices.json "$out/matrices.json"
python3 ../round-02/verify_laminar_cyclotomic.py
```

Inspected `#print axioms` on Lean 4.33.1 (819816b2e0a3bf405af45ae5c7af2491d8f5bee6). The two new modules report the following sets.

| Theorems | Axioms |
| --- | --- |
| `ATG.Transfer.geom_bound` | `propext` |
| `ATG.Transfer.next_unique`, `signed_step` | `propext`, `Quot.sound` |
| `ATG.Transfer.source`, `up_le`, `init_bound`, `refine_bound`, `barrier`, `bounded` | `propext`, `Classical.choice`, `Quot.sound` |
| `ATG.EightLeaves.root_prime`, `actual_history`, `matrix_step` | `propext`, `Quot.sound` |
| `ATG.EightLeaves.no_pair`, `traces` | none |

For the next arithmetic step, a useful test is to bound the number of genuine roots where **all** lower occurrences of degree at most seven have small total reciprocal mass $C$ as defined in (8). A bound on the number of distinct labels misses their multiplicities. A proposal based only on the trivially valued square of the full inverse already gives the same price at every rational $k\ge1$ and cannot by itself control that mass.
