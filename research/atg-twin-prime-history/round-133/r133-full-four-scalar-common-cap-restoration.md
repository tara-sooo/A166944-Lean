# Full four-scalar restoration under the common-cell positive capacity constraints

This is a refinement of the scalar countercontrol, not an actual-shift
estimate. It restores *all four* original global signed equations
after inserting the genuine R129 closure submeasure, using an explicit
nonnegative synthetic remainder on actual integer factor profiles.
It respects the common-cell quadratic and individual A-pin positive
bounds of R131, not separate attainable P and A capacities. No PP
atom is introduced. The full exact low-label laws and all other
conditional distribution data are NOT asserted for the resulting
measure; see the last section. Thus this is an obstruction to a
specified coarse capacity LP, not the final obstruction to twin supply.

Use exactly the R124 definitions, H units and two orientations.
Throughout, odd/even parent means the parity of its factor count
Omega(m), not its integer parity (all relevant integers are odd).
Write the target four entries as (R-Q_AA,Z,Y,X)/H. The original
matched-block C* of R126 has limit (beta,0,0,0) and no PP or AA
atom. Relative to it, retain the actual R129 robust closure
submeasure scaled to forward negative W' mass e0=.06966 H
and its transpose. Its scaling tau is <.712 as in R131.

## 1. Sharper bounds on the genuine increment, at its actual signs

First repair the *same full profile* A-pin capacity as follows,
only on odd closure parent degree-three cells. Write c(t)=2/(1-t)
for the old synthetic A density relative to the ordinary parent
measure, a for the inserted actual profile density, and
s(t)=2/(.5-t) in its low opposite band. Section 4 of R131
common-cell-quadratic-capacity-and-real-closure.md proves existence
and a<=tau*s by rectangle domination, with the limit taken before
refinement. This time remove synthetic density min(c,a), so the
new density is max(c,a)<=max(c,tau*s); the real inserted closure
rows themselves are never removed. On the interval .01<t<=.079,
max(c,tau*s) is bounded by .712 s since c/s<=1/2.
Every amended cell still has at least its old positive density.
The net (new minus old) addition in each profile is a nonnegative
fraction of the actual addition. Even parent cells and the
degree-two transpose need no deletion. The deletion's transpose
has no P/A partner because its original parent degree is three.
All exact coefficients of the deletion are evaluated on the
same full profile (finitely many boundary hyperplanes have
zero mass by the actual positive-cap bound).

Denote the remaining increments by D_B,D_Q,D_Z,D_Y,D_X,
where D_B is R/H increment and D_Q is Q_AA/H increment.
Set D_R=D_B-D_Q. The following uniform bounds are better than
the independent rectangular bounds used in R129:

    -2e0 <= D_Z <= 9e0,
    0 <= D_Y <= (13/3)e0,
    -(4/11+.16)e0 <= D_R <= (4/3)e0,
    D_X=0.                                                (1)

Here is a pointwise derivation before averaging. On a robust
forward degree-two row, B=Y=X=0, Z_A/L=1, so -W'/LA=1.
Its transpose only adds Z, by at most eight times this
forward mass (actual opposite lower exponent >.01, parent
pin <=.08). Its two-log AA increment is at most .16 times
the forward mass, including both endpoint logs. There is
no nonzero AA increment from forward degree three or four.

On a degree-three parent the only possible short pair is
the pin r and the smaller cofactor a, since any two short
pairs force total <.96, and the other two cofactors alone
have sum >.91. When that pair is short, B=Z_A=0, Y_A>=1.
Indeed the largest slot is >=.52 (so the B gate is closed
or its complementary sum is short at the boundary); the
pin and the other eligible mark cancel against the pair.
When no pair is short, a>.48-r>=.40, so Z_A/L=1 and Y=0.
On the retained cases B/L lies between -.08 and .52:
if the gate is closed B=0, if both cofactors are large
the small slot is the only negative Lambda coefficient,
and if only one is large B is that slot. The all-small
full-unit-loss case was explicitly omitted in R129.
Thus negative W'/LA>=.48 in the no-short case. These
calculations are at sum one, with strict finite-profile
boundaries treated by the usual enlargement limit.

