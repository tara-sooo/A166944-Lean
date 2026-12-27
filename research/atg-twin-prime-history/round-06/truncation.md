# Many close prime pairs with the same envelope

There is a large false signal if [the residual test](ratio-count.md#1-observable) is relaxed by omitting a short final segment of the traces. This note gives a paper construction by two applications of Maynard's theorem and a separate explicit Lean example.

## 1. Scope of the obstruction

Use $Q=6^n$, $h=Q^2$, $B=2^h\le\log X$. Keep the genuine nonterminal roots of lower sign, $a=\gcd(p+2,q+2)>1$, the reduced products $b,c$, equal leaf counts $d$, the height and both contacts (1). Put $m=d-d(a)$.

For every fixed $C_0>1$ and all sufficiently large $n$ there are at least $2^{h/5}$ **distinct reduced fractions** $c/b$ in this window such that

* $m\ge C_0\log h$ and the traces agree for $1\le j\le m-\lceil\log h\rceil$,
* $\Phi(p)=\Phi(q)$, so $M(q)/M(p)=1$,
* **each** of $b,c$ has a nonterminal prime factor. The exact residual test fails.

Here $\Phi$ is the full list of colour multiplicities, treated as a vector. The construction needs no growing supply of twin primes. In particular, matching any fixed fraction less than 1 of the required orders can still admit this family, by choosing $C_0$ large. We do not assert such an asymptotic construction for deleting just one or two traces.

## 2. Inner primes

Let $k$ be Maynard's fixed number of forms for two successes in [Theorem 3.4](https://compositio.nl/Content/prize2018_maynard.pdf#page=5) with $\epsilon=1/100$. Request $k$ successes in a separate use of that theorem, taking a fixed $0<\epsilon'<1/100$ so small that $1/\epsilon'>C_0\log 7+3$. Call the corresponding number of forms $k'$. These numbers are independent of $n,X$. Write
$$
Y=2^{h/4},\quad R_0=7^{\lceil C_0\log h\rceil},\quad
A=R_0(6t+1)\in[Y,1.5Y],\quad u_i=1+iQ\quad(0\le i<k').
$$
Use the inner forms $r_i=A u_i-2$. They are admissible, since all are units at 2 and 3, and elsewhere one can take $6t+1\equiv0$. The coefficients are $O_{C_0,k'}(h^{C_0\log 7+1/2})$, in the allowed range since the log of the starting parameter is comparable to $h$. The interval length is comparable to its start and smaller than that start. Thus $\gg Y/(R_0 h^{k'})$ parameters have at least $k$ prime values. For each such $t$ fix any $k$ successful indices $I$.

Each $r_i$ for $i\in I$ is a prime of lower sign with composite neighbour $A u_i$. In particular $r_i$ is larger than every $u_j$ for large $n$. With $d_i=d(A)+d(u_i)$, the [pencil identity](../round-05/same-window.md#1-what-is-measured) gives

$$
\Phi(r_i)=\Phi(A)+\Phi(u_i),\qquad
G_{r_i}=G_A G_{u_i}-2z^{d_i}/M(r_i).
$$

## 3. Outer primes and exact cancellation

Set $U=\prod_{j\in I}u_j$ and $V_i=5r_i U/u_i$. Each $V_i$ is $1\bmod6$. The $V_i=5U(A-2/u_i)$ are strictly increasing and all are $(1+o(1))5UA$, at most $2^{h/4}h^{O_k(1)}\le B$ for large $n$. The factor 5 puts the outer primes in the chosen sign. Apply the outer theorem to
$$
p_i=V_i(6s+1)-2,\qquad
1.1X/(5UA)\le6s+1\le1.3X/(5UA).
$$
The parameter and slope bounds, admissibility and window check are as in [the ordinary transfer](ratio-count.md#4-transferring-one-ratio-to-actual-primes). Let $i<j$ be any two successful indices. Both shifted products have profile
$\Phi(5(6s+1))+\Phi(A)+\Phi(U)$, hence so do the prime roots. This equality uses the actual children of $r_i$ and $r_j$ without any hypothesis on their eventual colours.

Write $g=\gcd(u_i,u_j)$. After removing the full gcd of the shifted products we obtain
$$
b=r_i u_j/g,\qquad c=r_j u_i/g,\qquad c-b=2(u_j-u_i)/g.
$$
Indeed the inner primes are distinct and larger than both $u_i,u_j$. Both residuals are at most $B$, $g$ is coprime to $Q$, and $Q\mid c-b$. Moreover $(c-b)/b=2(u_j-u_i)/(r_i u_j)\le2/r_i<1/Q$ eventually. The common factor contains $5(6s+1)$.

By the inner identity the two reduced polynomials agree below degree $\min(d_i,d_j)$, since their common term is $G_A G_{u_i}G_{u_j}/G_g$. Their degree parameter is
$$
m=d(A)+d(u_i)+d(u_j)-d(g).
$$
Consequently $m\ge d(A)\ge C_0\log h$ and
$$
m-\min(d_i,d_j)+1
=1+\max(d(u_i/g),d(u_j/g))
\le 1+\log(1+k'Q)/\log4\le\lceil\log h\rceil
$$
eventually. We used $4^{d(t)}\le t$ on positive integers coprime to 6. For a prime the stronger bound $4^{d(t)}\le t-1$ follows by induction from at least two factors and $\prod(f_i-1)\le \prod f_i-3$ at a split. The common gcd contributes the same traces and the outer closure is of degree $d>m$. Thus the claimed truncated agreement holds. Complete agreement through $m$ is excluded by the [coprime residual identity](../round-05/close-pair.md#1-exactly-what-cancels), since $r_i,r_j$ are nonterminal.

Finally the largest prime factors of $b,c$ recover $r_i,r_j$. Given the indices these determine $A$ and $t$. There are at most $(k')^2$ possible index choices. The lower bound on the number of distinct ratios is therefore $\gg 2^{h/4}/h^{O_{C_0,k'}(1)}\ge2^{h/5}$ eventually. No relation between successes for different outer tuples is required.

## 4. A finite comparison at the same two places

Take $A=18259=19\cdot31^2$, $u=1$, $v=109$, and
$$
r=A-2=18257,\qquad s=109A-2=1990229.
$$
The primes $p=5\cdot109r-2=9950063$ and $q=5s-2=9951143$ have $a=5$, $b=1990013$, $c=1990229$. At $Q=216$ we have $c-b=216$ and $216^2\le b$. Both histories record $[7,19,31,31,109]$ and $m=4$. Traces 1 and 2 agree, and $F_3(p)-F_3(q)=6/18259$. Here $v-u=108$ and the factor 2 supplies the rest of the divisibility in the difference formula. This example uses that formula directly, outside the sufficient choice $u_i=1+iQ$ of §2.

[Truncated216.lean](Truncated216.lean) verifies the primes, their histories, the reduced contact and the cleared matrix traces. Compare [Pair216.lean](Pair216.lean), whose reduced difference is also 216 and whose residual products pass the full test. The two $2\times2$ blocks of (10) have identical finite prices at **every** prime. A local measurement of the raw gap alone cannot distinguish these examples. The [envelope quotient](envelopes.md) does distinguish them.
