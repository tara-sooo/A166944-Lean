# Simultaneous waiting detects coalescence in canonical Negative MIN

Issue [#11](https://github.com/tara-sooo/A166944-Lean/issues/11), 2026-11-29 JST. The starting point is the [aligned prime tiling](https://github.com/tara-sooo/A166944-Lean/blob/41ffbedbf18f0dec77bd353b1bffb1d1de9fd6e9/research/time-reversal/aligned-prime-tiles.md) and the [literal selector](https://github.com/tara-sooo/A166944-Lean/blob/41ffbedbf18f0dec77bd353b1bffb1d1de9fd6e9/research/lean/NegativeMINCore.lean). Results below are mathematical derivations on paper, with a reproducible finite check. The classical inputs are specified in §8.

Arbitrarily many actual canonical paths can take their first non-idle step and merge **in a single tick**, using distinct, arbitrarily large primes. This can remove $\log r$ nats of position entropy from $r$ equiprobable roots, and all incoming labels have an explicit spatial delay before their next possible firing. Once their offsets are fixed, the density of that entire history followed by $T$ further idle ticks decays as a constant times $(\log T)^{-2}$, for every fixed $r$.

For the ordinary adjacent births $A=6k$ and $A+6$, the fraction still apart at the younger birth among translates where **both** subsequently wait $T$ ticks is asymptotic to a positive explicit constant divided by $(\log T)^2$. Concentration also holds as a bound at growing observation ages. Both results come from an exact product law: each prime tests one residue coordinate of the common translation, including across different paths. Each distinct long-waiting position contributes two distinct linear forms to the sieve dimension. Their residue events at the same prime are counted jointly.

## 1. An exact product law for joint histories

Use any fixed nonempty finite list of integer offsets $d_i$. Start path $i$ at $x_i=6(k+d_i)$, $n_i=3-3(k+d_i)$, for positive integers $k$ sufficiently large that all births are positive. A tick has label $p=1$ for idle, otherwise the least eligible odd prime. In the tile coordinates $u=n-x$ and $\epsilon=(-1)^n$, eligibility means $p\mid u$ and $p\mid n-\epsilon$. Equivalently $n\equiv x\equiv\epsilon\bmod p$. The update is $(u,n)\mapsto(u+p,n+1)$.

Prescribe a finite word on each path and fix the parity $v$ of $k$. Call this data $F$. Along these proposed words each source has

$$
n=-3k+b,\qquad x=6k+c,\qquad H=2n+x=2b+c.
$$

Initially $(b,c)=(3-3d_i,6d_i)$, and a label $\ell$ replaces it by $(b+1,c-\ell+1)$. The sign $\epsilon=(-1)^{b-v}$ and adjusted height $D=H-3\epsilon$ are thus known in advance at that step. The integer $D$ is odd and nonzero, including at height zero. For every prime $p\ge5$,

$$
p\text{ eligible}\quad\Longleftrightarrow\quad
p\mid D\quad\text{and}\quad k\equiv(b-\epsilon)3^{-1}\pmod p. \tag{1}
$$

Indeed the time congruence determines $k\bmod p$. Substitution into the space congruence gives $2b+c-3\epsilon\equiv0$. At $p=3$ eligibility is the deterministic test $b\equiv c\equiv\epsilon\bmod3$. All active $p$ are included. With a nonnegative even source height the next height is $H+3-\ell\ge0$ since $\ell=1$ or $\ell\le|D|\le H+3$. Hence along an actual birth prefix of age $j$, $0\le H\le6+2j$.

**Theorem 1.** There are effectively computable subsets $S_p(F)\subseteq\mathbb Z/p\mathbb Z$, full for all but finitely many primes, such that the prescribed joint history occurs precisely on their simultaneous residue classes (with positive centers at birth). Its natural density in $k$ is

$$
\mu(F)=\prod_p\frac{|S_p(F)|}{p}.\tag{2}
$$

Start with $S_2=\{v\}$ and all other sets full. An impossible label, an impossible positive pin, or a failed deterministic test makes the history empty. For a prescribed moving winner $q$, require its eligibility and veto every eligible candidate $p<q$. For an idle tick veto all moving candidates. Equation (1) makes each required $q\ge5$ an intersection with a singleton, and each veto for $p\ge5$ the removal of one residue. At 3, enforce the appropriate requirement or veto directly. Apply all constraints of all paths to the **same** sets. Induction on each proposed word proves necessity and sufficiency, including at and after shared vertices. The Chinese remainder theorem (CRT) now gives (2). Consequently the density is exactly zero or positive, and the conditional residue of each prime is uniform on its own surviving set with product law across primes. This is a statement about varying the common translation. There is no sampling assumption about occupied vertices of an individual orbit.

A first positive occurrence of $p\ge5$ fixes its residue for the entire forest. A later positive occurrence on *any* branch either uses that same residue or rules out the forest. Smaller winners still have to be excluded. For a given positive-density history and any prescribed extension $F'$, its conditional probability is the product of $|S_p(F')|/|S_p(F)|$, with zero for inconsistency. Thus a repeated positive pin itself has conditional factor one or zero. The other prime vetoes in that tick can still cost probability.

