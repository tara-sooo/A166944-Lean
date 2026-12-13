# Long disjoint least-factor prefixes from the round-3 windows

13 December 2026 JST. Research manuscript. All arguments below are on paper. No Lean certification or claim of priority. The target at $\lceil L^2\rceil$ remains open.

## 1. Statement

Use [round 3](../openai-tensor-arithmetic-core-round3/CORE_CHALLENGE.md), fixed at commit `c058e2e1842bf3b9e853d29a331c31314547a305`. Thus $X=6\lfloor w^2/48\rfloor$, $L=\log X$, $H=\log L$, $R\asymp LH$, $P=H^{o(1)}$ is a multiple of 6, $Q=\exp(\sqrt L\,H)$. A site is a multiple of 6. At $v$ let $p(v)$ be the least prime dividing $v^2-1$. Write $e(p)=\pm1$ according as $p\equiv\pm1\bmod 6$ and $d(p)=p-e(p)$. A least-factor move subtracts $d(p(v))$. It is legal when $p(v)\le w$. The window of a lower mark $q\mid x-1$ begins at $a=x-d(q)$ and extends down to $a-R$, inclusive. Take $x$ in the round-3 origin strip. Use the same $\delta>0$ sufficiently small, $X^{3\delta}\le q\le X^{4\delta}$, $p(x)\ge X^{3\delta}$. The estimates below do not require the upper mark, so they apply in particular when both marks are present.

**Proposition 1 (paper).** There is an absolute $c>0$ sufficiently small such that, for
$$
T=\lfloor \exp(c\sqrt H)\rfloor,\qquad Z=\exp(T^4),
$$
on a positive proportion of cuts with the full round-3 protections, delete a further $o(w/L^2)$ origins. Starting at each remaining $a$, follow the least-factor policy until leaving the window, then for another $T$ physical moves. The following hold simultaneously.

