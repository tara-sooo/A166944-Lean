# Seven cyclic contractions of the same prime matrix

This is a paper reduction. It gives an explicit observable and an obstruction to using the square value alone. It supplies no prime-population lower bound. The [signed transfer](signed-transfer.md) is the arithmetic input.

## 1. A single pencil

Use the [monic laminar matrix](../round-02/monic-laminar-prime-matrix.md) $A=A_p$ on the $d$ terminal occurrences, in depth-first order. Its diagonal consists of the **actual** terminal labels, its superdiagonal is 1, and each internal vertex $v$ contributes $-2(-1)^{d_v}e(v)$ at the lower left of its interval. Let $D_+$ be diagonal with each leaf replaced by its upper partner $u$, including the upper leaves themselves. Write $M_v=\det D_+[I_v,I_v]$ and $M(p)=M_p$. Put

$$
B(k)=A+(k-1)D_+,\quad H=I-A D_+^{-1},\quad
G_p(t)=\det(I-tH).
$$

For $k=1/t$, $I-tH=tB(k)D_+^{-1}$. Write $N_v(k)$ for the corresponding principal determinant of $B(k)$. The superdiagonal cofactor gives

$$
N_v(k)=
\begin{cases}
ku & \text{upper leaf},\\
ku-2 & \text{lower leaf},\\
\prod_{q\ \mathrm{child}}N_q(k)+2e(v) & \text{internal}.
\end{cases}
$$

In particular $N_v(1)=v$, $N_v(k)\ge v$ for real $k\ge1$, and $G_p(1)=p/M(p)$. With $G_v$ defined on the subtree, $G_v(t)=t^{d_v}N_v(1/t)/M_v$.

For $k\ge1$ let $Q_k$ sum $\log(1+2/N_v(k))$ over **lower occurrences**. Telescoping the recursion shows that $-\log G_p(1/k)$ is $Q_k$ less the losses $\log(1+2/\prod_q N_q(k))$ at upper internal nodes. Each such node has a lower child $q$ and another factor at least 5. Its loss is at most

$$
2/(5N_q(k))\le(7/25)\log(1+2/N_q(k)).
$$

The charges are injective on occurrences. At a source $v$ of degree at most 7, $N_v(k)+2=k^{d_v}(v+2)$. Thus for the source sum $S$ of the [transfer](signed-transfer.md),

$$
-\log G_p(1/k)\ge(18/25)Q_k\ge\frac{36}{25k^7}S(p).
\tag{7}
$$

Every upper terminal has $G_p=1$. The power-saving alternative therefore holds at **every fixed** $k\ge1$, including the physical evaluation $k=1$.

## 2. A polynomial of degree seven suffices

At the single rational value $t_0=1/32$, set

$$
T_7(p)=\sum_{j=1}^7\frac{t_0^j}{j}\operatorname{tr}(H^j).
$$

Each trace is the cyclic contraction of $j$ copies of the same matrix, with successive input and output indices identified. No tree cut changes between terms. Individual traces can be negative. The following comparison rules out cancellation of the whole statistic. Put $x_v=2t_0^{d_v}/M_v$ and let $C$ be the sum of $x_v$ over all lower occurrences with $d_v\le7$. Then

$$
\frac45 C\le T_7(p)\le\frac76 C,\qquad
T_7(p)\ge\frac85\,t_0^7 S(p).
\tag{8}
$$

**Proof.** Every eigenvalue of every subtree matrix $H_v$ has modulus less than $4/7$. For a complex number $k$ of modulus at least $4/7$, both leaf formulas for $N_v(k)$ have modulus at least 2. At an internal node the product has modulus at least 4, hence its shift by $\pm2$ has modulus at least 2. This excludes a zero of $\det(kI-H_v)=N_v(k)/M_v$ there.

Expand $-\log G_p(t)$ at zero. The Taylor polynomial through degree seven evaluated at $t_0$ is exactly $T_7(p)$. The recursion splits the series into a sum of local series

$$
-\log\left(1+2e(v)t^{d_v}Y_v(t)/M_v\right),\qquad
Y_v=\prod_{q\ \mathrm{child}}G_q^{-1}.
$$

Use this for internal nodes and lower leaves (empty product 1), with zero series at upper leaves. Terms with $d_v>7$ vanish in the truncation. For each remaining term let $\|f\|=\sum_j|[t^j]f|t_0^j$. Factoring over the eigenvalues gives

$$
\|Y_v\|\le(1-1/56)^{-7}\le8/7,\qquad
\|Y_v-1\|\le1/7.
$$

The second bound uses the constant term 1. Since $x_v\le1/112$, replacing the truncated local series at $t_0$ by its leading contribution $-e(v)x_v$ incurs absolute error at most

$$
x_v/7+\frac{(8x_v/7)^2}{1-8x_v/7}<x_v/6.
$$

This follows by retaining the linear term of the logarithm and summing a geometric majorant for all higher powers. For every contributing upper internal occurrence take a lower child $q$ as in (7). Its degree is smaller, $M_v\ge7M_q$, and $x_v\le x_q/224$. Thus the total lower bound is at least $(5/6-7/(6\cdot224))C>(4/5)C$ when $C>0$. The upper contributions have nonpositive sign, so the upper bound follows as well. When $C=0$ no term contributes. Finally $M_v=v+2$ at every source, proving (8).

