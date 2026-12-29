# R73: growing-tag relative transfer and genuine growing capped moments

The fixed-order R55 argument partitions the amplifier bands
into k+1 subgroups to accommodate k marked factors. That
choice unnecessarily makes the missing-marker exponent
shrink with k. We give a different finite partition allowing
k a small fixed multiple of log log X for POLYNOMIALLY
bounded tag coefficients, using the same fixed-accuracy
Hughes theorem. This yields uniform growing moments for a
capped actual additive sum, and a stronger exponential
tail bound for the genuinely small-charge child factors.
It does not yet control the omitted high-charge factors
or prove a growing-order Gaussian law for the full history.

Inputs: the published Hughes Theorem 12 and its Lemma 14
amplifier identity, with exactly the same interpretation
and stated external dependencies as R55 transfer.md;
ordinary prime upper sieve and prime number theorem;
R55's fixed second-moment bound for the stated
slope-zero observable. No higher-order constant of R55
is presumed uniform.

## 1. Growing number of marked factors with an unchanged missing-band exponent

Put u=log X, H=log u. Use the R55/Hughes standard start
with c=2, vartheta=1/4, kappa=1/20. There are

    N=((vartheta-kappa)/log 16) H+O(1)

ordinary disjoint marker bands, each of reciprocal
prime mass log 2+o(1) as in Hughes. Fix a small
absolute c0>0, say 1/40, so that for sufficiently
large u any k<=c0 H is at most half of N.
Choose a small fixed Delta>0 (e.g. 1/100) such
that deleting any k bands leaves reciprocal
prime mass >=Delta H. Choose fixed alpha<1
sufficiently close to one that 1-alpha<Delta/4,
and put R=X exp(-2u^alpha).

Consider any actual tag weights z(d), supported on

    (d,6)=1, d<=R, omega(d)<=k, |z(d)|<=u^J,

where omega is the number of DISTINCT prime factors;
powers are allowed and J is fixed. Then uniformly for
k<=c0 H, and for every separately fixed A>0,

    E_(pi_u) sum_(d|D(p)) z(d)
       = sum_d z(d)/phi(d)
          + O(u^(-tau) sum_d |z(d)|/phi(d) + u^(-A))  (1)

for a fixed tau>0 independent of k, after the constants
of the given precision have been chosen.
Here pi_u is the normalized actual reciprocal prime
law in (X,2X], D(p)=p-2e(p). We prove the statement
with the same sign and normalization as R55.

**Partition by the occupied set, not by k+1 subgroups.**
For each tag d record its exact set S(d) of marker
band indices touched by a prime divisor. Thus
|S(d)|<=k, and there are at most 2^N=u^O(1)
possible S over the entire tag collection.
For any fixed S, use the ordered complement I_S of
these bands, and define the first-K0-occupied
partition of Lemma 14 using this complement.
For a K0-subset T of I_S, require that T are the
first K0 occupied bands in that ordered complement;
variables in S are simply not tested by this
partition. The proof of the lemma is unchanged:
it only compares the selected bands and the
earlier tested bands. Its stripping coefficient
rho_(T,S)(h) is the product of 1/(1+omega_i(h))
over the selected bands and the indicators of
absence from the earlier tested bands of the
complement. The total over marker representations
is <=1, with exact equality to the occupied-
partition indicator when no selected marker prime
occurs twice. The set of selected T is still a
K0-subset of the original bands, as required
by Hughes Theorem 12.

Write Z_S(n)=sum_(d|n,S(d)=S) z(d), with all the
original tag support conditions understood.
Every prime in a selected marker product a
belongs to a band outside S. Thus, when
n=a h, d|n iff d|h for the tags in Z_S.
The entire tag sum is unchanged by stripping.
The discrepancy sum for the marked part
has ξ(a) multiplicative as in Theorem 12,
and outer coefficient Z_S(h) rho_(T,S)(h)
times the exact sign indicator. As in
R55, the required sign of p is the
corresponding residue of n=D(p) mod6;
its character expansion separates into
a bounded multiplicative marker twist
and a bounded h multiplier. Both signs
are summed in (1).

