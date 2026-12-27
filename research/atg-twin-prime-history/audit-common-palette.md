# A common growing palette: the same source address at all its primes

Paper theorem on the actual graph. This is a different construction from the
growing **multi-stage** ladder: here the large number of options are at one
physical source, and **all roots share the same prime palette**. It is not a
twin-prime proof.

Let H=log log X, L=log X, and use the usual top strip of length asymptotic to
a positive multiple of w. Fix a constant C sufficiently large, say C=32.
There are asymptotically (C/4) H/log H primes 1 mod 6 in [CH,3CH/2], by the
prime number theorem in this fixed progression. Select any k of them, p₀ the
least, let M be their product, and W the product of primes ≤sqrt(2CH).
They are disjoint, and D=WM is squarefree, is a multiple of 6 and satisfies

    log D = k(log H+O(1)) + O(sqrt H).

All CRT progressions and labels below may depend on X but are chosen before
any routing, common to the entire cut. For x ≡ 1 mod M and x ≡ 0 mod W,
the least factor of x²−1 is >sqrt(2CH). Every selected p is therefore a
genuine legal outgoing label and the different landings x−p+1 are distinct.
Writing the common progression as x_i=a+iD with 0≤a<D, the cut contains
asymptotic to a positive multiple of w/D such origins on any fixed interior
subinterval of its top strip. For k=floor(γH/log H), fixed 0<γ<3, this is
w/L^(γ+o(1)), greater than the original O(w/L³) boundary bound on good
cuts. For distinct roots, the initial low arms, followed by *arbitrary*
legitimate continuations of additional displacement ≤D/3, are physically
separated: every such vertex is within D/3+2CH<D/2 below its own root.
This claim does not separate two arms of the same root.

## Common index before and after a merger

At each p of the palette the real integer cofactor at x_i and at its
p-landing y has the common expression

    (x_i−1)/p = 1+(y−2)/p = (a−1)/p+i(D/p).

D/p is a unit at p. The cofactor modulo p^s therefore decodes the *same*
i modulo p^s, at all k primes, at any s≥1. This does not count k
independent copies of i; a single formula works at every prime.

At arbitrary depth take the globally defined integer I(v)=floor(v/D).
By the established [slab lemma](round-02/Slabs.lean), every legal edge whose
label divides D preserves I exactly. In particular all the initial low arms
carry I=i. For any edge e:v→y set c_e=I(v)−I(y)≥0. For any actual subsequent
path, of any length, the entire obstruction to passing on the address
unchanged is the explicit carry:

    i = I(stop) + Σ_e c_e .

This is an exact integer identity and hence mod p^s simultaneously for all
p in the palette. It is a bookkeeping identity, not an independent
probability or proof that carries are rare. On a positive-carry edge of
physical length at most D the carry is exactly one, **at all k primes at
once**; the other possibility is a longer edge. Every positive-carry label
is outside both the wheel and the palette. Starting at one fixed p-landing
per origin, follow a single common deterministic continuation to the first
physical stop, and let there be c stop basins. Delete all distinct visited
edges with a positive carry. Each remaining component is inside a single
D-slab; it contains at most one start since the starts had distinct I.
A forest on c components gains one component per deleted edge. At least n−c
*distinct physical edges* of positive carry must therefore occur, where n
is the number of chosen roots. In a hypothetical complete absorption on the
good cuts, c≤K and one may use n−K. This is not a sum with multiplicity
over all routed origins, and not merely a bound on total travel. No
sufficiently small upper bound for this number has been proved.

## Attach an actual high two-mark relay while keeping the same palettes

Put k=floor(H/(log H)^2), or any comparable k with k log H=o(H) and
k→∞. Then D=L^o(1). Keep x=1 mod M but **change the single CRT class at W**:
write u=x−p₀+1, take x≡0 mod 2,3, and at each other prime dividing W choose
one class keeping both x and u away from ±1. This costs at most four classes
at a prime ≥5, so one always exists; for 2,3 both centers are 0 since
p₀=1 mod 6. At each palette prime p the consequent u≡2−p₀ mod p is not
±1: p₀−1 and p₀−3 are positive even integers <2min(p), hence divisible by
none of the odd palette primes. In particular the prescribed new class at
D makes u's required higher roughness admissible.