1. All the indicated moves exist, have label at most $Z<Q$ and are taken before any original stop or exceptional edge.
2. No two of these paths, including their endpoints, visit a common $P$-block. This includes all travel in the windows. No claim of disjointness is made for the incoming marks themselves.
3. Use their first exits as $E$. For the deterministic least-factor policy and $m=\lfloor T/(P+1)\rfloor$, the round-3 quantities satisfy
$$
M_m=C_M(m;\pi)=0,\qquad |E|=n\asymp w/L^2.
$$
Every path completes this truncation. In particular $m\ge\exp(c'\sqrt H)$ for any fixed $0<c'<c$ and sufficiently large $w$.

The deletion can be chosen after seeing the arithmetic paths. In fact the estimates give $O(w/(L^2\sqrt H))$ further deletions on a positive proportion by averaging. Here and below constants in the passage to marked sites can depend on $\delta$. This result gives a **lower** bound on how far essentially all the mergers required by absorption must be delayed. It also shows directly why substituting this shorter time in the final implication would fail. The actual endpoints up to this time are not true terminals.

The proof has three parts. First we show that, with high probability in a model of independent residues, a single trajectory has no repeated prime above a specified threshold. Next we count two disjoint prefixes that land in one block. A prime common to both prefixes costs only one congruence pin. We recover a saving by pairing such primes in one order, keeping each pair sum fixed and exposing the other order backwards. Finally we transfer the estimates to actual marked sites, including the possibly long path inside the original window. No assumption about distribution of primes in moving prime pairs is used.

## 2. Parameters and independent residues

All limits below are for $X\to\infty$ with $c$ fixed. Use real cutoffs and primes $p\ge5$. Put
$$
B=L^{5/4},\quad Y=L^{3/4},\quad \Delta=R+(T+2)(Z+2).
$$
We have $T=L^{o(1)}$, $\log Z=T^4=L^{o(1)}$, $Z\gg L^A$ for every fixed $A$, $\log\Delta\ll T^4$, $R=o(B)$ and $\Delta=X^{o(1)}$. The constants that require decreasing $c$ will all be absolute and finite.

In the independent-residue model use one independent uniform residue $\xi_p$ modulo each $p\le Z$, **shared by all sites**. At offset $v\in6\mathbb Z$ test $\xi_p+v\equiv\pm1\bmod p$ in increasing prime order. On the first positive test take the corresponding step and reveal the sign. On a miss through $Z$ stop and record failure. Starting at 0 (or at a translate $h$), run to the first descent strictly greater than $R$ from the start and then for $T$ more moves. A failed search is never counted as a prime pair. For two paths use the same field at 0 and $h$.

For $b\ge B$, call a scan at a site with no hit through $b$ an opportunity above $b$. Until it is reached the motion uses only the field through $b$. A completed run has at most $T+1$ moves above $b$, since the first one inside the window exits it. The **total distance** moved by labels at most $b$ on any prefix is at most
$$
R+(T+1)(b+1)\le 4Tb. \tag{1}
$$
The many low steps in a window are charged by distance here. A site already in a target block need not be scanned.

### 2.1 Upper bound for a new label

Define the subprobability
$$
\nu_b(p)=\frac{2}{p}\prod_{b<r<p}(1-2/r),\qquad b<p\le Z
$$
with prime indices. We need only the upper bound $\nu_b(p)\le2/p$ and total mass at most one.

Fix the field through $b$. Expose one or two prefixes with distinct decision sites, at most $2T+4$ opportunities in total, all sites at mutual distance at most $6\Delta$. A previously positive prime is called pinned. At an opportunity the conditional probability of any specified **new** label $p>b$ is at most
$$
\nu_b(p)\exp\{O(T\log(10\Delta)/b)\}. \tag{2}
$$
The bound includes both signs. The cost of a specified pinned label can be bounded by 1. To see this, condition on the full past test history. At each unpinned prime the residue is uniform on the residues left after at most $4T+8$ exclusions, independently across primes. This remains true for adaptive queries, by fixing the history first. At $p$ the inflation is $1+O(T/b)$. At each earlier unpinned $r$ with two new forbidden classes the conditional miss probability is at most $1-2/r$. An overlap of classes requires $r$ to divide $v-v'$ or $v-v'\pm2$ for an earlier decision site $v'$. These are nonzero integers by distinctness and the lattice. Their prime divisors exceeding $b$ have reciprocal sum $O(\log(10\Delta)/b)$ per earlier site, by counting prime factors. Skipping the pinned primes costs another $\exp(O(T/b))$. This proves (2). A pinned prime forcing an earlier hit can only suppress a proposed later new hit.

Consequently a specified ordered word of labels above $b$, with specified reuses, pays at most
$$
2\prod_{\text{distinct labels }p>b}\nu_b(p). \tag{3}
$$
Indeed the accumulated exponent is $O(T^2\log(10\Delta)/B)=o(1)$. Between opportunities all decisions are prescribed by the small field. The bound does not require specifying the number of intervening small steps. It also bounds a prefix reaching a further opportunity before making a decision there. When using (3) for two words expose the first path and then the second, terminating the test if a decision site is revisited. For a word with no repeated labels the corresponding choices are dominated, up to the factor 2, by an independent sequence with law $\nu_b$ and an extra failure symbol for the missing mass. This domination applies to *specified prefixes*, not to arbitrary continuations after a meeting.

## 3. A local estimate for the field through B

Use only primes at most $B$ in this section. From a starting site run up to $T$ least-factor moves or to the first site with no hit through $B$, whichever occurs first. Call the latter site a gate. We include a gate reached after exactly $T$ steps. Put
$$
C=B^{1/100},\qquad C_*=B^{1/20},\qquad K_0=\lceil A_0\log T\rceil.
$$
Here $A_0$ is a sufficiently large absolute constant.

**Lemma 2.** For a uniformly translated start, the probability that the short run uses more than $K_0$ moves with label $>C_*$ is $O(T^{-100})$, for $c$ sufficiently small. A uniform translate means uniform residues through $B$, or equivalently a uniform site in one period on the lattice.

**Proof.** Reveal the field through $C$ first. At any site with no hit through $C$, check which previously pinned primes in $(C,B]$ would hit, whether or not the least-factor search will reach them. This extra check uses known residues only. Call the opportunity free if none would hit. Otherwise the selected label is at most the least such pinned prime, even if a new smaller prime is selected.

At a free opportunity, the conditional probability of no hit through $B$ is at least
$$
\prod_{C<p\le B}\left(1-\frac{2}{p-2T-2}\right)\ge\gamma>0.
$$
Indeed previously tested negative primes have at most $2T+2$ exclusions, pinned primes cannot hurt here, and Mertens' product estimate gives a positive absolute lower bound since $\log C/\log B=1/100$ and $T^2/C=o(1)$. Thus more than $K_0$ successful free opportunities have probability at most $(1-\gamma)^{K_0}$, which we take $\le T^{-110}$. At the $i$-th free opportunity the conditional probability of a specified positive label $p>C$ is at most $3/p$. Bounds for specified labels at any increasing list of free indices multiply by conditioning at these successive stopping times, with nonexistence contributing zero.

Let $F=T^{A_1}$, with $A_1$ fixed later. Take $K_0+1$ disjoint bands $(g,Fg]$ with $g=CF^i$, $0\le i\le K_0$. Decrease $c$ so $CF^{K_0+1}\le C_*$. This is possible since $\log B=(5/4)H$ and $(\log T)^2\le c^2H$. If there are at most $K_0$ successful free opportunities, one band contains no freely selected label.

Suppose a nonfree opportunity selects a label $>C_*$. For the empty band consider the **first** site with some previously pinned eligible prime $p>g$. Up to that site all earlier selected labels $>g$ came from free opportunities, were distinct, and exceeded $Fg$. In particular this holds for the earlier selection of $p$. Indeed a nonfree site before this first site can select only a label $\le g$. Write the distance from the selection of $p$ to the new site as
$$
p-e(p)+S+u,
$$
where $S$ is the sum of the other $>g$ steps between those sites, and $0\le u\le T(g+1)$ is a multiple of 6. Simultaneous eligibility implies
$$
p\mid S+u-e(p)-\sigma,\qquad \sigma\in\{0,2,-2\}.
$$
This integer cannot vanish, by reduction modulo 6. For fixed other large labels the possibilities for $p$ therefore have total $3/p$ weight $O(T\log(10TB)/F)$, by enumerating $u,e(p),\sigma$ and taking prime divisors.

To make the union bound explicit, enumerate the band, the subset of the first $K_0$ free indices carrying the $>g$ labels before that site, and the distinguished member $p$. No index for the later site is needed, since all intervening low displacement was allowed. Sum the remaining label weights with $\sum_{C<p\le B}3/p=O(1)$. The total is at most
$$
(K_0+1)^2\, O(1)^{K_0}\, T\log(10TB)/F.
$$
Take $A_1$ sufficiently large after $A_0$, then $c$ sufficiently small. This is $O(T^{-100})$. Outside these exceptions every selected label $>C_*$ occurs at a free opportunity. This proves the lemma. $\square$

**Lemma 3.** Except for $O(T^{-90})$ of short starts on average over the small field, one may use a partial short-run gate map with at most $B^{2/5}$ preimages of each gate. A start not reaching a gate within $T$ moves needs no map value and is not declared exceptional for that reason.

**Proof.** Keep only short runs with at most $K_0$ selected labels above $C_*$. For a site $y$ write $D(y)$ for the number of such starts reaching $y$ as their first gate, within $T$ moves. Then
$$
\mathbb E D(0)^2\le B^{1/10+o(1)}. \tag{4}
$$
Condition on the field through $C_*$. For a pair of ordered words of lengths at most $K_0$ from $(C_*,B]$, each start is within $T(C_*+1)$ of the target plus its word's total displacement. Given starts, words and this small field, the positions of the word letters are determined by running to successive sites with no hit through $C_*$. Drop inconsistent choices. Each distinct letter $p$ pays at most $2/p$ for its first specified hit at that site by independence, ignoring all negative tests above $C_*$. Repeated letters anywhere in the two words pay no further factor. The number of patterns of identifications is at most $(2K_0+1)^{2K_0}$ per pair of lengths. Summing each distinct letter using $\sum_{C_*<p\le B}2/p=O(1)$ bounds (4) by
$$
O((TC_*)^2)(K_0+1)^2 (2K_0+1)^{2K_0} O(1)^{2K_0}=B^{1/10+o(1)}.
$$
No disjointness of the two words is used.

Remove starts mapped to gates with $D>B^{2/5}$. The expected fraction removed is at most $\mathbb E D(0)^2/B^{2/5}$ by summing by gate over a period. Combine with Lemma 2 and $B^{-3/10+o(1)}=o(T^{-100})$. $\square$

## 4. Removing self-reuse above B

**Lemma 4.** In the independent-residue model, the probability of a repeated selected prime $>B$ in the full run from the top of the window, **with first selection above $B$ exceeding $BT^{100}$**, is $O(T^{-40})$. We count even a potential second hit at an opportunity, whether selected or not, provided no earlier repeat was selected.

**Proof.** Stop just before the first repeated selection. Until then use (3) with $b=B$ and a sequence of independent labels of subprobability law $\nu_B$. In this auxiliary experiment a fresh label is simply used at each gate, without checking a residue at that prime. A failure symbol stops the experiment. The first gate may be reached in the window or later. Once a large step has been taken, the window has certainly been left. All later runs up to the next gate are short runs as in §3, truncated by the remaining time. They may be tested for being exceptional using the entire short run of length up to $T$.

We give the density calculation on the lattice, to avoid assuming that sites reached adaptively are uniform. For a fixed small field use counting mass 1 at every initial site $a\in6\mathbb Z$, averaged per period when taking a total. This gives exactly the uniform-residue average, by CRT translation. All maps are equivariant under translation by the period $6\prod_{5\le p\le B}p$. The independent labels may be taken common across starting sites for this first-moment calculation. For each fixed list of preceding labels above $B$, the site before the next large move is
$$
a-\sum_{\text{preceding large }r}d(r)-u,\qquad 0\le u\le 4TB
$$
by (1). For every interval of length $D$, the mass of starts mapping there is at most $O(D+TB+1)$, including after any deletions. Averaging over the previous list keeps the bound. In particular the mass per site at the first gate is $O(TB)$.

Immediately after any particular large move number, the expected mass at each site, still for a fixed small field, is at most
$$
O(T+\log(2Z))=O(T^4). \tag{5}
$$
Indeed for output $y$ and dyadic label range $(M,2M]$, $M\ge B$, the source must be $y+d(p)$. There are at most two labels for each displacement. The input mass in that interval is $O(M+TB)$, and the largest individual weight is $2/M$. Sum the dyadic bounds $O(1+TB/M)$. Independence of the next auxiliary label from the preceding list is essential here. This estimate also bounds the mass mapping to any given set of sites, by summation. On averaging over one period and taking a union over at most $T+1$ such moves, (5) and Lemma 3 show that a visit to an exceptional short start costs $O(T^{-85})$. Thereafter the mass per gate before any large move other than the first is at most $O(T^4 B^{2/5})$, by the preimage bound. Different remaining times restrict the *same* first-gate map. They do not multiply its capacity.

Fix indices of a large move with label $p$ and of a later possible repeat. Fix the subsequent auxiliary labels strictly between them. Starting at the landing $y$ of the $p$-move, run the small dynamics and these labels to the specified later gate $z$, extending for up to $T$ physical moves and dropping the earlier time restriction for this upper bound. This $z$, when defined, depends on $y$ and the subsequent list, not on $p$. If $p$ hits again then
$$
p\mid y-z-e(p)-\sigma,\qquad \sigma=0,\pm2.
$$
The right side is nonzero modulo 6, and of absolute value $O(T(Z+2))$. At a given $y$ the sum of weights of possible $p>D_0$ is $O(\log(10\Delta)/D_0)$. Multiply this by the maximum input mass at $y+d(p)$, using $D_0=BT^{100}$ at the first large move and $D_0=B$ later. Summing per period, averaging over the subsequent list and summing over the index pair gives
$$
\ll T^{-85}+T^2\log(10\Delta)
 \left(\frac{TB}{BT^{100}}+\frac{T^4B^{2/5}}{B}\right)
 \ll T^{-40}.
$$
The prefix bound (3) costs at most a factor of 2 in returning from the auxiliary experiment. More explicitly, enumerate the index of the *first* repeated selection and its earlier occurrence. The events up to the later opportunity are tested using the distinct preceding word, then the last congruence is necessary for a repeated selection. The exceptional short-start estimate uses the same domination on prefixes ending at arrival. No comparison is made after a repeat. $\square$

The restriction on the first large label will be removed at a small cost under the actual mark conditioning in §6. It avoids assuming good short-run behavior for a start selected by arbitrarily many low steps inside the window.

## 5. Paired congruences for two paths

In the residue model start at $0,h$ with $h\in6\mathbb Z$, $0<|h|\le3\Delta$. Let $\mathcal A_h$ denote the existence of prefixes of the two runs ending at distance $<P$, with **distinct decision sites across the two prefixes**, no repeated selected label $>B$ within either prefix and no miss before either endpoint. The final sites need not be distinct. We do not require the first large label restriction here.

**Lemma 5.**
$$
\sum_h\Pr(\mathcal A_h)\ll L^{3/2+o(1)}. \tag{6}
$$

**Proof.** Use a threshold $b\ge B$ to distinguish large letters in the prefixes. With ordered large words $U,V$, the initial gap must satisfy
$$
\left|h-\sum_{p\in V}d(p)+\sum_{p\in U}d(p)\right|\le 8Tb+P. \tag{7}
$$
For fixed words there are $O(Tb)$ gaps. It is important that this cost is paid once for the *difference* of low displacements. No count of the individual low histories is needed, since (3) holds uniformly for each gap and the entire field through $b$.

Let $j$ be the number of common large letters. For fixed lengths at most $T+1$, their positions and matching can be specified in at most $(2T)^{2j}$ ways, by listing pairs in first-word order. Each matched letter pays only one $\nu_b$ in (3). We next obtain a saving that offsets the choice of positions, even for arbitrarily permuted common letters.

### 5.1 Selecting a threshold

Take $G=T^{1000}$ and $b_i=BG^i$ for $0\le i\le m_0=\lceil\log_2(2T+2)\rceil+1$. Decrease $c$ so $b_{m_0}\le L^{3/2}$. This uses only $1000m_0\log T=O((\log T)^2)$. Denote by $j_i$ the number of common letters above $b_i$. For some $i<m_0$, either $j_i<8$ or $j_{i+1}\ge j_i/2$, since a persistent strict halving is impossible. Union bound over the thresholds. In the small case $j_i<8$ use (3), (7) and sum over distinct letters with total weight at most one per variable. This costs $O(T^{18} b_i)$ including lengths.

In the other case put $b=b_i$, $j=j_i\ge8$. At least $j/2$ common letters exceed $Gb$. Each such letter $p$ acts from different sites on the two paths. Specify the subset exceeding $Gb$ at cost at most $2^j$. No condition on the order or signs of the site differences is needed. Pair consecutive members of the subset in **first-word** order, leaving at most one unused. There are $k\ge j/8$ pairs. Only members of these pairs are left as variables in the next estimate. All other letters are fixed and eventually summed with their own weights.

### 5.2 The sum-preserving count

For each of the $k$ pairs put its two primes in dyadic ranges $(M,2M],(N,2N]$ starting at $Gb$, specify both signs $e$, and fix the ordinary integer sum $s$ of its two primes. This also fixes the sum of their displacements. There are $O(\max(M,N))$ possible sums. The intervals have $O(\log(2Z))$ choices each.

Process the **second word backwards**. At the first encounter of a still undetermined pair, call the encountered letter $p$ and its partner $r=s-p$. If $v_1,v_2$ are the two sites firing $p$, let $D=v_1-v_2\ne0$. The congruences give $p\mid D-\sigma$ for some $\sigma\in\{0,2,-2\}$. Computing the difference from the two final sites backwards, the $p$-moves cancel. In the first-word suffix strictly after $p$, every other undetermined pair occurs in full or is absent, since paired positions were consecutive among the selected letters in that order. The second-word suffix is already known. Thus
$$
D=A-\eta p+u,\qquad \eta\in\{0,1\},\qquad |u|\le8Tb+P. \tag{8}
$$
Here $\eta=1$ exactly when $r$ is after $p$ in the first word. In that case the contribution of $r$ is $s-e(r)-p$. The integer $A$ is determined by the specified information. The error $u$ comprises the final-site difference and the two low suffixes. We do not need it to be independent of the primes.

It follows that $p$ is a prime divisor of
$$
A+u-\sigma=D+\eta p-\sigma\ne0. \tag{9}
$$
If $\eta=0$, then $D$ is a nonzero multiple of 6 and $|\sigma|\le2$. If $\eta=1$, then $D+p-\sigma$ is odd. Hence (9) is nonzero in either order, including when $D<0$. All integers in the enumeration have magnitude $O(T(Z+2)+P)$, restricting to feasible sums. For any fixed sums and previous choices, (9) leaves at most $O(Tb\log(10\Delta))$ possibilities for $p$ and fixes $r$. This is a triangular *count*, even when the order in the second word is reversed.

Multiplying the branching bounds for fixed sums and then summing over the sums, the dyadic boxes and the signs, the total weight per pair is bounded multiplicatively by
$$
O\left((\log(2Z))^2\frac{Tb\log(10\Delta)\max(M,N)}{MN}\right)
\ll T^{13}/G,
$$
using the worst allowed $\min(M,N)\ge Gb$ and the bound $4/(MN)$ on the pair weight. Equivalently take the product of these bounds over the pairs. Sums must be fixed **before** the backwards enumeration, since $A$ can involve other pairs' sums. This reasoning counts all feasible assignments without any assumption of independence between the two words.

### 5.3 Summation

For a fixed threshold the large case costs at most
$$
O(Tb)(T+2)^2\sum_{j=8}^{T+1}(2T)^{2j}2^{j}
       (C_0 T^{13}/G)^{j/8}.
$$
The sum is bounded for large $T$. In this count (7) is used only **after** the constraints independent of $h$ in (8)–(9) have been imposed. We have enlarged the possible set of errors, not fixed a particular path before choosing its gap. Add the small case and the $O(\log T)$ possible thresholds. Since $T=L^{o(1)}$, this proves (6). $\square$

A common $P$-block gives just such prefixes when neither trajectory has self-reuse above $B$ and neither has failed. Choose the highest common block and truncate on entry to it. Every decision before that entry was in a higher block and those earlier block sets are disjoint. This step is the reason for excluding the destinations from the tested sites.

## 6. From independent residues to actual marks

### 6.1 Uniform upper transfer including the original roughness

We work on a fixed macroscopic slab containing all the origin strips, e.g. $[X/5,X/2]$, allowing shifts of the size above. Consider $d=1$ or $2$ distinct origins $x_i=a+h_i+d(q_i)$ with $h_1=0$, $h_2=h$ in the two-origin case. Here $d(q)$ is the step function, unrelated to the number $d$ of origins. Pin the specified distinct marks $q_i\mid x_i-1$. For fixed parameters these pins and $6\mid a$ specify one class modulo $6\prod_i q_i$. Write $\mathcal R$ for avoidance of all $x_i\pm1\equiv0\bmod p$ at $5\le p\le Z$, interpreted in the shared residue model with $a$ the varying origin of coordinates.

For any event $A$ read from the least-factor runs through $Z$ (including their initial window segments), the number with $A$ and all $p(x_i)\ge X^{3\delta}$ is at most
$$
\ll \frac{X}{\prod_i q_i}\left(\frac{\log Z}{L}\right)^{2d}
   \left(\Pr(A\cap\mathcal R)+e^{-L^{0.35}}\right)+X^{1/10+o(1)}. \tag{10}
$$
Only primes $\le Z$ are used to prescribe $A$. Extra rules for pins, cut positions or screening can be dropped for an upper bound. The following details matter because an absolute error that is merely a negative power of $L$ would not suffice after summing $h$.

* First expose a full class of $a$ at primes through $Y=L^{3/4}$. The product of these primes is $\exp(O(Y))=X^{o(1)}$. This fixes every move with label at most $Y$. Running until the next site with no such hit is deterministic. Each successful scan above $Y$ in a window moves by at least $Y-1$, so there are at most
$$
M=2\left(\left\lceil\frac R{Y-1}\right\rceil+T+3\right)=L^{1/4+o(1)}
$$
scans above $Y$ across the two runs. A scan stops at its first positive prime or misses through $Z$. A transcript records its positive labels and signs, or misses. All negative tests are reconstructed, including reused primes. Repeated pins and negatives at a pinned prime are checked exactly. At remaining primes in $(Y,Z]$ the transcript and $\mathcal R$ exclude at most $2M+4$ residues each. Conditions at $\le Y$ are already fixed. The number of transcripts per exposed class is at most $(2Z+2)^{M+1}$.
* For these remaining negative tests combine exclusions prime by prime. Use the even Bonferroni upper polynomial of order $r=2\lceil L^{0.4}/2\rceil$ in the forbidden-prime indicators. It is nonnegative and majorizes the avoidance indicator. In the independent model, conditional on the exposed class and the positive pins, the difference from the exact avoidance probability is at most
$$
\frac{((2M+4)\sum_{Y<p\le Z}1/p)^{r+1}}{(r+1)!}
 \le \exp(-c_1 L^{0.4}\log L).
$$
This follows by the next odd lower polynomial and independence. The error survives summing all transcripts since $(M+1)\log(2Z+2)=L^{1/4+o(1)}$. Exposed classes are **averaged** with their CRT weights in the main term, not counted at unit cost.
* Simultaneously apply a pointwise nonnegative upper combinatorial sieve weight at primes $Z<p<X^{3\delta}$ for the $2d$ forms $x_i\pm1$, at level $X^{1/10}$. These are distinct translates since the centers are distinct multiples of 6. The fixed-dimensional fundamental lemma, with $\delta$ small enough, gives model mean $\ll(\log Z/L)^{2d}$. Indeed the exceptional primes of coincidence divide a fixed bounded number of nonzero differences of size $O(X)$ and contribute reciprocal sum $O(L/Z)=o(1)$. All mark primes are outside this sieve. The upper weight is independent of the Bonferroni variables in the CRT main term. Multiplying two pointwise nonnegative upper weights **before** expansion avoids multiplying a one-sided counting inequality by alternating coefficients.
* Expand the weights together on each consistent transcript. Every simultaneous residue class contributes the main CRT fraction of the slab length with rounding error at most 1. The upper sieve has coefficients of absolute value at most 1 and at most $4^{\omega(l)}$ classes at squarefree modulus $l$, giving total rounding cost $X^{1/10+o(1)}$ before the short-prime factors. Even charging the exposed classes, transcripts and Bonferroni terms at unit cost, their combined multiplier is at most
$$
\exp(O(Y))\,(2Z+2)^{M+1}(1+(2M+4)Z)^{r+1}=X^{o(1)}.
$$
This proves (10). The possible events here are unions of complete deterministic transcripts, not a family of externally chosen adaptive tests per trajectory.

### 6.2 One mark

For a single fixed mark, $\Pr(\mathcal R)=\prod_{5\le p\le Z}(1-2/p)\asymp1/(\log Z)^2$. Condition on this event in the next two estimates.

First, the chance of any miss through $Z$ is $\ll (T+2)(H/\log Z)^2$. Only the first opportunity above $B$ in the window and at most $T$ later ones can matter, since a successful step above $B$ exits the window. At a reached opportunity use only primes $L^3<p\le Z$. The mark center at offset $d(q)$ is distinct from every path site, and all path decision sites are distinct. The previous tests and the mark exclude residues as in (2). Overlaps of the new classes with those exclusions have reciprocal-prime cost $O((T+2)L/L^3)=o(1)$, since the differences now have size $O(X)$, and there are at most $T+1$ pinned labels above $L^3$. At the other primes the conditional miss probability is at most $1-2/p$. Mertens' product bound and a union bound give the assertion. We used $L^3$ only as a testing subset at each opportunity, without prescribing a jump of that size.

Second, the first successful label above $B$, if present, is $\le BT^{100}$ with probability $O(\log T/H)=O(H^{-1/2})$. Before the first opportunity only primes through $B$ were used. Even under mark conditioning the chance of a hit at any given $p>B$ there is at most $2/(p-2)$. Sum from $B$ to $BT^{100}$ by dyadic Chebyshev estimates. This estimate bounds the joint event that the first opportunity exists and succeeds in that band.

For self-reuse with a larger first label we may discard $\mathcal R$ and apply Lemma 4, losing at most $O((\log Z)^2)$ on normalization. Thus the single-mark bad probability conditional on $\mathcal R$ is
$$
\ll (T+2)(H/\log Z)^2+H^{-1/2}+(\log Z)^2T^{-40}
 \ll H^{-1/2}. \tag{11}
$$
Summing (10) for one mark over its band, using $\sum 1/q=O_\delta(1)$, gives $O(X/(L^2\sqrt H))$ bad marked starts. The error $X^{1/10+4\delta+o(1)}$ is negligible. At a miss a true terminal could have been reached, but we discard all misses and draw no such conclusion.

### 6.3 Two marks

Among the other starts a common block forces $|h|\le 2\Delta+P\le3\Delta$. Equal marks are impossible for distinct origins, since then $q\mid h$ and $|h|<q$. Equal landings can be discarded separately by (10) at $h=0$, or excluded directly by the private-landing protection. For nonzero gaps drop $\mathcal R$ in the probability in (10) and use Lemma 5. The total number of colliding marked pairs is
$$
\ll \frac{X}{L^4}T^{16} L^{3/2+o(1)}
    +X^{1/10+8\delta+o(1)}
 \ll X/L^{5/2-o(1)}. \tag{12}
$$
The exponential error in (10) is harmless since $\log\Delta=O(T^4)=L^{o(1)}$. We used $\sum 1/(qq')=O_\delta(1)$ and at most $O(X^{8\delta}\Delta)$ choices for summing rounding errors. The gap sum in (6) applies with the same model for every fixed $q,q'$ because both roughness conditions in that probability were dropped. Actual positive marks, extra marks, the window screens and cut selection are not being modeled as independent events.

### 6.4 Conclusion

Each bad origin or pair occurs in $O(w)$ cuts out of $\asymp X$, since each origin must be in the indicated strip. By Markov with a sufficiently large constant, on a positive proportion of the simultaneous round-3 good cuts, removing all bad origins and both ends of all colliding pairs costs $O(w/(L^2\sqrt H))$. Begin with the round-3 uniformly protected family, so these deletions preserve the protections and a cohort of size $\asymp w/L^2$.

On a surviving path all tested labels are least factors at most $Z$, hence legal. All visited sites down to the endpoint are still at least $J+(2-o(1))w$ since $q+\Delta=o(w)$. Thus there are no boundary stops. All decisions use labels $<Q$ and are outside the exceptional set. For a statement about the very last vertex, which does not need to make a decision, one can and here does run the entire argument with **one additional post-exit move**. All estimates use $O(T+1)$ moves, and (1)–(12) are unchanged up to absolute constants. This ensures even the last retained vertex is not a true terminal.

A descending path with $k$ block crossings uses at most $P$ internal moves per visited block. Its number of moves is at most $k+(k+1)P$. Thus $T$ post-exit moves guarantee at least $\lfloor T/(P+1)\rfloor$ crossings, all medium. Up to that crossing every used block has precisely one entry or one initial start. Under the deterministic policy each occupied incoming edge carries a single unit of mass, and there are no competing arrivals. The three summands of $C_M$ vanish separately. This proves Proposition 1. $\square$

## 7. What is still missing

For a surviving cohort and the same policy, the first $m$ crossings still yield $n$ living paths. The packing loss $w/(m(\log U)^2)$ from round 3 is much larger than $n$. In fact **no** horizon-only estimate discarding $o(n)$ of the paths completing these $m$ crossings can hold for this family. On continuing the same policy with the original truncation at $\lceil L^2\rceil$, complete absorption would force $n-o(n)$ physical first contacts in a spanning forest. For each such pair at least one of its two paths must already have gone beyond the protected part at contact. A later path may still meet an earlier portion of another, so one cannot simply reset all counters and assume protection of the new starts.

There are two quantitative limitations here. Even ignoring CRT transfer, the two choices of logarithmic bands require $\log B\gg(\log T)^2$, while the count in (12) only tolerates $b_{\max}$ well below $L^2$. Separately the transfer proof charges at least one scan per large move, and uses $(M+r)\log Z=o(L)$ for the expansion. It gives no estimate at $T=L^2$. Extending (6) unchanged to such a scale would also have to confront the size of the desired collision bound, not only the available level of distribution. No assertion about the sign of the long-horizon margin follows here.
