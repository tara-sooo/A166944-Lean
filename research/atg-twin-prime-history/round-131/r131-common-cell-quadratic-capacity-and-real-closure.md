# A common-cell quadratic-cap LP with the genuine closure insertion

This note uses the fixed R124 coefficients and the R129 genuine closed
negative submeasure. All comparisons are in the original units H=Pi_2 x/L
and one physical orientation, until a sum of orientations is specified.
The aim is to test the strongest common-cell positive constraints already
supplied by the old sieve, not to assert a new fixed-shift joint lower.
In particular capacities are shared by the P and A partners, not two
independently attainable upper bounds.

## 1. The exact cell Gram constraints supplied by the original sieve

Fix a genuine parent degree and a fixed exponent-profile cell C, with
all coordinates strictly above the original delta=1/3650. Write I(C)
for its ordinary ordered prime-product integral (density prod 1/t_i,
on sum t_i=1). The same argument applies with any bounded nonnegative
profile weight in place of the cell indicator. Let p be the limiting
L P(y)-mass divided by H, and da(t) the limiting L A(y)-mass divided by
H with actual smaller opposite semiprime exponent t. Here .01<t<=.5.
The original A tends to t on t<=.48 and to 1 on t>.48.

R123 response.md (1)--(5), fixed R125 commit 1a61a5e..., gives not just
the scalar 4.094 multiplier, but the cross form for all fixed
Selberg radii x^a,x^b, a,b<1/4. Put s=1/a>=4 and u=1/b>=4 (including
4 by the strict-slack limit). The limiting response on a true slab
prime is 1; on an actual A partner it is min(1,s t). Therefore the
actual joint matrix on every finite list of s has the constraint

    p 1 1^T + integral [v(t)v(t)^T/A(t)] da(t)
      <= I(C) [min(s_i,s_j)]_(i,j),                       (1)

where v_i(t)=min(1,s_i t) and <= means positive-semidefinite order.
Indeed insert any real linear combination of the original Selberg
vectors, use their exact cross main, and discard all integers outside
the genuine P and A support from its nonnegative square. The modulus
bound is still strictly below the ordinary square-root level at
every fixed set of radii; the number of radii is fixed before x.
The normalization follows from W_C~x I(C)/(2L) and the cross density
2 Pi_2/(max(a,b)L). The same common parent cell is used in every
entry. No factor independence of the two true endpoints is invoked.

The independent R128 restricted-A pin upper gives, for every interval
J strictly in (.01,.48], another actual joint upper

    a(J) <= I(C) integral_J 2/(.5-t) dt.                  (2)

Above .48 the density is 2/[t(.5-t)] since A=1. Use fixed subintervals
away from .5 and pass to the limit if needed. Both formulas come from
the same true prime-product parent distribution and the actual
opposite prime factor pin; see R128 section 2. In a finite LP one can
test (1) against finitely many vectors and (2) against finite bins
without changing their validity. The cap P+A<=4.094 I(C), and the
same-cell frozen positive response constraints built from such
quadratic forms and positive pin completions, also follow by their
original proofs. A finite LP using these necessary upper constraints
alone does not characterize genuine shifted rows.

## 2. Whitening yields a simple common real Hilbert space

Normalize by I(C)>0. Realize the kernel min(s,u) as the Gram of
u_s=(2,1_(4,s)) in R direct-sum L^2(4,infinity). The observed
prime feature is (1/2,0). The actual normalized A feature is

    r_t=(2 sqrt(t), sqrt(t) 1_(4,1/t))      .01<t<.25,
    r_t=(1/(2 sqrt(A(t))),0)               .25<=t<=.5.

Its inner product with u_s is exactly v_s(t)/sqrt(A(t)).
Thus (1) is equivalent to the corresponding positive covariance
operator of these features being at most the identity (the span of
the u_s is dense). For t<.25 the feature has norm one and
inner product

    <r_t,r_v> = sqrt(min(t,v)/max(t,v)).                     (3)

All response data for t>=.25 lie on the one base axis. Referring that
axis to t=.25 identifies its total squared-weight mass with a single
atom at .25; the prime mass likewise contributes p/4 there. These
are simultaneous, not separate two-leg prices.

## 3. Exact profile model and the genuine closure addition

In R126's matched-block C* model, normalized to the *same* parent
cell's I(C), the positive measures have precisely the following
limits, by the actual PNT product-box argument of R128
actual-scalar-input-countercontrol.md:

