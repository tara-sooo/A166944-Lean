# Suppressing composite neighbours at a moving exponent

Paper argument. Use the actual signed neighbour $D(p)$, the [normal-order estimate](normal-order.md), and the [upper-sieve calculations](sieve-moments.md). The last two links contain the analytic hypotheses and details of uniformity. No Dickson, twin-prime or finite-terminal hypothesis is used.

Let $F$ be any one of the nonnegative functions $T_7,S,D_*=\log(M(p)/p)$ on primes, extended completely additively. The upper-bound argument needs only $F\ge0$, (1) of the normal-order note and its positive-slope exceptional set bound. Write $L=\log X$, $H=\log L$.

**Claim.** There is a fixed sufficiently large $b>0$ such that

$$
\sum_{\substack{X/2<p\le X\\D(p)\ {\rm composite}}}
\exp\left(-b\frac{H}{L}F(p)\right)
\ll \frac{X}{L^2H}. \tag{6}
$$

All $p$ here are primes. Both members of an actual terminal pair have $F(p)=O(1/p)$ for the three displayed functions. Hence the full weighted sum equals

$$
2\#\{X/2<p\le X:\ p,p+2\ \mathrm{prime}\}+O(X/(L^2H)).
\tag{7}
$$

The change from counting both endpoints to twice the lower endpoint costs $O(1)$ at the interval edges. In particular the same asymptotic comparison holds for the **unweighted** count with $F(p)\le L/H$ by (6) and positivity. This threshold is much larger than a fixed constant. It still excludes the normal positive slope.

## 1. Two passes

Use parameters $\lambda\in(0,1]$ and $b>0$. During one pass keep $X$ fixed, even on smaller child intervals, and set

$$
V(n)=\exp((\lambda\log n-b F(n))H/L).
$$

This is completely multiplicative on the units and at most $L^\lambda$ through $X$. If $D(p)=a q$, then

$$
V(p)\le 2V(a)V(q)
\tag{8}
$$

for all sufficiently large $X$, by the bounded shift defect. The factor 2 can be used independently of the fixed $b$ by increasing the initial scale.

Suppose that for a fixed $\delta>0$ the exceptional primes
$E=\{q\ge5:F(q)<\delta\log q\}$ satisfy

$$
\#(E\cap [y,2y])\ll y/(\log y)^{1+\alpha},\qquad 3\alpha/2>\lambda. \tag{9}
$$

We will prove, for $b$ sufficiently large depending on $\delta$,

$$
\sum_{\substack{X/2<p\le X\\ D(p)\ {\rm composite}}} V(p)
\ll X/(LH). \tag{10}
$$

* First take $\delta=c_F/2$, $\alpha=0.49$, $\lambda=0.71$, using (2) with $\eta=0.01$. On $F(p)<(0.01/b)\log p$ in the top interval, $V(p)\gg L^{0.70}$. Thus (10) gives (9) with $\alpha=0.69$ and this smaller fixed threshold, including the terminals by the ordinary two-linear-form upper sieve.
* Use this improved (9) in the second pass with $\lambda=1$ and a new fixed $b$. Dividing (10) by a quantity comparable to $L$ gives (6).

The first pass only needs a fixed log saving beyond $2/3$ in (9). Reusing the original $0.49$ directly at $\lambda=1$ would fail.

## 2. Decomposition at a prime

Use $Z=\exp(L/H^4)$. Throughout this section take primes $p\in(Y/2,Y]$, $X^{1/4}\le Y\le X$. Call a child exceptional here only if it is in $E$ and exceeds $Z$. For a terminal root, use the single prime factor of $D(p)$ for this bookkeeping. In the count of (10) such roots are excluded.

**Small-prime part.** Write $m_{\le Z}$ for the product of all prime powers of $m$ at primes at most $Z$. Integers $m\le2Y$ with $\log m_{\le Z}>L/H^2$ number $O(YL\exp(-H^2))$. Sum $2Y/d$ over $Z$-smooth divisors above this cutoff using exponent $1/\log Z$. The remaining Euler product $\prod_{\ell\le Z}(1-\ell^{-1+1/\log Z})^{-1}$ is $O(\log Z)$ by comparison with Mertens, since $\sum_{\ell\le Z}(\ell^{1/\log Z}-1)/\ell\ll1$. Each $m$ specifies at most two shifted parents. This exceptional part costs $O_A(Y/L^A)$ for every fixed $A$ even with the weights.

