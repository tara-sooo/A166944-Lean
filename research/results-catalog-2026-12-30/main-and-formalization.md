# A166944：本線とLean形式化の読書ガイド

2026-12-30。固定 [main README][readme] と一次ソースを照合した整理版。新証明・再計算・再buildは行っていない。**A166944・双子素数予想は未解決。** 別枝のATG研究とは区別する。

## 1. 原問題と用語

a(0)=0、a(1)=2。n≥2では直前値に gcd(n,a(n−1))（偶数）または gcd(n−2,a(n−1))（奇数）を加える。d(n)=a(n)−a(n−1) は差分、D(n)=a(n)−n はhorizon（地平線）、B(n)=a(n)−(2n−2) は余裕の座標（Nat減算）。

差分記録Rはd(n)=Rかつ全2≤k<nでd(k)<Rとなる値。上側双子素数はR,R−2がともに素数という意味。[ResearchDefs][defs]・[TargetDefs][target] の `Target` は全記録R>5が上側双子素数という命題。[原Formal Conjectures][upstream] の OeisA166944.conjecture は意図的にsorry。[Bridge][bridge] の a_eq_formalConjectures、d_eq_formalConjectures、両述語の同値定理が定義一致を保証する。

## 2. 確立した結果

- **無条件の非有界性。** [RecordBarrier][barrier] の difference_records_unbounded は任意のMより大きい記録Rの存在を証明。[TargetDefs][target] の unbounded_greater_twin_primes_of_target はTargetを仮定し双子素数非有界性を導く。逆は主張しない。
- **無条件・有限。** [RecordReplay][replay] の recordPrefixCheck_sound は実GCD軌道、最早発火、静穏区間の証明書を元漸化式に移す。[VerifiedBoundaryRecordExtension][boundary] の verified_prefix_through_11751795063 は時刻11,751,795,063まで、record_index_and_twin_prime_of_le_11751795061 は記録値5<R≤11,751,795,061でn=R+2と双子素数性を証明。表をdecide +kernelで検査済み。時刻と記録値の上限は別（[REACH][reach] の叙述より型を優先）。

## 3. 残る仮定と反例

[RecordBarrier][barrier] の有限退出定理は基本点a(m)=2mへの帰還か地平線内の新記録かを与える。後者の一律排除と全時刻式n=R+2の同値が [CanonicalRecord][canonical] の record_index_iff_no_canonical_escape。

正準起点(M+2,2M−2)からp回の実非単位イベント後の終点(s_f,C_f)。[TravelTarget][travel] の TwinPrimeTravelBoundFrom lower はM≥lower、M,M−2素数、d(M+2)=M、実HasMovingHorizonPathTo、終点までの実現済み最大差分Mを仮定し、2(s_f−(M+2))≤Mを要求。lower=45,895,573のこの条件から全時刻式・素数性への帰着は形式化済み、条件は未証。[CanonicalTravel][ct] の48p²+1<Mは十分条件で必要条件ではない。

[TravelReduction][tr] はs_f≥M+2で短距離条件と2s_f≤3M+4の同値を証明。C_f≤2s_fだけでは足りない。[GATE_MAP][gate] の13の入口は独立な13問題ではない。Residual系は連鎖、8種の210系のうち7種は短距離prefixを前提とし、RebalancedBoundaryが例外。[TwinSignedReserveTarget210][signed] はM≥50,000,000、既知正準双子記録、実phase ledger・短距離prefix・最大差分条件で2(24F_phase+S)≤M+2·startupBoundを要求。全域の符号予算は未証明。

[AUDIT_MAP][audit] の6モジュールと [ANALYSIS_WHY_STUCK][stuck] は循環的座標変更、イベント数条件の失敗、閾値を外した主張への反例（13,43等）を保存。[S_IS_RECORD_SPACING][spacing] 末尾の訂正：367232913は開始時刻、記録値ではない。実次記録734482123は [VerifiedLaterRecordExtension][later] に明記。[TwinCentreClosed][centre] の一般次記録定理にも全短距離仮定が必要。[DoublingReadoff][double] のCf_eq_D_doubling、S_eq_E_doublingは有限列挙値のdecide証明であり、全記録の一般式ではない。

## 4. 形式化の範囲

