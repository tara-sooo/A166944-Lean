# Round 43 — 実DFT二重Parseval、全候補relative omission、18有限定理のLean

双子素数の無限性は未証明。

## 1. 全指標対角・相対導体の冪予算を改善
[slack-geometry-and-coefficient-parseval.md](slack-geometry-and-coefficient-parseval.md)：R41の加法節約 c<sigma/6 を明示し、R42のactual DFT係数の二重Parsevalと真格子Sobolev samplingを用いて非零shift費用S^{3/2}→S^{1/2}。全相対導体 f<=x^(c-s/2-delta) を除去、S=x^s の許容範囲 s<2c に改善。固定冪fragmentでbounded actual masksとrefined cellのpower予算も整理。大きいSでの全導体低位相・両補因子pinの適用域は明示、原全grid/large relative ratioへ未延長。

## 2. 全A(u)上のR26相対omissionと真atomを残す外部marker
- [full-candidate-relative-cyclic-omission.md](full-candidate-relative-cyclic-omission.md)：#011全実候補A(u), u=(p-1)/2（増大ordinary slots、W1 groupと真parity）を保つ。R26の正gap pin D|N=p+2 に対して指定Q0 primeひとつだけfreeとし、q,P=2u+1,N/Dの上篩、真harmonic H_QH_Pを合算。両actual/modelでrelative omission O(m^-1/2 X_A/(phiQ L))。全A(u)上のmodel N真prime主項には#011のshift +3 variantが必要で、今回まだ未証。
- [external-exact-count-prime-atom.md](external-exact-count-prime-atom.md)：実外部group exact M=H^a と有限ordinary exact profileの真model prime atom保持とrarity相対omission、GRHのper-pin版、slow countではBV版。全free cofactor prime/parity とcomplete carrierへの拡張は未証。

## 3. 実同一列の一素数条件・小因子literal graph
- [one-prime-conditioned-rough-column-model.md](one-prime-conditioned-rough-column-model.md)：固定h,h',n,dで真e/m/m' three form の一端真prime・他二roughの局所Euler比をGRH・free T≫sqrt Uの仮定下で確定。prime-minus-roughの同じraw列残余は二真prime minus既知roughモデル。一端にdominant primeがある実composite cellの部分適用あり、元I_gamma全体および二素数上界は未達。
- [PARITY_FIXED_FACTOR_TWO_LITERAL_GRAPH_BLOCK.md](PARITY_FIXED_FACTOR_TWO_LITERAL_GRAPH_BLOCK.md)：小因子向きの真固定m,m' joint CRTに二literal粗さを導入、adjointも同一mask。ほぼ二対数冪のmoment節約。ただしmoment→normで1/(mm')は小冪になり、移動するm_iを全経路固定すると互いに素なCRT法U^dでintervalを失う。固定blockのunsigned/positive対照と全factor相関を区別。

## 4. Lean 4.33.1で18有限定理
[ActualDeterminantColumnKernel.lean](ActualDeterminantColumnKernel.lean)・[独立再生用ログ](actual-determinant-column-lean-replay.txt)。import Std、ソースSHA256 870c406c4aa59135386d79e007db56635bc453adcfdb364e442e482590c968f6、Lean4.33.1(819816b2...)、warningAsError/hasSorry禁止、exit0。18定理全て標準3公理のみ、独立監査役も同版を再生済み。共通列の差、供給Bezoutからmask shift整除、e mod n一意、真affine step、三det、raw/nonraw literal差、外部固定displacementの有限整数恒等式。実素数供給・coprimality仮定の実現・sieve/character/作用素の解析値・無限極限はこのLean核に含まれない。

前回: [Round 42](../round-42/README.md)。
