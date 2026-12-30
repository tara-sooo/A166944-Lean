# Fourier representation of the remaining even combined filter

Keep the independently approved R143 degree-nine polynomial

    F(z)=(61/2)z^5-(101/2)z^7+21z^9

and the same actual odd squarefree shifted pairs, counted once.
The original combined half-divisor weight is unchanged.
R144's low-atom payment does not apply to the high-high
population considered here.

This gives a structural representation and a pointwise obstruction
to trying to make the entire remaining sector nonpositive by
Fourier-definiteness alone. It identifies a particular signed
correlation on the true adjacent integers, not an artificial
replacement or a global upper.

## 1. The full even difference and its Fourier sign

First use the ideal equal-log halves. Write the within-m log
fractions alpha_i, sum alpha_i=1, for i=1,...,k, and the
within-y fractions beta_j, sum beta_j=1, for j=1,...,l.
Let h_i denote their concatenation, so sum h_i=2.
Put n=k+l and phi(z)=F(|z|).

For n even the complement of a subset has the same parity
and opposite z=1-sum_(i in S)h_i. Therefore the combined
half sum is exactly

    W = (1/2) sum_S (-1)^|S| phi(1-sum_(i in S)h_i).     (1)

At a midpoint F(0)=0, so this statement also includes any
boundary equality. For n odd the reflected sum instead
uses F and equals zero when n>9, by the ordinary
finite-difference identity for polynomials.

Use the Fourier convention hat phi(xi)=int phi(z)exp(-i xi z)dz,
as a tempered distribution. For any odd p and away from zero,

    hat(|z|^p)(xi)=2 p! (-1)^((p+1)/2) |xi|^(-p-1).

Indeed the derivative of order p+1 of |z|^p is 2 p! times
the delta function. The Fourier solution may have terms
supported at zero of order at most p as well as a finite-part
extension of the displayed function. When n>9 these ambiguities
all vanish upon multiplying by the n-fold central
finite-difference factor: the multiplier vanishes to order n
at zero. The remaining integrals are ordinary convergent
integrals, since n>p gives integrability at zero and the
bounded sine factors give integrability at infinity.

For our three terms p=5,7,9 the signs of the displayed Fourier
coefficients, after multiplying by the respective polynomial
coefficients, are **all negative**. Thus define the positive
density away from zero

    K(xi)=sum_(p in {5,7,9}) 2 |c_p| p! |xi|^(-p-1),
    (c_5,c_7,c_9)=(61/2,-101/2,21).

The subset multiplier in (1) is

    exp(i xi) prod_i (1-exp(-i h_i xi))
       = (2i)^n prod_i sin(h_i xi/2),

because the total h mass is two. Fourier inversion yields,
for even n>9,

    W= -1/(4 pi) int_R K(xi) (2i)^n
                                      prod_i sin(h_i xi/2) dxi. (2)

One can also obtain (2) by applying the elementary
finite-difference operator to an appropriate regularized
Fourier integral before removing the regularization.
There is no use of a Fourier transform of an unbounded
polynomial as an ordinary integrable function. The
singular-origin terms are killed precisely by n>9.

## 2. Identical profiles already obstruct a uniform favorable sign

Take the two endpoint log profiles numerically identical,
with k=l>=5, within each side all coordinates positive.
This is a log-coordinate test on the algebraic support,
not an assertion that a fixed set of same-shape
simultaneous actual shifted primes has positive density.

In this case (2) is an integral with product of
sine squares and sign -i^(2k). The integral of its positive
density is strictly positive (none of the factors is
identically zero). Hence the coefficient has sign

    sign W=(-1)^(k+1).

In particular identical odd-side degree k=5,7,... gives
strictly positive combined coefficient on the complete
remaining even-degree support, while identical even-side
degree k=6,8,... gives a negative one. By continuity,
these occur on relatively open log-profile regions.
One-sided positivity of the Fourier density cannot
eliminate this alternation. It is not a localization
to small factor heights in the case k=5, for example:
one may use five equal within-side fractions 1/5.

This is an exact obstruction for the selected polynomial.
It makes no claim that some other polynomial can never
help, or that these positive actual shift counts are known.

