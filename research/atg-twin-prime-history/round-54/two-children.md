# A second-moment estimate with two genuine child labels

Paper argument. We use the **relative** [R21 transfer](../round-21/RARE_PRIME_TAG_TRANSFER.md), including its last paragraph for two distinct divisors, as an input. This invokes the second part of Theorem 12 and Lemma 14 of [Hughes, arXiv:2612.15815v1](https://arxiv.org/html/2612.15815v1#S1). We do not assert a new proof of the external theorem. The following estimate treats the product boundary separately. It will be used both for the actual charge and for a choice of weights on paths in the full tree.

Take $P=e^u$, $I_u=(P,2P]\cap\mathbb P$, $h=\log 2$,
$Z_u=\sum_{p\in I_u}1/p$, and $\pi_u(p)=1/(p Z_u)$. Thus $Z_u\sim h/u$. The index $u$ can be real. A dyadic grid below $u$ consists of $v=u-jh$, $j=1,2,\ldots$. Fix $0<a<1/8$ and use

$$
 \mathcal J_u=\{v: au\le v\le(1-a)u\},\qquad
 \mathcal B_u=\bigcup_{v\in\mathcal J_u} I_v .
$$

For $p>3$, $e(p)$ is its representative $\pm1$ modulo 6 and $D(p)=p-2e(p)$. A prime $D(p)$ ends the tree. Otherwise split $D(p)$ into prime factors with multiplicities. Any $q\in\mathcal B_u$ dividing $D(p)$ is a genuine child for large $u$, since $2\exp((1-a)u)<P-2$.

## 1. From a tagged prime estimate to the reciprocal law

Fix $1/2<\alpha<1$. For a tag $0\le g(d)\le1$ on primes or products of two distinct primes, each factor at least $P^a$, supported on $d\le P\exp(-2u^\alpha)$, write $S(g)=\sum_d g(d)/d$. Then

$$
 E_{\pi_u}\sum_{d\mid D(p)} g(d)
   = S(g)+O_{a,\alpha,A}(u^{-c} S(g)+u^{-A}) .                 \tag{1}
$$

Here $c>0$ is fixed and $A$ can be any fixed positive number. One can use ordered pairs by splitting the two orders. Only one sign of $D(p)$ occurs on each prime, and (1) includes both parent classes.

For clarity about the change of measure, take any $z\in[P,2P]$. Split the cumulative log-weighted sum up to $z$ into dyads down to size $P\exp(-u^\alpha/2)$. At every lower endpoint $W$ of those dyads the tags still have factors $\ge W^{a/2}$ and product $\le W\exp(-(\log W)^\alpha)$ for large $u$, allowing a factor 2 in the stopping point. Apply R21 and sum the lengths, costing $O(P(u^{-c} S(g)+u^{-A}))$. Smaller primes cost $O_a(P\exp(-u^\alpha/2))$ by the bounded number of such tags per root and Chebyshev. Subtract the same formula at $P$ and partially sum against $1/(z\log z)$ on $(P,2P]$. The PNT with its classical logarithmic error gives (1) after normalization. The same derivation permits a signed tag, with $S(|g|)$ in the relative error. A bound $u^{O(1)}$ in place of 1 is allowed by rescaling and increasing $A$ for the additive error.

One consequence used below concerns $d_u(q)=\Pr_{\pi_u}(q\mid D(p))$. Retain the subset $\mathcal C_u$ of $\mathcal B_u$ satisfying

$$
                  |q d_u(q)-1|\le u^{-c/2}.
$$

Both the harmonic mass and the sum of $d_u(q)$ over the deleted set are $O_A(u^{-A})$ for every fixed $A$. Indeed use (1) separately on its positive and negative excesses and absorb $O(u^{-c})$ into $u^{-c/2}$. This deduction is a total-mass statement, never a prime number theorem for a specified large modulus.

## 2. The quadratic estimate

For any real $z(q)$ on $\mathcal B_u$ bounded in magnitude by a fixed power of $u$, put

$$
 S_2=\sum_{q\in\mathcal B_u}\frac{z(q)^2}{q},\qquad
 B_1=\sum_{v\in\mathcal J_u}\left|\sum_{q\in I_v}z(q)/q\right|.
$$

Uniformly in the tag, for some fixed $c'>0$ and each fixed $A$,

$$
 \boxed{\displaystyle
 E_{\pi_u}\left(\sum_{\substack{q\in\mathcal B_u\\ q\mid D(p)}}z(q)\right)^2
     \le (1+O_a(u^{-c'}))S_2 + B_1^2 + O_{a,A}(u^{-A}).}        \tag{2}
$$

The sum uses one copy per distinct prime. Constants may also depend on $\alpha$ and the polynomial bound.

The diagonal follows from (1). For distinct labels include complete ordered dyad pairs $(I_v,I_w)$ with $v+w+2h\le u-2u^\alpha$. Apply (1) with their signed product tag. The main terms sum to at most $B_1^2$ since excluding equal labels subtracts nonnegative terms, and the relative error is $O_a(u^{-c} S_2)$ by Cauchy–Schwarz and $\sum_{\mathcal B_u}1/q=O_a(1)$.

Every remaining actual pair $q<r$ has $D(p)=bqr$ with $b\le \exp(3u^\alpha)$. For fixed smaller $q$ the expected number of such partners is

$$
 \ll \frac1{q u}\sum_{b\le\exp(3u^\alpha)} \frac{F_0(b)}b
 \ll u^{\alpha-1}/q,\qquad
 F_0(b)=\prod_{\ell\mid b,\,\ell>3}\frac{\ell-1}{\ell-2}.       \tag{3}
$$

Indeed $q\le\sqrt{(2P+2)/b}$, so the variable $r$ ranges at scale $P/(bq)\gg P^{1/2-o(1)}$. The two forms $r,bqr\pm2$ give exactly [R32, (7)–(8)](../round-32/direct-support-amplification.md), including the bounded cost of the extra prime $q$. The two parent laws there and here have bounded ratio. For the larger label $r$ use only that there are $O_a(1)$ partners at a given root, then (1) on $z(r)^2$. Cauchy–Schwarz on the actual triples $(p,q,r)$ gives for the absolute cross sum

$$
 \ll_a (u^{\alpha-1}S_2)^{1/2}(S_2+O_A(u^{-A}))^{1/2}.
$$

Taking $c'$ smaller if necessary proves (2). In particular one does not have to replace the two tags by independent samples right up to $qr=D(p)$.

## 3. A normalization for composing the estimate

For the later path argument put $n_u=|\mathcal J_u|$ and

$$
 b_{uv}=1/(n_u Z_v),\qquad
 R_u(p,q)=\mathbf1_{q\in\mathcal C_u,\ q\mid D(p)}
                 \frac{b_{uv}}{q d_u(q)}\quad(q\in I_v),
$$

taking deleted entries to be zero without division. The row sums need not equal one. Each good column has exact mean $b_{uv}/q$. If $f(q)$ is polynomially bounded and $|E_{\pi_v} f|\ll_A u^{-A}$ for every fixed $A$ on the child dyads, (2) gives

$$
 E_{\pi_u}(R_u f)^2
 \le (1+o(1))\sum_{v\in\mathcal J_u} b_{uv}^2 Z_v E_{\pi_v}f^2
                   + O_A(u^{-A}).                              \tag{4}
$$

Indeed replace $1/(q d_u(q))$ by $1+O(u^{-c/2})$ in the dyad sums defining $B_1$, then use Cauchy–Schwarz and the deleted-mass bound. The resulting squared term is $O_a(u^{-c})$ times the diagonal plus arbitrary logarithmic savings. The hypothesis on the means will be enforced by the exact column normalization, not by a symmetry of the real prime graph.

For any fixed $0\le s<1$,

$$
 \sum_v b_{uv}^2 Z_v (u/v)^s
   =\frac{\int_a^{1-a} t^{1-s}\,dt}{(1-2a)^2}+o(1).           \tag{5}
$$

This uses $n_u\sim(1-2a)u/h$ and $Z_v\sim h/v$. The limit as $a\downarrow0$ is $1/(2-s)<1$. Also $R_u1\le(1+o(1))/(1-2a)$ row by row since $b_{uv}\sim v/((1-2a)u)$ and the distinct factors use at most $\log D(p)$ in total. Its mean differs from 1 by $O_A(u^{-A})$, so $E_{\pi_u}(R_u1-1)^2=O(a)+o(1)$ with an absolute leading constant. The cutoff $a$ is always fixed before letting the root height grow.
