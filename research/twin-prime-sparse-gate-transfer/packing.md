# A larger collision allowance on the full legal graph

These are paper deductions. They include one new sufficient inequality for the original legal moves, one for the scanning rule, and a quantitative limit on what the present proofs establish. All starts can be the same actual window exits. All budgets below are explicit changes to the truncation, not renamings of the old $C_1$ or $C_2$.

## 1. Audit of the parent and an endpoint estimate

Write $N=w/L^2$. On the positive proportion of good cuts in use, $n\asymp N$ after the indicated selections. For any fixed finite list of cutoffs $2\ll T\le w$ we can simultaneously use
$$
 \#\{e:q(e)\ge T\}\ll w/(\log T)^2,\qquad
 \sum_{e:q(e)\le T}d(q(e))\ll wT/(\log T)^3. \tag{19}
$$
These bounds concern all legal edges from $I$, even from stop sites. On a slab fix $q$ and the hit sign. Remaining progression length is $\gg X/q$, and the upper sieve through $q^c$ at level $X^{1/10}$ gives $O(X/(q\log^2q))$, since $q\le w$ and $c$ is small. Sum dyadically using Chebyshev and count cuts. For the boundary count a legal edge can cross only $O(d(q))$ cuts. The length estimate at $w$ divided by the number of cuts gives $|B_0|\ll w/L^3$. These are simultaneous upper estimates by Markov with sufficiently large fixed multiples. The lower supply and uniform protections are those of [round 3](../openai-tensor-arithmetic-core-round3/CORE_CHALLENGE.md) and [the previous audit](../twin-prime-paired-congruences/audit.md). In particular the number of screened starts remains of order $N$ after the $o(N)$ losses here.

In [the parent packing proof](../twin-prime-paired-congruences/packing.md) one must pay separately for deletion stops and paths that actually exhaust the distance. A disjoint path of the second kind spends at least the cap in total selected length. For a cap $w e^{-\tau}$ with $\tau=o(L)$ this costs $O(N/L)$ paths by (19), and labels exceeding the cap cost $O(N(1+\tau)/L)$ by summing the single-edge estimate in the top dyadic boxes. For $\tau=L^{1/3}$ the old high-pair estimate from the two short-progression parameters is $O(N/\tau^2)$: one sums $(i+j)^{-4}$ over $i,j\ge\lfloor\tau\rfloor$. For $\tau=H$ and all contacts counted there is no high-pair loss. This verifies the scales $N L^{-2/3}$ and $N H/L$ used there. The caps plus one allowed overshoot are too small to reach $B_0$. At a first physical contact the distinct incoming symbols are forced by strict descent. A later visit to an earlier segment of another path is included. The graph argument in §3 below also verifies the degree step of that proof.

[Theorem C](arrivals.md) bounds the high-pair term at $Q_1$ by $O(N/L)$ **without cutting off the top boxes**. Thus one can even keep a distance formulation: take the cap $w/4$, stop before a label exceeding it, or upon reaching the cumulative cap, or at an original stop. Total motion from $E$ is at most $w/2+1$. The losses for top edges, distance exhaustion and all different-source high pairs are each $O(N/L)$. The new first-contact functional below also allows *no* cap.

## 2. Which contacts need to be counted

Use a common deterministic legal policy, or any distributions on legal paths from the starts. For an unordered pair of paths consider only their highest common vertex, if it exists. All vertices, even the last, are included. The two entries there are distinct. For the following two tests a start is an initial symbol.

1. Ignore a contact with two incoming physical labels $\ge Q_1=\exp(L^{3/4})$. A high arrival into a start is already impossible by protection.
2. For each path at contact look back to its **last** arrival with label $\ge b$, using its start if none exists. Call this position the anchor and compute the descent from it to contact. Ignore a contact when **both** descents are at most $s_b=\lfloor L/D^4\rfloor$.

Only the other first contacts are charged. One may omit test 2 and count more pairs. The two tests use their own thresholds, $Q_1<b$. Let $C_{\rm rem}$ be the number of charged unordered pairs, or their expected number under any joint law on the paths. A law supported on the prescribed stopping convention is enough. For independent sampling, one may upper bound each probability by the smaller of 1 and the sum over sites of the products of the two single-path entry probabilities satisfying the charging tests, excluding same-source entries. In that expression one keeps the anchor age as an attribute of an entry, with contact and capacity always at the actual vertex. For a deterministic policy no independence is needed.

