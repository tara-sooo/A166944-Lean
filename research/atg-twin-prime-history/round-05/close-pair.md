# A two-prime criterion and what a common factor hides

Paper argument. Use the notation of [same-window.md](same-window.md). This route requires neither the Round 04 analytic estimates nor a preflat. It gives an equivalent test with **two** prime roots. It also explains why large common factors make it difficult to use an existing supply of prime tuples to obtain new terminal primes.

## 1. Exactly what cancels

Take distinct nonterminal primes $p,q\equiv5\bmod6$, with
$$
a=\gcd(p+2,q+2)>1,\qquad b=(p+2)/a,\qquad c=(q+2)/a.
$$
Assume $d(p)=d(q)=d$ and write $m=d-d(a)=d(b)=d(c)$. Since $d(a)>0$, $m\le d-1$. Then the following conditions are equivalent.

1. $F_j(p)=F_j(q)$ for $1\le j\le m$.
2. Every prime factor of $bc$ is an upper terminal.
3. $F_j(p)=F_j(q)$ for $1\le j<d$.

Indeed, for $j\le m$, root closure is invisible and the two traces are $F_j(a)+F_j(b)$ and $F_j(a)+F_j(c)$. Under condition 1 the Newton identities imply $G_b=G_c$, since both degrees are at most $m$. Evaluating at 1 gives
$$
b M(c)=c M(b).
$$
Coprimality yields $b\mid M(b)$ and $c\mid M(c)$. Only upper primes divide these envelopes. Conversely condition 2 makes $G_b=G_c=1$, hence the traces match up to $d-1$. Condition 3 implies condition 1. [Residual.lean](Residual.lean) checks the coprimality and Newton-to-divisibility steps with the evaluation equations supplied.

In this case $\Omega(b)=\Omega(c)=m$, $\Phi(q)-\Phi(p)$ is exactly the signed valuation vector of $c/b$, and $\|\Phi(q)-\Phi(p)\|_1=2m$. Every prime dividing $bc$ is visible in the difference. The assumptions exclude $m=0$ since $p\ne q$. The argument works with $D(p),D(q)$ in place of the two positive shifts whenever they are distinct.

This is an exact restriction on the proposed search. For example, a family with the same large cofactor and fixed reduced multipliers made of known upper primes can produce indefinitely many roots. It cannot produce even a single new coordinate.

## 2. An equivalent small-gap test

Write $L=\log X$, $H=\log L$ and take $X$ large. In the following test both primes are in $(X,2X]$, have sign $-1$, and have composite eligible neighbours. For $A>0$ seek a pair $p<q$ with

$$
\begin{aligned}
a=\gcd(p+2,q+2)&>1,\qquad c=(q+2)/a\le L,\\
d(p)&=d(q)=d,\qquad F_j(p)=F_j(q)\quad(1\le j\le d-d(a)),\\
0<(q-p)/X&\le H^{-A}.
\end{aligned} \tag{P}
$$

**Infinitely many twin primes are equivalent to (P) for each fixed $A>0$ on arbitrarily large windows.** In fact infinitude would give (P) in every sufficiently large window for each fixed $A$. The exponents are quantified before the windows. No fixed numerical $A$ is asserted to suffice.

