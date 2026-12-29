# R72: nonlocal high-label distinction on actual averaged prime parents

This extends the R71 exact cofactor-path and branching-repeat
upper bounds to the positive parent populations of R72
arithmetic, routing, and lead. In particular it does NOT
attach an individual GRH main term to moduli above one
half or to the near-full product. We remove adverse
actual incidence sets using raw integer upper counts,
normalized to the already established genuine aggregate
lower on the same weights. The construction also gives
a two-scale distinction for the routing rare-base
sources, including their actual fixed-proportion cases.

The analytic supply inputs used below are exactly the
separate R72 notes and their stated R55/R67--70, Pascadi,
Hughes and GRH hypotheses. This note adds arithmetic
upper counts and conditional consequences of those
positive inputs, not a new external distribution theorem.

## 1. Nonlocal integer bounds available for averaging

Use s=6/5, certified in R71 by the signed six-unit
cofactor transfer at M0=385 with column upper
5612044919/5775000000<1. Its literal ancestor and
branching-repeat arguments give, for any real height Z
and prime t>11,

    # true prime q<=2Z having actual t descendant
                         << (Z/t)^s,

    # true prime q<=2Z whose actual tree has a repeated
               prime label t>=T
                         << Z^s T^(1-2s).              (1)

Counts include a prime equal to its root (empty path)
and literal multiplicities in the repeated-label event.
These are upper counts of genuine prime trees by their
actual signed cofactor chains; the relaxed chain words
are only an upper majorant. For an arbitrary six-unit
integer a<=2A, the R71 same parameter argument with an
extra ordinary cofactor gives

    # a<=2A whose actual prime-factor forest has a
       repeated prime label >=T << A^s T^(1-2s).       (2)

No primality is assumed for this cofactor a. For each
actual prime tree or actual integer forest of height
<=2X the number of occurrences with prime label >=T
is O(L^2/log T), L=log X, by log(q-1) mass conservation
at every branching layer and the strict cofactor
descent. Distinct-label counts are also bounded by
this quantity.

These bounds are independent of any distribution
law for the parent prime. They hold for the full
actual genealogy, including nonselected descendants,
at all depths above T.

## 2. A fixed polynomial tag family: prune by raw upper counts

Suppose a given positive parent-incidence theorem
uses a fixed number K of actual prime tags in dyads
q_i~Y_i, with Y_i=X^(gamma_i+o(1)), gamma_i>0 fixed.
Their product d is of height X^(beta+o(1)),
beta=sum gamma_i<1. The actual parent is p=d a+2e,
e=+1 or -1, and a has height A=X^(1-beta+o(1)).
Let T=X^tau with fixed positive tau. The tags may
repeat before pruning. Genuine prime/history
eligibility of individual labels, and any additional
actual residue/cutoff conditions, can be dropped
for the following nonnegative raw upper.

To bound selected-tree internal repetitions, fix
all other tags and use the second upper (1).
Relative to Y_i unrestricted possibilities for
tag i this costs a factor

    X^((s-1)gamma_i-(2s-1)tau+o(1)).

For an overlap of two selected trees, fix all
other tags including one of the two trees, list
its O(L^2/log T) high labels t>=T, and use
the first upper (1) for the varying tag i.
The relative upper is

    X^((s-1)gamma_i-s tau+o(1)).

An equally useful advantage of averaging over
the ACTUAL tag choices is that the same bound
removes selected-vs-residual genealogy overlap:
fix the true residual INTEGER a first, list
the high labels of its actual factorization
forest, and count the varying source tag with
(1). No conditional lower on a prime AP of
modulus d is required. The actual primality
of p can be dropped in this upper. All source-
tree collisions therefore cost a power when

    tau > max_i gamma_i / 6.

Finally apply (2) to remove repetitions inside
the residual forest, with relative upper

    X^((s-1)(1-beta)-(2s-1)tau+o(1)).

