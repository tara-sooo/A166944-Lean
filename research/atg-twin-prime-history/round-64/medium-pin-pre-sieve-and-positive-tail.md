# R64: independent pin exponents, medium pre-sieve and actual tail bounds

This supplements R63's exact double low Buchstab comparison. It
gives its larger, precisely delimited PRE-SIEVE range, a uniform
adjacent-cutoff estimate on some medium pins, and an actual positive
upper for narrow composite-factor bands. All statements concern the
same full #011 A(u)Psi(u/x) weight. They do not supply the missing
signed comparison at a distant medium least-factor cutoff or a
prime-pair lower.

## 1. Independent exponents for the full-profile signed pre-sieve

Retain P=2u+1,Q=2u+3, the fixed admissible class C and its odd part
C_odd, and W=exp(sqrt L). Let n,s be distinct genuine primes with
n|P,s|Q, with fixed power ranges

    X^b0 < n <= X^rho,  X^b0 < s <= X^rho',
    rho,rho'<1 fixed.

Write m=P/n, m'=Q/s. In particular their full logarithmic cells
have polynomial height. The rough cutoffs t,t' tested on m,m'
are independent of n,s: allow each to be W or lie in
[X^zeta0,X^zeta], with fixed 0<zeta0<=zeta<1. For a sufficiently
large fixed even block-sieve depth h assume

    rho+rho'+(4h+2)zeta < theta < 1/2                     (1)

with strict margins. The argument of R63 then works without the
restriction rho,rho'<=zeta. Namely:

* The CRT pins on the SAME u are a single reduced class modulo
  C_odd n s. Omit repetitions n^2|P, s^2|Q by the actual
  power-small multiple-count bound (their primes exceed X^b0).
* The designated bad roots of m and m' at p not dividing Cns
  are the two distinct reduced roots P=0,Q=0, with density
  1/(p-1) each when tested. No tests at n,s are required after
  the deletion; fixed class primes are already units.
* A squarefree block pin d<=X^((4h+2)zeta) has at most
  2^omega(d) compatible classes modulo C_odd n s d;
  all such moduli lie below X^theta by (1).
  The R63 weighted maximum-class estimate (2) pays the entire
  summed arithmetic remainder over all n,s,d, since the
  number of assignments to n,s is at most omega(Cnsd)^2.
  No additional divisor multiplicity is assumed away.
* The exact ordinary full-cell ratios B_t=c_t(cell) I_W
  satisfy c_t=V(t)/V(W)(1+O(exp(-h))+o(1)), as in R63.
  The ordinary cell at m>=constant X^(1-rho) is long
  enough: (1) in particular puts the block level below its
  exponent by a strict margin. Likewise for m'.
* New roots at primes above W factor in their normalized local
  mains up to 1+o(1) from the convergent O(p^-2) comparison
  and the finitely many omitted n,s factors (each >X^b0).