For fixed path lengths, let $\mathcal F$ be the full observed word vector together with $v$. Its Shannon entropy under translation density is exactly

$$
H(\mathcal F)=\mathbb E\sum_p\log\!\frac p{|S_p(\mathcal F)|}.\tag{3}
$$

There are finitely many histories at these lengths by the height bound. The positive-density histories partition the translations and (3) follows by taking the expectation of minus the log of (2).

## 2. The exponent is twice the number of surviving positions

Terminate all prescribed histories at a common physical clock $n=-3k+b_*$. This includes any fixed observation age from a specified birth after all other paths have started. Write $c_1,\ldots,c_m$ for the **distinct** terminal offsets, so these roots occupy $m$ positions. Let $Q_T$ mean that every path is idle on each of the next $T$ ticks, starting with the arrival at $n+1$. Denote natural density in $k$ by $\mu$, with $T$ fixed before this density is taken. Logarithms are natural.

**Theorem 2.** A positive-density history $F$ satisfies one of two alternatives, decidable from finite data. Either $F\cap Q_T$ is empty for all sufficiently large $T$, or

$$
\mu(F\cap Q_T)\sim C_F(\log T)^{-2m},\qquad C_F>0.\tag{4}
$$

In the second case all $c_i$ are multiples of 6. Put $\mathcal D_F=\{c_i-1,c_i+1:1\le i\le m\}$ and

$$
B_p(\mathcal D)=\{r\bmod p:6r+d\equiv0\bmod p\text{ for some }d\in\mathcal D\}.
$$

The precise test is that $S_p(F)\setminus B_p(\mathcal D_F)$ is nonempty for every prime. An empty difference at an odd $p$ forces failure by $2p$ ticks. After all offsets pass the test at 3, the $2m$ elements of $\mathcal D_F$ are distinct. For every sufficiently large prime $S_p$ is full and $|B_p|=2m<p$, so the test is finite. The constant is

$$
 C_F=e^{-2m\gamma}\prod_p
\frac{|S_p(F)\setminus B_p(\mathcal D_F)|/p}{(1-1/p)^{2m}},\tag{5}
$$

where $\gamma$ is Euler's constant. The factors include the parity restriction at 2. Beyond the finitely many exceptional primes the normalized factor is $1+O_m(p^{-2})$.

**Proof.** While a center $x$ stays still, $p\mid x+1$ is tested at arrivals $t\equiv0\bmod 2p$, and $p\mid x-1$ at $t\equiv p+2\bmod 2p$. Every such gate occurs in any $2p$ successive ticks. An eligible prime already ends a common idle run, regardless of competition. Thus $Q_T$ forces avoidance of all $B_p$ up to $T/2$. In particular a wait of six ticks requires every terminal center to be $0\bmod3$, hence $0\bmod6$ by evenness. This explains why two different centers cannot share an integer neighbor in a long-waiting forest.

