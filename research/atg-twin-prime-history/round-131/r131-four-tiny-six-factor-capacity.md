# Four tiny slots at degree six: an actual joint positive/negative capacity bound

Use the unchanged R130 final incidence sum for W'' at the original
half-slab and actual shifted partner P or A, with delta=1/3650,
h=.001 and selected unordered primes r<s between x^delta and x^h.
The parent is squarefree and fixed-power rough as before. All selected
pair incidences, both orientations, are counted, including any further
prime factors in the small band. Call a prime-slot coordinate tiny
when it is <=h (and >delta). This isolates a subset of the remaining
degree-six short-four region, not a new coefficient or new ledger.

For the degree-six incidences with at least four tiny slots let P64
and N64 be the sums of the positive and negative parts of the exact
W'' on that same family. We show, with the **same** positive shifted
P+A multiplier 4.094 in both bounds,

    limsup P64/H < 1.577,    limsup N64/H < .00683.         (1)

Together with the audited R130 final genuine net degree-six-and-above
lower >2.6253 H this implies that the **remaining** actual incidences
(exactly two or three tiny slots at degree six, and all higher
degrees) have net signed positive mass >1.0483 H in normalized liminf.
The two upper estimates in (1) are not subtracted from one another
to manufacture an actual signed lower. For this last consequence
only the *positive upper* in (1) is subtracted from the genuine
previous signed lower, since the removed family's actual signed mass
is at most its actual positive part.

## 1. The exact six-slot expression

If at degree six at least five slots are tiny, the only other factor
has logarithmic coordinate >.985 since sigma>.99. The raw B gate
is closed. The only eligible marks are tiny prime subsets; in every
singleton/pair/triple subset sum at least two complementary tiny
slots remain, all their choices fit the cutoff, and the giant slot
cannot fit. Each sum vanishes by the complete Mobius sum. Thus
the row is zero.

Now exactly four slots are tiny. Denote their log coordinates by
t_i, i=1..4, alpha=sum t_i<=.004, and the other coordinates by a,b.
In every pure-tiny mark, the remaining tiny slots cancel against
one another unless one of a,b lies in

                      (.48-alpha,.48].                   (2)

No joint subtotal of both macros can lie near .48 or .49 since
a+b=sigma-alpha>.986. Indeed only the fixed cutoffs .48 and .49
occur, and the pure-tiny pair/triple ranges are always lower range.