In particular, under a finite twin hypothesis, except for $O(X^{1-\eta})$ primes in $(X,2X]$, **both** $S(p)$ and $T_7(p)$ exceed a positive constant times $\log X$ (constants may depend on the terminal set). Indeed apply (1) with fixed $\delta>0$ to roots with $S(p)\le\delta\log X/(2b)$, then use (8). This is a linear-in-$\log X$ conclusion with a power exceptional set for an aggregate of genuine occurrences.

There are at most $O(\log p)$ vertices unconditionally. One direct bound follows from $v-1\ge\prod_q(q-1)$ at every internal node (the gap between $\prod q$ and $\prod(q-1)$ is at least 3). Thus $4^d\le p-1$ and there are at most $2d-1$ vertices. Consequently, if $S(p)\gg\log p$, even restricting to a sufficiently large **fixed** finite set of source labels retains $\gg\log p$ occurrences. The cutoff can depend on the implicit constant. This does not select the same individual source for all primes.

### An exact failure of pointwise detection

For $p=7^r-2$ with $r=7,8$, both $823541$ and $5764799$ are prime and their neighbours are composite. Each tree is a single lower node with $r$ copies of the upper terminal 7. Then $G_p(t)=1-2(t/7)^r$. At $r=7$ the first six traces vanish and the seventh is $2/117649$. At $r=8$ even $T_7(p)=0$. A zero value at one root does not detect a twin. The size of the population with small values is the essential issue.


## 3. What the square sees, at the same parameters

For rational $k\ge1$, all entries of $B(k)^{-1}$ are nonzero. Here is a quantitative check that also handles cancellations among nested closures.

Let $F_{i,j}$ denote the determinant on a consecutive interval of $B(k)$, with empty value 1. It is the product of $N_v(k)$ over the maximal complete subtrees in the interval, by block triangularity. All such products are positive. For $i\le j$ the inverse entry has absolute value $F_{1,i-1}F_{j+1,d}/N_p$ by the unit superdiagonal.

For $i>j$, write $P_v=\prod_{q\ \mathrm{child}}N_q(k)$ and consider each ancestor interval $[a,b]$ containing $i,j$. Before its closure is added, its matrix is upper block triangular with determinant $P_v$. The rank-one inverse update at $(b,a)$ has absolute contribution to entry $(i,j)$ equal to

$$
\frac{2F_{a,i-1}F_{j+1,b}}{P_v N_v}.
$$

Indeed the two inverse factors from the open block contribute denominators $P_v^2$ and the update denominator is $N_v/P_v$. Before that update a lower entry is inherited from a common child, or zero when the indices are in different children. Hence the final entry is the signed sum of exactly these updates.

Going from $v$ to its immediate parent $w$, the two numerator factors acquire precisely the outside sibling product $P_w/N_v$. No containing interval can close inside either proper prefix or suffix. The new absolute contribution divided by the old one is

$$
P_v/N_w\le (N_v+2)/(5N_v-2)\le25/113<1/4,
$$

since an internal prime is at least 23. All later terms together cost less than one third of the first. Thus the entry is nonzero.

Now use the square of [Eto, arXiv:2612.39031v1, Theorem 7.8](https://arxiv.org/pdf/2612.39031v1#page=43), placing repeated indices at opposite vertices. For $C=B(k)^{-1}$ or $C=(I-H/k)^{-1}$,

$$
\mathcal T(C)=\sum_{i,j}C_{ij}\,e_i\otimes e_i\otimes e_j\otimes e_j,
\qquad F(\mathcal T(C))=4\log d
$$

for every preflat in that theorem. Thus the trivially valued square price stays constant through this family even though $\log\det((I-tH)^{-1})$ has the varying Taylor coefficients used above.

There is a **separate** calculation at the actual finite prime $p$. At $k=1$, $\det A=p$, the corner cofactor is a unit, and the last column and first row of $\operatorname{adj}(A)$ are signed prefix and suffix products. Their factors are proper subtree primes smaller than $p$, so these entries are all units at $p$. The adjugate has rank one modulo $p$ (the corner minor gives rank $d-1$ for $A$ there). It follows that **every entry** of the adjugate is a unit at $p$. For $d=1$ the same assertion is immediate. Applying the earlier [integral square-copying comparison](../audit-square-valuation.md) gives finite-place price $4\log d$ for the adjugate and $4\log d+\lambda\log p$ for $A^{-1}$ with its scalar denominator. This application relies on that earlier paper argument, independently of the trivially valued theorem. It produces no extra copy of the $p$-cost for each descendant.

## 4. What is missing

One sufficient lower-bound target now uses only the displayed rational cyclic contractions. Find a sequence $X\to\infty$ with $X^{1-o(1)}$ genuine prime roots in $(X,2X]$ satisfying $T_7(p)=o(\log X)$ uniformly on the selected set. Equivalently, for one fixed $\beta>0$ it suffices that the dyadic sum of $e^{-\beta T_7(p)}$ have upper counting exponent 1. In one direction sum over the selected roots. In the other, if the sum is at least $X^{1-\epsilon}$, the terms with $T_7>2\epsilon\log X/\beta$ contribute at most $2X^{1-2\epsilon}$. Take $\epsilon\downarrow0$ along scales sufficiently large for each $\epsilon$.

By (6) and (8), either lower target would force the upper twin counting exponent to be 1. The converse follows from upper terminals themselves and dyadic subdivision. This equivalence specifies how strong the missing estimate is. The constant square prices, an isolated zero, and the finite checks in [matrices.json](matrices.json) do not give the estimate.
