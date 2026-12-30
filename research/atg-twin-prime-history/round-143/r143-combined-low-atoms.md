# A fifth-root combined half filter with a true negative mixed/AA contribution

This is an actual signed estimate for the combined
shifted-product filter, not the old R140 one-parent
contrast. It leaves the higher-degree physical residual
and the independent ordinary combined main calculation
to their corresponding proof tasks.

Keep the odd integers m in the original half-slab
[x/2,x-2], y=m+2. Use each physical pair once unless an
oriented source count is explicitly stated. Require both
coordinates squarefree, so their odd coprimality makes
m y squarefree. Write L=log x and M=Pi_2 x/L^2 as before.
Use the combined weight

    W(m,y)=sum_(d|m y, d<=sqrt(m y))
                         mu(d) F(1-2 log(d)/log(m y)),

where the following fixed polynomial, not the former
degree-seven cubic-root candidate, has the needed fifth
order midpoint zero:

    F(z) = (61/2)z^5 - (101/2)z^7 + 21 z^9.
    F(1)=1,   F'(1)=-12,   F''(1)=1.

It is odd. The positive second derivative is the sign
needed in the lead's combined dimension-two short
calculation. We do not independently claim that
calculation here. This is a combined sum; there is
no requirement that the one-parent semiprime response
1-F(z) define a nonnegative independent source.
Indeed this particular F exceeds one near the endpoint.

We prove the following favorable upper for the **whole**
actual mixed and two-semiprime contributions, both
coordinates squarefree and with the true opposite
endpoints:

    limsup (1/M)
       sum_(one prime+one semiprime, or two semiprimes) W(m,y)
                                                    < -.9359.       (1)

There is no twin debit in this particular upper. The
true source input is the already established R135
semiprime-parent/Wu lower, and we pay all possible
adverse AA rows on the complement of that cohort.
No other combined degree is included in (1).

## 1. Exact reflection zero would destroy the main

On a genuine prime-semiprime pair, in the limiting
equal-log halves, the three combined coordinates in
z variables are 0,e,1-e, where e is the smaller
semiprime log fraction relative to its own endpoint.
Odd total degree makes the half sum equal to half
of the ordinary full finite difference, as in R140.
Thus the mixed coefficient is

    W_mix(e)=1-F(e)-F(1-e).

Vanishing for all mixed profiles would require
F(1-e)=1-F(e) on [0,1]. For an odd polynomial this
implies F(1+z)=1+F(z), hence F=z, incompatible with
the zero of order five at zero. Even a smooth
nonpolynomial solution of that reflection equation
has F''(1)=-F''(0)=0, so its cubic-or-higher
midpoint zero destroys the main proportional to
F''(1). There is therefore a structural reason to
seek a nonpositive, not identically zero, mixed term.

For our displayed polynomial, put u=e(1-e) in [0,1/4].
Exact expansion gives

    D(u):=F(e)+F(1-e)-1
        =u[12+(25/2)u-(553/2)u^2+189u^3].

The bracket is concave on [0,1/4] (second derivative
-553+1134u<0), with endpoint values 12 and 51/64.
In particular D(u)>=0 on the entire interval.

When e>=1/8 and e<=1/2, u is in [7/64,1/4].
Here D itself is concave, since
D''(u)=25-1659u+2268u^2 has negative endpoint values
and is convex. Its minimum at the endpoints is

    c0:=D(1/4)=51/256=.19921875,
    D(7/64)=18912957/16777216>c0.

Thus every mixed pair has limiting W_mix<=0, and
every eligible mixed pair with smaller semiprime
height e>=1/8 has W_mix<=-c0.

For clarity all uses of ideal equal-log halves in
this note have the following **actual** justification.
Each component log fraction in the actual combined
product differs from its ideal half-weighted component
log fraction by O(1/(x L)), uniformly on the slab.
The function F(z)1_{z>=0} is Lipschitz on [-1,1],
including at the cutoff since F(0)=0. There are at
most 16 subsets in the mixed or AA terms. The change
of the actual W per row is therefore O_F(1/(xL)).
Summing even over O(x) rows costs o(M), without
any assumption on where the actual prime-product
rows occur. The same argument applies to the twin
atom, which is 1+o(1) with a negligible total error.

