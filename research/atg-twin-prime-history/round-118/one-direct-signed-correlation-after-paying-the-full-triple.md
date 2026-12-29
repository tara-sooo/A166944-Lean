# S0 after payment of the entire true three-factor price

This combines the two independently checked estimates in this round. The common unit is $M=\Pi_2 x/(\log x)^2$ on the half-slab and the root weight is $\log m/\log x$. No random choice of primes is used in the true quantity. The ordinary model is the integer-root measure with $b_w(m)=\mathbf1_{P^-(m)>w}/(L V_0(w))$ and the same $\log m/L$ and literal endpoint conventions; $w=L^A$ for fixed $A>0$. Use the frozen R117 $R,J,I_3,W$.

1. Let $H_T$ be the true-root signed sum of $\mu(N)R(N)(1-J(N)/2)$, $N=m+2$. The $\mu^2$ factor is unnecessary in this signed expression. Write $H_M$ for the same quantity on the ordinary weighted integer model, **not** on a new Chen carrier.
2. Put $K_T=\sum_{p}w_p\mu^2(N)R(N)(1-J(N)/2)-T_{3,T}$, where $T_{3,T}$ is the true count (with identical weight) of the switched triple in S0. Exactly $C_T-D_T=K_T-H_T$. Thus $T_{3,T}$ is paid **in full**, with no supposition about its agreement with the model.
3. The rigorous bounds in [the routing proof](same-chen-W-improved-unsigned-BFI-versus-certified-signed-model.md) give an ordinary signed-model coefficient $j_*<0.201$. The special triple has ordinary model coefficient $I>0.360$ by the same integral certificate. Since $D_M=H_M+T_{3,M}/2$, for all sufficiently large $x$,
$$ H_M<0.021 M. $$
The actual rational upper for the limiting coefficient, from that certificate, is below $0.020635$; the decimals $0.201$ and $0.360$ above are deliberately rounded outwards. The integral proof, not a floating-point simulation, pays for the strict margins.
4. The [true-root, full-price sieve proof](fixed-lewulis-score-positive-signed-residual-threshold.md) gives $K_T>0.107M$ for large $x$ using **classical BFI plus Wu's genuine prime-product distribution**, and $K_T>0.291M$ using the stated **Pascadi v2** factor-specific estimates as well. Plain BFI with only the half-level product switch is not credited with either positivity result.

Hence either of the following would suffice for true twins, on unbounded slabs, without estimating the true switched triple against the model:
$$
 \begin{array}{lll}
 H_T-H_M\le 0.080 M &\Longrightarrow& \#\{p,\ p+2\ \mathrm{prime\ on\ slab}\}\ge0.003 M \quad\text{(classical BFI+Wu)},\\
 H_T-H_M\le 0.260 M &\Longrightarrow& \#\{p,\ p+2\ \mathrm{prime\ on\ slab}\}\ge0.005 M \quad\text{(including Pascadi)}.
 \end{array}
$$
Indeed $0.107-0.021-0.080=0.006$ and $0.291-0.021-0.260=0.010$, before the factor $1/2$ in the true pointwise inequality. These fixed allowances are **unknown hypotheses**, not achieved correlation estimates. A proof of infinitude need not have a positive proportion of $M$; if approaching the weaker R117 inverse-log goal the error budget must be changed accordingly.

The single still unpaid observable is therefore the literal difference
$$
 \sum_{x/2\le m\le x-2}\frac{\log m}{L}\bigl(\mathbf1_{\{m\ {\rm prime}\}}-b_w(m)\bigr)
 \mu(m+2)R(m+2)\bigl(1-J(m+2)/2\bigr).
$$
There is no extra $I_3$ inside this comparison. There are no artificial factors forced in $m+2$. The real progression/marked version in [the predecessor-mark lemma](external-predecessor-marks-preserve-the-signed-Chen-measure.md) has the same value up to $O(M/\sqrt{\log\log x})$, since the displayed multiplier of the centered root measure is bounded on the rough support. The remaining problem is an actual signed correlation. A certified interval for its ordinary-model term, a real upper bound for a different parity, or a minorant for this quantity before the signs are inserted does not establish it.
