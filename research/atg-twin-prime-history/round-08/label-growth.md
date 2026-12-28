# Two scales of growth inside a single trace class

Paper argument. Use the [rows, labels and height of this round](cross-gap.md#1-what-is-measured), with $Q=6^n,\ h=Q^2,\ B=2^h$. The prime window throughout is $(B/2,B]$. Write $U(Y)=\#(\mathcal U\cap[1,Y])$, $R=\#\mathcal U$ and
$$
 \kappa=\limsup_{Y\to\infty}\frac{\log(1+U(Y))}{\log Y}\in[0,1].
$$
The distinction between $R=\infty$ and $\kappa>0$ matters.

## 1. Three counts, two limits

Fix $0<\tau<5/12$. Count distinct reduced labels $v/u$ of rows, imposing $v\le B^\tau$.

* $R_n$ counts all such labels.
* $G_n$ counts those realised by at least $B^{1-\tau}/h^3$ different rows in the full window. Call these labels frequent.
* A cluster is a set of primes in which **every** increasing pair is a row with reduced numerator at most $B^\tau$. Let $F_n$ be the largest number of distinct frequent labels occurring inside one cluster. Frequency is tested over the window. Within the cluster each counted label needs only one witness.

These are measurements on prime histories. They do not use a supplied list in their definitions. In particular $F_n$ counts labels in one common degree and trace class. Set empty counts to zero. The label count $F_n$ here is different from the individual matrix traces $F_j(b)$, which always carry a prime argument. For any $Z_n=F_n,G_n,R_n$ we obtain
$$
 \boxed{\displaystyle
 \liminf_{n\to\infty}\frac{\log(1+Z_n)}{\log h}
   =\begin{cases}R-3 & R<\infty,\\+\infty & R=\infty,\end{cases}
 \qquad
 \limsup_{n\to\infty}\frac{\log(1+Z_n)}{\log B}=2\tau\kappa .} \tag{7}
$$
For the first limit the finite value is also the limit on the [certified indices of Round 06](../round-06/area.md). In particular the [102 checked colours](../round-07/Colours.lean) give $F_n\gg h^{99}/(\log h)^C$ for all large $n$ for an absolute $C$. These statements use the actual window, compared with the earlier [sufficient size $\log X\ge h^2$](../round-07/scale.md) for the original counts. The lower bound includes a frequency threshold and a common cluster.

We also get
$$
 \kappa>0\quad\Longrightarrow\quad
 A_n^{\rm cl}\le B^{2-\epsilon}
 \text{ for arbitrarily large }n
 \quad(0<\epsilon<5\kappa/6). \tag{8}
$$
This is one direction under a stronger growth assumption. It does not prove $\kappa>0$. Mere infinitude would suffice for the first limit to be infinite even if the second limit were zero.

## 2. Upper bounds

It suffices to bound $R_n$. Each reduced label has the support and degree property (1) of [the four-root note](cross-gap.md), the congruence $v\equiv u\bmod Q$ and $Q(v-u)\le u$, because the cancelled gcd is a unit at 2 and 3. In the finite case these labels are among the formal vectors counted in [Round 06, area bound §3](../round-06/area.md#3-counting-within-a-fixed-list-of-colours). The list contains 7, 13 and 19. Since $v\le B$ we have $R_n\le2305^2(2h+1)^{R-3}$ on its unbounded certified set. This gives the required liminf upper bound. No assertion that the bound holds on all indices is needed.

For every fixed $s>\kappa$ the Euler product
$$
 C_s=\prod_{p\in\mathcal U}(1-p^{-s})^{-1}
$$
converges. Indeed use $U(Y)\le Y^{s'}$ eventually with $\kappa<s'<s$ and sum over dyadic intervals. Thus the number of supported products up to $y$ is at most $C_s y^s$ by summing their negative $s$ powers. Apply this to both numerator and denominator to get $R_n\le C_s^2 B^{2\tau s}$. Now let $s$ decrease to $\kappa$.

## 3. Transferring a large cell of products

Take $\tau<\sigma<5/12$. Use [the individual progression estimate (1)](progressions.md) with $X=B$ and a fixed smoothness exponent that will cover the slopes. Choose its excluded prime $e_0$ (or 1) **before** forming products. Consider a set of $N$ distinct products $w_i$ of upper primes, all of the same degree, in one residue class modulo $Q$ and one log interval of width $1/(4Q)$. Assume $w_i\le B^\tau$, $N/h\to\infty$, and all slopes $a_i=150w_i$ are smooth as specified there and coprime to $e_0$.

Take $x=\lfloor B/(1500\min_i w_i)\rfloor$ and use the primes among
$$
 P_i(t)=25(6(t+5x)+1)w_i-2,\quad x\le t<2x.
$$
As in [the construction of four primes](cross-gap.md#3-making-primes-from-a-fixed-number-of-slopes), the successful indices at any single $t$ give a cluster. In particular after cancellation the label on $i,j$ with $w_i<w_j$ is $w_j/w_i$ and its numerator is at most $B^\tau$. There is no need for a simultaneous prime theorem with $N$ forms.

We have $a_i\le B^\sigma$ eventually. The image progression covers an interval of length $a_i x\asymp B$ inside $[B/2,B]$ in a reduced class. Thus there are $\gg x/h$ prime values for each $i$, uniformly in the cell. Write $k_t$ for the number of successful indices at $t$. By Cauchy and $N/h\to\infty$,
$$
 \sum_t\binom{k_t}{2}\gg xN^2/h^2.
$$
Indeed $\sum k_t\gg xN/h$, so its mean tends to infinity. For each fixed pair of products distinct parameters give different rows because the first form is strictly increasing. Discard pairs of products with fewer than $B^{1-\tau}/h^3$ successful parameters. They remove at most $N^2 B^{1-\tau}/h^3\ll xN^2/h^3$ incidences. Each surviving pair has a frequent label.

Let $m_t(z)$ count surviving pairs with ratio $z$ at $t$, and $E=\sum_{t,z}m_t(z)^2$. The number of occupied $(t,z)$ is at most $xF_n$. Hence
$$
 F_n\gg\frac{xN^4}{h^4 E}. \tag{9}
$$
We use two different bounds for the number of coincidences $E$.

## 4. Fixed lists and the first limit

Choose any fixed $r\ge8$ upper primes. For large $n$ the exception avoids the entire list. Form the products of [§4 of the four-root note](cross-gap.md#4-fitting-the-slopes-into-the-window) with $J=\lfloor c h\rfloor$, $c>0$ small enough for $w_i\le B^\tau$. Now use log width $1/(4Q)$. There are $\gg h^{r-1}$ products and $O(h Q^2)=O(h^2)$ cells, so the largest cell gives $N\gg h^{r-3}$. Smoothness exponent 1 suffices eventually.

Two pairs $i,j$ and $s,t'$ have the same ratio only if $w_j w_s=w_{t'} w_i$. There are at most $N^3$ such ordered choices since three products determine the fourth. Those with a repeated index number $O(N^2)$, by fixing the two values if the pairs coincide, or by fixing the shared index and one other index. The latter determine the third, including the case of a geometric progression. Bound their contribution by $O(xN^2)$. For four distinct indices the [four-form upper bound](four-sieve.md) gives at most $O(x(\log h)^C/h^4)$ simultaneous successes per choice. Thus
$$
 E\ll xN^2+xN^3(\log h)^C/h^4,\qquad
 F_n\gg N/(\log h)^C,
$$
since $N\gg h^5$. This proves the lower bound for each fixed list. If $R<\infty$ use the whole list, which has at least 102 elements. If $R=\infty$ fix $r$ arbitrarily large before taking the limit. This proves the first assertion of (7).

## 5. Growing lists and the second limit

If $\kappa=0$ the upper bound and nonnegativity suffice. Otherwise fix $0<\kappa'<\kappa$ and a large constant $D$ with $D\kappa'>1$. Take $Y\to\infty$ with $U(Y)\ge Y^{\kappa'}$ and choose $n$ least with $h^D\ge Y$. Then $h^D<36^D Y$ and $n$ is unbounded. Use smoothness exponent $D+1$ in §3 and discard $e_0$ if present. There are still $T\gg_D h^{D\kappa'}$ available upper primes up to $h^D$. Form all squarefree products of
$$
 m=\left\lfloor\frac{\tau\log B}{D\log h}\right\rfloor
$$
of these primes. Their heights are at most $B^\tau$, and $T/m\to\infty$. The largest cell in §3 has size
$$
 N\gg h^{-2}\binom Tm\ge h^{-2}(T/m)^m
 \ge B^{\tau(\kappa'-1/D)+o(1)} .
$$
For any choice of $w_j,w_s$ the product $w_j w_s$ has at most $2^{2m}$ divisors since it has $2m$ prime occurrences. In $w_j w_s=w_{t'}w_i$ the choice of $w_i$ as such a divisor determines $w_{t'}$. Thus $E\le xN^2 2^{2m}$. In particular this handles every amount of overlap of the two products and all cancellations. By (9),
$$
 F_n\gg N^2/(h^4 2^{2m})\ge B^{2\tau(\kappa'-1/D)+o(1)}.
$$
Here $m=o(\log B)$. Let $D$ tend to infinity and $\kappa'$ tend to $\kappa$ after taking the limsup. This proves (7).

## 6. Enforcing four different primes in one cluster

Here is a finite spacing fact. In a cluster of at least four primes put $y_i=\log(b_i+2)$ in increasing order. All positive differences lie in $(0,L_0]$ with $L_0=\log(1+1/Q)$. Let $M$ be the number of distinct differences. Let $d_*$ be the smallest positive absolute difference between two such differences with disjoint endpoints. It exists by taking the outer and inner pairs. Then
$$
 d_* \le 12 L_0/M . \tag{10}
$$
Indeed, in a half-open interval of length $d_*$ take one edge representing each distinct difference in that interval. Every two chosen edges meet. Either they all contain a common endpoint or they form a triangle, as is seen by considering two incident edges and any edge avoiding their common endpoint. In the first case the other endpoints on each side of the centre lie in an interval of diameter strictly less than $d_*$. There can be at most three on each side. Four would give an outer and inner pair with positive difference of lengths less than $d_*$, a contradiction. There are at most six representatives in either case. At most $1+L_0/d_*$ bins suffice, and $d_*\le L_0$. This proves (10). The [finite replay](check_tensor.py) checks this bound and the six-representative assertion on small integer sets.

Use a cluster attaining $F_n$ with $F_n\ge4$. Its $M$ counts all distinct ratios, hence $M\ge F_n$. The pairs extracted by (10) need not be frequent. Exponentiate, using $e^{L_0}\le2$, and use (4) of [the four-root note](cross-gap.md). This gives
$$
 A_n^{\rm cl}\ll B^2/(Q F_n)+B/Q.
$$
Take $\tau<5/12$ with $2\tau\kappa>\epsilon$ and use (7) along an unbounded sequence. Since $2\tau\kappa<1$, this proves (8). All six pairs in the chosen quadruple satisfy the trace, height and contact tests. This last fact would not follow by taking unrelated representatives of two close labels in the full window.
