# Genuine degree-six-and-above signed compensation on the same two prime labels

This is a new actual fixed-shift estimate, not a modification of the R129
countermeasure. Keep all R124 definitions, the exact triple-corrected W'',
the two physical orientations, and H=Pi_2 x/log x. Put delta=1/3650,
h=.001, and select unordered distinct primes r<s in (x^delta,x^h].
The selected pair may have other small primes in its cofactor; our count
is an **incidence sum over pairs**, not a disjoint partition by exactly
two small factors. The inner R126 two-pin core does have exactly two
such factors and is counted once. No changes to the signed coefficients
or partner A,P are made.

For each orientation and each such actual pair b=rs write T(b) for the
signed total of W'' over m in D with b|m (D is the original squarefree
x^delta-rough parent set). Define T_j(b) by degree j=Omega(m), and
P_j(b),N_j(b) the positive and negative parts on exactly those rows,
so T_j=P_j-N_j. Sums below include both orientations and all selected
pairs. We prove

    limsup sum |T(b)|/H < .000097,                          (1)
    limsup sum P_5(b)/H < 1.28508,                         (2)
    liminf sum_{j<=5} N_j(b)/H > 2.6254,                    (3)
    liminf sum_{j>=6} [P_j(b)-N_j(b)]/H > 1.34.            (4)

All the signs through five factors, including an actual upper for their
positive part, are kept in this comparison. In particular (4) says
the compulsory adverse balancing mass cannot all occur at degree five.
We also obtain the stronger **cellwise signed cap**, not just a lower
on the total positive mass:

    limsup sum | sum_{j>=6}(P_j(b)-N_j(b))
                    - sum_{j<=5}(N_j(b)-P_j(b)) |/H < .000097.  (5)

There is no unweighted absolute upper on P_{>=6} from (5) alone.
The whole high-degree compensation is tied to its own negative
cofactor contribution and the same low-degree cells. A bounded
positive-measure model or a new global twin-prime inequality is not
being asserted.

## 1. Extend actual signed variation to h=.001

Use the original R124 short-divisibility estimate (11) for W'' with
odd squarefree auxiliary modulus d<=x^(36 delta). R121/R122/R123 and
R124 transfer §4 supply it component by component; the pointwise
bound on the true partner support is

    |W''| <= C L tau(m),  C=242962465351,

as recorded in R126 r126-two-tag-signed-variation.md. No relative
estimate at an individual fixed pair b is assumed.

For arbitrary signed pair weights |w_o(r,s)|<=1 in each orientation,
multiply the R124 product-cut approximation to the small-prime gate
by sum_{rs|m} w_o(r,s). Use the same bands gamma_i=delta 16^-i,
theta_i=gamma_i/16 and now take product ranks B_i=26+4i.
Every selected low-prime divisor product a is coprime to the actual
selected b=rs. Their total exponent fits the original short-modulus
budget, since

    2h+delta(26*16/15+64/225) < .009677 < 36 delta.

The same unused-tail argument as R124 includes a boundary product.
A combined monomial ab determines the two large pin primes uniquely,
and the low band constituents uniquely. Hence all signed polynomial
coefficients have modulus at most one. The entire polynomial proper
has arbitrary-log-small signed total uniformly in the pair weights,
by the actual short-divisibility estimate.

We spell out the new positive error rather than paying a factor for
the number of possible pairs on an integer. For a boundary low product
a at band j, selected b, and m=abv, write

    tau(m) <= 4*2^omega(a)*tau(v)
             <= 4*2^(omega(a)+1) sum_{d|v,d<=sqrt(x/(ab))}1.

Here a,b are coprime and squarefree; v need not be squarefree.
The original exact suffix forces P^-(v)>x^theta_j. The positive
divisibility modulus ab d is <=sqrt(ab x)<x^.52, within the unchanged
R124 ordinary two-root upper-sieve budget. For a fixed j use exactly
its .38 upper in units Pi_2 x/(ab d theta_j*.01 L^2), and as in its
proof sum the reciprocals of the remaining rough d at cost (1+o(1))/theta_j.
Relative to the R124 bound the only new multiplier, after summing
the pin pair, is therefore

    4 sum_{delta<log r/L,log s/L<=h,r<s} 1/(rs)
                      -> 2 log²(h/delta).

The variable-j domination from R124 also applies: use denominators
p-1 for the extra b factors, their bounded harmonic mass, and the same
factorial tail in j, so convergence is uniform in the weights.
The dimension-one divisor split has not been enlarged by a new number
of summands. With I<20.174 and 16^4 exp(-16)<.0074 from R124,
the total limsup error in units H is at most

    C*2log²(h/delta) * [4*.38/.01]*(16/delta)^2
                       * exp(-4*26+2I)/(1-16^4 exp(-16))
       < .000097.

