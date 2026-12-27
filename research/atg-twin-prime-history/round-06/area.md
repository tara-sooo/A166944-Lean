# An upper bound from three fixed colours

This is the upper-bound argument for [the count of distinct residual ratios](ratio-count.md). All multiplicities in this note are signed differences. Do not replace their signs by absolute values in the congruence.

## 1. A local constraint on the area

Write $Q=6^n$, $h=Q^2$, $\delta=\log(1+1/Q)$ and define
$$
r(x,y)=(13/7)^x(19/7)^y,\qquad
\ell(x,y)=\alpha x+\beta y=\log r(x,y),\qquad
\Gamma_Q=\{z\in\mathbb Z^2:r(z)\equiv1\bmod Q\}.
$$
The generators are units modulo $Q$, so negative exponents are legitimate and $\Gamma_Q$ is an additive subgroup. The linear form $\ell$ is injective on integer vectors by unique factorisation. In particular $0<\alpha<1$ and $1/2<\beta<2$, and $\alpha+\beta<2$.

For $z,w\in\Gamma_Q$ we have the concrete restriction
$$
Q\mid12\det(z,w). \tag{5}
$$
Indeed, $w_2 z-z_2 w=(\det(z,w),0)$ belongs to the same subgroup, so for $m=|\det(z,w)|$ one has $Q\mid 13^m-7^m$. For odd $m$ the 2-order is 1, and for even positive $m$ it is $2+v_2(m)$ by factoring the difference of squares repeatedly. At 3 it is $1+v_3(m)$ by factoring the difference of cubes. These give $2^n\mid4m$ and $3^n\mid3m$. The zero determinant satisfies (5) directly. [AnchorOrder.lean](AnchorOrder.lean) proves the required implications by descent, also for unequal depths at 2 and 3. [LocalArea.lean](LocalArea.lean) handles signed exponents, cancellation and the elimination of the second coordinate. See [the local tensor calculation](comparison.md#2-the-two-dimensional-area) for the price of this restriction.

## 2. Why there are arbitrarily large certified scales

Define $\mathcal G$ as the set of $n\ge1$ for which the following finite set contains two linearly independent vectors,
$$
W_n=\{w\in\Gamma_Q:\|w\|_\infty\le16h,\quad
|\ell(w)|\le\log(1+16/Q)\}.
$$
Certification can use integers alone. The last inequality asks whether both $r(w)$ and $1/r(w)$ are at most $(Q+16)/Q$.

For each $n$ there is a nonzero vector $z_n\in W_n\cap W_{n+1}$. To see this, take all integer points in $[0,16h]^2$. Split them by the residue of $r$ modulo $6Q$ and the interval of length $\log(1+16/(6Q))$ containing $\ell$, starting at zero. The log range has length below $32h$. The bin length is at least $16/(6Q+16)\ge 16/(12Q)$ for $Q\ge6$. Thus the number of cells is at most
$$
6Q(24hQ+1)=144h^2+6Q<(16h+1)^2.
$$
The difference of two distinct points in a common cell works at both levels. In particular the vector at the finer level has the **smaller** of the two height bounds and satisfies the **stronger** congruence.

If all sufficiently large $n$ failed certification, $z_n,z_{n+1}\in W_{n+1}$ would eventually all be parallel. Nonzero integer vectors on one rational line are integral multiples of a fixed primitive vector $v$. Then $|\ell(z_n)|\ge|\ell(v)|>0$, impossible as $\log(1+16/Q)\to0$. Thus $\mathcal G$ is infinite. [Overlaps.lean](Overlaps.lean) checks the propagation along a line and the cofinality inference given the intersection points and escape property. This proves neither that every index works nor that a positive proportion works.

## 3. Counting within a fixed list of colours

Let $S$ be any finite list of distinct upper primes containing $7,13,19$. We count only fractions in $\mathcal R_n(X)$ all of whose prime factors in numerator and denominator belong to $S$. For a reduced fraction define $t_u=v_u(c)-v_u(b)$. Since $\Omega(c)=\Omega(b)$, the exponents sum to zero. Each satisfies $|t_u|\le h\log 2/\log u\le h$, since $b,c\le2^h$.

Fix every $t_u$ outside the three specified colours and let $x=t_{13}, y=t_{19}$. The remaining $t_7$ is forced. Within this slice choose one reference point and subtract it from all $(x,y)$. Each resulting $z$ belongs to
$$
D_n=\{z\in\Gamma_Q:\|z\|_\infty\le2h,\quad |\ell(z)|\le\delta\}. \tag{6}
$$
In fact the quotient of two such fractions is $r(z)$. Each fraction is a unit congruent to 1 modulo $Q$ with log in $(0,\delta]$. Unique factorisation makes the map injective, including the zero difference for the reference point.

Now take $n\in\mathcal G$ with witnesses $v,w$. For $u=v,w$ and $z\in D_n$,
$$
\beta|\det(z,u)|=|z_1\ell(u)-u_1\ell(z)|
\le (2h)(16/Q)+(16h)/Q=48Q.
$$
Thus $|\det(z,u)|\le96Q$. By (5) each of
$$
12\det(z,v)/Q,\qquad 12\det(z,w)/Q
$$
is an integer between $-1152$ and $1152$. The two integers determine $z$ since $v,w$ are independent. Hence $\#D_n\le2305^2$. [Packing.lean](Packing.lean) verifies the integral coordinates, their injectivity and the finite cardinality bound with the area estimates as hypotheses. Without the finite-place divisibility the same argument leaves a factor growing like $Q^2$ in the count.

There are at most $(2h+1)^{|S|-3}$ slices. Taking $S=\mathcal U$ if the latter is finite proves [the required upper bound](ratio-count.md#2-counting-law). No assertion that all observed pairs have three-colour support is made here.

## 4. A finite test against a given list

At **any** $n$ define $J_n=\# D_n$, regardless of certification. For every $X$, if
$$
N_n(X)>J_n \prod_{u\in S\setminus\{7,13,19\}}
\left(2\left\lfloor h\log2/\log u\right\rfloor+1\right), \tag{7}
$$
then at least one observed fraction has a numerator or denominator with an upper prime outside $S$. Factor the offending products to recover such a prime. This is a sufficient test. A direct inspection of their factors will usually find one sooner. The estimate remains useful for a possible analytic lower bound that counts ratios without enumerating their supports.

In [the replay](replay.py), the two integral witnesses have $|\det(v,w)|=Q/6$ for each of the 24 sampled indices. This is verified per example. By (5), any $z\in D_n$ is then of the form $(i v+j w)/2$ with integral $i,j$ by Cramer's rule. For example
$$
|i|\le\frac{2(2h|\ell(w)|+|w_1|\delta)}{\beta|\det(v,w)|},
$$
and similarly for $j$. The code bounds these ranges outwards with rational intervals, enumerates every candidate, then checks integrality, the box, the two-sided real inequality and the congruence. Its logarithm bounds use the positive series for $2\operatorname{atanh}((a-b)/(a+b))$ with geometric tail. Any unresolved interval comparison aborts the count. At $n=1$ exhaustive testing of the entire integer box by rational powers agrees. The finite calculations give $43\le J_n\le59$ for $1\le n\le24$. This numerical range is not used in the asymptotic proof.