**main**：[lakefile.toml][lake]・[lean-toolchain][toolchain] はLean 4.33.1、Mathlib 0df444a360eaa60ab8c11dca51a86af692955474、Formal Conjectures 8323e878b83fcd7f4a448256069352a265460d75を固定。軽量ResearchDefs/Lemmasと素数・Bridge/Baseline側を分離。[DECLARATIONS.json][decl] は204モジュール、2695宣言（定義等を含む）。[canonical CI][ci] は指定モジュールbuild、Bridge/Baseline、宣言数低下・未登録、主要宣言の#print axiomsとsorryAxを点検。許容公理はpropext、Quot.sound、Classical.choice。全定理の独立再監査ではない。[RESEARCH_PROTOCOL][protocol] が最終証明の別ゲートを定める。[PROVENANCE][prov] に履歴。5E.3.20の [Actions run 34339879873][run] は成功、固定main HEAD自体のpush runは0件（診断更新）。[研究用C++][diag] は有限観測と明記。

**codex/a166944-record-index**：[bdf5e4c…][recordbranch] は記録非有界性・正準帰着・replayの作業時点。末尾 [ReplayLaunch][launch] は実IsMovingHorizonStep等を仮定する補助定理群。mainの台帳の方が後の状態。

**port-v429**：[8f5ffe7…][portbranch] の [専用workflow][portci] は4.29.0-rc3を別に導入、Init・内部依存のcore-onlyを直接leanで検査。通常のlean-toolchainは4.33.1のまま。[Isqrt][isqrt] 置換補題も対象。[HANDOFF][handoff] は当時98/98を報告、[Actions run 43712597060][portrun] は成功。全Mathlib依存・Bridgeの移植完了とは異なる。Prove2Me別環境への再投稿はREADME/HANDOFF時点で未完了（現行API未調査）。

**research/a166944-lts-integration**：[2286036…][lts] の [round-01.md][ltsnote] は2026-12-04のLtS R1/R2（外部PR #753/#19450）との横断統合計画。実正準起点・時計・再発火費用・有限橋の保持を指示。3節の潜在量と残区間重複は紙上・有限検査を含み、未証仮定の解消やLean統合を意味しない。

## 5. 読書順

[HANDOFF][handoff] → [AUDIT_MAP][audit] → [REACH][reach]（有限）→ [GATE_MAP][gate]（条件）→ ResearchDefs/TargetDefs/Bridge → RecordReplayと最終有限証明 → TravelReduction/CanonicalTravel/TravelTarget → PROVENANCE → LtS計画。訂正前の数値や叙述より固定Lean本文を優先し、無条件定理・条件付き含意・有限実測・未証目標を分ける。

