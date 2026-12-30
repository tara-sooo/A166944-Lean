# Restoring the full tiny-identity marginal in the four-account capacity model

This answers the next *coarse model* test after R133, not a claim
about the genuine fixed-shift signed comparison. We start from that
simultaneous restoration of (R-Q_AA,Z,Y,X)/H, with the actual R129
e0=.06966 closed negative submeasure still present, no PP atom,
and every common-profile quadratic and pin capacity satisfied.
We further restore the original A-source total normalization
and, on the original squarefree rough domain, its whole
tiny-label identity marginal at the accuracy specified below.
Neither the full actual source-conditioned distribution for
large moduli nor the high-label reference 14.787...H is supplied.

All pairs, except the explicitly retained genuine closure
submeasure, remain matched-block synthetic pairs of actual
integers with their exact prime factors and original arithmetic
weights. Odd/even parent always means Omega parity.

## 1. A large zero-coefficient reservoir in every relevant exact tiny fibre

Retain delta=1/3650, b=.005. Write J for the entire actual set
of prime divisors of m in (x^delta,x^b], d=prod_{q in J} q,
j=|J| and s=(log d)/L. On the squarefree rough domain exact J
means that all remaining prime factors exceed x^b. A genuine
parent profile with largest prime exponent >.52 and with at
least four other distinct prime slots has all four signed
coefficients identically zero. Indeed the B gate is closed.
Every eligible singleton/pair/triple uses only the other
prime slots; their entire product is <x^.48. Every complement
of such a 1/2/3-slot mark therefore allows every subset of
the remaining small prime slots, and the largest prime cannot
enter any cutoff <=.49. There is at least one remaining small
slot, so the complete Mobius sum is zero. The same observation
also holds for non-squarefree parents with at least four
other distinct primes: the remaining squarefree Mobius
subsets all fit, and there is still an uncanceled slot.
We call these zero-coefficient profiles neutral.

For fixed J with s<=.18, take k additional prime coordinates
t_i>b with sum <.48-s, choose k+j even and k+j>=4, and give
the final largest prime the remaining exponent
1-s-sum t_i>.52. These are genuine squarefree odd-parent
neutral profiles in the exact J fibre. Their ordinary
profile integral, after factoring out the usual x/(2Ld),
is at least

    I_neutral(J) >=
      sum_(k+j even,k+j>=4) (1/k!)
       integral_(t_i>b, sum t_i<.48-s) prod dt_i/t_i .      (1)

We dropped a favorable denominator 1/(1-s-sum t_i)>=1.
The expression includes the k=0 possibility if permitted.
All extra slots are above the tiny band, so J is exactly
preserved, not redrawn.

We give a uniform lower for (1), and a uniform upper for the
whole original odd-parent integral I_odd(J). In scaled
variables define a_0=delta_0 and, for k>=1,

    a_k(u)=(1/k!) (1_(v>=1)/v)^{*k}(u).

These are elementary ordinary prime-product convolution
densities. Put omega(u)=sum_(k>=1) a_k(u), and
A(u)=sum_(k>=1)(-1)^k a_k(u); the sums are finite at every
u. By multiplying a convolution by u, one finds

    u omega(u)=1+integral_1^(u-1) omega(v)dv,
    u A(u)=-1-integral_1^(u-1) A(v)dv.

Interpret an empty integral as zero below u=2. Thus omega
is the Buchstab function (1/u on 1<=u<=2), and
rho(u)=1+integral_1^u A(v)dv, equal to 1 on [0,1],
satisfies u rho'(u)=-rho(u-1). Positivity of rho follows
from u rho(u)=integral_(u-1)^u rho(v)dv and a first-zero
argument; it is nonincreasing and hence
0<=rho(u)<=1/floor(u)! by iterating the same identity.
In particular A(u)=-rho(u-1)/u. These elementary identities
prove the parity split, rather than postulating equidistributed
prime-factor count conditional on a specified product d.