For s=6/5 this costs a power if tau>(1-beta)/7.
There are only a bounded number of source
positions; all otherwise unrestrained integer
interval choices give total O(A product Y_i)
= X^(1+o(1)) raw representations. Thus for

    tau > max(max_i gamma_i/6, (1-beta)/7)             (3)

with fixed strict margins, the entire adverse
incidence count (including repeated prime tags)
is O(X^(1-delta)) for some fixed delta>0, up to
harmless decreases of delta to absorb log
factors and o(1) height errors. This count
overbounds the actual prime-parent rows
in any of the stated dyads/conditions.

If the positive weighted incidence lower is
>=X/L^C with weights bounded by a fixed power
of L, subtracting this raw count costs o of
the established positive lower. This applies
AFTER the prime-extraction theorem; we do
not need, or assert, that deletion of the
exceptional products preserves well-factorability.
With the inherited actual parent bracket
G(p)=o(L), the true critical weight
p^(-1) exp(-lambda G(p)) is X^(-1+o(1))
per eligible root (fixed lambda), so the
deleted actual critical weighted incidence
mass is also power-small. Bounded source
multiplicity, as in the original theorem,
allows the same lower for distinct true
parents. If the positive theorem counts
normalized tilted incidences first, we
retain that normalized positive mass and
restore the same tilt on the good rows,
not a newly estimated tilted distribution.

This proves full high-label simplicity of
the entire actual parent tree above T
under (3): selected trees are simple and
pairwise disjoint there, do not overlap
the residual forest there, and the residual
forest is simple there. The prime root
itself is larger than every descendant by
literal descent. Low labels may still
repeat throughout.

One can also keep the more local statements:
for a given tag i, its actual high labels
above Y_i^sigma, sigma>1/6, can be isolated
from every other selected or residual
tree/forest by the same source-averaged
upper, without asserting that the remaining
residual is internally simple at that
lower cutoff. The fixed exponent margins
here are independent of any prime AP input.

### Pascadi-based R72 arithmetic population

In R72 arithmetic §§1--3, d is a K-fold
actual tag product with beta in (1/2,5/8)
and K separately fixed after beta; each
tag has gamma_i=beta/K. The normalized
factorable weights f^{*K}/K! are nonnegative
and <=1; the genuine aggregate prime lower
and retained residual good set have
weighted incidence >=X/L^C. The actual
parent bracket is
G(p)=-Theta_K(sqrt(L log L/loglog L)).
All these were obtained BEFORE the present
bad-set deletion, including their actual
averaged residual second moment and
Markov step.

Consequently on the same positive pressure
and count source we may require the
full actual tree to have globally distinct
high labels for any fixed

    tau > max(beta/(6K), (1-beta)/7).

No individual progression lower at d is
used here. This makes explicit the advantage
of retaining a product above one half:
the integer residual repeat threshold
uses its reduced log-height (1-beta).
The original fixed-power conditions and
normalized tilt are unchanged.

### R72 lead's coupled above-5/8 population

The same proof applies to the R72 lead
coupling: base gamma_i=beta/K with
beta=5/8-epsilon/2, plus one actual
auxiliary prime from a fixed broad band
X^epsilon<q<=X^(J epsilon), J epsilon
sufficiently small. Split the auxiliary
prime into its O(L) ordinary dyads for
the raw upper (polylog cost only).
The full product covers at least
5/8+epsilon/3 of the log height, and
the same retained original-residual
good bracket holds by that theorem.
Thus (3) may be used uniformly with
gamma_max=max(beta/K,J epsilon) and
residual exponent <=3/8-epsilon/3.
The full actual parent pressure lower
above 5/8 likewise persists after
all these collision deletions.
It remains a specific positive
one-sided source, not a general
level-of-distribution statement.

## 3. Hughes near-full sources, including unequal growing prefixes

