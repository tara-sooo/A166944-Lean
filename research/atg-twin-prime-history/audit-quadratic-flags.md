# A concrete nonrational simultaneous flag for the physically measured differences

This supplies actual hypotheses and local orders for the
[December 14 absolute spectral height inequality, §§2–3](https://github.com/openai/math/tree/main/preprints/Absolute-spectral-height-inequalities-on-the-projective-line-December-14-2026).
It does **not** assert that its resulting upper bound is broken, or that
ordinary contact already gives higher-order or common-slot gains.

Take theta=sqrt(2), E=Q(theta). For every rational, finite mark d used in a
dictionary of actual differences, take the projective mark [1:theta+d]
instead of [1:d]. Every mark is now nonrational. For the identity infinite
metric the absolute projective height changes by at most an absolute
constant: theta is integral at all finite places, so the two
nonarchimedean max-norms of (1,d) and (1,theta+d) are the same, and the
invertible translation and its inverse have bounded norm at both real
embeddings. This avoids trying to invoke the nonrational-mark theorem on
rational coordinates. It is one change for the whole dictionary.

For any odd prime p=±1 mod 8 and s≥1, choose a place v of E above p.
Then E is split at p and there is a single rational flag a/b, depending on
(v,s) but **not** on which physical difference is being read, such that

    gcd(a,b)=1,    p does not divide b,
    ν_v(theta−a/b)=s log p,     h([b:a])=(s/2)log p+O(1).

Construction. The ring Z[sqrt(2)] is norm-Euclidean: round the two
coefficients of a quotient to the nearest integers; the absolute norm of
the resulting error is at most 1/2. A generator of the s-th power of the
chosen prime ideal has norm of absolute value p^s. Multiply it by an
integral unit (1+sqrt(2))^j to place both real conjugate absolute values
within fixed multiples of p^(s/2); their product is p^s, and the log
ratio changes in fixed positive increments under the unit. Write the
generator a−b theta in the integral basis. A rational prime dividing
both coefficients would divide that element as a rational integer,
impossible since its ideal is a power of just one of the two primes above
p. In particular b is a p-unit (otherwise the norm also forces p|a).
This proves the asserted valuation, the height upper bound, and the
primitive pair extends to an integral unimodular flag basis.

For each d with ν_v(d)≥s log p, the very same rational flag satisfies
ν_v(theta+d−a/b)≥s log p. Use the conjugate prime-ideal generator for
the other v above p. Thus a single target per **place** suffices for all
these marks, exactly as required by the theorem, and the two local
weights are 1/2 each over p, not both one. An order-one isolation can be
tested with the indicated ordinary valuation. For example, take the
canonical rows as (b,a), select a complementary unimodular row, and use
the mark [1:theta+d]. The transverse determinant b(theta+d)−a has the
claimed valuation and the other projective coefficient is a local unit:
the mark is primitive and the change of basis unimodular. No distorted
first-order distance has been substituted.

Conversely, for any primitive rational a/b with b a p-unit, if this
approximation to theta has valuation ≥s log p, the nonzero integer
a²−2b² is divisible by p^s. Hence max(|a|,|b|)≥p^(s/2)/sqrt(3).
The rational flag height is a real cost and cannot simply be dropped or
claimed negligible. Nor is the distribution of costs at the two places
that of two independent physical copies.

The construction is available for both signs of a legal prime: impose
q=e(q) modulo lcm(W,8) rather than merely q=e(q) modulo the small wheel
W when selecting the freely chosen tree labels. The relevant progression
is primitive and the modulus changes by at most a constant factor, so
the Siegel–Walfisz count used for the prescribed labels is unchanged up
to constants. For an all-positive common palette, for instance, selecting
q=1 modulo 24 (or 120 if q=1 mod 30 was already imposed) similarly
changes only the fixed density. This does not purport to cover arbitrary
later primes with other residue classes.

Unresolved: select a common frequency/order profile, evaluate the pivots
(or lower-bound them on the true physical histories), include the flag
heights and archimedean quadratic terms, and obtain some gain specifically
from the assumption of complete absorption. The height inequality for
nonrational marks allows removal of the stability condition with its
specified adjusted flag heights; it does not do any of these additional
steps automatically.

## An actual order-two reading, and an exact cost barrier

Use the integer/dyadic incident dictionary at precision p³. Across any
p-edge let d be its ordinary rational difference in that coordinate,
so ν_v(d)≥3 log p. Use the split quadratic flag for precision exactly
p² (s=2). In the chosen integral unimodular flag basis the projective
transverse coordinate t of [1:theta+d] has valuation **exactly**
2 log p: b is a unit, b theta−a has valuation 2 log p and b d
has strictly larger valuation; the other primitive coordinate is a unit.

The primary paper, §1.1 and Lemma E1layers of §2.1, supplies more than
the first-order reading here. At an unramified place its truncated
second-layer valuation is (m−1)log p when ν(t)=m log p and p does not
divide m. For m=2,p≥5 this gives c=2log p and d_second=log p. Thus the
isolated two-layer reading at x=z w_v is

    I₂(x) = min(x, log p, 4 log p−x).

Take w_v=log p and frequencies 1≤z<2: I₂(z w_v)=log p identically.
There is at most one such frequency on each p-power orbit. For a mark
of this kind on the whole interval, the local gain is therefore exactly
G_v=(1/2)log p, since the measure is dz/z². For multiple marks on
disjoint subintervals, only their own lengths in this measure count.
This is a local, unramified **second**-layer evaluation, not an
identification of an ordinary residue with an unspecified higher jet.

Example of the flag arithmetic: at the 7-adic embedding sqrt(2)=3 mod 7,
11−6sqrt(2)=(3−sqrt(2))² has valuation 2 log 7. The flag rows (6,11),
(1,2) have determinant 1. For any d∈7³ Z_(7) the transverse coordinate
is (6(sqrt(2)+d)−11)/(2−(sqrt(2)+d)); its denominator is a unit and
the asserted valuations and reading follow.

A second quadratic model shows a sharp obstruction to turning these
isolated gains into net gains. Set theta=i and choose primes 1 mod 4.
Taking the two prescribed signs of q mod 6 is possible too: when W is
the squarefree even wheel, take q=e mod W and q=1 mod 4 by CRT, with
only a factor two increase in modulus. For the purely positive
30-class palette simply use 1 mod 60. The Gaussian ring is norm-Euclidean.
A generator a−bi of a split-place prime ideal squared now has
a²+b²=p², and the primitive rational flag's projective height in the
identity real metric is **exactly** log p. Again the good transverse
reading has c=2 log p and d_second=log p.

For any frequency support which meets almost every p-power orbit at
most once, its integral in dz/z is at most log p: reduce log z modulo
log p. There is then no same-orbit correction at this p. An isolated
order-two reading is at most z w_v; an isolated order-one reading at
most z w_v/2. To apply these formulas to any of our nonrational marks
one may make its first flag-coordinate a local unit by replacing the
complementary row beta by beta minus an integer multiple of alpha;
if the first coordinate was not a unit, the second is. This leaves
the flag lattice unchanged since its alpha condition is the stronger
one for w_v≥0. No mark equals the rational flag. Consequently any
choice of these marks of orders at most two on such a support has

    G_v ≤ w_v log p = w_v h(flag).

There is no positive local surplus over the paid flag on this
single-orbit-isolated Gaussian design, even when many actual edge
tests at that prime are available. The bound is sharp: on [1,p)
take 0<w_v≤(log p)/p and give the whole interval to marks all good at
p as above. Then I₂(z w_v)=z w_v throughout, hence
G_v=w_v log p. For a common palette occupy [1,min_palette p); this
remains a valid isolated band at every selected prime, with no
license to count irrelevant marks as high-proximity ones.

This conclusion is confined to the explicitly paid Gaussian flags,
identity infinite metric, isolated slots and orders ≤2. Interaction
of several slots in the same p-orbit, higher orders, other spectra or
marks with genuinely cheaper common rational flags are not ruled out.
One must still control the other places and the archimedean terms.

## 5. A joint order-one spectrum for the actual prime-labelled forest

There is also an affirmative application of the paper's multi-slot rule, not inferred from isolated jets. In any finite rooted forest suppose every edge has a prime label `p=1 mod 4`, distinct within its tree (labels can recur on different trees). These are actual subfamilies of the all-choice arithmetic prefix trees: in the small-wheel progression construction also require the extra fixed congruence `q=1 mod 4`, compatible with either label sign modulo 6. Put one integer `d_v` on each physical vertex, contact or endpoint. The following represents **every edge test in one joint spectral experiment, with just one global marked interval per vertex**.

Give a root frequency 1, and choose a child's frequency as its parent's times `p` or `1/p`, using the sign that moves its logarithm towards zero (ties can use `+`). With all labels at most W, the logarithms remain in `[-log W,log W]` at arbitrary depth. Give different trees scaling factors in (1,2) with pairwise irrational ratios. Within a tree the reduced rational ratio for two different vertices has as its distinct prime support exactly the labels on their undirected connecting path: no label repeats in it. Between trees no nonzero rational frequency ratio occurs. Thus the *only* prime-power ratios among centers are precisely the adjacent pairs, at exponent one. Choose `I=[1,1+epsilon)` sufficiently narrow so that the intervals `f_v I` are disjoint and no intersection with a prime-power dilation occurs except these exact matches. This is possible: for a fixed finite family of centers bounded away from 0, only finitely many prime powers in a neighborhood of their ratio range need consideration, including powers at the same interval. No uniform positive lower bound for epsilon is claimed. At each prime any interacting orbit has exactly two slots. The short-width choice is made once, simultaneously at **all** primes.

At `f_v I` set order one and mark `[1:i+d_v]` over the Gaussian field; put all flag weights zero. Relative to `dR(z)=dz/z^2` its mass is `m_v=R(I)/f_v`. These nonreal marks have two conjugates; the no-line-over-half-mass stability hypothesis already holds. For an edge of label p, at either split completion `i+d_v` lies in `Z_p`. The corresponding copy of `Z_p` in the constant Witt vectors is fixed by Frobenius and gives the same value at every slot. A single common invertible change over `Z_p` therefore normalizes the earlier row to `(1,0)` and the other to `(1,d_w-d_v)` (up to orientation). This is a computation of the unshifted local pivot on the original common lattice, not two independently chosen archimedean metrics. The first pivot is zero. The second image ideal is `p O_(C_p)+(d_w-d_v) O_(C_p)` since `theta_(s+1)(xi_s)` has valuation `log p`. Thus the second pivot is `log p` if `p` divides the difference, and zero otherwise, with scalar contact cost `log p/2` in the larger-frequency measure. This is exactly [the cited paper, Example E1joint](https://raw.githubusercontent.com/openai/math/main/preprints/Absolute-spectral-height-inequalities-on-the-projective-line-December-14-2026/build/main.tex), after the Frobenius-invariant common basis change and frequency scaling. At all singleton slots the unshifted pivot is zero because the row is primitive. Summing the two local degrees `1/2` gives the entire finite side:

    sum_v n_v G_v = (1/2) sum_{edges u--p--v}
        min(m_u,m_v) log p * (2 * 1_{p | d_u-d_v} - 1).

For a single simultaneous original-palette fork this tests the actual common continuation tags `d_x=nu(x), d_(y_p)=nu(y_p)` without making a separate global mark on the parent at each selected prime. In a full actual prefix tree, set `d_x=x-s_x` where `s_root=0, s_child=s_parent+e(p)`: the true edge law gives `d_parent-d_child=p`, and every edge contributes its *positive* value. In particular, a purely local prefix can have maximal positive joint gain independently of eventual complete absorption. Different terminal-dependent choices of d need not preserve these congruences.

**Size rather than just positivity.** If maximum degree is `Delta` and all labels `p>=z>e`, then even the absolute value of this finite side is at most

    (Delta/2) (log z)/z * sum_v m_v.

Indeed an edge costs its endpoint of *bigger* mass `m` exactly `m (log p)/(2p)`; each endpoint is charged at most Delta times. For binary trees Delta is at most three. Thus complete growing honest branching with every sign positive does not itself provide a large gain per unit of marked mass. For sufficiently large z it does not even reach the identity-metric marked-height term alone (every height of `[1:i+d]` is at least `(log 2)/2`). This last comparison is NOT an upper or lower bound for the entire archimedean side, which has its own frequency interaction corrections. Labels repeatedly re-used within one tree, higher-order tests, and absorption-sensitive large configurations are not covered by this ceiling.

## 6. The precise boundary obstruction to one physical vertex = one frequency

Consider **all** of a connected finite physical edge graph, allowing both orientations just for testing an assignment of frequencies to its vertices; the primes on the edges need not be distinct. There are nonzero real frequencies `f_v>0` with `f_w/f_v in {p,1/p}` on every physical `p`-edge **if and only if** every undirected closed walk uses every prime label an even number of times. Indeed path products are rational, and the parity of `v_p(f_v/f_root)` changes precisely at the p-edges. Conversely let `b_p(v)` be the parity along a walk from the root. Under the closed-walk hypothesis it is independent of the walk; `f_v=product p^{b_p(v)}` does the job. Injectivity between *different* physical vertices and the absence of inadvertent extra spectral contacts are additional requirements, not conclusions of this equivalence.

More generally let `R` be the image of the cycle space over F_2 under the color-parity map to `F_2^{labels}`, of dimension r. To lift every walk from a fixed root slot, keeping the required prime-frequency relation at each step, at least `2^r` distinct frequencies above each physical vertex are necessary. For any one path to it, concatenating root-based closed walks gives all translates by `R`; distinct parity vectors give distinct nonzero rational ratios to the root frequency. At this bare parity level the `2^r`-sheet bound is exact: use a copy of v for each parity vector reachable there, with the edge p toggling its coordinate, and use the preceding product on the lifted vertices. This does not claim that extra contacts among nonadjacent copies disappear.

This obstruction occurs with **actual directed options and a single paid physical stop**: [the k successive genuine diamonds](round-02/DIRECT-DIAMONDS.md) have four distinct fresh prime labels at each stage. The `2^k` legal directed paths from the same physical start reach the very same physical join and subsequent boundary stop. From any one frequency at the start, at least `2^k` distinct frequency slots at their common physical endpoint are required to represent all these paths. At a stage where two paths differ, a fresh prime used on only one cannot be cancelled anywhere else. This last observation still works if the required ratios along that prime are arbitrary nontrivial integral powers, not only first powers. Thus a bound on the number of physical ends cannot simply be charged once for these joint spectral sheets. The examples are unconditional, for all **fixed** k and their corresponding cuts; they do not put such a chain on every protected upper trajectory. Nor is multiplicity a lower bound for the *weighted* spectral cost without a separate measure/height estimate. Arbitrary frequencies representing all nodes are not required in every possible ATG construction.

The failure is robust under small *partial* band alignment. In [the actual upper-strip signed diamonds](round-02/twisted-diamonds.md), shrink the four fixed prime boxes about `(6,9,7,8)Q/5`. For all large Q and **every** choice of four signs, the absolute value of the signed log-product is at least `eta=(1/2)log(28/27)>0`. Unequal numbers of signs leave a nonzero multiple of `log Q`; for a 2+2 partition the three ratios, up to inversion, are `27/28,7/12,16/21`. Suppose each physical vertex carries a set of positive frequencies whose logarithmic diameter is `w_v`, and each of the four real edges has at least one pair of frequencies in the relevant endpoint sets aligned by `p` or its inverse. Sum these relations round the diamond: at a vertex the two selected logarithms can differ by at most `w_v`. Necessarily `sum_(four vertices) w_v >= eta`. In particular not even nonempty partial alignment on every edge is possible if all diameters are less than `eta/4`. For equal log-width W intervals, testing a specified single orientation at each edge, the overlap fractions are `(1-|delta_e|/W)_+` where `delta_e` is the error of the centers. Their lost fractions sum to at least `min(1,eta/W)` because `|sum delta_e|>=eta`. A bounded log-width cannot include both orientations for a fixed edge when Q is sufficiently large.

The first nonempty-overlap obstruction also holds if any of shifts `p^k` with `1<=|k|<=K` are allowed for each edge and K is fixed in advance. When `sum k_j=0`, the limiting ratio `6^k1 9^k2 7^k3 8^k4` cannot be 1 because of the prime 7, which occurs only in the third center. There are finitely many such tuples and the smaller of a positive ratio or its reciprocal has numerator and denominator at most `9^(4K)`. Consequently a suitably small fixed choice of boxes yields a positive gap depending on K (e.g. half of `9^(-4K)`). When the signed sum of the exponents is nonzero, the logarithm diverges in absolute value. These are still no-go results for the specified spectra, not for all ways to use ATG or for arbitrary broad sets. For split Gaussian tests the prime forms for the four edges can, if desired, be taken as `60a+1,60b+1,60c+29,60(a+b-c)-31`. They preserve the required signed sum of primes, are all 1 mod 4, and preserve complexity one. At primes dividing 60 all four are units; at every larger prime the four forbidden hyperplanes do not cover the three-dimensional residue space. Thus the cited fixed-box prime-pattern argument and the six-form lower sieve have the same hypotheses.
