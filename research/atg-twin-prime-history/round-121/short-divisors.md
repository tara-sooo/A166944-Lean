# Signed estimates on actual small divisors of the expanding integer

This is a paper argument. The object throughout is the [asymmetric R120 sum](../round-120/asymmetric-semiprime-matching-and-largest-factor-removal.md), with its original numerical exponents. The short divisors here divide the **expanding integer**. They are not imposed on the opposite prime or weighted semiprime.

## 1. Normalization and signed statement

Fix $u=12/25,\ v=1/100,\ L=\log x,\ I=[x/2,x-2]\cap\mathbb Z$. Run once over $(m,y)=(n,n+2)$ for $n\in I$ and once over $(m,y)=(n+2,n)$. Use the same $x$ both times. Put

$$
 \Pi_2=\prod_{p>2}\left(1-\frac1{(p-1)^2}\right),\qquad
 H=\Pi_2 x/L,\qquad M=H/L.
$$

The partner is $F(y)=A(y)-1_{\mathbb P}(y)$. The only nonzero $A$ occur at $y=rs$ for distinct primes $r<s$ with $r>x^v$. Their weight is $\log r/\log y$ for $r\le x^u$ and $1$ otherwise. Let

$$
 U(m)=\sum_{d\ell k=m,\ d>x^u,\ \ell>x^v}\mu(d)\Lambda(\ell),\qquad
 B(m)=1_{\Omega(m)\ge3,\ P^+(m)\le x^{1-u}}U(m).
$$

Use $P^+,P^-$ for greatest and least prime factors. In this note $G$ may be $F$, $A$, or the prime indicator. **In either orientation**, for every fixed $A_0>0$,

$$
 \boxed{\displaystyle
 \sum_{\substack{1<b\le x^\alpha\\ b\ {\rm squarefree}}}
   \left|\sum_{b\mid m} B(m)G(y)\right|\ll_{A_0} xL^{-A_0},
 \qquad \alpha=\frac{36}{3650}<v.}                              \tag{1}
$$

The inner sum always runs over the stated physical pairs. The absolute value is taken after summing each pinned group. Formula (1) has no constant coefficient $b=1$. That coefficient is precisely where a full signed bound is missing. The result also holds for any fixed $0<\alpha<.01$ by the same proof. These estimates apply with simultaneous actual primality or the given weights of the opposite integer.

## 2. Two short sums suffice on a marked row

For $m>x^v$ the elementary convolution identities $\log=1*\Lambda$ and $\mu*1=\mathbf1_{\{1\}}$ give the Vaughan identity

$$
 \Lambda(m)=U(m)+T_1(m)-T_2(m),\qquad
 T_1=\sum_{d\mid m,\ d\le x^u}\mu(d)\log(m/d),\qquad
 T_2=\sum_{d\ell\mid m,\ d\le x^u,\ \ell\le x^v}\mu(d)\Lambda(\ell).
$$

Indeed summing over all $d$ and $\ell>x^v$ leaves $\Lambda(m)$, and the $d\le x^u$ part is $T_1-T_2$. No conjecture concerning shifted Möbius functions enters this identity.

On $b\mid m,\ b>1$ as in (1), $m$ is composite and its smallest prime is below $x^v$. On a squarefree semiprime $r s$ there, $U=0$ by matching, as also checked algebraically in [Divisors.lean](Divisors.lean). The prime powers where $\Lambda(m)$ can be nonzero cost $O(x^{1/2+o(1)})$ in (1) including divisor multiplicity. If $P^+(m)=p>x^{1-u}$, write $m=ph$. Then $h\le x^u$ and pointwise $U=-1_{h>x^v}\Lambda(h)$ by the R120 divisor calculation. At degree at least three, only a proper prime power $h>x^v$ can contribute. Their total cost with all choices of $b$ is $O(x^{1-v/2+o(1)})$, since $\sum_{h>Y,\ h\text{ proper prime power}}1/h\ll Y^{-1/2}\log(2Y)$ and $\tau(m)=x^{o(1)}$. These bounds also cover square semiprimes. Thus the marked sums in (1) may use $-T_1+T_2$ with an admissible total error. Even moduli give zero since $G(y)$ requires $y$ odd on this slab.

## 3. The distribution input and the cost of overlaps

We use [R119 §§1–2](../round-119/ordinary-vaughan-type-I-main-on-the-fixed-signed-score.md). We recall the needed precision, including a version used again in [the high degree argument](fourier-tail.md). On a slab $J\subseteq[x/2,2x]$ of length comparable to $x$, let $g$ be supported on a fixed number of prime factors all of size at least $x^c$ for fixed $c>0$. Allow distinctness, ordering and finitely many fixed cutoffs on products, bounded constant coefficients on the resulting sectors, and factors $\log p/L$ or $L/\log m$ there. For every fixed $\rho<1/2$, every fixed $k$ and arbitrary $A_0$, the total reduced-class discrepancy, maximized over subintervals and reduced classes, summed over $d\le x^\rho$ with weights $\tau(d)^k$, is $\ll x L^{-A_0}$. The principal term is the unconditioned sum divided by $\varphi(d)$.

Here are details of the extension to prevent any assumption about distribution at the fixed shift.