A further simplification uses [Theorem A](legal.md). Measure cumulative distance from the start by charging $d(q)$ for $q\le b$ and zero otherwise. A pair with **both** such charges at most $W$ at first contact does not exist for the selected cohort. Thus in every remaining term at least one path has exceeded $W$, at least one has descended more than $s_b$ since its last anchor, and at least one incoming symbol is not a high physical entry. These three witnesses need not belong to the same path.

## 3. Packing theorem

In addition to the original stops, one may stop at the first of the following events, individually or in combination, with the landing included:

* $\lceil L^3\rceil$ physical moves,
* $\lceil D^2 L\rceil$ moves with $q\ge b$,
* cumulative displacement from labels $q<b$ at least $bD^3$.

One may also use the $w/4$ convention of §1, or simply run to the original stops. Use $Z_{\rm true}$ for the maximum number of physically disjoint paths reaching true terminals with the chosen convention. Then
$$
 \boxed{\quad Z_{\rm true}\ \ge\ \frac{n^2}{n+2C_{\rm rem}}-O(n/L) .\quad} \tag{20}
$$
In particular $C_{\rm rem}=o(nL)$ on unbounded such cuts would suffice for infinitely many twin primes. The allowance in (20) involves neither the $L^{1/3}$-band loss nor the $H$-band loss. The paths and exclusions must be those of this statement. The old paths could stop sooner, so (20) does not relax the right side of an estimate for the unmodified $C_1$.

**Proof.** Flag both edges of every possible different-source high pair from test 1. For test 2 flag both edges for every pair of different-source arrivals of labels $\ge b$ whose targets have distance at most $s_b$. Flag both symbols also in the corresponding start/arrival pairs. Different starts are separated by more than $s_b$. By (13) and (18) of [arrivals.md](arrivals.md), the number of flagged symbols is
$$
 \ll \frac{w}{(\log Q_1)^4}
       +\frac{w(1+s_b)}{(\log b)^4}
       +\frac{n s_b}{m}\ll n/L .
$$
For the second term sum over the offsets on the slab **before** applying Markov. The flags depend only on actual vertices, starts and edges. At an ignored first contact the two indicated anchors in test 2 are within $s_b$ of each other by descent. If both are physical edges their sources are different, since a common source would have been a higher common vertex. So each ignored first meeting uses a flagged symbol on each path, at or before that meeting.

Join starts when their paths have a charged first meeting. A uniformly random ordering keeps an independent set by retaining a vertex preceding all its neighbors. The expected size for a realization with degrees $d_i$ is $\sum_i(1+d_i)^{-1}$. Jensen or Cauchy–Schwarz, also over any sampling of the paths, gives some realization and subset of size at least $n^2/(n+2C_{\rm rem})$.

In this subset remove every path using a flag. There are at most as many such paths as flags. Indeed assign each its **first** flag. Two equal assigned initial symbols are impossible. Two paths assigned the same physical edge share its source before traversing it. Their highest common vertex is at or above this source. It cannot be charged in the independent set, and if ignored it would require an earlier flag on each, a contradiction. Thus the assignment is injective. All remaining paths are vertex-disjoint. This is why one can ignore the indicated contacts without first modifying the policy to stop on flags.

At most $|B_0|$ paths finish on the boundary. Among the other non-true endings, the three optional budgets cost respectively
$$
 O(w/L^3),\qquad O\left(\frac{w}{m D^2 L}\right),\qquad
 O\left(\frac{wb}{(\log b)^3 bD^3}\right),
$$
each $O(n/L)$ by physical disjointness and (19). The optional cap costs the amount shown in §1. This proves (20). $\square$

For a stochastic memoryless policy the incoming quadratic expression on singletons with every different-entry pair containing a label below $Q_1$ or an initial symbol included is also an upper bound for the charged-pair expectation under independent draws. This follows by the union bound and the same-start nonnegative terms, exactly as in [the parent](../twin-prime-paired-congruences/packing.md). There is no need to know the distribution of pairs after their first encounter.

## 4. From the scan estimate to a finite remaining problem

Here use [Theorem B](scan.md), which changes the small motions. At a cut let
$$
 G_b=\#\{v\in I:p(v)>b\}.
$$
The fixed-dimensional fundamental lemma at level $w^{1/2}$ on this very interval gives, uniformly in the cut,
$$
 G_b=(1+o(1)) |I|\prod_{5\le p\le b}(1-2/p)\asymp N D^2 . \tag{21}
$$
Indeed the ratio of logarithms tends to infinity, and rounding is $O(w^{1/2}(1+\log w))$. For $t$ gate jumps let $A(t)$ count all intersecting pairs of the truncated scan paths. The same independent-set proof, now without flags, gives the **exact finite test**
$$
 Z_{\rm true}^{\rm scan}(t)
 \ \ge\ \frac{n^2}{n+2 A(t)}-|B_0|-\left\lfloor G_b/t\right\rfloor . \tag{22}
