# Counting pairs by a difference of two ordinary variances

This is a paper corollary of the [covariance calculation](covariance.md). The final statistic uses only integers and rational arithmetic. It tests **one internal label**, with no moving temperature, unknown slope, logarithm in its definition, or list of candidate terminal pairs.

Let $P_X$ be the primes in $(X,2X]$, $A_X$ the integers in that interval coprime to 6, and $N=|P_X|$. Let $T_2(X)$ count $p\in P_X$ with $p+2$ prime. Use uniform probability on each set and the population variance (denominator equal to the set size). Let $F(n)$ count literal occurrences of **23** in the full stopped R02 forest of $n$, with one tree per prime factor with multiplicity. Thus $F(23)=1$ since $D(23)=25=5^2$, and $F(p)=0$ at **every** terminal prime. More explicitly, given the prime list, compute the integers in increasing order by

$$
 F(1)=0,\quad F(ab)=F(a)+F(b),\quad
 F(p)=\mathbf1_{p=23}+
          \sum_{\substack{q\mid D(p),\ q\ \mathrm{prime}\\ q\le D(p)/5}}
                        v_q(D(p))F(q).                       \tag{1}
$$

A proper prime divisor of a composite neighbour always passes this cutoff. Detecting all needed divisors still takes arithmetic work. This is not a faster algorithm for counting prime pairs.

Write $\mu_P,\mu_A$ for the means of $F$ and $V_P,V_A$ for its variances. Then for some **fixed** $\delta>0$,

$$
 \boxed{\displaystyle
        T_2(X)=\frac{N}{2\mu_P^2}\big(V_P-V_A\big)
                      +O\left(\frac{X}{(\log X)^{2+\delta}}\right).} \tag{2}
$$

The formula also holds with $\mu_A$ in the denominator. In particular if $V_P-V_A$ exceeds $u/(\log u)^B$ along arbitrarily large scales, with $u=\log X$ and any fixed $B>0$, then there are infinitely many twins. No such lower bound has been obtained.

## 1. The internal count has positive slope

For primes $p>3$, $F(p)-F(D(p))=\mathbf1_{p=23}$ exactly. On a terminal both endpoints have zero count. For every actual root $F(p)\ll\log p$ by the vertex bound in [R41](../round-41/shallow-omitted-forest-and-terminal-cohorts.md). The slope $c$ of [R04](../round-04/normal-order.md) is positive. To spell out the adaptation of its §4, let $P_F(x)=x^{-1}\sum_{5\le p\le x} F(p)\log p$. Nonnegativity, the shift relation, and BV for the two classes modulo $6q$ give for arbitrary fixed $J$

$$
 P_F(x)\ \ge\ \sum_{5\le q\le x^{2/5}}\frac{F(q)}q
                         -O_J((\log x)^{-J}).
$$

The harmonic sum contains $1/23$ for large $x$. Absorb the error as a factor $1-\epsilon$. Partial summation as in R04 then gives $P_F(e^u)\ge (1-\epsilon)\int_{u_0}^{2u/5}P_F(e^v)\,dv/v$ for large $u$. For small fixed $\epsilon$, $(1-\epsilon)(2/5)^{11/20}/(11/20)>1$. Comparing on successive intervals to a small multiple of $u^{11/20}$ gives this lower for $P_F(e^u)$, contradicting R04's $O(u^{1/2+1/100})$ if $c=0$.

## 2. Uniform prime roots

Write $G(n)=F(n)-c\log n$, $V(u)=\sum_{5\le q\le X}G(q)^2/q$ over primes. For uniform prime roots the argument of [covariance §§2–3](covariance.md) gives

$$
 V_P=V(u)+c^2 u^2 \frac{|E\cap P_X|}{N}+O(u^{1-\delta}).        \tag{3}
$$

Here is why the change of measure preserves the main term. In [transfer (1)](transfer.md) use partial summation against $1/\log p$ in place of $1/(p\log p)$ after subtracting cumulative estimates. The prime main term normalizes to the very same divisor weight $1/\varphi(d)$. All nonnegative upper estimates at the root survive by bounded density ratios. Keep the **reciprocal** input estimates for child sums and the already proved (4) of the covariance note for their signed means. The expansions of $T,T^2$ then give $E_{P_X}G=O(u^{1/2-\delta})$ and $E_{P_X}G^2=V(u)+c^2 E_{P_X}[\mathbf1_E(\log p)^2]+O(u^{1-\delta})$. Replacing $\log p$ by $u$ in the terminal term costs $O(1)$ by the upper sieve. Subtracting the squared mean and replacing $G$ by $F$ in the variance cost $O(u^{1-\delta})$, decreasing $\delta$ if needed, since $\log p-u$ is bounded. These changes at the outermost average also extend [the Gaussian moment conclusion](gaussian.md) to uniform prime roots: the comparison (3) there is unchanged and the harmonic child moments have already been identified.

## 3. Uniform integers coprime to six

We show

$$
                           V_A=V(u)+O(u^{1-\delta}).            \tag{4}
$$

For $d$ coprime to six the probability of $d\mid n$ is $1/d+O(1/X)$ by interval counting, and $O(1/d)$ for all $d\le2X$. Counting additional prime powers in $G$ costs $O(1)$ in $L^2$ by summing the convergent least-common-multiple series as in [transfer §4](transfer.md). For the distinct-prime expansion, work first with a prime or a pair of distinct primes of product $\le R=X\exp(-2u^\alpha)$ as in that note. The relative counting error is exponentially small in $u^\alpha$. The diagonal gives $V(u)+O(u^{\alpha+\epsilon})$ including the cost of the primes above $R$, by the R54 dyadic square bound up to $2X$. The mean and the mixed terms up to $R$ are $O(u^{1/2-\delta})$ and $O(u^{1-\delta})$, respectively, by (4) of the covariance note.