We use two simple uniform Buchstab bounds. omega>=1/2 for
u>=1 follows from the initial interval and the positive
delay equation. omega<=.57 for u>=2 follows on [2,3]
from omega(u)=(1+log(u-1))/u: the maximum of
log v-.57 v is log(100/57)-1, and log(100/57)<.57.
For later intervals use (u omega(u))'=omega(u-1)
inductively starting at u=3.

The parity-specific reciprocal cumulative mass to U>=1
is therefore

    (1+integral_1^U omega(v)dv +/- rho(U))/2
       >= (U+1)/4-rho(U)/2 .                              (2)

In (1), U=(.48-s)/b>=60. For j>=4 there is no
additional count restriction, so (2) is >15.24.
For j=0, U=96 and subtract the k=0 and k=2 terms,
bounded by 1+(log96)^2/2. For j=1, U>=95 and
subtract the k=1 term, at most log96. For j=2,
U>=94 and subtract k=0. For j=3, U>=93 and no
subtraction is needed since the parity already requires k>=1.
The resulting uniform lower is

                      I_neutral(J)>12.8.                 (3)

For the whole parent profile integral, u=(1-s)/b>=164.
The cofactor slots must have the parity making j+k odd;
using the parity-specific density at that u gives

    I_odd(J) <= [omega(u)+rho(u-1)/u]/(2b) <57.001.         (4)

The prime-product profile law here is the *ordinary*
one-variable law, not a joint fixed-shift asymptotic.
It holds uniformly in the actual fixed J in this range
and in the matched blocks used by C*. For clarity, the
ordinary PNT product-box proof fixes all but the last
prime slot, whose interval has polynomial height at least
x^b and relative length exp(-O(L^(1/4))) in one block;
the classical PNT error on that interval is uniformly
smaller. Sum the other slots by the reciprocal prime
measure on their fixed positive-exponent ranges.
The number of new slots is at most 1/b, fixed. The
remaining logarithmic total 1-s varies in a compact
interval [.82,1]; step meshes there give uniform limits
for the rectangular profile integrals or their fixed
linear-boundary restrictions, with the usual enlargement
and shrinking of the finite boundary strips. The weights
w(m),w(y) in the original C* are 1+o(1) uniformly on
fixed-power-rough parents and A partners. Removing
shared factors with the opposite A value costs a relative
o uniformly: for a fixed parent m, use its bounded number
of genuine divisors >x^delta and the ordinary prime-product
count at that opposite divisor; the matched-block
subpower length loss is harmless against its fixed power.
Consequently (3)--(4) apply to the exact synthetic C*
conditional fibres uniformly, including their genuine
prime-product opposite band, with vanishing errors.
No need to factor an unprovided integer is implicit here:
the identities and the profile law refer only to the
given prime-product support and its specified labels.

## 2. Restore the tiny-set marginals without changing any signed equation

First use the R133 restoration, with one harmless change:
use the **whole balanced opposite band (.48,.5)** for
both signs of its pure raw A adjustment b0. The original
proof of that exact signed direction uses any fixed
A-only band, with coefficient a_band=integral_J dt/[t(1-t)].
The signed change remains (b0,0,0,0)H+o(H); its common-cell
quadratic cost is still b0/4 on the base axis when positive.
All pinpoint capacities remain valid (the old model density
in the balanced range, even after the positive scaling,
is much smaller than 2/[t(.5-t)] there). As before,
nothing in the raw adjustments touches mixed-prime pairs.
Its uniform bounds are -.134<b0<.225.

Now fix one orientation and one exact tiny J with s<=.18.
Use the original C* A-weighted marginal mass on this fibre
as the target; it has the original ordinary normalization.
On its nonneutral parent profiles, the only modification
for nonempty J is the balanced raw adjustment. Its
absolute change in A mass, in units H/(L d), is at most
.225 I_odd(J)+o(1) when positive and .134 I_odd(J)+o(1)
when negative. This follows from the actual C* opposite
band density: on an odd fixed-power-rough parent cell
the signed raw adjustment b0 has total added/deleted A
mass b0 times its ordinary profile integral. For J empty
the prime exclusion can only decrease that bound.