**Two exceptional occurrences.** A square of a prime above $Z$ costs $O(Y/Z)$ before weights. For distinct primes $q,r\in E$ above $Z$, write $p=a q r\pm2$, with dyadic sizes $Q,R$ for $q,r$. Fix an integer $a\le 2Y/(QR)$ and sign. Put $N_Q=QH^C/L^{1+\alpha}$, $N_R=RH^C/L^{1+\alpha}$ as upper bounds from (9), increasing the absolute powers of $H$ if necessary. For a prime $r$ let $d(r)$ count eligible $q$ with $a q r\pm2$ prime. Sum $d(r)^2$ over all primes in the $r$ interval. The diagonal requires two prime forms, and off the diagonal the forms are $r,a q r\pm2,a q' r\pm2$ with distinct rational roots. By (A) and its rough singular bound,

$$
\sum_r d(r)^2\ll H^C R(N_Q/L^2+N_Q^2/L^3).
$$

All relevant logarithms are at least a constant times $L/H^4$. We may require the forms to take values above the sieve limit since here $r> Z$ and the affine prime values are at least $r-2$. The counting errors in (A) fit the displayed bound. Cauchy–Schwarz on the exceptional $r$ costs at most

$$
N_R^{1/2}\left(\sum_r d(r)^2\right)^{1/2}
\ll \frac{Q R H^C}{L^{3+3\alpha/2}}.
$$

We used $N_Q\gg L$, which follows for the chosen *upper bound*. Summing over $a$ and $O(L^2)$ dyadic pairs, then multiplying by $L^\lambda$, gives $O(Y/L^{1+\kappa})$ for some $\kappa>0$ by (9).

**Zero or one occurrence.** Outside the small-prime exception, if there is no exceptional occurrence, or just one $q<X^{1/10}$, the ordinary factors supply at least $\delta(\log D(p)-L/10-L/H^2)$ to $F(D(p))$. This makes $V(p)\le L^{-4}$ for large fixed $b$. Thus the only remaining case has exactly one exceptional occurrence $q\ge X^{1/10}$, with $D(p)=aq$. Its cofactor satisfies

$$
F(a)\ge\delta(\log a-L/H^2),\qquad
V(p)\le 4 V(q)a^{-\tau H/L},\qquad \tau=b\delta-\lambda.
\tag{11}
$$

Fix $\tau$ sufficiently large below. The factor 4 is independent of $\tau$ for all sufficiently large $X$.


## 3. The large-cofactor estimate

For the current fixed $X$ define the finite number

$$
M=\sup_{X^{1/10}\le Q\le X}
\frac{L}{Q}\sum_{\substack{X^{1/10}\le q\le Q\\D(q)\ {\rm composite}}} V(q).
$$

If we include all primes $q$, the same quantity is at most $M+C$, since the terminal count through $Q$ is $O(Q/L^2)$ in this range and $V\le L$. We will show $M\ll1/H$.

For primes up to $X^{3/10}$ but at least $X^{1/10}$, the original normal-order bound with exponent $0.49$ shows that their contribution to the supremum on that range is $O(L^{-0.15})$. Indeed $V(q)\le L^{0.3}$ on the original exceptional set, and elsewhere $F(q)\ge(c_F/2)\log q$, making $V(q)\le L^{-4}$ after enlarging $b$. This estimate also holds for a sum ending at $X^{3/10}$ and normalized by any larger $Q$.

Now sum nonterminal roots in $(Y/2,Y]$ with $X^{3/10}\le Y\le X$. In (11) every cofactor $a$ is odd and at least 5. Let $A_0$ be the smallest power of two at least $L^{100}$. For $A\le a<2A$, $A\ge A_0$, put $Q=\min(X,2Y/A)$, ignoring empty intervals with $Q<X^{1/10}$.

For nonterminal $q$ use (C) of [the sieve note](sieve-moments.md) with $B=A$ and each sign. Applied to the count $f(q)$ of the allowed prime forms, Hölder gives

$$
\begin{aligned}
\sum_{q\ {\rm nonterminal}} V(q) f(q)
&\le (M Q/L)^{1-1/h}\left(L\sum_q f(q)^h\right)^{1/h}\\
&\le \frac{Q}{L}\, C M^{1-1/h}\frac{h A}{L}.
\end{aligned}
$$

The input range in these sums is $[X^{1/10},Q]$. The factor $L^{1/h}$ is bounded. Since $M^{1-1/h}\le C(M+L^{-1})$ (split at $L^{-1}$), (11) bounds the sum over all large-cofactor blocks by

