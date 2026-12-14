# Common setup and estimates on paper

14 December 2026 JST. The parent is [db6f763](https://github.com/tara-sooo/A166944-Lean/commit/db6f763dd886e31321479cb3e1931cce9430ad50). The two theorems in [legal.md](legal.md) and [scan.md](scan.md) are about actual integers. The independent residues below are an intermediate averaging device. [Transfer](transfer.md) is part of both proofs.

## 1. Starts, stops and scale

We use the protected marks of [round 3](../openai-tensor-arithmetic-core-round3/CORE_CHALLENGE.md), with the [parent audit](../twin-prime-paired-congruences/audit.md) and [distance estimates](../twin-prime-paired-congruences/packing.md). In particular

$$
X=6\lfloor w^2/48\rfloor,\quad L=\log X,\quad H=\log L,\qquad
I=(J,J+3w]\cap6\mathbb Z,\quad X/4\le J\le X/3,\quad 6\mid J .
$$

Write $p(v)$ for the least prime factor of $v^2-1$, $e(q)=\pm1$ according as $q\equiv\pm1\bmod 6$, and $d(q)=q-e(q)$. The legal steps subtract $d(q)$ for primes $q\mid v^2-1$ with $q\le\min(w,p(v)^2)$. The stops are a source with any legal crossing to $\le J$ (set $B_0$) and a site with $p(v)>w$ (true). In the latter case $1<v\pm1<w^2$ so both neighbors are prime. Every non-stop has at least the least-factor move.

On a positive proportion of cuts we have $|B_0|\ll w/L^3$ and $\asymp w/L^2$ protected origins $x$ in $J+[2w,3w]$. Take the lower mark $q\mid x-1$, $X^{3\delta}\le q\le X^{4\delta}$, $p(x)\ge X^{3\delta}$, with fixed sufficiently small $\delta$. We only discard marks. In particular the additional upper mark of round 3 may be retained. Put $a=x-d(q)$. Follow least factors in the window $[a-R,a]$ with $R\asymp LH$ as in round 3, and denote the first site strictly below it by $E$. Here and below we use $E$ also for the family of these starts. The windows have landing gaps $>2R$. Every window decision has label below $Q=\exp(\sqrt L\,H)$ and there is no incoming legal label $\ge Q$ to a start. Let $n_0$ be the initial number of starts. Implicit constants may depend on the fixed choice of marks and cuts.

The size bounds we use for cuts, and their simultaneous selection, are reviewed in [packing.md](packing.md). We do not assume uniform distribution of these selected starts.

Fix any function $D\to\infty$ with $D\le\sqrt H$ and put

$$
 b=X^{1/D},\qquad m=(\log b)^2=L^2/D^2,\qquad Z=X^{D^{-1/4}},
 \qquad Z_0=\exp(L^{0.55}),\qquad M=LH^2,\quad P_*=L^3 .
$$

All variables used as prime bounds can be real. In particular $R=o(M)$, $M=o(m)$, $Q<Z_0<b^{1/3}$ and $Z<X^{3\delta}$ eventually. All offsets between landings, tests or endpoints below are bounded by $\Delta=100(D+1)^2 Z=X^{o(1)}$ when investigating a contact. For single paths this bound is relative to their own landing. At a failed search the new move is not taken. Hence all tested sites are still above $J+(2-o(1))w$ and far from every mark center under consideration. These size statements apply only to the indicated prefixes.

## 2. How the averaging will be used

Work first in a fixed macroscopic slab containing all origin strips, using the first $a$ as variable. There are $s=1$ or $2$ origins $x_i=a+h_i+d(q_i)$ with $h_1=0$ and, for a pair, $h_2=h$, $2R<|h|\le\Delta$, $6\mid h$. Distinct actual origins have distinct marks in this range of gaps. Otherwise $q\mid h$ with $0<|h|<q$. All centers $x_i$ must be distinct.

In the residue model substitute independent uniform residues $\xi_l\bmod l$ for $a$ at primes $5\le l\le Z$, using the **same** residue at all sites. A hit at offset $u$ means $\xi_l+u\equiv\pm1\bmod l$. Condition on $\mathcal R$, no hits at the mark centers through $Z$. For a single center its probability is $\asymp(\log Z)^{-2}$. For two centers it is
$$
 \ll (\log Z)^{-4} F(h+d(q_2)-d(q_1)),\quad
 F(A)=\prod_{\substack{l\ge5\ {\rm prime}\\l\mid A(A-2)(A+2)}}(1+C/l)
$$
for a sufficiently large absolute $C$. Indeed distinct forbidden classes give the separate factors up to $1+O(1/l^2)$, and coincidences divide the displayed nonzero product. The [prime mean estimate](../twin-prime-paired-congruences/audit.md) gives
$$
 \sum_{q_1,q_2}\frac{F(h+d(q_2)-d(q_1))}{q_1 q_2}\ll_\delta 1 \tag{1}
$$
uniformly for each fixed $h$, omitting zero arguments. Split by $e(q_i)$ and use the mean on dyadic intervals in $q_2$, then sum the harmonic weights of $q_1$. The single-mark sum $\sum_q1/q$ is bounded as well.

We give upper estimates conditional on $\mathcal R$ that are **envelopes independent of the marks**, including the allowed set of gaps. By [transfer](transfer.md), after summing marks each single bound $u$ costs $\ll Xu/L^2$ and each two-arm bound of total gap mass $V$ costs $\ll XV/L^4$, plus $O(X^{1/2})$ in total rounding. In particular one needs $V=o(L^2)$ to discard both ends of every such pair at cost $o(n_0)$ on good cuts. Each configuration occurs on $O(w)$ cuts out of $\asymp X$. Thus the assertion follows by Markov, simultaneously for finitely many estimates, taking sufficiently large multiples on a positive proportion of cuts. For a bound tending to zero the exceptional fraction can also be taken to tend to zero by using a slowly increasing multiple. We use fixed multiples when retaining the order of a bound.

## 3. Accounting for the two original windows

In the model only, reveal all primes through $M$ after conditioning on $\mathcal R$. Each walk from a landing either exits using just this field or reaches a first site with no hit through $M$. At the latter site a first hit $r>M$ exits the window immediately. We count only successful windows through $Z_0$, which include all actually protected ones. Denote the optional such letter by $r_i$, using $\rho_i=d(r_i)$ if present and $\rho_i=0$ otherwise. The exit has offset
$$
 h_i-\rho_i-u_i,\qquad 0\le u_i\le R+M+1\le 2M .
$$
For fixed types of windows and given coincidences of the $r_i$, the conditional upper weight is
$$
 O(1)\prod_{r\in\{r_i\ {\rm present}\}} \nu_M(r),\qquad
 \nu_A(p)=\frac2p\prod_{A<l<p}(1-2/l),\quad p>A, \tag{2}
$$
where all indices in these products and sums are prime. The total mass of $\nu_A$ on any initial range is at most 1 by telescoping. If a letter is used twice, pay once. To see (2), expose the (at most two) scans at sites with no hit through $M$ in order. At a new positive prime the excluded classes from the mark centers and prior negatives inflate $2/p$ by $1+O(1/p)$. Negative tests cost at most $1-2/l$ except at pins or an overlap of classes. An overlap for distinct lattice sites $u,v$ forces $l\mid(u-v)(u-v-2)(u-v+2)$. All three factors are nonzero. For each pair the sum of $1/l$ over such primes $l>A$ is $O(L/A)$ by counting divisors of size at least 2. The windows are disjoint. A skipped positive pin costs at most $(1-2/l)^{-1}$. This proves (2) even when a pin forces failure of some proposed history. Upon fixing the window history the remaining residues still factor over primes with exactly the prescribed pins and exclusions.

The distinction between $M$ here and the smaller CRT exposure in [transfer](transfer.md) is essential.

## 4. Large letters and coincidences

For distinct decision sites with no hit through $b$, suppose we ask for specified least labels $p>b$ through $Z$, with no repetition in the two lists combined. Conditional on the field through $b$, the windows and $\mathcal R$, the probability is at most
$$
 (1+o(1))\prod_p \nu_b(p) . \tag{3}
$$
The proof of (2) now costs $\exp(O((D+1)^2 L/b))=1+o(1)$ in total for $O(D)$ letters. The same proof bounds a final miss through $Z$ by an additional $O((\log b/\log Z)^2)$ by Mertens' theorem. These estimates hold for fixed consistent histories. One may expose the tests successively. There is no assertion of independence after a meeting.

Here is a useful simplification of the [paired congruence argument](../twin-prime-paired-congruences/proof.md). Use a word of steps with labels $>b$ in each arm and group all intervening smaller distances into multiples of 6. Suppose each arm has $O(D)$ letters, total other displacement after exit at most $L^3$, and final separation at most $L^3$. Constants in these polynomial bounds are immaterial.

* Before the **first** self-repetition of $p$ the intervening large letters are different from $p$. If $S$ is the sum of their displacements and $u$ the intervening small distance, then $p\mid S+u-e(p)-\sigma$, $\sigma\in\{0,\pm2\}$. The integer is odd. For fixed other letters and low distances this leaves $O(L)$ possible primes.
* In the two-arm count first exclude self-repetition. For a common $p$, the equation for the final gap contains **no** $d(p)$, since it occurs once on each side. For fixed other letters, window labels and low offsets it leaves $O(L^3)$ gaps $h$ independent of $p$. The difference $A$ of the two firing sites for $p$ now uses only the prefixes **before** those letters. It does not depend on $p$. With distinct firing sites, $A$ is a nonzero multiple of 6. Thus $p\mid A-\sigma$ leaves $O(L)$ choices. Other common letters can have completely arbitrary order. This uses only one distinguished common prime.
* A repeated label is charged just once per distinct prime at cost $\le 3/p$ by keeping one hit and dropping all other tests above $b$ except those at the marks. The distinguished prime therefore contributes $O(L/b)$. After the $O(1)$-mass window sum, all identifications, low offsets, gaps, lengths, signs and remaining prime sums together cost at most $\exp(O((D+1)H))$, using $\sum_{b<p\le Z}3/p=O(H)$. The total is $b^{-1+o(1)}$ even in the gap sum. This estimate is for prefixes ending at the repeat or at the first close encounter as appropriate. For self-repetition we only need the single-arm count.

The large threshold is what permits this crude enumeration. The same proof with $b$ only a small power of $L$ does not give this saving. When bounding a first encounter, choose the pair of endpoints minimizing the sum of their step indices. Every earlier pair of firing sites is distinct. An endpoint itself need not be tested.