For the separately established R72 arithmetic
§4 single selected actual prime q and polylog
marker residual a, q~X/L^D for a fixed D and
a=L^O(1). All labels in the residual forest
are below X^tau for each fixed tau>0.
One may therefore remove repetitions within
q alone using (1): the bad q count is
O((X/L^D)^s X^((1-2s)tau)), each with at
most O(L^D) raw residual choices. This
is power-small on the true near-full
incidence lower X/L^C for any tau>1/7.
The full actual parent retains its
same moderate negative bracket and
near-full true child prime, and is
simple above this threshold.

In the fixed-K aligned multi-child version
§4b, all K genuine selected labels lie
in containing dyads of size
Y=(X/L^D)^(1/K) up to fixed-K factors.
The final prime dyad depends on the
previous prefix product but is contained
in one such fixed-ratio interval, which
can be used for the bad upper. The
actual residual is again polylog. The
raw fixed-K proof of Section 2 applies
with gamma_i=1/K+o(1) and beta=1+o(1).
For any fixed tau>1/(6K), deletion
therefore leaves the SAME genuine
parent supply X/L^C, with globally
distinct high labels and its inherited
true combined rare bracket. We neither
need nor assert relative AP counts on
these individual near-full products.

The optional growing-prefix version
of §4b is also amenable to a direct
nonlocal estimate. There
K=floor(k log L/loglog L), with fixed
k>0, u=L/(4K), the K-1 prefix actual
negative-Gaussian tags lie in
[e^u,e^(2u)], and the last genuine
prime q is in a dyad of size
V/B (V=X/L^D, B the literal prefix
product). Its logarithmic exponent
is between 1/2-o(1) and 3/4+o(1).
All the prefix genealogies and
polylog residual are below each
fixed polynomial threshold X^tau.

Fix a prefix. For Q=V/B, (1) bounds
the bad repeated-high-label last
primes by Q^s X^((1-2s)tau).
Thus for tau>3/28 (using s=6/5)
this costs a fixed power relative
to Q, uniformly in the prefix.
Summing over unrestricted ordered
prefix tags, the sum of Q is
V (sum_(e^u<=q<=e^(2u))1/q)^(K-1)
<=V C^K=V X^o(1), by ordinary prime
reciprocal summation. Multiplication
by O(L^D) residual choices produces
an adverse raw count X^(1-delta+o(1)).
Again arbitrary genuine prime
selection may already have been
made by Hughes; the bad set is
power-small compared with the
established inverse-logarithmic
true parent mass. The full actual
tree is globally simple above
X^tau on the remaining population.

There is a useful second threshold
in this growing-prefix case. Put
T0=e^(sigma u), sigma>1/3 fixed
and <1. For every fixed macroscopic
last prime q, count its actual high
labels >=T0. For one prefix label,
the harmonic weight of actual
roots in [e^u,e^(2u)] containing a
given t>=T0 is

    << e^(2(s-1)u)/t^s,

by dyad summation of (1); the
within-prefix repeat harmonic
upper is <<e^(2(s-1)u)T0^(1-2s).
Other prefix choices have total
harmonic mass at most C each.
Consequently deleting all prefix
self repeats, prefix-pair overlap,
and prefix overlap with the
actual macroscopic last tree
costs at most C^K poly(L)
exp(-delta u) in ordered prefix
harmonic weight, uniformly in
q, with delta>0 for sigma>1/3.
Here use the O(L^2/log T0)
high-label count of the actual
macroscopic tree. For fixed
q the aligning prefix product
B is <=V/q, so raw bad prefix
count is at most (V/q) times
this harmonic upper. Sum q in
its polynomial range (reciprocal
mass O(1)) and then the polylog
residual choices. The resulting
raw adverse incidence bound

    X C^K poly(L) exp(-delta u)

is smaller than X/L^A for each
fixed A since u>>log L and
K=O(log L/loglog L). Thus the
same true near-full parents
retain pairwise disjoint high
prefix trees, each simple above
T0 and not sharing such a label
with the large true child tree.
The residual is below T0.
This additional statement
does not assert that repetitions
within the macroscopic tree
itself disappear at T0 (only
the polynomial threshold
proved above does so).