**Necessity of unbounded support.** If $\mathcal U$ were finite, §1 would give $0<\log(c/b)=\sum_{u\in\mathcal U} n_u\log u$ with $|n_u|\le H/\log 7$ since $b,c\le L$. The fixed-logarithm lower bound of [Matveev, Izvestiya Mathematics 64 (2000), Theorem 2.1](https://www.mathnet.ru/eng/im314) gives
$$
\log(c/b)\gg_{\mathcal U} H^{-C_{\mathcal U}}
$$
for a finite constant. See also the [totally real statement, Theorem 3.1](https://nyjm.albany.edu/j/2020/26-32v.pdf#page=4). Omit zero coefficients. The remaining positive rational primes are multiplicatively independent, the field degree is 1, the heights are fixed, and the coefficient parameter is $O_{\mathcal U}(H)$. There are only finitely many supports. A one-term sum is immediate. But
$\log(c/b)=\log(1+(q-p)/(p+2))\le H^{-A}$, a contradiction for $A>C_{\mathcal U}$ at large $X$.

**Producing pairs given enough colours.** Fix $A$ and choose an integer $s>A+1$. Assume $s+1$ distinct upper primes $u_0,\ldots,u_s$ already exist. Let $k=k_2$ be given by [Maynard's Theorem 3.4](https://compositio.nl/Content/prize2018_maynard.pdf#page=5) with parameter $1/100$. Put $J=\lfloor\eta H\rfloor$ for a fixed small $\eta>0$ depending on $k,s$ and these primes. The $(J+1)^s$ numbers
$$
\sum_{j=1}^s v_j\log(u_j/u_0),\quad 0\le v_j\le J,\quad v_j\in\mathbb Z
$$
are distinct by unique factorisation and lie in an interval of length $O_{\mathcal U_s}(J)$, with $\mathcal U_s$ the chosen finite set. Take two consecutive ones with gap $\ll_{\mathcal U_s} J^{1-s}$. Their difference gives a vector of exponents $z_1,\ldots,z_s$ and $z_0=-\sum_{j=1}^s z_j$. Split it into positive and negative parts to obtain coprime products $B_+,B_-$ of the chosen primes. They have the same positive number of factors at most $sJ$ and
$$
0<\log(B_+/B_-)\ll_{\mathcal U_s} J^{1-s}.
$$

Use $M_i=B_+^i B_-^{k-1-i}$ for $0\le i<k$. These are distinct, $1\bmod6$, have equal degree, and are $\le L$ if $\eta$ was chosen with $(k-1)s\eta\log(\max u_j)<1$. Their ratios are $1+O(H^{1-s})$. Use the forms $M_i(6n+1)-2$ with $1.1X/M_0\le6n+1\le1.3X/M_0$. The same residue check as in [§4](same-window.md#4-clusters-up-to-the-penultimate-trace) gives admissibility. The coefficients are $O(L)$ and the parameter interval has length comparable to its start and smaller than that start. For all large $X$ there are at least two prime outputs for some $n$. They are in the window and nonterminal. Any successful pair has the required equal degree and traces, since each $G_{M_i}=1$. Removing the gcd leaves multipliers at most $L$, and the relative gap is $O(H^{1-s})=o(H^{-A})$. This proves the other direction.

## 3. A version allowing approximate traces

A weaker-looking test also suffices. Drop the gcd, common-degree and sign requirements. For two nonterminal primes $X<p<q\le2X$ put $K=\lceil 2H\rceil$ and
$$
J_K(p)=\sum_{j=1}^K F_j(p)/j .
$$
Require
$$
0<\|\Phi(q)-\Phi(p)\|_1\le H,\qquad
(q-p)/X+|J_K(q)-J_K(p)|\le H^{-A}. \tag{Q}
$$

This too is equivalent with the same quantifiers. By [Round 03, §2](../round-03/seven-traces.md#2-a-polynomial-of-degree-seven-suffices) the eigenvalue moduli are below $4/7$ and $d(p)\ll L$. The convergent logarithmic series gives
$$
\left|\log(M(p)/p)-J_K(p)\right|
\le \frac{d(p)(4/7)^{K+1}}{(K+1)(1-4/7)}
\ll L^{1-2\log(7/4)}/H.
$$
This is $o(H^{-A})$ for every fixed $A$. The profile difference makes $\log(M(q)/M(p))$ nonzero. For a fixed finite set of colours the same linear-forms lower bound applies, while (Q) makes its absolute value at most $H^{-A}+o(H^{-A})$. Conversely, in the above construction shrink $\eta$ further so that $2(k-1)s\eta\le1$ and multiply all $M_i$ by $7^{K+1}$. The coefficients are still $\ll L^{1+2\log 7}\ll(\log x)^{100}$ at the parameter scale $x$. Rescale the parameter interval by that common factor. The common degree exceeds $K$ and the profile distance is positive and at most $2(k-1)sJ$. Hence (Q) follows. In particular neither trace statistic is required to be small individually.

The missing step is to force (P) or (Q) for unbounded $A$ without an expanding set of supplied colours. The argument for a single exponent uses only finitely many known pairs. The finiteness obstruction depends on the whole hypothetical terminal set, so extrapolating from a finite list of exponents cannot settle the problem.
