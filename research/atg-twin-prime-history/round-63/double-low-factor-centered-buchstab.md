# R63: an actual double low-factor centered Buchstab comparison

This is a new SIGNED comparison on the full original #011 carrier.
It treats simultaneous least-prime-factor corrections on both
P=2u+1 and Q=2u+3 when the two extracted primes are in a
sufficiently small fixed-power strip. It does not require a
true-prime indicator of either P or Q in this correction block.
The full high ordinary-slot profile remains present.

## 1. The needed weighted maximum-class congruence law

Use the original a_x(u)=A(u)Psi(u/x), X_A=sum a_x(u), L=log X,
W=exp(sqrt L), and notation of original #011 sections 04--07
(the fixed official source at commit 0364b3e06d1c3b91010358658966a9ae79491f15).
In §06, conjugating the residue in the character expansion does
not affect the absolute nonprincipal bound. Thus its PROOF gives
the following uniform maximum over ONE unit residue at each
odd squarefree modulus d<=X^theta, theta<1/2 fixed. Write

    R(d)=max_(a,d)=1 |sum_(u=a mod d)a_x(u)-X_A/phi(d)|.

Split R into the maximum absolute nonprincipal character part
R_np(d) and the nonnegative principal correction

    R_princ(d)=phi(d)^-1 sum_((u,d)>1) a_x(u).

The original proof of its nonprincipal estimate gives

    sum_(d<=X^theta, odd squarefree) R_np(d) <<_A X L^-A     (1)

for any fixed precision A. This does NOT require summing over
all unit classes: the triangle bound over characters is independent
of the residue, so it bounds the maximum. The palette overlap
principal correction was separated in that proof.

We need a divisor-incidence weighted version. With

    w(d)=(1+omega(d))^2 2^omega(d),

one has

    sum_(d<=X^theta, odd squarefree) w(d) R(d)
       <<_A X L^-A + X_A L^-15.                          (2)

For the nonprincipal part, its value at a unit class is the class
mass minus the average of the reduced-residue mass. Hence crudely

    R_np(d) << X L^C0/d + X_A/phi(d)

using the original pointwise A<=L^C0, d<=X^theta and actual
integer interval counting. By Cauchy the weighted sum is at most

    (sum R_np)^(1/2) (sum w(d)^2 R_np(d))^(1/2).

The second sum is X times a fixed log power: w(d)^2<=
O(L^4)4^omega(d), and both reciprocal Euler sums with 4^omega
are O(L^4). Choosing the precision in (1) sufficiently large
proves the first term of (2). No arbitrary divisor multiplicity
is multiplied into the original absolute remainder without paying it.

For the principal term, sum first over actual u and then a prime
p|(u,d). Since the physical palette primes are all >=L^20,

    sum_(p|u) 1/(p-1) << L^-19

on u~X. The elementary Euler bound
sum_(d<=X^theta,squarefree) 2^omega(d)/phi(d)<<L^2,
and (1+omega(d))^2<<L^2, show that the weighted principal
sum is <= C X_A L^4 L^-19. This is the second term of (2).
All powers used here are independent of later sieve-cell precision.

As in R44 one may fix an admissible class modulo C=6M_class
with both P,Q units and the corresponding u residue reduced
mod C_odd=3M_class. The u support is already odd. This fixes the
CRT class below; phi(C)=phi(C_odd). All new divisibility pins
are odd and coprime to C. Multiplying by this fixed modulus
does not change the power range in (2). We state all constants
with C fixed; no growing class-modulus uniformity is claimed.

## 2. Simultaneous actual low-factor pins and the square-power issue

Fix small 0<b<delta<1/4, and a sufficiently large fixed even
sieve depth h with a strict margin

    (4h+4)delta < theta < 1/2.                             (3)

All parameters are fixed before X grows. Let n,s be true primes
in (X^b,X^delta], with n|P and s|Q. Since gcd(P,Q)|2,
n and s must be distinct on any actual row. Write

    m=P/n, m'=Q/s.

Both row heights are polynomial and >= constant X^(1-delta).
CRT gives precisely one reduced class of u modulo C_odd n s:
the roots P=0 and Q=0 are respectively -1/2 and -3/2 in u
at the pinned primes; n,s>3. This uses the actual same u, not
two separately resampled marked products.

Discard for this argument the rows on which any prime p>X^b
has p^2|P or p^2|Q. Their full candidate weight is
O(X^(1-b+o(1))) by the trivial counts of multiples of p^2
(and O(sqrt X) rounding terms) and A<=L^C0. Even allowing
tau(P)tau(Q) choices of the actual paired divisors costs only
X^o(1). This is negligible against X_A/L^2. Consequently
the tests of m at n and of m' at s may be ignored: the
same-prime repetition cannot occur on the retained rows. The
other factor at each of n,s is automatically a unit. When we
evaluate sieve sums on the whole candidate with those two
primes omitted, the same small discarded mass pays any difference.
This does NOT assume independence of repeated factors.

