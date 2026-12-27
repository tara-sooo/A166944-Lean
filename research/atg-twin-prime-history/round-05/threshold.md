# A threshold-dependent remainder for the prime count

Paper argument, 2026-12-28. It uses the [normal order](../round-04/normal-order.md), [moving-weight bound](../round-04/moving-weight.md) and [sieve estimates](../round-04/sieve-moments.md) of Round 04. See [input checks](round-04-audit.md). No assumption on the number of twin primes.

## Statement

Let $I=(X/2,X]$, $L=\log X$, $H=\log L$. On primes $p\ge5$, take $F=T_7$, $S$ or $\log(M(p)/p)$, extended completely additively on the positive integers coprime to 6. Write $D(p)=p-2e(p)$ where $e(p)=\pm1$ represents $p\bmod 6$. Use $P^+(m)$ for the largest prime factor. For every fixed $A>0$, uniformly for $0\le T\le A L/H$, put $U=1+T$. Then

$$
\#\{p\in I:\ D(p)\text{ composite},\ F(p)\le T\}
\ll_A \frac{X U}{L^3}. \tag{1}
$$

All variables denoted $p,q,t,w$ in counts below are prime. For $1\le T\le A L/H$, (1) gives

$$
\#\{p\in I:F(p)\le T\}
=2\pi_2(I)+O_A(X T/L^3). \tag{2}
$$

Here $\pi_2$ counts by lower endpoint. Both endpoints have $F(p)=O(1/p)$ and the two interval edges cost $O(1)$. The lower cutoff in (2) matters at zero.

There is more information at small thresholds. Among the roots in (1), those with **nonterminal** $q=P^+(D(p))$ number

$$
\ll_A X H^C U^2/L^4. \tag{3}
$$

Thus, up to (3), the entire nonterminal remainder comes from $p=aq+2u$ where $q$ itself belongs to a twin pair, $a\ge5$ and $u=\pm1$. This is a localization of an upper bound. It predicts no asymptotic for triples.

## 1. Inputs and the harmonic mass of the cofactor

Use $F\ge0$, $|F(p)-F(D(p))|\le C_0$, and fix $\delta>0$ with
$E=\{q:F(q)<\delta\log q\}$ of cardinality $\ll y/(\log y)^{1+\alpha}$ in $(y,2y]$ for $\alpha=0.49$. The normal-order result gives this with half the positive slope. The Round 04 weighted estimate (6), applied on dyadic subintervals, gives for every fixed $c>0$, $X^c\le Q\le 2X$,

$$
\#\{X^c\le q\le Q:F(q)\le T+3C_0,\ D(q)\text{ composite}\}
\ll_{c,A} Q/(L^2 H). \tag{4}
$$

Indeed the weight there is bounded below by a positive constant depending on $A,c,F$. Including terminals gives $O_{c,A}(Q/L^2)$ by the ordinary two-form sieve. Only **fixed** exponents $c$ are used below. Constants $C$ may change, independently of $T,X$.

Let $\mathcal B=\{a\ge1:(a,6)=1,\ F(a)\le T+3C_0\}$. Every cofactor encountered through three splits belongs to this set. Factor $a=de$ with $e$ supported on $E$ and $d$ supported off $E$. Then $\log d\le C_1 U$ for a fixed $C_1\ge1$. Partial summation gives

$$
\sum_{q\in E,\ q>z}1/q\ll (\log z)^{-\alpha},\qquad
\sum_{q\in E,\ q\le z}\log q/q\ll (\log z)^{1-\alpha}\quad(z\ge 3).
$$

The Euler product for the $e$'s at 1 converges. Their reciprocal mass above $\exp V$ is $O(V^{-\alpha})$ for $V\ge1$. Indeed a factor larger than $\exp V$ is covered by the first bound times the Euler product. For the other $e$'s weight by $\log e/V$ and use the second bound with $q-1$ in the denominator, accounting for powers. Consequently

$$
\sum_{a\in\mathcal B}1/a\ll U,\qquad
\sum_{\substack{a\in\mathcal B\\\log a>J}}1/a\ll U J^{-\alpha}
\quad(J\ge 2 C_1 U). \tag{5}
$$

We also need a singular factor. Put $W(n)=\prod_{\ell\mid n}(1-1/\ell)^{-3}$ over prime divisors. For either sign,

$$
\sum_{a\in\mathcal B,\ a\ge5} W(a)W(a\pm1)/a \ll U. \tag{6}
$$