### A true mixed-only negative payment

The earlier R118 Chen weight W_C has lower
(.89719-o(1))M on the real prime partner in each
orientation. On actual prime parents W_C=1;
its positive semiprime parents have least height
>=1/8 and coefficient at most one. All remaining
composite rows are nonpositive or zero (the
squarefree convention is retained).

Consequently the number of eligible true mixed
pairs, counted once, is at least

    1.79438 M - 2 N2 + o(M).

Each mixed pair contributes to just one of the
oriented true-prime source counts, whereas a twin
contributes twice. The combined mixed sum on all
actual pairs is therefore at most

    -c0(1.79438 M - 2 N2)+o(M)
      = -.357474140625 M + .3984375 N2 + o(M).             (2)

This is an actual signed favorable input on the new
combined filter. The stronger Wu argument below
is an alternative using some of these same mixed
rows; we will **not add** (2) to it.

## 2. True two-semiprime rows and the Wu joint lower

For a two-semiprime pair let a,b in (0,1/2] be the
smaller prime log fractions within their own endpoints.
For ideal equal halves the four combined log fractions
are a/2,(1-a)/2,b/2,(1-b)/2. Expand the subsets:
the within-side two-factor subsets are exactly at
the cutoff, and the four cross pairs enter in
complementary pairs. The exact limiting AA coefficient
is, irrespective of which side has the smaller a,b,

    W_AA(a,b)=1-[F(a)+F(1-a)]-[F(b)+F(1-b)]
                         + F(1-a-b)+F(|a-b|)
               = -1-D(a(1-a))-D(b(1-b))
                         + F(1-a-b)+F(|a-b|).             (3)

All the quantities are determined by that one
physical pair's own prime factors.

On the true R135 cohort with one semiprime's
least log height >=.125 and the other >=.19,
we have W_AA<=-2 c0. Here is a finite exact bound,
not an asserted asymptotic AA density.

Throughout these profiles D(a(1-a)),D(b(1-b))>=c0.
F is increasing on [0,.69], as is seen from
F'(z)=z^4(305/2-707z^2/2+189z^4): the quadratic
in z^2 is positive and decreasing up to 1/2.
For the following three cases sort the two least
fractions, writing a<=b.

* If a<.25 and b<.35, then the two added F values
  in (3) have sum <=F(.69)+F(.23)<1.773.
  By the same concavity of D on the compact u
  interval and its endpoint values,
  D(a(1-a))>1.10 and D(b(1-b))>.627.
  Hence W_AA< -.954 < -2c0.
* If a<.25 and b>=.35, the sum of the added F
  values is <=F(.53)+F(.38)<1, so W_AA<=-2c0.
* If a>=.25, that sum is <=F(.5)+F(.25)<1,
  with the same conclusion.

The inequalities here also apply to the actual
log fractions: a cutoff prime above x^gamma
has its own-endpoint log fraction above gamma.
The equal-half approximation expense has already
been paid uniformly in section 1.

Use the actual C_A(gamma,u) of R135
genuine-A-source-joint-frontier.md, with
gamma=.125 and u=.19. Its source is an
unweighted true semiprime of least height >gamma,
and its adjacent true integer is a prime or a
squarefree semiprime of least height >u.
The Wu/Iwaniec lower and positive subtraction of
many-factor parents are exactly that earlier
proved result; no new distribution of AA pairs
is assumed. Replaying its prescribed rational
mesh at this one cut gives, in each orientation,

    C_A(.125,.19) >= (2.43505912204-o(1)) M.               (4)

