# R62: a genuine full-profile composite model dyad and nonvanishing pure energy

This is a positive, same-physical-support statement about the
R61 obstruction. The known R44 positive model with a true prime
neighbor contains a polynomial Type II factorization block, even
after retaining the original W-rough first factor and a true prime
inside the other factor. Its actual nonnegative squared energy,
including an ordinary prime proxy if desired, cannot be power-small.
No finiteness hypothesis on twins is needed for this positive
model lower. It does not give a lower on a SIGNED comparison.

## 1. Input and a useful real pin bound

Use the original #011 weight a_x(u)=A(u)Psi(u/x), u~X (X and
the paper's x differ at most by fixed dyadic factors), and put
    
    P=2u+1, Q=2u+3.
    
We choose the fixed admissible class of R44; denote its modulus
by C=6M_class to distinguish it from the prime value Q. Both
P and Q are units in this class. Take w=L^A_w with one fixed
A_w>3 (L=log X) and W=exp(sqrt L) as in the original Type II
weight. Let V(w)=prod_(p<=w)(1-1/p). The positive model is

    measure dmu(u)=a_x(u) 1_(Q true prime, P w-rough, class).

The full-profile shifted extraction of R44, specifically its
prime-source fixed-class extraction and the proved shift-three
Type II variant, gives the already established positive model atom

    mu(all) >= c0 M0, M0 = X_A V(w)/(phi(C) L),
    X_A=sum_u a_x(u) ~ X H_Q H_P/L,                       (1)

where c0>0 is fixed. The arithmetic here uses that earlier
paper-level result with its stated external inputs; it is not
an independent rebuild of the shifted graph theorem. The model
condition on P is logrough, not primality or an assumed lower
on the R61 rank gate. In particular M0 >= X/L^C0 for a fixed
C0. We prove all additional estimates below directly on the full
ordinary/group coefficient, preserving its harmonic normalization.

Let tau0>0 be the lower fixed exponent of a designated actual Q0
ordinary prime slot in the weight. For a fixed small kappa<tau0/4,
and every integer a<=X^kappa supported on primes greater than w,
we have the real upper estimate

    mu(a|P) <= C1 M0/a.                                   (2)

The constant C1 is uniform in the pin a, not its residue type.
Here and below fixed constants may depend on the original geometry
and on the fixed class. To prove (2), expand the exact ordered
ordinary tuple weight and its actual group-supported factor. Fix
every slot except the designated Q0 prime q, and the whole group
factor. Denote their product by V0; thus u=V0 q and
Y=X/V0>=X^(tau0+o(1)) on a nonempty true q interval.

If a row exists then gcd(a,V0 C)=1: a|P=2V0q+1 implies
gcd(a,2V0)=1, and the class makes P a C-unit. The class together
with a|P gives a single reduced q progression modulo a C.
Its free interval is contained in an interval of size O(Y/(a C)).
On this actual progression sieve q and Q as true primes and P
for its actual w-roughness. At primes outside a V0 C and 2,3
the three bad roots when tested are q=0, P=0, Q=0, all distinct.
Use a fixed small-power upper-sieve cutoff y=X^c with c chosen
below the free-interval margin and the q/Q prime height margins.
The entire logrough test of P is below that cutoff. The elementary
at-most-three-root upper sieve gives the count

    << Y/(a phi(C)) * V(w)/L^2

on the containing interval. To justify uniformity, omit primes
dividing a or V0 in the positive upper bound. Their product
corrections are bounded since min p|a >w=L^A_w,
min p|V0 >=L^20 and log(a V0)=O(L); their reciprocal-prime
sums are o(1). The fixed class costs only its fixed factors.
At good primes the two true-prime roots cost O(L^-2), and the
third root tested up to w costs O(V(w)), with a bounded product
of 1+O(ell^-2) corrections. A fixed sufficiently small sieve
level, selected once from tau0,kappa, makes all rounding errors
power-small on the containing free interval. This assertion follows
also directly from the #011 imported block-sieve upper with fixed
depth: its squarefree pin level is a sufficiently small power of
X, and each root count is at most 3^omega(d). Longer or shorter
actual cutoff windows are contained in the above interval; the
upper estimate needs no short-window asymptotic.