* even parent degree: p/I(C)=2, a=0;
* odd parent degree: p=0, da/I(C)=2 dt/(1-t) for .01<t<=.48,
  and 2 dt/[t(1-t)] for .48<t<=.5.

This uses genuine prime-product coordinates on the two sides but
does not assert that their difference is two. In particular the
synthetic mass in an odd parent cell has lower exponent t<.25
density 2/(1-t) in (3), and its single base atom at .25 has mass
(1/2) integral_.25^.5 dt/[t(1-t)]=(1/2)log 3.
For even parents the feature covariance is just the base atom of
mass 1/2. These formulas hold for every degree, including 6--37:
they are not a new simulated primality criterion.

Add the R129 actual robust closure submeasure to this model,
and its transpose. Its actual degree 2--4 forward parent and true
A neighbor are exactly as in R129 section 1. That section proves
the ungauged robust negative mass >.09789 H; hence its multiplier
to e0=.06966 satisfies tau<.712 for all sufficiently large x.
Forward opposite t<=.079; the reverse orientation has a nonzero
A partner only at forward degree two, and then t<=.08. The new
A contribution in each parent profile is nonnegative and bounded,
using (2) on the actual support before the positive insertion, by
the measure with density

    tau * 2/(.5-t)                                         (4)

on the specified t range. This is a true bound on the inserted
submeasure, not a distribution assumption on it. Both orientations
are checked using their own profile cells. There is no new P
partner and no new PP atom. The old synthetic contribution to the
two-label closure event is negligible, as in R128.

Even-parent cells have normalized covariance norm bounded by

    1/2 + .712 * integral_.01^.08 2/(.5-t) dt
      < 1/2 + .712 * 2 (.07/.42) < .738.

Here we used the trace bound for the additional features, which
have norm one in their whole support. In odd-parent cells only
the forward degree-three closure can be added. The positive
covariance is dominated by the one from the measure

    d mu(t) = [2/(1-t) + .712*2/(.5-t) 1_(t<=.079)] dt
                   (.01<=t<.25),
    mu({.25}) = (1/2)log 3.                               (5)

Even the full addition (5) passes the continuum of quadratic
constraints (1), with a uniform strict margin. Here is a fully
rational finite upper for its operator norm.

Partition [.01,.25] into the 24 intervals of width .01 and
append the base atom. Use the kernel (3). For different bins i<j
its entry is bounded by sqrt(b_i/a_j), where [a_i,b_i] are the
bin endpoints; for a common bin use 1. The same rule applies to
the .25 atom. Upper-bound each bin mass in (5) by the trapezoidal
integral of its convex reciprocal density, clipping the added
part at .079; the atom uses log3<1.09861229 (certified in the
script by the positive atanh series with its rational tail).
Upper-bound each square root by rounding UP at denominator
100000. For this nonnegative symmetric upper kernel K_ij, with
rational upper masses m_j, the weighted Schur test is

    sum_j K_ij m_j f_j / f_i < .985  for every i,

where the positive integer list f is

    482,578,650,705,750,785,814,838,859,878,896,911,
    926,939,951,961,971,979,986,992,998,1002,1006,1009,1000.

The companion script checks all inequalities exactly. For the real
operator in (3), take f(t) constant on each bin. The same Schur
bound holds for its true, smaller kernel and masses, proving norm
<.985. Equality of the nonzero norm of the feature covariance
and of its feature Gram kernel follows from the elementary
S*S/SS* identity for the integral feature map. This supplies a
certificate for *every* finite set of response radii and weights,
not a numerical test of a sampled list of Selberg polynomials.

The common cap P+A<=4.094 I(C) by itself is also respected:
the even base mass is 2, and its extra normalized A mass <.238;
the odd base A mass is
2 log(.99/.52)+2 log(.52/.48)<1.975 by log(1+h)<h,
and again the extra mass is <.238.

## 4. Same-cell capacity-compatible insertion of the real rows

A separate caution is that keeping every original synthetic A
row in an odd closure cell may violate the *more localized*
restriction (2), since tau need not be <=1/2. There is a direct
cellwise repair paying the actual mass.

