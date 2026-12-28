# Dedekind ERH and the genuine Gamma^2 square window

Conditional paper argument on the actual twin-prime genealogy, not a positive twin-prime count. Retain D(q)=q-2e(q), its completely multiplicative extension F, and Gamma(n)=nF(n) for (n,6)=1. Let
```
a_n=Gamma^2(n)=n F(n)^2 F^2(n)=s_n^2 d_n,
d_n>0 squarefree,       n<=B, (n,6)=1.
```
As in the quadratic-squareclass note, d_n=1 exactly when the squarefree kernel of the original n is supported on genuine twin endpoints. No assumed endpoint palette is used below.

## 1. Hypothesis, original theorem and uniform discriminant

We assume the extended/generalized Riemann hypothesis for the Dedekind zeta functions of the actual real quadratic fields Q(sqrt(d_n)), d_n>1: all their nontrivial zeros have real part 1/2. Ordinary RH for the Riemann zeta function alone is not the hypothesis. In these quadratic extensions the Dedekind zeta function is zeta(s)L(s,chi_Delta), with chi_Delta the primitive quadratic character of the field discriminant; there is no cancellation of zeros in the open critical strip. In particular the corresponding Dirichlet GRH is a consequence of this Dedekind hypothesis. We require no assumption of a twin-prime asymptotic, Artin holomorphy beyond the quadratic setting, or a zero estimate for the compositum of all the fields.

For each q>=5, D(q)<=q+2<q^(4/3). Hence F(n)<=n^(4/3), F^2(n)<=n^(16/9). Thus the actual uniform bounds are
```
d_n <= n F^2(n) <= B^(25/9) <= B^3,
a_n <= B^(49/9).
```
In particular for K_n=Q(sqrt(d_n)), d_n>1, the absolute field discriminant Delta_n is at most 4d_n<=4B^3, and the degree is 2.

