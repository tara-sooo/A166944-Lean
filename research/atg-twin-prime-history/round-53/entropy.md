# Two different entropy estimates on the same prime fibres

All logs are natural. This is a finite probability argument applied to [the arithmetic theorem](polylog-fibres.md). The only asymptotic arithmetic input here is the family that theorem constructs. The word *parent* always refers to a selected physical prime, and *label* to one of its $k$ large children. The cofactor is charged in full in (4) there. We distinguish sampling one label from certifying a whole low-charge tree.

## 1. The relation and its reference laws

Fix $H$ after the single trimming of the arithmetic theorem. Write $\mu$ for the normalized reciprocal law on $H$, and $\nu$ for the normalized reciprocal law on $\mathcal P_H$. Let $W$ be the law of a uniformly random ordering $(x_1,\ldots,x_k)$ of the labels of a $\nu$-parent. Let $m$ be its first marginal and let $S(x,y)$ be the conditional law of the second label given the first. $S$ can be sampled by moving from $x$ to a parent chosen proportionately to $\nu$ among its incident parents, then uniformly to another label. The joint law $m(x)S(x,y)$ is symmetric. In general $m\ne\mu$.

On the allowed ordered tuples,

$$
 \frac{W(x_1,\ldots,x_k)}{\prod_i\mu(x_i)}=1+O(\eta),\qquad
 \eta=(\log X)^{-J}, \tag{1}
$$

by (2)–(3) of the arithmetic theorem and division by $k!$. It is zero on missing tuples. The uniform missing-section estimate there gives

$$
 m(x)=(1+O(\eta))\mu(x),\qquad
 m(x)S(x,y)\le(1+C\eta)m(x)m(y). \tag{2}
$$

Only an **upper** bound holds at every pair, including the diagonal.

Write $I(B)$ for the parents with **all** labels in $B\subseteq H$, and $N(B)$ for those with at least one. Using the section bound once, then (1),

$$
 (1-C\eta)(\mu(B)^k-C\eta\,\mu(B))_+
 \le \nu(I(B))\le(1+C\eta)\mu(B)^k,\qquad
 \nu(N(B))=1-\nu(I(H\setminus B)). \tag{3}
$$

For $k=2$ the square is obtained by counting two labels of the *same* root, allowing missing edges. No independent sampling of prime children is asserted. If a set of roots fails only when all alternative labels fail, its mass is at most the upper bound in (3). For the test requiring *all* labels to pass, one bad label suffices for rejection. In particular $\nu(I(\{x\}))=0$ but $\nu(N(\{x\}))=k m(x)$. Thus (3) gives no square saving for that rejection event. Applied positively, if all labels in $B$ obey a charge bound, then $I(B)$ is a supply of parents with the corresponding bound (4) of the arithmetic theorem.

## 2. A fast sibling walk

For finite laws use $D(P\Vert m)=\sum P\log(P/m)$ and $\chi^2(P\Vert m)=\sum m(P/m-1)^2$. Whenever $mS=m$, convexity of the norm gives

$$
 \sqrt{\chi^2(PS\Vert m)}
 \le\sum_x|P(x)-m(x)|\max_x\sqrt{\chi^2(S(x,\cdot)\Vert m)} .
$$

Indeed subtract the constant row $m$ from every row before applying the triangle inequality. The densities in (2) have mean one and maximum $1+C\eta$, so their mean square is at most $1+C\eta$. Pinsker's inequality and $\log t\le t-1$ therefore give

$$
 D(PS\Vert m)\le 2\max_x\chi^2(S(x,\cdot)\Vert m)\ D(P\Vert m)
                    \ll \eta D(P\Vert m). \tag{4}
$$

This strong contraction changes which **child** is observed. The output is at the child scale, and the original label is not required to have low charge.

## 3. One fixed kernel from child to parent

We construct an allowed stochastic matrix $K$ satisfying $\mu K=\nu$. It is to work for **every** input law, including those concentrated on one child. Uniform choice of one label given a parent would give marginal $m$. To correct this, let $e=\mu/m-1$. It is $m$-centered with sup norm $O(\eta)$. On $m$-centered functions $S$ has sup operator norm at most $2C\eta$ by (2), since each row differs from $m$ in total variation by at most $C\eta$. It preserves centering. Thus