Now sum all fixed slots and the whole group weight in the exact
positive expansion, dropping the parity projection only for this
upper. The sum of weights /V0 is bounded by H_Q H_P divided by
the harmonic mass of the chosen designated slot, a fixed positive
bounded quantity. As X_A ~ X H_Q H_P/L this proves (2).

There is a companion bound, with no P wroughness root needed:
if P=a r for a true prime r>=X^(1-b), a<=O(X^b) w-rough
and a fixed b<kappa, then

    sum_(actual rows with P=a r) a_x(u) 1_(Q prime, class)
                  <= C2 X_A/(a phi(C) L^2).               (3)

Indeed on the same free q progression now test q, r=P/a, Q
as three actual primes of fixed-power heights. The r form after
substitution q=q0+a C j is the integer affine form
r0+2V0 C j. Outside a V0 C and 2,3 its root is exactly the
P=0 root, so all three roots remain distinct. At a-primes omit
the tests for a positive upper with the same bounded corrections.
The same uniform small sieve level and full harmonic slot sum gives
(3). The implied constant can be fixed before making b smaller
inside (0,kappa/2). In particular the desired small b below is
selected AFTER the actual one-sided constants c0,C1,C2.

## 2. Removing almost-full, excessively small and smooth companion factors

Take a sufficiently small fixed b>0 within the preceding margins.

First, the mu-mass with a prime factor r>X^(1-b) in P is
at most the sum of (3) over w-rough a<=O(X^b). The usual
elementary one-dimensional rough upper bound and partial summation
give

    sum_(a<=O(X^b), P^-(a)>w) 1/a << 1+b L V(w).

For completeness, a=1 is separated; the other terms begin above
w. An upper sieve at cutoff min(w,t^c) on [1,t] gives
O(t/log w) for t>=w, with a fixed c>0 and absolute constants,
and integrating this counting upper proves the displayed sum.
Thus this removed mass is

    << M0(b+1/(L V(w))) = O(b)M0+o(M0).                   (4)

This bound includes a=1 (genuine P prime) if such rows exist.
In particular it will discard all true prime P rows eventually.
It is a three-prime UPPER, not an asserted prime-pair asymptotic.

Second, discard P not squarefree. For every w<p<=X^(kappa/2),
(2) with a=p^2 is applicable, and the total upper is
C1 M0 sum_(p>w) p^-2=o(M0). For larger p with p^2|P<=O(X)
use the literal count of multiples of p^2 and the original
pointwise A bound L^C. The total is
O(L^C(X^(1-kappa/2)+sqrt(X)))=o(M0), including rounding.
So P can be taken squarefree.

On these squarefree rows the weighted first moment of the
small-prime log mass is controlled by (2):

    sum_u dmu(u) sum_(p|P,w<p<=X^(b/2)) log p
       <= C1 M0 sum_(w<p<=X^(b/2)) (log p)/p
       << M0 b L.

Here b/2<kappa and the prime reciprocal-log upper is the
ordinary Mertens estimate. If the largest prime of a squarefree
P~X is <=X^(b/2), every log factor occurs in the displayed
sum, whose value is log P~L. The corresponding mass is
O(b)M0. Hence after the removals (4) and this one, most of
the model mass still has a TRUE prime factor

    X^(b/2)<r<=X^(1-b)                                    (5)

in P; it has no prime factor exceeding the upper endpoint.
The actual P is composite, since its largest factor is much
smaller than P~X.

Third, write s for the entire W-smooth part of P (with
multiplicities if necessary). If s>X^(b/4), select a genuine
divisor a of it by multiplying its prime factors until first
exceeding X^(b/4). Then

    X^(b/4)< a <= X^(b/4) W,   P^+(a)<=W.

