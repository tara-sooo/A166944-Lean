# How many different primes can realise one quotient?

Paper argument, 2026-12-28. The analytic inputs are [Radomskii's Theorem 1.2](https://doi.org/10.4213/im9544e) and a fixed-logarithm lower bound of [Matveev](https://www.mathnet.ru/eng/im314). The finite checks are listed in the [round index](README.md).

## 1. A measurement on the primes themselves

Set $Q=6^n$, $h=Q^2$, $B=2^h$. Work **at** height $B$, in $(B/2,B]$. Consider primes $b<c$ in this interval with

$$
 b,c\equiv23\pmod {30},\qquad Q\mid c-b,\qquad 0<Q(c-b)\le b. \tag{1}
$$

Both are of lower sign and both neighbours $b+2,c+2$ are composite. For a lower prime in this class, descend through the prime factors of its neighbour, and continue by the [eligible-neighbour rule](../round-06/ratio-count.md#1-observable). Write $d$ for the number of leaves, $M$ for the product of upper labels, and $F_j$ for the traces of the [normalised matrix](../round-03/seven-traces.md). Keep pairs with

$$
 d(b)=d(c)=d,\qquad F_j(b)=F_j(c)\quad(1\le j<d). \tag{2}
$$

Label a pair by $(c+2)/(b+2)=v/u$ in lowest terms, writing $b+2=gu$, $c+2=gv$. Let $W_n$ be the largest number of pairs with **one and the same label**, zero for an empty set. The label is allowed to change with $n$. For a fixed label, different pairs give different left primes and different right primes. We do not assert disjointness across the two sides.

Here $g\equiv25\bmod30$. In fact $g$ is divisible by 5 and prime to 6, and (2) forces both reduced factors to be products of primes in
$\mathcal U=\{w\ge7:w,w-2\text{ prime}\}$, all $1\bmod6$. More precisely the [common-factor argument](../round-05/close-pair.md#1-exactly-what-cancels) applies since $g>1$. For $d(b)=d(c)$ it gives the equivalences

$$
 (2)\quad\Longleftrightarrow\quad
 (b+2)M(c)=(c+2)M(b)
 \quad\Longleftrightarrow\quad
 u,v\text{ supported on }\mathcal U,\quad\Omega(u)=\Omega(v).
 \tag{3}
$$

Here $\Omega$ counts prime factors with multiplicity. For the first implication, the common contribution cancels through $d-d(g)\le d-1$ and Newton's identities give equal residual polynomials. Evaluate at 1. For the second, multiplicativity on the children gives $uM(v)=vM(u)$, so $u\mid M(u)$ and $v\mid M(v)$. Every factor is then upper. Conversely such factors have normalised polynomial 1, so the two root polynomials differ only at order $d$. The last traces differ by $2d(1/M(b)-1/M(c))>0$.

The test defining $W_n$ uses no catalogue of upper primes. Computationally one can group the integers $b+2$ by the product remaining after removing all upper factors, together with the **number** of factors removed. Two such keys coincide exactly in (2), by (3). This alternate implementation does use a finite catalogue.

## 2. Bounds and a criterion

For all sufficiently large $n$ the following bounds hold.

* For **each fixed** $r\ge5$ supplied distinct upper primes, there is a constant $C_r$ depending on the list such that
  $$
  W_n\ \ge\ B\exp(-C_r h^{1/(r-2)}). \tag{4}
  $$
  The construction can require $d\ge h^{1/(r-2)}$. In particular $r=102$ gives the exponent $1/100$, with [the finite input checked in Lean](Colours.lean).
* If $\mathcal U$ is finite, there is some $\gamma>0$ such that
  $$
  W_n\ \le\ B\exp(-h^\gamma). \tag{5}
  $$
  The exponent depends on the entire putative list. There is no comparison here showing $\gamma>1/100$.

Consequently infinitude of twin primes is equivalent to

$$
 \text{for every fixed }\eta>0,\quad W_n\ge B\exp(-h^\eta)
 \quad\text{for arbitrarily large }n. \tag{6}
$$

One may replace “arbitrarily large” by “all sufficiently large” in (6). Indeed, under infinitude take $1/(r-2)<\eta$ and absorb the constant in (4). If there are finitely many, (5) rules out even the weaker quantifier for $\eta<\gamma$. A single fixed exponent in (4), or the weaker statement $\log W_n\sim\log B$, does not give (6).

## 3. Lower bound on the cost of one label

Let $\mu_n$ be the minimum of $\log v$ over all coprime $1\le u<v$ supported on $\mathcal U$ with equal $\Omega$, $Q\mid(v-u)$ and $Q(v-u)\le u$. Let $\mu_n^\circ$ be the maximum, over primes $\ell>3931$, of the analogous minimum when $\ell$ is forbidden. The minima exist by the construction below. Only primes dividing one chosen minimising pair can change the first minimum, so the maximum is attained. Since $v-u\ge Q$, both minima are at least $\log h$.

For every nonempty fibre, $(g,6)=1$ and (1) imply both reduced contacts. Distinct pairs give distinct $g$, all at most $(B+2)/v$. Thus, when $W_n>0$,

$$
 \mu_n\le D_n:=\log((B+2)/W_n). \tag{7}
$$

See [Fibre.capacity](Fibre.lean). For finite $\mathcal U$, write $\log(v/u)$ as a nonzero integral linear form in logarithms of its elements. The exponents have absolute value $\le\log v/\log 7$. By Matveev, in the [totally real statement, Theorem 3.1, p. 4 of the PDF](https://nyjm.albany.edu/j/2020/26-32v.pdf#page=4),

$$
 Q^{-1}\ge\log(v/u)\gg_{\mathcal U}(1+\log v)^{-C_{\mathcal U}} .
$$

Drop zero coefficients. Distinct rational primes are positive, totally real and multiplicatively independent, the field has degree 1, all heights are fixed and the coefficient parameter is $O_{\mathcal U}(1+\log v)$. There are finitely many subsets to consider. Thus $\mu_n\gg h^{1/(2C_{\mathcal U})}$ for large $n$, giving (5) after reducing the exponent to absorb constants.

## 4. How the fixed exponent is obtained

Given $r$ colours $w_0,\ldots,w_{r-1}$ and a fixed $a\ge1$, choose $J=\lceil C h^{1/(r-2)}\rceil$. Form all the distinct products

$$
 w_0^{(r-1)J-\sum t_i}\prod_{i=1}^{r-1}w_i^{t_i},
 \qquad 0\le t_i\le J .
$$

They have equal degree. Sort them by residue modulo $Q$ and by half-open intervals of log length $1/(aQ)$. Their logarithms range over length $O_r(J)$ with constants depending on the list. Hence there are at most $O_{a,r}(Jh)$ cells. For $C$ sufficiently large, $(J+1)^{r-1}$ exceeds this count. Divide the larger member of a colliding pair by the smaller and cancel their gcd, a unit at 2 and 3. The resulting $v/u$ satisfies

$$
 Q\mid v-u,\qquad 0<\log(v/u)\le 1/(aQ),\qquad \log v\ll_{a,r} h^{1/(r-2)}. \tag{8}
$$

Taking $a=2$ ensures $Q(v-u)\le u$ by $e^x-1\le2x$ on $[0,1]$. The 102 colours through 3931 survive every exclusion used in $\mu_n^\circ$. In particular $\mu_n^\circ=O(h^{1/100})$. For **any** fixed list of size $r$, the same upper bound with exponent $1/(r-2)$ holds for the minimum restricted to that list, without exclusions.

## 5. Uniform transfer into the short list of slopes

We prove the other side of (7). There are absolute constants $s,C$ such that, eventually,

$$
 \mu_n\le D_n\le C\mu^\circ_{n+s}. \tag{9}
$$

We give the construction also for (4). Fix a requested number $m_0\ge2$ of simultaneous primes. By [A. O. Radomskii, *Primes in tuples and Romanoff's theorem*, Izv. Math. 89 (2025), Theorem 1.2, p. 126](https://doi.org/10.4213/im9544e), one may fix $k$ so large that $C_{\rm R}^{-1}\log k\ge m_0$. For all sufficiently large $x$, this fixed $k$ lies in the stated range $[C_{\rm R},c(\log x)^{1/4}/\sqrt{\log\log x}]$. There exists a prime $p_0>0.9\log\log x$ such that for any $k$ distinct forms $a_i t+b_i$ with positive integer coefficients, coprime within each form,

$$
 a_i\le e^{c_0\sqrt{\log x}},\quad p_0\nmid a_i,\quad
 b_i\le x e^{c_0\sqrt{\log x}},
$$

at least $x/((\log x)^k e^{C_{\rm R} k})$ integers $x\le t<2x$ give $m_0$ or more prime values. We use the quantifier order here. This result accommodates larger slopes than the polylogarithmic hypothesis used in Round 06.

Set $K=k-1$, fix $s$ with $6^s\ge4K$, put $H=\mu^\circ_{n+s}$, and choose $J=\lceil H\rceil$. For (4) instead take $H$ to be a bound from (8) at $n+s$ for the chosen fixed list, enlarged so $H\ge h^{1/(r-2)}$ and $H\ge \log h$. In both cases $H=o(\sqrt h)$. Set

$$
 A_0=25\cdot7^J,\quad x=\left\lfloor{B\over 60 A_0 e^{K H}}\right\rfloor.
$$

Now $\log x\sim h\log 2$. Choose $p_0$ from the theorem **before selecting** the fraction. For (9), $p_0>3931$ eventually, so by definition we can choose $u,v$ at level $n+s$, avoiding $p_0$, with $\log v\le H$. For (4), $p_0$ eventually exceeds the largest prime on the fixed list. In either case put $w_i=u^{K-i}v^i$ for $0\le i\le K$. Then $w_i\le e^{KH}$ and

$$
 {w_K\over w_0}\le \exp(K/(6^s Q))\le 1+1/(2Q),\qquad
 w_i\equiv w_0\bmod Q.
$$

Use the translated forms

$$
 T=\left\lfloor{B\over 10 A_0 w_0}\right\rfloor,\quad
 A(t)=A_0(6(t+T)+1),\qquad b_i(t)=A(t)w_i-2.
$$

The slopes are $6A_0w_i=e^{O_k(H)}$, coprime to $p_0$. Each intercept is positive, odd, prime to $A_0w_i$ because the remainder is $-2$, and $-1$ modulo 3. The intercepts are $O(B)$, and $B/x=e^{O_k(H)}$. Both size bounds follow from $H=o(\sqrt h)$. The $w_i$ are strictly increasing. The contribution of $6T A_0 w_0$ is $0.6 B+o(B)$, and that of $6t A_0 w_0$ is at most $0.2 B$. Thus $B/2<b_i(t)\le B$ for large $n$, and $b_i(t)\equiv23\bmod30$ since $A_0\equiv25\bmod30$ after multiplication by any integer $1\bmod6$. All differences are divisible by $Q$ and $Q(b_j-b_i)\le(b_i+2)/2\le b_i$ for $j>i$.

Choose the same two successful indices $i<i+j$ for at least a $1/\binom{k}{2}$ share of the successful parameters. Their neighbours have gcd $g=A(t)u^{K-i-j}v^i$ and reduced factors $u^j,v^j$ by [PowerPairs.actual](../round-06/PowerPairs.lean). These give (2), at least $J$ leaves from the common factor, and a **single label** $(v/u)^j$. Distinct parameters give distinct pairs. Their number is at least

$$
 B\exp(-O_k(H+\log h))=B\exp(-O_k(H)).
$$

For (9) take $m_0=2$. For (4) the constants can depend on the fixed list. A larger fixed $m_0$ will be useful for the [second lift](one-missing.md).

## 6. What the reduction costs

At finite support, once every colour is smaller than $p_0$ we may use $H=\mu_{n+s}$ in the construction, since that choice fixes $x$ and the exceptional prime must then avoid the entire support. Thus the lower and upper limits of $\log D_n/\log h$ coincide respectively with those of $\log\mu_n/\log h$. Indeed shifting $n$ by a fixed $s$ changes $\log h$ by a constant, and $\mu_n$ is between $\log h$ and $O(h^{1/100})$. At infinite support both normalised logarithms tend to zero by (4), (7) and (8).

This comparison explains what information the large prime multiplicity can add. The bounds already force $\log W_n/\log B\to1$ with a fixed catalogue. Detecting infinitude requires control of the smaller quantity $D_n$. We have no independent proof that $D_n=h^{o(1)}$. A construction that begins by choosing arbitrarily many colours would assume the desired conclusion.
