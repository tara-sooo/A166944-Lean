# R71: actual cofactor-chain constraints and distinct high labels in the genuine positive flow

This supplies a nonlocal arithmetic restriction beyond the
finite terminal-residue grammar. It controls overlap of
actual descendant prime labels by their literal ancestor
cofactor chains, with primality retained at every step
through a fixed finite gate. The resulting upper bounds
are used to prune the SAME real weighted source families
and then the SAME true parent progressions of R70/R71.
It is not an upper on all tilted prime pressure, and
it supplies no new twin-terminal lower.

## 1. Literal signed cofactor paths and exact finite contraction

For six-units put e(n)=+1 or -1 according as n is 1 or
5 mod 6 and r(n)=e(n)n. This is multiplicative.
For an actual nonterminal prime q and any actual child
prime t in its factorization D(q)=q-2e(q), the remaining
literal cofactor a=D(q)/t is a six-unit >=5 (a
nonterminal has at least two prime occurrences).
The exact signed relation is

    r(q)=2-r(a)r(t).

Consequently any path of actual primes
q=q_0 -> q_1 -> ... -> q_h=t has its genuine signed
ancestor values uniquely determined by the terminal
path label t and the successive positive cofactors
a_i>=5. There is NO independent factor two per
step for choosing the signs. Put B=product a_i,
with B=1 for an empty path. Expanding the affine
relations and using a_i>=5 gives

    |r(q)-(-1)^h (product_i r(a_i)) r(t)|
         <= 2 B sum_(j>=1) 5^(-j) = B/2.

In particular

    B(t-1/2)<=q<=B(t+1/2).                            (1)

This is an actual integer bound uniform in path
length, not a depth-dependent approximation.
Every child is smaller: t<=D(q)/5<q.
An actual t equal to the root q is the empty path,
which will be included in all descendant counts.

We can bound the parameter count more sharply
than simply summing unrestricted ordered
factorizations. Fix the ordinary prime gate

    M0=5*7*11=385,     J0=(Z/M0 Z)^*,     s=6/5.

When t>11 all genuine prime labels along its
ancestor path are units modulo M0. For unit b
and unit b' define the positive cofactor-path
transfer column by the sum of a^(-s) over
literal positive six-unit a>=5 with

    b'=2-r(a)b mod M0.

Discard nonunit outputs. Actual prime paths
therefore follow these transitions. The full
weighted column sums have an exact certified
upper lambda<1. Here is a reproducible small
integer certificate, not a floating calculation.

Put H0=6M0=2310. For each signed cofactor
residue u mod M0 the allowed a are exactly
two progressions a0+H0 n (n>=0): the minimal
a0>=5 with a0=1 mod6,a0=u mod M0; and
the minimal a0>=5 with a0=5 mod6,a0=-u
mod M0. For each such progression

    sum_(n>=0) (a0+H0 n)^(-6/5)
       <= a0^(-6/5)+(a0+H0)^(-6/5)
                         +(5/H0)(a0+H0)^(-1/5).

The last term is the decreasing integral
from n=1 to infinity. Set D0=10^8 and
upper bound each A^(-k/5) by U_k(A)/D0,
where U is the least positive integer with

    U_k(A)^5 A^k >= D0^5.

Use k=6 for each initial term and k=1 for the
tail. Binary search and this integer inequality
determine rational upper bounds without
root approximations. If F(u)/(H0 D0) is
their summed upper over both progressions,
the upper column at b is

    sum_(u mod M0: gcd(2-u b,M0)=1) F(u)/(H0 D0).

The accompanying signed_cofactor_chain_gate_cert.py
checks every unit b and obtains the exact
rational maximum

    lambda = 5612044919/5775000000 < 1

(attained for the rational upper column at
b=2). It checks the required fifth-power
integer inequalities and the final strict
integer comparison. This is finite arithmetic
for an upper bound on an INFINITE cofactor
sum with an analytic integral tail; it is not
a finite sample of actual primes.

The sum of products B^(-s) over all length-h
admissible cofactor words from any starting
unit state is at most lambda^h by induction
on h. Thus the sum over ALL lengths, including
zero, is bounded by C0=(1-lambda)^(-1),
uniformly in the starting state. We use this
as an upper over path parameters; every true
prime ancestor path at t>11 is included, but
most admissible words need not produce true
primes.

For a different exponent s>1 and depth at
most a FIXED h, no gate is necessary: the
corresponding parameter weight sum is
uniformly finite from the convergent sum
of a^(-s). Below the all-depth statements
use the certified s=6/5; fixed-depth
statements can instead use any s>1
with constants depending on that depth.