## 3. The actual signed Gram correlation still needed

For each squarefree endpoint m with k prime factors define

    v_m(xi) = (2i)^k prod_(p|m) sin(xi (log p/log m)/2).

If k>=5 it belongs to the Hilbert space with positive
measure dmu=K(xi)d xi/(4 pi); near zero its squared
modulus is O_m(|xi|^(2k)), while K=O(|xi|^-10).
The integral at infinity also converges for fixed m.
For a low-side degree <5 with total degree >9 the
bilinear integral (2) is well-defined, but a separate
Hilbert norm of that low-side vector is not claimed.

If both endpoint degrees are >=5, let
lambda(m)=(-1)^k, lambda(y)=(-1)^l.
Using (2) for even total degree, and the exact zero
on odd totals, gives the clean identity on the ideal halves

    W(m,y) = -(lambda(m)+lambda(y))/2 *
                                    Re <v_m,v_y>_mu.       (3)

Indeed on an even-even pair the vectors are real,
so their product in (2) is the Hermitian product.
On an odd-odd pair the vectors are purely imaginary,
and the product differs by a minus sign. For opposite
parities, n is odd and both sides of (3) vanish.

This ideal identity can be transferred at the needed
precision to the genuine unequal-log shifted pairs at
these degrees. For any subset of actual prime factors,
its normalized left-side and right-side log masses
differ from the ideal-half normalization by at most
O(1/(x log x)) on the original slab. The function
F(z)1_(z>=0) used in the half sum is globally Lipschitz
on its compact domain. Multiply the per-subset expense
by at most tau(m y)=x^o(1); summing the physical pairs
costs x^o(1)=o(M). Thus (3) represents the **actual**
high-high combined signed remainder up to o(M), not
a reweighting of its arithmetical support.

There is also a precise blockwise multiplicative
representation, if needed for comparison with analytic
multiplicative-function results. Simply replacing both
denominators by log x would have an O(1/L) error in
the subset arguments, which is NOT necessarily harmless
at the natural scale M. Instead divide the physical slab
into a fixed log-power number of blocks of width at most
x/L^K0, with K0 a sufficiently large fixed constant.
In each block take a common log reference ell_B=log X_B
from that block, and normalize each factor log by ell_B.
Its total mass in one endpoint is 1+O(L^(-K0-1)).
Use the centered subset argument (half of the *combined
total mass*) minus the subset mass, rather than the
constant one. The even finite difference then has exactly
the same Fourier multiplier without an extra phase.
The error from the within-side normalization is
O(L^(-K0-1)) per subset argument. The elementary
Cauchy estimate
sum tau(m)tau(m+2) << x L^3
(using the usual tau-square mean) pays all subsets
together, with error o(M) when K0 is sufficiently large.

Within each such block one may therefore use
v_(B,m)(xi) = mu^2(m) prod_(p|m)
                              2i sin(xi log p/(2 ell_B)),
a genuine multiplicative function of the squarefree
endpoint, followed by the same true high-degree
restriction. Its exact centered differences give the
same high-high sum up to o(M) after the block sum.
This is a finite-log-power family of changing sparse
multiplicative functions with small prime values,
not a single fixed bounded multiplicative function.
The correlation on the actual fixed shift still requires
a uniform estimate at the natural scale.

Consequently the full high-high residue is a
difference of genuine odd-odd and even-even
shifted correlations of these vectors. Ordinary
positive semidefiniteness of their Gram kernel
does not compare those two actual populations.
Cauchy--Schwarz only supplies an absolute bound
using one-coordinate norms, not a favorable
fixed-shift sign or the required small coefficient.
Nor does a logarithmic-average two-point parity
statement at its usual accuracy control this
changing, sparse high-factor weighted sum on
a single dyadic slab at scale M=x Pi_2/L^2.

This is the concrete structure required of a new
analytic input on this route. It is not enough
to average over ideal log profiles or independently
replace the two sides in (3). The low degrees have
now been evaluated separately; the even high-degree
Gram comparison, and the still remaining lower-side
degree cases, are unpaid. No new twin-prime lower
or independent strict whole-remnant upper is claimed.
