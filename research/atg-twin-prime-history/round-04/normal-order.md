# Normal order of the actual trace and occurrence counts

Paper argument, 2026-12-27. The analytic input on shifted primes is [Scott D. Hughes, arXiv:2612.15815v1, Theorem 3](https://arxiv.org/pdf/2612.15815v1#page=2). This note uses the stated theorem, including uniformity in the multiplicative function. It does not prove that input or rely on a twin-prime hypothesis. None of the analytic estimates in this round have been formalized in Lean.

## 1. Statement

For each prime $p\ge5$ let $e(p)\in\{1,-1\}$ represent its class modulo 6 and $D(p)=p-2e(p)$. Use the actual tree of [Round 03](../round-03/seven-traces.md), branching into every prime factor of $D(p)$ with multiplicity unless $D(p)$ itself is prime, when the tree stops. Extend a real function on these primes completely additively to positive integers, with values zero at 2 and 3. Suppose

$$
|F(p)|\ll\log p,\qquad F(p)=F(D(p))+O(1). \tag{1}
$$

Then there is a constant $c_F$ such that, for every $0<\eta<1/2$ and $L=\log x$,

$$
\begin{aligned}
\sum_{5\le q\le x,\ q\ {\rm prime}} F(q)/q
    &= c_F L + O_\eta(L^{1/2+\eta}),\\
\frac1x\sum_{5\le p\le x,\ p\ {\rm prime}}\log p\,(F(p)-c_F\log p)^2
    &\ll_\eta L^{3/2+\eta}.
\end{aligned} \tag{2}
$$

In particular the number of primes $p\in(x,2x]$ at distance more than $\epsilon$ from $c_F$ in the variable $F(p)/\log p$ is $O_{\epsilon,\eta}(x/L^{3/2-\eta})$. All constants may depend on the fixed function. The constant $c_F$ is linear in $F$ by the first formula.

For the [source sum](../round-03/signed-transfer.md) $S$, the [cyclic statistic](../round-03/seven-traces.md) $T_7$, the determinant defect $\log(M(p)/p)$, and the multiplicity of the lower leaf 5, **the slope is strictly positive**. This is a normal-order result on the full prime population. Its error would overwhelm a population of size $x/L^2$. The [moving-weight argument](moving-weight.md) deals separately with that scale.

## 2. Transferring a first and a second moment

Put $w=L^B$ for a fixed $B$ large enough for Hughes's Theorem 3. Let $\Lambda_w(n)$ be zero for $n\le0$ and otherwise the indicator of no prime divisor at most $w$, multiplied by $\prod_{\ell\le w}\ell/(\ell-1)$ over primes. Define

$$
W(m)=1_{(m,6)=1}\big(\Lambda_w(m-2)+\Lambda_w(m+2)\big).
$$

Write $P_f(x)=x^{-1}\sum_{5\le p\le x}(\log p) f(p)$ with prime indices here and below. For $j=1,2$,

$$
P_{F^j}(x)=x^{-1}\sum_{m\le x} W(m) F(m)^j+O_\eta(L^{j-1/2+\eta}). \tag{3}
$$

Indeed, choose $C$ so that $|F(m)|/(CL)\le1$ for $m\le x+2$. Multiply $t^j$ by a smooth cutoff equal to one on $[-1,1]$ and use Fourier inversion. The Fourier transform is integrable with norm independent of $x$. At each frequency apply the cited theorem with $a=1$, $\nu=\pm2$ and the multiplicative function
$1_{(m,6)=1}\exp(i\xi F(m)/(CL))$. At each prime $p\ge5$ exactly one shift survives, giving $D(p)$. Replacing $F(D(p))^j$ by $F(p)^j$ costs $O(L^{j-1})$ after normalization by (1) and Chebyshev's bound. The terms at 2, 3 and the shifts of at most two endpoints are negligible. This argument uses a bounded Fourier representation. Differentiating an error term in the theorem would not give (3).

### Divisibility on the model side

Let $H=\log L$, $y=\exp(H^3)$. For every fixed $A$ and $a\le x/y$ composed of primes greater than $w$, including $a=1$,

$$
\frac1x\sum_{\substack{m\le x\\a\mid m}}W(m)
=\frac1a(1+O_A(L^{-A})). \tag{4}
$$

To see this, for each sign write $m=an$. At 2 and 3 the two coprimality requirements together allow one class modulo 6 for each sign, with normalizing factor 3. Their sum gives total density 1 after normalization. At each $5\le\ell\le w$ exactly one class of $n$ is forbidden. Truncate inclusion-exclusion for these classes with consecutive even and odd orders near $H$. Each intersection count has error $O(1)$ by CRT. There are at most $\exp(O_B(H^2))$ terms, absorbed by $x/a\ge y$. The main-term truncation gap is bounded by $(\sum_{\ell\le w}1/\ell)^r/r!$ at order $r\asymp H$, which is smaller than any fixed power of $1/L$ even after the $O_B(H)$ normalization. This proves (4).

Write $H_f(x)=\sum_{5\le q\le x} f(q)/q$. Expansion into prime divisors now gives

$$
\begin{aligned}
P_F(x)&=H_F(x)+O_\eta(L^{1/2+\eta}),\\
P_{F^2}(x)&=H_{F^2}(x)+
\sum_{\substack{qr\le x\\q,r\ge5\ {\rm prime}}}
\frac{F(q)F(r)}{qr}+O_\eta(L^{3/2+\eta}).
\end{aligned} \tag{5}
$$

Here the cross sum is **ordered**. The following details control the full ranges.

* Dropping small prime factors $\ell\le w$ and all occurrences beyond the first of each prime costs $O(H^2)$ in the first moment, using $W\ll H$, $\sum_{\ell\le w}(\log\ell)/\ell\ll\log w$ and $\sum_q(\log q)/(q(q-1))<\infty$. The second moment costs at most $O(L)$ times this error since both additive sums are $O(L)$.
* The remaining diagonal terms have divisor $q$, and distinct pairs have divisor $qr$. Use (4) up to $x/y$. In the range $x/y<a\le x$ the absolute bound for the model density is $O(H/a)$. By Mertens, $\sum_{x/y<q\le x}(\log q)/q\ll 1+\log y$. For pairs fix $q$ and use the same bound on $x/(qy)<r\le x/q$, then sum $(\log q)/q$. These tails cost $O(H(1+\log y))$ and $O(LH(1+\log y))$, respectively. The diagonal with $(\log q)^2$ obeys the latter bound as well.
* Restoring the small primes on the harmonic side fits within these errors. Adding $q=r$ to the cross sum costs $O(1)$ since the denominator there is $q^2$.

## 3. The integral equation

Suppose $f(p)\ll(\log p)^j$ in absolute value and $P_f-H_f=O(L^\alpha)$ with $\alpha>j-1$ and $\alpha>0$. Write $h(u)=H_f(e^u)$ and $P(u)=P_f(e^u)$. Partial summation gives exactly, for $u\ge1$,

$$
h(u)=P(u)/u+\int_1^u (v^{-1}+v^{-2}) P(v)\,dv.
$$

The lower endpoint has zero prime sum. Since $P(u)=O(u^j)$, this gives $h(u)=I(u)+O(u^\alpha)$ with $I(u)=\int_1^u h(v)\,dv/v$. Thus $(I(u)/u)'=O(u^{\alpha-2})$ almost everywhere, and the quotient is locally absolutely continuous. If $\alpha<1$, integration to infinity yields $h(u)=cu+O(u^\alpha)$. If $\alpha>1$, forward integration yields $h(u)=O(u^\alpha)$.

Apply the first case to $F$ by (5). Now $G(n)=F(n)-c_F\log n$ on integers coprime to 6, with zero values assigned at the primes 2, 3, still satisfies (1). By Mertens, $H_G(x)=O_\eta(1+L^{1/2+\eta})$. Its ordered cross sum in (5) is

$$
\sum_{5\le q\le x} \frac{G(q)}q H_G(x/q)=O_\eta(L^{3/2+\eta}).
$$

Apply the second case to $G^2$ and return to $P_{G^2}$ to obtain (2). No independence between the prime factors of $D(p)$ has been assumed.


## 4. Actual observables and strict positivity

Write $A_p$ for the laminar matrix, $D_+$ for the diagonal of upper partners, $H_p=I-A_pD_+^{-1}$ and $G_p(t)=\det(I-tH_p)$. The subtree polynomial equals the product of child polynomials plus $2e(p)t^{d_p}/M(p)$ at an internal vertex. Here $d_p$ is the leaf count. On the upper and lower endpoints of a terminal pair the polynomials are 1 and $1-2t/u$, respectively, where $u$ is the upper endpoint. The tree has $d_p\ll\log p$ by $4^{d_p}\le p-1$.

* Every fixed $F_j(p)=\operatorname{tr}(H_p^j)$ satisfies (1). The eigenvalues have modulus less than $4/7$ by [Round 03, §2](../round-03/seven-traces.md). If $d_p>j$, the degree-$j$ logarithmic coefficient agrees exactly with that of the child product, so $F_j(p)=F_j(D(p))$. If $d_p\le j$, both sides are bounded by constants depending only on $j$, including at a terminal. This applies to $T_7=\sum_{j\le7}F_j/(j\,32^j)$.
* For the source sum $S$, the extra contribution at a source is at most $1/7$. At upper terminals the lower partner contributes $1/p$. The determinant defect $D_*(p)=\log(M(p)/p)$ has shift error $\log(D(p)/p)$ since $M(p)=M(D(p))$. The bound $D_*(p)\ll\log p$ follows also from $d_p\ll\log p$ and the signed occupation estimate. All three observables $S,T_7,D_*$ are nonnegative and dominate a fixed positive multiple of the actual lower-leaf count $b_5$ by (7)–(8) of Round 03 and $S\ge b_5/7$.
* The count $b_5$ has $b_5(5)=1$ and is exactly shift invariant except at 5 and 7. To see that $c_{b_5}>0$, put $B(x)=P_{b_5}(x)$. Retain prime divisors $q\le x^{2/5}$ of the actual $D(p)$. The two signs give two reduced classes modulo $6q$ with total main coefficient $1/(q-1)$. [Bombieri–Vinogradov](https://kskedlaya.org/18.785/bombieri.pdf#page=1), with the logarithmic weight and $b_5(q)\ll\log q$, gives
  $B(x)\ge H_{b_5}(x^{2/5})-O_A(L^{-A})$ for any fixed $A$. Prime powers in the input theorem contribute $O(x^{-1/10}L^{O(1)})$ after summing these moduli and dividing by $x$. The two exceptional parent primes have bounded total cost.
* Since the harmonic sum contains $1/5$, absorb the error as a factor $1-\epsilon$ for large $x$. The partial summation identity in §3 gives
  $B(e^u)\ge(1-\epsilon)\int_{u_0}^{(2/5)u}B(e^v)\,dv/v$ for fixed $u_0>\log5$. Compare to $C u^{11/20}$. The coefficient $(2/5)^{11/20}/(11/20)>1$ allows a small $\epsilon$ and then a large starting point to absorb the lower endpoint. Choose $C>0$ small enough on the initial compact interval where $B(e^u)>0$, then induct on intervals with endpoints increasing by a factor $5/2$. This gives $B(x)\gg L^{11/20}$. If $c_{b_5}=0$, (5) and (2) would give $B(x)\ll L^{1/2+1/100}$, a contradiction.

This last argument adapts the [earlier prime-coordinate lower bound, §2](../round-02/PRIME-RELATION-HEIGHT-WITNESSES.md) to the lower leaf alone. It applies also to each fixed existing terminal coordinate, with its own positive seed. Strict positivity matters. A centered second moment without a nonzero slope would not bound the low tail considered here.