Choose two polynomial prime pins α|u−1, β|u+1 in the original intervals
[X^(3δ),X^(4δ)], [X^(5δ),X^(6δ)], with y=X^(3δ), and require p(u)≥y.
After the class mod D and both pins, the ordinary two-dimensional lower
sieve on u±1, omitting all already correctly specified primes, costs at
most a constant factor times L² in reciprocal density. For example take
level X^(1/10) and fixed δ sufficiently small; the progression length is
≫w/(Dαβ)≥X^(1/2−10δ−o(1)), so the O(X^(1/10+o(1))) remainder per pinned
class is absorbed. Each of the two wide prime bands has positive constant
harmonic mass. A given u has O_δ(1) possible mark pairs. Therefore on
**every** sufficiently large cut the supply of distinct relays is

    ≫ w/(D L²) = w/L^(2+o(1)) .

Each origin x has the k low choices and its lowest-labelled arm leads to
u, from which either independent legal high-mark option is available.
The other low tips are strictly below u, hence cannot return to u. The
set of all prescribed low vertices lies within O(H) of u. The global
screens in [growing fork ladders §3–4](round-02/GROWING_FORK_LADDERS.md)
with R≈L^0.5 and log Q=L^0.75 delete O(w/L^2.5) candidate relays on a
positive proportion of good cuts, without requiring independence of the
retained subpopulation. These losses are o(w/(DL²)). Thus this common
palette also coexists with *both* protected polynomial-mark windows and all
their first exits, separated from the other roots' prescribed parts.
The D/3-prefix assertion above is about the **low** first arms only, not a
claim that a subsequent high jump stays in that slab. The remaining unknown
is whether enough different full continuations evade joint boundary
absorption; agreement of k copies of an address at the start is not by
itself such a result.

## The first-choice list can be complete, with the true low cleanup

There is a cleaner variant, using all primes through a smaller wheel cutoff.
Set T=H/log H, D=∏_{p≤T}p=L^o(1), take **all** primes p=1 mod 6 in [T/2,T]
as the common palette, and let p₀ be its least member. There are
k∼T/(4 log T) such primes. In the one residue class of x mod D, prescribe
x=1 at each palette prime, and otherwise keep both x and u=x−p₀+1 off ±1,
as above. At p in the palette, u=2−p₀ is off ±1 since 0<p₀−3,p₀−1<p.
All other primes ≤T are avoided by x and u, except that u's avoidance at
the palette was already checked. In particular x has least prime p₀.
At primes T<p≤p₀² add x±1 to the two forbidden neighbors of u in the
lower sieve. There are at most four excluded residues at these primes and
Σ_{T<p≤p₀²}1/p=O(1), so the additional product loss is bounded by an
absolute constant. At larger primes sieve only u±1 up to y; impose its two
large pins as before. The same fixed-dimensional sieve with the same
level and adequate progression length gives ≥c w/(DL²) distinct relays,
and the previous absolute screens still preserve the result.

Now no unlisted prime ≤p₀² divides the neighbors of x. As p₀²<w,
the k common labels are **precisely the full list** of actual legal first
moves at every root of this cohort. The designated p₀ landing is the high
relay. At all low landings, the **complete true least-prime cleanup through
T**, of whatever length, is an identical translate of one finite template:
for this statement use the least true prime if it is ≤T, and stop otherwise.
Indeed all primes ≤T divide D, their residues are periodic, the full prefix
never exits its physical slab, and each start is far enough above the bottom
that the original paid stopping boundary cannot intervene in this prefix.
The common CRT class therefore fixes the entire nonlinear cleanup as a
translation, not only its first few labels or statistics. Restricted
sinks may be genuine twins or may have a next label >T; that distinction
can depend on the translated root. The high-mark relay in particular is
of the latter type.

