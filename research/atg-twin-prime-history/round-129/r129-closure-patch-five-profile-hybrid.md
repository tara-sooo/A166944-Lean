# A finite scalar hybrid with genuine closed rows and explicit signed compensation

R128 actual-scalar-input-countercontrol.md (fixed round commit 43136f78...) and
true-high-label-closure-and-shift-localization.md are the inputs. We construct
a nonnegative finite measure on pairs of actual integers, with **genuine
physical pairs on the extra closed negative submeasure** and specified
actual prime-product profiles on the compensating submeasures. Its named
scalar tests from R118/R126/R127 and the R128 signed closure lower are
simultaneously feasible with no prime pair. All its coefficients are the
literal R124 coefficients, not freely assigned signs. We explicitly
distinguish this limited scalar witness from a measure preserving every
earlier local positive upper or conditional distribution.

In particular, the extra high-label reference bound 14.787...H in R128 (1)
is not a constraint in this witness. We enforce the **two-cross-label
closure signed bound** (3). The signed proof of R128 supplies that bound on
physical pairs; here we show it alone, together with the enumerated global
scalars and global correction equalities, is not sufficient.

Throughout use L=log x, H=Pi_2 x/L, M=H/L, the original half-slabs and
two orientations, with their translate relation on genuine physical rows.
Write Z,Y,X for the total of the original singleton, pair, triple corrections
with their own A/P multipliers, so W'=B(A-P)-Z-Y, W''=W'-X. Each correction
here is evaluated on its own parent m and partner y, including the genuine
opposite partner weights. Denote the global signed residual by R as in R120.

## 1. Put in real closed rows, not an unconstrained closure flag

Let C be the R128 two-cross-label closure family, in the strip ranges
.012<t<=.08, x^.01<q<=x^(l-.001), with r the unique small parent pin,
and the actual A partner y=q s. Retain the **robust low-degree** subfamily:

* degree two: keep all rows;
* degree three: keep the short-pair-paid case, the two-large-factor case,
  and the one-large-factor case; omit the full-loss case with no large
  factor when the first pair is long;
* degree four: keep the case where the product of the three least slots
  exceeds x^.48 (the two lower pair marks pay).

These are precisely the cases in R124 credit.md §2 used for its reference
lower minus E2,E3,E4,E5. The first, fractional E2 loss is retained (then
the one large coordinate is at most .52 in the limit). The full-unit
losses discard the other cases, including all 5/6-degree rows.
On the retained rows the literal W' is at most -.47 L A(y) for large x:
degree two pays one unit; degree three pays at least one minus the one
large coordinate in the fractional-loss case, and at least one elsewhere;
degree four pays at least one by the two lower marks. There is no
X correction on this Pcal family. In particular these are genuine negative
rows, not a signed average whose absolute constituents are unknown.

The R128 rational proof gives the following lower for the negative
W' on just these robust rows, in units H, summing the original orientations:

    .183923630289 - .046201885581 - .025812186095
                   - .014005874075 - .000013526715
    > .09789.

The reference and all losses are on the actual restricted A source.
This is the K part of R128's calculation with the full-unit-loss regions
omitted, before charging its separate C5,C6 maxima. No new sieve or
assumed source lower occurs.

For sufficiently large x, choose a common nonnegative multiplier tau<=1
on this physical submeasure so that the negative W' sum equals
e0 H, e0=.06966. (If desired use its exact finite signed sum to define tau.)
Add this actual submeasure and its transpose to the old matched-block
R126 C* measure. The R128 inequalities r|y-eps, s|m+eps are satisfied
literally here and the joint modulus exceeds the entire dyad.
Each selected physical pair is added at most once in each orientation:
if the reverse can also have degree two parent, it cannot satisfy the
strict opposite inequality q<r defining the selected closure. No choice
of an affirmative closure flag on the model rows has been made.

Both coordinates in this addition are composite. The reverse has a
nonzero partner weight only at degree two of the original parent, and
then W' in reverse is exactly -L A(m). Here q and r are both above .01
and no larger than .08 in log coordinates. Thus all newly closed
contributions in the R128 test are negative; the desired signed lower
-.069659766862H is satisfied with strict margin. There is no new twin atom.

Write D_R,D_Q,D_Z,D_Y,D_X for the changes in R,Q_AA,Z,Y,X divided by H.
The robust bound gives added L sum A(y)/H <= e0/.47 on the designated
parent orientations. Only original degree two gives D_Q, and its
original W' equals -LA(y). Hence

    0<=D_Q<=.16 e0+o(1)<.01115,
    |D_R-D_Q|<.31, |D_Z|<1.75, |D_Y|<3.56, D_X=0.          (1)