For degree four the retained condition says its smallest
triple is long. By R131 closure-functional-free-amplitude-
capacity.md, r+a and r+b are lower-range short, the second
above .20. Therefore Y_A/L>=6.5. The only optional short
pair is r+c or a+b, never both. With the eligible count
2,3 or4, the exact Z singleton formula gives -3<=Z_A/L<=0:
if b is not eligible, the forced edges use three eligible
endpoints in total and an optional r+c uses one; if b
but not c is eligible, there are four forced endpoints
and at most two more; if all are eligible, r+c is short
and the star uses six endpoints. Together with the R129
bound |B|/L<=2 this gives

    -W'/LA >= Y_A/L-5 >= 1.5,
    |Z_A|/(-W'/A)<=2,
    Y_A/(-W'/A)<=13/3,
    -4/11 <= B/(-W'/A) <= 4/3.

The ratios for B in the last line use denominator
Y_A/L+Z_A/L-B/L: a negative B improves it, so the most
negative ratio is -2/(6.5-3+2); the positive ratio is
at most 2/(6.5-3-2). Degree three obeys the same weaker
bounds for Y and B, and its positive Z ratio is at most
1/.48, below the degree-two combined ratio nine.
The same-cell deletion merely decreases the effective
forward mass profilewise in degree three. The forward
actual negative mass before deletion is e0 H. Averaging
these bounds proves (1), including the untouched reverse
degree-two increments and D_Q. In particular

    -.13932 <= D_Z <= .62694,
    0 <= D_Y <= .30186,
    -.03648 < D_R <= .09288,    D_X=0.                     (2)

No distribution for the realized closure proportions within
these bounds has been assumed.

## 2. Three broad genuine degree-three profile cells

All following cells are in the original squarefree rough
domain, with least exponent >.08, outside Pcal, both
two-small-pin families and the actual R129 closure. All
modifications are to A-partner synthetic pairs whose
opposite parent has degree three, hence their transpose
has no P/A partner. They change no mixed prime statistic,
no PP or AA mass and no correction X. Write

    a_nb=log(.99/.52)>.64

for the ordinary A integral with its smaller exponent
in (.01,.48]. We will delete only from this nonbalanced
band, where the original C* has mass 2 a_nb I(C) per
orientation in every odd parent cell C. This remains
available after the disjoint closure insertion and the
balanced-band raw adjustment below.

### Cheap Z cell

Let the large coordinate c lie in (.48,.52), and the
two ordered other coordinates a<=b<=1/3 have a+b=1-c.
Every pair is long, every coordinate <=.52, and the
only large slot above .48 is c. Thus

    (B,Z_A,Y_A,X_A)/L = (c,2,0,0).

Its ordinary integral is at least

    I_1 >= integral_.48^.52 [4/(c(1-c)^2)]
                 [1/3-(1-c)/2] dc
        >= 4(.04)(1/12)/(.48*.52^2) > .1027.

The denominator bound is ab<=(1-c)^2/4 with jacobian
one. The big slot's weight c, versus Z=2, gives
B/Z in (.24,.26). This is a broad whole cell, not a
tiny box around a specified prime vector.

Its available negative Z capacity by nonbalanced C*
deletion is >8*.64*.1027 H >.525 H over both orientations.
Its available positive Z capacity using added synthetic
balanced A mass .30 I(C) in each orientation is
>4*.30*.1027 H >.123 H. We will never need more than
that addition density.

### Supplementary Z cell

Let both ordered a,b lie in (.26,.31) and c=1-a-b.
Then .38<c<.48, all three pairs are long, and the two
small slots are eligible. Thus

    (B,Z_A,Y_A,X_A)/L = (1,2,0,0).

The ordinary integral is at least
I_2 >= .05^2/(2*.31^2*.48) > .0270. Its negative Z
capacity is >8*.64*.0270 H >.138 H, and its positive
Z capacity at addition density .30 is >.0324 H.
Here the B/Z ratio is exactly 1/2. It is disjoint
from the cheap cell.

### Pure Y cell

Let both ordered a,b lie in (.10,.15), c=1-a-b.
The large slot is >.7 and the two small singleton
marks cancel. The only short pair is a,b, in the
lower pair range with weight 4. Thus

    (B,Z_A,Y_A,X_A)/L = (0,0,4,0).

The ordinary integral is at least
I_3 >= .05^2/(2*.15^2*.8) > .0694. Its negative Y
capacity is >16*.64*.0694 H >.710 H. It is disjoint
from both Z cells. Every deletion is a decrease of
the existing nonnegative synthetic mass, with no
positive capacity cost.

These statements use unshifted genuine product-volume
limits. They do not assert lower true shifted masses.

## 3. A pure raw balanced-band direction on the whole model

For any fixed opposite balanced-A band J in (.48,.5),
write a_J=integral_J dt/[t(1-t)] for its ordinary
weighted semiprime coefficient (A=1 there). In the
original C* model the global raw R_A restricted to
this actual source band has limit 2 a_J H. To check
this with no product-profile independence assumption
on the true shift, use the separate-source R120
identity as re-derived in R132 whole-macro-contrast.md,
applied to this true prime-product source weight.
The matched-block C* satisfies the original conditional
divisor data for the weight restricted to J. Its AA is
zero, its modeled mixed prime-band log mass is 4 a_J H
(by the ordinary prime PNT in each matching block),
and the subtracted principal term is 2 a_J H.
Both directions of the log replacement have negligible
error on these matched blocks, whose diameter is o(x).
The three global signed correction sums with that
same band as source are o(H) by the original constant
short-divisor terms. Prime m has all B,Z,Y,X zero.
On the reverse of a mixed prime-balanced-semiprime
row, the smaller semiprime coordinate exceeds .48,
so B=Z_P=Y_P=X_P=0 too. We can therefore exclude
every mixed prime row from this signed adjustment
without losing any of its four-coordinate effect.

Scale the original synthetic pairs with this source
band and with opposite composite by 1+b/(2a_J).
This changes the global signed vector by

    (b,0,0,0) H + o(H),                                   (3)

and no PP, AA or mixed-prime statistic. (The first
component uses R-Q_AA, unchanged Q_AA.) It uses a
standard genuine one-variable A band and both
orientations of the same synthetic pairs; it does
not change the actual arithmetic of their coordinates.

For b>=0 use J=(.485,.490). The added A density on
a fixed odd composite rough parent cell has total
b I(C), proportional to 1/[t(1-t)] in J, since its
old normalized density was twice this integrand.
Even fixed-rough parent cells have no such synthetic
A mass. For b<0 use J=(.48,.5) and delete that
fraction of the existing synthetic mass only. Since
2 log(.52/.48)>.16, all b>=-.16 are admissible
for this deletion. The exclusion of mixed primes
has no reverse positive-cap contribution with a
prime partner. This pure raw direction operates on
all original synthetic pairs with the indicated band,
not just on the rough parent cells: this is necessary
for the exact original global cancellation (3).
It does NOT retain the original source normalization
and hence is not a small-prime conditional-law proof.

## 4. Simultaneous restoration

Choose the Z adjustment with the sign opposite D_Z.
If D_Z>=0, remove the desired amount of Z up to .525
from the cheap cell and the remainder from the
supplementary cell, using the nonbalanced synthetic
mass. The total needed is <=.62694, so the remainder
<=.10194 is below the second available capacity.
Its raw B change has magnitude at most

    .26*.525 + .5*.10194 = .18747,

with negative sign. This uses deletions only.

If D_Z<0, add the desired amount up to .123 of Z
on the cheap cell, and the remainder on the
supplementary cell, on balanced A band (.485,.490),
uniformly in the band, with density <=.30 per I(C)
on each affected parent profile. The remainder
<= .13932-.123=.01632 is below the proved capacity.
Its raw B increment is at most
.26*.123+.5*.01632=.04014, positive. In both cases,
these intervals can be filled continuously by
multiplying each indicated measure by a constant in
[0,1] (deletion) or [0,.30] (addition density).
No exact distribution of D_Z in its range is assumed.

Remove D_Y>=0 using only the nonbalanced mass on the
pure Y cell. This is possible since .30186<.710.
It changes no other signed entry.

Use the pure raw direction (3) with b exactly minus
the remaining D_R including the Z adjustment.
By (2), when D_Z>=0,

    -.09288 <= b < .03648+.18747 < .225.

When D_Z<0,

    -.09288-.04014 <= b < .03648 < .037.

In all cases b>-.16. Thus the entire needed interval
is available. We restored the four global signed
entries to their original model values
(beta,0,0,0) in limiting H units; X was zero throughout,
so there is no hidden X debt from degree seven (or
from high positive coefficients). Every profile
adjustment uses the same actual sign coefficient in
all constraints, and is a bounded nonnegative
reweighting, or a deletion of explicitly available
synthetic mass. The adjustment constants can be
selected along any subsequential limits of the
actual closure increments. Equivalently, solve the
same bounded interval problem at all sufficiently
large x with o(H) errors in the normalized equations.

## 5. Joint positive capacities, including the closure cells

On unaffected odd-parent profiles the original common-cell
quadratic covariance norm is <.903 by the 25-bin rational
Schur upper in R131 alternative-degree-seven-cap-direction.md
(with no extra degree-seven mass here). If there is only a
positive raw adjustment, add b/4<=.225/4 on its base axis.
If Z is added, then b<.037, so even with the additional .30
on the balanced partner the total norm is at most
.903+(.30+.037)/4<.988. All deletions decrease the positive
covariance. On even-parent closure cells use the old bound
.5+.712*2(.07/.42)<.738; the raw adjustment adds no synthetic
A on those fixed-rough even cells.

On odd closure cells the same-cell replacement in section 1
leaves additional low-band density at most the difference
between .712*2/(.5-t) and the old 2/(1-t), and adds at most
.225/4 to the single base-atom mass. Thus in the feature
kernel (3) of the R131 common-cell note, on .01<=t<.25
use density

    2/(1-t) + 1_(t<=.079) [.712*2/(.5-t)-2/(1-t)],

and at the base atom use (1/2)log 3+.225/4.
Check its entire Hilbert covariance by the same 24 intervals
plus atom, rational upward square roots and trapezoid upper
for the two positive densities; for the subtracted density
use its lower left-rectangle integral on the clipped interval.
The Schur test vector is

    410,496,563,619,666,706,741,773,800,825,848,869,
    888,906,922,936,949,961,971,980,989,996,1002,1007,1000.

The exact verifier gives all row quotients <.982, hence
the common-cell *continuum* quadratic cap is satisfied.
It is not just a few separately optimized choices of radii.

Every individual A-pin upper holds in the low closure band
by max(c,a)<=s, where we have not added any new mass.
For the balanced addition band (.485,.490) its density cap
is >=2/(.5*.015)>266. The original density is <9,
the pure raw increment is at most .225/(4*.005)*1/(.485*.51)
<46, and the .30 Z increment contributes at most 60
(and these largest increments do not occur together).
All other band masses either unchanged or decreased. In
every cell the total P+A bound 4.094 is satisfied:
the even baseline 2 plus <.238 closure mass, or the
odd baseline <1.975 plus <.238 closure mass and at most
.225 or .337 balanced increment. Thus the original
same-profile quadratic-plus-pin positive response bounds
are enforced on every fixed parent profile cell, not just
on the three chosen ones. Their usual positive combinations
(e.g. the fixed frozen response) are retained. The limit
argument is with actual-profile rectangles and their
positive domination; no assertion of fine arithmetic
AP distribution for a synthetic perturbation is made.

## 6. Old named scalars and the exact remaining limitation

No synthetic mixed-prime pairs have been changed and no
PP atom added; hence all P-root weighted scores, including
R118 and the R127 mixed lower bounds, are unchanged. The
frozen g(P+w) statistic itself changes only by the original
actual R129 AA insertion, since all synthetic adjustments
are between a composite odd parent of degree >=3 (or a
non-P/A composite outside rough support) and an actual
A partner. Both directions give zero for their frozen
g(P+w) contribution. Its old strict upper margin is the
same as in R129. The separate scaled macro contrast of R132
arithmetic is also compatible: R_P is unchanged and
R-Q_AA is restored, so D-Q_AA=(R-Q_AA)+(1-a_*)R_P
has the old C* limit, not a forced actual upper.

The true R129 two-label closed negative submeasure remains
present and no synthetic rows are given a fictitious
closure label. Its negative closure mass e0 is retained;
bounded changes in the old synthetic measure have negligible
closure mass just as in R128. The stronger high-label
reference lower 14.787...H of R128 was NOT imposed in
R129 and is still NOT supplied by this construction.

For completeness the three R129/R126 whole-family negative
scalar credits have ample model slack against the only
global A deletion above (which decreases the old A weighted
source coefficient a_*=log(33/16) by at most .067; P is
unchanged). The three Z/Y cells are outside all those
credited families. The actual closure-amended profiles
have a nonnegative net increase on true negative W' rows.

* For the one-pin K in R124 use degree-three model
  parents with pin t in (delta,.01), smaller cofactor
  a in (.20,.35), larger b=1-t-a. These are in Pcal,
  W'/LA=-4, B=0, Z=0, and the ordinary integral is
  >=log(.01/delta)log(.35/.20)/.8. Both orientations
  of the remaining A model give K/H>16(.72391-.067)
  times this integral >26. All other degree<=4 terms
  are nonpositive. The actual C5,C6 maximum upper
  constraints are separately preserved by the common
  profile positive bounds. The previous true-prime I0
  contribution is unchanged.
* The strict R126 inner two-tiny-pin family z=.245
  has pointwise W''<=0. Its odd degree-three portion
  alone (one large cofactor) gives -W''/LA=2.5,
  and ordinary integral >=log^2(.005/delta)/2.
  Both orientations of the remaining A model therefore
  give -sum W''/H>5(.72391-.067)log^2(.005/delta)>27.
* The 990 disjoint R126 outer strips with macro cutoff
  .212 are checked by the verifier using their exact
  strip selection. Their odd degree-three portion has
  -W''/LA=2.5; odd degree-five model A terms are
  nonpositive by R126 boundary-absorption section 1.
  Even degree-four P terms are nonpositive. For
  degree-six P, that same graph polynomial gives
  W''/LP<=binom(e,2)+9 1_(e=3) (subtract the
  positive reference: cases e<=2 cost at most 1,
  e=3 at most 12). The model even P multiplier is
  2, so use 2(E_F+9 E_T) per summed-pin unit H.
  Subtracting this from the degree-three lower
  5(.72391-.067) and summing the selected strips
  gives >8.67 H, above 2.6106. These old strip
  selections and geometric cost bounds are not
  modified.

This handles the fixed four aggregate restoration equations,
the genuine e0 closure, the named P-root and three negative
family lower scalars and the stated all-profile positive
quadratic/pin capacities. It is still only a coarse LP
feasibility witness. In particular the new balanced-A
direction alters the actual true-source weighted marginal
(sometimes by a fixed normalized amount), so the original
short-divisor joint distribution with prescribed source
normalizers, and the *actual* R132 tiny-label TV comparisons
including their incidence normalization, need not be
retained by this modified model. The original C* before
modification matched them; that does not transfer just
because the new global Z,Y,X equalities were restored.
Likewise no proof of preservation of every exact tagged
signed equality or other arbitrary nonnegative row test is
claimed. The true-shift equality is not imposed on the
synthetic remainder, despite the actual closure insertion.

The verified consequence is that the coarse shared-cap LP
together with the indicated four signed equalities and
actual small closure credit is feasible at zero PP;
old fixed-five-direction infeasibility does not extend to
this broader class. To rule it out one must use additional
true-source conditional normalization/joint arithmetic
or signed constraints that genuinely bind the changed
complement. It is not a counterexample to the true
arithmetic or a lower for physical simultaneous primes.
The verifier uses exact rational capacity arithmetic only.

