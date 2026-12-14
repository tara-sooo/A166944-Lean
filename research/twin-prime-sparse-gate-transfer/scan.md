# Counting actual first encounters after many large jumps

Throughout use [setup.md](setup.md) and [transfer.md](transfer.md). This is a second graph with the same genuine stops. It uses the old least-factor walk up to the first exit $E$. After that exit apply the following deterministic rule, always checking the original stops first.

* At a site with $p(v)\le b$ subtract 6.
* At a site with $p(v)>b$, called a gate, take the least-factor step if not stopped.

The first move type need not be legal in the old graph. Every move descends, and the second is legal. A non-stop within 6 of the boundary is impossible. Thus this also gives a valid twin-prime criterion. For an integer $t$, stop immediately after $t$ gate jumps, including the landing. Let $A(t)$ count unordered pairs of these paths sharing a site at any two times. We impose **no** distance cap here.

## Theorem B (paper)

There are constants $\eta>0$ sufficiently small and $0<c_1<C_1'$ fixed. Let $k\to\infty$ with $k\le\eta D$. On a positive proportion of good cuts, after $o(n_0)$ further single-start deletions we have $n\sim n_0$ and
$$
 \boxed{\quad A(k)\ll n\,k^2/D^2 .\quad} \tag{5}
$$
Every remaining path makes all $k$ jumps, with distinct labels in $(b,Z]$, and visits between $c_1 k m$ and $C_1' k m$ lattice sites. All sites including the landing are non-stops. For any $f\to\infty$ with $f=o(\sqrt k)$ we may require at least one jump with label exceeding $b^{\sqrt k/f}$ on every path.

In particular one can take $k=\lfloor\eta D\rfloor$. By retaining an independent subfamily we obtain $\gg w/L^2$ physically disjoint paths, each with $\gg L^2/D$ sites. This is within an arbitrarily slowly diverging factor of the volume bound. At $k=o(D)$ the disjoint subfamily can have size $(1-o(1))n_0$. The estimate concerns a specified cohort, not necessarily all exits. It includes the scanned sites, not just the gates.

## 1. Bounds on records and lengths

We give the proof in the residue model with both the mark and window conditions of [setup](setup.md), then apply [transfer](transfer.md). In every estimate we may allow $k+1$ jumps, with a harmless adjustment of $\eta$. This gives the non-stop assertion even at the last retained landing. Use the following stopping tests.

1. Stop if a gate search misses through $Z$, if a large letter repeats, or immediately after the first jump which makes $\sum\log p>\lambda L$, summing only the post-exit gate labels. Here $\lambda$ is a sufficiently small **fixed** positive constant chosen in [transfer](transfer.md).
2. Stop if the number of small moves reaches $S=\lceil A k m\rceil$, where $A$ is a sufficiently large absolute constant. The last small step is included without testing its landing. Also count completed paths with fewer than $a k m$ small moves, with $a>0$ sufficiently small. These use the **total** small distance divided by 6.

A record with $j$ completed jumps in an arm specifies their ordered labels and the lengths of the small runs preceding them. A final portion may contain just small moves and a final gate test if requested. For a pair use records ending at the highest common site, **without testing** that site. Earlier scanned sites, including all firing sites, are disjoint. In particular the two final small runs together have a particularly simple description. From the two positions just after the recorded jumps (using $E$ for an empty word), the higher one must walk down to the lower one, with every site strictly above the latter a non-gate. If they are equal there is no such test. Indeed two intersecting descending lattice intervals first meet at the lower of their upper endpoints. Earlier jumps over sites do not count as visits.

All records now have at most $2k+2$ jumps and at most $2S$ small steps across the two arms. For given window letters and two large words $U,V$, put
$$
 h_*=\rho_2-\rho_1+\sum_{p\in V}d(p)-\sum_{p\in U}d(p).
$$
A meeting requires $|h-h_*|\le 12S+4M$. This preliminary estimate costs $O(km)$ gaps. We will reduce it to $O(m)$ **in the weighted sum**, without a worst-case bound on the length of each run.