$$
Each disjoint completed path uses $t$ distinct gate sources. Thus $t=D^2 g$ rounded up with $1\ll g\le L$, $g\to\infty$, and $A(t)=o(ng)$ would suffice. Under complete absorption (22) instead forces
$$
 A(t)\ge \tfrac12\left(\frac{n^2}{|B_0|+\lfloor G_b/t\rfloor}-n\right)\gg ng
$$
when the denominator is positive. With denominator zero absorption is impossible. The choices $g=D$ and $t=\lceil D^3\rceil$ give a concrete residual sufficient bound $A(t)=o(nD)$.

A second finite test avoids even the growing $g$. Fix $t_*=\lceil 4G_b/n\rceil$. If $A(t_*)\le n$ on unbounded selected cuts then the first term in (22) is at least $n/3$, the last is at most $n/4$, and $|B_0|=o(n)$. This would give $\gg n$ distinct twin centers. Here $t_*\asymp D^2$. Replacing $4$ by any larger fixed constant allows the corresponding linear bound via the same inequality. This target need not be necessary for the infinitude assertion.

**What remains even after the separation theorem.** We have $A(k)=O(n k^2/D^2)$ up to $k=\lfloor\eta D\rfloor$, at which $A(k)=O(n)$. But (21) gives $G_b/k\asymp nD$. In fact all these paths complete and have no true endpoint. For the specific $t_*$, continuing the $k$-jump paths would require controlling
$$
 A(t_*)-A(k)
 =\sum_{i<j}\mathbf1\{\text{meet by }t_*\text{ but not by }k\}.
$$
The difference includes a late path reaching an **early** segment of another. A formal extrapolation of the quadratic estimate even to $D^2$ jumps would give only $O(nD^2)$. A capped CRT enumeration alone also has a specific obstruction. A word of $t_*$ distinct labels $>b$ has pin product $>b^{t_*}=X^{\Omega(D)}$. Even for repeated labels, an arm with $t_*$ jumps and product of **distinct** pins $\le X^\lambda$ uses at most $\lambda D$ distinct labels. This is a limit of the current termwise rounding argument. It is not an impossibility theorem for cancellations among moduli.

## 5. A restart which does not charge late visits to earlier portions

One can avoid the mixed early/late terms **for a different sufficient test**. Take the $\gg N$ disjoint paths given by [Theorem B](scan.md), and use as new starts the firing sites of their $k$-th jumps. These are distinct actual $b$-gates. They are inside the original strip and are non-stops. Forget the approach paths entirely. From this point one can use the original legal moves, including the original smallest labels. Formula (20) applies with tests 1 and 2 to these new starts, after including the following extra flags. The budget-$W$ exclusion of Theorem A is not asserted for the new starts.

At distinct sites within $s_b$ the number of pairs of $b$-gates on the slab is $\ll X s_b/m^2$. For a fixed nonzero offset $h$ apply the two-center upper sieve and sum $F(h)$ over $0<|h|\le s_b$, $6\mid h$. This sum is $O(s_b)$: dominate by the product of the three single-integer factors at $h,h-2,h+2$, apply Hölder and expand each cubed factor in squarefree divisors, whose mean is bounded by $\prod_l(1+O(l^{-2}))$. The number of pairs of a $b$-gate and a near arrival of label $\ge b$ is also $\ll X(1+s_b)/m^2$. For each offset and prime $q$ pin the source of the arrival and sieve the two distinct centers to $b^c$ and $q^c$ respectively, gaining $\ll X F(d(q)+h)/(q m\log^2 q)$ with a choice of sign of $h$. Sum by the prime mean. The same estimate at zero offset with $q\ge Q_1$ costs $\ll X/(m(\log Q_1)^2)$, still $O(X/L^3)$ since $D^2\le H$. These bounds are over **all** gates and require no distribution assertion about the adaptively reached ones.

Flag both symbols in these pairs and retain the high/high flags of §3. By cut averaging the extra flags cost $O(n/L)$. This pays also for a high first arrival into a new start if it is to be ignored. The proof of (20) is unchanged. No statement about extending a single common legal policy back through the scanning portions is required. The alternative of keeping the same scanning rule from the new starts permits (22) directly. The restart works because the new paths have independent budgets and a freshly justified supply of distinct physical starts. It gives no inequality deleting the mixed terms from the old $A(t)$.
