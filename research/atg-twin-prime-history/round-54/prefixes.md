# The actual R53 prefixes, their cofactors, and a controlled change of charge

Write $L=\log X$, $H=\log L$, $Y=L^\gamma$, $\gamma>0$ fixed. All charges below use the complete R02 histories. Take **the increasing prefixes** of [R53, small-band §2](../round-53/small-band.md) with its possible one deleted label. Thus $V$ is the retained prime band, $N=|V|$, $t=\lfloor L/H^2\rfloor$ for $\gamma\ge1$ and $t=N$ otherwise. For each $t$-subset $B$ let $d=\prod_{x\in B}x$. Its parent list consists of primes $p=5\bmod6$ with $p+2=d b$ and no factor of $b$ in $V$. The prefix stops at the first reciprocal sum at least $1/(10L(2Y)^t)$. Denote it by $\mathcal P_B$, its union by $\mathcal P$, and use reciprocal weights. Set $c=c_Q>0$ from [the charge note](charge.md).

## 1. What can be lowered on those same lists

Use any $M=7^j$, $j\ge0$, in either of these regimes:

* $\log M\le L/H$,
* $L/H=o(\log M)$ and $\log M\le(5/12-\delta)L$ for fixed $\delta>0$.

For each regime the statements below hold along every such sequence. The gap between regimes is not needed. At $M=1$ we impose no additional condition. In every original prefix keep the rows with $M\mid b$, with no exact-valuation restriction. On each prefix, uniformly in $B$, the retained fraction is

$$
                (1+o(1))/\varphi(M)                          \tag{1}
$$

by count and by reciprocal mass. For each fixed $0<\epsilon<1/4$ all but a fraction $O_\epsilon(H^{-2}+L^{-\epsilon})$ of these rows satisfy

$$
 \begin{split}
 Q(b)&=c(L-\log d-\log M)+O(L^{1/2+\epsilon}),\\
 Q(p)&=Q(d)+c(L-\log d-\log M)+O(L^{1/2+\epsilon}).
 \end{split}                                                 \tag{2}
$$

In particular, in each original cell the typical cofactor charge is lowered by $c\log M$ up to the stated errors. These are comparisons of distributions at fixed $B$, not paired observations of a single prime before and after a modification.

The union of retained lists has

$$
          \asymp \frac{X\binom Nt}{L(2Y)^t\varphi(M)}
                     = X^{1-o(1)}/\varphi(M)                 \tag{3}
$$

roots. For example take $j=\lfloor L/(\sqrt H\log 7)\rfloor$. Since $\log d=O_\gamma(L/H)$ and $Q(d)\ll\log d$, one obtains $X^{1-o(1)}$ true prime roots in the **original** selection with

$$
                 Q(p)=cL-cL/\sqrt H+o(L/\sqrt H).             \tag{4}
$$

The same estimate holds for $Q(b)$. More generally one may replace $1/\sqrt H$ by any rate tending to zero more slowly than $1/H$. For $j=\lfloor\theta L/\log 7\rfloor$, $0<\theta<5/12$, the slope is $(1-\theta)c$ and (3) gives $X^{1-\theta-o(1)}$ roots. The fixed-power, unmarked antecedent is [R04, cohorts §1](../round-04/cohorts.md).

For context, also at $M=1$ a typical cell satisfies $Q(d)-c\log d=o(L/H)$. Indeed (1) of the charge note at log-height $\log Y$ and Cauchy–Schwarz give mean absolute centered cost per label $O_\eta((\log Y)^{(1+\eta)/2})$. A uniform $t$-subset has expected sum of absolute centered costs at most $t$ times this. This is $o(L/H)$ since $t=O_\gamma(L/H^2)$ for large $L$. The reciprocal weights of cells are asymptotically uniform, including after (1), so Markov applies. Equations (1)–(2) give $Q(p)=cL+o(L/H)$ on almost all original parents. For a fixed $B$ the term $Q(d)-c\log d$ should be retained.

## 2. Distribution on short segments, with the exceptional conductor excluded

Use

$$
 Q_0=\exp((2\gamma+10)L/H),\qquad
 \mathcal T=\{\text{primes in full dyads with log endpoints in }
                         [L/H^4,L/H^3]\}.
$$