Use the primary weighted effective Chebotarev theorem of L. Grenie and G. Molteni, *An explicit Chebotarev density theorem under GRH*, J. Number Theory 200 (2019), 441--485, Theorem 1.1, the second inequality (1.5). See [authors' journal PDF](https://sites.unimi.it/molteni/research/papers-pdf/44-molteni-An_explicit_Chebotarev_density_theorem_under_GRH.pdf), pp. 1--3, and [arXiv:1709.07609v3](https://arxiv.org/abs/1709.07609v3) (the v3 erratum does not change their stated theorems). The quantity psi_C counts logarithmically weighted **unramified** prime powers whose Artin class is C. For K_n/Q let C be the nontrivial class, |G|=2, |C|=1. Under Dedekind GRH their theorem specializes to
```
|2 psi_C(x)-x|
 <= sqrt(x) [ (log(x)/(2 pi)+2) log Delta_n
                 + 2 (log(x)^2/(8 pi)+2) ],        x>=1.       (1)
```
This is the absolute uniform version (the degree is the fixed 2). It depends only on the discriminant and degree of the **individual** field. No growing-degree Chebotarev assertion is needed.

## 2. One common set of odd places, exact zero error

Put L=log B and X=L^4 for sufficiently large B. The right side of (1), uniformly for every actual nonsquare row, is O(L^3 log L)=o(X). Prime powers of exponent >=2 in psi_C(X) have total logarithmic weight O(sqrt(X) (log X)^2) even without the Artin restriction: each underlying prime is <=sqrt(X), with at most O(log X) exponents. Removing them, and ignoring 2, gives
```
sum_{odd ell<=X, ell inert in K_n} log ell
       = (1/2+o(1)) X,                             d_n>1.     (2)
```
All o(1) here are uniform over n<=B. In particular there are many odd unramified inert places for every nonsquare row, not merely one. For all sufficiently large B the cutoff above suffices, and an absolute larger constant in X=C (log B)^4 covers the bounded remaining range. Equivalently one can take X=(log B)^5 with an even wider margin.

At an odd prime ell, Q_ell contains a square root of a_n iff it contains a square root of d_n, since the nonzero rational square factor s_n^2 is irrelevant. An unramified inert ell for K_n means chi_Delta(ell)=-1, equivalently d_n is a nonsquare unit of Q_ell. Ramified odd primes dividing d_n also fail the local square test, due to odd valuation; they were not needed in (2). At d_n=1 every place passes, even at primes dividing s_n. The real place poses no obstruction because a_n>0, and the exceptional prime 2 can be omitted entirely.

Thus **one common set of odd primes ell<=C(log B)^4** gives, on every actual n in the sample and with no exceptional integer rows,
```
a_n is a square in Q  <=>  a_n is a square in every Q_ell in this set.
```
At a single place, a_n reducing to a square residue *including zero* is weaker than the local Q_ell square test. Nevertheless for this entire common set there is also an exact joint residue version under ERH: the sum of log ell over all prime divisors of a_n is O(L), so (2) still supplies (1/2+o(1)) X of inert places not dividing a_n. At such a place a_n reduces to a nonzero quadratic nonresidue. Squares pass all residue-square tests, including zero; every nonsquare true row fails one. The conclusion is about the exact square values of this genealogy.

## 3. Fixed positive soft extraction, same physical rows

Let J be any subset of the actual n<=B, (n,6)=1, specified without replacing inputs at different places. In particular one may restrict to squarefree n or any actual dyad. For the same common primes define the nonnegative row score
```
E_X(n) = sum_{odd ell<=X, a_n not square in Q_ell} log ell.
```
At a square row it is exactly zero. By (2), at any other row it is at least X/3 for sufficiently large B. Thus for every fixed lambda>0 under Dedekind ERH,
```
sum_{n in J} exp(-lambda E_X(n))
 = #{n in J: Gamma^2(n) square} + O(B exp(-lambda X/3)).       (3)
```
There is no dependence on the unknown terminal set and no product of separate marginal means. The soft false mass is superpolynomially small at this fixed positive lambda. For squarefree J the right hand main count is bounded by 2^|S| if the genuine endpoints S are finite. Therefore an unbounded lower bound on the identical soft sum over squarefree actual n in growing samples would exclude finite twins. No such lower bound is furnished by (1)--(3).

The score in (3) is an external common-row product of quadratic square-test penalties over a finite set of places. It is **not** an admissible valuation on Q or the single-place ATG price of the earlier common quadratic tensor. One must not exchange sum over physical n of products of scores with products of sums of scores.

## 4. Why deterministic conditional separation is not a low-cost price transfer

The unit/nonunit distinction in the earlier quadratic multiplication proof is crucial. The total log mass of rational primes dividing the raw integer a_n is at most log a_n=O(L). Removing these from (2) still leaves (1/2+o(1)) X of genuinely unit inert places. At every such place the unnormalized multiplication tensor of Q[z]/(z^2-a_n) has exactly its generic price w log 2 by the integral product-algebra decomposition from the quadratic-squareclass note. Its canonical normalized basis has the same unramified invisibility. ERH supplies many local **non-splittings**, not many new rank defects in that tensor.

There is even a common polynomial residue carrier with no row-dependent label: use coefficient-wise CRT to choose one P_X(Z) in Z[Z] having local reduction Z^((ell-1)/2)+1 at each odd ell<=X. Its degree is at most X/2, and its coefficients may be taken positive with log height O(X), since the common modulus has log O(X). At an actual a_n, Euler's criterion says ell divides P_X(a_n) precisely for a nonzero nonresidue modulo ell; square residues including zero give a unit. The single polynomial is the same for every row, but the evaluated log height may be O(X L), and only the nonzero residue version of the mark is read.

More generally, if one introduces a new nonzero integer coefficient c_n divisible by every unit-inert ell in order to convert those quadratic tests into ordinary valuation penalties, its height must obey
```
log |c_n| >= sum_{unit-inert ell} log ell >= X/3
```
on every nonsquare row. This is order (log B)^4 rather than the original O(log B) scalar height. Likewise a nonsingular integer d-by-d matrix having rank deficiency >=r at all these places must have log |det|>=r X/3 (the Smith valuation of the determinant is at least r at each such prime). These are bounds for those specific proposed scalar or determinant carriers; no claim is made about every nonflattening configuration. Collapsing the number of rejected places into a power of one fixed prime would also explicitly insert the square-test outcome and incur an exponent of order X/log X on nonsquare rows. None of these observations is a new independent positive square supply.

**Status.** The same finite set of odd local square tests has zero classification error, conditional on the stated Dedekind ERH, and the same-row soft score has exponentially small absolute false mass at fixed lambda. The prior exact algebraic square criterion is unchanged. What remains unproved is an actual lower bound on the common squarefree-row score beyond the finite-terminal ceiling, or an independent legitimate tensor comparison providing one.
