# The resolution boundary for physical opposite-name transport

This note concerns the actual A rows of R135/R136, and their
remaining x^.003-rough raw comparison. It gives a concrete
nonliteral re-pairing of genuine factor-labelled rows preserving
the whole family of coarse signed readouts, and the exact
boundary at which additional reciprocal congruence makes that
re-pairing literal. It does not erase any PP row, prove a new
signed upper, or assert that the input A subpopulation has
positive mass. All actual primes and their factors stay genuine.

Use the original orientation eps=+2 or -2, dyad, L=log x,
H=Pi_2 x/L, and actual pairs y=m+eps=qs, q<s genuine primes,
q>x^alpha with alpha=.01. The A(y) weight is the original
log q/log y for q<=x^.48 and 1 above that threshold. The
parent may be required to be squarefree and rough (in
particular >x^.003), to have nonzero raw B, or to lie in any
actual selected subfamily. Work with one orientation at a time.

## 1. Transport of known actual rows, with an explicit absolute exception budget

On each actual row choose one specified parent divisor product b|m,
with b<=x^gamma; b=1 is allowed. It may be the product of all
parent pins whose reciprocal congruences are to be kept, provided
that total product bound is met. There is no replacement of those
actual labels. Distinguish both orientations if needed. In the
q-slot [U,2U], use the original R136 q intervals of width
O(U/K) with K=x^kappa (allow fixed log refinements), the allowed
contiguous y position intervals numbering O(K polylog x), and
the original matched translated short y-block. Separate the two
A-weight regimes at q=x^.48. A class records eps, actual b,
actual largest opposite prime s, q-slot/bin, y-position bin,
and short block. Every object is an original row before
transport. In particular

    q s = eps (mod b),    (s,b)=1.

For fixed b,s and orientation, the possible q are automatically
in one reduced class modulo b. No b-fold residue counting
factor is introduced. Since y=qs is increasing in q, the
combined q and y interval partition in a slot has at most
the sum of their numbers of boundaries, rather than a product.
The matching-block partition adds only x^o(1) intervals, also
absorbed in O(K polylog x) for fixed positive kappa.

Consequently the number of nonempty classes on ANY actual
selected subpopulation is

    O(x^(1-alpha+gamma+kappa) polylog x).                  (1)

Indeed there are at most x^gamma possible b, at most O(x/U)
possible s in a q dyad, O(K polylog x) combined position
classes, and O(L) dyads. This is simply an integer count,
not a distribution estimate for sparse actual primes.

There is also a relative-size version with no fixed global
gamma: in each slot [U,2U] require b<=U/(K x^eta) for a
fixed eta>0. The same count, using at most U/(K x^eta)
possible b in that slot, becomes O(x^(1-eta) polylog x).
For example, even the actual largest parent prime p, and
its reciprocal congruence, may be included in the
nonliteral transport on rows with p<=q x^(-kappa-eta)
(shrink the margin by a fixed factor if necessary). This
allows macroscopic p when q is larger; no bound on its
absolute exponent is required for the counting argument.

If gamma+kappa<alpha, the singleton classes therefore
contain a power-small number of rows. This is exactly the
label-size versus free q-size margin used by the R136 A
progression theorem (the other analytic level constraints are
separate). For its kappa=.00009, an actual b<=x^.003 gives
saving .00691; a product of two such named pins gives saving
.00391; even gamma=.009 gives saving .00091. The exceptions
are o(H/L), not just small relative to all integers. On any
fixed-power rough parent, the original raw or corrected log
coefficient is bounded by a fixed constant times L, so the
absolute signed exceptional weight is also o(H).

For every class of at least two rows cyclically permute the
opposite coordinates y. Since distinct rows with the fixed
s and orientation have different q, their new pair is
nonliteral: y' is not m+eps. Nevertheless it has the same
actual m, s, q-bin, y-position bin and short block. Both
cross observations

    s | m+eps,           b | y'-eps

still hold exactly, because s is unchanged and q' is in
the same determined congruence class modulo b. Every
selected prime factor of b has therefore kept its reciprocal
incidence. No assumption is made about reciprocal congruences
for further parent factors that were not put in b.

