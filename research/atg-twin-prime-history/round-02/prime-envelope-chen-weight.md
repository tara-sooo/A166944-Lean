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