$$
 b=\frac{k}{k-1}\sum_{j\ge0} S^j e,\qquad
 w_i(p)=\frac{1+b(x_i)-k^{-1}\sum_j b(x_j)}{k}
$$

give $\|b\|_\infty=O(\eta)$ and strictly positive probabilities $w_i=(1+O(\eta))/k$. The choice is invariant under reordering. Relative to $m$, the new label marginal has density

$$
 1+\frac{k-1}{k}(I-S)b=1+e .
$$

Indeed conditional on the chosen uniform label being $x$, the mean of the other $b$ values is $Sb(x)$. We can now reverse this joint law exactly:

$$
 K(x,p)=\frac{\nu(p)w(x\mid p)}{\mu(x)},\qquad
 w(x\mid p)=w_i(p)\text{ if }x=x_i,\quad 0\text{ otherwise}.
 \tag{5}
$$

No infeasible pair has been filled. The input law to be tested plays no part in constructing $K$.

**Sharp contraction to first order.** Uniformly for the permitted $G$ and fixed $k,a,J$,

$$
 \boxed{\displaystyle
 \sup_{P\ne\mu}\frac{D(PK\Vert\nu)}{D(P\Vert\mu)}
     =1-\frac{\log k+o(1)}{\log Y}.} \tag{6}
$$

The same first-order answer holds if the allowed routing can be optimized separately for each $P$. In particular no constant $\rho<1$ independent of scale works for child-to-parent routing on these fibres.

### Proof of (6)

Let $f=P/\mu$, $\phi(t)=t\log t$, $\phi_0(t)=\phi(t)-t+1$, with $0\log0=0$. From (5) the output density is $\bar f(p)=\sum_i w_i f(x_i)$. Denote the decrease in divergence by

$$
 \Delta=D(P\Vert\mu)-D(PK\Vert\nu)=
 E_\nu\left[\sum_i w_i\phi(f(x_i))-\phi(\bar f)\right].
 \tag{7}
$$

The integrand is zero if $\bar f=0$. Otherwise it is $\bar f D(r\Vert w)$ with $r_i=w_i f(x_i)/\bar f$. It is nonnegative and at most $\bar f\log(1/\min_i w_i)$. In particular the absolute gain is at most $\log k+O(\eta)$ nats.

First control the bulk. The elementary bound $D(r\Vert w)\ge 2(1-\sum_i\sqrt{r_iw_i})$ follows from $-\log t\ge 1-t$ applied on the support of $r$ to $\sqrt{w_i/r_i}$. Since $2(1-t)\ge 1-t^2$, (7) implies

$$
 \Delta\ge E_\nu\operatorname{Var}_w\sqrt f
   =E_\nu\sum_{i<j}w_i w_j(\sqrt{f(x_i)}-\sqrt{f(x_j)})^2
   \ \gg_k\ \operatorname{Var}_\mu\sqrt f . \tag{8}
$$

For the last step, (2) expresses the joint pair law as $(1+C\eta)m\otimes m-C\eta R_0$ for a probability coupling $R_0$ of $m$ with itself. Hence its covariance on a real function $g$ has magnitude at most $C\eta\operatorname{Var}_m g$ by Cauchy–Schwarz. Averaging the pair differences with $w_i\ge(1-O(\eta))/k$ gives at least $(1-O(\eta))(1-1/k)\operatorname{Var}_m\sqrt f$. The infimum over constant centers compares that variance with the one for $\mu$.

Put $T=\exp(\sqrt{\log Y})$. For $0\le t\le T$,
$\phi_0(t)\ll(1+\log T)(\sqrt t-1)^2$ by continuity of the quotient near 1 and the elementary bound for $t\ge4$. As $E_\mu(\sqrt f-1)^2\le2\operatorname{Var}_\mu\sqrt f$, the contribution of $f\le T$ to $E_\mu\phi_0(f)$ is $O_k((1+\log T)\Delta)$.