It follows that the same centered-by-centered and centered-by-
positive-rough/proxy comparisons hold for these independent ranges.
For example with t,t'>W and arbitrary separate n,s weights of
absolute value <=1, their error, apart from o(X_A/L^2), is

    << exp(-h) X_A/phi(C)
        sum_n sum_s V(t) V(t')/((n-1)(s-1)).              (2)

For variable cutoffs n,s in their respective allowed ranges,
the summands use the actual cutoffs in that row. If one cutoff
remains W, retain its V(W) in (2). This is the corresponding
actual natural weighted normalization, not an extra prime-density
factor. In particular if both cutoff exponents exceed zeta0,
(2) is at most O(exp(-h) X_A/L^2) with constants depending
on the fixed exponent ranges and zeta0.

For medium n whose exponent rho exceeds zeta, this is a genuine
small-cutoff pre-sieve comparison on a FULL actual medium-divisor
population. It is NOT a least-prime-factor subtraction on that
medium row. The exact Buchstab correction demands t=n; the
lower strip of R63 has both this identity and (1), whereas the
larger independent-pin range need not. One-sided ordinary
estimated coefficients and fixed class restrictions are as
before; no prime-test I_pr on the large complement is proved
by this statement.

There is also a precise limit to replacing the maximum-class
argument by GRH on one designated true ordinary slot. Fix all
other slots and put u=V0 q as in R44/R62. The true q has
length scale Y~X/V0 with lower fixed exponent tau0>0. The
uniform single-prime AP error O(sqrt(Y)L^C) per residue, after
the block sum, would require

    rho+rho'+(4h+2)zeta < tau0/2

by a fixed margin for the same relative estimate. This is
generally STRICTER than (1). Trying to use the large true
prime complement m=(2V0q+1)/n instead is not a single-prime AP
argument: q is still a true ordinary prime, and m must also
be prime. They are distinct affine forms in the same free
integer after the n pin; a requirement Q prime is a third
form. Dirichlet GRH AP counting of one form gives no lower
for their simultaneous primality. This is the arithmetic
reason that such a swap does not extend (2) to the required
prime-complement term while preserving the full profile.

## 2. Thin medium increments with exact cell normalization

There is a second limited actual medium result, not using the
ordinary continuous rough density. Let gamma>=zeta>0,
eta>0 small fixed, and suppose the m-height has a fixed power
margin above gamma+eta. Define the two actual cutoffs
I_gamma=1_(P^-(m)>X^gamma) and I_(gamma+eta). On their SAME
original full logarithmic cell set

    d_eta(cell)= count I_(gamma+eta) / count I_gamma.

The denominator is >= the prime count >= c |cell|/L.
Every m counted in the difference has a genuine prime divisor
p in (X^gamma,X^(gamma+eta)]. Its quotient m/p has a
polynomial-length containing logarithmic cell and is itself
rough at least to a fixed tiny power of X (choose a cutoff
below both gamma and the free-length margin). The ordinary
upper sieve thus bounds this count by C |cell|/(p L).
Summing the thin prime reciprocals gives O_gamma(eta)+o(1).
It follows uniformly for a fixed positive eta and sufficiently
large X that

    0<=1-d_eta<=C eta,
    |I_(gamma+eta)-d_eta I_gamma|
       <= C eta I_gamma + I_gamma 1_(some actual thin p|m).   (3)

All constants may be fixed on a compact cutoff range with
the stated margins. This proves the pointwise bound for the
EXACT cell ratio, not merely for a continuous density proxy.
Define the analogous centered increment for m' at
gamma',eta'.

Retain the actual two divisor pins n,s as in §1. The positive
envelopes in (3) can be estimated on the full original
candidate after enlarging each of I_gamma,I_gamma' to the
common I_zeta. For a thin mark p|m, p=s is impossible
since gcd(P,Q)=1, and p=n is part of the discarded repeated
power event. The same applies at the other end to p'|m'.
Two marks at different ends are distinct. These are actual
integer factors of the two physical row values.

Assume now the independent pin/cutoff margin

    rho+rho'+(gamma+eta)+(gamma'+eta')+10 zeta < theta<1/2. (4)

Here the 10 zeta is the original block-sieve fixed h=2
positive-upper level for the enlarged common rough tests.
If only one endpoint is incremented, omit the unnecessary
thin-pin exponent. Every modulus now contains the actual
distinct n,s and up to two actual extra thin primes, plus
the common rough-base pins. The weighted maximum-class estimate
of R63 extends with (1+omega(d))^4 2^omega(d) in place of
the quadratic factor: the identical nonprincipal Cauchy proof
gives arbitrary log precision, and the actual palette bound
for the principal correction is now O(X_A L^-13), using
L^6 instead of L^4 in its Euler upper. This is still
o(X_A/L^2). The repeated-power bad mass remains power-small
since the pinned primes exceed fixed powers.

The corresponding positive main for prescribed thin p,p'
is bounded by a constant times

    X_A V(X^zeta)^2/(phi(C) n s p p'),

with absent thin factors omitted. Indeed the additional pins
are the actual P=0 or Q=0 unit CRT roots; the common rough
tests have the same two-root product as in R63. Every thin
prime is above the baseline X^zeta. Fixed omitted factors
and already accounted for repetitions cost no new power.
The thin prime reciprocal sums are O_gamma(eta) and
O_gamma'(eta'), by partial summation. Expanding the two
pointwise envelopes in (3) now yields the actual double
centered-increment absolute upper

    << eta eta' X_A V(X^zeta)^2
             sum_n 1/n sum_s 1/s /phi(C) + o(X_A/L^2).   (5)

For a single centered increment times the positive other
rough flag, the bound has just eta. The n,s ranges have
fixed lower positive exponents, so these main scales are
fixed multiples of X_A/L^2. For instance one medium factor
n around exponent gamma<1/4 by a fixed margin, the other
pin small, and only one actual thin mark near gamma can
fit (4). This is wider than the exact whole low-strip
replacement of R63, but is still a narrow adjacent-cutoff
estimate. Summing O(1/eta) adjacent increments over a
macroscopic interval pays O(1), not a strict small total;
no orthogonality of those signed increments is known.
Thus (5) does not solve the medium least-factor replacement.

## 3. An actual positive upper for a narrow composite tail

We now prove a separate bound showing exactly which narrow
positive tails may be discarded. Fix b0>0 and consider a
composite P=mn where n is its least prime factor, and

    X^gamma1 < n <= X^gamma2,
    b0<=gamma1<=gamma2<=1/2

(up to harmless fixed dyadic endpoint enlargements). Thus
both factors are >=X^b0 times a fixed constant and are
rough at least to X^b0. Impose additionally that Q is
X^b-rough, b sufficiently small as chosen below, and the
fixed admissible class. No true prime condition on Q is
required for this positive upper.

Use the original #011 §07 assignment-and-mask majorant
(Lemma ex:mask), including the labelled micro ordinary slots
and one actual group mark, and its actual random group survival
probabilities. Choose its micro-band cut theta0 in the available
geometric gap sufficiently far down that each assignment
product D1<=X^kappa1 and

    kappa1+10 theta0 < b0

with a fixed margin. This is possible because the total log
height in micro bands tends geometrically to zero with the
starting band, and the product of all group marks is
subpower. Fix 0<b<=theta0<b0. The harmonic assignment sum
sum lambda_a/D1<=C_geom,b0 H_Q remains bounded by a fixed
constant times the original H_Q, as only finitely many
macro bands have been omitted. Also
sum lambda_a<=X^kappa1 C H_Q and
sum lambda_a D1<=X^(2 kappa1) C H_Q, exactly as in that lemma.

On a factor dyad M1,M2 with M1M2~X and both sides
>=constant X^b0, their sizes are O(X^(1-b0)).
Fix assignment and group mask, drop only the nonnegative
restrictions allowed in the positive majorant. The base
congruence is mn=1 mod D1 together with the fixed unit
product class for P modulo C_odd. Their moduli are coprime
for sufficiently large X since all actual palette primes
are large. With D1' = C_odd D1 the exact number of base
unit residue pairs having the prescribed product is
phi(D1'), also for repeated micro primes.

For p>=5 outside D1', impose the following actual bad
product roots in the two-coordinate box:

    mn=0 mod p for p<=X^theta0  (both factors rough),
    mn=1 mod p for banned primes in the group mask,
    mn=-2 mod p for p<=X^b       (Q rough).

They are pairwise disjoint. The number of bad residue pairs
is at most (2p-1)+(p-1)+(p-1)=4p-3, so the local density
is <=17/25, and <=4/p. Fixed small/class primes may be
omitted for an upper bound. Apply the same h=2 block sieve
as original ex:box. The CRT residue count for a squarefree
sieve pin d is exactly phi(D1') nu(d), where nu multiplicative
and nu(p)<=4p. Counting each pair in the rectangular box
gives the lattice-remainder upper

    |r_a(d)| << tau(d)^C (M1+M2 + D1' d).

Indeed expand the two residue counts
M_i/(D1'd)+O(1), multiply and sum the residue pairs,
using nu(d)<=d 4^omega(d). With level D=X^(10 theta0)
the summed remainder, even after actual assignments, is at
most

    << L^C H_Q (X^(kappa1+1-b0+10 theta0)
                 + X^(2 kappa1+20 theta0)),

which is power-small relative to X_A/L^3 (fixed class
factors and H_P>=1). The inequalities follow from the
chosen margin.

The sieve product upper is, with bounded local O(p^-2)
corrections,

    << V(X^theta0)^3 V(X^b)
         prod_(p|D1') (1-1/p)^-4
         prod_(p group and allowed) (1-1/p)^-1.

The three fixed-power factors are the two factor-rough
roots and the banned-u root; the fourth is Q rough.
The actual pinned-factor correction is bounded (large
palette minimum and fixed class), and the expectation of
the last product over the actual group mask is <=H_P by
original §07. The harmonic assignment sum and the actual
mass X_A~X H_Q H_P/L now give per dyad

    << C_geom,b0 X_A/(phi(C) b L^3).

The constants are fixed for the chosen b0 and micro geometry,
not dependent on the width gamma2-gamma1. The Mertens upper
V(X^b)<<1/(bL) accounts explicitly for the other-side
roughness normalization. There are O((gamma2-gamma1)L+1)
dyads for the least prime n; only O(1) m dyads per n dyad.
We obtain the actual positive tail bound

    sum_(composite P, least exponent in [gamma1,gamma2],
                 Q X^b-rough, class) a_x(u)
       << C_geom,b0 (gamma2-gamma1+1/L)
                              X_A/(phi(C) b L^2).          (6)

The mirrored bound for Q uses product congruence mn=3
mod D1 (since Q=2u+3), roots mn=0, mn=3, mn=2 for
the other-side P rough test. These are distinct for
p>=5, with fixed/class primes treated exactly or omitted;
all palette primes are >3. The base product is a unit
mod D1', so the same proof and normalization apply.

Thus a sufficiently narrow fixed medium factor band,
in particular the near-balanced semiprime tail with
gamma2=1/2 and gamma1 near it, may be removed at any
specified small fixed fraction of X_A/L^2 by choosing
its width after the fixed geometry and b. This is a
whole-profile positive upper: no prime-proxy replacement
is needed to prove it. It also benefits any comparison
whose other row has at least the same small-power rough
restriction.

It does NOT give a useful explicit small constant on
the whole remaining macroscopic medium range; the
upper-sieve and omitted-band constants are genuine and
may depend on b0. In particular it is invalid to sum
the narrow-width estimate and conclude an arbitrarily
small total. Both (2) and (5) therefore genuinely
enlarge the usable signed/positive partial range, while
(6) really allows thin tails to be dropped. They do
not yield the strict medium/high relative correction
required for a positive true P,Q prime lower. Nor
may one use the near-balanced upper to infer a positive
lower of even one true-prime pair.
