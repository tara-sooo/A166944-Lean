# A larger admissible collision cost at the original horizon

13 December 2026 JST. Paper deduction from the exact round-3 graph. The comparison below gives a weaker sufficient inequality at the **same** time and for the **same** functional. It does not give the required arithmetic upper estimate.

## 1. Counting intersecting pairs instead of charging every merge

Use the original protected exits, deletion set, blocks, truncation and notation from [CORE_CHALLENGE.md](../openai-tensor-arithmetic-core-round3/CORE_CHALLENGE.md). Let $D$ be the exceptional edge set, and let $W$ be the actual number of vertices in $I$ with $p(v)>\sqrt U$. For $t=\lceil L^2\rceil$, put
$$
B_t=|D|+\lfloor W/t\rfloor.
$$
No truncated path can reach the boundary for sufficiently large $w$. Let $N_{\rm true}$ be the maximum number of physically vertex-disjoint truncated paths from different exits ending at true terminals. For any prescribed common memoryless probabilities $\pi$ of round 3, we have
$$
\boxed{\displaystyle
 N_{\rm true}\ \ge\ \frac{n^2}{n+2C_M(t;\pi)}-B_t.} \tag{13}
$$
In particular this conclusion implies a shared deterministic policy witnessing the corresponding number of distinct true endpoints. This follows by declaring the chosen edges on the disjoint paths and extending arbitrarily elsewhere.

In fact there is a sharper, source-sensitive bound. Independently for each start $i$, take a random path supported on legal paths subject to the same stopping rules. Each distribution may depend on the start and its entire history. For the original policy, take precisely its one-path distribution. Since a path never revisits a site, the marginal edge-use probabilities $f_{i,e}$ are unchanged from those in the shared policy. The independent sampling in this proof is a device for finding a disjoint subfamily.

For a block $b$, let $\mathcal I_b$ consist of the possible incoming physical cross edges and, if present, one initial symbol for its starting exit. Set $u_{i,e}=f_{i,e}$ for a physical edge, and $u_{i,e}=\mathbf1_{\{i\text{ is this exit}\}}$ for an initial symbol. Write $e\sim f$ for **distinct** symbols into this block, at least one a medium edge, excluding two physical edges with the same source. For $i\ne j$ put
$$
c_{ij}=\min\left(1,\ \sum_b\sum_{(e,f):\,e\sim f} u_{i,e}u_{j,f}\right),
\qquad c_i=\sum_{j\ne i}c_{ij}.
$$
The inner sum uses ordered pairs. These are explicit expressions in single-path marginals. The more precise bound is
$$
N_{\rm true}\ \ge\ \sum_i\frac{1}{1+c_i}-B_t. \tag{14}
$$

**Proof.** Make a simple graph on the starts, joining two if their sampled paths ever visit a common block. For adjacent starts choose their highest common block. At this first encounter the two entry symbols are distinct. Equal physical edges, or different edges from the same source, would imply a higher common source block. Two initial symbols are impossible. An initial symbol and a high arrival are excluded by protection. Two high arrivals from different physical sources are excluded by cleaning. Thus the entries are a pair $e\sim f$. By independence of the two sampled paths and the union bound the adjacency probability is at most $c_{ij}$. This argument uses neither independence of the paths of a realized shared policy nor any history-dependent capacity.