It is w-rough on the mu support. All such a<=X^kappa for
large X if b was chosen within our fixed margin. By (2) the
discarded mass is at most C1 M0 times their reciprocal mass.
Use Rankin with delta=1/log W:

    sum_(a>X^(b/4), P^+(a)<=W) 1/a
      <= exp(-b L/(4 log W))
          prod_(p<=W)(1-p^(-1+delta))^-1
      << L^C exp(-c_b sqrt L)=o(1).                        (6)

The Euler product bound follows from p^delta<=e and the
ordinary prime harmonic upper; the higher powers converge
uniformly for small delta. This elementary estimate uses the
entire smooth superset only for a nonnegative upper.

Choose b small enough that the O(b) terms in (4) and the
small-largest-factor removal cost less than c0 M0/4 together.
All the remaining deletions are o(M0). We obtain a genuine
positive mass at least c0 M0/2 (after harmless adjusted constants)
of rows satisfying (5), squarefree P, and s<=X^(b/4).

## 3. Actual Type II factorization with its full profile

On each surviving row choose its largest prime r (5) and put

    n=r s, m=P/(r s).

This is an actual integer factorization. Since r>W for large
X and s is the entire W-smooth part, m is W-rough. Its range
and the companion range obey

    m >= constant X^(3b/4),   m <= O(X^(1-b/2)),
    n >= X^(b/2),             n <= X^(1-3b/4).

Thus both factors lie in the literal #011 Type II polynomial
range, with a fixed margin, e.g. b_*=b/4 after absorbing
dyadic constants. The companion n has one actual prime r
above W and a genuinely W-smooth, w-rough cofactor s of size
<=X^(b/4); n itself need not be prime. This distinction is
important: the original Type II theorem permits any bounded
companion weight, whereas an extraction expression in which
n is specifically a prime has an additional condition not
established here. If needed, the number of such companions
n~V is <= sum_s O((V/s)/L), because their actual r lies in
(5); the harmonic sum over s is at most a fixed log power.
No fake mark or independent resampling of n is involved.

Partition into actual factor dyads U,V with UV~X. There are
O(L) such pairs. At least one pair receives true model mass
>=c M0/L from the chosen factorizations. We may enlarge the
row set to all actual factorizations in that dyad satisfying
this companion profile and W-rough m, because all weights in
this assertion are nonnegative. The full actual original
A(u) weight, its parity selection and its ordinary/group slots
are preserved. The true Q-prime gate is preserved, as is P's
wroughness. This is NOT the low-pin relaxed h model of R59.

Remove the original #011 large-group tail
u/u_* > X^(b_*/4), whose full original candidate weight is
O(X L^C exp(-c L^(3/5))) by its harmonic Rankin bound.
This costs o(M0/L) on our selected factorization (and the full
rough divisor multiplicity, if included, is only exp(O(sqrt L))
as in original §05). Now use the genuine smooth allocation from
that section with target E=U L^-K0: its designated h slot can
be chosen in one fixed sufficiently low ordinary band, the
withheld product is below the available ordinary mass, and
the actual branch weights have total one. Every surviving branch
has E L^-Cs <= e <= E, with Cs independent of the fixed K0.
All these hypotheses are precisely the original positive
allocation invariants. We will choose K0 later, not alter
the physical source weights.

## 4. A lower of the pure positive composite energy on the real matrix

Let W_(e,n,m) be the aggregate actual PRE-FOURIER nonnegative
allocation weight on the selected dyad, including all the above
positive real restrictions, and put B_(e,n)=sum_m W_(e,n,m).
Its total S=sum_(e,n,m) W_(e,n,m) is >=c M0/L >= X/L^C
for a fixed C. The Q values on every such row are true primes,
whereas all P values are composite. Hence this is inside the
both-true-neighbor-prime support left by R61, at d=1.
No finite-terminal assumption was used to ensure that P was
composite.

Apply weighted Cauchy in the REVERSE (lower) direction to
this nonnegative model. Since e in [E L^-Cs,E] and n~V,

    sum_(e,n) 1/e << V log L,