## 2. Actual ancestor and branching-repeat counts

For a genuine prime label t>11, every actual
root q<=2Y having t anywhere in its unfolded
tree admits one of the above paths. Equation
(1) bounds its cofactor product by O(Y/t).
Rankin with the uniform path weight bound
therefore gives

    # {q<=2Y true prime: t occurs in its tree}
         << (Y/t)^s                                  (2)

when t<=2Y (otherwise zero). Every sequence
with its endpoint t determines at most one
actual signed root. The empty word accounts
for root q=t. Counting all qualifying paths
only overcounts the roots.

A stronger estimate holds if t occurs at
least TWICE in an actual tree, counting
literal multiplicities even at equal labels.
Two occurrences of t cannot be ancestors
of one another since labels strictly decrease.
At their first branching vertex v choose
the two child occurrences on their paths;
their labels x1,x2 may be equal. Let B0 be
the cofactor product on q -> v, B1,B2 the
products on x1 -> t and x2 -> t (any of
these paths may be empty). The product C
of the other actual siblings of v is a
positive six-unit, possibly 1. The exact
branching relation is

    r(v)=2-r(x1)r(x2)r(C).

Thus t and the three cofactor words and C
determine v and then q uniquely in signed
coordinates. No unrecorded sign or distinct
child-prime assumption enters this count.
Equation (1) on the three paths and
v=C x1 x2 + O(1) show uniformly

    B0 B1 B2 C << Y/t^2.                             (3)

Indeed x_i>=B_i(t-1/2),
v>=C x1 x2-2 and q>=B0(v-1/2);
t>11 absorbs these fixed errors. For
fixed t the three path weight sums are
bounded uniformly, even though the starting
state for B0 depends on the other choices.
The ordered tuple count subject to (3)
is at most

    O((Y/t^2)^s) C0^3 sum_(C>=1) C^(-s)
        << (Y/t^2)^s.

This is just an upper count of genuine
parameters using positive Rankin. It does
not assume different branches independent,
or claim the relaxed ancestor words are
actual primes. Summing over t>=T>11
(upward over all integers is harmless)
gives

    # {q<=2Y: some prime t>=T occurs twice}
         << Y^s T^(1-2s).                            (4)

For depth at most fixed h, bound the same
three path lengths by h and use any s>1.
This gives the analogous fixed-depth
ancestry and repeat estimates.

## 3. Power-small weighted collision cost on the actual rare bracket

In the real child dyad Y<q<=2Y consider
any selected actual bracket weights v(q)
with 0<=v(q)<=Y^(-1+o(1)) uniformly.
This includes both R70/R71 ordinary
reciprocal weights and their actual
critical pressure weights on the stated
two-sided rare deficit bracket, as well
as any dominated trimming of either.
Put T=Y^sigma, 0<sigma<1 fixed.

From (2) the total such weight of child
roots containing a prescribed t>=T is at
most

    Y^(s(1-sigma)-1+o(1)).

From (4) the total weight of roots with
some repeated t>=T is at most

    Y^(s-1-(2s-1)sigma+o(1)).                        (5)

For s=6/5 the first exponent is
1/5-6sigma/5, negative if sigma>1/6;
the second is 1/5-7sigma/5, negative
already if sigma>1/7. These are actual
weighted upper bounds, not bounds on
arbitrary hypothetical independent
siblings. More generally if a critical
pressure band has G(q)>=-epsilon log Y
and weight q^(-1) exp(-G(q)/b) for
fixed b>0, add epsilon/b to these
exponents. We do NOT assert that the
bounds are small on the entire
unrestricted pressure without a charge
or weight maximum control.

The number of individual high occurrences
in any one actual q tree is also controlled.
At one internal parent p,

    product_child (q_i-1) <= D(p)-9 <= p-7 < p-1,

because there are at least two factors
>=5, and grouping one against the rest
gives the displayed subtraction. Induct
on depth to bound the sum of log(q_i-1)
over all literal vertices at any fixed
depth by log(q-1), with terminated
branches simply omitted. Thus at most
O_sigma(1) high occurrences t>=T
occur at each depth. Every nonterminal
child satisfies q_i<=(p+2)/5, so
there are O(log Y) possible depths
before a high path stops. The total
number of high labels visited by one
actual child tree is O_sigma(log Y).
These bounds count occurrences, so
also upper their number of distinct labels.

Consider the proposed source-product
probability of R70/R71, with actual
child dyad labels whose dominated
trimmed total weight W is at least
Y^(-o(1)). In K independent proposed
draws from the normalized source
weights (not an actual sibling-
independence assumption), suppose
log K=o(log Y). For any first draw,
the number of high labels is
O_sigma(log Y); the probability
a second draw contains one of
these labels is bounded, by (2)
and the weight upper, by

    Y^(s(1-sigma)-1+o(1))