For rigor at the limiting-profile level, take any subsequence on
which the actual inserted positive profile measures converge.
The profiles for the insertion have fixed degrees 2--4 and all
prime log coordinates in fixed compact positive ranges. On every
parent/opposite rectangle the upper (2) holds, with its bare
ordinary parent integral and the same tau. Boundaries in this
range have zero mass under that product upper; thus by standard
rectangle approximation the limiting inserted measure a is
absolutely continuous with respect to the ordered parent simplex
measure times dt, with density bounded by tau*s(t), where
s(t)=2/(.5-t) on the small opposite band. Equivalently one can
apply this argument to arbitrarily fine fixed cell partitions,
taking x to infinity first. All original discrete correction
coefficients are constant off finitely many linear boundaries,
and their raw log coefficients are continuous within those cells.

In an odd closure parent cell, the synthetic density on precisely
that band is c(t)=2/(1-t). Delete ONLY synthetic mass with density

    r=(c+a-s)_+ .                                         (6)

This is legitimate: since c<=s and a<=tau*s<s, r<=min(c,a).
It never deletes any of the inserted actual closure rows. Their
full observed negative closure mass e0 H is therefore retained.
The new total c+a-r is <=s and >=c at every joint profile. Other
bands are unchanged; even parents have no synthetic A here and
need no deletion. The reverse of a synthetic deletion has no
P or A partner, because the original parent was of degree three.
One may therefore delete the two orientations of the same synthetic
physical pairs. The even actual degree-two reversal is checked
separately by the preceding even-parent bound. No unrelated
positive row mass is reallocated between cells.

All quadratic tests remain satisfied after (6), since covariance
is positive and the deletion is nonnegative. Every restricted
partner cap (2), and hence also every positive response upper
built by the original square-plus-pin completions, is restored.
The two-orientation P+A bound still holds by the same estimate.
This is a feasible family of limiting coarse same-cell capacity
constraints on an actual-plus-synthetic measure, with the
genuine closure insertion itself present. It never asserts that
the whole modified measure is the true shift. For any fixed
profile partition, the deletion can equivalently be implemented
on synthetic mass in those bins with arbitrarily small enlargement
error by first passing to the subsequential limit and then refining.

Importantly, the *net* positive increase in each amended cell is
still a definite portion of the genuine addition. Since
c/s=(.5-t)/(1-t)<=1/2,

    a-r=min(a,s-c) >= (1/(2*.712)) a = (125/178) a.        (7)

Thus at this stage the modification cannot covertly erase the
true closure contribution through an arbitrarily large
same-cell negative deletion. All nonnegative scalar lower inequalities of the old C* which
are integrals against the named P/A-weighted profile measures
(or their positive response weights) are retained. This is not
an assertion about arbitrary unweighted or reverse-partner-free
tests. The signed short-divisor moment equalities and global Z,Y,X
equalities are NOT thereby restored.

## 5. Consequence for the actual free-amplitude capacity test

Use the genuine functional F=Z+Y/2 from the companion
closure-functional-free-amplitude-capacity.md. Its lower
F/(L A)>=1/4 holds on every actual robust inserted row and
depends only on its same complete profile. The reverse is
nonnegative. In (6) synthetic mass is deleted in exactly those
same profile cells and opposite band, with the same coefficient
in the limit. By (7), the net increase of the global F divided
by H is consequently at least

    (125/178) * e0/136 > .0003596 .

This remains strictly larger than the old five-direction
maximal available negative F < .000345725 on their original
actual A partner band (.149,.150). Hence even this natural
capacity-compatible same-cell deletion followed by
nonnegative compensation in the old five discrete directions,
at totally free amplitude and broadened parent profiles,
cannot restore the two exact global correction equations.

## 6. What the coarse LP does and does not decide

We have enforced continuum same-cell positive quadratic
constraints, their localized actual opposite-pin bounds,
and added a genuine closed submeasure before any compensation.
All these capacities are necessary upper bounds, not joint
supply lower bounds. The original old C* also passes them on
every degree-six-or-higher cell, with P/A masses shown in
section 3 and no true PP atom. The same-cell constraints alone
therefore do not force a new positive prime-pair supply.
Even after the true closure insertion, a coarse model can
remain within them, as section 4 shows.

What fails is the specified old five-direction restoration,
not every possible restoration on degree 6--37, every exact
short-divisor moment, or every variable partner band. In
particular this is not a proof of feasibility or infeasibility
of the entire global constrained LP with all old signed
equations. Such a claim would require a genuinely expanded
direction set and its signed same-cell constraints. The
remaining true fixed-shift signed W'' upper is still open.
No Lean proof or new external analytic input is claimed;
everything finite in the certificate is exact rational arithmetic.

