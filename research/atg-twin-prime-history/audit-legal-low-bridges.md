# A physical-move version of the high-fire screen, and what it cannot delete

Paper extension of the fixed-tree and full-range screens by the arithmetic
worker of this round. Base `ac1fe6e3c88105112850aedb57e1742155d7f254`.
Use their normalizations: X comparable with w², L=log X, H=log L and
n comparable with w/L² on positive-proportion good cuts. A physical fire
of label p is an actual legal descent x to x−d(p), d(p)=p−e(p), e(p)=±1
according to p mod 6. All vertices are multiples of six, all labels are
primes ≥5, p divides x²−1 and both x±1 avoid primes <sqrt(p).

## 1. Upper screen: count the intervening *moves*, not their displacements

Fix m≥3, j≥0, J_0=j(m−1), N=m+J_0. Taking B=X^o(1) with
log B≥H² suffices for the statement. There is a routing-independent flag
set of physical edge symbols on a positive proportion of the original good
cuts with

```
 #flags ≪_(m,j) w [ (1+H)^J_0 / (log B)^(2m)
                   +(1+H)^N / L^4 + L^N/B ].                    (1)
```

For *every* shared deterministic routing, join each selected high edge
(label ≥B) to the next high edge on its path if there are **at most j
intervening selected low edges** (labels <B). There is no additional
restriction on the distances of these low edges. After pre-stopping at the
flags, every connected component of this relation has fewer than m high
edges. Pre-stops are artificial and are not twin centers.

**Proof.** A putative larger component supplies a connected subtree with
exactly m high symbols. Reinsert the actual intervening low edges. The union
lies in the physical routing forest: sharing a low edge inserts it only
once, and one vertex cannot fire two different chosen edges. There are at
most J_0 distinct intervening low edges. There are boundedly many shapes,
low/high decorations, hit/residue signs, and label equality patterns.
A connected configuration is encoded downstream to upstream, adding an
edge with its landing at the source or landing of an earlier edge. This
covers branching at a shared landing as well as a chain. There is no free
displacement-offset factor to enumerate.

Let U=X^(1/(64N)); B≤U eventually. First suppose at most one of the m high
labels is >U. Fix all numerical low labels and retain *one* positive pin
per distinct low label, not one per occurrence. Their product is K.
Once the high labels have been chosen the base vertex has at most one
allowed class modulo K (none, if the other occurrences are inconsistent).
All low primes are different from all high primes. The product of all
distinct pins is at most w U^(N−1) ≪ X^(1/2+1/64). Thus the pinned
progression has length at least a fixed multiple of X^(1/2−1/64).

If the high labels are distinct, apply the fixed-tree argument sieving
**only the m high firing sites** to their respective label^(1/(100N)).
Omit all pinned primes from the sieve; their number is bounded by N, so
this has a bounded-factor cost (small primes ≤4N+1 are already omitted).
For fixed signed labels, the CRT progression bound is

```
    ≪_(m,j) (X/K) · ∏_high [1/(p (log p)^2)]
                         · ∏_(high i<k) F_m(x_i−x_k).
```

Here F_m and its uniform shifted-prime mean are as in the earlier
fixed-tree proof; the cuts on the length of the progression have first
absorbed its Selberg remainder. The class modulo K may depend on the high
labels: this causes no change in the uniform progression bound. With the
low labels fixed, the **last high node** in downstream-to-upstream order
occurs with coefficient 1 only in its own high site, never in an earlier
one. Later *low* sites do not occur in these singular factors. Successive
reverse summation of high labels is therefore the same shifted-prime mean
as before. This gives X/K times (log B)^(−2m). For each fixed equality
pattern the sum of 1/K over the distinct low labels is O((1+H)^J_0),
by Mertens, even on discarding all their roughness tests.

If a high label repeats, use the earliest repeat of a high label in that
order. With all other distinct labels fixed its two source residues pin the
repeated p to a divisor of one of finitely many nonzero integers of size
O_(m,j)(X): the fixed part is a multiple of six, the coefficient of its
displacement is 0 or 1, and the source sites are distinct. This is exactly
the parity/nonvanishing observation of the fixed-tree proof, unchanged
by fixed intervening low displacements that are multiples of six. Its
reciprocal sum is O_(m,j)(L/(B log B)). Keep one positive pin for each
other distinct label and drop the other conditions. The coarse third term
of (1) covers the sum.

