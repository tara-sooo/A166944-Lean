# A nonnegative common genealogy weight on the actual rough Chen cohort

Throughout $p>3$ and $e(p)=1$ for $p=1\bmod 6$, $-1$ otherwise. The admissible neighbor is $D(p)=p-2e(p)$. Use the full actual prime-family polynomials and terminal multiset $\Phi$ of [the preceding note](complete-prime-polynomial-deformation.md). This is a paper result, not a proof of twin primes.

## 1. The largest value in a fibre and its common polynomial realization

For each genuine terminal pair $(6t-1,6t+1)$ let $u_t=6t+1$. On positive integers coprime to $6$ set
\[
 M(n)=\prod_t u_t^{\Phi_t(n)},\qquad \Delta(n)=M(n)-n .
\]
Only finitely many factors occur in each expression. $M$ is completely multiplicative, is $1\bmod6$, and $M(p)=M(D(p))$ even on terminal pairs. **$M(n)\ge n$ without assuming finitely many twins.** On the two leaves this holds directly. For nonterminal $p$, the prime children of $D(p)$ are smaller; apply induction to the child product. If $D(p)=p+2$ this suffices. If $D(p)=p-2$, its residue is $5\bmod6$ so the smallest possible upper bound that is $1\bmod6$ is at least $p$. Equality $M(p)=p$ requires $p$ to be one of the generating upper primes: a nonterminal has at least two leaf occurrences. Multiplicativity handles all $n$. In fact $M(n)$ has the same terminal vector as $n$, and is the largest integer in this fibre. On a false Chen row $p+2=q r$,
\[
 \Delta(p)=r\Delta(q)+q\Delta(r)+\Delta(q)\Delta(r)+2.
\]
If neither factor is an upper twin, both integer deficits are at least 2, so $\Delta(p)\ge4\sqrt{p+2}+6$. A very small relative deficit on a true large rough row would therefore already force a twin there or on an arm; its occurrence is not known.

Use the *same* integral line for all polynomials: $X_t=u_t Z-1$, $W_n(Z)=U_n((u_t Z-1)_t)$. Then
\[
 |W_n(1)|=n,\quad |\mathrm{lc}(W_n)|=M(n),\quad
 W_n\bmod 2=Z^{|\Phi(n)|}.
\]
The upper leaf polynomial is $u_t Z$ and the lower is $2-u_tZ$. At $Z=0$ both have even constant term, and each nonterminal has constant $2\bmod4$ by its true branching into at least two factors. For nonterminal $p$ the content divides $p$ by evaluation at 1, while the leading coefficient is composed of upper twin primes and is thus coprime to $p$. Eisenstein at 2 applies. The complex zeroes of every $W_n$ lie in $|Z|<4/7$: if $|Z|\ge4/7$, both types of leaf have absolute value at least 2, and $|2-\prod W_{q_j}|\ge2$ whenever at least two children have absolute value at least 2. These are statements on one shared integral deformation, not a different assignment at each place.

For fixed $\beta>0$ define the nonnegative completely multiplicative weight $h(n)=(n/M(n))^\beta$ when $(n,6)=1$, zero otherwise. It is **strictly positive everywhere on the actual cohort**. It is simultaneously the product of $|1-z|^\beta$ over the zeros of the same $W_n$ with multiplicity. At every genuine prime $h(p)=(p/D(p))^\beta h(D(p))$.

## 2. Summability and the real Chen weighted comparison

Write $L=\log X$, $H=\log\log(3X)$. For fixed $0<\eta<1/2$ let $\mathcal C_\eta(X)$ contain primes $X<p\le2X$ for which $p+2$ is either prime or a product of two primes both $>X^\eta$. For $X$ large its members have $p=5\bmod6$. Ordinary Chen lower bounds in earlier notes concern particular admissible $\eta$ and are **not** assumed for all $\eta$.

**Claim.** For each fixed $\beta,\eta$ as above, and some absolute fixed $C$,
\[
 \sum_{p\in\mathcal C_\eta(X)}h(p)
   = \#\{X<p\le2X:p,\ p+2\text{ prime}\}
      +O_{\eta,\beta}\!\left(\frac{X H^C}{L^4}\right).
\]
This is not obtained by specifying a zero weight on composites. It uses two savings on the positive weight of two genuinely large prime arms.