including the O(log Y) and W^(-1)
factors. Also (5) bounds the
probability of a within-draw repeat
by Y^(s-1-(2s-1)sigma+o(1)).
Consequently with

    delta = s sigma-(s-1) = (6sigma-1)/5 >0

the union probability over all
draws/pairs that ANY high label
repeats within or across the
selected actual trees is at most

    Y^(-delta+o(1)).                                 (6)

The within-draw exponent is strictly
more favorable than the across-draw
one. In particular repeated root
tags themselves have been excluded:
the root q is one of its own high
labels. Thus on the remaining
source products the selected true
prime trees are pairwise high-label
disjoint at ALL depths and each is
itself high-label simple. For any
fixed depth h, choosing s>1 arbitrarily
close to one gives this conclusion
for every fixed sigma>0, with powers
depending on h,sigma. The all-depth
threshold is sigma>1/6 above.

## 4. The same height-capped positive state flow, with collision-clean sources

For R70 uniform-state trimming, each
independent proposed child has signed
state exactly uniform over the same
unit group J of the actual source
modulus M, so its product state has
mass 1/|J| before exclusions.
If

    |J|<=M<=Y^kappa_c,      kappa_c<delta,             (7)

with a fixed strict margin, subtracting
the entire error (6) still leaves
(1-o(1))/|J| for EVERY target state.
The old polylogarithmic child-scale
moduli of R70 certainly satisfy (7).
The height/label conversion is unchanged:
the K roots are distinct actual primes,
their unordered product has exactly K!
ordered representations, all remain
within the same product height range,
and the dominated weights sum on the
retained distinct actual products to
the same lower up to 1-o(1).
The property is on the fixed actual
trees of the selected labels, independent
of permutations of the selected roots.

This also applies to the R71 lead two-
tag polynomial-modulus construction,
where there is only a dense set B of
good classes, rather than all unit
classes. For any product residue s,
there are (1-o(1))|J| ordered good
class pairs (b,s b^(-1)). Normalizing
the equal per-good-class trimming gives
product residue probability at least
(1-o(1))/|J|. For each of the two
positive mass choices in that note
separately, the initial individual
weights are Y^(-1+o(1)), their trimmed
total is W>=Y^(-o(1)), and K=2.
Thus (6) deletes o(1/|J|) under
(7). Their common retained set of
actual distinct pairs is determined
only by their actual high trees,
not by which auxiliary weights
are used for the positive lower.
Both weighted product lower bounds
hold on this same collision-clean
actual support. For two child primes
in one common sign their signed
product is their numeric product,
as in the R71 lead flow.

In the R71 lead notation
Y=X^(beta/2), M<=X^kappa, condition
(7) reads

    2 kappa/beta < delta,

in addition to all the original
modulus, forced-factor and conditional
moment margins. We may decrease kappa
to meet it. It is not automatic
from a merely small polynomial
modulus, nor inferred by replacing
the absolute collision error by a
relative one. Each source d still
has the original height and all
its chosen true child tags and
charge bracket. Thus the same GRH
parent progressions and the R70
conditional good-residual estimate
or the R71 arithmetic all-class
good set with its exact forced
factor g=(r-2e,M) are available.
The source count and pressure
incidence division are exactly as
before. This gives the same
positive real parent-state/source
product-state lower on a refined
support with all selected high
trees disjoint, not an independent
prime-terminal supply.

## 5. A further actual residual restriction; full-tree distinction in a fixed-power region

Fix any retained source product d
from Section 4 and its selected
literal high-label set T_set. It has
O(K log Y) distinct labels, all
t>=T=Y^sigma. Each lies in a selected
actual prime tree; it is not a
hypothetical prime divisor tag.
For the true parent progression in
the R70/R71 construction write

    p=d a+2e,       a=(p-2e)/d,       A=X/d.

The parent count is comparable to
A/(L phi(M)), L=log X, because the
same individual GRH progression
estimate applies and d/phi(d)=1+o(1).
The actual integer residual a lies
in one residue class modulo M and
has height and interval length
comparable to A. In particular no
ordinary density assumption about
its factorization is made here.

First, by (7) we have t>M for
every selected high label, so the
integer upper for a divisible by
a particular t is O(A/(Mt)+1),
regardless of whether the mod-M
class itself is a unit. Divide by
the true parent count to get

    bad fraction << L/t+L M/A.

