# The global scaled-partner contrast and what a tiny-only center cannot pay

This is an exact global comparison on the original R120/R124 physical
half-slab, not another favorable high-degree cell. Keep exactly
u=.48,v=.01, the fixed genuine P and A, H=Pi_2 x/L, M=H/L,
a=log(33/16), and both orientations. All tiny data below refer to
the independently proved R132 actual-small-label-laws-for-both-chen-partners
(the .005 cutoff). No change of the original signed test is made.

The positive result here is a **compulsory quantitative whole-population
macro contrast**, up to the specified rough-mask error, and a normalized
one-sided target after accounting for the mixed population. We also show
that tiny-label centering and the ordinary positive-sieve envelope, even
optimized perfectly, cannot themselves furnish that upper. This is not a
new proof of the twin-prime conjecture.

## 1. Separate the two actual source comparisons, with both orientations

Let

    R_P = sum_(orientations) B(m) P(y),
    R_A = sum_(orientations) B(m) A(y),
    R = R_A-R_P,

and let S=sum_(orientations) A(m) log(m) P(y). Thus S is the genuine
mixed semiprime-prime mass (one term per mixed physical pair, not two
different mixed masses). As usual Q_PP and Q_AA contain both endpoint
logarithms per physical pair.

The already proved R119/R120 ordinary short Vaughan comparison applies
with either G=P or G=A separately on these *same* two orientations.
For clarity, R121 short-divisors.md §1 states that the signed short
estimates also hold separately, and §4 gives the unrestricted constant
principal term when the auxiliary divisor equals one. Consequently

    sum U(m)G(y) = sum Lambda(m)G(y)
                         -2Pi_2 sum G(y) + o(H).

The genuine source masses are x/L and (a+o(1))x/L on the two combined
orientations. The literal semiprime identity is U(m)=-A(m)log m,
the prime value is zero, and the large-largest-factor and prime-power
remainders in R120 are o(H) (|G|<=1). Therefore

    R_P = Q_PP + S - 2H + o(H),
    R_A = Q_AA + S - 2aH + o(H).                           (1)

For the second identity the mixed term before the replacement is
sum log(m) P(m)A(y); interchange the two physical orientations.
Its difference from S is bounded absolutely by
sum_{mixed physical pairs} |log m-log y| = O(1), since y-m=+/-2.
Thus (1) does not rely on equality of two independently generated
mixed populations or on an invariance of their factor histories.
The first identity uses Q_PP with the full two endpoint logs.

Define the scaled contrast

    D = R_A-a R_P.

Subtract the two exact signed comparisons rather than any positive
upper bounds. We obtain the global identity

    D-Q_AA = (1-a) S-a Q_PP+o(H).                          (2)

In particular the ordinary source main has canceled. Relation (2)
is on the same R120 test: it is not an invented replacement parent
or a local correction with unknown main term. For comparison the
unscaled R obeys R-Q_AA=2(1-a)H-Q_PP+o(H).

## 2. An actual lower for the mixed term on this same population

Use the R118 proved lower C_W >= (.89719-o(1)) M in each orientation
for the literal W on the shifted prime root, not a hypothetical
conditional Chen distribution. Pointwise on the same physical slab,

    A(m) >= W(m)/4 - 1_(m prime)/4.

Indeed on every eligible semiprime with least log exponent between
1/8 and 1/3 the W weight is 1/2 and A>=1/8; above 1/3 the W weight
is one and A>=1/3 or is one. Outside these cases the W weight of
each composite is nonpositive or zero, by R117's fixed score and
triple subtraction. Prime-power exceptions already have zero W
on its squarefree support. On a true prime the right side is zero.
Multiply by the actual P(y) log(y)/L. Summing both orientations,

    S/H >= .448595 - (Q_PP/H)/4 + o(1).                   (3)

Here it is exactly Q_PP, with both logarithms, that pays the prime
exception; replacing log(y) by log(m) in S costs O(1) before
normalization. The factor .448595 is 2*.89719/4, not a doubled
number of mixed pairs. There is one physical mixed term in S.

Let T=N_2/M. By the ordinary dimension-two upper T=O(1),
Q_PP/H=2T+o(1). Combining (2) and (3) gives the necessary lower

    (D-Q_AA)/H >= (1-a)*.448595 - (.5+1.5a)T + o(1)
                 > .12384 - 1.58588 T + o(1).              (4)

These numerical constants are independently certified by the attached
positive-log-series script. This is a genuine compulsory **macro
contrast** under the finite-twins hypothesis: it says the full
scaled difference exceeds .12384H even after crediting Q_AA.
The required direction to contradict it is an independent upper,
not another lower for S. For example, a bound

    D-Q_AA <= .12 H

on an unbounded sequence of slabs would imply N_2>.0024 M
on their sufficiently large members, by (4). No such upper is
proved here. In contrast to a free numerical criterion, its
component S is an actually lower-bounded mixed count in the
existing test.

## 3. The tiny-only decomposition preserves exactly the new contrast

Put Dcal for the original squarefree x^delta-rough parents. In
R124 product-cut.md the small-factor budget of the raw B term is
<8.20e-29 H (both orientations). Its inputs R121 (1) hold for
G=P,A separately, so each of R_P,R_A differs from its restriction
to Dcal by at most this normalized limsup error. Squareful
remainder is o(H). Thus |D-D_rough|/H has limsup less than
(1+a)*8.20e-29 <1.5e-28. No correction whose mean vanishes
only in the original unscaled comparison is being used here.