The actual closure insertion and the cheap/supplementary Z
and pure Y edits from R133 all have J empty. In either
orientation their combined absolute A-mass effect in
H/L units is at most

    e0/.47 + 8e0 + .62694/2 + .30186/4 < 1.11.             (5)

The first two terms bound forward actual closure plus its
degree-two transpose (net after the same-cell deletion is
no larger). The Z and Y coefficients are precisely 2 and 4
on their respective disjoint adjustment cells. All the
profile modifications have already restored the signed
global equations, so (5) is only a positive-mass budget.
Neutral profiles contribute none of those signed entries.

Choose the total final synthetic A mass on neutral parents
of the given J to be the old neutral mass minus the net
A-mass change on its nonneutral profiles. Divide this
required neutral mass by its ordinary neutral integral.
By (3)--(5) and .72391<a_*<.724 the required density
c_J, in the H/(Ld) normalization, satisfies uniformly

    c_J >= 2*.72391-(.225*57.001+1.11)/12.8 > .35,
    c_J <= 2*.724+(.134*57.001+1.11)/12.8 < 2.14.           (6)

The 1.11 term is needed only at d=1 but is generously
included in both uniform bounds. Before x is large,
one can define the density by the exact finite synthetic
mass in each fibre and the exact desired marginal,
using the uniform asymptotics to keep the strict capacity
margin. No separate reselection of the true parent labels
is made. The same argument applies to the other physical
orientation: neutral synthetic pairs have composite
parent degree >=5 and actual A partner, so the transpose
has no P/A partner and does not constrain another
tiny-fibre A marginal.

Realize this required neutral total on the wider balanced
actual A band (.49,.499), with t-density proportional to
the actual pin-cap density 2/[t(.5-t)]. Its available
integral there is >4 log 10>9, much larger than c_J.
The original synthetic positive law on this band is
positive on every genuine neutral parent cell and uniformly
proportional to 2/[t(1-t)]. Therefore the replacement is a
bounded nonnegative reweighting of synthetic pairs, not a
fictitious new prime supply. If convenient implement it
in fixed interval refinements of the t band and use the
uniform capacity margin. The neutral profile change is
supported on original synthetic rows only: the true R129
closure (degrees at most four) is never touched.

The balanced responses all lie on the single base axis
of the R131 common-cell Gram, so the replacement has
norm c_J/4<.535. It satisfies every individual A-pin cap
and the joint 4.094 cap; P=0 on these odd parent cells.
All other cells retain the R133 common-profile capacity
proof (the whole balanced raw band changes only the
same base-axis mass, not its norm). The original true
signed closure credit and the already restored global
four equations are unchanged, because the transfer is
pointwise neutral. No PP, AA or mixed-prime atom is
added by this replacement.

Thus, on every exact tiny J with s<=.18, we can restore
the A marginal to its original C* value, and P is
unchanged throughout. This is stronger than equality
on a fixed finite mesh of exponent bins.

## 3. Full-law error for the small leftover tail

We need not restore the rare fibres with s>.18.

For the independent Bernoulli label law of R132,
put v_q=(log q)/(b L). The product exponential moment
gives, with u=21/4,

    Prob(s>.18)
      <= exp(-36u+ integral_(delta/b)^1 (exp(u v)-1)dv/v +o(1))
      < 10^-62

in limsup. The reciprocal prime-sum passage uses the
same fixed band as R132. A rational upper for the
integral is sum_(k>=1)u^k/(k!*k)<46.17, even dropping
the lower endpoint. Then 36u-46.17>62 log 10.
The verifier gives the strict rational inequalities.