If at least two high occurrences exceed U, choose two nearest such
occurrences in the underlying connecting edge tree and discard everything
off their unique connection. The intervening high and low labels are ≤U.
Their distinct-label product K is ≤U^(N−2)≤X^(1/64). All their centers
can be pinned by one class on the same auxiliary basepoint z as in the
two-large-edge proof. To see the absence of a hidden dependence on either
large prime: when the large edges are incomparable, take the landing at the
lowest intervening ancestor (or the common landing if adjacent); moving
up either side adds only the known intervening displacements before the
large edge itself. For comparable occurrences take the *particular end*
of the lower large edge at which the connecting chain attaches. Working
from that point, every intervening center is z plus a fixed sum of
intermediate displacements, also when the attachment is at a landing
rather than a source. Consequently the high sources have the form
z+a+d(P), z+b+ε d(R), ε=0 or 1. The known offsets are O_N(U). Thus all
hypotheses of the full-range two-large-edge estimate hold with N in place
of its size parameter. For distinct P,R its already established bound is
O_N(X/(K L^4)) after summing the two high primes (including equal pinned
shifts). For equal P,R use its nonzero-divisor estimate. There are at most
N−2 interior labels, costing at most (1+H)^N in the reciprocal sum.
Importantly the discarded labels are not enumerated: flag *only the two
large physical symbols* of these compressed witnesses. In the first
case one may flag all high symbols of the counted witnesses. Each witness
belonging to a cut belongs to at most O(w) cuts of the macroscopic slab;
Markov with the original positive good-cut proportion proves (1).

For fixed m,j, choice
`log B=L^(3/(2m))(1+H)^(J_0/(2m))` gives O_(m,j)(n/L) flags. Using
`B=exp(L^(2/m))` instead costs at most w/L^(13/4) eventually for fixed
m,j. A slow diagonal m=j→∞ with thresholds chosen after the constants
recovers B=exp(L^o(1)) and j→∞ without asserting any explicit
growing-dimensional sieve. This removes the displacement bound for a
controlled number of **actual legal** intervening moves. It does not
control unrestricted strings of low moves, incoming seed multiplicity, or
the total weighted collision toll.

**Tiny labels need not be counted in j.** Fix m,j and B=exp(L^(2/m)).
Choose u=c_(m,j) H with c_(m,j)>0 sufficiently small and let
P_u be the product of primes <u. A consecutive run of any number of
edges with labels <u lies in one half-open lattice slab of width 6P_u:
subtracting d(p) cannot cross a multiple of 6P_u when p divides P_u
(the per-edge invariant of Round 3, now formalized in Slabs.lean). Thus
between the high and the at most j explicit intermediate-scale edges
in each join insert offsets of magnitude ≤6P_u instead of listing those
tiny runs. There are at most N−1 such joins, in a necessary rooted
encoding: take each branch segment along its original successor to its
chosen downstream high edge, duplicating any specified partial low
segments only for purposes of an overcount; alternatively contract each
connected tiny-only subtree in the union forest (all its marked attachment
vertices are pairwise within one slab) and record offsets from one
attachment. The remaining actual non-tiny edges still have distinct firing
sites. All known shifts in the two-large-arrow proof gain at most O_N(P_u),
still o(U). The total bound therefore gains a factor O_N((1+6P_u)^(N−1)).
Since log P_u=(1+o(1))u, choose c_(m,j) so this is at most L^(1/4).
The other numerator powers of H are L^o(1); flags remain o(n/L).
This controls boundedly many labels in [u,B) and *arbitrarily* many below
u between high events. Neither uncontrolled [u,B)-word lengths nor the
mass reaching an edge are covered.

## 2. Lower control: even one long low connector is common in the actual graph

Here B=exp(sqrt L), S≤L². On **every** sufficiently large cut there are
≫w/(L² H²) pairwise vertex-disjoint physical chains
`x --q--> a --t--> u --r--> v` with q,r≥B, t<B and d(t)>S, with
x in the top strip. Thus one cannot dispose of *all long low connectors
between two high arrows* at an O(w/L³) symbol budget. This is consistent
with (1): two high arrows are not a cluster of m≥3. These starts are not
claimed to be a positive fraction of any separately selected marked-exit
list, and no condition on their eventual stop is used.

