# One real prime, two adjacent entries, and the amount of common finite-place content

This note removes the second prime, the cluster, the pair-height cap and the last-trace test from a **sufficient target**. It quantifies the positive contribution that is already explained by each finite palette. It does not prove an upper twin prime outside any specified list.

Let $\mathcal P_B=\{B/2<p\le B:p\equiv23\bmod30,\ p\text{ prime}\}$, with $B$ as in [Round 10](../round-10/README.md), or any real $B\to\infty$. Write $L=\log B$. Let $M(p)$ be the product of all the upper terminal labels of the true [prime-history tree](../round-03/seven-traces.md), counted with occurrence multiplicity. Define for each true physical root
$$
 E(p)=\gcd(p+2,M(p)),\qquad
 V_{\sigma}(B)=\frac1{|\mathcal P_B|}\sum_{p\in\mathcal P_B}\min\{E(p),B^\sigma\}.
$$
Neither observable specifies a catalogue of upper primes as part of its definition.

### Exact content and the height interpretation

Write $n=p+2$, which is composite and divisible by 5, so $M(p)=M(n)=\prod_{q^a\parallel n}M(q)^a$. Exactly the upper twin primes $q\in\mathcal U$ satisfy $M(q)=q$ among primes not needing further leaves for that upper label. More directly: any upper $q$ is its own single upper leaf, and every factor of every $M$ belongs to $\mathcal U$. Thus
$$
 E(p)=\prod_{\substack{q^a\parallel n\\q\in\mathcal U}}q^a.\tag{1}
$$
There need not be any agreement of the other branches of the history. At every prime place the exponent in $E$ is the minimum of the valuations of the **same two actual entries**. This is the scalar content of the row $(p+2,M(p))$; two independent measurements at different roots are not being combined.

Let $h([x:y])=\log\max(|x|,|y|)-\log\gcd(x,y)$ for positive integer representatives. We have $M(p)\ge p+2$ by the proven envelope on the children and multiplicativity; also $p\nmid M(p)$ since $p$ is prime of lower sign. Hence, exactly,
$$
 \log E(p)=h([p:M(p)])-h([p+2:M(p)]).\tag{2}
$$
The ordinary absolute-value contribution cancels. The two rational coordinates with denominator $M(p)$ are respectively $G_p(1)$ and the product $G_{p+2}(1)$ of its genuine child polynomials; they differ by the actual root closure $2/M(p)$. Thus (2) is one signed height comparison on a **single true tree**, not a sum of maximal prices from different layouts. The elementary content identity is all that is required here; no unproved application of a general ATG height theorem is assumed.

### Exact finite-palette law, and its converse

For a nonempty fixed finite subset $S\subseteq\mathcal U$, set $r=|S|$, $P_S=\prod_{q\in S}q$, and $E_S(p)=\prod_{q\in S}q^{v_q(p+2)}$. For any fixed $0<\sigma<5/12$,
$$
 \frac1{|\mathcal P_B|}\sum_{p\in\mathcal P_B}\min(E_S(p),B^\sigma)
 \sim\frac{(\sigma L)^r}{r!\prod_{q\in S}\log q}.\tag{3}
$$
No infinitude hypothesis enters this formula. In particular it gives a positive, unconditional lower bound of order $L^{102}$ for $V_\sigma(B)$ with the [102 certified colours](../round-07/Colours.lean). If $\mathcal U$ is finite, take $S=\mathcal U$ to obtain the exact leading coefficient of the true readout. If $\mathcal U$ is infinite, take arbitrary fixed $r$ **before** $B\to\infty$. Monotonicity $E\ge E_S$ gives $V_\sigma(B)/L^A\to\infty$ for every fixed $A$. Conversely a limsup of unbounded logarithmic growth exponents for this one observable already excludes every finite $\mathcal U$. This works for an infinite supply of counting exponent zero as well.