For the original synthetic C*, the R132 full-label-law
argument has much more available conditional divisor
level. Its matched-block equation (4) is valid for
every fixed exponent <1, for either actual P or A source.
Use rank k=160, level x^.1 for the low rough sieve, and
tiny cutoff b=.005. A rank-160 band product times that
sieve divisor is <=x^.9. Thus the same absolute
summation and full-list Bonferroni proof applies with
linear-sieve parameter 365, and lambda=log(18.25)<2.91.
Its rank-zero and TV bounds are obtained from the R132
formulas with e<=4/(365*364!), and

    TV <= [2e/(1-e)] exp(2 lambda)
           +(1+3^160)[2/(1-e)] lambda^160/160!.
    limsup TV < 10^-120 .

This is a calculation on the model's actual divisor
data, not an improvement claimed for genuine shifted P
and A. The exact rational verifier bounds the displayed
positive terms. In particular the high-s tail in the
original C* A law is <2*10^-62, and similarly in P.

Only the raw balanced-band adjustment could have changed
the high-s fibres: all other R133 edits and the true
closure have J empty. Its relative mass multiplier
differs from one by at most .225/[2 log(.52/.48)]<1.406
on some of the original A pairs (and by less than one
for deletion). Thus the sum of the absolute unnormalized
A marginal changes on the tail is at most 1.406 times
its original A mass. The original A rank-zero total
in H/L units per orientation is
(a_* e^(-gamma)/delta +o(1))<.724*3650+o(1).
Consequently, after the exact low-s restoration, the
sum over **all exact J** of the absolute marginal
differences from the original C*, in H/L units,
has limsup <10^-58. In particular the R132 rank-zero
normalizer and the full-list normalized distribution
are retained at accuracy more than sufficient for its
10^-53 unnormalized contrast bound. For example, by
the TV bound above on the original C*, and the triangle
inequality with this tail, the modified model obeys

    limsup (L/H) sup_|g_x(J)|<=1
       |sum_D g_x(J)(A(y)-a_* P(y))| < 10^-53

in either orientation, with all labels in the original
actual band, not a coarsened histogram. We assert no
such result for an arbitrary larger band or all larger
divisor moments.

## 4. Restore the ordinary source total as well

The pure raw direction in R133 scales original synthetic
A-band pairs on all parent integers, not just D. We can
preserve its exact signed effect while avoiding this
scaling on a large *nonrough* neutral reservoir, and
then compensate the source total there. This is needed
if source normalization includes the total opposite
A-weight before the rough restriction, rather than only
its rank-zero D normalization.

In each matched block, take odd parent integers with a
largest prime p>x^.52 and cofactor a with at least
four distinct prime divisors, one <=exp(L^(1/2)).
The original C* moving rough threshold is exp(L^alpha)
with alpha>1/2, so its parity cutoff vanishes on these
parents. They are outside every fixed-power rough
parent support eventually, and are exactly neutral
as in section 1 (including possible repeated small
primes). The opposite y is a genuine A-supported
semiprime. Uniformly in y in its matching block, the
normalized synthetic conditional mass of these
nonrough neutral parents has liminf at least .65.

Here is an ordinary weighted count proof of this
last bound. Write w(a)=prod_(odd p|a)(p-1)/(p-2)
as in R126. Its harmonic sum on odd integers is
asymptotic to log T/(2Pi_2): expand w(a)=sum_{d|a} c(d),
use the odd-integer reciprocal sum for a/d, and apply
dominated convergence to the absolutely convergent
sum c(d)/d=1/Pi_2. Fix a<=x^(.48-epsilon) and apply the
ordinary PNT to the free p in the matched block
divided by a; its exponent exceeds .52 and
relative block length is exp(-O(L^(1/4))).
Since w(p)=1+o(1), summing a by the harmonic
mean and then letting epsilon decrease gives
normalized leading mass

    integral_0^.48 dt/(1-t) = log(1/.52) > .65.