We use the classical Caro–Wei degree bound and its average-degree consequence (see [M. Hoschek, *Independence and k-Independence in Graphs in Terms of Degrees*, Theorems 2.4–2.5](https://publications.rwth-aachen.de/record/465864/files/465864.pdf#page=12)). Here is the full argument. In any realization, order the starts uniformly at random and keep each start preceding all its neighbors. The kept vertices form an independent set and conditional expected size is $\sum_i1/(1+\deg(i))$. By convexity, the unconditional expected size is at least $\sum_i1/(1+c_i)$. Some realization therefore has at least this many block-disjoint paths. Among these at most $|D|$ stop before a selected exceptional edge, and at most $\lfloor W/t\rfloor$ use $t$ distinct medium movers each. This proves (14).

Finally
$$
 \sum_{i<j}c_{ij}\le
 \sum_b\left[s_b\mu_b+\mu_b\lambda_b+
              \tfrac12(\mu_b^2-S_b)\right]=C_M(t;\pi).
$$
Indeed one may remove clipping and same-source exclusions, then include same-start terms in the nonnegative products for different symbols. The single-path marginals are those of $\pi$ when comparing with the original functional. Apply Cauchy–Schwarz to the positive denominators in (14) to obtain (13). $\square$

An equivalent proof of the aggregate bound counts unordered intersecting pairs in the shared policy itself, using the independent decision prefixes up to first common block. The independent-set argument works even if paths intersect at different elapsed times. Counting connected components alone would miss this strengthening.

## 2. Consequences for the original target

On the round-3 good cuts,
$$
 \frac{B_t}{n}\ll
 \frac{P}{H^2}+\frac{H}{\sqrt L}+\frac1{(\log U)^2}
 \ll \frac1{(\log U)^2}.
$$
Here $P=H^{o(1)}$ and $U$ is as in round 3. Hence each of the following would be enough on unbounded good cuts.

* $C_M(t;\pi)=O(n)$ gives $\gg n$ distinct true endpoints, without requiring the implied constant to be below 1.
* More generally $C_M(t;\pi)=o(n(\log U)^2)$ suffices. One may use $\sum_{i<j}c_{ij}$ in place of $C_M$.
* Even that global bound can be dispensed with if the sum in (14) exceeds $B_t$. A large cost concentrated on a small subset need not affect the rest very much.

Under complete absorption, $B_t>0$ and **every** policy obeys
$$
 C_M(t;\pi)\ge\sum_{i<j}c_{ij}
 \ge \frac12\left(\frac{n^2}{B_t}-n\right)
 \gg n(\log U)^2. \tag{15}
$$
In fact the same lower bound holds for the expected number of intersecting pairs in the independent sampling, by the degree argument. Thus absorption forces a superlinear number of pair contacts. It is not a corresponding improvement for the unweighted excess $M_t$.

For a finite calculation without any asymptotic constants the sufficient strict inequality is $n^2>(n+2 C_M)B_t$ whenever no boundary is reachable. If that locality condition is not checked one must add an upper bound on disjoint boundary endings to $B_t$, for instance $K$. The practical examples do not certify the asymptotic target.

## 3. A separate distance truncation allowing a polynomial cost ratio

Here we deliberately change the truncation and the large-label threshold. The conclusions below do **not** assert a larger admissible ratio for the unmodified $C_M$ than in §2. They keep the original stops and physical graph. Take singleton blocks (width 6), let
$$
 \tau=L^{1/3},\qquad d_0=w e^{-\tau},\qquad Q_1=\exp(L^{3/4}).
$$
Call labels $\ge Q_1$ high. Call every smaller edge medium. The original protection still forbids high ingress to the starts. Stop at an original stop, before a selected label $>d_0$, before any edge deleted in the next paragraph, or immediately upon descending a cumulative distance $\ge d_0$ from the start. There is no time counter. A path travels at most $2d_0+1=o(w)$, so a boundary stop cannot be reached.

Delete both participating edges in each pair of high arrivals to the same site from **different** sources with labels at most $d_0$. Write $\mathcal D_1$ for these and the labels $>d_0$ in $I$. No removal of high-through pairs is needed. On a positive proportion of the same good cuts,
$$
 |\mathcal D_1|\ll n L^{-2/3},\qquad
 \sum_{e\ {\rm legal\ in}\ I,\ q(e)\le d_0}d(q(e))\ll n d_0/L. \tag{16}
$$
The sum also includes legal edges omitted by the stopping rule.

**Proof of (16).** Count first on a macroscopic slab as in the [audit](audit.md). The single-label estimate $O(X/(q\log^2q))$ gives $O(X\tau/L^3)$ top edges and $O(Xd_0/L^3)$ total length below the cap. Indeed $\log d_0\asymp L$, and there are $O(1+\tau)$ dyadic intervals in the top band.

For the collision pairs the primes $q,r$ are distinct, the two centers differ by $A=d(r)-d(q)\ne0$, and the pins cost a factor $1/(qr)$. When $\min(q,r)\le X^{1/4}$ the polynomial-level two-center upper sieve followed by the prime mean gives
$$
 \ll X\left(\sum_{q\ge Q_1}\frac1{q\log^2q}\right)^2
 \ll X/L^3.
$$
The summation is over primes. For the other pairs keep track of the available progression length in each box. Partition by $m\le\log(w/q)<m+1$ and $k\le\log(w/r)<k+1$. Then $m,k\ge\lfloor\tau\rfloor$, $\log q,\log r\asymp L$ and $X/(qr)\gg e^{m+k}$. Use level $e^{(m+k)/2}$ and cutoff $e^{c_3(m+k)}$ at both centers, with fixed $c_3>0$ sufficiently small. This cutoff is below both $\sqrt q,\sqrt r$, and the rounding cost is absorbed by the main upper bound. The cost per pair is
$$
 \ll X F(A)/(qr(m+k)^4).
$$
The uniform prime mean for $F$ over one box costs $O(1/L)$ in harmonic weight, and so does the other prime sum without $F$. An interval of ratio $e$ is covered by boundedly many dyadic intervals. Thus the total is
$$
 \ll \frac{X}{L^2}\sum_{m,k\ge\lfloor\tau\rfloor}(m+k)^{-4}
 \ll \frac{X}{L^2\tau^2}.
$$
A single worst-case sieve level would lose this improvement. Cut averaging and Markov at sufficiently large fixed multiples give (16), since $\tau/L=\tau^{-2}=L^{-2/3}$. $\square$

Let $C_1$ denote the same incoming quadratic expression for this distance truncation, with the new high labels and singleton blocks. The degree proof now subtracts $|\mathcal D_1|$ and the total length in (16) divided by $d_0$, since the selected disjoint paths finishing by distance consume at least that much actual edge length each. Consequently
$$
 N_{\rm true}^{(1)}\ \ge\ \frac{n^2}{n+2C_1}-O(nL^{-2/3}).
$$
A bound $C_1=o(nL^{2/3})$ would suffice. Under absorption the clipped pair sum for these paths must be $\gg nL^{2/3}$. The movement allowance may include many more than $L^2$ medium moves, so this is a different tradeoff.

## 4. If all physical arrivals are counted

One can retain all labels up to $d_2=w/L$ and stop just before larger ones, at the first cumulative descent $\ge d_2$, or at an original stop. In this variant every edge is counted as medium for the collision expression, with singleton blocks. There are no high edges or pair deletions. The same single-label estimates give on good cuts $O(n H/L)$ top edges and $O(n d_2/L)$ total length below the cap. The identical argument makes $C_2=o(n L/H)$ sufficient, where $C_2$ includes **all** incoming pairs with distinct edges. As in §1 one may clip by start pair and exclude same-source pairs. This variant has a larger collision functional and a different stopping rule, so its numerical allowance cannot be used for $C_M$ at the original horizon.

None of (13)–(16) provides an arithmetic upper bound for those long-run collisions. In particular the zero-cost prefixes in [Proposition 1](proof.md) end too soon to substitute in (13).
