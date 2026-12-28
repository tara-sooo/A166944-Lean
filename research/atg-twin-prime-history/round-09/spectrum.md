# How much height is left after requiring many copies?

Paper argument. Use the [cluster, shape and disjoint count](repetitions.md#1-observable-and-double-count) at $Y=B^\tau$, where $0<\tau<5/12$. Write
$$
 U(X)=\#\{p\in\mathcal U:p\le X\},\qquad
 \kappa=\limsup_{X\to\infty}\frac{\log(1+U(X))}{\log X}.
$$
For every fixed integer $s\ge2$ and real $\beta\ge0$ we obtain
$$
 \boxed{\displaystyle
 \limsup_{n\to\infty}
 \frac{\log(1+D_{n,s}(\lceil B^\beta\rceil))}{\log B}
 =s(\tau\kappa-\beta)_+.} \tag{8}
$$
For $\beta>\tau\kappa$ the count is eventually zero. At equality the exponent alone does not decide existence. In particular $\kappa=0$ gives zero exponent even if the supply is infinite. The proof of a positive lower exponent uses $\kappa>0$, a stronger input than infinitude.

## 1. A cross pair forces a smaller numerator

Fix $a>\kappa$. The positive integers supported on $\mathcal U$ have
$$
 \sum_{m} m^{-a}=\prod_{p\in\mathcal U}(1-p^{-a})^{-1}=C_a<\infty
$$
since the sum over primes converges by dyadic summation with any exponent strictly between $\kappa$ and $a$. Thus there are at most $C_a X^a$ such integers up to $X\ge1$.

Consider a reduced label $v/u>1$ occurring on $m$ rows of **one** cluster. Write each pair after shifting by two as $(gu,gv)$. The $g$ are distinct and $\le B+2$. We claim uniformly
$$
 m\le B^{o(1)} C_a (Y/v)^a . \tag{9}
$$
Partition the multipliers by their exact part supported on the prime divisors of $uv$. There are $B^{o(1)}$ possibilities. Indeed $k$ distinct primes dividing $uv$ give $k!\le uv\le B^{2\tau}$, so $k=O(h/\log h)$. An exponent vector on them with sum at most $h+1$ has at most $\binom{h+1+k}{k}=\exp(o(h))$ possibilities by the elementary binomial bound $(e(h+1+k)/k)^k$ for $k>0$. The same argument bounds the number of divisors of any integer $\le B+2$.

In one part write the least multiplier as $dA$ and any other (including the least) as $dC$, where $d$ is the common supported part. Then $C\ge A$, and $A,C$ are coprime to $uv$. Compare the shifted endpoints $dAu<dCv$ in the cluster. Their reduced numerator is exactly
$$
 v\frac C{(A,C)}\le Y . \tag{10}
$$
See [Height.cross](Height.lean). It is supported on $\mathcal U$ by the trace condition for this **cross pair**. Hence the numerator of $C/A$ has at most $C_a(Y/v)^a$ choices. Its denominator divides the fixed $A$. Each fraction determines $C$, proving (9). Separate clusters or a window-wide count would not supply (10).

For any $s$-shape having $\lceil B^\beta\rceil$ disjoint copies, each two positions give that many occurrences of the same label. Thus every reduced pair numerator is at most
$$
 T=B^{\tau-\beta/a+o(1)}, \tag{11}
$$
uniformly at fixed $a$. If $\beta>\tau\kappa$, take $a$ close enough to $\kappa$ that $T<1$ eventually.

## 2. Using all pair heights together

Let $(x_1,\ldots,x_s)$ be the primitive tuple of a counted shape. For each prime $p$ and $1\le j\le\max_i v_p(x_i)$, record $p$ once in $w_I$ for the subset $I=\{i:p^j\mid x_i\}$. These subsets are nonempty and proper because the tuple is primitive. Use 1 at unused subsets. Then
$$
 x_i=\prod_{I\ni i} w_I,\qquad
 \frac{x_i}{(x_i,x_j)}=\prod_{I\ni i,\ I\not\ni j}w_I\quad(i\ne j).
$$
Each factor is supported on $\mathcal U$ because it occurs in at least one such quotient. Both directions of each rational pair have numerator at most $T$. Multiplication over ordered pairs gives
$$
 \left(\prod_I w_I\right)^{s-1}
 \le\prod_I w_I^{|I|(s-|I|)}
 =\prod_{i\ne j}\frac{x_i}{(x_i,x_j)}
 \le T^{s(s-1)}.
$$
The elementary exponent bound and product implication are checked in [Height.lean](Height.lean). The vector of the $2^s-2$ factors determines the tuple. Summing $(T^s/\prod w_I)^a$ over all such supported factors, even dropping their compatibility conditions, bounds the count by $C_a^{2^s-2}T^{sa}$ for $T\ge1$. This proves the upper bound in (8) on letting $a\downarrow\kappa$. The exponent $s$ here uses the full cluster condition. Bounding just the $s-1$ ratios to the minimum separately would cost $2(s-1)$.

## 3. Two disjoint supplies and a common set of primes

Suppose $\kappa>0$ and $0\le\beta<\tau\kappa$. Choose
$$
 \beta/\kappa<b<\tau,\quad 0<\kappa'<\kappa,\quad D\ge2,\quad
 b(\kappa'-1/D)>\beta .
$$
Take $X\to\infty$ with $U(X)\ge X^{\kappa'}$, and $n$ least with $h^D\ge X$. Then $h^D<36^D X$ for large $X$. Use [the prime-form construction](repetitions.md#3-common-factor-and-prime-form-moments) with smoothness exponent $D+1$ and remove its exceptional prime from the supply. Split the remaining upper primes through $h^D$ into two disjoint sets, each of size $\gg_D h^{D\kappa'}$.

In the first set take all squarefree products of
$$
 m_1=\left\lfloor\frac{(\tau-b)\log B}{D\log h}\right\rfloor
$$
members. In the second use $m_2$ defined by replacing $\tau-b$ by $b$. Within each list retain the largest cell of fixed residue modulo $Q$ and log interval of length $1/(8Q)$ using consecutive bins. There are $O(hQ^2)=O(h^2)$ cells. By $\binom{t}{m}\ge(t/m)^m$, the retained lists $V,W$ have sizes
$$
 N\ge B^{(\tau-b)(\kappa'-1/D)+o(1)},\qquad
 M\ge B^{b(\kappa'-1/D)+o(1)}. \tag{12}
$$
All $NM$ products $vw$ are distinct by disjoint support. They satisfy §3 of the linked construction, since $h^D\le(\log B)^{D+1}$ eventually, their heights are $\le Y$, the residues agree and the log spreads add. Averaging its single-form estimate gives one $t$ such that the bipartite graph of prime outputs on $V\times W$ has density at least $c\rho$. All its edges give primes in a single cluster.

Here is a simultaneous form of the selection step. For any integer $s\le k=o(h/\log h)$ there is $V'\subset V$ of size $N B^{-o(1)}$ such that **every** subset of $V'$ of size between 1 and $k$ has at least $T_0=\lceil B^\beta\rceil$ common neighbours. Indeed sample $l=Lk$ uniform independent members of $W$ with replacement for a large fixed integer $L$. By convexity the expected size of their common neighbourhood is at least $N(c\rho)^l=N B^{-o(1)}$. The expected number of bad subsets in it is at most
$$
 k N^k (T_0/M)^l=o(1)
$$
by (12), $N\le B^\tau$ and the strict gap between $b(\kappa'-1/D)$ and $\beta$. Maximise the size minus this count, then delete one element of each bad subset. The neighbourhood condition refers to the original $W$.

For any $s$ increasing entries of $V'$, each common neighbour gives the same shifted shape on prime outputs. Different neighbours use disjoint primes by uniqueness of the products. It remains to count shapes rather than subsets.

## 4. Counting shapes after selection

Two increasing tuples $v_1,\ldots,v_s$ and $u_1,\ldots,u_s$ from $V'$ with the same shape satisfy $v_2 u_1=u_2 v_1$. Fix $v_2,u_1$ first. There are at most $2^{2m_1}$ choices of $v_1$ as a divisor of their product, which determines $u_2$. The $s-2$ remaining $v_i$ determine all the remaining $u_i$. The sum of squared multiplicities of shapes on $V'$ is therefore at most $|V'|^s 2^{2m_1}$. At fixed $s$, Cauchy gives at least
$$
 \binom{|V'|}{s}^2/(|V'|^s 2^{2m_1})
 \ge B^{s(\tau-b)(\kappa'-1/D)+o(1)}
$$
distinct shapes with the demanded number of disjoint occurrences in one cluster. Take the limsup, then $\kappa'\uparrow\kappa$ and $D\to\infty$, then $b\downarrow\beta/\kappa$. This proves (8). In the zero-exponent cases the lower bound is just nonnegativity. No positive value of $\kappa$ has been deduced.