* For one prime use ordinary [Bombieri–Vinogradov](https://kskedlaya.org/18.785/bombieri.pdf), with the usual partial summation and prime-power deletion. For two or more use the product proof of R119. Split into multiplicative boxes of ratio $1+L^{-K}$ with $K$ fixed but sufficiently large. On a full box split off one prime slot, with lengths bounded by $U_1,U_2$, both $\gg x^c$ and $U_1U_2\asymp x$. The two coefficient square sums are $\ll U_i L^{O(1)}$. On primitive conductors of size $Q$ the multiplicative large sieve and Cauchy give the bound $L^{O(1)}(Q\sqrt{x}+x/\sqrt{U_1}+x/\sqrt{U_2}+x/Q)$ with reciprocal totient weights. For a lift by $b_0$ restrict both blocks to units modulo $b_0$ and sum $1/\varphi(b_0)$, losing a log power. Above a sufficiently high fixed log power of conductor this pays any required precision. Below it use Siegel–Walfisz in the prime slot. Its coprimality restriction removes $O_c(1)$ primes. The box count is a fixed log power, paid by increasing initial precision.
* The product boundary boxes have ordinary mass $O(L^{-K}xL^{O(1)}+x^{1-c}L^{O(1)})$ by fixing all but one slot on the boundary and counting this last slot in an interval of relative width $O(L^{-K})$. This also covers coincident or nearly equal prime slots. For these boxes use their positive majorant and the full box discrepancy. The same reasoning handles partial intervals and bounded smooth log weights by approximation, taking $K$ large before setting the box discrepancy precision. Thus this argument permits any **fixed** number of slots, with no claim of mild constants.
* Initially the principal term retains coprimality to $d$. A common prime divisor is $\ge x^c$, so summing the deleted mass over odd moduli with reciprocal totient weights costs $O(x^{1-c+o(1)})$ from the sum of reciprocal squares. Finally the discrepancy per modulus is $\ll x\tau(d)^{O(1)}/d$ by counting ordinary integers. Cauchy with one copy of the unweighted discrepancy bound and $\sum_{d\le x}\tau(d)^a/d\ll_a L^{O_a(1)}$ gives the stated fixed divisor weights. This also proves the required versions with one extra $\log m$ by partial summation.

For (1) the moduli are $[b,d]$ and $[b,d\ell]$, where brackets denote lcm. In either case their exponent is at most

$$
                   \rho=u+v+\alpha=3649/7300<1/2.
$$

Each variable divides the modulus, so the total number of representations per modulus is at most $\tau(\text{modulus})^3$. This is valid with all signs selected separately for each $b$. The preceding argument permits replacing each divisibility condition by its ordinary reciprocal totient in the two short sums, with the aggregate error in (1). Even moduli are omitted entirely, including their would-be principal terms.

## 4. Cancellation of the complete principal terms

For odd $h$ with $\operatorname{rad}(h)\le x^{\alpha+v}$, put $a(d)=\mu(d)/\varphi(d)$ on odd $d$ and zero otherwise. Uniformly for $Z\in[x^{u-\alpha-v},x^u]$ we need

$$
 \sum_{(d,h)=1,\ d\le Z} a(d)=O_A(L^{-A}),\quad
 \sum_{(d,h)=1,\ d\le Z} a(d)\log d
   =-2\Pi_2\prod_{q\mid h}\left(1-\frac1{q-1}\right)^{-1}
       +O_A(L^{-A}).                                         \tag{2}
$$

Use the unrestricted two estimates in R119 (5), obtained there from the prime number theorem for $\mu$. Convolve with the positive sequence supported on primes of $h$ and their products with local weight $(q-1)^{-j}$ at $q^j$. Its mass is the displayed product, $L^{O(1)}$ by Mertens. Its absolute moment of order $1/5$ is $\prod_{q\mid h}(1-q^{1/5}/(q-1))^{-1}=\exp(o(L))$ uniformly. Indeed even the first $O(L)$ odd integers bound the sum of the nonconstant logarithms by $O(1+L^{1/5})$. Above $\sqrt Z$ this pays any log loss and allows a log weight. Below $\sqrt Z$ the unrestricted errors can be taken to arbitrary log precision. This proves (2), including the logarithm of the convolution variable.

For $T_1$, split $d=e f$ with $e\mid b$ and $(f,b)=1$, using squarefreeness. Then $1/\varphi([b,d])=1/(\varphi(b)\varphi(f))$. In (2) the endpoint $x^u/e$ is uniformly legal. The $\log m-\log e$ coefficient costs only the first error of (2). The remaining main term from $-\log f$ is independent of $e$ up to $\mu(e)$ and **vanishes** since $\sum_{e\mid b}\mu(e)=0$.

For $T_2$ fix the odd prime power $\ell=q^j\le x^v$. Write $d=e f$ with $e\mid\operatorname{rad}(bq)$, $(f,bq)=1$. The exact formula is

$$
 \frac1{\varphi([b,d\ell])}
  =\frac{q^{-1_{q\mid e}}}{\varphi([b,\ell])\varphi(f)} .
$$

The extra exponent of $q$ costs $1/q$ even if $q\mid b$, since $b$ is squarefree. The first estimate of (2) alone suffices. All errors sum with at most log losses. For example, after grouping $[b,\ell]$ the number of choices of $b,\ell,e$ is at most a fixed divisor power, and the reciprocal totient and $\Lambda$ weights have log-power total. Thus (1) follows. With $b=1$ the derivative main at $T_1$ instead survives, giving $2\Pi_2\sum G(y)$ for $T_1-T_2$, consistently with R120.

A large number of different $b$ can divide a single parent. Adding the absolute bounds in (1) does not authorize replacing the divisor sum by an indicator of their union. [The band argument](bands.md) makes that step with explicit error.