Self-reuse and cross-reuse at distinct sites cost $b^{-1+o(1)}$ by [setup §4](setup.md), included in the gap sum in the second case. One may ignore all small-run tests when bounding these positive witnesses. Henceforth all the large letters in the tested records are distinct.

## 2. Counts through the intermediate cutoff

Condition on the marks. Fix a window type and its optional $r_i$ and, when needed, signs. For fixed large words, consider the intervals of possible scanned sites. For each arm and each prefix of its word, the sites lie within $6S+2M+6$ of
$$
 h_i-\rho_i-\sum_{\text{prefix }p} d(p).
$$
Write $\gamma=\prod_{5\le l\le P_*}(1-2/l)\asymp H^{-2}$. With exceptional probability at most $\exp(-H^2)$ times the window weight (2), all lattice subintervals $B$ in these intervals satisfy
$$
 \left|\#\{\text{eligible sites in }B\}-\gamma |B|_{\rm lat}\right|
 \le \gamma m/D^3 . \tag{6}
$$
Here $|B|_{\rm lat}$ counts lattice sites. Eligibility means no hit through $P_*$ and no hit at any already pinned window prime above $P_*$. The latter removal costs $O(1)$ sites on each interval since $S=o(P_*)$. The bound holds for fixed words, without a union bound over the words. We now prove it.

Temporarily fix the positions of the at most two optional window tests above $M$. Impose only those tests (specified first hits above $M$ and signs) and the mark constraints, ignoring the motion in the windows through $M$. These tests cost at most (2), and all prime fields are again independent with the specified local restrictions. There are only $O((1+R)^2)$ choices for the positions for an exceptional-event bound. For the ordinary bound we use (2) after the actual motion through $M$, with no such multiplicity.

Reveal primes first through $y=\exp(\sqrt H)$. Uniformly in this field the survivors on $B$ through $y$ number
$$
 |B|_{\rm lat}\prod_{5\le l\le y}(1-2/l)\,(1+O(e^{-c\sqrt H}))+O(L^{1/2}(1+H)).
$$
This is the fixed-dimensional fundamental lemma at level $L^{1/2}$ on an arbitrary lattice interval, with two classes per prime. The level to cutoff logarithm ratio is $\asymp\sqrt H$. For the remaining primes through $P_*$ compare the conditional mean to independent factors $1-2/l$ at each site. Apart from at most two pins, each prime has $O(1)$ excluded residues. At ordinary sites the difference in survival probability is $O(1/l^2)$, at the $O(S/l+1)$ sites with overlap it is $O(1/l)$. A pin costs $O(S/l+1)$ in the sum. Telescoping the product over primes bounds the total change in the mean by $O(S/y+H+S/M+1)$. This interval estimate avoids requiring a pointwise $O(L/y)$ error to be small. Altogether the mean differs from $\gamma |B|_{\rm lat}$ by $o(\gamma m/D^3)$.

