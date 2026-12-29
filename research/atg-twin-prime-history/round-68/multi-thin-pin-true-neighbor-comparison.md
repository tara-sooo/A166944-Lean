# R68: simultaneous thin pins in the genuine near-birth Type II quadratic

This is an enhancement of R67, using the same physical full-profile
R45/R66 true-neighbor prime quadratic. There is no fresh local
prime selection, no joint primality main term, and no new lower
for the near-birth proxy. The new estimate uses several *actual*
distinct prime divisors rather than paying for a single mark
or replacing a factor slot by a virtual one.

## 1. Fixed parameters and the legal proxy

Use exactly the R67 reverse +3 relation on a physical factor
dyad and actual allocation dyad:

    Q=mn=2eh+3, Q'=m'n=2eh'+3,
    P=2eh+1, P'=2eh'+1,
    m'-m=2ek, h'-h=kn, k!=0.

Both P and P' are actual primes. Thus d=1 in the retained
small-mask square. Keep the same full original ordinary/group
h,h' profiles, true prime n (or its previously legal
nonnegative rough enlargement), fixed admissible class C,
and all of R45's fixed strict profile, h-prime and shift
margins. In particular the positive free-e sieve and
weighted h,h',n singular average of R45 are assumed
available in this stratum. We add conditions to that
stratum; we do not assert it covers all allocations.

Write U=x^u, UV~x, E=U/S, S=x^epsilon with fixed
epsilon>0, and E'~E up to fixed log factors, as in R67.
The free e-parameter interval has containing length

    T~E'/(VC)=x^(2u-1-epsilon+o(1)),

and the actual nonzero k satisfies |k| <= x^epsilon L^O(1)
throughout. Let u lie in a fixed compact subinterval of
(1/2,1), inside all the above original margins. Fix integers
j>=2 and r>=1 with r<=j-1. In addition require, uniformly
on the chosen u-range, fixed positive margins

    (2-r/j)u-1-epsilon > c1 > 0,
    u/j-epsilon > c2 > 0.                              (1)

Choose eta0>0 sufficiently small after these fixed data,
so that for 0<eta<=eta0

    sigma=u/j-eta > epsilon+c2/2,
    (j+1)sigma>u,
    r*(u/j+(j-1)eta) < 2u-1-epsilon-c1/2.

In particular the cutoff of the free-e upper sieve can
be chosen to be a single sufficiently small fixed power
of x below all new length margins, the actual thin
prime lower height, and the previous positive rough
cutoffs. This choice and the corresponding upper
constants may be fixed before decreasing eta.

Use the R67 full ordinary-cell center (before later
restricting the dyadic endpoints)

    J(m)=1_(P^-(m)>x^sigma, Omega(m)=1 mod (j-1)),
    c(I)=#ordinary primes in I / #ordinary J in I,
    alpha(m)=I_pr(m)-c(I(m))J(m).

As in R67 this is a legal ordinary discrepancy sequence:
the actual largest prime is at fixed positive polynomial
height, the remaining factor determines the Omega
condition, and the principal full-cell mean is exactly
zero. Nonprincipal log-modulus characters and the
Mellin twists have the original R65/R67 arbitrary-log
bound by prime Siegel--Walfisz and summation over the
actual cofactor. The support of alpha is fixed-power
rough. The results below concern this centered sequence,
not a possibly uncentered phase twist of the old
W-rough comparator.

A composite on J has exactly j prime occurrences,
all in the thin band

    B=[x^sigma,C0*x^(u-(j-1)sigma)]

for fixed C0. Put delta=eta+1/L. Uniformly in the
compact exponent range, the sum of 1/q over primes
in B is O_j(delta). The ordinary ratio satisfies
the sharper R67 sieve-agent estimate

    0<=1-c(I)<<_j delta^(j-1).                           (2)

Indeed choose j-1 actual thin occurrences, allowing
overcounting and repeated choices. At fixed product A,
the remaining true prime lies in the scaled original
log-cell, with polynomial height and its original
inverse-log relative width. Its number is
O(|I|/(A L)) by the ordinary prime number theorem
upper, uniformly in these cells. Sum over the j-1
reciprocal thin bands, and use the prime denominator
>=c0 |I|/L in the complete cell. This also proves (2)
uniformly for small fixed eta after the above choices.
With J_c the indicator of the actual j-factor composite
part of J, we obtain the pointwise envelope

    |alpha(m)| << delta^(j-1) I_sigma(m)+J_c(m).          (3)

No claim about the ordinary ratio being the actual
prime-conditioned ratio enters this envelope.

## 2. Exact non-overlap and unit conditions

Before inserting the pins, remove all physical pairs
where Q or Q' contains a square of a prime >=x^sigma.
This is a power-small error in the actual de-weighted
quadratic, by the same divisor count as R67: in the
physical height interval the number of such integers
is O(x^(1-sigma)+sqrt(x)), and at fixed Q,k all actual
e,n,m,h and allocation representations have total
divisor multiplicity x^o(1). Summing the actual
|k|<=K0 with e~E', K0 E'<=U L^O(1), bounds the
weighted error by

    U*x^(1-sigma+o(1)) + U*x^(1/2+o(1)),

and the symmetric Q' term. This is power-small
relative to xU times any fixed inverse log power.
The same bound applies to the previously legally
enlarged n support. The restricted stratum retains
all its actual nonnegative weights, with |alpha|<=1.

After that deletion, all thin prime occurrences of a
composite on J are distinct and none divides the
actual shared n. For a genuine prime q|m with q in B,

    q>3, q|2eh+3  =>  q does not divide 2eh.