On the proposed idle suffix the adjusted heights are $2(b_*+j)+c_i-3\epsilon_j$, $0\le j<T$. Their nonzero absolute values are at most $2T+B_F$ for a fixed constant $B_F$. Avoidance through this larger cutoff therefore suffices. These two static avoidance events sandwich the exact dynamic event, including the restrictions from $F$. For a growing cutoff $z$ their densities are given by CRT, and Mertens' product theorem gives $C_F/(\log z)^{2m}$ from (5). Both cutoffs have $\log z\sim\log T$. This proves (4). In particular a previously fired $p$ whose pinned residue meets a terminal neighbor prevents arbitrarily long waiting, even on another branch.

For a fixed observation age one may sum (4) over all complete histories with the same physical coalescence partition. The positive terms with the smallest attainable $m$ dominate the simultaneous-wait population. For a feasible individual history, the common first-move time has a finite value almost surely under its limiting translation law, but every positive moment is infinite, since its tail is a positive constant times $(\log T)^{-2m}$.

## 3. Arbitrarily many distinct first firings can merge in one tick

The one-step inverse at a canonical birth has a simple exact description. Put $A=6k$ and $n_*=3-3k$. If $k$ is even, the ambient moving predecessors of $(A,n_*)$ are precisely

$$
 (A+p-1,n_*-1),\qquad p\mid3k-1,\quad p\ {\rm prime}.
$$

In fact $3k-1$ is odd and coprime to 3. At the proposed source the adjusted height is $p$, so no smaller prime can win. The odd-arrival clock and the spatial test both require $p\mid3k-1$. The idle edge from $A$ also exists, since its source has adjusted height 1. The full indegree is therefore $1+\omega(3k-1)$. If $k$ is odd the arrival clock is even. A moving predecessor then requires both $p\mid6k$ and $p\mid3(1-k)$, leaving exactly the actual label 3. The idle source has adjusted height 7 and is available exactly when $k\not\equiv1\bmod7$. This classification concerns physical one-step edges. The following result supplies canonical histories reaching arbitrarily many of those edges at once.

**Theorem 3.** Given $r\ge2$ and $Y$, there are distinct fixed primes $p_1,\ldots,p_r>Y$ and canonical offsets $d_i=(p_i-1)/6$ with the following property. For a positive-density set of even $k$, the path born at $A+p_i-1$, $A=6k$, waits for $(p_i-3)/2$ ticks, then fires $p_i$ as its first move. All $r$ such moves arrive at **the same** position $A$ and clock $n_*=3-3k$. If we require another $T$ idle ticks at that position, the joint history has density $\sim C/(\log T)^2$, $C>0$. Here $r,Y$ and the primes are fixed before $T$ tends to infinity. Before $p_i$ can fire again on the merged trajectory, its cumulative spatial decrease *after the merger and before that later firing* must be at least $p_i+1$.

**Proof.** Choose the primes above $\max(Y,2r+2,3)$, all $1\bmod 6$ and $1$ modulo every prime $\le 2r+2$. They can also be chosen so $p_j\nmid p_i+2$ whenever $i\ne j$: choose each successive prime $1$ modulo the earlier primes and larger than the previous largest plus two. Arbitrarily large primes $1\bmod L$ suffice. For completeness, if $L>1$, take a sufficiently large integer $a$ divisible by $L$ and all primes up to any desired bound. A prime divisor $q$ of $\Phi_L(a)>1$ does not divide $aL$ since $\Phi_L(0)=1$. The roots of $X^L-1$ are simple modulo $q$, so the order of $a$ modulo $q$ is $L$ and $q\equiv1\bmod L$.

Impose $k$ even and $3k\equiv1\bmod p_i$ for every $i$. Thus $A\equiv2\bmod p_i$. The birth clock at $A+p_i-1$ precedes $n_*$ by exactly $(p_i-1)/2$ ticks. While this older path is stationary, its own $p_i$ divides the minus neighbor alone. Its odd-arrival gate opens at $n_*$ since $n_*-2=1-3k$. That gate occurs only once in the indicated interval, whose length is less than $2p_i$. At the last source the adjusted height is exactly $p_i$. For $j\ne i$, the two neighbors of $A+p_i-1$ reduce modulo $p_j$ to $p_i,p_i+2$, both nonzero.