1. Start with the known pair $(5,7)$: $h(5)=(5/7)^\beta$. On primes $p=7\bmod30$ we have $p\equiv1\bmod6$ and $5\mid D(p)$. Hence $h(p)\le (p/(p-2))^\beta (5/7)^\beta\le c_\beta<1$ for all sufficiently large such primes. Mertens in this fixed progression and $0\le h\le1$ imply $\sum_{\ell\le x}h(\ell)/\ell\le(1-\delta_\beta)\log\log x+O_\beta(1)$ for prime $\ell$ and some $\delta_\beta>0$.
2. Use [Pollack, Theorem 1.1](https://www.pollack-math.net/brunmultiplicative4.pdf), with $f=h$; the growth constants of his class $\mathcal M$ can both be taken 1. Use $t=p-2b$, $b=e(p)=\pm1$, and avoid $t=-2b\bmod\ell$ for primes $3<\ell<\sqrt X$. The original prime is bigger than every sieving prime. The change in interval endpoints by 2 is immaterial. The theorem bounds the sum of $h(p)$ in its dyadic interval by $O_\beta(X L^{-2}\exp(\sum_{\ell\le3X}h(\ell)/\ell))$. Step 1 gives $O_\beta(X/L^{1+\delta_\beta})$. Dyadic partial summation now shows $\sum_\ell h(\ell)/\ell<\infty$. Substituting this back into the *same* inequality gives $\sum_{X<p\le 2X}h(p)\ll_\beta X/L^2$, and consequently $\sum_{X^\eta<q\le 3X^{1-\eta}} h(q)/q\ll_{\beta,\eta}1/L$.
3. Fix one large arm $q$, and put $Y=X/q$. Both $r$ and $qr-2$ are prime, with $Y\le r\le 2Y+2$. In each sign class $b=e(r)$, put $t=r-2b$. Then $h(r)\ll_\beta h(t)$. For $\ell>3$, $\ell<\sqrt Y$, the two primes exclude two different nonzero residues for $t$ unless $\ell\mid q(q-b)$. Indeed the excluded residues are $-2b$ and $2/q-2b$; when a residue is not defined or vanishes one may discard that prime. Applying Pollack with at most two residues and the convergent sum from Step 2 gives
\[
 \sum_{\substack{Y\le r\le2Y+2\\ r,\ qr-2\ \mathrm{prime}}}h(r)
 \ll_\beta \frac{Y}{\log^3Y}\exp\!\left(2\sum_{\ell\mid q(q-b)}\frac1\ell\right)
 \ll_\beta \frac{Y H^{C}}{\log^3 Y}
\]
after summing the two signs (the middle bound is read separately for each $b$). For the last bound, split the prime divisors at $(\log(3q))^2$, use Mertens below and the number-of-divisors-by-log-size bound above. No assertion of independence of primality at the two forms is used; this is an upper bound.
4. On a false row $h(p)=(p/(p+2))^\beta h(q)h(r)\le h(q)h(r)$. We may overcount ordered arms, including repeated ones. Use Step 3 and $\log Y\gg_\eta L$, then sum $h(q)/q$ from Step 2. On a true row $M(p)=p+2$ and $h(p)=1+O_\beta(1/X)$. These prove the displayed comparison.

**What remains.** A lower bound for this very weight bigger than the false-row error on arbitrarily large intervals would imply new twin primes. Knowing an unweighted Chen lower bound of order $X/L^2$, or that $h(p)>0$ everywhere, does not provide it. Neither a limit as $\beta\downarrow0$ with uncontrolled constants nor a lower bound on a different population can be substituted. The exact speciality is that a ratio of the two coefficients/evaluations of one shared polynomial is now a positive regularized selector with an arithmetic false-positive bound, not that ATG has established its positive main term.


## 3. An all-prime alternative: any fixed logarithmic lower bound would suffice

The preceding comparison uses the original Chen population. There is a weaker **sufficient** positive target on the complete ordinary prime population, with no condition on the two neighboring integers. For each fixed $k\ge 1$, let $H=\log\log(3X)$, as above. If no prime of any twin pair lies between $\tfrac12 X^{1/H^k}$ and $3X$, then
\[
 \sum_{X<p\le 2X} h(p) \ll_{\beta,k} X\,H^{O_k(1)}(\log X)^{-(k+2)}. \tag{1}
\]
In particular if there are finitely many twins, that sum is $O_{\beta,A}(X/\log^A X)$ for every fixed $A>0$ for all sufficiently large $X$ (the starting scale depends on the largest twin). Any genuine fixed-logarithmic lower bound on infinitely many scales for the **ordinary primes** and a single fixed $\beta>0$ would thus prove the infinitude of twins. The estimate is not a claim that the lower bound is known or is necessary for infinitely sparse pairs.

**Proof.** The Euler product and the convergent prime sum proved above give $E_\beta=\sum_{n\ge1}h(n)/n<\infty$. For each actual $p=p_0$ use the largest-prime-factor chain of its eligible neighbors. Whenever $p_i$ is not terminal, write $D(p_i)=a_i p_{i+1}$, where $p_{i+1}$ is its largest prime divisor. Then $a_i\ge5$ and $p_i=a_i p_{i+1}+2e_i$ with the actual sign $e_i=e(p_i)$. At each of the first $k$ expansions call a branch smooth if $p_{i+1}\le p_i^{1/H}$. Before the first such event, $p_i>X^{1/H^i}$, so every required parent is nonterminal by the hypothesis. With a chosen initial tuple $(a_0,e_0),\ldots,(a_{i-1},e_{i-1})$ there is only one affine expression for $p_0$ in terms of $p_i$ and
\[
 p_i\in [Y-\tfrac12,2Y+\tfrac12],\qquad
 Y=X/(a_0\cdots a_{i-1}).
\]
Indeed the absolute value of the constant divided by the leading coefficient of the expression is at most $2\sum_{j\ge1}5^{-j}=1/2$. On each actual chain $h(p_0)\ll_{\beta,k}h(p_i)\prod_{j<i}h(a_j)$.

At a first smooth event, bound $h(p_i)\le1$. There are at most twice the number of integers $\le3Y$ composed of primes at most $z=(3Y)^{1/H}$. Uniformly over retained tuples $Y\gg X^{1/H^k}$, and this smooth count is $O(Y\exp(-cH\log H))$. For example Rankin's bound uses the exponent $1-\tau$, $\tau=(\log H)/(2\log z)$. The log of its Euler product is at most $O(H+\sqrt H\log H)$: bound the prime-linear correction by $\tau\sqrt H\sum_{\ell\le z}\log\ell/\ell$ and the higher prime powers by $O(1)$. The leading negative exponent is $-H\log H/2$. Summing the tuple costs via $E_\beta^i$ and at most $2^i$ sign choices bounds *all* smooth exceptions by $O_{\beta,k}(X\exp(-cH\log H))$. No unweighted estimate for the number of tuples was used.

For full depth $k$, fix the tuple and the sign $b=e(p_k)$. Shift the final variable to $t=p_k-2b$, so $h(p_k)\ll_\beta h(t)$. The $k+1$ large primes $p_0,\ldots,p_k$ are positive-leading integral affine forms in $t$. None has identically zero constant: its normalized constant differs from $2b$ by at most $1/2$. The forms have pairwise distinct rational roots: telescoping from $p_i$ to $p_j$ gives, for $i<j$, a nonzero offset $2(e_i+a_i e_{i+1}+\cdots+a_i\cdots a_{j-2}e_{j-1})$. The final term exceeds in absolute value the sum of the preceding terms because every $a_i\ge5$. The coefficients, nonzero constants, and nonzero determinants have absolute values at most $X^{O_k(1)}$. The finitely many omitted primes dividing their product cost only $H^{O_k(1)}$ in the sieve factor (as in §2). At every other prime below $\sqrt Y$ all $k+1$ roots are different and nonzero, and none of the actual listed primes is itself a sieving prime. Pollack's theorem, with its constant dimension $k+1$ and with $\sum_\ell h(\ell)/\ell<\infty$, bounds the weighted final-variable count by
\[
 O_{\beta,k}\big(Y H^{O_k(1)}(\log Y)^{-k-2}\big).
\]
Now $\log Y\gg L/H^k$, and $\sum_{a_0,\ldots,a_{k-1}}\prod h(a_j)/a_j\le E_\beta^k$. This gives (1). The proof is a population bound on mathematical histories; it does not assert independence of successive shifts or require any uniformity in $k$.

The two lower-bound tests should not be confused: §2 gives an unconditional approximation to the actual twin count on the rough Chen population; §3 gives a super-logarithmic-decay alternative for the same positive root weight on *all* primes when new terminal pairs are absent. Right now neither has supplied the missing positive arithmetic estimate.

### A normalization control on the full actual prime population

This comparison is about another, explicitly specified, shift. It is not a counterexample to the signed-six-lattice conjecture. Let $m(2)=m(3)=3$, extend completely multiplicatively, and for every actual prime $p\ge5$ set $m(p)=m(p-1)$. This is a well-founded recursion because $p-1$ is composite. All $m(n)$ are powers of $3$, and $m(3)=3$; the map is idempotent. Induction gives $m(n)\ge n$: for an odd prime $p$, $m(p-1)\ge p-1$, but the left side is odd and $p-1$ is even, so $m(p-1)\ge p$. Thus $m(n)$ itself is the sharp maximum in each of its fibres, not a deliberately enlarged envelope. The strictly positive weight $b(n)=(n/m(n))^\beta$ equals one on the upper generator $3$. On actual odd primes $b(p)=(p/(p-1))^\beta b(p-1)$, and $2\mid p-1$ gives $b(p)\le(p/(p-1)\cdot 2/3)^\beta<c_\beta<1$ for all sufficiently large $p$. The same one-class shifted-sieve proof as in §2 therefore gives $\sum b(\ell)/\ell<\infty$ over primes and then $\sum b(n)/n<\infty$. The largest-child proof of (1) now works **unconditionally** on the entire actual prime population for this one-sided shift: all $a_j\ge2$, and in $p_i=a_i p_{i+1}+1$ every affine constant and every intermediate offset is strictly positive, so there are no collisions of rational roots. The root/variable ratio bound is now 1, also harmless. Consequently $\sum_{X<p\le2X} b(p)\ll_{A,\beta}X/\log^A X$ for every fixed $A$.

Thus positivity, multiplicativity, genuine-prime source, invariance after correcting for a bounded shift, idempotence, and **even exact sharp upper-leaf normalization** do not give the missing logarithmic lower bound by themselves. The actual shift $p\leftrightarrow p-2e(p)$ is different: it is sign-sensitive; there is no universal fixed divisor of its eligible neighbor, and a prime neighbor is eligible in both directions. A proposed new lower-bound argument must use an actual distinguishing feature, rather than invoking those common properties alone.