Thus q is a unit for the coefficient 2h C of the
m free-parameter form; it also exceeds the fixed
class primes. Similarly a genuine q'|m' is a unit
for 2h' C. A source pin does NOT need to avoid the
opposite h' palette, nor vice versa. If q occurred
at both endpoints, q|m'-m=2ek and q does not
divide 2e would force q|k. This is impossible
because q>=x^sigma>x^epsilon L^O(1) by a fixed
margin from (1). Every pin at either endpoint
therefore has a distinct prime modulus, coprime
to the base n C.

These are exact consequences of the true physical
equations. In particular the ordinary slot primes
need not all be below the pin band. The only
significant new restriction on the k range here
is the second inequality of (1).

## 3. Simultaneous real CRT and the five-root upper

Fix the actual compatible h,h',n,k and class
labels as in the R45/R67 positive estimate.
The base e CRT is one residue class modulo n C
and its free integer parameter lies in an interval
of length O(T). In that parameter the row forms
are m=m0+2h C t and m'=m0'+2h' C t.

Take any list of r distinct prescribed actual
thin primes, assigned to endpoints where they
really divide the row. By the unit conditions
above each prescribes exactly one parameter residue
modulo that prime. Since all primes are distinct
and coprime to n C they give one compatible
progression modulo their product A_pin (or the
original compatible set is empty). Its containing
interval has length O(T/A_pin). Every possible
product has

    A_pin <= x^(r*(u/j+(j-1)eta)+o(1)),
    T/A_pin >= x^(c1/3)

for all sufficiently large x, uniformly with
the fixed margins. The chosen new small-power
sieve has divisors at a still smaller power;
its rounding errors are absorbed in its
absolute upper. All thin primes lie beyond
that sieve, so the original five local roots
for the genuine e roughness, m,m' roughness
and the two true P,P' primes, and their
singular-factor majorant, are exactly the
old ones at the sieving primes. The same
R45 bound on this pinned progression is

    << T/(A_pin L^5)
        R_b(k) R_b(3h-h') R_b(3h'-h).

It has gained the true reciprocal product, not
just the probability of an abstract joint mark.
The constants are independent of eta after
the margins and sieve cutoff above have been
fixed. A truncated e interval or an empty
compatibility class cannot hurt the bound.

For one J_c endpoint there are j distinct actual
thin primes, so we may upper bound its indicator
by summing over any r distinct thin pins at that
endpoint. Counting all lists only overcounts in
this positive step. On a double J_c product we
may similarly keep these r pins at either endpoint
and the eligible rough flag at the other; or
split r pins between the two, since nonoverlap
has already been proved. Summation over the
actual prime labels costs

    sum_(q1,...,qr in B distinct) (q1 ... qr)^(-1)
          <= (sum_(q in B) 1/q)^r << delta^r.

This factor is available before the unchanged
R45 h,h',n singular-factor weighted average.
No conditional independent distribution of
those physical h-profiles is asserted. The
pin restrictions were imposed only on the
same free e parameter as in the verified
single-pin proof.

## 4. The enhanced strict upper, including a mixed endpoint

In the positive product of envelopes (3) the
bulk/bulk coefficient is O(delta^(2j-2)).
A bulk/mark product pays O(delta^(j-1))
and the extra reciprocal pin factor O(delta^r).
The mark/mark product pays O(delta^r) by
keeping the r actual pins at one endpoint and
the fixed-power rough flag at the other.
Because r<=j-1, their sum is O(delta^r)
of the old unsigned free-e upper. A mixed
product with alpha at only one endpoint and
any other bounded coefficient supported on
the **same eligible R45 fixed-power rough
row support** at the other also pays
O(delta^r): its bulk term is O(delta^(j-1))
and its mark term pays O(delta^r).
The latter statement is not asserted for
mere W-rough support.

Apply the unchanged R45 weighted h,h',n singular
average and actual k sum to get, in the precise
R67 physical de-weighted normalization,

    sum de |alpha(m) alpha(m') W W'|
       << delta^r x U H_h^2 H_P^2/(C^2 L^8)
                + power-small relative error.          (4)

For an eligible mixed product replace one alpha
by its bounded coefficient as just described.
The previously negligible physical diagonal is
handled as in R67 using |alpha|<=1, without
asserting a new main term. This gives an
O(delta^(r/2)) factor in the original Cauchy
linear comparison at its natural scale
x H_Q H_P/(C L^4) per factor dyad after the
physical e-dyad sum, and hence at the natural
X_A/(phi(C)L^2) scale after the O(L) factor
dyads in the chosen compact strip. No extra
factor from the rough alpha L2 support is
claimed: that density was already included
in R36's natural normalization.

The choices of j,r,epsilon,eta cannot be
interchanged arbitrarily. For a fixed epsilon
they must obey (1) as well as all separate
R45 margins. For any compact u-range above
1/2 and any prescribed FIXED r, one can first
choose j sufficiently large for the positive
margin at epsilon=0, then epsilon sufficiently
small for (1), then the small eta-range and sieve
cutoff. This is a statement about the new
free-interval inequalities on an otherwise
eligible R45 stratum, not a proof that the
whole original source admits every such
allocation or profile margin.

## 5. Scope for the actual prime supply

As before, the proxy cJ is almost the actual
ordinary prime test and the difference can
be made very small on the genuine surviving
quadratic where both neighbors P,P' are primes.
The estimate does not evaluate cJ on the
true prime-neighbor population independently.
It is therefore not a positive bridge from
the accessible W-rough model to actual primes,
nor a deduction of new twin primes. The
original signed comparison against its
distant low-rough proxy remains unresolved.
The separate R67 sieve-agent result gives
a positive *model* prime-complement mass
on the genuine composite exact-low d>1
sector with P only log-rough on that model;
this is not itself a true P-prime lower.
