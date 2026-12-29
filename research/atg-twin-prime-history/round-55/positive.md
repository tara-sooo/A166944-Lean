# A uniform lower bound after removing the best log slope

Throughout this note use the external marked-divisor input in [transfer §1](transfer.md). No finiteness of the twin set is assumed. The argument only needs first and second powers. All estimates are on paper.

Let $\mathcal F$ be a fixed finite-dimensional real space of completely additive functions on positive units modulo 6 satisfying

$$
        |F(q)|\ll_F\log q,\qquad F(q)-F(D(q))=O_F(1/q)          \tag{1}
$$

on primes $q>3$. Suppose no nonzero function in the space is proportional to $\log$. For any fixed norm on this space there is a constant $c_0>0$ such that

$$
 \boxed{\quad
  \inf_{b\in\mathbb R} E_{\pi_u}\big(F(p)-b\log p\big)^2
                   \ge c_0 u\|F\|^2
             \quad\text{for all sufficiently large }u .\quad} \tag{2}
$$

In particular the ordinary covariance of the values $F(p)$ has the same order lower bound. Indeed for $\|F\|=1$ put $b=E_{\pi_u}F/u$, which is bounded. Subtracting $b\log p$ differs from centering by a bounded amount in $L^2$.

The examples include any fixed list of distinct prime occurrence counts together with $Q$. To check linear independence modulo $\log$, suppose their linear combination is $b\log$ with coefficient $d$ on $Q$. At arbitrarily large $p=1\bmod6$ with $5\mid p-2$, the count differences and the charge difference under the shift are zero. Thus $b=0$. At arbitrarily large $p=5\bmod6$ with $5\mid p+2$, only the charge has a nonzero difference, giving $d=0$. These primes exist by Dirichlet's theorem in two fixed reduced classes modulo 30. On the selected labels themselves the occurrence matrix is triangular with diagonal 1, by strict descent and literal self-counting. This gives independence. Distinct terminal-pair counts are sums of disjoint pairs of these coordinates. The same conclusion holds for their span, with or without the extra charge.

## 1. A mean estimate at a moving slope

Use dyads $I_{nh}$, $h=\log 2$, $n$ a positive integer, and abbreviate their reciprocal expectations and harmonic masses by $E_n,Z_n$. We first work on this grid. Take $F$ of norm one, $G=F-b\log$ with $b$ in any fixed bounded interval. All constants below are uniform there. Put

$$
 V_n=\sum_{q\le 2^n}G(q)^2/q,\qquad
 A_n=\sum_{q\le 2^n} m_q G(q),\qquad
 m_q=\sum_{l\ge1}\frac1{\varphi(q^l)}=\frac q{(q-1)^2},
 \qquad B_n=E_n G^2 .
$$

Prime sums start at 5. There is a uniform positive lower bound for $V_n$ for all sufficiently large $n$. Evaluations on all primes separate the space spanned by $\mathcal F$ and $\log$ by complete additivity, so finitely many of them already do. Use norm equivalence on that finite set.

Use [transfer](transfer.md) at $k=2$, $X=2^n$, $u=nh$. For some fixed $\delta>0$ we have

$$
              |E_nG-A_n|\ll n^{-\delta}\sqrt{V_n+B_n}.         \tag{3}
$$

Here we need relative precision even if the fluctuation is tiny. Keep $T_*=\sum_{q\le R}v_q(D(p))G(q)$ including powers. In this note $v_q$ denotes multiplicity. By §2 of the transfer note powers with exponent at least two may be truncated at $u^{C_A}$ at arbitrary inverse-power cost. Their omitted harmonic terms are also negligible by convergence at exponent $3/4$ and $|G(q)|\ll\log q$. Apply (1) there to the single prime powers, obtaining $A_n$ with error $O(u^{-\tau}\sqrt{(1+\log u)V_n}+u^{-A})$, plus $O(u^{(\alpha-1)/2}\sqrt{V_n})$ for $R<q\le X$. The same transfer on $G(q)^2$ and the $\Omega$ cap of §2 give $E_n T_*^2\ll (1+\log u)^2 V_n$.