The permutation preserves the two exact unweighted marginals
and in particular the actual source multiset. Its A-weight
changes are uniformly O(1/(K L)): on the nonconstant branch
d A/d(log q)=log s/(log(qs))^2=O(1/L), and on the constant
branch the change is zero. Keep the singleton rows literal.
It follows that every bounded test of m,s and the named
coarse bins (hence of its entire parent factor profile,
every tiny identity set, or every originally named pin
dividing m) has weighted discrepancy O(x/(K L)) for
ordinary A-weighted mass. Tests multiplied by bounded
normalized log-score coefficients have discrepancy O(x/K),
which after division by H is smaller than every fixed
inverse-log power. This uses no cancellation in the parent
scores, and works for either sign. Rows may have other
named-pin incidences; a test depending only on m and s
survives all of them. If all their reciprocal incidences
are also required, put their product in b and respect the
stated total height bound.

There is an alternative if exact A-weighted marginals are
more useful than exact unweighted parent counts. In a class
with actual rows i and their actual a_i=A(y_i), put
S=sum_i a_i and use weighted pair measure a_i a_j/S on
(m_i,y_j). Thus the A-weighted parent and opposite marginals
are exactly a_i and a_j, and every weighted readout of
m,s and the coarse class is conserved exactly, including
all the signed row sums of R136. The corresponding
unweighted pair density is a_i/S (divide by the actual
a_j of its partner); its opposite marginal is exactly one,
and its parent marginal differs from one by O(1/(K L)),
since a_i>=.01 and the within-class variation is as above.
The diagonal's total **weighted** mass is
sum a_i^2/S<=1 per class. By (1) even this exact-marginal
construction has only power-small literal mass in absolute
units. Arbitrary bounded parent-dependent coefficients can
be retained simultaneously (there is no per-coefficient
reselection).

These are singular nonliteral re-pairings of the already
given actual rows, not bounded reweights of the independent
matched-block C* used in R135. They explain why that earlier
impossibility for a diffuse synthetic exterior cannot be
extended just by observing all coarse name arrays. All A
rows used here were actual before transport; no PP or P
row is removed, and the actual raw signed total is not
changed to a chosen value. There is no claim of new
cohort supply.

## 2. Exact resolution and macroscopic-parent closure

If a re-pairing with the same s is also required to keep
b|y'-eps, subtract the original relation b|m=y-eps.
Then

                  b | q'-q.                              (2)

Since s is a unit modulo b this is exact. Thus a q-bin
whose diameter is <b admits no nonliteral transport at all.
If q is named exactly, the same is immediate. The exponent
margin gamma+kappa<alpha in (1) is genuinely on the
opposite side of this boundary: if a mandatory b is
bounded BELOW more strongly than the bin diameter, the
freedom disappears. A bound merely saying b<=x^gamma
does not by itself imply either all bins are literal or
all contain a prime. The exact criterion is (2); (1)
provides the aggregate near-full nonliteral regime
without counting primes in individual short classes.
In the relative version, p>=q x^(-kappa+eta) is already
larger than any allowed q-bin diameter and forces literal
pairing if the reciprocal p congruence is required. The
transition for that experiment is p of the order q/K,
not p of the order q. The intermediate fixed-width
exponent strip is not paid by this argument.

In particular set p=P^+(m) on a squarefree active parent.
Naming that actual p as a function of m does not impose
the reciprocal relation p|y'-eps. Our transport preserves
all such m,s readouts. If instead that additional relation
is imposed, and p>q (more generally p greater than the
whole q-bin diameter), (2) with b=p forces q'=q. One
can also phrase the full two-high-label test directly:
p,s are relatively prime on the given actual pair, so if
both cross incidences hold, the difference
y'-m-eps is divisible by ps. If p>q, then ps>qs=y;
for a placement on the same half-dyad this already
forces difference zero. The short-bin condition often
forces it even for p smaller than q.