The accompanying rational certificate evaluates this expression by
positive log series and the positive Taylor lower for exp in the
denominator. For passing from rough gate to D, squareful rows with
a prime square divisor above x^delta cost a fixed power of x:
the count is O(x^(1-delta)+sqrt x), the weight is divisor bounded,
and the number of selected labels on rough m is bounded by a constant.
Use the standard fixed divisor moments (or a smaller fixed divisor
power exponent). Thus no extra normalized term survives.

Now choose each pair weight equal to the sign of the actual signed
T(b). Uniformity in these weights proves (1), and (5) is the exact
identity splitting T(b) into low and high degrees.

## 2. A new genuine upper for positive degree-five incidence

With two of the parent primes below x^h< x^.01, every such five-factor
parent lies outside the original R124 one-pin family. Thus its existing
pointwise estimate W''<=W (the value before either higher pair/triple
correction), from R124 transfer (10), applies. It suffices to bound
the positive part of W=(B-Z_A)A+(-B-Z_P)P.

Fix selected r,s, coordinates t,u and their sum v=t+u<=.002.
The other three cofactor log coordinates a_i>=delta sum to sigma-v,
sigma=log m/L=1+O(1/L). For a subtotal a(S) of a subset of these three
other vertices define its two-pin difference

    D(w)=1_(w<=.48)-1_(w+t<=.48)-1_(w+u<=.48)+1_(w+v<=.48).

Its absolute value is at most one and it vanishes unless
.48-v<w<=.48. Empty and all three-cofactor subsets cannot qualify.
Let Nbd count the boundary singleton and pair subtotals in that interval.
The exact raw B high-subset sum can be replaced by the negative of its
short sum, since the full alternating sum is zero. The two tiny pins
do not supply an eligible logarithmic slot in B. For each boundary
subtotal S the log weights of eligible cofactor slots outside S sum
to at most sigma-v-a(S)<=.52. Hence its possible absolute contribution
to B/L is at most .52. The original largest-factor gate can only
remove all those raw contributions, not increase the bound.

At each of the two tiny singleton marks, the other tiny factor gives
a first difference. A cofactor singleton boundary enters with minus
sign and can give at most one to -Z_A/L; a cofactor pair boundary
enters with plus sign and gives no positive contribution. A marked
cofactor vertex contributes a second difference at a subtotal containing
it. No cofactor boundary singleton can be an eligible vertex (its
coordinate is above .478>1/3). A boundary pair can have at most two
eligible endpoints, each of magnitude at most one. Thus **for either
kind of boundary subtotal** its adverse contribution to -Z_A/L
is at most two. The tiny pins cannot contribute to Z_P. On a boundary
pair the sum of the log weights of possible cofactor marks on P is
at most its subtotal <=.48, and a boundary singleton has no P mark.
Consequently each boundary subtotal costs at most one in the
prime-side coefficient -B/L-Z_P/L.

Combining these exact estimates, on every selected five-factor
incidence, regardless of whether some further cofactor factor
is also small,

    (W'')_+ <= W_+ <= 2.52 L (A(y)+P(y)) Nbd.              (6)

In particular we did not assume the selected two pins are the two
least, nor that the cofactor is bounded below by .17/.22/.245.
Repeated prime factors are already excluded by D.

For the summed actual rows use R123's positive response 4.094 on the
ordinary product weight including the distinguished selected pair
and the multiplicity Nbd. It is a bounded nonnegative weight (the
total degree is five), symmetric in the original unordered factors.
Its integral counts the selected unordered pairs with their exact
multiplicity. The fixed exponent boxes/PNT and the shifted upper-sieve
argument apply with this bounded number of representations. There
is no per-pin shifted equidistribution assumption.

For one boundary singleton, or one boundary pair, integrate in the
limiting three-cofactor simplex of sum 1-v. In the labelled calculation
there are three choices of that subset, and the division by 3! gives
a factor 1/2. Fix its subtotal w, whose available interval has length
v. The remaining pair split (or the selected pair split) has integrated
reciprocal product 2 log((S-delta)/delta)/S, where S is its pair subtotal.
The other vertex reciprocal supplies the remaining 1/w or 1/(1-v-w).
For both kinds together we obtain the upper integral

    [2 v log(1/delta)] / [(.48-.002)(.52-.002)].

This is valid after the usual fixed narrow boundary enlargements
and then shrinking, since all factors are at least delta. We count
boundary multiplicities, not their union without multiplicities.

The sum of v=t+u over unordered pin reciprocal integrals, with both
physical orientations, is exactly

    int_delta^h int_delta^h (t+u) dt/t du/u
                     = 2(h-delta) log(h/delta).

Substituting this and (6) gives an upper of 1.285071507 H in
normalized limsup (certificate <1.28508). This proves (2).
The averaging of the actual subtotal width over the actual selected
prime labels is important; replacing it by its maximum .002 is
needlessly weaker.

## 3. The same actual labels have enough negative mass below degree six