and therefore

    sum_(e,n) e B_(e,n)^2 >= S^2 / sum_(e,n)1/e
                         >= X U/L^C'.                    (7)

The constant C' is independent of K0. The physical diagonal is
power/log cheaper for large K0: every W_(e,n,m) is at most
the original pointwise A bound L^C; for fixed m,n,
sum_e W_(e,n,m) <= a_x(u). The divisor sum over all factor
pairs of P~X is O(X log X); hence

    sum_(e,n,m) e W_(e,n,m)^2
                    << E X L^C'' = X U L^(C''-K0).

Both exponents here are independent of K0 because the branch
total and pointwise bounds used are. Choose K0 sufficiently
large AFTER the previous selections and constants, as permitted
by the allocation theorem. Then the genuine positive OFF-
DIAGONAL, with distinct m,m' and both actual neighbor primes
Q,Q', is itself >= c X U/L^C'. It is not merely the success
of an upper bound for possible rows.

This also applies to the actual positive ordinary prime proxy
on the first factor if desired. In a fixed logarithmic cell of
width L^-S1 at a polynomial m-height, the prime count is
>= c |cell|/L by the prime number theorem (fixed S1).
Its W-rough denominator is <= C |cell| V(W) by the ordinary
one-dimensional upper sieve, since W=X^o(1) and the cell has
polynomial length. Thus the exact cell-defined
B_pr(m)=c_pr(cell) 1_(P^-(m)>W) is >=c/(L V(W)) on our
first factors. The proxy B_gamma for any fixed-power rough
test whose numerator contains the primes has the same lower
in its relevant cells. Their pointwise upper is one. Inserting
either proxy on m therefore preserves (7) and the off-diagonal
lower with only fixed additional inverse-log factors; the
diagonal upper stays valid. This is an actual positive proxy
pure block on the same literal full-profile carriers, not an
ideal independent model. It does NOT assert a signed lower
for (I-B_I) or a relative replacement on the true Q-prime mask.

If instead one reorders the Cauchy as in R61 to fix only e
and allows all the companion n into the nonnegative sum B_e,
then sum_e B_e>=S and sum_e 1/e<<log L. Thus the analogous
pure e-only block is >= X^2/L^C'''. This is precisely the
quantity for which the R61 primed mixed-block upper is
X^(1+o(1)) T.

## 5. Why the positive model can't be treated as already a mixed minorant

Under finite E the growing-ell gate in R61 on genuine P-prime
source has T at most a fixed log power (or zero at large height
if demanding true adjacent primes). In contrast the actual
full-profile model above has the pure e-only positive block
>=X^2/L^C''', even on entirely composite P rows. Therefore an
attempt to dominate that PURE POSITIVE proxy block by
X^(1+o(1)) T, or to discard it by a power-saving positive
count, is not available: the nonnegative estimate is disproved
by the above real mass in the hypothesized finite-terminal
case. This is stronger than merely observing an unexplained
term in an abstract square. It demonstrates a genuine
composite physical source on the same true Q-prime gate.
The n-fixed version (7) likewise forces a macroscopic
positive off-diagonal in the literal Type II residual.

The model does not invalidate a genuinely SIGNED proxy
comparison. Indeed its contribution may cancel against
negative terms of the actual centered row I-B_I. The original
#011 extraction precisely needs such a signed relative
replacement to eliminate actual composite mass before taking
a prime minorant. Its Type II theorem and medium-divisor
conditional law are for a_x or its already transferred
periodic/logrough masks, not the present true Q-prime mask.
The lower (7) says that on this specific full-profile model
dyad a new signed correlation, rather than a stronger
unsigned estimate or a mixed anchor bound by itself,
is still necessary. It gives a real structured positive
cohort to target, with a true prime in the companion;
it does not furnish the missing cancellation.

In particular no lower on the R61 genuine low-rank prime
source or on twin pairs follows from this positive model.