Every fixed positive integral moment of $W$ has bounded mean on $[1,y]$ by the divisor expansion with Euler factors $1+O(1/\ell^2)$. Cauchy gives the same for $W(a)W(a\pm1)$, $a\ge5$. Thus $\log a\le 2C_1 U$ costs $O(U)$ even without the restriction. On $J<\log a\le2J$, $J\ge2C_1 U$, Hölder with exponent 4 for the weights and (5) gives $O(J^{1/4}(U J^{-\alpha})^{3/4})$. Sum over doubling $J$ using $3\alpha>1$.

## 2. Large children

Here is a discard valid at each of the three levels. For fixed $\rho>0$, $X^\rho\le m\le 2X$, among $m\le Y\le 2X$ with $(m,6)=1$ and $F(m)\le T+3C_0$, at most $O_\rho(Y/L^5)$ have $P^+(m)<X^{\rho/20}$. This is an integer count.

Indeed set $Z=\exp(L/H^4)$. The small-prime estimate in [Round 04, §2](../round-04/moving-weight.md#2-decomposition-at-a-prime) bounds the count with $\log m_{\le Z}>L/H^2$ by $O(YL\exp(-H^2))$. Outside that exception, the ordinary part has log at most $C_1 U=o(L)$. So the occurrences from $E$ above $Z$ supply at least $0.9\rho L$ for large $X$. With the indicated bound on $P^+$ there are at least 12 such occurrences. Sum $Y/(q_1\cdots q_{12})$ over ordered choices, allowing repetitions. This costs $O(Y (L/H^4)^{-12\alpha})\ll Y/L^5$.

In particular start with $D(p)\ge X^{1/2}$ and get $q\ge X^{1/40}$. When splitting again use $\rho=1/80$ for $D(q)$ and $\rho=1/3200$ for $D(t)$, obtaining $t\ge X^{1/1600}$ and $w\ge X^{1/64000}$ respectively. The additive shifts cause no difficulty. For fixed signs each shifted integer determines its parent. The cost of each discard will be summed over the preceding cofactors.

## 3. The first split

Write $D(p)=aq$ with $q=P^+(D(p))$ and $a\ge5$. The first discard costs $O(X/L^5)$. If $q$ is terminal, count the three forms $q,q\pm2,aq+2u$ for fixed $a\in\mathcal B$, $u=\pm1$. They are distinct, and the interval has upper bound $2X/a\ge X^{1/40}$. The fixed-triple sieve of [Round 04, §4](../round-04/sieve-moments.md#4-fixed-triples) bounds their count by

$$
\ll \frac{X}{a L^3}W(a) W(a\pm1)
$$

with the corresponding sign. Here and below the $Q^{3/5}$ sieve error fits in the main upper bound since $Q$ is at least a fixed power of $X$. Choose a smaller fixed sieve level if needed so that all tested values exceed it, as explained below. Summing by (6) proves the required contribution in (1).

Now take $q$ nonterminal. For (1) first remove the range
$A_0\le a\le\exp(2C_1 U)$ where $A_0$ is the least power of two at least $L^{100}$. On each dyadic block $B\le a<2B$ touching this range, enlarge to the whole block with the same lower bound $B\ge A_0$, and put $Q=2X/B$. Ignore empty ranges. Apply (C) of the [sieve note](../round-04/sieve-moments.md) and Hölder with $h=\lfloor H\rfloor$, using (4) for $q$. The bound per block is

$$
\ll \left(\frac Q{L^2H}\right)^{1-1/h}
      \left(\frac QL\right)^{1/h}\frac{C h B}{L}
\ll X/L^3
$$

since $(LH)^{1/h}=O(1)$. This is where retaining the $H$ saving in (4) is useful. There are $O(U)$ blocks. The residual set $\mathcal R$ of possible $a$ has

$$
R=\sum_{a\in\mathcal R}1/a\ll H+U^{1-\alpha} \tag{7}
$$

by (5) and the harmonic sum below $A_0$. For the independent estimate (3), skip this entire block removal and use $\mathcal R=\mathcal B\cap[5,2X]$, $R\ll U$ instead.

## 4. Second and third splits

Write $D(q)=bt$ with $t=P^+(D(q))$ and $b\ge5$. Discard small $t$ as in §2 for each $a$ with $Y=3X/a$, at total cost $O(XR/L^5)$.

**Large $b$.** Fix $a\in\mathcal R$ and signs $s,u$. For $B\le b<2B$, $B\ge A_0$, retain only $b\in\mathcal B$ and write $J_B$ for their number. With $Q=3X/(aB)$ count the $b$'s giving primes $bt+2s$ and $a(bt+2s)+2u$ by $f_a(t)$. The following restricted form of (D) holds on the primes $X^{1/1600}\le t\le Q$,

$$
\sum_t f_a(t)^h
\le \frac QL\left(\frac{C H^C(J_B+L^4)}{L^2}\right)^h . \tag{8}
$$

To check the range changes, in the moment expansion the contribution with $j$ distinct coefficients has at most $h^{2(h-j)}J_B^j$ choices. The $2j+1$ roots remain distinct since $b$ is odd, $a\ge5$ is odd and the two levels have opposite parity in the cross determinant. The bound on $a$ needed for the rough singular estimate is only $a\le 2X$. The logarithm of the product of slopes and determinants is $O(h^2 L)$. Thus (A) gives per choice $Q(CH^2/L)^{2j+1}+O(Q^{3/5})$ with a changed constant. Replace $J_B$ by $J_B+L^4$ in the upper bound, so that the losses from $j<h$ sum geometrically since $h^2 L^2/L^4=o(1)$. The total error is negligible from $Q\ge X^{1/1600}$ and $h=O(H)$.

For clarity, in every use of (A), (B), (C) or (D) with a new fixed lower exponent $c$, take $z=Q^{c/(200k)}$ for $k$ forms, $X^c\le Q\le 2X$. All actual values for the applications exceed this level. The Markov estimate for the sieve support only improves, Mertens changes the base constant by $O_c(1)$, and (B) is unchanged since $z>(2k)^5$ for large $X$. Thus (C) also holds at the lower exponent used in §3. For fixed-form upper bounds we count only the values above $z$.

Use (4) including terminal $t$ and Hölder as in §3. Since $L^{1/h}=O(1)$ the cost for this $a,B$ is
$O(Q H^C(J_B+L^4)/L^4)$. By (5),

$$
\sum_{B\ge A_0\ {\rm dyadic}}\frac{J_B+L^4}{B}
\ll U+L^4/A_0\ll U.
$$

Summing gives $O(X H^C R U/L^4)$.

**Small $b$.** Fix $5\le b<A_0$. Retain the primality of $p,q,t$ and factor $D(t)=cw$ with $w=P^+(D(t))$, now allowing $c=1$ if $t$ is terminal. Small $w$ costs $O(X R H/L^5)$ after summing $1/b$. For the rest the four forms in $w$ are

$$
w,\qquad t=cw+2v,\qquad q=bt+2s,\qquad p=aq+2u
\quad(v,s,u=\pm1).
$$

Their rational roots are distinct. The constant terms after the first are nonzero since $b\ge5$ and $a\ge5$ give $bv+s\ne0$, $abv+as+u\ne0$. Evaluating the later forms at the zero of $t$ gives $2s,2(as+u)$, both nonzero, and at the zero of $q$ the last value is $2u$. See [FourForms.lean](FourForms.lean) for the algebra. For each $a,b,c$ the rough four-form sieve with upper bound $4X/(abc)\ge X^{1/64000}$ gives $O(X H^C/(abc L^4))$. Sum over $c\in\mathcal B$, then $b,a$, giving again $O(X H^C R U/L^4)$.

For (3) put $R\ll U$. For (1), (7) gives $H^C R=o(L)$ uniformly. This completes both estimates.

## 5. Weighted version and scope

For $b$ as in Round 04 and $b H/L\le\beta\le1$,

$$
\sum_{p\in I}\exp(-\beta F(p))=2\pi_2(I)+O(X/(\beta L^3)). \tag{9}
$$

Indeed, integrate the cumulative bound (1) up to $L/H$ against $\beta\exp(-\beta T)\,dT$, including the endpoint term $\exp(-\beta L/H)$ times the cumulative count there. Above $L/H$ use the Round 04 nonterminal bound times $\exp(-(\beta-bH/L)L/H)$. Both endpoint and tail fit since $z e^{-z}$ is bounded for $z=\beta L/H$. The terminal replacement costs $O(1)$.

For example $T=\sqrt L$ in (2) gives error $O(X/L^{5/2})$, and $T=1$ gives $O(X/L^3)$. If the count on the left divided by $X T/L^3$ is unbounded on arbitrarily large scales for some $1\le T\le A L/H$, infinitude follows. These are unconditional **extraction** estimates subject to the cited analytic inputs. They give no lower bound of this kind. In particular [Round 03](../round-03/signed-transfer.md#4-what-a-power-saving-would-imply) already supplies a sufficient power-scale test under the finite-terminal hypothesis. Any of these polynomial-in-$\log X$ population tests at $T=o(L)$ would meet that test as well. The gain here is control of the actual nonterminal remainder even in the presence of twins.