## 4. Routing rare subpower base plus a broad Gaussian auxiliary palette

The R72 routing relative extraction
(7) has a different normalization.
Its base primes lie in Y<q<=2Y,
Y=exp(u), u=H^2, H=log L.
The number K of chosen base
occurrences is asymptotic to
theta L/u, with theta<1/2 near
one half fixed. Their nonnegative
weight is a_d=f^{*K}(d)/K!, with
0<=f<=1 on its actual rare
tag support, and exact harmonic

    S=sum_q f(q)/q,       H_base=sum_d a_d/d=S^K/K!.

The source includes the sublinear
iterlog bracket (possibly with
the stated normalized tilt f),
for which S>=Y^(-o(1)), or
the actual fixed-proportion rare
R68 tag family, for which
S>=Y^(-alpha+o(1)) with
alpha=delta_cost/a0<1/2
and f=1. In what follows use
alpha=0 in the first case and
that fixed alpha in the second.
All q are actual prime labels
with their original history, and
lambda truncations below use
this same normalized f. In
particular no restored true
exponential pressure weight is
used as a substitute for f.

Choose T0=Y^sigma with a fixed
strict margin

    sigma > ((s-1)+alpha)/s = (1+5alpha)/6.

This is feasible in both cases
with sigma<1. Under the actual
proposed independent ordered tag
draw h(q)=f(q)/(q S), the mass
of roots containing a prescribed
t>=T0 is, by (1), at most

    Y^((s-1)+alpha-s sigma+o(1)).

The within-draw repeated
high-label mass is at most
Y^((s-1)+alpha-(2s-1)sigma+o(1)).
For K draws, even though K
grows, log K=O(H)=o(u).
The O(poly(L)) high-label counts
and all pair union bounds
therefore give total collision
error eta_Y=exp(-c u) for some
fixed c>0. This refers to
the ordered proposed-product
law, not to independence of
true parent siblings.

Under the exact factorial
coefficient a_d the harmonic
fraction of the disallowed
multisets is precisely their
probability under these ordered
draws. Thus we may remove all
base products whose true high
trees overlap within or between
occurrences at T0, losing at
most eta_Y H_base harmonic
mass. Repeated root tags are
also removed. Keep their actual
nonnegative weights on the
rest. The routing elementary
closed upper and relative lower
(7) are valid for ARBITRARY
nonnegative preceding weights
on the indicated below-half
support, so the positive
above-half relative extraction
continues to hold for this
restricted genuine source.
We do not claim its exact
post-deletion factorability;
it is not needed for (7).