The event $\mathcal D$ of a divisor $r>R$ has probability $\ll u^{\alpha-1} H^{O(1)}$, by summing the two-prime upper sieve for $r,ar\pm2$ over $a\le3\exp(2u^\alpha)$, including $a=1$. On its complement $G(p)=T_*+O(1/X)$ by (1) here. On $\mathcal D$ apply Cauchy–Schwarz to $G(p)$ and $T_*$ separately. This proves (3). A stronger estimate for later use is

$$
                 E_n[\mathbf1_{\mathcal D} T_*^2]
                              \ll n^{-\delta} V_n.             \tag{4}
$$

Indeed each distinct $q$ in this truncated sum on $\mathcal D$ is a nonlargest member of a pair $q,r$ with $qr>R$. Use (2) of the transfer note allowing $r>R$, multiplying by the square of the $\Omega$ cap to cover multiplicities and the square of a sum. In particular no upper for $G(r)^2$ on a prescribed progression is needed.

Since $m_q=1/q+O(q^{-2})$ and $Z_n=1/n+O(n^{-2})$, (3) gives

$$
 |A_{i+1}/(i+1)-A_i/i|\ll i^{-2-\delta}\sqrt{V_i+B_i}
$$

for a possibly smaller $\delta>0$, using $|A_i|\ll\sqrt{(1+\log i)V_i}$. Sum backwards to any sufficiently large fixed starting index $j\le n$. As $\sum_{j\le i<n} B_i/i\ll V_n$, Cauchy–Schwarz gives

$$
                |A_j-(j/n)A_n|\ll j^{-\delta}\sqrt{V_n}.       \tag{5}
$$

For example the $B_i$ part after multiplication by $j$ costs at most $Cj\sqrt{V_n}(\sum_{i\ge j}i^{-3-2\delta})^{1/2}$. This also holds for real $j$ in the range, defining $A_j$ by its cutoff. A partial bin has harmonic mass $O(1/j)$, giving an extra $O(j^{-1/2}\sqrt{V_n})$ and $O(|A_n|/n)$. Bounded lower bins can be absorbed in the constant. The calculation uses the same $b$ throughout $[j,n]$.

## 2. Positivity of the diagonal on the selected scale

For the current $n$ only choose $b$ so $A_n=0$. This is a weighted average of $F(q)/\log q$ and hence bounded. Keep $V_n$ at this choice. We claim, writing $m(n)=\lfloor\log R/h\rfloor$,

$$
                       E_nT_*^2\ge V_{m(n)}-O(n^{-\delta}V_n). \tag{6}
$$

On the diagonal, $v_q^2=\sum_{l=1}^{v_q}(2l-1)$. The prime-power transfer gives

$$
 \sum_{q\le R} d_q G(q)^2+O(n^{-\delta}V_n),\qquad
 d_q=\sum_{l\ge1}(2l-1)/\varphi(q^l)=q(q+1)/(q-1)^3.
$$

For distinct primes the main term is, to the same accuracy,

$$
                   \sum_{qr\le R,\ q\ne r} m_q m_r G(q)G(r).   \tag{7}
$$

Here are the boundary details for (7). Truncate all powers of exponent at least two at $u^{C_A}$ as before. For $q^l r^j\le R$ use (1) of the transfer note on the actual prime-power products. The absolute main mass is $O((1+\log u)V_n)$, so relative errors are harmless. The remaining actual terms have $qr>R/u^{2C_A}$ and are bounded by (3) there. On the model side the change from the power-product cutoff to $qr\le R$ is confined, apart from negligible tails, to $R/u^{2C_A}<qr\le R$. Split by the smaller factor. For fixed smaller $q$, the larger $r$ has log-height $\gg u$ in a log interval of length $O(\log u)$ and hence reciprocal mass $O((1+\log u)/u)$. Cauchy–Schwarz, paying $O(1+\log u)$ for the sum over the smaller partners on the other side, bounds this change by $O((1+\log u)V_n/\sqrt u)$.

Insert the equal primes into (7) and subtract them. The resulting unrestricted sum is

$$
                    \sum_{q\le R} m_q G(q) A_{\log_2(R/q)} .
$$