$$
\frac{Y}{L} C(M+L^{-1})\frac hL
\sum_{A\ {\rm dyadic}} A^{-\tau H/L}
\le \frac YL\,\frac{C'}{\tau}(M+L^{-1}).
\tag{12}
$$

The dyadic sum starts at 1 and is $O(L/(\tau H))$ for fixed $\tau$ and large $X$. Neither $C$ nor $C'$ depends on that fixed parameter.

For terminal $q$ the three primes $q,q\pm2,a q\pm2$ are handled by §4 of the sieve note. For each block the count is $O(AQ/L^3)$. Using $V(q)\le L$ and (11), their total is $O(Y/(LH))$. Retaining this third prime is important for the extra factor $1/H$ in (10).

## 4. Small cofactors and the second lift

Take $5\le a<A_0$. Now $p=aq+2u$ and $q$ lies between $Y/(3a)$ and $2Y/a$ for large $X$. Thus $q\ge X^{1/4}$, and (8) gives $V(p)\le4V(q)$ even without a lower bound on $F(a)$. Apply §2 again to $q$ on a bounded number of dyadic intervals, including the possibility that $D(q)$ is prime. The parts discarded there together cost

$$
\ll\sum_{a<A_0}\frac{Y}{a L^{1+\kappa}}\ll\frac{YH}{L^{1+\kappa}}.
$$

Decrease $\kappa$ if necessary. In the remaining case we have $q=bt+2s$ with $t\ge X^{1/10}$ prime and $b$ odd, possibly 1. Here $V(p)\le16 V(t)$ by (11).

* For $b<A_0$, the three forms $t,bt+2s,a(bt+2s)+2u$ have distinct roots even when $b=1$, since $a\ge5$. Using (A) with $t\le 3Y/(ab)$, with the bound $V(p)\le L$ and summing $1/(ab)$ gives $O(YH^C/L^2)$.
* For dyadic $B\le b<2B$, $B\ge A_0$, put $Q=\min(X,3Y/(a B))$. The possible $t$ are at most $X$ here because both cofactors exceed 1. Use (D) and the same Hölder argument with $M+C$ in place of $M$. The cost per $a,B$ is
  $O((M+1)(Q/L)H^C B/L^2)$.
  Sum over $O(L)$ blocks and use $\sum_{a<A_0}1/a\ll H$. The result is $O((M+1)YH^C/L^2)$.

Thus the small cofactors contribute $o((1+M)Y/(LH))$. This second use of the shift keeps the primality test on the original parent. Simply summing a two-form bound over the small cofactors would lose a factor of order $H$.

## 5. Absorption and scope

Sum the dyadic estimates down from any upper endpoint of the supremum, using the separate bound through $X^{3/10}$. Dyadic lengths sum to at most twice that endpoint. By (12) and the remaining bounds we obtain

$$
M\le (C''/\tau+o(1))M+O(1/H).
$$

Choose $\tau$ large enough for the first coefficient to be less than $1/2$ for sufficiently large $X$, then absorb. This proves (10) and finishes the two passes.

## 6. The remaining gap, with constants kept in the same regime

The two useful lower-bound tests here are as follows, along a sequence of arbitrarily large scales.

* At the **large** $b$ in the second pass, a full weighted sum whose ratio to $X/(L^2H)$ is unbounded already suffices for infinitely many twins, by (7). The same is true for the count with $F\le L/H$ by (6).
* More generally (6) bounds nonterminals with $F\le L\log H/(2bH)$ by $O(X/(L^2\sqrt H))$. Exceeding this by an unbounded factor would suffice as well.

There is a real obstruction to obtaining these tests from the typical primes. On all but $o(X/L)$ nonterminal primes in the interval, (2) gives $|F(p)/\log p-c_F|\le H^{-2}$. The terminal count is $O(X/L^2)$ by the two-form sieve. Thus the typical nonterminals alone contribute

$$
(1+o(1))\frac{X}{2 L^{1+b c_F}}
$$

for any fixed $b$, by the prime number theorem. For $b c_F\le1$ this is already larger than $X/(L^2H)$ by an unbounded factor. So (6) cannot extend to that range. For the sufficiently large $b$ used in the proof the same typical contribution is negligible, leaving the exceptional population as the open lower-bound problem. This calculation gives no transition theorem at intermediate constants.