**A uniform polynomial endpoint bound even for growing k.**
Instead of using the old fixed-k divisor-count
bound, cap Omega(h)<=C H with a sufficiently
large fixed C chosen for the required error.
On this cap,

    |Z_S(h)|<=u^J tau(h)<=u^(J+C log 2).

Hughes is invoked with fixed accuracy exceeding
the desired A by these fixed exponents and the
fixed exponent of 2^N. Its K0 is chosen at that
accuracy and remains FIXED as u grows.
There are only O(H^K0) choices of T for each S,
which are absorbed for large u by another fixed
logarithmic power. Thus the absolute discrepancy
for all marked parts, including all S, is as
small a fixed inverse-logarithmic power as
desired after normalizing their endpoint bounds.

Here is a separate exceptional count for removing
the Omega cap. If Omega(h)>C H then Omega(n)>C H.
For six-unit integers n<=3X,

    sum_n 4^Omega(n)
        <=3X prod_(5<=q<=3X) (1-4/q)^(-1)
        << X u^4.

The elementary Euler bound is valid since every
prime is >=5. Since tau(n)<=2^Omega(n),

    sum_(n<=3X,Omega(n)>C H) tau(n)
            << X u^(4-C log 2).

At each n and S only the first selected complement
T can contribute, and the total stripping mass
for it is <=1. Thus summing the stripped terms
over S,T does not increase the exceptional
tag count beyond u^J tau(n). The same bound
applies to the unstripped weighted terms.
The Λ weight is at most O(u); the model weight
is at most a fixed power of u. Choose C sufficiently
large before fixing the Hughes accuracy to
make this exceptional contribution O(X u^-A)
in the log-weighted normalization. The removal
does not require any uniform bound on tau(n)
for ALL n, or on a growing-moment history tag.

**Missing markers and repeated marker primes.**
Fix d in its original tag family and write
D(p)=d v. The actual cofactor interval has scale
Y=X/d>=exp(2u^alpha). Its complement
I_(S(d)) has reciprocal prime mass >=Delta H.
If fewer than K0 of its bands are occupied,
all but at most K0-1 of those bands forbid
v divisible by any of their primes. Their
primes are coprime to d. Apply a dimension
at most two elementary upper sieve in the
v interval (one reduced sign class modulo
six): primality of d v +/-2 and absence of
v=0 at the complement marker primes give
two distinct roots at those primes. All
marker primes lie below a small fixed
power of Y. At primes dividing d the prime
condition is automatic, which contributes
the usual d/phi(d) inflation in the
upper. The same Selberg upper as used
in the R55 missing-marker estimate,
or the R72 routing closed sieve with
scale Y, gives the log-weighted bound

    << (X/phi(d)) (u/log Y) u^(-Delta+o(1)).

The O(H^K0) choices of possible exceptional
bands are in the o(1) exponent, since K0
is fixed. Since u/log Y<=u^(1-alpha),
this is a fixed inverse power saving.
All constants and that saving are uniform
in S,d,k. The ordinary model upper has
the same saving, with its low-root sieve
factor canceled by model normalization.
For a repeated prime ell of a tested
marker band, d is coprime to ell and
ell^2 divides the actual v. Ordinary
multiple counts give Y times exp(-c u^kappa)
as a union upper, since all ell^2
are far below Y and ell>=exp(u^kappa).
The extra log weight is harmless.
These missing-marker and square bounds
are summed against |z(d)|, retaining
the relative factor sum_d |z(d)|/phi(d).

**Model main and normalizations.**
The unmarked ordinary model on
D(p)=d v has fixed reduced v-class
modulo six and excludes one residue at
each model prime not dividing d. It
excludes none at a prime dividing d.
Its sign-specific main is X/(2 phi(d)),
to the stated relative precision.
One can verify this directly as in
R55: choose the model cutoff w=u^B
with B separately large enough;
ordinary inclusion-exclusion through
orders C' H has modulus/rounding
cost exp(O(H^2)), far below Y.
The discarded binomial main is
arbitrarily inverse-logarithmic since
sum_(q<=w)1/q=O(log H). The normalizer
cancels the ordinary model product.
Omitting factors of d above w costs
O(k/w)=O(H/w) relative, uniform for
our growing k. The two signs have
the same main. Proper prime powers
in the Λ count have total weighted
contribution X^(1/2+o(1)) (or use
the above Ω cap); this is negligible.