For the second line use the following exact original coefficients.
On degree 3/4 the raw |B|<=2L (the three-slot and four-slot graph
formulas of R122, with the vanished large-factor cases excluded).
The singleton absolute sum is <=8L, since on four slots each
eligible mark is 1 minus its short-pair degree, and all vanished
support cases have zero. The pair correction is nonnegative through
four slots, and at most 4*6 L=24L, since each marked-pair V lies
between zero and one. The reverse degree-two contribution changes
only Z by L A(m), whose total <=(8+o(1)) e0 H because r<=.08,
q>.01 and the two slab logs differ by o(L). These bounds prove
(1), allowing strict slack as x grows.

All P-partner source scalars from R118 and R127 are unchanged.
Only the degree-two additions enter the frozen g(P+w) response,
and its two-orientation increase is at most (9+o(1))e0H<.628H.
Indeed on these smaller-prime coordinates g<=A(1+o(1)), w<=1+o(1)
by the original R123 piecewise formulas, so the response is bounded
by L(A(m)+A(y)). The previous full model upper was 1.302H; thus
the new sum is below 1.930H, still below the R127 upper 2.797930H.

The Pcal lower K, and its negative I, improve, while the original
C5/C6 maximum costs are unchanged. The added rows have degree at most
four in either orientation. In particular the earlier C5/C6 upper
bounds are not being reused beyond their support. No X correction
arises, and the old two-small-pin families are disjoint from all
these additions (both original and reverse least coordinates exceed
.01). Their actual signed compensation constraints are untouched.

## 2. Five explicit other profile packets restore the global signed equations

The physical addition alone need not satisfy the old global relation.
We now give its concrete compensating signed directions. The following
strictly ordered rational profiles are in units 1/100000. Always use
the actual genuine squarefree A partner with least logarithmic
coordinate in (.149,.150), never a prime partner.

| packet | parent prime logarithmic coordinates | (B/L,Z_A/L,Y_A/L,X_A/L) |
|---|---|---|
| 1 | 23055,28545,48400 | (.484,2,0,0) |
| 2 | 17612,37664,44724 | (1,1,0,0) |
| 3 | 8493,9009,9186,10545,16098,17457,29212 | (-.54041,-2,7.5,-480) |
| 4 | 8511,8968,9866,23819,48836 | (.48836,4,-19.5,120) |
| 5 | 8993,9395,13011,32104,36497 | (-1.49508,-7,20,30) |

These are actual coefficient computations, using the original divisor
subsets and all pair/triple ranges (the companion exact Fraction script
recomputes every entry, including the signed pair and triple corrections).
All profiles have odd degree at least three and least coordinate greater
than .08. The partner's q range is disjoint from every listed slot and
its other prime lies above .85. No gcd overlap is possible on these
profiles. Neither orientation belongs to Pcal or any of the two-small-pin
families. For each packet the reverse orientation has partner weight
A=P=0, since the forward parent has at least three factors.

A packet is a genuine nonnegative finite measure, not an abstract
additional scalar. Use the R126 matched-block C* measure on the
corresponding profile box (each coordinate within eta=10^-8 of the
listed center), and the indicated actual A partner band. Its natural
mass there is positive for every sufficiently large x. The ordinary
PNT product-box argument verifies this: choose the first j-1 actual
primes in slightly smaller fixed exponent intervals, then the largest
prime in the actual remaining product interval for the selected
matching block. That prime's interval has polynomial left scale and
relative length exp(-O(L^1/4)), so the classical zero-free-region PNT
ensures positive relative counts. The same applies to the two actual
opposite prime factors in the block. All support conditions are
strict and the centers sum to one. These packets have odd parent
degrees and an even partner degree, so the old localized parity
factor is exactly 2 and all row weights positive. Normalize each
packet so its L sum A(y) in the forward orientation is exactly H,
and add its transpose.

The vector of the four scalars (R-Q_AA,Z,Y,X)/H on the normalized
packet is precisely (average B/L,Z_A/L,Y_A/L,X_A/L); Q_AA=0 on it.
The last three entries of the displayed vectors are constant over
the corresponding box. The first differs from the center entry by
at most 7*2^6*eta (each prime-log slot is perturbed by eta and uses
at most 2^(j-1) signed subsets). The original B gate is unchanged.
There is no P partner and no g/w response contribution from either
orientation of any of these packets.

To see the exact feasibility, form the 5 by 5 rational matrix V with
these vectors as its first four rows (one vector per column) and
last row all ones. The script computes its inverse, and in particular
the exact positive null weights, i.e. the last column of V^-1:

    (109510909/367119491, 42639782/367119491,
     30168400/367119491, 99298000/367119491, 1819200/7811053).