Cofactors with at most three distinct primes have
harmonic weighted mass O((log L)^3)=o(L)
(their w is bounded and use separate prime-power
reciprocal sums). Cofactors with no prime below
exp(L^(1/2)) have harmonic weighted mass o(L):
for size >=x^kappa use the elementary rough
upper at this subpower cutoff and partial
summation, and bound the part <x^kappa by its
whole harmonic mass O(kappa L), then let
kappa decrease. This is exactly the type of rough
upper used for the R126 moving cutoff. The
exclusions of primes of y cost o uniformly
since y has two factors above x^.01. This proves
the reservoir estimate. The original conditional
total on the whole block is 1+o uniformly in y.

For the pure raw adjustment use A-band (.48,.5) as
in section 2, but exempt these nonrough neutral
parents from its initial scaling. That exemption
changes none of the four signed entries (all the
pointwise coefficients are zero, and the reverse
has no P/A partner). The remaining positive raw
scaling factor above one is at most
.225/(2 log(.52/.48))<1.406. Its extra source mass
per y in the balanced band is therefore at most
1.406(.35+o(1))<.493 in that conditional
normalization, smaller than the available nonrough
neutral mass >.65. Remove that excess from the
neutral reservoir, with positive remaining slack;
when the raw adjustment is negative, add back
its missing source mass there using a bounded
positive multiplier. This restores the original
synthetic source total for the raw part itself,
without changing any signed entry or the D
marginals.

All other changes of the model (the actual closure,
the degree-three edits, and the zero-fibre D
marginal restorations) are on fixed-power-rough
rows, with total absolute weighted mass O(H/L).
This is o(x/L), since their conditional rough
mass bounds and bounded multipliers are uniform.
For either orientation compensate their aggregate
A-source total by an additional vanishing
fractional adjustment on the nonrough neutral
reservoir. It has order x/L and strict available
slack for both signs. This final adjustment can
make the aggregate unrestricted A-source
normalization exactly its original C* value;
P is unchanged. We do not assert exact
conditional source totals at every individual
actual y after the true closure insertion.
The model's positive fixed-power-rough-source
capacity bounds remain valid: the new nonrough
neutral modifications use a prime divisor at most
exp(L^(1/2)), and therefore never enter any such
parent profile for sufficiently large x. No
density assertion at other divisibility
conditions on these nonrough rows is claimed.

## 5. Result and scope

We now have a coarse nonnegative model on actual integer
profiles with all of the following simultaneously, in the
same limiting H units:

* the R133 exact four global signed entries and its full
  true R129 closure submeasure (e0), no PP atom;
* every previously specified common-profile quadratic
  and individual opposite A-pin positive capacity,
  together with the named global P-root/negative-family
  scalars verified in R133;
* the ordinary unrestricted source total restored to
  the original C* normalization, and on D the exact
  tiny-label A marginal restored for every J of
  total height <=.18, with the remainder <10^-58 H/L.
  P's complete tiny law is unchanged, and the joint
  scaled contrast obeys the R132 tiny-only test bound.

The zero-profile restorations cannot change any signed
W'', Z,Y,X credits or mixed-prime scalar. They use the same
actual-label fibres and are not a resampling of tiny primes.

This is not a proof that the true arithmetic is compatible
with no twin pairs, and it does NOT assert exact
source-by-source conditional divisor moments of the
modified measure, the full tagged signed moment family,
or the much stronger R128 reference high-label closure
lower 14.787...H (not imposed in R129). The synthetic
pairs still do not have literal difference two. Other
arithmetic observations may distinguish them; the coarse
model is deliberately not a new true distribution
theorem. In particular the R132 whole macro-contrast
inequality shows the residual needs cofactor-dependent
signed information, which is absent here. The new result
locates the barrier more sharply: neither the preceding
global four-account capacity comparisons nor the very
strong **entire tiny identity law with its normalization**
rules out a no-PP model, even after requiring the actual
small closed negative submeasure. Additional genuinely
joint arithmetic beyond these stated inputs is required.

The finite script verifies only the rational analytic
bounds used for the reservoir/tail/TV margins; the
profile and one-variable sieve arguments are paper
proofs with the same ordinary PNT and linear sieve
as the earlier rounds, not Lean formalization.

