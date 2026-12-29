# Large-slack prime-neighbor comparison in a low-pin model

R59. Complementary geometry to R58, with genuine Q=mn+2 prime on each
column, not merely a rough surrogate. We prove an arbitrarily small
fixed-relative signed comparison on a specified low-pin model, using the
same actual free congruence as the full Type II allocation. The model has
the same ambient column indices but does NOT retain the full high ordinary
h profile. This limitation is essential.

## 1. Geometry and exact scope of the allocation

Write L=log X, UV~X, m~U, n~V, Q=mn+2~X,
mn=2eh+1, and d=1 as after the true-prime residual of R57.
Keep n a genuine prime, e a genuine allocated ordinary product, both
on the original 6-unit support. Take

    e~E, S=U/E, S >= sqrt(X) X^c, E >= X^c1,               (1)

with fixed positive c,c1. This requires U>sqrt(X) by a fixed power
margin. It is complementary to the long-n small-U model of R53/R54.
For ordinary allocation itself a large S is permissible precisely on
those original candidate branches having an available ordinary product
at least the new target E (and enough fixed-power margin for the
overshoot by the crossing slot). A cumulative prefix of genuine ordinary
slots can be stopped at this target; when needed, split into the actual
E dyads and crossing/slot branches. This is a nonnegative partition of
the original tuples on that admissible support, before any signed
operation. It does not change their group or other ordinary factors.
We only need a separated original branch in which e and n are outer
coefficients; if no such branch at this target is available on a
given cell, the result does not apply to that cell. No assertion of
large-S spectral bounds from R32/R34 is used.

For the low-pin model replace the high h profile after its actual small
pins A by a residual rough condition:
    
    b_low(h)=sum_A c_A 1_(A|h) 1_(h/A has no prime in S_A).

Here A consists of fixed low ordinary/group pins, A<=X^kappa, c_A>=0
(or use |c_A| for upper estimates). S_A is any set of residual forbidden
primes at most X^sigma; it can depend on A and the fixed e/branch but
not on the free m in the column. In the natural low-pin model its maximum
is subpower and it is the ordinary-tail roughness with allowed marked
group primes removed. All prime divisors of e and A are <=X^sigma;
apart from 2 and fixed class factors they are >=L^20 and avoid 3, as in
the original ordinary/group slot allocation. We assume V>=X^v0 for
fixed v0>0 and choose gamma<v0. Thus n is larger than every test prime
in the two row roughness conditions. Fixed congruence classes may be
included by a bounded splitting into reduced APs; throughout one such
admissible class is understood. Test roots at 2 and 3 and any fixed
class primes are treated exactly, not by a generic root count.

Choose kappa<c, and a positive margin for the sieve levels below. Let
0<sigma<=gamma be sufficiently small fixed exponents; sigma may for
example be half gamma. Denote I_t(m)=1_(P^-(m)>X^t). On m~U the same
type of centered row as in R31/R49 is

    alpha(m)=I_gamma(m)-d_gamma,sigma(m) I_sigma(m),
    d_gamma,sigma(m)=D_gamma(log m/L)/D_sigma(log m/L),

where D denotes the usual continuous ordinary rough-count density.
The following comparison is for these sufficiently small cutoff
exponents, not arbitrary gamma of fixed macroscopic size.

## 2. A true prime AP in the SAME free m column

Fix actual e,n,A; n is prime and coprime to 2eA. Fix also the size
intervals and unit classes. The h pin is exactly

    n m = 1 mod 2eA.

Write m=m0+2eA j, h/A=h0+n j for integer j. Then

    Q=n m+2=Q0+M j, M=2eA n,
    Q0=3 mod 2eA, Q0=2 mod n.                           (2)

The residue is reduced because eA avoids 3 and n>3. Any added fixed
class is split into reduced subprogressions (or is empty); thus (2)
is still a single genuine prime source in each class. Its j interval
has length O(S/A) and Q~X. A shorter fixed size interval is allowed
with the same absolute error relative to the containing dyad.

Assume Dirichlet GRH (equivalently use its corresponding specialization
of the published Dedekind ERH). The prime count in each reduced residue
of modulus M has the usual li main with absolute error
O(sqrt(X) L^C), uniform for these polynomial moduli. Partial summation
from the von Mangoldt estimate and the prime-power contribution give
this unweighted prime count; there is no presumed prime-pair law.