For $R<qr\le2X$, $q<r$, the larger prime has log-height $\gg u$ and for fixed $q$ ranges over log length $O(u^\alpha)$. Thus

$$
 \sum_{R<qr\le2X,\ q<r}\frac{|G(q)G(r)|}{qr}
                 \ll \sqrt{u^{\alpha-1}(1+\log u)}\,V(u+\log2)
                 \ll u^{1-\delta}
$$

by Cauchy–Schwarz and Mertens. The analogous single-prime tail is $\ll u^{(\alpha-1)/2}\sqrt{V(u+\log2)}$. Restore powers by Cauchy–Schwarz, subtract the squared mean and change back to $F$ as for (3). This proves (4), as well as $\mu_A=cu+O(u^{1/2-\delta})$.

Finally $\mu_P=cu+O(u^{1/2-\delta})$ and $|E\cap P_X|=2T_2(X)+O(1)$, with possible edge crossings at $X$ and $2X$. Subtract (4) from (3), use $N\asymp X/u$ and absorb the replacement of $cu$ by either mean. This proves (2). For example if $T_2(X)\sim a X/u^2$ with $a>0$, then $(V_P-V_A)/u\to2ac^2$, and conversely for that positive limit. This implication assumes neither such asymptotic.

## 4. What the cancellation costs

There is an exact finite version of the mixture calculation for the 23 count. Let $t=|E\cap P_X|/N<1$, and write $a,b$ for the first and second raw moments on $P_X\setminus E$. Put $V_0=b-a^2$. All the other rows have value zero. Thus $\mu_P=(1-t)a$ and

$$
             V_P-V_A=(1-t)(V_0-V_A)+t\big((1-t)a^2-V_A\big).
$$

The rational identity is [zeroRows](Covariance.lean). The two-form upper sieve gives $t\ll1/u$. Since $V_A\ll u(1+\log u)$ and $a\sim cu$, the last term is $t\mu_P^2+O(1+\log u)$. Equations (3)–(4) therefore give $V_0-V_A=O(u^{1-\delta})$ after decreasing $\delta$. This isolates the estimate on nonterminal roots that does the analytic work. The exact mixture identity alone places no useful sign restriction on that difference. Neither $t$ nor the classification of roots by $E$ occurs in the estimator (2).

Under a finite terminal set both variances have the same strictly positive linear main term by [the lower bound](positive.md) and [the covariance identity](covariance.md). More generally their common term may be as large as $O(u\log u)$. A positive lower for either one, or high rank of either covariance matrix separately, gives no signed lower for their difference.

In contrast with [R04's exponential test](../round-04/moving-weight.md), (2) cancels the typical contribution by a second population. Its formal error is a fixed inverse power of $\log X$ below the conjectural counting scale. The power saving is not made numerically effective here. The expression can be negative at finite $X$. No sign constraint or bound on the first scale of accuracy is used.

## 5. A test on the second tensor power

Use a fixed vector $F$ of observables as in [the covariance note](covariance.md) with $c_F\ne0$. Put $\mu=E_{P_X}F$ and $\Delta_X=\operatorname{Cov}_{P_X}F-\operatorname{Cov}_{A_X}F$. The two separate expansions in §§2–3 apply also to slope-zero combinations without division. Polarize them, then use $\mu=c_Fu+O(u^{1/2-\delta})$. In any fixed dimension,

$$
 \boxed{\quad
 \Delta_X=\frac{2T_2(X)}{N}\,\mu\otimes\mu+O(u^{1-\delta}).
 \quad}                                                       \tag{5}
$$

In particular the displayed direction is **observable**. No slope estimate from another interval is needed. Taking the Frobenius inner product with $\mu\otimes\mu$ gives the least-squares projection estimator

$$
           \widehat T_{\rm proj}
             = \frac{N\,\mu^{\mathsf T}\Delta_X\mu}
                         {2\|\mu\|^4}
             = T_2(X)+O(X/u^{2+\delta}).
$$

Taking the Frobenius norm instead and using the reverse triangle inequality gives a sign-free sufficient test,

$$
 \|\Delta_X\|_{\rm F}
   = \frac{2T_2(X)}N\|\mu\|^2+O(u^{1-\delta}).
$$

Thus a lower on the norm at scale $u/(\log u)^B$ for any fixed $B>0$ along an unbounded sequence suffices. Equivalently one may work with the squared norm, a sum of squares of rational entries for integer-valued coordinates. The strength of that sufficient condition can be measured exactly. For $c_F\ne0$, on any specified unbounded sequence of scales, (5) and $N\sim X/u$ imply

$$
 \|\Delta_X\|_{\rm F}\gg \frac{u}{(\log u)^B}
 \quad\Longleftrightarrow\quad
 T_2(X)\gg \frac{X}{u^2(\log u)^B}.
$$

Indeed the error divided by the left-hand scale tends to zero, and $\|\mu\|^2\sim \|c_F\|^2u^2$. This would be a quantitative lower bound on pair counts along the sequence. Infinitude by itself need not supply this rate by counting logic. A large component perpendicular to the mean tensor cannot account for this scale under (5). The constants here depend on the fixed list of observables. A growing-dimensional amplification would require separate estimates.

These identities concern the empirical second tensor on two arithmetic populations. No adelic comparison theorem is invoked. In particular positive semidefiniteness of each covariance alone does not imply a lower for the norm of their difference.