For $\log_2(R/q)\ge\sqrt n$ use (5) and $A_n=0$, gaining a fixed negative power of $n$ after Cauchy–Schwarz. For smaller arguments the outer primes have reciprocal mass $O(n^{-1/2})$, and $|A_j|\ll\sqrt{(1+\log n)V_n}$ suffices. Thus the unrestricted sum is $O(n^{-\delta}V_n)$. The diagonal subtraction costs at most $\sum_{q\le R} m_q^2 G(q)^2$. Since

$$
    d_q-m_q^2-\frac1q
           =\frac{3q^3-7q^2+4q-1}{q(q-1)^4}>0\qquad(q\ge5),
$$

this proves (6). Allow $\delta$ to decrease at each of these finitely many estimates.

## 3. A scalar delay inequality with leading coefficient one

Define the two independent minima

$$
 D_n=\min_b\sum_{q\le2^n}(F(q)-b\log q)^2/q,\qquad
 W_n=\min_b E_n (F-b\log)^2 .
$$

The letter $D_n$ here denotes a residual sum, separate from the eligible neighbour $D(p)$. At the mean-zero choice in §2, $V_n\ll (1+\log n)D_n$. Indeed if $b_*$ minimizes the harmonic square, then
$|A_n(F-b_*\log)|\ll\sqrt{(1+\log n)D_n}$, while $\sum m_q\log q\asymp n$ and $\sum(\log q)^2/q\ll n^2$. This bounds the change in slope. Both choices are uniformly bounded.

Equations (4) and (6) give $B_n\ge D_{m(n)}-O(n^{-\delta}V_n)$ by restricting to the complement of $\mathcal D$, where the error is exponentially small. To take the dyad minimum, use the exact projection formula

$$
 W_n=B_n-\frac{(E_n G\log p)^2}{E_n(\log p)^2}
       \ge B_n-O(n^{-2\delta}(V_n+B_n)).
$$

The estimate follows from (3) at $A_n=0$ and $\log p=nh+O(1)$. Hence for some $\rho>0$,

$$
 W_n\ge D_{m(n)}-C n^{-\rho} D_n,\qquad
 D_{n+1}\ge D_n+Z_n W_n.                                     \tag{8}
$$

The second inequality uses that the minimum of the sum is at least the sum of the separate minima. This is why the temporary choice $A_n=0$ does not have to be consistent across scales.

Here $m(n)=n-O(n^\alpha)$, $m(n)<n$. With $0<r<\min(\rho,1-\alpha)$, set $f(n)=n+n^{1-r}$. For large $n$,

$$
 f(n+1)-f(n)\le1+(1-r)n^{-r}
    < Z_n\big[f(m(n))-C n^{-\rho} f(n)\big]
           =1+n^{-r}+o(n^{-r}).
$$

As $1-CZ_n n^{-\rho}>0$, (8) permits forward comparison with a sufficiently small positive multiple of $f(n)$. Choose it first on a finite initial interval starting after the uniform separation by finitely many primes and ending when $m(n)$ stays past that start and the comparison holds. Thus $D_n\gg n$, so $W_n\gg n$ as well. The argument on any translate of the grid is identical with $2^n$ replaced everywhere by $2^{n+\theta}$, $0\le\theta<1$. The same separation set and a larger fixed starting interval work uniformly. This proves (2).

## 4. Interpretation for a finite set of terminal pairs

Let $F$ now be the vector of counts of distinct fixed terminal pairs, optionally enlarged by $Q$. For every real linear functional on this vector, the lower bound (2) applies to its scalar value, with constants uniform on the unit sphere. In [the covariance identity](covariance.md), this makes $C_F$ strictly positive definite on the space perpendicular to $c_F$. If $T_E(\infty)<\infty$, the full limiting harmonic matrix $C_F+c_Fc_F^{\mathsf T}T_E(\infty)$ is strictly positive definite by $D_n\gg n$. Under finite $E$ it is also the limiting dyadic covariance divided by log-height.

This argument proves a lower for the variance in every real direction, with a constant depending on the selected coordinates. It neither produces new terminal coordinates nor bounds the least eigenvalue uniformly as the number of coordinates grows.
