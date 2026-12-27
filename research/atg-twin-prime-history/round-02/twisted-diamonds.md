# Many real diamonds with nonzero sign period: denominators are not free

This theorem concerns the **whole set of legal options** in the top strip,
not the specially preselected protected cohort. It neither needs nor proves
infinitely many twin primes. Its obstruction is to *bounded-error integral
gluing at all options*: exact local encodings with a sufficient denominator,
or a single forest without off-tree edges, remain possible.

**Theorem.** There is an absolute δ₀>0. For each fixed 0<δ<δ₀ put Q=X^δ
and L=log X. For every sufficiently large w, on each cut at the usual
macroscopic scale X=6 floor(w²/48), there are
≫_δ w/(Q(log Q)^10) pairwise vertex-disjoint genuine top-strip diamonds.
In each the four different prime labels lie in [Q,2Q], the two + labels
on one arm and the two − labels on the other. Total *actual* displacements
agree but the sums of the two sign corrections are +2 and −2. Additional
legal options need not be suppressed.

**1. Supply of labels without a prime-pair assumption.** Use the fixed
affine forms

    p₁=30a+1,   p₂=30b+1,   r₁=30c−1,   r₂=30(a+b−c)−1.

They satisfy p₁+p₂−r₁−r₂=4. Use fixed positive scaled subboxes with the
four labels close to 1.2Q, 1.8Q, 1.4Q, 1.6Q respectively (reduce widths
by a fixed constant); the last target follows from the first three.
All four are distinct, and the first displacements of the two arms differ.
There are ≫Q³/(log Q)^4 prime triples (a,b,c are free parameters, all
four indicated values are prime). This is the unconditional *complexity
one* case of [Green and Tao, Linear equations in primes](https://annals.math.princeton.edu/2010/171-3/p08),
not a binary prime-tuple conjecture. For each of the four coefficient
vectors, partition the other three into a pair and singleton, neither span
containing that vector; any three of the four vectors are linearly
independent. For every prime the test a=b=c=0 makes all four forms units,
so the local factors are positive; the standard finite-complexity
asymptotic applies on this fixed convex box. Weighted prime powers can be
discarded at o(Q³), since each nontrivial form is primitive up to the
fixed factor 30 and prime powers of exponent ≥2 up to O(Q) are sparse
(the weights are polylogarithmic).

**2. Put the diamond into the real legal graph.** Put d(s)=s−e(s); then

    d(p₁)+d(p₂)=d(r₁)+d(r₂).

Take x∈[J+2w,J+3w] with x=0 mod 30. Prescribe x=1 mod p₁,
x=−1 mod r₁, x−d(p₁)=1 mod p₂, x−d(r₁)=−1 mod r₂.
These give one residue class mod 30 p₁p₂r₁r₂.
At the three firing sites x, x−d(p₁), x−d(r₁), sieve both neighbours
against all primes ℓ<sqrt(2Q). At 2,3,5 there is no obstruction: both
displacements are 0 mod 30. At ℓ≥7 there are at most six forbidden
classes of the free progression variable, strictly fewer than ℓ; none
of the four big pins enters this sieve. The positive lower-bound sieve
of fixed dimension at most six (e.g. [Tao, sieve notes, §4](https://terrytao.wordpress.com/2015/01/21/254a-notes-4-some-sieve-theory/))
gives ≫w/(Q⁴(log Q)^6) sources uniformly. Explicit level bookkeeping:
take level X^(1/8); the progression count remainder summed to level is
O(X^(1/8+o(1))) from at most 6^ω(d) roots, and the real main length is
asymp w/Q⁴. For δ small, the level/sieve-scale log ratio tends to 1/(4δ),
greater than the fixed lower-sieve threshold, and 1/8<1/2−4δ. The local
density bound follows uniformly from 1−ν(ℓ)/ℓ≥1−6/ℓ at ℓ≥7. All four
steps are genuine: each pin divides a neighbour, does not exceed w,
and is at most the square of the least prime divisor among the two
neighbours at its own firing site. The whole diamond remains above
J+w+1, so a boundary crossing does not stop it before either arm meets.

Multiply by the first-step count of prime quadruples. Every fixed vertex
can take part in O_δ(1) of these labelled diamonds: for each of the four
possible roles, an incident label in [Q,2Q] divides F(v) and there are
at most log |F(v)|/log Q=O_δ(1) such labels. Explore the connected
four-edge shape forward or backward; each chosen labelled step fixes the
next physical coordinate, with at most two choices of direction. Greedy
packing therefore loses only a constant factor. The other choices of
δ or a growing shape are not asserted uniform.

**3. The archimedean obstruction.** Suppose A(v) is a rational scalar with
a common positive denominator D prime to the four labels, |A(v)−v|≤C at
these four sites, and p divides A(x)−A(y) p-adically for its own edges.
Put t(v)=D(A(v)−v)∈Z. On a p-edge, t(x)−t(y)−D e(p) is a multiple of p.
If D(2C+1)<Q then its absolute value is less than p, so it is zero.
Along the two arms the resulting t-differences are +2D and −2D with
the same endpoints, impossible. Thus D(2C+1)≥Q=X^δ. In particular one
cannot simply drop the denominator cost of the rational near-physical
dictionary. The same conclusion over a number field follows if the
cleared corrections are algebraic integers, divisibility holds to
normalized precision at least one at **all** places over p, and the error
bound holds at **every** archimedean embedding: a nonzero element of pO_K
has absolute norm ≥p^[K:Q]. A condition at a single chosen embedding or
one selected place above p would not suffice.

The lower bound is on existence and abundance of such real configurations
for the full legal graph. It does not assert that routing must use them,
that absorption creates them, or that their number beats the boundary
count w/(log X)^3. It is compatible with the common-CRT construction.