Changing one residue at $l$ changes the count by $O(S/l+1)$. The sum of squared bounds for $y<l\le P_*$ is $O(S^2/y+P_*)$. The bounded differences inequality (or successive conditioning and Hoeffding's lemma) bounds the failure probability for each interval by
$$
 2\exp\left(-c(\gamma m/D^3)^2/(S^2/y+P_*)\right).
$$
The exponent in magnitude exceeds $H^4$ eventually, since $D\le\sqrt H$ and $e^{\sqrt H}$ dominates every fixed power of $H$. Polynomially many positions in $L$ for the intervals, their subintervals and the optional window tests are harmless. This proves (6). Conditioning on the *actual* window through $M$ is used only after this calculation. Its deterministic choices and any untested restrictions there were dropped in bounding the exceptional event.

## 3. Conditional model for gate tests

Now fix the field through $P_*$, the actual window history and the mark event. Put
$$
 \theta=\prod_{P_*<l\le b}(1-2/l),\qquad
 \gamma\theta\asymp m^{-1}.
$$
For any $u\le C_* k$ specified distinct eligible sites the probability that all are gates is
$$
 \theta^u\big(1+O_{C_*}((k+1)^2 L/P_*)\big). \tag{7}
$$
The constant $C_*$ can be any fixed constant. Above $P_*$ the extra exclusions are the marks and at most two optional window searches. No eligible site is equal to one of these centers. For a window center this follows from its hit at a pinned prime $\le Z_0<b$, and for a mark from its distance. At each unpinned prime outside coincidences the relative error is $1+O((u+1)^2/l^2)$. An overlapping pair of classes costs at most $1+O(1/l)$ per coincident pair. Sum over the nonzero differences as in [setup §3](setup.md) and include the omitted pins. This gives both sides of (7).

For a record requiring $j$ successes and $N$ tested eligible failures, all at distinct sites, the gate part of its probability is
$$
 \theta^j\left((1-\theta)^N+O(e^{-B_1 k})\right). \tag{8}
$$
Here $B_1$ can be any fixed constant, by taking sufficiently many terms in Bonferroni. Even without (6), an upper sieve through a small fixed power of $L$ gives $N\ll S/H^2$: on a union of $O(k)$ intervals the bound is $O(S/H^2+kL)$ by padding short intervals to length $L$, and $kL=o(S/H^2)$. Thus $N\theta\ll_A k$. Use the even and odd polynomials of consecutive orders $\asymp B_2 k$ in the successful-gate indicators of the $N$ sites. The error from (7) is $\ll_{B_2} k^2 L^{-2}\exp(O_A(k))$. The independent tail is at most $(e N\theta/r)^r$ with $r\asymp B_2 k$. Since $k\le\sqrt H$ both errors are $O(e^{-B_1 k})$ with $B_2$ sufficiently large. The large-label part above $b$ costs (3), independently of these tests.

For clarity, the sum of the error in (8) over all positions **for fixed letters and field** is harmless. At each new firing site choose its rank $g_i\ge1$ in the list of eligible sites scanned from the previous landing. Once the preceding ranks and jumps are given, each rank determines a unique site. The sum of ranks is at most $C_A k/\theta$ on the two arms together by the same padded interval bound. Thus at fixed lengths there are at most
$$
 \binom{\lfloor C_A k/\theta\rfloor}{j}
$$
choices for the combined ordered list, including the empty case. The last incomplete segment in a length test or first meeting is determined, and a required final gate can be included as a success. Multiplying by $\theta^j$ gives at most $\exp(O_A(k))$. This observation also bounds the exceptional part of (6) when one simply keeps the upper bound for the positive tests. After summing lengths and the preliminary gap range the errors can be made $O(k^3m e^{-10k})$ for pairs and $O(e^{-10k})$ for singles. These estimates use (2) and (3) to sum the words, so there is no factor counting all the possible large primes.

## 4. The weighted gap estimate

In the main term of (8), ranks of completed gates have the product weights
$$
 \Pr(G=g)=\theta(1-\theta)^{g-1},\qquad g=1,2,\ldots .
$$
This is used as a summation formula for records. It is **not** an independent-field hypothesis for the integers. If a firing site is reached after $t$ small moves then by (6)
$$
 |t-g/\gamma|\le 1+m/D^3.
$$
For two lists let $G_1',G_2'$ denote the sums of their respective ranks. The difference between the two final landings, in ordinary distance, is therefore
$$
 h-h_* -6(G_2'-G_1')/\gamma+O(M+k+km/D^3).
$$
The error is $o(m)$. If this difference in absolute value is $d$, the final descent needed for first contact requires at least $\gamma d/6-\gamma m/D^3$ eligible failures. Its factor in (8) is bounded by
$$
 C\exp\left(-c\,|h-h_*-6(G_2'-G_1')/\gamma|/m\right).
$$
The center here is independent of both marks and of all the revealed small residues. Even if ranks cease to be feasible at other gaps, the same envelope applies there with zero contribution for that record. Its lattice sum is $O(m)$. Sum now over rank lists of total weight at most 1 for each pair of lengths. Sum over distinct words using (3) and over optional window letters using (2). With $(k+1)^2$ choices of jump counts this gives the desired gap mass
$$
 V\ll (k+1)^2m . \tag{9}
$$
The preliminary $O(km)$ bound per pair of lengths would lose a factor $k$. The last incomplete run and the integer rank description are both needed for (9).

## 5. Single-start losses

Except for the errors just estimated, the same rank weights allow upper bounds by independent geometric ranks and the large-letter weights by independent $\nu_b$. For a stopping record that ends with required failures, the last factor $(1-\theta)^N$ is the probability that the next independent rank exceeds the number of remaining eligible trials. We spell out the bounds so the stopping conventions matter.

* At $S$ small moves with $j\le k$ jumps, (6) gives at least $\gamma S-O((k+1)\gamma m/D^3)$ eligible trials, including the successes. The sum of the first $j+1$ independent ranks must exceed this lower bound. Since $\mathbb E e^{\theta G/2}$ is bounded uniformly as $\theta\to0$, taking $A$ large makes the probability $O(e^{-c k})$, even after summing $j$. For fewer than $a k m$ small moves on completion the first $k$ ranks sum to at most $\gamma(a k m+k)+O(k\gamma m/D^3)$. Its probability is $O(e^{-c k})$ for small $a$, by $\mathbb E e^{-\theta G}\to 1/2$. For an extra jump use $k+1$ in the upper test, and retain the lower test for the first $k$.
* A miss costs $\ll (k+1)(\log b/\log Z)^2=O(k D^{-3/2})=o(1)$ by (3). Self-repeat has already been discarded. For $\nu_b$ use the full law through infinity, whose tail above $v\ge b$ is $\prod_{b<l\le v}(1-2/l)\asymp(\log b/\log v)^2$. Truncate the variable $\log p$ from above at $\log Z$. Its mean is $O(\log b)$ and its second moment is $O((\log b)^2\log D)$, by integrating the tail. Choose $\eta$ small so that the mean sum is below $\lambda L/2$. The independent probability of crossing $\lambda L$ is $O(k\log D/D^2)=o(1)$ by Chebyshev. The bound applies to the sum of first-crossing prefix weights, since they are disjoint events for the independent letters. We discard the other restrictions for this upper bound. The constant in (3) applies to each whole prefix, not once per jump.
* The probability that the first $k$ labels all lie below $b^{\sqrt k/f}$ is $\ll \exp(-c f^2)$ by the same tail law. This cutoff is below $Z$ for large $D$. This assertion concerns the largest label only and does not place any lower bound on each individual jump beyond $b$.

The choices of $A,a$ are absolute and precede the accuracy constants in (8) and [transfer](transfer.md). That proof then permits fixed $\lambda$ and $\eta$ small enough for all these estimates. Thus single failures cost $o(1)$ after conditioning on the marks, with unsuccessful windows not needed for the protected integer cohort.

## 6. Passing to the cuts

The [transfer proof](transfer.md) applies to the stopped records just counted, including the failures at the non-gate sites. The total single loss on the slab is $o(X/L^2)$, and (9) costs $O(X k^2 m/L^4)$ pairs. Cut averaging from [setup §2](setup.md) gives (5). The number of sites in the retained path is the small moves plus $k+1$. The extra tested jump rules out a true landing at its end. Taking an independent subset of the intersection graph of size at least $n^2/(n+2A(k))$ proves the last assertions. $\square$

The same prefixes can be used with the two distance caps, now in the changed graph. Their total displacement is at most $6S+(k+1)(Z+1)=X^{o(1)}$, far below either cap. If using the first deletion rule one can remove from the disjoint subfamily at most one path per deleted edge source. There is no estimate here for the continuation all the way to either cap.