These sum to one and span a strictly positive relation among the four
signed directions; the augmented matrix is invertible. Put
d=(D_R-D_Q,D_Z,D_Y,D_X). For the actual normalized packets let V_x be
the augmented matrix with their actual first-row averages.
Use the amplitudes

    c = V_x^-1 (-d_1,-d_2,-d_3,-d_4, 11)^T.

The certificate proves positivity uniformly for the bounds in (1):
the center inverse has row-sum absolute norm <2; the minimum possible
component of V^-1(-d,11) exceeds .12884. The matrix perturbation has
norm <=5*7*64*eta, and the inverse perturbation norm is at most

    4*(5*7*64*eta)/(1-2*(5*7*64*eta)) < 9e-5.

Since the target vector has norm at most 11, every actual amplitude
is strictly positive (in fact >.12). Their sum is exactly 11.
Thus the corrections use five specific nonnegative true factor-profile
packets of finite, explicitly bounded total normalized amplitude;
there is no freely assigned sign of an arbitrary complement variable.

By construction the added packets cancel all three global correction
changes and the change in R-Q_AA exactly. They provide actual positive
and negative W'' contributions on the original outside profile geometry
(the third has W''/(L A) near 473.96 and the fourth near -104.01).
The exact signed identities hold because all five profiles evaluate
the original coefficient.

## 3. Simultaneous constraints and the precise missing layer

The resulting finite nonnegative measure is C* + the real closure
submeasure + the five compensated packets. It has the following
properties.

* No PP row was added, and Q_AA/H<.01115. Its global residual satisfies
  (R-Q_AA)/H = beta+o(1), exactly the fixed R120 equation at N2=0.
  The global Z,Y,X corrections remain their old sums o(H).
  Thus the global W' and W'' comparison remains the same; all added
  parent degrees are at most seven and squarefree rough, so any
  R124/R126 tail or small-factor correction outside those degrees
  stays unchanged.
* Every R118 true P-root scalar and R127 gP lower or C(a) lower stays
  unchanged, with the earlier strict slack. The full frozen positive
  response remains <1.930H as above, so the R127 global upper also
  continues to hold (R/H<=beta+.01115+o(1)).
* Physical closed negative mass >.069659766862H is present. Its two
  high-tag tests are actual divisibilities, not new Boolean flags.
  The original one-pin negative K/I credits increase and their C5/C6
  adverse costs are unchanged. All previously credited two-pin
  families and their compensating signed sums remain unchanged; the
  new packets lie outside them.
* Stronger than merely retaining the **tiny** tag cells: none of the
  added coordinates can have any nonconstant prime divisor at most
  x^(36/3650). Indeed every added coordinate has least log-prime
  exponent strictly above .01>36/3650 (and more for the packets).
  Consequently every nonconstant short-pin coefficient test
  sum_{b|m} W',W'',B,Z,Y,X with 1<b<=x^(36/3650) is unchanged exactly,
  as are the R126 exact tiny-tag cell compensations. But other
  conditional moments need not be preserved.

This is a rigorous **finite profile scalar hybrid**, not a witness
for all known local distribution inputs on the actual arithmetic
sequence. In fact one can exhibit exactly the missing information
that already rules out this particular hybrid if it is imposed.

The fourth packet is necessary with positive amplitude (> .12 as
proved above). Its ordinary uncorrelated profile-mass integral is
tiny: the free four coordinates each range over length at most
2eta and all five coordinates exceed .08, so I_5(1) <=
(2eta)^4/(.08)^5. The standard R123 positive shifted upper with
multiplier 4.094 for P+A would bound its actual L A-partner mass,
in units H and in one orientation, by less than 10^-23.
Our normalized fourth packet alone supplies >.12, so it flagrantly
violates this genuine *profile-specific positive upper*.
The finite rational certificate checks the conservative numerical
upper. Replacing this narrow packet by an allowed broad sector
with sufficient pointwise-coefficient and divisor-moment capacity
would be a different constrained problem, not established here.

Thus the scalar constraints together with the actual closed
negative credit are still feasible at the level requested,
even with exact global signed equations and unchanged R126 tiny-pin
compensation. Their feasible point does not preserve all local
positive/conditional analytic data that were used to prove those
global constraints. It must not be advertised as a model satisfying
every R118–R128 theorem or the extra single-high-label reference
14.787H. In particular it does not prove that the stronger
closure-plus-local-distribution problem is feasible or infeasible.

The useful next quantitative test is the bounded-capacity
counterpart of the explicit four-coordinate cone: require each
outside profile's compensating mass to obey its own true shifted
upper and its same-source small-modulus moments, while retaining
the physical closed submeasure. The unconstrained nonnegative cone
calculation above is solved; its own local upper excludes it by
more than twenty decimal orders. That is a precise missing layer,
not a newly introduced independent favorable scalar. No twin-prime
lower is asserted.