Use consecutive dyads of ratio 2 fully contained in this log range. In applying Landau–Page and Gallagher use the same $Q_0$ and exceptional primitive character convention as [R53](../round-53/small-band.md), see [Ramaré, Ch. 11, Theorems 11.1–11.2](https://ramare-olivier.github.io/Maths/ChennaiLectures2010.pdf#page=61). Take the R53 deletion of a band prime dividing the possible exceptional conductor if available. Also remove one prime from $\mathcal T$ dividing that conductor if available. This latter deletion is only for the auxiliary estimate and does not change any prefix.

For $q_1,q_2$ distinct in $\mathcal T$ let $f$ be $1,q_1$ or $q_1q_2$. For $r=1$ or $r\in V$ let

$$
                   D_0=6dMfr .
$$

No exceptional conductor divides any such modulus. Indeed a prime divisor in either retained band cannot account for an entire exceptional conductor meeting that band, by the deletion. A primitive real conductor on the remaining possible primes $2,3,7$ dividing this modulus divides 42, since the character is trivial on the odd-order kernel above 7. Fixed characters cannot be exceptional for large $X$.

On any initial segment $(X,X+z]$ with $X\exp(-C_\gamma L/H^2)\le z\le X$ for any needed fixed $C_\gamma$, and every reduced class $a$ modulo $D_0$, we use

$$
 \#\{X<p\le X+z:p\equiv a\bmod D_0\}
               =(1+o(1))\frac{z}{\varphi(D_0)L}.              \tag{5}
$$

Here are the two justifications.

* For $\log M\le L/H$ the modulus is below $Q_0$. Take $x=X+z$, $h=z$ in Gallagher. We have $\exp(\sqrt{\log x})\le Q_0$ and $Q_0^{a_0}\le x/Q_0\le h$. The sum of primitive errors away from the exceptional character is $o(h)$, since $\log x/\log Q_0\to\infty$. Following orthogonality, the induced-character and higher-power errors $O(L^2+\sqrt X L^2)$ are negligible even against $h/Q_0$.
* For $L/H=o(\log M)$ use [Thorner–Zaman, v2, Theorem 1.1 and Corollary 3.1](https://arxiv.org/pdf/2108.10878v2#page=6). The radical of $D_0$ is $\le Q_0$, with log $O_\gamma(L/H)=o(\log D_0)$. A real exception in their region would have primitive conductor dividing that radical, and would be within $1/(13\log(3D_0))=o(1/\log Q_0)$ of 1, hence excluded by the same Landau–Page deletion. Thus their parameters are $\lambda=1$, $\theta_{\rm TZ}=7/12$. Now $z/\varphi(D_0)\ge (X+z)^{7/12+\delta/2}$ for large $X$. The denominator in their negative exponential is $o(L)$, since $\log\operatorname{rad}(D_0)=O_\gamma(L/H)$ and $\log(D_0 x/z)=O(L)$. We use the varying-radical corollary, not the subsequent fixed-radical simplification.

Both estimates give (5) with errors uniform in the indicated moduli and endpoints. The reciprocal version has $\log(1+z/X)$ in place of $z$. For segments shorter than the lower endpoint in the partial summation, use monotonicity at a cutoff smaller by a factor $L$ (increase $C_\gamma$). This contributes $o(1)$ relatively.

The class of interest has $p=5\bmod 6$ and $p=-2\bmod dMfr$ and is reduced. Excluding all $r\in V$ from the extra cofactor costs relative $O(\sum_{r\in V}1/(r-1))=o(1)$ by the union bound applied to (5), including $r\mid d$. Thus with $n=b/M$, the count requiring $f\mid n$ and all the original exclusions is

$$
            (1+o(1))\,z/(2\varphi(d)\varphi(M)\varphi(f)L). \tag{6}
$$

Again the reciprocal variant holds. In the unconditioned case $M=f=1$ the stopping threshold and (6) show that each actual prefix length $z_B$ satisfies

$$
         z_B\asymp X d/(2Y)^t,\qquad
              0\le\log(X/z_B)\ll1+t .
$$

For example test lengths $Xd/(20(2Y)^t)$ and $Xd/(2Y)^t$ on either side of the stopping mass, using $\varphi(d)/d=1+o(1)$ and $\log(1+s)\ge s/2$ for $0\le s\le1$. Both lie in the range of (5) because $d>Y^t$. Formula (6) now applies at the actual stopping points, proving (1). This step avoids treating the increasing prefix as a random sample of its fibre.

Use §2 of [the charge note](charge.md) with $m=dM$, $T=X/(dM)$ and interval for $n$ given by $(X+2)/(dM)<n\le (X+z_B+2)/(dM)$. We have $\log T\asymp L$, $m/\varphi(m)=O(1)$, $w=O(1+t)$ and the required lower count by (6). Since 7 is an upper twin prime, $Q(M)=0$. The identity

$$
       Q(p)=\log(1+2/p)+Q(d)+Q(n)
$$

includes every occurrence in the remaining cofactor. This proves (2) and the stronger tail estimate (3) of the charge note applies here as well. In particular at $M=1$ the proportion with $Q(b)\le cL/2$ is $O_\eta(H^{-2}+L^{-1+\eta})$, uniformly in the cell.

## 3. Sharp fixed routing through the residual factor alone

On any union of the retained lists of §1, with reciprocal parent law, one can discard an $o(1)$ fraction of roots and at most $L^{-1+o(1)}$ of the original reciprocal label mass and obtain the fixed-kernel conclusion (1) of [the deep routing note](deep-routing.md). One may first restrict to the rows satisfying (2) above. The transition can be required to go into $n$, hence into $b$, **without using any factor of the marked product $d$ as its first child**. In fact the first child can be required to lie in $\mathcal T$. The same argument works with $d=1$, $z=X$ and no band exclusions, e.g. for ordinary primes of sign 5. It suffices to discuss untrimmed roots first.

Take $q\in\mathcal T$ and write $v$ for its lower dyadic log endpoint. Apply the array construction of the deep routing note to the actual subtree rooted at $q$, using the same labels $V$ and the translated grid if necessary. Define the new nonnegative array

$$
        U_p g=\frac{1}{S}\sum_{\substack{q\in\mathcal T\\q\mid n}}W_v g(q),
                     \qquad S=\sum_{q\in\mathcal T}1/(q-1)\sim\log H.
$$

The first level is a proper factor since $q\ll\exp(2L/H^3)$ and $\log n\asymp L$. The asymptotic for $S$ follows from Mertens. The possible deletion of a single prime does not affect it. Formula (6) gives single and distinct-pair divisibility probabilities $(1+o(1))/\varphi(f)$ uniformly in every $B$. If $J_p$ counts those distinct divisors, then $E(J_p/S-1)^2=o(1)$ by expanding the square, and $J_p=O(H^4)$ deterministically by product size.

For centered $g$, Cauchy–Schwarz inside each row gives

$$
       E (U_p g)^2
       \ll\frac{H^4}{S^2}\sum_{q\in\mathcal T}
                    \frac{(W_v g(q))^2}{q-1}
       \ll\frac{H^4}{S} L^{-1+\xi}\|g\|_{2,\mu_0}^2 .
$$

The last step uses complete dyads in (2) of the deep routing note, adding the possible missing prime only to upper bound a nonnegative sum. The power of $H$ is absorbed by starting with a smaller $\xi$. For the row sums the crude maximum $H^4$ is too costly. Instead write $R(q)=W_v1(q)-1$ and use the same pair probabilities with absolute values:

$$
 E(U_p1-J_p/S)^2
 \ll S^{-2}\left[\sum_{q\in\mathcal T}\frac{R(q)^2}{q-1}
                 +\left(\sum_{q\in\mathcal T}\frac{|R(q)|}{q-1}\right)^2\right]
 \ll a+o(1)
$$

by Cauchy–Schwarz and the dyadic row estimate. Thus the two hypotheses of the pruning and balancing argument hold on the full union, with no assumption of independence of the descendants. Restricting first to an event of probability $1-o(1)$ increases these nonnegative square bounds by a factor $1+o(1)$ at worst. Apply §§2–4 there. This proves the assertion, including when a single original cell is used. Different prescribed subpopulations can require different kernels.

## 4. Residual target

The $7^j$ prescription reduces typical charge by $c\log M$ at relative population cost $\asymp1/M$. For $M=X^{o(1)}$ the resulting slope is still $c$. A fixed positive fraction of consumed log-height costs a fixed counting exponent. For example in (4) the parent population beats every fixed power loss, but its charge is still $(c+o(1))L$. The estimate does not provide the $Q(b)=o(L)$ population needed in R53.

The large-deviation question can be restricted further as a **sufficient** test. In the $M=1$ prefixes discard all rows with a prime factor of $b$ greater than $4T\exp(-2w-4)$, using the cell-specific $T,w$ of §2. Also discard the larger repeated powers from §2 of the charge note. These deletions cost $O(H^{-2})$ in proportion. The sharp routing conclusion still holds on a further asymptotically full part. Here the truncated square (4) of the charge note gives proportion $O_\eta(L^{-1+\eta})$ with $Q(b)\le cL/2$. A lower of relative size $\exp(-o(L))$ for $Q(b)=o(L)$ even in this restricted set would suffice for the R03 contradiction, since $\log d=o(L)$. No such lower is deduced. In particular deleting an $o(1)$ fraction is not justified as preserving an unknown rare low-charge event.