**Proof.** Write $Y=B^\sigma$, fix $\sigma<\gamma<5/12$ and write $N=|\mathcal P_B|\sim(\operatorname{li}(B)-\operatorname{li}(B/2))/\varphi(30)$. For $D\in S^*$ with $D\le Y$, exact $E_S(p)=D$ is the condition $D\mid p+2$, $(P_S,(p+2)/D)=1$. Inclusion-exclusion over $d\mid P_S$, followed by CRT for the residues $23\bmod30$ and $-2\bmod Dd$, and the uniform individual progression estimate [Round 08, (1)](../round-08/progressions.md#1-statements), gives
$$
 \frac{D}N\#\{p:E_S(p)=D\}
 =D\sum_{d\mid P_S}\frac{\mu(d)}{\varphi(Dd)}+o_S(1)
 =\prod_{q\in S,\ q\nmid D}\frac{q-2}{q-1}+o_S(1).\tag{4}
$$
The error tends to zero *uniformly in $D$*. The moduli $30Dd$ are supported on one finite list, eventually avoid the exceptional prime and are $<B^\gamma$. The weights $D/\varphi(Dd)$ are bounded in terms of the fixed list. For $q\mid D$ the local factor before cancellation is $(1-1/q)$; this cancels the local factor of $D/\varphi(D)$. When $D$ uses every colour the main term in (4) is exactly 1.

The number of tuples of nonnegative integers $a_q$ with $\sum a_q\log q\le z$ equals $z^r/(r!\prod\log q)+O_S((1+z)^{r-1})$. Cover the simplex by unit cubes: the inner and outer thresholds differ by the fixed $\sum\log q$. Omitting any one colour gives $O_S((1+z)^{r-1})$ points. This proves the asserted main term from $D\le Y$ on summing (4).

For the capped tail first note $\sum_{D\in S^*,D>T}D^{-1}\ll_S T^{-1}(1+\log T)^{r-1}$. In each interval of log length 1 fix all but one exponent; this gives $O_S((1+\log T+j)^{r-1})$ possibilities in the $j$th interval. If $Y<D\le B^\gamma$, the progression upper bound (use a slightly larger exponent less than $5/12$) bounds the probability $D\mid p+2$ by $O_S(1/D)$. If $D>B^\gamma$, the trivial integer count $O(B/D)$ applies for $D\le B+2$. Consequently the tail contributes at most $O_S(L^{r-1}+B^{\sigma-\gamma}L^r)$ to the mean of the capped observable. This proves (3).

### A weaker, linear target

Even without capping, the mean of the **logarithmic** loss (2) has the following strictly finite limit if $\mathcal U=S$ is finite:
$$
 \frac1N\sum_{p\in\mathcal P_B}\log E(p)\ \longrightarrow \sum_{q\in S}\frac{q\log q}{(q-1)^2}.\tag{5}
$$
For each fixed $q$ use $v_q(p+2)=\sum_{k\ge1}1_{q^k\mid p+2}$, with probabilities asymptotic to $1/\varphi(q^k)$ for each fixed $k$. Up to $q^k\le B^\gamma$ they are uniformly $O(1/\varphi(q^k))$. The remainder contributes $O_q(L B^{-\gamma})$ after normalizing, by the trivial integer count. Summing the convergent geometric series proves (5).

**Open positive target:** an unbounded limsup of the mean of the height difference (2), however slow, would by itself imply infinitely many twins. We do not assert the converse for a hypothetically very sparse infinite palette. The capped moment (3) has a two-sided infinitude criterion, unlike (5). Simply taking the two heights separately, using their nonnegativity, or applying a one-sided product upper bound gives no divergent lower bound for their difference. Already verified colours furnish only finitely many powers in (3) and a finite contribution in (5).

For any shared-pivot tuple from Round 10, the common lcm of its reduced pivot denominators divides $E(p)$. Thus this one-root target removes the requirement to find a second prime at the correct ratio rather than assuming its existence. The converse transfer from an individual root with large $E(p)$ to a prescribed simultaneous prime tuple is **not** claimed.

### The power spectrum does not require an unknown infinite supply as a hypothesis

For $0<\sigma<5/12$, let $\kappa$ be the upper-prime counting exponent of [the preceding note](../round-10/pivot-mass-spectrum.md). One has, unconditionally,
$$
 \limsup_{n\to\infty}\frac{\log V_\sigma(B)}{\log B}=\sigma\kappa.\tag{6}
$$
For $\kappa<s<1$ the Dirichlet mass $\sum_{d\in\mathcal U^*}d^{-s}<\infty$. For $E\le Y=B^\sigma$, use $E=\sum_{d\mid E}\varphi(d)$. Every divisor here is supported on $\mathcal U$ and the trivial integer count gives $\Pr(d\mid p+2)\ll L/d$ for $d\le B+2$. The truncated divisor sum costs $O_s(LY^s)$. On $E>Y$ use $Y\Pr(E>Y)\le O(LY)\sum_{Y<d\le B+2,\ d\in\mathcal U^*}1/d\ll_s LY^s$. If $\kappa=1$, $V\le Y$ suffices.

For the lower bound when $\kappa>0$, fix $0<\kappa'<\kappa$ and a large constant $D_0$. On a subsequence take $\gg_{D_0}h^{D_0\kappa'}$ upper colours in $[c_{D_0}h^{D_0},h^{D_0}]$ avoiding the exceptional prime as in [Round 10, §4](../round-10/pivot-mass-spectrum.md#4-selecting-many-different-physical-pivot-moduli). Products of exactly $\lfloor\sigma L/(D_0\log h)\rfloor$ distinct members have size $d\le Y$, and there are at least $B^{\sigma(\kappa'-1/D_0)-o(1)}$ choices. Each contributes $d\Pr(d\mid p+2)\gg1$ by the same individual AP estimate. The sum of these divisors on one root is at most its number of divisors times $\min(E,Y)$, uniformly $B^{o(1)}\min(E,Y)$. Let $D_0\to\infty$, $\kappa'\uparrow\kappa$. For $\kappa=0$, $V\ge1$ suffices for the power exponent; in this case (3), not (6), distinguishes a finite from an extremely sparse infinite supply.

### The exact linear mean on *all* the real primes

The actual, uncapped height difference has a simple limiting law, even without finite support. Write $A_B=|\mathcal P_B|^{-1}\sum_p\log E(p)$ and $H_\mathcal U(t)=\sum_{q\in\mathcal U,\ q\le t}q\log q/(q-1)^2$. Then
$$
 A_B=H_\mathcal U(B)+O(1),\qquad
 \lim_{B\to\infty}A_B=\sum_{q\in\mathcal U}\frac{q\log q}{(q-1)^2}\quad\text{in }[0,\infty].\tag{7}
$$
In particular the unboundedness target in (5) is equivalent to divergence of this weighted sum of twin primes; (7) does **not** assert divergence. The bounded additive error is absolute. The normalized common signed-height sum can grow at most $O(\log\log B)$ by the two-prime upper sieve and partial summation.

**Proof.** Split (1) into the first hit $q\mid p+2$ and repeat powers $q^k$, $k\ge2$. Up to $q^k\le\sqrt B$, Brun–Titchmarsh in the joint residue modulo $30q^k$ bounds its probability by $O(1/\varphi(q^k))$. These repeated-power probabilities times $\log q$ have a convergent majorant. Past $\sqrt B$ the trivial count yields $o(1)$ after normalization: use $q^{-k}\le B^{-1/8}q^{-3k/4}$ there and $k\ge2$, plus $O(L^2\sqrt B)$ for the total unnormalized possible log-weighted rounding. Thus repeated powers converge to their full Euler contribution.

For a first prime-power hit $q\le B^{1-\eta}$ with fixed $0<\eta\le1/4$, Brun–Titchmarsh gives probability $O(1/(\eta(q-1)))$. At larger primes, use **both** true arithmetic conditions. If $q\in\mathcal U$ divides $p+2$, write $p+2=cq$. Then $5\mid c$, so in particular $c>1$, and $c\le 2B^\eta$. The three integers
$$
 q-2,\qquad q,\qquad cq-2
$$
are actual primes, with $q\asymp B/c$. The three distinct linear forms (the case $c=1$ is absent) have distinct roots modulo every prime outside $6c(c-1)$. The three-form Selberg/large-sieve upper bound, in the same elementary form as [Round 09, §3](../round-09/repetitions.md#3-common-factor-and-prime-form-moments), gives $O(BF(c)F(c-1)/(cL^3))$ choices of $q$, with $F(v)=\prod_{\ell\mid v}(1+C/\ell)$ and an absolute $C$. Indeed sieve a small fixed power of $B/c$; each nonexceptional prime removes three classes, and $\log(B/c)\gg L$ uniformly for $\eta\le1/4$. The elementary divisor expansion gives $\sum_{v\le t}F(v)^2\ll t$, since the Euler product for its normalized squarefree divisor coefficients converges. Cauchy, followed by partial summation, gives $\sum_{2\le c\le t}F(c)F(c-1)/c\ll 1+\log t$. The normalized, log-weighted contribution from $q>B^{1-\eta}$ is therefore $O(\eta+1/L)$ with an absolute constant. This bound eliminates the possible loss of a factor $1/\log(B/q)$ in a single-progression estimate at the top of the window.

If the right side of (7) converges, fix $\eta$, let a finite list exhaust the remaining first-prime contributions up to $B^{1-\eta}$ by the preceding summable majorant, then let $\eta\downarrow0$. If it diverges, fixed finite partial sums already give the divergent liminf. To see the bounded additive error, apply Bombieri–Vinogradov to the classes modulo $30q$ for $q\le B^{1/4}$ with any sufficiently large fixed log saving, summing the absolute errors (a factor at most $L$ for the log weight). Their normalized main terms are $\log q/(q-1)$ up to summably small aggregate error, normalizing by the ordinary fixed-modulus PNT with an arbitrary fixed log saving. For $B^{1/4}<q\le B^{3/4}$ the single-progression upper bound and $\sum_{q\in\mathcal U,\ B^{1/4}<q\le B+2}\log q/q=O(1)$ bound both the physical sum and the Euler main term by a constant. The latter estimate follows from the two-linear-form upper sieve $\#(\mathcal U\cap[x,2x])\ll x/(\log x)^2$ and dyadic summation. Use the just-proved upper-tail estimate with $\eta=1/4$ for the rest. This proves (7).