Next control the tail. Mark a label according to $w$ given the parent. Given that this label is $x$, the law of a uniformly chosen other label is bounded by a constant times $\mu$ by (2), $w_i\ll1/k$ and $m\asymp\mu$. Thus, uniformly in $x$, the conditional probability of even one other value $f(x_j)>\sqrt T$ is $O_k(T^{-1/2})$, by the first moment of $f$. When $f(x)>T$ and all others are at most $\sqrt T$, this marked position $i$ is unique and $1-r_i=O_k(T^{-1/2})$. Continuity of entropy on the fixed simplex and $w_j=(1+O(\eta))/k$ now give $D(r\Vert w)\ge\log k-o(1)$ uniformly. On such a parent its contribution in (7) is at least $w_i f(x)(\log k-o(1))$. Summing these disjoint contributions and using the exact marked marginal,

$$
 \Delta\ge(\log k-o(1)) E_\mu[f\,\mathbf1_{f>T}]. \tag{9}
$$

Since $1/\mu(x)=x s_0$ and $L^{-a}/2\le s_0\ll1$, $\log(1/\mu(x))=\log Y+O_a(\log L)$ uniformly. The bound $f\le1/\min_x\mu(x)$ and (9) bound the tail contribution of $\phi_0$ by $(\log Y+O_a(\log L))\Delta/(\log k-o(1))$. Adding the bulk, whose coefficient is $o(\log Y)$, gives the upper bound in (6).

For the converse choose $P$ to be a point mass at $x$. Every allowed output is supported on $N(\{x\})$ and has divergence at least $\log(1/(k m(x)))$, by conditioning $\nu$ on this support. The input divergence is $\log(1/\mu(x))$. Their ratio is at least
$1-(\log k+O(\eta))/(\log Y+O_a(\log L))$. This proves both assertions about the leading term.

## 4. Neighborhood powers and adaptive moves

For clarity, here is the weighted form of the argument in Rahil Banthia's [Fourier cancellation and entropy in the Collatz inverse tree, transport lemma](https://github.com/anotb/collatz-density/blob/1fb8079c66c481a9bf5c12752032a470bc1f2d21/additive-routing/collatz-routing.tex#L1371-L1413) ([PDF](https://github.com/anotb/collatz-density/blob/1fb8079c66c481a9bf5c12752032a470bc1f2d21/additive-routing/collatz-routing.pdf)). His setting has a uniform reference measure. Consider any finite bipartite relation, full support laws $\mu,\nu$ on the two sides, and $0<\rho\le1$. The following are equivalent.

* Every $A$ satisfies $\nu(N(A))\ge\mu(A)^\rho$.
* For every input law $P$ there is a joint law on the relation with input $P$ and output $Q$ satisfying $D(Q\Vert\nu)\le\rho D(P\Vert\mu)$.

For necessity take $P=\mu(\cdot\mid A)$ and use the support bound on $Q$. Conversely, singletons have nonempty neighborhoods. Minimize $D(Q\Vert\nu)$ over the compact set of allowed couplings with first law $P$. Every used entry in a row $x$ must go to a neighbor of minimum density $g(x)=\min_{y\in N(x)}Q(y)/\nu(y)$, by transferring a small mass within the row (the derivative at zero is negative infinite). Thus $g>0$ on the support of $P$. The neighbors of $\{g>t\}$ lie inside $\{Q/\nu>t\}$. Integrating the indicator functions of these level sets and using the triangle inequality in $L^{1/\rho}(\mu)$,

$$
 \|g\|_{1/\rho,\mu}\le\int_0^\infty\mu(g>t)^\rho\,dt
             \le\int_0^\infty\nu(Q/\nu>t)\,dt=1.
$$

Hence $\mu g^{1/\rho}$ has mass at most one. The nonnegativity of divergence against this subprobability gives
$D(P\Vert\mu)\ge E_P\log g/\rho=D(Q\Vert\nu)/\rho$.
This proves the equivalence. Consequently (6) also gives the smallest neighborhood exponent up to $o(1/\log Y)$ on our relation, for which (5) supplies a single asymptotically optimal kernel.