For cutoffs t,t' each either W or a number in [X^b,X^delta],
consider the two actual row rough flags

    I_t(m)=1_(P^-(m)>t), I_t'(m')=1_(P^-(m')>t').

At a prime p not dividing C n s, the bad residues for m and
m' are the actual P=0 and Q=0 roots in u; they are distinct
and reduced for p>=5. If just one cutoff tests p there is one
root; if both cutoffs test it there are two. Write nu(p)=1 or 2
accordingly. The density on the unit classes of the common CRT
progression is nu(p)/(p-1). The fixed class primes have no test
root since the actual P,Q are units there. We claim the joint
rough count for each n,s has the ordinary local main

    J_(n,s)(t,t') =
       X_A/phi(C n s) *
       prod_(p tested, p not dividing C n s)
                       (1-nu(p)/(p-1)),                  (4)

with relative main error O(exp(-h)) plus the summed arithmetic
remainder below.

Indeed apply the original imported block-sieve formula (its
Lemma ex:block-sieve in §07) on the actual full candidate
population with the two divisibility pins. A squarefree product
d of tested primes gives at most 2^omega(d) compatible CRT
classes modulo C_odd n s d; each class is a genuine reduced
class of one u. The theoretical main is exactly the product
of these local bad densities. They satisfy the required common
upper and harmonic block bounds: nu/(p-1)<=1/2 for p>=5,
and the two-root harmonic sum over geometric prime blocks is
bounded. The sieve polynomial support is d<=X^((4h+2)delta).
Every full modulus is in (2) by (3), including the fixed
class factor for sufficiently large X.

Sum the arithmetic errors OVER ALL n,s and any individual
cutoff choices in the indicated ranges. A given full squarefree
modulus D has at most omega(D)^2 choices of its ordered
distinct primes n,s (the remaining d is then fixed), and
at most 2^omega(D) root selections on d. The sieve coefficients
have absolute value <=1. Thus the entire sum of absolute
remainders is bounded by the left side of (2), and is
o(X_A/L^2) after choosing its first precision. This is why
the two pins need no individual AP relative estimate. The
repetition deletion costs separately the already power-small
amount. Individual cutoffs t=n, t'=s are allowed: the block
sieve can change its tested prime set with the two fixed pins;
the same support and coefficient bounds remain valid.

The corresponding ONE-pin assertion with n|P and the other
test on Q itself (cutoff in the indicated range) has the same
proof with only one prime n in the combined CRT modulus; the
same weighted error budget (2) suffices. In particular it
applies with Q tested at X^b. Everything here uses the FULL
original A(u) weight, not an upper-sieve replacement of its
ordinary high profile. The only profile error is its original
principal palette-overlap correction explicitly paid above.

## 3. Exact ordinary full-cell proxies and cancellation of local mains

For n in the low strip put t=n (or a fixed bin lower cutoff
between X^b and X^delta). On the original full logarithmic
cell of m define B_t(m)=c_t(cell) I_W(m) by the exact ratio
of t-rough to W-rough counts as in #011 ex:proxy-definition.
The cells have width Delta_L=L^-S1 with fixed S1. Their
length is polynomial in X, much longer than the block-sieve
level under (3). Applying the same elementary block sieve
to actual ordinary integers in the full cell (now density
1/p and O(1) residue counting errors for every pin) proves

    c_t(cell) = k_t (1+O(exp(-h))+o(1)),
    k_t=V(t)/V(W), V(z)=prod_(p<=z)(1-1/p).                (5)

This is uniform over the stated polynomial cell heights and
all t in [X^b,X^delta]. Indeed d<=X^((4h+2)delta) is
strictly smaller by a fixed power than the full-cell length
m L^-S1; the main contains only a fixed-log reciprocal
density. The denominator W-rough count is positive by the
same estimate. This is an elementary small-cutoff comparison,
not an assertion of (5) for a macroscopic high Buchstab cutoff.
In this low strip no prime-proxy estimate for the true-prime
test is being inferred.

At the base t=t'=W, (4) is comparable to

    J00 = X_A V(W)^2/(phi(C)(n-1)(s-1))

up to bounded fixed class and absolutely convergent local
factors. Going from these tests to t,t' only adds primes
above W. At a good new prime the factor is 1-1/(p-1)
for one added test and 1-2/(p-1) for both. Relative to
the corresponding ordinary one-root factors 1-1/p
these products differ by 1+O(p^-2). If n or s occurs in
a new tested interval, the missing ordinary factor costs
1+O(1/n+1/s); they exceed X^b. Therefore precisely

    J_(n,s)(t,t') / J_(n,s)(W,W)
       = k_t k_t' (1+o(1)),                              (6)

uniformly, and the same relation holds if one cutoff is W.
All o(1) here are uniform after the fixed parameters.
The omitted class primes are fixed below W eventually.
This is the relevant near-factorization of the TRUE two-root
local law, not independence of actual factorizations.

Combining (4)--(6) proves cancellation of the four main terms
in the actual centered product
(I_t-B_t)(m)(I_t'-B_t')(m'). The cost apart from the already
summed o(X_A/L^2) remainders is at most a constant times
(exp(-h)+o(1)) J_(n,s)(W,W) k_t k_t'. To justify replacing
the cell coefficient by (5) even with signed terms, bound
the pointwise coefficient error by O(exp(-h)+o(1)) k_t and
use the corresponding POSITIVE rough-flag counts (4).
For example the cost of one error in the second proxy times
I_t is at the just-displayed same scale. Thus cell boundaries
need no extra family of congruence residues.

Use Mertens and t=n (or a bin comparable in logarithmic scale
to n). Then k_t V(W)~1/log n. The sum over n,s of these
main scales is at most

    C X_A/(phi(C) L^2) *
        (sum_(X^b<n<=X^delta, n prime) 1/((n-1)(log n/L)))^2
      << b^-2 X_A/L^2.

The last prime harmonic estimate is by partial summation
(or the PNT harmonic upper), an integral of dgamma/gamma^2.
Consequently for arbitrary separate companion weights of
absolute value <=1 on n,s, we have

    |sum_(actual mn=P,m's=Q; n,s true primes in low strip)
           a_x(u) class (I_t-B_t)(m)(I_t'-B_t')(m')
                        beta_n beta'_s|
          << exp(-h) b^-2 X_A/L^2 + o(X_A/L^2).           (7)

The same bound holds if ONLY one of the tests is centered
and the other is I_t', B_t', or I_W at its relevant scaled
normalization (for the I_W version keep the corresponding
k_t' factor absent rather than assert the smaller scale).
In particular the centered × actual I_t' and centered ×
B_t' estimates at the two rough-cutoff scales both follow
from the same cancellation.

For the one-pin block with the centered test (I_n-B_n)(P/n)
and I_(X^b)(Q), the base law is W on m and X^b on Q.
Upgrading m from W to n changes the local density by
k_n(1+o(1)) even where the Q test is present, because all
new primes exceed W and the two-root quotient differs by
1+O(p^-2). Its total main upper is X_A/L^2 times
O(b^-1 sum_n 1/((n-1)(log n/L)))=O(b^-2 X_A/L^2).
Thus it has the same signed error as (7). Interchange
P,Q for the symmetric assertion. These are actual two-
and one-centered rough corrections; no Q-prime surrogate
or low-pin h-profile replacement enters their estimation.

## 4. A literal exact low strip of the double Buchstab expression

For squarefree above X^b (as arranged), the least-prime-factor
identity is exact:

    I_(X^delta)(P) = I_(X^b)(P)
         - sum_(X^b<n<=X^delta, n true prime, n|P)
                                      I_n(P/n).

Indeed if a least prime in the strip exists, exactly that
prime contributes: all remaining primes are strictly larger.
If there is a smaller prime outside the strip then all terms
vanish, as does the initial rough test. Repeated least-prime
cases were paid by the power-small square deletion.
The same identity holds for Q. Define the actual full-cell
partial proxy expression

    R_low(P)= I_(X^b)(P)
         - sum_(X^b<n<=X^delta, n true prime, n|P) B_n(P/n)

and analogously for Q. It need not be nonnegative on an
individual row. Expanding the two products by the displayed
exact identities, the one-pin centered comparisons and
(7) (including its centered × I / B variants) give

    sum_u a_x(u) class
       [I_(X^delta)(P) I_(X^delta)(Q)-R_low(P)R_low(Q)]
          = O(exp(-h)b^-2 X_A/L^2) + o(X_A/L^2).          (8)

No fake double root or independent choice of marked vertices
is introduced. A dynamic cutoff n for each actual least-factor
term avoids any bin approximation and proves (8) directly.

The relative fixed accuracy in (8) can be arbitrarily small
at the natural joint scale X_A/L^2. For a desired epsilon
choose b sufficiently small and then even h of magnitude
O(log(1/epsilon)+log(1/b)) so exp(-h)b^-2 << epsilon.
There is still a nonempty strip with delta>=2b and
(4h+4)delta<theta, because b log(1/b)->0. The constants from
the uniform density and upper sieve are fixed first; thresholds
in X follow all these choices. This low strip is more modest
than the full #011 extraction but uses only its congruence
input on the simultaneous full actual candidate, with both
actual extracted prime labels retained.

One may also count the common X^delta-rough population
directly by the same joint two-root sieve. Thus (8) should
not be interpreted as new prime supply: it is a signed
calibration of the precise double Buchstab low-factor terms
needed by a full extraction. In particular the remaining
least-factor terms for n or s>X^delta and the true-prime
or balanced composite corrections are NOT included in (8).
When such medium/large pins and cutoff levels have product
exceeding the fixed theta range, (2) no longer applies.
No arbitrary prime-pair lower is provided by this statement.

The actual R61 low-rank prime-source lower remains open.