This cohort is independent of the new polynomial.
A mixed pair qualifying here is counted once and
pays at least c0 by section 1. An AA pair
qualifying in one or both orientations pays at
least 2c0 by (3). Thus one may charge c0 per
oriented occurrence in (4), even when both AA
orientations are present, without double spending
the actual combined W. There are no prime-prime
pairs in this source. The resulting actual
negative combined contribution is at least

    2c0 * 2.43505912204 M > .9702188689 M.                 (5)

This is stronger than (2) and carries no
twin debit. The mixed parts may overlap, so
we use (5) rather than adding the Chen payment.

To turn this favorable cohort into a signed
upper on the *whole* mixed/AA population, the
possibly adverse AA rows on its complement
must still be paid. This is done next.

## 3. Global AA positive part lies in a minute actual corner

We prove the following exact ordinary-profile
polynomial inequality for every 0<a<=b<=1/2:

    W_AA(a,b)<=0                 if b>=.002,
    (W_AA(a,b))_+ <= a b         if b<=.002.              (6)

Here ordinary profile refers only to the evaluation
of the coefficient, not its distribution. To
verify (6), substitute a=t b in (3), 0<=t<=1.
W_AA(t b,b) is a polynomial divisible by t b^2.
Let K(t,b)=W_AA(t b,b)/(t b^2), of degrees (8,7).
The attached self-contained rational certificate
expands F by the multinomial formula, checks the
divisibility, and converts the quotient to
Bernstein coefficients separately on the rectangles

    [0,1] x [0,.002],         [0,1] x [.002,1/2].

The maximal coefficients are exactly 1 on the first
and -3095975487260247189/3906250000000000000
(<-.7925697) on the second. Nonnegative Bernstein
basis functions sum to one, so these maxima
prove (6) on the full rectangles, not just at
sampled points. The limit at a=0 is included by
polynomial continuity. Actual combined W has the
uniform o(M) error already proved. Thus the whole
actual upper expense outside the favorable Wu
cohort can be paid by a single positive count in
the genuine tiny-tiny AA corner.

### A true two-form prime upper for this tiny corner

There the two smaller primes r,q are <=x^.002,
because the actual endpoint logs are <=L, and
their partners p,s are true primes of order
at least x^(.998-o(1)). If r=q (an odd prime),
the shift is impossible. Otherwise, fixing the
actual r,q, the equation

    m=r p,     m+2=q s

gives p=p0+q k, s=s0+r k in one literal
progression. Its variable length is at most
x/(2r q)+O(1), with determinant q s0-r p0=2.
We only need a positive upper and can drop any
unneeded log cutoffs. Both tested forms are
simultaneously prime; we do not multiply
independent prime probabilities.

For completeness, the following conservative
uniform Selberg upper suffices. Sieve the two
forms at z=x^.1. For each prime ell the
forbidden-root count is two except at 2,r,q,
where it is one. At 2 parity of p,s agrees;
at r,q the constant form is nonzero by the
determinant. All other pairs of roots are
distinct. Write g(ell)=nu(ell)/ell and

    G(z)=sum_(d<=z squarefree) prod_(ell|d) g(ell)/(1-g(ell)).

Use the usual dimension-two Selberg optimal square:
the upper is T/G(z)+O(z^6) for an interval
of length T. The ordinary formula for the
coefficients has |lambda_d| bounded by
prod_(ell|d)(1-g(ell))^-1 <= d. Counting
each divisor progression exactly with error at
most its number of roots gives
sum_(d,e<=z) |lambda_d lambda_e| nu([d,e])
 <= sum_(d,e<=z) d^2 e^2 = O(z^6).
All constants here are uniform in r,q; both true
cofactor primes exceed z and hence survive.

We need only the conservative uniform lower

    G(z) >= .01 (log z)^2

for sufficiently large x. Indeed restricting to
odd d coprime to r q makes each local factor
at least 2/ell. For the full odd squarefree
2^omega(d)/d sum, its ordinary leading term is

    (C/2+o(1))(log z)^2,
    C=(1/4) prod_(ell>2)(1-3/ell^2+2/ell^3).

