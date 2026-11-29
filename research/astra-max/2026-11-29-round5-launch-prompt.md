# Astra Max 第5回投入用プロンプト

以下をAstra Maxの研究セッションに送信してください。

---

tara-sooo/A166944-Lean の Issue #10、研究ブランチ research/min-negative-lean-live-survival で研究を再開してください。最終目標は無条件の双子素数予想の証明、独立検証、Lean形式化です。

まず第5回用の研究引き継ぎ資料と、そこで指定した第4回の証明ノート4本を読んでください。
https://github.com/tara-sooo/A166944-Lean/blob/8cb3738e7f8d3692d7374c9421c6f78ff1915f0f/research/astra-max/2026-11-29-round5-research-brief.md

第4回では旧Target Eの発火回数上限だけで要求密度が排除され、初出順位積 D による新しい直接十分条件が得られました。今回は、既存の指数0.2855～0.2856のplus HIGH集団から、極めて長い最終待機を許す中心への実到達下界を証明してください。

具体的な主目標（Target F）は、L=log R、ell=log L、K=ceil((log ell)^2)、D=∏_i K d_i とし、無限に増大するR列に対して、既存のΩ(R/L²) canonical rootsが D≤L^(5/2) のまま H*=floor(sqrt(R) exp(−L^0.4)) へ真に初回到達することです。d_iは前の新出macro発火（最初ならHIGH）から次の新出macroまでの既知ラベルによる完了移動イベント数に1を加えた値で、小素数発火も再発火も含み、idleは含みません。新出ラベルの積の対象からは初期HIGHラベルrを除きます。最後の新出以降の再発火はDを増やしません。

第4回の二地点roughness評価によれば、この条件を満たす成功根はo(R/L²) 個の例外を除いてsuffix gainがsubpowerとなり、最後の長いidleで近平方根まで上昇します。新しい条件では総発火回数・素数積・gain・変位候補数・distinct endpointの個別上限は不要です。既存の終端評価とsource lowerを確認できれば、Target Fから双子素数予想が従います。

一方、ほぼすべての元根は高さr+R^o(1)の段階で既にD>L^(2−ε)に達します。Target Fが実際に成立し得るかも研究してください。既知時計によるrestricted replayと未知ラベルの割込、初出順位の成長、実際に占有されたtrapの両隣のroughnessを結び付け、上界ではなく実rootの下界を求めてください。

Target Fが厳しすぎる場合は、その障壁を証明した上で、rank sumの改善、複数rough visits、時計と実占有語の相関などによる複雑度制約の緩和、または別の直接証明へ進んでください。一般の H_xi=floor(sqrt(R) exp(−L^(1−xi)))、2≤sigma<2+xi の十分条件も利用可能です。D上限のない単一根の経路（S=sqrt(2R+1)、ceil(3S) suffix ticksまでQP<r−3）、mod2310の低gain witness等も検討してください。密度を要求しない別の無条件証明を発見できるなら優先してください。

.35 pilotとM85（.4）は中間目標であり、直接証明が可能なら飛び越えて構いません。既存の補題や十分条件を増やすだけで終えず、得られた成果を同じ実経路の次の論証に使用してください。旧Target Eを再び目標にせず、有限実験・候補の上界・実根の漸近下界を区別してください。

研究成果、証明ノート、検証コード、実行結果を対象ブランチに逐次commitし、remote readbackで照合してください。commitは中間チェックポイントであり終了条件ではありません。AGENTS.md、README、RESEARCH_PROTOCOL.md、Issue #10と親#1に従い、main/core/他の研究ブランチを不用意に変更しないでください。外部調査・保存には tara-sooo/ChatGPT-Context の BOOTSTRAP.md と関連プロトコルを適用してください。

無条件の証明が得られた場合は全依存定理を検証し、完全な証明、独立検証、Lean形式化へ進めてください。終了時には最強の新規成果、それを使った次の研究段階、未解決の具体的命題、検証状態、保存先を報告してください。

---