Use primes q∈[B,B^1.1], r∈[B^1.2,B^1.3], t∈[L³,L⁴], all 1 modulo 30.
Impose x=0 mod 30, x=1 mod q, a=x−q+1=1 mod t, u=a−t+1=1 mod r;
then v=u−r+1. These give a single progression modulo 30qtr. At t one
has x=q, a=1, u=2 modulo t. Retain q≠±1 mod t; this discards o(1) of
the reciprocal q-mass uniformly in t (even summing over all integers in
these two classes costs O((log B)/t)). At q and r the required lower
roughness cutoffs are below q and r. At x,u exclude factors <B^.65 from
both neighbors, and at a exclude factors <L² from both neighbors; t itself
is larger than L². This makes each displayed arrow legal.

For reverse as well as forward uniqueness, require exactly the displayed
prime, in its indicated interval, on *each* of these numbers:

```
       q on x−1 and a−2;    t on a−1 and u−2;    r on u−1 and v−2.
```

These are six additional one-class exclusions at primes other than the
appropriate pin in the three specified bands. Their harmonic cost is
bounded independently of X. At primes 2,3,5 all centers are 0 modulo 30
and the bands do not intervene. At 7 or any other fixed prime there are at
most six forbidden classes, and any prime seeing the extra exclusions
tends to infinity. Thus the local product is bounded below by a constant
times `(log B)^(-4) H^(-2)`, by Mertens; local collisions only help this
lower bound. On the progression with a free interval of length
comparable to w/(30qtr), apply the ordinary fixed-dimensional lower
fundamental lemma, e.g. level X^.05 and maximum sieve prime B^1.3.
The level-to-cutoff log ratio tends to infinity. Summing CRT remainders
over the level costs only X^(.05+o(1)) per triple, uniformly absorbed as
qtr=X^o(1). This yields ≫w/[qtr (log B)^4 H²] histories for the fixed
primes. All three reciprocal prime sums are bounded below by constants
by the prime number theorem in the fixed progression 1 mod 30.

In each of the four vertex roles knowing the vertex determines the
whole chain, by its single-band divisors just imposed. Thus a vertex
belongs to at most four chains even if it plays different roles. Greedy
thinning yields a constant fraction with disjoint vertices; their high
and low choices can be made simultaneously by a single shared deterministic
routing. All intermediate sources remain well above the original crossing
region since the entire displacement is o(w).

A small reproducible *illustration*, not the asymptotic choice of bands:
w=42048, X=221004288, J=63042930. The three consecutive physical arrows

```
 63148050 --151--> 63147900 --31--> 63147870 --211--> 63147660
```

have displacements 150,30,210. Thus the middle connector breaks any
distance rule S<30. Trial division checks that each prime label divides the
previous vertex minus 1, that no prime below its square root divides either
neighbor at its firing site, and that the six uniqueness claims hold using
the finite bands [149,181], [29,59], [199,241] for q,t,r, respectively.
All vertices are strictly above J+w+1.

**Audit of the proposed connection.** For a fixed basin of size k, let
A_h count (k minus the largest p-deletion component) weighted by
log min(p,h). The prior Round-3 one-hop legal star at its boundary has
arbitrarily many distinct labels q_i>h, but each start fires only once;
the q_i-deletion sizes are (k−1,1), so A_h=k log h. With k,h fixed one
may take the scale so large that these particular q_i are below B. This
actual control does not have the required large marked density in the upper
strip and does not refute a bound exploiting that density. It does refute
a purely structural inference from an absence of repeated high firings to
a small A_h. The short high-cluster screen and the near-square/weak-rough
endpoint counts in the other workstreams cannot be counted as completion
of the unrestricted absorption argument.

**Provenance.** Analytic inputs for the upper screen are the actual
fixed-tree sieve and the unequal/equal two-large-prime estimates in this
round, not an independence assumption. The lower control uses the ordinary
fixed-dimensional lower fundamental lemma (see Tao, *254A, Notes 4:
Some sieve theory*, Lemma 17 and Corollary 19) and the PNT in the fixed
progression. Neither section is a proof of twin-prime infinitude.