This follows by the elementary convolution with
tau from the absolutely convergent Euler factor
after dividing by zeta(s)^2, and
sum_(n<=z) tau(n)/n=(log z)^2/2+O(log z).
The product lower is C>1/16, since
sum_(odd n>=3)1/n^2=pi^2/8-1<1/4 and
the product is at least one minus the sum of
its positive defects. Excluding r,q loses at
most (1+2/r)(1+2/q)<=(5/3)^2:
expand the full odd sum by the subset of those
two primes and bound each remaining truncated
sum by the same coprime sum to z. Therefore
the limiting uniform lower coefficient is
greater than (1/32)*(3/5)^2=.01125>.01.

With this coarse bound the actual number of
r,q-pinned pairs is at most

    10000*x/(2r q L^2) + O(x^.6+L^(-2)).

Any fixed increase of the constant for initial
x is inconsequential. By (6), the positive
weight on the tiny corner is at most
(log r)(log q)/(log m log y)
=(1+o(1)) log r log q/L^2. Sums over the
actual two small prime factors use
sum_(r<=x^.002,prime) log r/r=(.002+o(1))L.
The total errors from the x^.6 remainder are
power-small (at most x^.004 choices of r,q).
The full positive AA expense is consequently

    <= (.02+o(1)) x/L^2
     < (.034285715+o(1)) M,

since Pi_2>=1-sum_(p>2)(p-1)^-2
>=1-pi^2/24>7/12. This pays the whole
positive AA part, including arbitrarily small
prime factors within the corner, not merely a
fixed-polynomial-height approximation.

Every other mixed and AA row is nonpositive
up to the common negligible physical half-log
error. In particular the favorable Wu rows
in (5) lie outside the adverse AA corner.
Subtract that positive expense just once.
The rational replay gives the whole-population
mixed+AA upper

    sum W_(mixed+AA)/M
       <= - .9702188689378125 + .02*(12/7)+o(1)
       < - .9359+o(1),

as claimed in (1). There is no twin term in
this payment and no independent use of (2).

## 4. The next higher real factor profile cannot be signed by design alone

The construction deliberately gives up all-mixed
zero while retaining a fifth-order midpoint zero
and positive F''(1). There is a universal obstruction
to having every prime-times-three-factor row
pointwise favorable with such a positive main.

In the limiting equal-log halves, if one endpoint
is prime, subsets containing it contribute zero
except at the midpoint (where F(0)=0); all subsets
of its other endpoint remain. On a three-prime
other endpoint with normalized log fractions
(e,e,1-2e), the exact combined weight is therefore

    F(1)-2F(1-e)+F(1-2e)
         -[F(2e)-2F(e)+F(0)]
       = F''(1)e^2+O_F(e^3).

For every smooth odd F with a zero of order
at least three at zero and F''(1)>0 this is
strictly positive on a relatively open set
for sufficiently small fixed e>0. The fifth
order zero only strengthens the negligible
second bracket. This is a real-coordinate
obstruction, not a lower on the actual
prime-times-three-factor pairs. The degree-four
P x E3 corner belongs to the remaining actual
residual, not to the paid AA contribution.

Thus this new combined polynomial does make
the **full mixed and AA part** favorable,
using the proved, identical fixed-shift Wu
population and a small explicit actual
positive-corner upper. It does not establish
the necessary favorable sign of the entire
higher-degree sum. In the once-per-pair
ledger, with the separately derived positive
ordinary combined main C_F M and twin atom
N2, one still needs a strict upper on all the
other actual combined prime-product rows
below the augmented allowance furnished by
the new negative source payment. We have
not proved such an upper, or used an
ordinary combined difference to assert
positivity of true twin pairs.

The analytic input for (4) is exactly
R135 Wu/Iwaniec/Pascadi; the tiny-corner
upper uses a classical Selberg square
on the actual pair of linear prime forms.
The finite polynomial signs and numerical
budgets are independently replayable
rational arithmetic, not a Lean proof
of either analytic theorem.
