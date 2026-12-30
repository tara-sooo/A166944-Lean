# Paying the entire prime-times-exact-three positive remainder for the same combined polynomial

This is an extension of the independently approved
combined-low-atoms.md, not a different filter. Retain

    F(z)=(61/2)z^5-(101/2)z^7+21z^9,

the combined half weight W(m,m+2), odd squarefree
physical pairs counted once, and M=Pi_2 x/(log x)^2.
The preceding note already proves the combined
mixed plus AA signed sum is <(-.9359+o(1))M.

Here we show that the positive expense of the whole
prime-times-exact-three-factor population is
<.034285715M+o(M), hence even with that previously
unpaid degree-four part included, the actual signed
sum of these three classes is

    limsup sum W_(mixed + AA + P x E3) / M < -.9016.       (1)

The remaining higher factor classes are not included.
In particular this makes no claim about the whole
combined residual.

## Exact prime-times-three coefficient

For one prime endpoint, the ideal half-log fraction
of its unique factor is 1/2. Subsets that contain
this factor and any other factor are above the
cutoff; the singleton itself has value F(0)=0.
All subsets of the other endpoint remain.

Let a<=b<=c be the normalized three-prime log fractions
within that other endpoint, a+b+c=1. Complementing
subsets within these three factors gives the exact
limiting coefficient

    W_3P(a,b,c)=1-F(1-a)-F(1-b)-F(1-c)+F(a)+F(b)+F(c).

The same Lipschitz positive-half function
F(z)1_(z>=0) as in combined-low-atoms.md pays the
actual unequal-half error by O_F(1/(xL)) per
physical row, because the combined degree is four.
Its total contribution is o(M).

Now put a=t b, c=1-a-b, with 0<=t<=1.
The polynomial W_3P(t b,b,1-(1+t)b) is divisible
by a b c. Its quotient K(t,b) has degrees (6,6).
The attached rational script expands the F terms
by their exact multinomial coefficients, verifies
the full quotient by multiplication back to the
original polynomial, and converts K to Bernstein
coefficients on two rectangles.

    t in [0,1], b in [0,.002]:       maximum = 1;
    t in [0,1], b in [.002,.5]:      maximum =
                  -6204359693908311/7812500000000000.

The ordinary ordered simplex is contained in the
rectangles, since b<=1/2 and c>=b. The polynomial
bound holds on the entire rectangles. Thus on
actual positive log fractions,

    W_3P<=0                         when b>=.002,
    (W_3P)_+ <= a b c <= a b         when b<=.002.          (2)

This certifies that the positive coefficient
region forced near the very unequal three-factor
corner by F''(1)>0 can, for this particular F,
be localized to **two** small parent primes.
It is not assumed that any specific such prime
pattern exists with the opposite prime.

## Pay all actual positive P x E3 rows

On that corner the smaller two primes r,q of
the three-factor endpoint satisfy r,q<=x^.002,
are distinct, and are ordered r<q. Write that
endpoint r q p, where p is the remaining actual
large prime. The other endpoint is
y=r q p+eps, eps=+/-2, a true prime. For
fixed r,q, both tested forms p and r q p+eps
must be prime on a variable interval of length
at most x/(2 r q)+O(1).

This is precisely the two-linear-form positive
upper of combined-low-atoms.md section 3:
there are one forbidden root at 2,r,q, and
two distinct roots at every other prime.
Both tested actual primes exceed x^.1.
Use the identical Selberg optimal square at
z=x^.1, whose uniform denominator is
>=.01(log z)^2, with remainder O(z^6).
We obtain in each orientation the same
conservative count

    <= 10000*x/(2 r q L^2)+O(x^.6+L^(-2)).

By (2) the positive coefficient is bounded by
(1+o(1)) log r log q/L^2. The reciprocal
logarithmic prime measure up to x^.002 has
sum (.002+o(1)) L. The unordered selection r<q
gives a factor 1/2 in its double sum. Both
possible physical orientations of the prime
endpoint give a factor two, each actual mixed
degree pair being counted once. The same
tiny-corner bound therefore holds for the
whole class, not twice the preceding AA
expense:

    sum_(P x E3) (W)_+
       <= (.02+o(1)) x/L^2
        < (.034285715+o(1)) M.

The error O(x^.6) summed over at most x^.004
pin choices is power-small. This actual
two-form calculation retains all possible
positive corner rows, including tiny primes
of fixed size; it does not turn the ordinary
profile sign certificate into an assumption
on their true density.

Combine this positive upper once with the
already proved whole mixed+AA favorable upper.
This proves (1). On P x E3 outside the tiny
corner all coefficients are nonpositive and
can be dropped for this upper. No lower for
a favourable true E3 partner was required,
and no source credit has been doubled.

The exact fifth-order-zero filter still has
other prime-times-composite classes and rows
with both endpoints of higher factor count.
The new estimate pays the full positive
P x E3 class despite its unavoidable positive
coefficients; it does not conclude that the
entire remaining combined signed sum has
the required strict bound. No twin lower
has been obtained.