Now use the same one broad
actual Gaussian-negative
auxiliary prime q of routing,
in [X^epsilon,X^(R epsilon)]
with fixed reciprocal mass
bounded above and below. The
actual final residual is
a'=(p-2)/(d q). We can remove
ALL overlaps of a selected
base high label t>=T0 with
either the entire actual q
tree or the entire actual
a' forest, even on the
exponentially rare normalized
base support. For each FIXED
q,a', list their O(poly(L))
high labels. Under the same
proposed base draws the
probability of sharing any
of these labels is at most
exp(-c' u), by the preceding
actual ancestor count, uniformly
over q,a'. Equivalently

    sum_(d bad for this q,a') a_d/d
                   <= exp(-c' u) H_base,              (4)

using the original unpruned
base weights as a nonnegative
upper if necessary. The bad
label condition is a function
of the true trees, not of
a virtual residue.

For the raw parent
incidence upper, split d
into O(K+1) containing
ordinary dyads d~D0.
Their possible residuals
a' for fixed auxiliary q
lie in an interval of
length O(X/(D0 q)).
For each such actual a',
(4) and d~D0 give a total
bad coefficient sum
<= O(D0 exp(-c'u) H_base).
Sum over these ordinary
residuals; the factor D0
cancels. Then sum over the
broad q palette with
bounded harmonic mass and
the O(K+1) dyads. Dropping
primality of the parent
only in this positive
upper, the total deleted
normalized incidence is

    << X (K+1) exp(-c' u) H_base
          = o((X/L) H_base).                         (5)

Crucially there is no loss
of the enormous ratio
between the largest and
smallest base d, and no
use of an absolute log-
power error at the rare
mass. The number of
dyads has logarithm O(H)
and is harmless since
u=H^2. This proves that
the genuine relative
above-half source of
routing survives with
ALL its selected base
high trees pairwise
disjoint and not sharing
any high label at T0
with the actual auxiliary
tree or residual forest.
Neither auxiliary nor
residual is replaced by
a simulated prime.

One can also isolate the
auxiliary tree above
its own polynomial
threshold Q^sigma1,
sigma1>1/6, in each
auxiliary dyad q~Q.
For a fixed a' the
number of bad q sharing
one of its high labels
is <<poly(L) Q^(s(1-sigma1))
by (1). The auxiliary
within-tree repeat upper
is stronger at this
threshold. For d~D0
and q~Q the containing
interval for a' has
length O(X/(D0 Q)).
Summing the genuine
base weights on that
d dyad and dropping
parent primality in
the adverse upper
bounds this exception
by X times the base
harmonic mass on the
dyad times Q^(-delta1)
poly(L), delta1>0.
Sum the d and q dyads.
Since Q>=X^epsilon,
this is again o of
the relative lower
(7). The base tags
are below Q^sigma1.
Thus the auxiliary
tree can also be
internally simple
and isolated from
the residual above
its own indicated
higher cutoff.

For an absolute polynomial
threshold T=X^tau, take

    tau > (1-theta-epsilon)/7

and above the auxiliary
maximum exponent (automatic
in the tiny auxiliary
band of the construction).
All base and auxiliary
genealogies lie below T.
For every full modulus
D=dq the residual height
A_D=X/D is at most
X^(1-theta-epsilon+o).
Equation (2) gives the
raw repeated-high-label
exception on integer
residuals <=A_D times
a power-small factor.
Summing with the same
nonnegative full source
weights costs o of the
genuine (7) normalization.
This proves global high
simplicity of the entire
actual parent tree at
that polynomial cutoff,
in addition to the more
informative lower-cutoff
isolation of the selected
rare base trees.

All these deletions can
be performed on the same
true parent set as the
routing actual residual
condition |G(a')|<=L^3/4:
its exceptional weight
was itself o of the
relative mass, and our
additional exceptions
have that property on
the ORIGINAL normalized
incidences. The same
ordinary or restored
tilted weight lower
therefore applies to
the remaining distinct
parents, with the
same original literal
multiplicity division.
In particular the
fixed-proportion source
still has its original
power-sparse count and
the true negative bracket
G(p)=-delta_cost theta L+o(L);
it has not been upgraded
to inverse-log density
or a larger slope of
deficit by collision
pruning. We do NOT
assert residual-tree
internal simplicity at
T0 itself. This would
require a stronger
upper than the one
used above.

## 5. Exact scope of repeated near-full propagation and optional extra Gaussian layers

The near-full fixed-K
extraction above is also
a legitimate fixed-depth
propagation of moderate
deficits. Suppose an
actual child source
is supplied on every
sufficiently large dyad
of log-height v with
count >=e^v/v^C and
negative bracket
between fixed multiples
of sqrt(v log v/loglog v).
Fix K and form the same
K-1 true prefix primes
and last aligned true
prime in the near-full
product V of R72 arithmetic.
All their log heights
are L/K+O(log L) with
fixed K. The ordinary
harmonic-product lower
has another separately
fixed inverse-log
exponent. Fix the
external discrepancy
precision only AFTER
that exponent, then
choose the fixed marker
parameters; their O(log L)
height changes do not
hurt the child-source
dyad law. The actual
parent residual marker
cost is O(log L), so
the new negative bracket
has coefficient asymptotic
to sqrt(K) times that at
the child height. The
actual parent cohort
remains an inverse-log
density source. Repeated
for every separately
FIXED depth this gives
arbitrarily large fixed
coefficients at the
moderate sqrt(L log L/
loglog L) scale (choose
K or depth suitably
before L). The nonlocal
collision pruning in
Section 3 remains valid
on those genuine sources.
A single almost-full
child repeated for a
fixed number of steps
preserves its negative
bracket, up to marker
cost O_depth(log L),
but does not itself
amplify the coefficient.

This is not a uniform
growing-depth argument:
the proof books the
product of K inverse-log
child source losses at
each stage and then
needs a larger separately
fixed discrepancy
accuracy. Formally the
desired linear deficit
from the displayed
moderate scale would
need K^h of order
L loglog L/log L
across h layers of fixed
K. Even the optimistically
linear-in-K^h log-rarity
budget of this positive
product bookkeeping then
produces a source too
rare for any fixed
inverse-log discrepancy.
Already at one stage
an iterlog subpower-
rare tag product is
not supplied by the
absolute XL^-A errors.
These are limitations
of the proved relative
extractions, not a
matching lower on
all possible rarities
or a prohibition on
future arithmetic
improvement.

There is a short
additional conditional
relative induction for
the routing broad
Gaussian mechanism.
Let nonnegative weighted
preceding moduli d
be in a fixed support
range <=X^beta_*,
beta_*<1, and suppose
the genuine prime
incidence lower is
N>=c_j (X/L)H, where
H=sum weights/phi(d)
and c_j>0 is a fixed
constant. The routing
elementary closed upper
works throughout this
range by reducing its
fixed sieve cutoffs,
for example R=X^((1-beta_*)/10)
and z=R^(1/10), so
its interval remainder
still is power-small.
Write C_* for the
resulting fixed upper
constant. Use a broad
actual Gaussian palette
of harmonic mass M_f
bounded below and above
by fixed constants,
avoiding the finitely
many previously used
prime factors of each
d. In a fixed number
of prior high slots the
excluded palette mass
is o(1); disjoint
palettes are also
allowed. If
C_* exp(-M_f+o(1))<c_j/2,
the same argument as
routing (5)--(7) yields
new incidence >=
(c_j/2)(X/L)H. The
convolved new harmonic
mass is at most M_f'
H, M_f'=sum_q 1/(q-1)
over that palette.
Thus c_(j+1)=c_j/(2M_f')
is an admissible next
positive relative
constant. One uses the
previous genuine
aggregate lower, not
individual AP lower at
the new height. Ordered
source records or fixed
number multiplicity
normalization retain
the same relative
statement. This permits
iteration for any
prescribed fixed number
of stages for which
all the stated
conditions, including
the final polynomial
residual-height margin,
are separately supplied.

For example one may
choose a sufficiently
large but fixed harmonic
mass at the outset
so that the closed
error is smaller than
all the finitely many
relative constants,
and then a suitably
small tag upper exponent
to keep the final
height below beta_*.
This requires a very
wide logarithmic
palette ratio (the
available mass is
of order its log
ratio), hence its
minimum tag exponent
can be very small.
The lemma provides
no automatic ability
to push the marked
fraction arbitrarily
near one or gain a
fixed additional
linear negative cost:
the added genuine
Gaussian charges are
only O(sqrt L) per
fixed slot. Nor is
there a growing-stage
uniformity claim.
It is an explicit
conditional relative
iteration of the
already proved
broad-palette
mechanism, not a
new general prime
distribution theorem.

The nonlocal prunings
throughout this note
use actual child-prime
tree structure and
true aggregate
parent weights. They
yield positive
genuine high-simple
history supply in
the wider height
ranges, but do not
force the residual
to be prime, furnish
a uniform pressure
upper outside the
controlled brackets,
or supply new twin
terminals.
