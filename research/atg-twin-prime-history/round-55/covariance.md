# A rank-one terminal term in the covariance of real histories

All asymptotic results here are on paper. The analytic inputs include the stated [Hughes Theorems 3 and 12](https://arxiv.org/html/2612.15815v1), via [R04](../round-04/normal-order.md), [R54](../round-54/charge.md) and [the marked divisor argument](transfer.md). We make no hypothesis on the size of the twin set in §§1–3.

## 1. Statement

Let $F$ take values in a fixed finite dimensional real vector space, be completely additive on positive integers coprime to 6, and satisfy

$$
 \|F(p)\|\ll\log p,\qquad F(p)-F(D(p))=O(1),\qquad
                         F(p)=O(1)\quad(p\in E),
$$

where $E$ consists of primes $p>3$ with $D(p)=p-2e(p)$ prime, $e(p)=\pm1$ representing $p\bmod6$. Use the R04 slope $c=c_F$, put $G(p)=F(p)-c\log p$, and define

$$
 \begin{aligned}
 V(u)&=\sum_{5\le q\le e^u,\ q\ \mathrm{prime}}\frac{G(q)G(q)^{\mathsf T}}q,\\
 T_E(u)&=\sum_{q\in E,\ q\le e^u}\frac{\log q}{q},\\
 B(u)&=E_{\pi_u}G(p)G(p)^{\mathsf T},\qquad
 J_E(u)=E_{\pi_u}\big[\mathbf1_E(p)(\log p)^2\big].
 \end{aligned}
$$

Here $\pi_u$ is the reciprocal prime law on $(e^u,2e^u]$. There is a constant symmetric matrix $C_F$ and a fixed $\delta>0$ such that

$$
 \boxed{\quad V(u)/u=C_F+c c^{\mathsf T}T_E(u)+O(u^{-\delta}).\quad} \tag{1}
$$

At the current dyad,

$$
 \boxed{\quad
 \frac{\operatorname{Cov}_{\pi_u}(G)}{u}
   =C_F+c c^{\mathsf T}\big[T_E(u)+J_E(u)/u\big]+O(u^{-\delta}).
 \quad}                                                        \tag{2}
$$

The same formula holds for $B(u)/u$. Replacing $G$ by $F$ in the covariance changes the error by at most $O(u^{-1/2+o(1)})$ since the log of the root varies by only $\log 2$ within the dyad. $C_F$ alone need not be positive in the slope direction. In (1) both endpoints are counted, by the actual cutoff. The ordinary two-form upper sieve gives $J_E(u)\ll u$ and $T_E(u)\ll 1+\log u$. In particular R54's $O_\epsilon(u^{1+\epsilon})$ becomes $O(u(1+\log u))$, and $O(u)$ in every direction perpendicular to the slope.

Examples include the full lower charge $Q$, counts of any fixed finite list of prime labels, and the counts of their terminal pairs. They may be used together. A pair count adds the occurrences of its two endpoints. It is the multiplicity of the corresponding upper label in the [R02 list](../round-02/PrimeHistoryEnvelope.lean). The total number of leaves, with no restriction on the terminal pair, is another example. The number of vertices is $O(\log p)$ by [R41 §1](../round-41/shallow-omitted-forest-and-terminal-cohorts.md) and branching. A fixed label count has exact shift equality outside finitely many primes. Even the total leaf count has equality across a terminal pair. The charge has shift discrepancy $O(1/p)$, including at terminal pairs.

## 2. The mean is smaller than the square-root scale

By polarization it suffices to prove everything for scalar $F$. Use the notation of [the transfer note](transfer.md) with $k=2$, $h=\log 2$, and let $A(u)=\sum_{q\le e^u}G(q)/q$ on primes above 3. From R54 and dyadic summation we have $B(u),V(u)\ll_\epsilon u^{1+\epsilon}$ for every fixed $\epsilon>0$. We first show that, for some $\delta>0$,

$$
                 a(u):=E_{\pi_u}G(p)=A(u)+O(u^{1/2-\delta}).  \tag{3}
$$

For distinct divisors $q\le R$, apply (1) of the transfer note to $G(q)$. Replacing $1/(q-1)$ by $1/q$ costs $O(1)$. The relative-error term is $\ll u^{-\tau}\sqrt{V(u)(1+\log u)}$. Extra powers cost $O(1)$ in mean. The contribution from $R<q\le X$ to the harmonic sum is $O(u^{(\alpha-1)/2}\sqrt{V(u)})$ by Mertens. On actual nonterminal roots (5) of the transfer note with $m=2$, $\lambda=1+\epsilon$ bounds the large-child $L^2$ norm by $O(u^{(1+\epsilon-\xi)/2})$. The bounded local error is harmless. The terminal roots have probability $O(1/u)$ by the upper sieve and cost $O(1)$ in absolute mean. All exponents of saving in the transfer estimates can be fixed before taking $\epsilon$ small. This gives (3).

Since $Z_u=h/u+O(u^{-2})$ and $A(u+h)-A(u)=Z_u a(u)$, we get

$$
 \frac{A(u+h)}{u+h}-\frac{A(u)}u=O(u^{-3/2-\delta})
$$

with possibly smaller $\delta$. By R04 the slope has been subtracted so that $A(u)/u\to0$. Sum backwards from infinity on any translated grid of step $h$. Thus

$$
                         A(u),a(u)\ll u^{1/2-\delta}.          \tag{4}
$$

## 3. Recovering the exact terminal contribution

Take $T(p)$ from §4 of the transfer note. Its second moment has diagonal

$$
       \sum_{q\le R}G(q)^2/(q-1)+O(u^{-\tau}V(u)+u^{-10})
                 =V(u)+O(u^{1-\delta}) .
$$

Indeed the omitted harmonic bins cost $O(u^{\alpha+\epsilon})$ by R54, and the change in denominator costs $O(1)$. On distinct ordered pairs of product at most $R$, (1) of that note gives as main term

$$
            \sum_{qr\le R,\ q\ne r}
                        \frac{G(q)G(r)}{(q-1)(r-1)} .
$$

The error is $\ll u^{-\tau}(1+\log u)V(u)+O(u^{-10})$ by Cauchy–Schwarz. Restore the diagonal at bounded cost. For each $q$, the inner signed sum is $A(\log(R/q))+O(1)$, at most $O(1+u^{1/2-\delta})$ by (4). The outer absolute sum is $\ll \sqrt{(1+\log u)V(u)}$. Products above $R$ on the real side are bounded by (3) of the transfer note. Consequently $E T^2=V(u)+O(u^{1-\delta})$ for a smaller fixed $\delta>0$. In using (4) we may take the R54 upper with a new arbitrarily small $\epsilon$.

On nonterminals, Cauchy–Schwarz and §4 of the transfer note now allow replacement of $T$ by $G$ at the same type of error. At a terminal $T=0$ and $G(p)=-c\log p+O(1)$. Hence

$$
                       B(u)=V(u)+c^2 J_E(u)+O(u^{1-\delta}).   \tag{5}
$$

The unit cofactor alone supplies the second term. Nonunit cofactors, even fixed ones, are covered by the extra descent in the transfer note. Omitting that step would leave an error at least as large as the signal.

Now $V(u+h)=V(u)+Z_u B(u)$ exactly. The coefficient of $V(u)$ in the difference of normalized sums is $(u Z_u-h)/(u(u+h))=O(u^{-3})$. Furthermore,

$$
 \frac{Z_u J_E(u)}{u+h}
 =\sum_{p\in E\cap I_u}\frac{\log p}p+O(u^{-2})
$$

by the two-prime sieve and $\log p=u+O(1)$. Therefore

$$
 \left[\frac{V(v)}v-c^2 T_E(v)\right]_{v=u}^{u+h}
                                      =O(u^{-1-\delta}).       \tag{6}
$$

Summing gives a finite limit with error $O(u^{-\delta})$. To see that all grid translates have the same limit, a displacement by at most $h$ changes $V(u)/u$ by $O_\epsilon(u^{-1+\epsilon})$ by R54 and changes $T_E(u)$ by $O(1/u)$. This proves (1). Use (5) and (4) to obtain (2), then polarize using finitely many vectors.

## 4. Two distinct questions

For a scalar coordinate with $c\ne0$, (1) identifies **unbounded** $V(u)/u$ with divergence of the endpoint sum $\sum_{q\in E}(\log q)/q$. Infinitely many endpoints alone need not force divergence by counting logic. There is a weaker sufficient test for infinitude. Under a finite terminal set, $V(v)/v$ varies by $O(u^{-\delta})$ over **all** $v\ge u$. Larger recurring increments would contradict this conclusion. Neither growth nor such increments have been established.

For a finite terminal set the limit covariance in (2) is $C_F+c c^{\mathsf T}T_E(\infty)$. The [lower bound](positive.md) rules out a zero direction for distinct fixed pair counts, even after normalizing by the root height. [The higher-moment argument](gaussian.md) determines their limiting distribution in this case. Without the finiteness assumption it applies to any slope-zero combination of bounded terminal rewards.