Let J=J_.005(m) be the entire actual tiny-label vector of R132.
For any sequence of real functions c_x(J) with fixed bound C0
define the exact residual b_c(m)=B(m)/L-c_x(J). The actual R132
TV consequence gives

    D_rough/H =
      (L/H) sum_(orientations,Dcal) b_c(m)(A(y)-a P(y))
                       + error,                          (5)

with limsup absolute error <2 C0 10^-53 (two orientations).
Here both the tiny variables and the macro factor profile in b_c
refer to the same actual m. In particular (4) remains true with
this restricted and centered contrast, after the indicated small
error allowances. For fixed finite centering bound C0 with
2C0 10^-53 sufficiently smaller than .00384, the .12 criterion
still gives a positive .0024 M lower (e.g. C0<=10^20 is more
than sufficient with the displayed strict slack). Arbitrarily
growing C0 is not claimed.

There is also a genuine lower on the *uncanceled* absolute
residual under finite twins, uniform over all those functions:

    liminf [ sum_(orientations,Dcal) |b_c(m)|(A(y)+aP(y))/M
                                      - Q_AA/H ]
           >= (1-a)*.448595 -1.5e-28-2C0 10^-53.         (6)

This follows from the triangle inequality applied to (5), and
(4) with T=0 eventually. It quantifies the independent information
the tiny label marginal does not supply. In particular, if finite
twins were assumed, no bounded function of the entire tiny list
could annul the residual in weighted L1 below this natural scale.
The lower does not say that an absolute estimate above that scale
is a contradiction, since the missing comparison is signed.

A direct description of the remaining B is useful. On a squarefree
parent, split all tiny factors out of a complementary divisor sum
for an eligible logarithmic slot q. These tiny primes are below
x^.01 and hence never supply the Lambda slot. If J is nonempty,
pair presence/absence of any one tiny prime: the whole sum over
tiny subsets is zero unless a subtotal of the other macro slots
lies in (.48-t,.48], where t is the total log coordinate of the
tiny primes. This is an exact support cancellation, independent
of the B gate, but the subtotal and the q slot depend on the
undisclosed cofactor. It supplies no sign of (5) merely from J.

## 4. Why optimizing the tiny score and using the same old positive upper
does not supply the missing global inequality

For the original R (not D), the exact center term in the restricted
sum is (a-1) times the actual c-weighted P mass, up to the TV error:
it is not zero. A bound based on pointwise intervals
b_min(J)<=B/L<=b_max(J) and just the two conditional label masses
has optimal per-label upper a m_P(J)b_max(J)-m_P(J)b_min(J)
(up to the marginal error), independently of c. The center cancels
in this expression; it cannot improve these marginal-only bounds.

For the scaled D contrast there is no center main, by (5).
If c is a bounded piecewise log-coordinate score with finite
product-box description, the ordinary shifted positive response
of R123 gives the common envelope on |B/L-c(J)| against A+P.
For an arbitrary rule on the identities of all tiny primes,
the R132 marginal TV holds, but this stronger ordinary
product-box distribution is **not** automatically applicable
to that new absolute residual weight.

Within the allowed profile-weight class, write rho for the ordinary
parent measure on the two slabs with individual mass 2L/x.
The positive upper for the centered D, ignoring its two tiny
errors, is

    C int |B/L-c(J)| d rho,   C=4.094.

It is minimized, for each fixed coarse tiny-profile cell, by a
conditional median with respect to rho. More elaborate tiny-only
profile subdivisions can only optimize the same sort of envelope.
But this upper cannot suffice even if the optimization is exact.
The R126 independently verified matched-block C* measure has
the same one-sided true-source divisor data, ordinary product-box
data and their marginal TV consequence (R132 explicitly verifies
that compatibility). It has Q_PP=Q_AA=0 and the same actual
U/semiprime algebra. In that measure the mixed S/H is 4a+o(1):
each actual weighted semiprime in its block has doubled ordinary
prime partner measure because their parities are opposite, and
each orientation therefore supplies 2a in these units. The model
(1)–(2) then give

    D/H -> 4a(1-a) > .79944.

For every allowed bounded c the modeled center term satisfies the
same marginal TV bound. The **same** positive envelope upper
must bound this number on the model: its ordinary parent measure
rho and the deterministic B values are exactly the same. Thus
even its optimal tiny-only median cannot give the needed .12384
upper using solely these input statements. This is a proof-level
obstruction for that class of actual proposed estimates, not
a statement that the physical fixed-shift covariance is known or
that no actual stronger analytic method could work.

A residual estimate would have to use the genuinely cofactor-
dependent signed joint difference on the left side of (5), retain
Q_AA on that same full population, and distinguish the physical
y=m+2 relation beyond its tiny label conditional marginals and
positive shifted product-box uppers. Existing high-label closure
tests are relevant nonlocal information, but their W'' credit
includes e.g. degree-two parents with B=0; it cannot be counted
as independent favorable macro mass in (2). No separate local
box upper or countermodel reweighting has been used to claim a new
upper. The finite numerical script checks constants only.