This proves first the log-weighted
dyad formula with the main coefficient
sum z(d)/phi(d). The same estimates
hold for lower endpoints
X exp(-u^alpha/2)<=W<=2X using the
fixed original tag set: the cofactor
length still exceeds exp(u^alpha),
and log W is comparable to u.
Sum dyadic pieces from a variable
endpoint down to this cutoff as in
R55, with geometric total length O(X).
The omitted shorter interval costs
X exp(-u^alpha/2) u^O(1) by the
ordinary divisor sum. Subtracting
the formulas at endpoints and
partially summing against 1/(p log p),
then dividing by the normalized
reciprocal prime mass, gives (1).
No growing accuracy parameter in
Hughes was used: all increased
costs were fixed powers of u,
because the possible subsets and
capped tag coefficients were
counted this way.

## 2. Uniform product-boundary upper when the order grows

Keep alpha fixed as above. Let
1<=l<=m<=c H/log H or, for the
weighted generating-function
argument below, l<=c0 H.
Consider distinct ordered genuine
prime factors q_i<=R of D(p) whose
product exceeds R. For l>=2
choose a largest one q. Write
A0=product of the remaining factors
and D(p)=b A0 q. Then
b<=3 exp(2u^alpha) and
q>=R^(1/l)>=exp(u/(2l)).
Fix A0,b. The actual last prime
is in a containing dyad of scale
Q=X/(A0 b), log Q >=u/(3l).
An ordinary dimension-two upper
sieve for the two actual forms
q,A0 b q +/-2 gives the count

    << (X/(A0 b)) l^2 H^C/u^2.