Check all mixed marks. A selected pair consisting of one tiny and
one macro has all remaining tiny choices fitting automatically:
in the lower range there is a gap .02 between its maximum .46 and
cutoff .48; in the upper range the gap is .01 to cutoff .49.
The other macro cannot be included. Thus such a pair has V=0.
Pairs of both macros are not selected. A triple of two tiny slots
and one macro is either lower-range, where the remaining tiny slots
cancel at the same .02 margin, or upper-range, where its tiny middle
slot fails the actual R124 >.095 test; all other triples with both
macros exceed the cutoff. Pure-tiny triples are active (their second
slot is smaller than the pin table's z, so they cannot be omitted).
Every macro singleton mark, if eligible, has its own coordinate <=1/3,
so the tiny choices all fit by themselves and never with the other
macro; it vanishes. This argument also covers a macro very small
but strictly above h, since their joint subtotal is still >.986.

If neither a nor b lies in (2), every remaining tiny singleton,
pure-tiny pair/triple, and the high subset sum in raw B vanishes by
the same subset cancellation. Thus W''=0. Otherwise name the
boundary macro a, the other b. They cannot both be in (2), since
sigma>.99; in fact b>sigma-.48-alpha>.506 and b<.52, while a>.476.
The raw B gate is open; its eligible logarithmic slots are exactly
the two macros. There are no macro singleton marks on either partner.

Let E_l for l=0..4 count the l-subsets of the four tiny coordinates
whose sum is at most .48-a. We have E_0=1, E_4=0 in the open lower
boundary region (2). Put D=sum_l (-1)^l E_l. Replacing the raw high
sum by minus its complementary short sum gives B/L=b D: the
boundary macro a is present in the complementary divisor of the
slot b with its minus sign; the slot a itself has no boundary
complement. For the singleton, pair, and triple corrections,
expand first over the selected tiny mark and then the remaining
tiny subset. An l-subset containing the selected mark occurs with
multiplicity l, binom(l,2), or binom(l,3), respectively. Inclusion
of a gives one more minus sign. Thus the exact coefficients are

    Z_A/L = -E_1+2E_2-3E_3,
    Z_P/L = 0,
    Y_A/L = -2.5(E_2-3E_3),
    Y_P/L = -(E_2-3E_3),
    X_A/L = -30 E_3,
    X_P/L = -6 E_3.

(The E_4 terms vanish because a+alpha>.48.) Consequently the
two exact coefficients of W''/L are

    F_A = b+(1-b)E_1+(b+.5)E_2+(25.5-b)E_3,
    F_P = -b+b E_1+(1-b)E_2+(b+3)E_3.                     (3)

In particular F_A>=0 and F_A>=F_P: their difference is
2b+(1-2b)E_1+(2b-.5)E_2+(22.5-2b)E_3, whose possibly negative
E_1 term is bounded by .04*4 < 2b. Here all actual b are in
(.506,.52). The P coefficient is nonnegative whenever E_1>=1.
If E_1=0 then E_2=E_3=0 and F_P=-b. Thus the only negative case
in this six-slot sector is a true prime partner and a boundary
macro so high that none of the four tiny slots can be added.

These are pointwise signs on the physical pair, and count both
partner coefficients with the original weights. No ordinary
cofactor independence was assumed in deriving (3).

## 2. Pay both sides by the same actual positive upper

Fix the four genuine tiny log coordinates temporarily. In the
limiting ordinary macro simplex the other prime coordinate is
b=1-alpha-a with .516<=b<=.52 in the boundary range. Exact finite
slab corrections are O(1/L); use fixed narrow outer boxes and
shrink them after taking limits, as in R124/R130. Coefficients
and domains are bounded because all log coordinates exceed delta.

For 0<=l<=3 one has precisely

    integral_{.48-alpha}^{.48} E_l(a) da
        = sum_{|S|=l}(alpha - sum_{i in S}t_i)
        = binom(4,l)(1-l/4) alpha.

These are alpha,3alpha,3alpha,alpha for l=0,1,2,3.
In (3) use the upper coefficients .52,.484,1.02,24.984.
Their weighted integral sum is (30.016)alpha, so using 30.02
allows explicit slack. Since F_A dominates F_P, the positive
partner envelope is F_A times L(A+P) once, not two copies.
The negative envelope is .52 times L(A+P), supported only
on .48-a<min_i t_i, an interval of length at most alpha/4.
Its integrated bound is .13alpha. Both envelopes can thus be
paid by exactly the same R123 ordinary positive shifted multiplier
4.094 for P+A, without a signed distribution assumption.

For the cofactor integration the macro product denominator is
at least (.48-.004)(.52-.004)=.476*.516. Order the two macro
coordinates by taking the boundary a; there is no additional
factor two because only the smaller macro can be in (2).

The four tiny factors, two of which are the original selected
unordered pin pair, have the remaining two tiny factors unordered.
The two orientations therefore give a factor 2/(2!*2!)=1/2
on the four independent tiny reciprocal measures (equivalently
choose one of binom(4,2) pin pairs and order all four). The ordinary
integral of alpha on this incidence domain is exactly

    .5 int_delta^h ... int_delta^h (t_1+...+t_4)
                                  dt_1...dt_4 / prod t_i
            =2(h-delta) log³(h/delta).

Distinctness/repetition removal is power-small in the ordinary
product envelopes since each prime exceeds x^delta. Every
selected incidence is counted exactly, not confused with an
unweighted parent count.

Hence the **common actual upper normalization** for the positive
and negative capacities in (1) is

    C64 = 4.094 * 2(h-delta) log³(h/delta) / (.476*.516),

so P64/H <=30.02 C64+o(1) and N64/H<=.13 C64+o(1).
The attached independent rational script proves both strict
roundings in (1). In particular negative bound is on the actual
negative prime-partner row, not an absolute value of a model
expectation.

Combining the actual signed R130 equation on all selected labels
with this subset cap gives the remaining signed necessity stated
above. The result does not assert that the necessary compensation
in the other rows is large enough to prove any twin-prime lower.

## 3. A higher-degree vanishing observation and the remaining proof task

The small-slot cancellation generalizes structurally. For any degree
with k>=4 tiny factors (same h) of total log coordinate alpha,
if no subtotal of the other slots lies in (.48-alpha,.48] or
(.49-alpha,.49], then the exact W'' is zero. For each original
singleton/pair/triple mark select any one tiny prime not used by
the mark, which always exists; pair its two membership choices in
the Mobius sum with all other divisor slots fixed. The cutoff
cannot be crossed when all the non-tiny slots have the stated
separation. For raw B the eligible Lambda slot is non-tiny, so
the high-subset sum admits the same pairing. This also applies
when the largest-factor gate removes B entirely. Mark membership,
including the original omission test on a fixed triple, is
tested **before** that pairing and is not itself changed by it.
For large alpha use the literal intervals; this statement is
not a claim that their volume is uniformly small in the degree.

The six-slot calculation above uses exact inclusion multiplicities
on all four tiny bits and pays the two signs sharply, not just
this weaker vanishing statement. The corresponding 7+ multi-macro
boundary integrals, and the degree-six exactly 2/3 tiny sectors,
have not yet been fully paid. In particular sorting their positive
and negative bare integrals alone cannot justify subtracting two
positive upper bounds. The next actual input is a common-partner
capacity estimate on those remaining cofactor sectors, with the
R130 same-pin signed constraint retained. No artificial hybrid,
countermodel, or extra favorable negative credit is used here.