It remains to enforce the first-hit condition simultaneously and to keep the terminal center admissible. Take $B=\max_i p_i+9$, above every possible candidate in the prescribed prefixes by the height bound. At each unpinned prime $q\le B$ require avoidance of both neighbors of $A$ and of all $A+p_i-1$. At $q\le2r+2$ the offsets $p_i-1$ are zero modulo $q$, so $k=0\bmod q$ is an allowed class (and 2, 3 are already harmless). At larger unpinned primes at most $2r+2<q$ classes are forbidden. At each pinned prime the terminal neighbors are $1,3\bmod p_i$. The CRT therefore gives a positive-density class of genuine histories. For $q>B$ no historical restriction remains and the two terminal forms leave an allowed residue. Theorem 2 now gives the stated $T$-asymptotic for the actual prescribed history, including even parity.

Finally, at a later source $A-G$ for the same $p_i$, eligibility requires $A-G\equiv\pm1\bmod p_i$, hence $G\equiv1$ or $3\bmod p_i$. The nonnegative decrease $G$ is even, so it is $p_i+1$ or $p_i+3\bmod 2p_i$. Its smallest possible value is $p_i+1$ since $p_i\ge5$. In particular the first move following the merger must use a prime new to all $r$ prefixes.

At $n_*-1$ these $r$ paths occupy distinct centers. At $n_*$ they have one physical state. Equiprobable tags thus lose exactly $\log r$ nats in one tick, with $r$ arbitrarily large even above a prescribed incoming-label cutoff. In tile coordinates the $r$ distinct last tiles all *end* at the same boundary $u_*=n_*-A=3-9k$, which is divisible by every $p_i$. This realizes the reset case of the earlier [incoming high-label analysis](https://github.com/tara-sooo/A166944-Lean/blob/5a8bdb85bfcb87156a7b66c663f205b406c588eb/research/time-reversal/global-relay-compression.md) with arbitrarily many distinct canonical origins.

At a specified size $k$, the distinct incoming primes also satisfy $\prod_i p_i\mid 3k-1$ for even $k$. In particular if all labels are $\ge Y$ then $r\log Y\le\log(3k-1)$. At $k\asymp R$ the scale $Y=R^{1/2-o(1)}$ admits at most two such moving predecessors for all sufficiently large $R$. The constructive abundance below takes place at smaller scales.

For example $A=683187612$ and $p_i=7,31,37,67$ give four first moves at $n_*=-341593803$, from $A+6,A+30,A+36,A+66$. Their waits before moving are $2,14,17,32$ ticks. At $A$ they then wait 372 ticks and move on tick 373 with the new prime 251. The auxiliary congruences in the existence proof are one way to choose the primes. The listed tuple can be checked directly.

### Quantitative form for primes in one interval

Fix $r\ge2$ and $0<\alpha\le1/2$. For large $Y$ let $E_r(Y,T)$ mean that the same first-move merger at $A=6k$ occurs for some $r$ labels in $[Y,(1+\alpha)Y]$, followed by at least $T\ge1$ idle ticks. Then

$$
\mu(E_r(Y,T))\gg_{r,\alpha}
\frac{1}{(\log Y)^{3r}\,[\log(2+\max(Y,T))]^2}.\tag{6}
$$

The same lower bound holds for $k\in[R,2R)$ uniformly for sufficiently large $Y$ and $\max(Y,T)\le R^{\eta_r}$ with some sufficiently small fixed $\eta_r>0$ (and $R$ sufficiently large depending on $r,\alpha$). Thus, for example, $Y=\log R$ and $T=\lfloor R^{\eta_r}\rfloor$ give at least

$$
\gg_{r,\alpha}\frac{R}{(\log R)^2(\log\log R)^{3r}}
$$

different **landing centers** with this multiplicity, comparable incoming labels, and polynomially long common waiting time. The incoming births are the actual centers $A+p-1$ and vary with the selected tuple.

**Proof.** Let $L$ be the product of primes $\le2r+3$. The fixed-modulus prime number theorem gives $\gg_{r,\alpha}Y/\log Y$ primes $p=1\bmod L$ in this interval. Denote their set by $\mathcal P$. Distinct $p,q\in\mathcal P$ satisfy $q\nmid p+2$: $p+2<2q$ for large $Y$ and $p+2\not\equiv1\bmod6$.

For each $r$-subset $S\subset\mathcal P$, take $k=0\bmod L$, $3k=1\bmod p$ for $p\in S$, and impose $3k\ne1\bmod q$ for $q\in\mathcal P\setminus S$. These last vetoes make the sufficient events for different $S$ disjoint. Through $B=\lceil2Y+10\rceil$ exclude both neighbors at $A$ and at every $A+p-1$ for the unpinned primes outside $L$. For $B<q\le2T+9$ exclude just the two neighbors at $A$. At primes dividing $L$ all centers are $0\bmod q$, and at the pinned primes the cross-neighbor check above applies. The proof of Theorem 3 forces the actual first moves. The height bound for the proposed idle suffix at $A$ gives the claimed $T$-tick wait.

Outside $L$ and $S$, the first sieve removes at most $2r+2$ residues per prime, with one additional veto only in $\mathcal P\setminus S$. These band vetoes cost at most a constant factor in the lower bound: $\sum_{q\in\mathcal P}1/(q-2r-2)=O_{r,\alpha}(1/\log Y)$. Mertens gives a lower product $\gg_r(\log Y)^{-2r-2}$ through $B$, followed, if needed, by a product $\gg(\log Y/\log(2T+9))^2$. The fixed restrictions and pins thus give density

$$
\gg_{r,\alpha}\frac{(\log Y)^{-2r}}{\prod_{p\in S}p\;[\log(2+\max(Y,T))]^2}.
$$

Finally $\sum_{|S|=r}\prod_{p\in S}p^{-1}\gg_{r,\alpha}(\log Y)^{-r}$ by the pool size and $p\le(1+\alpha)Y$. Disjointness gives (6).

For the slab claim, sieve separately in the single progression modulo $L\prod_{p\in S}p$. Its length is $X\asymp_r R/\prod_{p\in S}p$. The local forbidden counts are at most $2r+3$ outside this modulus, strictly smaller than the prime, with the few smallest primes absorbed into $L$. The fundamental lemma used in §5 has uniform dimension constants here. At level $R^{1/4}$ the absolute remainder is $O_r(R^{1/4}(\log R)^{2r+3})$ per subset, by the same squarefree-divisor sum as in §5. Choose $\eta_r<1/(4r)$ and small enough for a positive lower-bound factor with $z=\max(B,2T+9)$ and $\log(R^{1/4})/\log z$ sufficiently large. Then $X\gg_r R^{3/4}$, and the remainder is negligible relative to the individual main term uniformly. Summing the disjoint counts proves the finite-slab lower bound.

## 4. An explicit pair and its merger entropy

Set $A=6k$, take the two births $A$ and $A+6$, and observe both at the birth time $n=3-3k$ of $A$. Let $M$ be the number of positions at this clock. Define the unrestricted constant

$$
C(\mathcal D)=e^{-|\mathcal D|\gamma}\prod_p
\frac{1-|B_p(\mathcal D)|/p}{(1-1/p)^{|\mathcal D|}},
$$

and write $C_2=C(\{-1,1\})$, $C_4=C(\{-1,1,5,7\})$. Both are positive: no form vanishes modulo 2 or 3, and there are at most four forbidden residues at every prime $\ge5$.

**Theorem 4.** The two joint densities satisfy

$$
\begin{aligned}
\mu(M=1,Q_T)&\sim \frac{23}{90}\,\frac{C_2}{(\log T)^2},\\
\mu(M=2,Q_T)&\sim \frac{19}{18}\,\frac{C_4}{(\log T)^4}.
\end{aligned}\tag{7}
$$

In particular $\mu(M=2\mid Q_T)\sim(95/23)(C_4/C_2)/(\log T)^2$. If only $A$ is required to be quiet, the limiting fraction already merged is $23/90$. These two ways of sampling give different laws. For a uniform choice of one of the two root labels at a given $k$, the entropy of its observed physical position is $0$ after merger and $\log 2$ otherwise. Its average over $Q_T$ is **exactly** $(\log 2)\mu(M=2\mid Q_T)$, with the resulting asymptotic from (7).

**Proof and coefficients.** The older path has three ticks from $x=A+6$, $n=-3k$. Its first source has $D=3$ or $9$, and $3$ cannot fire there. At tick two, $D=11$ for even $k$, $D=5$ for odd $k$. After an idle second tick, the third $D$ is respectively $7$ or $13$. After label 11 it is $-3$ with the 3-gate closed. After label 5 it is $9$ with the 3-gate open. Applying (1) gives this exhaustive table, with earlier rows for the same parity taking precedence.

| Parity of $k$ | Test | Older word | Older position at the younger birth |
|---|---|---|---|
| even | $k=8\bmod11$ | $1,11,1$ | $A-4$ |
| even | otherwise, $k=5\bmod7$ | $1,1,7$ | $A$ |
| even | remaining | $1,1,1$ | $A+6$ |
| odd | $k=0\bmod5$ | $1,5,3$ | $A$ |
| odd | otherwise, $k=1\bmod13$ | $1,1,13$ | $A-6$ |
| odd | remaining | $1,1,1$ | $A+6$ |

Condition first on static survival of $A-1,A+1$ through a growing cutoff. At 5, 7, 11 the allowed $k$ residues have sizes 3, 5, 9. The even merger row takes one of five at 7 and eight of nine at 11. The odd merger row takes one of three at 5. Parity is free in this static conditioning. The multiplier is $\tfrac12(\tfrac15\cdot\tfrac89+\tfrac13)=23/90$.

The $A-4$ row cannot wait six ticks. Static survival of both $A,A+6$ through 13 forces the older path to have been idle in its preceding three ticks: while at $A+6$ no prime above 13 can act there in that prefix, and all smaller neighbor factors are excluded. This contributes $C_4$. The offsets for $A,A-6$ are a translate of the same four forms, so their unrestricted constant is also $C_4$. Joint static survival of these two positions forces $k=3\bmod5$. Of the nine allowed residues modulo 13, one is $k=1$. This row is odd, hence its weight is $1/18$. The cutoff sandwich in §2 transfers these finite local multipliers to the dynamic waits. The two split rows give $(1+1/18)C_4$. The ratio of the split and merged leading coefficients is $95C_4/(23C_2)$.

## 5. Actual intervals of births, including a growing observation age

For $k$ uniform on the integers of $[R,2R)$ denote the corresponding proportions by $\Pr_R$. For any fixed feasible history in §2, (4) and the constants in (7) hold with $\Pr_R$ whenever $R,T\to\infty$ and $\log T=o(\log R)$. For $T=\lfloor R^\eta\rfloor$ with a sufficiently small **fixed** $\eta>0$, both sides of each equivalence are comparable up to positive constants. In particular the pair's conditional split probability has order $(\log R)^{-2}$ in this polynomial regime.

To verify the simultaneous limit, absorb all historical restrictions into a fixed modulus $P_0$ and work in each surviving residue progression, including the small-prime roughness tests there. At $p\nmid P_0$ the sieve excludes $\nu_p\le 2m$ residues. For squarefree $d$ coprime to $P_0$ the count in all bad classes is $X\nu(d)/d+O(\nu(d))$ with $X=R/P_0$, $\nu(d)=\prod_{p\mid d}\nu_p$. Discard any locally obstructed progression. The fixed-dimension fundamental lemma of sieve theory applies at either endpoint $z=T/2$ or $2T+B_F$. Its dimension condition follows from $\nu_p\le 2m$, Mertens, and the finitely many small primes. At level $D_0=R^{1/2}$ the sum of absolute remainders is

$$
\ll\sum_{d\le D_0}\mu_{\rm Mob}(d)^2(2m)^{\omega(d)}
\ll_m D_0(\log(2D_0))^{2m}.
$$

The last bound follows by inserting $D_0/d$ and taking an Euler product. This is negligible relative to $R/(\log T)^{2m}$. The relative sieve error tends to zero when $\log D_0/\log z\to\infty$. For a sufficiently small fixed power it is bounded away from one. Summation over the fixed progressions gives the stated results. This argument uses the ordinary fundamental lemma, not a prime-tuples conjecture.

**Theorem 5.** Observe the same pair at age $h$ of the younger birth and let $M_h$ and $Q_{h,T}$ refer to the positions and subsequent common wait there. For every fixed $0<\delta<1$, uniformly for $0\le h\le(\log T)^{1-\delta}$,

$$
\Pr_R(M_h=2\mid Q_{h,T})
\ll \frac{(h+1)^2[1+\log\log(10+h)]^4}{(\log T)^2}
\ll_\delta (\log T)^{-2\delta+o(1)}.\tag{8}
$$

This holds in the two slab regimes just specified for this pair, and in iterated natural density. The mean conditional position entropy has the same upper bound times $\log 2$.

**Proof.** A merger at the younger birth followed by $h+T$ idle ticks is contained in $Q_{h,T}$. By (7) and its slab version, its probability is $\gg(\log T)^{-2}$. For the numerator, height nonnegativity bounds both terminal offsets by $-2h-6\le c_i\le6$. On $Q_{h,T}$ with $T\ge6$ they are multiples of 6. Two distinct offsets give four distinct neighbors. For each of $O((h+1)^2)$ possible pairs, drop all restrictions from the preceding trajectories and sieve those four forms through $T/2$. The upper bound per pair is

$$
\ll \frac{[1+\log\log(10+h)]^4}{(\log T)^4}.
$$

Indeed the four residues are distinct at primes $p\nmid 6\Delta$, where $\Delta$ is the product of their six nonzero pairwise differences, with $|\Delta|\le(2h+14)^6$. At the exceptional primes the normalized local product is $\ll\prod_{p\mid6\Delta}(1-1/p)^{-4}\ll[1+\log\log(10+h)]^4$. For the latter estimate split the primes at $\log(3+6|\Delta|)$ and use Mertens below the split and the bound on the product of distinct divisors above it. The sieve dimension and remainder bounds above are uniform: $\nu_p\le4$, the primes 2 and 3 have no forbidden residues, and $4<p$ for each other prime. The level error is negligible even after summation. Divide by the lower bound for $Q_{h,T}$. This proof does not enumerate histories at growing ages.

Exactly the same argument applies to any fixed finite list of offsets with a feasible fully merged history at the reference clock, in particular every cohort in Theorem 3. Its merged prefix gives the lower bound. For the numerator choose any two distinct positions among the $O_{\rm offsets}(h+1)$ allowed spatial offsets. The mean position entropy is at most $\log r$ times the resulting conditional nonmerger bound for $r$ tags. Constants may depend on the fixed cohort.

## 6. First firings determine a whole tile word

There is a separate distribution-free consequence of using a single phase per prime. Let $L(t)$ be the number of different length-$t$ **label words starting at canonical births**, allowing arbitrary positive $k$. Then

$$
\log L(t)=O(\sqrt{t\log(2+t)})\quad(t\ge1).\tag{9}
$$

To reconstruct a word, supply its starting parity and just the time and the label of the **first** firing of each distinct prime. Write $s_j$ for the total length of the tiles before tick $j$. If $p$ first fired at $i$, its two lattice coordinates are now known modulo $p$. At any later $j$ it is eligible exactly when

$$
s_j-s_i\equiv0\bmod p,\qquad j-i\equiv\epsilon_j-\epsilon_i\bmod p.
$$

At a marked tick take its supplied new label. At every other tick take the least eligible previously seen prime, or idle if there is none. Induction proves exact reconstruction. The numerical values of the initial position and clock are unnecessary. In particular every intervening wait and refiring is recovered.

There are $d$ distinct moving labels with $\sum_{\rm distinct}(p-1)\le\sum_{j<t}(p_j-1)=6+2t-H_t\le6+2t$. By the elementary Chebyshev bound, the $i$-th prime is $\gg i\log(2i)$, hence $d^2\log(2d)\ll t+1$ and $d\ll\sqrt{(t+1)/\log(2+t)}$. Each mark has at most $t(2t+9)$ possible time-label pairs. Summing over the possible number of marks gives (9). For every distribution on canonical starts, the Shannon entropy of the time-$t$ label word divided by $t$ therefore tends to zero uniformly. This word entropy and the conditional physical position entropy in (7) concern different random variables.

## 7. Finite verification and scope

Run the standard-library checker:

    python3 research/time-reversal/quiet_forest_audit.py

The literal arrival-clock gcd implementation, the spatial factor calendar, and the inverse-of-3 residue constraints are evaluated separately. Complete periods of 170,170 birth translations each at younger ages 0, 1 and 2 gave 6, 8 and 19 joint histories including parity. Each observed history had exactly its CRT mass, and the masses summed to one. For the three-tick table a separate period of 10,010 gave 759 merged among 2,970 locally surviving single positions, and counts 378 and 21 from equal static four-form totals of 378 for each orientation. These are the exact rational factors in (7). For 20,000 actual starts at each of $T=1,6,32$ the symbolic common-wait test matched both the integer gcd clock and the factor calendar. First-firing replay reproduced 640,000 ticks, including 17,624 repeated moving labels. The script also computes finite-$T$ CRT densities with exact rational arithmetic before printing rounded decimals.

The full one-step predecessor classification was checked at 500 canonical birth clocks across 376,250 candidate edges. Literal first-firing mergers of three, four and five roots were checked, including the exact subsequent first move by both methods. For the interval $[2500,3750]$ the four prime candidates $1\bmod210$ gave six disjoint two-prime subsets. For each subset a CRT representative was constructed with every unselected pool label vetoed. All its incoming paths and the following 3,000 idle ticks were checked with the literal selector, for a total of 36,270 ticks across the six subsets. The finite tests evaluate the recurrences and residue calculations. The asymptotics use the arguments above.

The merger in (7) precedes the quiet window. Conditioning observes which existing partitions support a long wait. The results concern translated canonical Negative MIN births. A uniform supply of near-square waits at the arithmetic sources needed for twin-prime infinitude, and a transfer to all record histories of A166944, both remain open. The results reported here have not been checked in the Lean kernel.

## 8. Classical references

- Kevin Ford, [Sieve Methods, §2.2.1 and Theorem 3.6](https://ford126.web.illinois.edu/sieve2023.pdf). Chebyshev bound in (9) and the fixed-dimension upper/lower sieve used in §§3 and 5.
- Kevin Ford, [Anatomy of Integers and Random Permutations, Corollary 3.10](https://ford126.web.illinois.edu/lectnotes_2025.pdf). Mertens' product, including its leading constant.
- D. A. Goldston, J. Pintz and C. Y. Yıldırım, [Primes in tuples I, §2, (2.1)–(2.2)](https://annals.math.princeton.edu/wp-content/uploads/annals-v170-n2-p10-p.pdf). Classical normalization and the distinct-residue interpretation of a tuple singular series. Equations (1), (4), (7) and (8) apply that arithmetic to the actual MIN selection and merger partitions.
- [MIT 18.781, Lecture 12, Theorem 47](https://ocw.mit.edu/courses/18-781-theory-of-numbers-spring-2012/7312c3e8e2dbb9af9a1677425fc3a0e7_MIT18_781S12_lec12.pdf). Elementary cyclotomic existence of the prime labels in Theorem 3.
- [Primes in Arithmetic Progressions II, Corollary 21, (37)](https://personal.science.psu.edu/rcv4/568s20/568chapter11.pdf). Fixed-modulus asymptotic for the prime pool in (6).