The exponent C and constants are
absolute, independent of l,m:
the sieve dimension is TWO, not l.
The singular inflation comes only
from primes dividing A0 b and
is <=prod_(ell|A0 b)(1+C'/ell)
<<H^C since A0 b<=O(X).
The q interval is long on its
own scale even for l=O(H);
choose tiny fixed powers of Q
for the elementary Selberg
upper sieve and its remainder.
No fixed power of X is needed
for this last interval.

Divide by the true prime
population of order X/u.
Summing b reciprocally gives
O(u^alpha), and summing the
other primes reciprocally gives
(CH)^(l-1). There are l choices
for the largest member. Thus
the expectation of this actual
number of ordered l-tuples is

    << l^3 H^C u^(alpha-1) (CH)^(l-1).              (2)

This is an intentionally
unweighted upper, not a model
comparison at the nearly full
product boundary. If the other
q's are nonnegative weighted
and unordered, their sum is
instead bounded by the
(l-1)-st power of their
reciprocal weight sum divided
by (l-1)!, as used below.
The case l=1 is empty here.
This proof avoids unspecified
growth of fixed-k constants
in the R55 product-boundary
moment estimate.

## 3. Genuine growing moments for capped actual child charge

Suppose G is the fixed
slope-zero additive observable
of R55, or the compensated
version with its stated
fixed inputs, with pointwise
|G(q)|<=C_G log q. Use only
its fixed prime second
moment bound
E_(pi_v) |G|^2 << v.
By summing reciprocal
dyads one obtains

    sum_(q<=X) |G(q)|/(q-1) << sqrt u,
    sum_(q<=X) G(q)^2/(q-1) << u.                    (3)

In the first estimate
the individual logarithmic
dyad costs O(v^-1/2), which
summed is O(sqrt u); using
a global Cauchy factor H
would lose precision.

Set a cap B sqrt u with
0<B<=H^b for a fixed
b>=0, and let
g(q)=|G(q)| 1_(|G(q)|<=B sqrt u).
First use the actual distinct
first-copy sum
Z0(p)=sum_(q<=R,q|D(p)) g(q).
For integer m<=c H/log H
with c sufficiently small
after b and the fixed
1-alpha, expand its m-th
power and group terms by
the distinct product d.
For product at most R,
after normalization by
u^(m/2) the grouped tag
coefficients are bounded
by m^m max(1,B)^m, hence
a FIXED polynomial in u
in this growing range.
The number of distinct
factors is at most m,
so (1) applies. Its
nonnegative harmonic
main is at most the
ordinary independent
Bernoulli moment of
sum_(q<=R) g(q) I_q,
with P(I_q=1)=1/(q-1).
This comparison is only
for the algebraic
positive moment upper;
the real sibling labels
have not been sampled
independently.

For product above R
use (2). The total
partition cost is at
most m^m, and the
cap cost after scaling
is max(1,B)^m. Since
(CH)^m and m^m each
cost u^(c+o(1)), choose
c small enough to
absorb all costs in
u^(alpha-1). The
normalized boundary
contribution is then
O(u^-delta) for
some fixed delta>0.
Thus the actual
capped m-th moment
upper is controlled
by the Bernoulli
one (with fixed-power
relative/additive
errors on that scale).

For completeness
ordinary bounded-
increment exponential
expansion on those
independent comparison
variables gives
first absolute mean
O(sqrt u), variance
O(u) by (3), and
increment bound B sqrt u.
For their centered
sum the mgf at
|t| B sqrt u<=1/2
is <=exp(C t^2 u).
Chernoff and integrating
the resulting tail
give an m-th root
bound
C(sqrt(m u)+m B sqrt u).
Adding the mean
and the harmless
R55 transfer errors
gives the same
bound for Z0.

To include all
actual literal
multiplicities,
q>R has at most
one occurrence and
its capped cost is
at most B sqrt u.
For repeated-copy
costs put
U(n)=sum_q log q
(v_q(n)-1)_+.
For any fixed 0<t0<1/2,
the positive multiplicative
function exp(t0 U(n))
has nonnegative
divisor expansion,
with local coefficient
sum beyond first
degree bounded by
C q^(-2+t0).
Thus its harmonic
Euler sum converges,
and its ordinary
integer sum through
3X is O(X). On
actual prime shifted
rows the reciprocal
mean of exp(t0 U(D(p)))
is at most C u.
Consequently its tail
is at most
min(1,C u exp(-t0 x));
integrating above
x0=O(log u) gives
||U(D(p))||_m
<= C (H+m) for all
m>=1. This bounds the
extra literal charge
by the given pointwise
log bound, and is
negligible compared
with sqrt(m u) throughout
the stated range.

We have therefore
proved the uniform
actual capped
additive moment
bound

    || sum_q v_q(D(p)) |G(q)|
                 1_(|G(q)|<=B sqrt u) ||_(L^m(pi_u))
         <= C (sqrt(m u)+m B sqrt u)                  (4)

with m<=c H/log H,
c fixed sufficiently
small as above.
In particular B<=1/sqrt m
gives an actual
Gaussian-size capped
absolute moment upper
C sqrt(m u). This
is a bound on the
capped charge sum,
not the full
centered prime
observable. It uses
no presumed uniform
higher moments of
that full observable.

## 4. Stronger capped exponential bound at the moderate rare scale

There is a useful
way to avoid the
Bell/ordered-moment
cost at this smaller
cap. Fix a real
theta>0 and choose
a sufficiently
small fixed
b_theta>0. Put

    t=theta sqrt(H/u),   cap=b_theta sqrt(u/H),
    x_q=exp(t |G(q)| 1_(|G(q)|<=cap))-1.

Then 0<=x_q<=epsilon
for any desired small
fixed epsilon by
the cap choice, and
x_q<<t |G(q)|
on its supported
primes. Hence by (3)

    sum_(q<=R) x_q/(q-1) <<_theta sqrt H.

The true exponential
of the actual
first-copy capped sum
over q<=R is the
finite product
product_(q|D(p),q<=R)(1+x_q).
Truncate its
subset expansion at
k0=floor(c0 H)
(as in Section 1).
On Omega(D(p))<=C H
the discarded positive
tail is bounded
by sum_(j>k0)
binom(C H,j) epsilon^j.
Choose C first sufficiently
large to make the
Omega-exception
weighted probability
small: the total
product is <=2^Omega
for epsilon small,
so the same 4^Omega
integer upper used in
Section 1 applies.
Then choose epsilon
sufficiently small after
C,c0 and the fixed
required error so that
the displayed binomial
tail is smaller than
that inverse-log
power on the cap.

For retained subsets
with product<=R the
tag coefficient
product x_q is
bounded by one.
Thus (1) applies
with its growing
tag support. Its
nonnegative model
upper is
product_(q<=R)(1+x_q/(q-1))
<=exp(C_theta sqrt H).

For retained subsets
of product>R use
the same actual
largest-factor
upper as in Section
2, this time
with UNORDERED
smaller factors.
The largest prime's
weight is <=epsilon,
and the sum of
weights divided by
the product of l-1
other distinct
primes is at most
(sum x_q/q)^(l-1)/(l-1)!.
Using l<=k0=O(H),
the total normalized
boundary error is
at most

    u^(alpha-1) poly(H)
               exp(O_theta(sqrt H)) = u^(-(1-alpha)+o(1)).

Thus there is no
m^m combinatorial
loss in this
generating-function
argument. We have
proved an actual
first-copy bound

    E_(pi_u) exp(t Z0) <= exp(C_theta sqrt H)+o(1),    (5)

where Z0 is now the
absolute child sum
with the displayed
smaller cap. All
parameters theta,
epsilon,C and the
precision in (1)
are fixed before u.
The tag degree k0
grows, but the
underlying external
Hughes accuracy
does not.

The unique possible
q>R contributes at
most the cap,
which is o(sqrt(u H)).
The repeated-copy
cost has true tail
<=C u exp(-c U)
by the ordinary
exponential estimate
above. Hence for
any prescribed fixed
D,A>0, choose theta
sufficiently large
in terms of D,A,
then the small cap
b_theta. Markov
with (5) gives

    Pr_(pi_u){
      sum_q v_q(D(p)) |G(q)|
          1_(|G(q)|<=b_theta sqrt(u/H))
                          >= D sqrt(u H)}
                          <<_(A,D) u^(-A).             (6)

For example apply
(5) at half the
threshold and take
theta D/2>A+1;
literal repeats and
q>R have negligible
separate probabilities
or deterministic size
as just described.
This is an actual
rare-event upper with
a sharp distinction
of child-charge
scale: any moderately
large or larger real
history deficit must
come from the
higher-charge
children, beyond
this small cap,
outside a set of
arbitrarily small
fixed inverse-log
density. It is not
an upper for all
large deficits.

## 5. Precise gap to full growing moments and sharp rare-source charge

Removing the cap
would require tags
like products of
G(q)^j with total
degree m. Normalized
by u^(m/2) their
pointwise magnitudes
can be of order
u^(m/2), not a
fixed polynomial
in u when m grows.
Even (1) cannot
multiply its
fixed absolute
u^-A remainder
by this quantity.
Likewise the
larger-t exponential
coefficients on
one high-charge
child can be
exp(O(sqrt(u H))),
not bounded
polynomial tags.
Hughes Theorem 12
has a separately
fixed accuracy
parameter and a
fixed number K0
of selected markers
depending on it.
The above
band-exclusion and
factorial arguments
remove a real
growing-tag loss,
but do not
establish a
growing-accuracy
version of that
external theorem.

One cannot
discard those
high-charge child
events harmlessly
using merely the
R55 variance or
all separately
fixed moments:
at a cap of
H^b sqrt u those
bounds only give
fixed inverse
powers of H for
the omitted
charge tail (or
their corresponding
fixed-order
estimates), not
the uniform
accuracy needed
for the original
inverse-u or
subpower rare
source. At the
smaller cap in
(6), a typical
large actual
child may itself
exceed the cap.
In particular
the R67/R72
many-child
negative constructions
can owe their
deficit precisely
to these uncapped
genuine child
charges. Neither
(4) nor (6) is
asserted to bound
their full pressure.

A sharper
actual growth
control or
relative extraction
for those high
child charges
is the remaining
arithmetic input.
We have not
proved full
growing-order
moments, a full
moderate-deviation
Gaussian theorem,
a fixedfraction
low-history
supply, or new
twin-prime
endpoints.