The same-root question was suggested by Banthia's [Counting fast Collatz trajectories in an open interval, (9)](https://github.com/anotb/collatz-density/blob/39759688d4c4f57379b428cb8ebfd3b9c6ab52e1/k4/interval.tex#L443-L467) ([PDF](https://github.com/anotb/collatz-density/blob/39759688d4c4f57379b428cb8ebfd3b9c6ab52e1/k4/interval.pdf)). Formula (3) identifies exactly which joint event admits a power bound here. Neither Collatz paper is used as a theorem about primes.

## 5. Arbitrary depth cannot improve the leading constant in this band

This obstruction does **not** use Hughes, any estimate on the defect, or any particular selection of parents. Fix an integer $y\ge2$. Stop at any collection of mutually nonancestral occurrences $v>y$ in a full history on $n$. If there are $r$ stops, then

$$
            y^r\le B(n),\qquad B(n)=\max(1,n-1). \tag{10}
$$

In fact the product of $B(v)$ over the stops is at most $B(n)$. A skipped subtree costs 1, and a stop costs its own budget. At a split into $a,b\ge2$ with $ab\le n+2$,

$$
     B(a)B(b)=(a-1)(b-1)=ab-a-b+1\le n-1.
$$

Ordinary products with a factor 1 preserve the budget. Induct on the binary product and split rules, expanding a composite into all prime factors before taking further prime steps. See [Frontier.lean](Frontier.lean) for the direct power inequality, its degree consequence, and the independent bound via the full R02 leaf product.

Now set $y=\lfloor Y\rfloor$ and record all **prime visits** in $(Y,2Y]$. We use actual recursive prime calls, with no extra visit for the upper leaf recorded at a lower twin terminal. After a nonterminal visit $v\le 2Y$ every prime child is at most $(2Y+2)/5<Y$ for $Y\ge2$, since the complementary factor is a unit mod 6 and at least 5. Subsequent prime calls decrease strictly. Thus all recorded occurrences form a cut. The tree of prime calls is fixed by unique factorization, independent of binary grouping. Even a union over all legal paths from one root meets no more distinct labels than there are such occurrences. For $p\le2X$ the number of distinct labels is bounded by

$$
               D_*=\left\lfloor\frac{\log(2X)}{\log\lfloor Y\rfloor}\right\rfloor.
$$

In the arithmetic theorem's regime $Y=(X/L^R)^{1/k}$, $D_*=k$ eventually. This is attained by every selected parent. In that family there is no further band label to discover deeper down.

In general let $\nu'$ be **any** law on roots up to $2X$, with allowed edges drawn from these actual visits, and $\mu'$ any full support child law on the band or part of it. A power bound for all sets entails

$$
 (\max_x\mu'(x))^{\rho-1}\le
 \sum_x\mu'(x)^\rho\le\sum_x\nu'(N(\{x\}))\le D_* . \tag{11}
$$

For $\max\mu'<1$ and $D_*\ge1$, it follows that

$$
 1-\rho\le\frac{\log D_*}{\log(1/\max_x\mu'(x))}.
$$

With the child law of §1 this recovers the sharp upper bound $(\log k+o(1))/\log Y$ on fractional entropy gain even if **all** actual roots and all depths are made available. An arbitrary reweighting of the roots cannot circumvent this bound. Combined with (6), the selected family therefore attains the first-order optimum in that larger class of problems. This is an optimization over admissible reference laws, not a guarantee for the harmonic law of every unselected prime.

More generally a scale-independent gain $\delta=1-\rho>0$ forces $\max\mu'\ge D_*^{-1/\delta}$. For harmonic input of mass $s$ on a band this implies $Ys\le D_*^{1/\delta}$. If $s\ge L^{-a}$, then $Y\le L^a D_*^{1/\delta}$. This excludes such a gain at super-polylogarithmic child heights. It gives only a necessary condition at smaller heights. It also does not restrict a method which changes the state space or only targets particular input laws instead of all subsets.