[readme]: https://github.com/tara-sooo/A166944-Lean/blob/bd180e3de0fe6e12cc3c3ea25d65a985445344eb/README.md
[defs]: https://github.com/tara-sooo/A166944-Lean/blob/bd180e3de0fe6e12cc3c3ea25d65a985445344eb/A166944/ResearchDefs.lean
[target]: https://github.com/tara-sooo/A166944-Lean/blob/bd180e3de0fe6e12cc3c3ea25d65a985445344eb/A166944/TargetDefs.lean
[upstream]: https://github.com/google-deepmind/formal-conjectures/blob/8323e878b83fcd7f4a448256069352a265460d75/FormalConjectures/OEIS/166944.lean
[bridge]: https://github.com/tara-sooo/A166944-Lean/blob/bd180e3de0fe6e12cc3c3ea25d65a985445344eb/A166944/Bridge.lean
[barrier]: https://github.com/tara-sooo/A166944-Lean/blob/bd180e3de0fe6e12cc3c3ea25d65a985445344eb/A166944/RecordBarrier.lean
[replay]: https://github.com/tara-sooo/A166944-Lean/blob/bd180e3de0fe6e12cc3c3ea25d65a985445344eb/A166944/RecordReplay.lean
[boundary]: https://github.com/tara-sooo/A166944-Lean/blob/bd180e3de0fe6e12cc3c3ea25d65a985445344eb/A166944/VerifiedBoundaryRecordExtension.lean
[reach]: https://github.com/tara-sooo/A166944-Lean/blob/bd180e3de0fe6e12cc3c3ea25d65a985445344eb/REACH.md
[canonical]: https://github.com/tara-sooo/A166944-Lean/blob/bd180e3de0fe6e12cc3c3ea25d65a985445344eb/A166944/CanonicalRecord.lean
[travel]: https://github.com/tara-sooo/A166944-Lean/blob/bd180e3de0fe6e12cc3c3ea25d65a985445344eb/A166944/TravelTarget.lean
[ct]: https://github.com/tara-sooo/A166944-Lean/blob/bd180e3de0fe6e12cc3c3ea25d65a985445344eb/A166944/CanonicalTravel.lean
[tr]: https://github.com/tara-sooo/A166944-Lean/blob/bd180e3de0fe6e12cc3c3ea25d65a985445344eb/A166944/TravelReduction.lean
[gate]: https://github.com/tara-sooo/A166944-Lean/blob/bd180e3de0fe6e12cc3c3ea25d65a985445344eb/GATE_MAP.md
[signed]: https://github.com/tara-sooo/A166944-Lean/blob/bd180e3de0fe6e12cc3c3ea25d65a985445344eb/A166944/TwinSignedReserveTarget210.lean
[audit]: https://github.com/tara-sooo/A166944-Lean/blob/bd180e3de0fe6e12cc3c3ea25d65a985445344eb/AUDIT_MAP.md
[stuck]: https://github.com/tara-sooo/A166944-Lean/blob/bd180e3de0fe6e12cc3c3ea25d65a985445344eb/ANALYSIS_WHY_STUCK.md
[spacing]: https://github.com/tara-sooo/A166944-Lean/blob/bd180e3de0fe6e12cc3c3ea25d65a985445344eb/S_IS_RECORD_SPACING.md
[later]: https://github.com/tara-sooo/A166944-Lean/blob/bd180e3de0fe6e12cc3c3ea25d65a985445344eb/A166944/VerifiedLaterRecordExtension.lean
[centre]: https://github.com/tara-sooo/A166944-Lean/blob/bd180e3de0fe6e12cc3c3ea25d65a985445344eb/A166944/TwinCentreClosed.lean
[double]: https://github.com/tara-sooo/A166944-Lean/blob/bd180e3de0fe6e12cc3c3ea25d65a985445344eb/A166944/DoublingReadoff.lean
[lake]: https://github.com/tara-sooo/A166944-Lean/blob/bd180e3de0fe6e12cc3c3ea25d65a985445344eb/lakefile.toml
[toolchain]: https://github.com/tara-sooo/A166944-Lean/blob/bd180e3de0fe6e12cc3c3ea25d65a985445344eb/lean-toolchain
[decl]: https://github.com/tara-sooo/A166944-Lean/blob/bd180e3de0fe6e12cc3c3ea25d65a985445344eb/DECLARATIONS.json
[ci]: https://github.com/tara-sooo/A166944-Lean/blob/bd180e3de0fe6e12cc3c3ea25d65a985445344eb/.github/workflows/verify.yml
[prov]: https://github.com/tara-sooo/A166944-Lean/blob/bd180e3de0fe6e12cc3c3ea25d65a985445344eb/PROVENANCE.md
[run]: https://github.com/tara-sooo/A166944-Lean/actions/runs/34339879873
[diag]: https://github.com/tara-sooo/A166944-Lean/blob/bd180e3de0fe6e12cc3c3ea25d65a985445344eb/research/squarefree_early_L1_residue_audit.cpp
[recordbranch]: https://github.com/tara-sooo/A166944-Lean/tree/bdf5e4c20ae3fc3cbeff7c674d0b9608cf5ebc88
[launch]: https://github.com/tara-sooo/A166944-Lean/blob/bdf5e4c20ae3fc3cbeff7c674d0b9608cf5ebc88/A166944/ReplayLaunch.lean
[portbranch]: https://github.com/tara-sooo/A166944-Lean/tree/8f5ffe7eb58883c3529b129b8d9846a14ce8c38b
[portci]: https://github.com/tara-sooo/A166944-Lean/blob/8f5ffe7eb58883c3529b129b8d9846a14ce8c38b/.github/workflows/verify-v429.yml
[isqrt]: https://github.com/tara-sooo/A166944-Lean/blob/8f5ffe7eb58883c3529b129b8d9846a14ce8c38b/A166944/Isqrt.lean
[handoff]: https://github.com/tara-sooo/A166944-Lean/blob/bd180e3de0fe6e12cc3c3ea25d65a985445344eb/HANDOFF.md
[portrun]: https://github.com/tara-sooo/A166944-Lean/actions/runs/43712597060
[lts]: https://github.com/tara-sooo/A166944-Lean/tree/2286036cdeb3a4c6e417e77128fde053fcf41c2e
[ltsnote]: https://github.com/tara-sooo/A166944-Lean/blob/2286036cdeb3a4c6e417e77128fde053fcf41c2e/research/a166944-lts-integration/round-01.md
[protocol]: https://github.com/tara-sooo/A166944-Lean/blob/bd180e3de0fe6e12cc3c3ea25d65a985445344eb/RESEARCH_PROTOCOL.md