More generally the full legal graph restricted to labels dividing D
is translation-periodic, not merely the least policy. Legality of any
p|D uses the hit at p and absence of factors <sqrt(p), all in the wheel.
The same reasoning applies in the first construction because its smaller
wheel contains all primes ≤sqrt(max of its palette). For a translated
site b+iD and an unexposed prime r not dividing D whose square root is
in the known wheel range, each signed hit prescribes one i mod r; the
smaller-prime admissibility is the same for all copies. After this choice
that index class is another family of translations of spacing Dr. A
repeated r is not a new independent residue. If r is larger, the smaller
untested primes must be accounted for, and the selected high-rough
subcohort is not assumed uniform on i classes.

This last calculation does **not** ensure that carries after the small
cleanup are sparse. With the designated high relay they may even start
immediately via a polynomial-size jump. In a meeting of starts i,j the
difference of their two premeeting accumulated carries equals i−j
identically; the common tail cancels. Showing that too many such
different-index mergers cannot occur is precisely a further arithmetic
problem, not a consequence of identical initial indices at the primes.

## Distinct gate at every allowed first landing; optional forks at every nonanchor gate

Take now the candidate pool of primes p=1 mod 30 in [T/2,T], of size
k asymptotic to T/(16 log T); the fixed residue class only changes the
constant. At 2,3,5 fix x=0. All candidate landings t_p=x−p+1 then also
vanish at these three primes. Initially pin x=1 at **all** pool primes.
All t_p avoid ±1 at every pool prime l: the positive even numbers p−1,p−3
are smaller than twice the least pool prime. At every other prime l from
7 through T choose uniformly one of the permitted residues keeping x,u
off ±1 (independently by CRT). For any given t_p the fraction which still
keeps its neighbors nonzero is at least 1−2/(l−4), positive even at 7.
The product over l is at least c/(log T)^2 by Mertens and convergence of
the squared reciprocal sum. Consequently some choice of **one** common CRT
class has at least c k/(log T)^2 candidates whose landings are T-rough.
The anchor p₀ always qualifies.

Keep p₀ and any m−1 more successes with m of order T/log³T. At each now
discarded pool prime l choose a new residue of x keeping x and every kept
landing off ±1: at most 2(m+1)<l residues excluded. This change does not
affect any other prime. Thus exactly the kept m primes fire at the root
through T, and each of their distinct landing sites is T-rough. Imposing
the previous fixed-dimensional sieve for the root through p₀² and the
relay through y gives the same supply as before. Every actual choice from
the root reaches a **different zero-length T-cleanup gate**; no two arms
can already have merged at the first low gate. The m legal options are
not claimed to stay separated when their next, larger choices are taken.

Optionally give every nonanchor landing exactly two different next moves,
again without changing the supply exponent. For each such t_p choose
two distinct fresh primes r=1 mod 30 in [2T,3T] and force x=p mod r,
i.e., r|t_p−1. All these primes may be distinct: there are many more than
2m in this fixed-progression interval. Their individual child offsets
p+r−2 can be made pairwise distinct by excluding at most O(m) options
at each selection; these offsets also exceed all initial tip offsets.
At a chosen r, another tip t_{p'} receives residue 1+p−p', not ±1:
p−p' is a nonzero multiple of 30
and has magnitude <r−2. At x itself p is neither ±1 mod r. The anchor u
has the same distinct-site check, so its high roughness is compatible.

For an exact list, at every *remaining* prime between T and 9T² exclude
both neighbors at x and every selected tip (including u). There are at
most 2(m+1)=o(T) forbidden residues. The joint product costs no more than
exp(O(m)) in reciprocal density because the prime reciprocal sum over this
range is bounded. The 2(m−1) positive pins cost at most exp(O(m log T)).
The primorial through 9T² is exp(O(T²))=X^o(1). Count all allowed classes
of this larger field exactly, not one chosen class from it. Then sieve only
the high-marked relay at larger primes as before. The total new density
cost is L^o(1) and the resulting lower bound w/L^(2+o(1)) still beats
the existing absolute loss of w/L^2.5 on good cuts. Now every nonanchor
tip's least factor is its smaller r, the larger specified r is legal too,
and its only possible legal labels are those two since least²≤9T².
The anchor has the two original polynomial marks, not this low second
level. All the nonanchor paths have distinct physical grandchildren. No
claim on all subsequent paths follows.
