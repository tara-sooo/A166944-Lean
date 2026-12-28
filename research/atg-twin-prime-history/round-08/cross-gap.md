# Four prime roots with different shifted ratios

Paper argument, 2026-12-28. This takes up the different-label case of [Round 07, §3](../round-07/four-primes.md#3-what-finite-support-would-force). The height here is the actual prime window. All logarithms are natural.

## 1. What is measured

Let $n\ge1$, $Q=6^n$, $h=Q^2$, $B=2^h$. A row consists of primes
$$
 B/2<b<c\le B,\quad b,c\equiv23\pmod{30},\quad
 Q\mid c-b,\quad Q(c-b)\le b
$$
of equal leaf count $d$ with equal traces $F_1,\ldots,F_{d-1}$. Its label is $z=(c+2)/(b+2)$. We always take **four distinct** primes in two rows $(b,c),(p,q)$ and write $w=(q+2)/(p+2)$. Define three minima of $|bq-cp|$, using $+\infty$ on an empty set.

* $A_n^{\ne}$ requires $z\ne w$.
* $A_n^{\rm cl}$ additionally requires that all six pairs of the four primes, taken in increasing order, be rows.
* $A_n^{\rm nest}$ adds the order $b<p<q<c$ to the preceding requirements.

In the last case $cp>bq$ and $(c+2)(p+2)>(b+2)(q+2)$. Also
$$
 0<cp-bq\le cq-bq\le B(c-b).
$$
See [Nested.distinct](Nested.lean). A small diameter in a single cluster therefore suffices. The [label-count argument](label-growth.md) also allows two long gaps with nearly the same ratio.

Write $\mathcal U=\{u\ge7:u,\ u-2\text{ both prime}\}$. At a prime $p\ge5$ let $e=\pm1$ be its residue modulo 6. A prime neighbour $p-2e$ gives one leaf with upper label $\max(p,p-2e)$. Otherwise continue through all prime factors of that neighbour with multiplicity. Write $M$ for the product of upper labels. The [normalised polynomial](../round-03/seven-traces.md) $G_p(t)=\det(I-tH_p)$ has constant coefficient 1, $G_p(1)=p/M(p)$ and $F_j=-j[t^j]\log G_p$. Extend $G,M$ multiplicatively and $d$ additively to products of children. An upper prime has $G=1$, and our lower roots have $G_b=G_{b+2}-2t^{d(b)}/M(b)$.

For $b+2=gu,\ c+2=gv$ with $g$ the gcd, $5\mid g$ and $(g,6)=1$. The [exact cancellation test](../round-07/multiplicity.md#1-a-measurement-on-the-primes-themselves) says that degree and trace agreement here is equivalent to
$$
 u,v\text{ products of members of }\mathcal U,\qquad
 \Omega(u)=\Omega(v). \tag{1}
$$
Indeed the common polynomial cancels through the full residual degree since $d(g)\ge1$. Evaluating the equal residual polynomials at 1 gives $uM(v)=vM(u)$. Coprimality implies $u\mid M(u)$ and $v\mid M(v)$, forcing the support. Conversely the residual polynomials are 1 and the degrees match. This does not require equal multisets of leaves. Using any common multiplier divisible by 5 and two equal-length products of upper primes works for this history test, even if further cancellation occurs.

## 2. Conclusions

For **each fixed** list $S\subset\mathcal U$ of $r\ge4$ distinct primes and all sufficiently large $n$,
$$
 A_n^{\ne}\le A_n^{\rm cl}\le A_n^{\rm nest}
 \ll_S B^2\,Q/h^{r-2}=B^2h^{-(r-5/2)}. \tag{2}
$$
The [102 verified upper primes](../round-07/Colours.lean) give the exponent $199/2$. The construction gives all six reduced labels supported on $S$.

For any one of the three minima $A$,
$$
 \boxed{\quad \#\mathcal U=\infty
 \quad\Longleftrightarrow\quad
 \forall a>0\ \ \text{for arbitrarily large }n,\quad A_n\le B^2/h^a .\quad} \tag{3}
$$
One can require all sufficiently large indices for each $a$. For the forward implication choose $r>a+5/2$ before taking $n$ large. For the reverse, if $\mathcal U=S$ were finite, $z/w\ne1$ would give a nonzero linear combination of the logarithms of the fixed primes in $S$ with coefficients $O(h)$. By [Matveev's bound, as stated in Theorem 3.1 here](https://nyjm.albany.edu/j/2020/26-32v.pdf#page=4), $|z-w|\ge|\log(z/w)|\gg_S h^{-C_S}$. The field is rational, heights are fixed, the primes are multiplicatively independent and zero coefficients can be dropped. The slope error is
$$
 0<c/b-z=2(c-b)/(b(b+2))\le4/(BQ), \tag{4}
$$
and similarly for $q/p$. Thus $|bq-cp|\gg_S B^2h^{-C_S}$, contradicting (3) for sufficiently large $a$.

The unrestricted determinant in Round 07 can be far smaller by using a repeated label. Those witnesses never count in (2). The condition $A_n^{\ne}\le B^{2-\epsilon}$ at infinitely many indices for one fixed $\epsilon>0$ remains sufficient. We have no deduction of that stronger condition from bare infinitude.

## 3. Making primes from a fixed number of slopes

Here we need products of log height proportional to $h$. Fix $\alpha=2$, $\theta=1/1000$ and $\delta=1/10$ in [Maynard, *Dense clusters of primes in subsets*, Hypothesis 1 and Theorem 3.1](https://compositio.nl/Content/prize2018_maynard.pdf#page=3). Choose a fixed $k$ large enough that $k>C(\alpha,\theta)$, $\delta>1/\log k$ and $C^{-1}\delta\log k>4$. Use (2) of [the smooth progression estimate](progressions.md) with $X=B$, $A=100k^2+10$, $D=1$ and its $\rho>0$. Let $e_0$ denote its exceptional parameter. It is 1 or a prime eventually avoiding $2,3,5$ and the fixed list $S$.

Suppose $w_1<\ldots<w_k\le B^{\rho/2}$ are products on $S$ with equal $\Omega$, congruent modulo $Q$, and $w_k/w_1\le1+1/(2Q)$. Take
$$
 x=\left\lfloor\frac{B}{1500w_1}\right\rfloor,\qquad
 A(t)=25(6(t+5x)+1),\qquad P_i(t)=A(t)w_i-2,\quad x\le t<2x. \tag{5}
$$
Throughout the interval the outputs are between $(0.6-o(1))B$ and $(0.7+o(1))B$, hence in the required window. Each output is $23\bmod30$ since $w_i\equiv1\bmod6$. The slope $a_i=150w_i\le B^\rho$ is coprime to the intercept $(750x+25)w_i-2$, and both coefficients are positive and $\le x^2$ since $x\ge B^{1-\rho}$ eventually. The forms are distinct. At $2,3,5$ they are units. At every other prime take $6(t+5x)+1\equiv0$ to avoid all roots at once. This proves admissibility.

Take Maynard's set of integers to be the positive integers, his prime set to be all primes and his auxiliary integer to be $e_0\le B^{2\rho}\le x^2$. In particular $k\le(\log x)^2$ eventually. The first and third parts of Hypothesis 1 follow by counting each residue with error at most 1. For the second part let $I_i=[P_i(x),P_i(2x))$. If $t\equiv j\bmod d$ and $(P_i(j),d)=1$, the prime count in the image is exactly that for the reduced class $P_i(j)\bmod a_i d$ in $I_i$. Write $N_i$ for the prime count without a restriction on $t$. The estimate for $d=1$ gives
$$
 \frac{\varphi(a_i)}{a_i}N_i=(1+o(1))\frac{x}{\log B}
$$
because $|I_i|=a_i x\asymp B$. Summing the errors over $d\le x^\theta$ coprime to $e_0$ and re-centring at $N_i\varphi(a_i)/\varphi(a_i d)$ costs at most
$$
 \ll\frac{B}{a_i(\log B)^A}
 \left(1+\sum_{d\le x^\theta}\frac{\varphi(a_i)}{\varphi(a_i d)}\right)
 \ll \frac{x}{(\log B)^{A-2}}
 \ll \frac{N_i}{(\log x)^{100k^2}} .
$$
Here $\varphi(a_i d)\ge\varphi(a_i)\varphi(d)$. This verifies the second part, including noncoprime $a_i,d$. Since $\varphi(e_0)/e_0\ge1/2$ and $\log x/\log B\ge1-\rho$, the average lower bound of Theorem 3.1 holds with the chosen $\delta$.

We obtain $\gg_k x/(\log x)^k$ parameters with at least four prime values. A fixed set of four indices works on at least a $1/\binom{k}{4}$ fraction. For each such parameter **all six pairs** are rows. Indeed (1) follows by cancelling $A(t)$ and the common part of the two products, their difference is divisible by $Q$, and $Q(P_j-P_i)\le(P_i+2)/2\le P_i$ for $j>i$. See [Nested.narrow](Nested.lean) and [Cancellation.raw_label](Cancellation.lean). Also $P_k-P_1\le(B+2)(w_k/w_1-1)$.

## 4. Fitting the slopes into the window

Enumerate $S=\{s_0,\ldots,s_{r-1}\}$. Choose $J=\lfloor c_S h\rfloor$ with $c_S>0$ small enough that all products
$$
 s_0^{(r-1)J-\sum_{i=1}^{r-1}t_i}
 \prod_{i=1}^{r-1}s_i^{t_i},\qquad 0\le t_i\le J
$$
are $\le B^{\rho/2}$. There are $(J+1)^{r-1}$ distinct products of the same degree. Group by residue modulo $Q$ and by half-open intervals of log length
$$
 \Delta=C_{S,k}Q/h^{r-2}.
$$
There are at most $Q(1+O_S(h)/\Delta)$ cells. Choosing $C_{S,k}$ sufficiently large gives at least $k$ products in one cell. Since $r\ge4$, $\Delta=o(1/Q)$, so $e^\Delta-1\le 2\Delta\le1/(2Q)$ eventually. Apply §3 and take the outside and inside pairs on four successful indices. The diameter is $O(B\Delta)$, proving (2).

## 5. Exact comparison for a fixed list

Use $A_n^{\ne}(S)$ and $A_n^{\rm nest}(S)$ requiring the two reduced labels to be supported on the fixed list $S$. Define
$$
 \sigma_n(T)=\min\{\log(v/u): 1\le u<v,\ (u,v)=1,\ u,v
 \text{ supported on }S,\ \Omega(u)=\Omega(v),\
 Q\mid v-u,\ \log v\le T\}.
$$
No real closeness constraint is imposed. For every fixed $\eta>0$ the packing in §4 with a smaller $c_S$ gives $\sigma_n(\eta h)\ll_{S,\eta}Q/h^{r-2}$ by taking two products in a cell and cancelling a unit modulo $Q$.

For some fixed $\eta>0$ and all large $n$,
$$
 B^2\sigma_n(2h)\ll_S A_n^{\ne}(S)
 \le A_n^{\rm nest}(S)\ll_S B^2\sigma_n(\eta h). \tag{6}
$$
Indeed orient $z/w$ or its reciprocal to exceed 1. Its reduced numerator is at most $(B+2)^2\le e^{2h}$, the equal-degree condition survives division, and the fraction is 1 modulo $Q$. Its log dominates $\sigma_n(2h)$, which dominates the error in (4) by the fixed-logarithm bound. In the other direction take a minimiser at $\eta h$, put $K=k-1$, and take $w_{i+1}=u^{K-i}v^i$ for $0\le i\le K$. Choose $\eta$ so $K\eta<(\rho/2)\log2$. The slopes in §3 are available by [Nested.all_residues and Nested.increasing](Nested.lean), with relative width at most $2K\sigma_n(\eta h)$ eventually. This proves (6).

For fixed $s$ with $2/6^s\le\eta$, raise the minimising fraction at $n-s$ to the power $6^s$. The congruence lifts from $6^{n-s}$ to $6^n$ by [ScaleShift.lift](ScaleShift.lean), and the log height is at most $2h/6^s$. Hence
$$
 \sigma_n(\eta h)\le6^s\,\sigma_{n-s}(2h_{n-s}),\qquad h_j=36^j .
$$
Since $\log h_{n-s}=\log h-O_s(1)$, (6) implies that the lower and upper limits of $\log(B^2/A_n(S))/\log h$ equal respectively those of $-\log\sigma_n(2h)/\log h$ for either minimum. The same holds for the intermediate cluster minimum. For a finite list these exponents are bounded by Matveev. The prime-realisation step preserves them, without ruling out finite support.
