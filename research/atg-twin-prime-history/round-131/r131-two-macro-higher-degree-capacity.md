# Two remaining macro factors at degrees seven through twelve

This is a higher-degree companion to the exact four-tiny-slot degree-six
R131 result, not an assertion of a signed comparison on all high degrees.
Retain every literal weight and incidence of R130/R131, h=.001,
delta=1/3650, original W'' and the actual shifted partner P or A.
For ell=5,...,10 consider the parents with exactly ell tiny slots and
two other prime factors. In particular the total degree is ell+2.
All selected pairs of actual tiny prime factors are counted, so one
parent contributes binom(ell,2) incidences in each orientation.

On this family we give a common actual upper for both the positive
and the negative W'' incidence mass, in units H, using precisely
the same positive shifted P+A multiplier 4.094:

| total degree | each of positive and negative mass/H, limsup less than |
|---|---:|
| 7 | 1.65045 |
| 8 | 1.80310 |
| 9 | 1.47552 |
| 10 | .95319 |
| 11 | .50510 |
| 12 | .22594 |

No subtraction of these two upper bounds is used. In particular
the remaining genuine >1.0483H net required after removing degree-six
four-tiny events can still fit into these capacities; there is no
new signed lower for the full original residual.

## 1. Only literal tiny-bit differences survive

Let the tiny log coordinates be t_1,...,t_ell with total alpha<=ell*h<=.01,
and the two macros a,b. Their joint subtotal >.98, since sigma>.99.
The exact degree-six check of the preceding R131 note applies to this
two-macro situation as well: any mixed pair in the lower range leaves
at most .01 of tiny coordinates with .02 margin to the cutoff, and
in the upper range leaves strictly less than .01. The other macro
cannot enter. A triple of two tiny and one macro in the lower range
leaves the same margin, and in the upper range is inactive because
the middle slot is tiny. Other mixed triples/pairs containing both
macros are too large. The macro singleton marks also vanish. All
pure-tiny triples are retained (the pin table exclusion cannot apply
to their tiny second slot). Thus only pure-tiny marks remain and
the raw B can only contribute on a macro boundary in (.48-alpha,.48].
There is at most one such macro, which is the smaller (a); the other
macro b is below .52 and the B gate is open. All these assertions
use literal cutoffs; the inequalities are with the actual sigma
in the slab before taking limiting integrals.

Write r0=.48-a in [0,alpha]. For any pure-tiny mark T of cardinality
s=1,2,3 its complementary subset expression, up to a fixed sign, is

    sum_{U subset of tiny slots outside T} (-1)^|U|
          1_(sum_{i in U} t_i <= r0-sum_{i in T} t_i).

This is the (ell-s)-fold forward/backward difference of a step,
up to translation. For B the difference is over all ell tiny
slots, multiplied by b<=.52. Tiny primes are below the eligible
logarithmic Lambda cutoff. The remaining two large weights have
opposite signs for B between the two partner types.

Here is the elementary common signed integral bound. If
D_n is the n-fold difference of 1_(r>=0) with positive increments
s_1,...,s_n, then

    integral |D_n(r)| dr <= 2^(n-1) min s_i.

Take the first difference in the shortest increment, whose L1
norm is that increment, and bound each succeeding difference
by twice the preceding L1 norm. For n>=2, integral D_n=0,
since the difference of an integrable function has integral zero.
Therefore its positive and negative integrals are each at most
2^(n-2) min s_i. Its entire support, including translation by
the selected mark, is contained in the boundary interval r0
in [0,alpha]. We use the full L1 bound for the raw B term because
it switches sign between A and P. For singleton/pair/triple marks
the coefficients on the two partners have the same sign (or
are zero on P for singleton); replacing each by its larger A
coefficient 1, 2.5, 30 suffices for the maximum positive **or**
maximum negative, respectively. The positive part of a sum is
at most the sum of the positive parts, and likewise negative.
Since ell>=5, all the mark differences have order at least two.

Thus a common upper for the integral over the macro boundary of
either sign envelope, per fixed tiny coordinates, is

    .52*2^(ell-1) min_i t_i
      +2^(ell-3) sum_{|T|=1} min_{i notin T} t_i
      +2.5*2^(ell-4) sum_{|T|=2} min_{i notin T} t_i
      +30*2^(ell-5) sum_{|T|=3} min_{i notin T} t_i.

Notice that a pure triple difference may have net signed integral
zero even though its two capacity bounds are positive. The envelope
argument does not subtract these bounds. It is valid for the
original two partner coefficients evaluated at each real row.

## 2. Actual incidence integral

Write lambda=log(h/delta). For n tiny coordinates denote their
unnormalized reciprocal integral of the minimum by K_n.
Layer cake, followed by a single substitution, gives exactly

    K_n = delta lambda^n + int_delta^h log^n(h/v) dv
        = n![ h-delta sum_{j=0}^{n-1} lambda^j/j! ].

Indeed use the incomplete gamma integral after v=h exp(-w)
and the endpoint exp(-lambda)=delta/h. For a mark of size s,
integrating the free selected tiny coordinates gives lambda^s.
The two orientations and the chosen unordered tiny pin pair,
with the remaining ell-2 tiny coordinates unordered, give factor
1/(ell-2)! on the ell independent reciprocal integrals. The other
two prime factors are ordered by the boundary a; their limiting
product denominator is at least (.48-ell h)(.52-ell h).
Consequently with the one common shifted multiplier 4.094 the
resulting bound for each sign is

    4.094/[ (ell-2)! (.48-ell h)(.52-ell h) ] *
     [.52*2^(ell-1) K_ell
      +ell*2^(ell-3) lambda K_(ell-1)
      +2.5 binom(ell,2) 2^(ell-4) lambda^2 K_(ell-2)
      +30 binom(ell,3) 2^(ell-5) lambda^3 K_(ell-3)].

Use the actual ordinary product of primes and the R123 shifted
positive upper exactly as in R130/R131. The tiny-slot integrals,
incidence multiplicities and the boundary boxes are all evaluated
on that physical population; none is a hypothetical joint
probability model for the prime partner. Fixed positive lower
bound delta on all slots permits the usual narrow boundary
enlargements followed by a limit. The attached exact rational
code upper-rounds K_n using the lower log series in the subtractive
formula and lambda with the upper log series, and verifies all the
displayed capacities.

With only one non-tiny macro and total degree <=41, every such
row with >=4 tiny slots vanishes: the total tiny coordinate sum
is at most .041, so the remaining macro exceeds .94; all tiny
subset choices fit, the macro never fits, raw B is gated off.
A parent with no macros of such degree is impossible. The
multi-macro cases and the exact two/three tiny cases are separate.
In particular these common caps cover a genuine high-degree
subsector, but not the whole six-plus signed residual.