Summing over T_set is o(1) in the
R70 subpower source scale and
the R71 fixed-power source scale.
Explicitly K log Y=O(L), T grows
faster than every fixed power of
log X in R70, and A/M has a fixed
power margin; in R71 T is a fixed
positive power and all those
margins hold. We can therefore
exclude ALL events t|a for these
selected high labels, even if
t was itself a chosen source
prime. This does not require GRH
for a larger modulus dtM, and
it rules out any literal direct
residual occurrence of a high
selected-tree label. Removing
o(1) of the whole true progression
preserves the same positive
conditional good fraction used
in R70/R71.

For overlap with DEEPER residual
genealogy we obtain a useful
stronger conditional statement.
If t from T_set occurs anywhere
in the actual residual forest
(of the genuine prime factors
of a), some actual prime z|a
has t in its tree, including
z=t. Counting by dyads via (2)
up to 2A gives

    # such z <= 2A << (A/t)^s,
    sum_(such z<=2A) 1/z << A^(s-1)/t^s

when any such z exists; otherwise
the event is empty. The second
bound is a geometric dyad sum
because s>1. Each z>=t>M is
coprime to M, so a divisible by
z in its specific M class has
integer count O(A/(M z)+1).
After summation and normalization
by the same true parent count,

    bad fraction for this t
              << L M A^(s-1)/t^s.

A union over T_set therefore
bounds the total overlap of the
residual forest with the selected
high trees by

    O(L^2 M A^(s-1)/T^s).                            (8)

This estimate may be large; do
not apply it as power-small
without the explicit height margin.

We can similarly control REPEATS
inside the residual forest itself.
If t occurs twice there, either it
occurs twice within the tree of one
prime factor of a, or in the trees
of two literal prime-factor
occurrences of a (their labels
may coincide). In the first case
use the three-chain branching
parameters of (3) together with
the extra ordinary outer cofactor
a/(that prime factor). In the
second case use the two chains
from those two prime roots to t
and the remaining ordinary
cofactor. These extra parameters
are positive integers, with 1
allowed; their Rankin sums at
s>1 are bounded by zeta(s).
The product bound in both cases
is O(A/t^2). Hence the number
of residual integers <=2A
with any repeated prime label
t>=T in their whole forward
prime-factor forest is

    << A^s T^(1-2s).

Here we may drop its M class in
the positive upper. Normalizing
by the same true parent count
bounds the bad fraction by

    O(L M A^(s-1)/T^(2s-1)).                         (9)

Since 2s-1>s, (8) and (9) are
both power-small under the
single fixed strict height
margin T^s > M A^(s-1) times
a fixed positive power of X.
In the R71 lead fixed-power
pair-source range this reads

    s sigma beta/2 > kappa+(s-1)(1-beta).             (10)

It is compatible with a
subrange of the other strict
conditions. For example
beta=.45 and sigma=.5 give
left side .135 at s=6/5,
and the right side .11+kappa;
choose kappa<.025 and also
below every separate R71
modulus and conditional
moment bound, with theta
between beta and 1/2.
The example is about compatible
exponents, not a new assertion
outside those proved ranges.

Under (7),(10) the positive
source and parent selection
can therefore be made with
the ENTIRE actual parent's
unfolded high genealogy
(t>=T) having no repeated
prime labels: within the
selected child trees and
between them by Section 3,
between them and the residual
forest by (8), and within
the residual forest by (9).
The parent itself is larger
than every descendant by
strict descent, so it cannot
cause a repeat. The selected
conditional good fraction
and all original pressure
weights and fixed-state
bounds survive these
power-small exclusions.
A large forced factor in the
cofactor is not denied by
this statement: the chosen
margin M<T puts its own
prime factors below the
high-label cutoff. In the
R70 subpower child scale
(10) does not hold; there
we proved only the
selected-tree disjointness
and literal direct residual
exclusion, not this
full-tree extension.

## 6. Remaining arithmetic gap

These are nonlocal prime path,
branching and residual inequalities
on actual prime-factor labels.
In particular the positive
iterlog weighted supply in the
indicated subranges persists
even after excluding high-label
reuse, and cannot be dismissed
as an independent-sibling or
high-repeat artifact. The
weighted upper (5) is only
for specified charge bands/
weight maxima, not a uniform
upper for every large-deficit
prime root. Low genealogy
labels, including the finite
terminal palette itself, can
still merge many times. The
selected source only carries
a prescribed fixed fraction
of the parent's log height;
the remaining true cofactor
has controlled charge and
the stated overlap restrictions,
but it is not forced to be
prime or to have a specified
full factorization. No
contradiction to finite E,
or true adjacent-prime
comparison, follows from
the present high-label
packing estimates alone.