In (2), imposing j=r mod an integer d adds modulus d to the AP of Q.
For a prime p not dividing M, Q is nonzero mod p on the prime sequence,
and every allowed residue of j among these p-1 choices has the same
prime main. Every p dividing M is already in a reduced Q class, and
each further lift j mod p has main fraction 1/p. At p>=5 not dividing
M, the root m=0 (row roughness) and the root h/A=0 (when p is in S_A)
are distinct, and both are distinct from the forbidden Q root:
in the coordinate mn modulo p the three roots are 0,1,-2.
For p|2eA the row m is already a unit, while a residual h/A
restriction, if required, has one j-root (slope n unit). Thus its
density is 1/p, not 1/(p-1). Primes p=n do not occur. This includes
the case where a pinned low prime must not reappear in h/A; the
additional lift is paid in the sieve modulus. The small fixed primes
are handled by the chosen admissible class before this argument.

Let J_t denote the prime main normalizer for Q in (2) with the row
rough sieve through X^t and residual rough sieve S_A. The sieve
dimension is at most two: at good p the excluded fraction is 1/(p-1)
or 2/(p-1), and the exceptional p|M have only the just-described
single-root lifts. If a fixed class has no compatible residue the
contribution is zero and is omitted. For every specified fixed
epsilon>0 choose a fixed two-dimensional fundamental-lemma parameter
K sufficiently large for relative error epsilon. The upper and lower
sieve polynomials on these two fixed sets of primes have support
d<=X^(C_K gamma), with a fixed-power coefficient/root-count bound.
The sum of the GRH errors is therefore

    O(sqrt(X) X^(C'_K gamma) L^C).

Take gamma sufficiently small AFTER K so that
kappa+C'_K gamma<c by a fixed margin (also gamma<v0).
It is power-small against (S/A)L^-C uniformly under (1).
The fundamental lemma gives, uniformly for t=sigma,gamma,

    count_(Q prime, m I_t, residual rough) =
           J_t (1+O(epsilon)) + O(sqrt(X) X^(C'_K gamma) L^C),      (3)

including harmless fixed class constants. The lower bound on the
product of the at-most-two-root local factors at p>=5 is a fixed
negative power of L, so for a full-size admissible interval the
last error is relative o(1). Equivalently keep the error on the scale
of its containing dyad if an interval is shorter.

## 3. The exact conditional ratio across the two cutoffs

The residual forbidden set is entirely <=X^sigma. Every new prime
X^sigma<p<=X^gamma is outside M (including its e,A,n factors) and
outside the fixed class primes. Its only new excluded root on the
true Q-prime progression is m=0; hence exactly

    J_gamma/J_sigma =
       prod_(X^sigma<p<=X^gamma)(1-1/(p-1)).                (4)

Compare this with the ordinary rough product V_t =
prod_(p<=X^t)(1-1/p). The ratio of (4) to V_gamma/V_sigma equals
prod_(X^sigma<p<=X^gamma)(1-1/(p-1)^2)=1+o(1).
With gamma chosen sufficiently small (after the desired error),
the ordinary one-dimensional fundamental lemma on m~U also gives
ordinary rough counts V_t times (1+O(epsilon)). Comparing with the
ordinary continuous rough density D_t on the same dyad shows

    d_gamma,sigma = (V_gamma/V_sigma)(1+O(epsilon)+o(1)).   (5)

Here the variation of log m/L across a fixed dyad is O(1/L);
the finite simplex density for fixed cutoffs is continuous and
uniformly bounded away from zero in the stipulated compact height
range. One can instead use the exact ordinary dyadwise rough ratio.
Equation (5) is a small-cutoff approximation, NOT an identity for
an arbitrary distant fixed cutoff.

Subtracting (3) with the multiplier (5) gives the actual signed
column estimate

    |sum_(m in column) alpha(m) 1_(Q prime)
                            1_(A|h) 1_(residual rough)|
       << (epsilon+o(1)) J_sigma^up,                     (6)

where J_sigma^up is the full-dyad containing main at the lower
cutoff. The approximation errors were taken before their signed
subtraction; no individual cancellation between the two primes
Q,Q' has been assumed.

For a convenient completely specified upper norm put

    H_low^* = sum_A (|c_A|/A) V(S_A),
    V(S_A)=prod_(p in S_A)(1-1/p).

Then J_sigma^up << (S/A) V(S_A)/L^2, up to fixed class factors:
one 1/L is for the true Q prime, one for m I_sigma, and the
conditional residual rough product is V(S_A). Indeed the ratio of
the two-root product to the two individual ordinary rough products
has bounded Euler factor at p>=5 (local ratio 1+O(p^-2)).
The primes dividing eA that were omitted from the m sieve or lift
rather than reduced-residue-sieved in the h sieve cost at most
prod_(p|eA, p>=L^20)(1-1/p)^(-C)=1+o(1).
This follows from the O(L) possible prime factors and the lower
bound L^20, with fixed class primes already paid. In particular

    |C_(e,n)| <= O(epsilon+o(1)) S H_low^*/L^2,            (7)

where C_(e,n)=sum_m alpha(m) b_low(h) 1_(Q prime) on that
actual column. In the R53/R54 natural low-tail normalization
H_low^* <= constant H_h/L (the low-pin harmonic mass times its
residual rough factor); with that normalization (7) is
O(epsilon S H_h/L^3), using H_h of the low model. If that
particular harmonic bound is not available for a family of pins,
use (7) with its explicitly defined H_low^* instead.

## 4. Same positive inner, exact norm accounting

The signed double-prime factor of the model inner is

    sum_(e,n) e |C_(e,n)|^2,                              (8)

i.e. the genuine paired Q,Q' factor produced by expanding the
column square. Equation (7) evaluates the single-column signed sum
BEFORE the square. No two independent marginal lower bounds have
been multiplied to estimate a joint prime condition.

With n~V a true prime, #n<<V/L. For e~E use #e<=O(E), or
#e<<E/L if the permitted e index is in addition small-fixed-power
rough (the same legal rough enlargement used in the previous
positive inner). Take any uniform upper of H_low^* over these
columns. Thus (8) is

    << (epsilon+o(1))^2 X U (H_low^*)^2/L^(5+epsilon_e)
    << (epsilon+o(1))^2 X U H_h^2/L^(7+epsilon_e)          (9)

in the aforementioned low-tail normalization, where epsilon_e
is 0 or 1 according to that actual e support. The identity
E^2 V S^2=U^2 V~XU pays the large S; it is not an extra 1/S
saving. The original outer coefficient norm sum |a_e beta_n|^2/e
can be kept unchanged and paid separately. Thus the model obtains
a small fixed relative error at the corresponding natural scale,
not an absolute small error summed over arbitrary columns.
No extra n prime-density factor is claimed if n was enlarged rather
than retained. All log weights on the outer multiplier, if present,
belong to its original outer norm.

## 5. The high-profile limitation and source issue

The branch allocation crossing E is a change of bookkeeping on
eligible original tuples. In contrast b_low is a change of their
actual h coefficient. The original full ordinary high-slot condition
is much sparser than simply residual small-prime roughness. Bounding
it by a positive residual rough envelope cannot transport (6) to the
signed column sum: a nonnegative subweight can select the positive
or negative contribution of alpha. In (8), enlarging the index e
while preserving a separated outer norm can be legal, but changing
the signed m summation coefficient to b_low is not such a PSD
enlargement.

One cannot keep the full high h tuple as a congruence pin in this
same GRH proof. For example if only one designated free factor
r<=X^eta is left, eta<1/2, then the pin A_full>=h/X^eta;
the Q modulus in (2) is >= constant nX^(1-eta) (since e h~X).
The genuine progression has too few terms for the square-root GRH
error even when S is very large. The hypothesis A<=X^kappa in
(3) is exactly what avoids this obstruction. This does not exclude a
different, genuinely collective treatment of high slots.

Hughes arXiv:2612.15815v1, Theorem 12, controls marked-prime products
a in fixed bands, with one fixed shifted value ah-nu at a time and
multiplicative mark coefficient xi(a), after an absolute sum over
cofactors h. It permits an arbitrary *cofactor* coefficient after
that sum. It does not directly permit the present coefficient
alpha(m) at m=(2eh+1)/n to depend jointly on the changing mark
product inside h and on the cofactor. A fixed log-modulus pin or
a multiplicative mark coefficient is different from that cross
ratio. The theorem is therefore not invoked to restore the omitted
full high-profile comparison.

The Q,Q' here are genuine neighbors of composite row products mn
and m'n. The result neither equates them with twins nor supplies a
prime-source zero-rank lower. A full high-profile signed comparison,
or an independent positive supply from the original prime source,
is still required. R58's small adjacent rough-cutoff estimate (which
DOES retain that full profile) remains separate.