For completeness the actual predicate p>q itself can be
kept in the nonliteral construction, in the power-saving
sense relevant here. Exclude only the actual rows whose
p lies within O(U/K) of q in its dyadic q-slot [U,2U],
with the same fixed log factors if bins were refined.
On any such genuine row p,q are distinct, comparable with
U, and q s=eps mod p. Fix q and p and drop primality of s:
its number of possibilities in the slab is
O(x/(pq)+1)=O(x/U^2), since U is at most comparable
with sqrt(x). Count at most O(U) q and O(U/K+1) nearby
p. Summing over dyads gives

    O((x/K+x^(1-alpha)) polylog x)

actual boundary rows. This is power-small in both count
and absolute raw/corrected weight on the fixed rough
support. Leave them literal if desired. On all other
rows the sign of p-q is unchanged by the coarse
permutation. The cross-marker s=eps mod p of R136
arithmetic is also a test of m,s, so is already kept;
it is NOT the extra reciprocal relation p|y's difference.

There is a useful further quantitative scope for the
remaining x^.003-rough comparison. On its actual A rows
with q<=x^.027, if p<=q then Omega(m)>=38 for sufficiently
large x, since 37*.027=.999 and m>=x/2. This population
is a subset of the raised .001-rough population.
The R132 absolute raw component of its degree>37 tail
is bounded conservatively by the whole displayed tail
.000468082405 H (the bound there is the sum of separate
absolute components, including raw B). Thus, except for
at most .000468083H+o(H) of absolute raw A weight on
this low opposite-q band, adding the actual reciprocal
largest-parent-tag incidence would make the re-pairing
literal. This does not give a sign lower for that band,
nor an estimate on the large-q part of the residual.

## 3. A precise signed detector, and its required precision

There is another rigidity statement if the admissible
information is made much stronger than the R136 signed
totals. On a fixed-s nonconstant-A class suppose a
nonnegative coupling w_ij has both unweighted marginals
exactly one. Let a_i be the true original partner weight
and e_i=sum_j w_ij a_j - a_i its weighted parent marginal
error. Then the exact finite identity is

    sum_(i,j) w_ij (a_i-a_j)^2 = -2 sum_i a_i e_i.          (3)

It follows just by expanding both squares and using both
unweighted marginals. If the full weighted row marginal
is also required EXACTLY, (3) forces a_i=a_j whenever
w_ij>0. For fixed s on the nonconstant branch A(qs)
is strictly increasing in q, so this forces q'=q.
On the plateau A=1 this extra statistic distinguishes
nothing; one would need e.g. an additional strictly
monotone opposite-q observation.

More quantitatively, under the reciprocal congruence for
b, every nonliteral moved pair has |q'-q|>=b.
On its q dyad the derivative of A with respect to q
is >=c/(U L) with an absolute c>0. Therefore (3) gives

    sum_i |e_i| >= c' (b/(U L))^2
                     sum_(i,j:q_i!=q_j) w_ij.             (4)

Thus a positive moved mass can be detected by a genuine
signed row test (use a_i itself) at this much finer
precision if both exact unweighted marginals are present.
For the cyclic coarse transport its squared discrepancy
in (3) is only O(N/(K^2 L^2)), in addition to the
O(N/(K L)) bound for arbitrary bounded signed row tests.
At fixed polynomial separations b<<U these scales are
power-small. R136's arbitrary inverse-log progression
errors and the finite normalized signed variation bounds
do not supply such exact or power-precision constraints.
The exact A-weighted product coupling of section 1 does
not have the exact unweighted parent marginal, so it
does not contradict (3). In neither construction is an
unpaid exact per-parent equality silently asserted.

In summary, LITERAL opposite names or reciprocal large
parent incidences give rigidity; merely improving the
known coarse signed large-name comparisons in their
present size range does not. The new conditional
arithmetic estimate that would pay the large reciprocal
tag or its corresponding signed precision remains
separate. The active macroscopic branch has not thereby
acquired a true relative signed upper, and the P channel
and twin atom have not been modified. These are elementary
paper identities and counts on the given genuine A rows,
with the indicated prior rigorous degree-tail input.