Use the R126 audited genuine two-pin core (z0=.245) from
two-pins-on-the-same-signed-sum.md, now with the selected pin range
restricted to h=.001. The same proof and its BFI/Wu positive
distribution input work without any change to the coefficients:
the entire marked modulus is still <=x^.57, and in fact the
additional pin-product exponent is at most .002.
That proof yields per H/phi(rs) reference lower

    (25/7) log(9/7) [1+2.5 log(33/16)].

The actual exceptional two-macro interval (.46-v,.48] has width
<=.022 rather than .03 and denominator >=(.46-.002)(.52-.002)
in the ordinary integral. Use exactly the same shifted positive
upper 2.5*4.094. Thus the total genuine negative core credit
over all selected pins (both orientations) is >2.63656H.
This is a restriction of its actual sieve proof, not a proportion
deduced from the broad-family lower. Its full inner core W''<=0.

Remove degree six of this core from the negative credit now.
All four macro coordinates exceed .245. No macro pair fits below
.49, and each macro is below 1-3*.245=.265, so no boundary singleton
or pair occurs. Directly in the existing R126 formulas B=Z_A=Z_P=0,
Y=-3L(P+2.5A), X=L(120A+24P), hence

    -W'' = L(112.5 A + 21 P) <=112.5 L(A+P).

Its ordered four-cofactor integral is at most

    (1-4*.245)^3/[144*.245^3*(1-.002-3*.245)].

The same 4.094 actual positive shifted upper and unordered pin
harmonic factor (both orientations) log²(h/delta) give a lost
negative degree-six mass <.0111H. In particular the remaining
degree<=5 genuine negative core contributes >2.6254H, proving (3).
The inner core has precisely the two selected pins, so its negative
credit is not inflated by incidence multiplicity. Other negative
low-degree rows may only increase (3).

## 4. Same-label six-plus comparison

For every selected pair (and orientation), all degree<=4 terms of
W'' are nonpositive by R123/R124, so the only positive low-degree
terms are counted in (2). Combining (1)–(3),

    sum_{b,j>=6} (P_j(b)-N_j(b))
        = sum_{b,j<=5} (N_j(b)-P_j(b)) + sum_b T(b).

The certificate, with the unrounded constants, gives a strict lower
larger than 1.34 H for its liminf. This proves (4). It also yields
the corresponding cellwise upper in (5), i.e. no net degree-six-plus
cofactor surplus above the negative low subtotal (minus its positive
part) beyond the small variation allowance. In particular in any
selection of these exact unordered labels the signed discrepancy
in that relation is bounded by the same total variation error.

This is a true constraint on the joint physical factor profiles
complementing R126's compensation theorem for much smaller exact
two-tag counts. It permits additional small prime factors in the
cofactor and therefore is explicitly an incidence-weighted assertion,
not an absolute total over disjoint parents. Its proof uses no
artificial resampling, no assumption of parity independence, and
does not assert that the compensating mass appears at degree six
alone. It does not bound the whole remaining original signed R
by a favorable number: the high-degree positive and negative
contributions enter together. All constants and claimed normalized
bounds are for paper-level analytic estimates with the classical
BFI/Wu input already used on the actual source in R126. The code
verifies only their finite rational budget.

## 5. Stronger consequence of the independently established R129 five-slot signs

The foregoing calculation was deliberately an independent fallback using the
R124 five-factor comparison W''<=W and its boundary errors. The intervening
R129 theorem **all-five-factor-outside-nonpositive.md** establishes the
stronger pointwise statement W''<=0 on every degree-five row outside Pcal.
Each selected incidence has two prime factors <=x^.001 and is outside
Pcal, so that theorem applies on this exact family irrespective of any
further small prime in the cofactor. Thus in the current combined ledger

    P_j(b)=0 for j<=5,
    limsup sum_b |sum_{j>=6}(P_j(b)-N_j(b))
                      -sum_{j<=5}N_j(b)|/H < .000097,
    liminf sum_{b,j>=6}(P_j(b)-N_j(b))/H > 2.6253.

The last bound is K-N6-err in the companion final rational certificate,
whose numerical lower is 2.625378059403522... . The old independently
proved positive upper (2) is **replaced**, not subtracted again. All
negative and positive high-degree terms are still in the same
cellwise signed equation.

Moreover, the independently proved R130 pointwise six-slot result
**six-factor-omission-necessary.md**, §2, applies to any selected
degree-six incidence when its four least prime logarithms sum to more
than .49. Its least two slots are each <=h, hence <.03, and its third
slot is <=(1-2delta)/4, so the first-three sum is <.46 as required.
Thus on these incidences **positive degree-six W'' requires the
product of the four least prime factors to be at most x^.49**.
The entire necessary positive high-degree compensation now lies
in this genuine short-four degree-six sector and the degrees >=7,
with both sides of the same exact signed relation retained.
This is a localization of the remaining actual adverse side, not
an upper for it or a new twin-prime supply.
