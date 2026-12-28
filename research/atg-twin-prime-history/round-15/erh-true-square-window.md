# Dedekind ERH and the genuine Gamma^2 square window

Paper application of the published OpenAI Dedekind ERH theorem to the actual twin-prime genealogy, not a positive twin-prime count. Retain D(q)=q-2e(q), its completely multiplicative extension F, and Gamma(n)=nF(n) for (n,6)=1. Let
```
a_n=Gamma^2(n)=n F(n)^2 F^2(n)=s_n^2 d_n,
d_n>0 squarefree,       n<=B, (n,6)=1.
```
As in the quadratic-squareclass note, d_n=1 exactly when the squarefree kernel of the original n is supported on genuine twin endpoints. No assumed endpoint palette is used below.

## 1. Published ERH theorem, its Chebotarev application and uniform discriminant

We apply [the published all-number-field ERH theorem](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L104-L118), with [public Lean formalization](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/lean/docs/384.md), to the actual real quadratic fields Q(sqrt(d_n)), d_n>1: all their nontrivial zeros have real part 1/2. Ordinary RH for the Riemann zeta function alone is insufficient for this application. In these quadratic extensions the Dedekind zeta function is zeta(s)L(s,chi_Delta), with chi_Delta the primitive quadratic character of the field discriminant; there is no cancellation of zeros in the open critical strip. In particular the corresponding Dirichlet GRH is a consequence of this Dedekind theorem. We require no assumption of a twin-prime asymptotic, Artin holomorphy beyond the quadratic setting, or a zero estimate for the compositum of all the fields.

For each q>=5, D(q)<=q+2<q^(4/3). Hence F(n)<=n^(4/3), F^2(n)<=n^(16/9). Thus the actual uniform bounds are
```
d_n <= n F^2(n) <= B^(25/9) <= B^3,
a_n <= B^(49/9).
```
In particular for K_n=Q(sqrt(d_n)), d_n>1, the absolute field discriminant Delta_n is at most 4d_n<=4B^3, and the degree is 2.

Use the primary weighted effective Chebotarev theorem of L. Grenie and G. Molteni, *An explicit Chebotarev density theorem under GRH*, J. Number Theory 200 (2019), 441--485, Theorem 1.1, the second inequality (1.5). See [authors' journal PDF](https://sites.unimi.it/molteni/research/papers-pdf/44-molteni-An_explicit_Chebotarev_density_theorem_under_GRH.pdf), pp. 1--3, and [arXiv:1709.07609v3](https://arxiv.org/abs/1709.07609v3) (the v3 erratum does not change their stated theorems). The quantity psi_C counts logarithmically weighted **unramified** prime powers whose Artin class is C. For K_n/Q let C be the nontrivial class, |G|=2, |C|=1. With their Dedekind GRH prerequisite supplied in this way, their theorem specializes to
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
At a single place, a_n reducing to a square residue *including zero* is weaker than the local Q_ell square test. Nevertheless for this entire common set there is also an exact joint residue version by the published ERH theorem: the sum of log ell over all prime divisors of a_n is O(L), so (2) still supplies (1/2+o(1)) X of inert places not dividing a_n. At such a place a_n reduces to a nonzero quadratic nonresidue. Squares pass all residue-square tests, including zero; every nonsquare true row fails one. The conclusion is about the exact square values of this genealogy.

## 3. Fixed positive soft extraction, same physical rows

Let J be any subset of the actual n<=B, (n,6)=1, specified without replacing inputs at different places. In particular one may restrict to squarefree n or any actual dyad. For the same common primes define the nonnegative row score
```
E_X(n) = sum_{odd ell<=X, a_n not square in Q_ell} log ell.
```
At a square row it is exactly zero. By (2), at any other row it is at least X/3 for sufficiently large B. Thus for every fixed lambda>0, using that theorem,
```
sum_{n in J} exp(-lambda E_X(n))
 = #{n in J: Gamma^2(n) square} + O(B exp(-lambda X/3)).       (3)
```
There is no dependence on the unknown terminal set and no product of separate marginal means. The soft false mass is superpolynomially small at this fixed positive lambda. For squarefree J the right hand main count is bounded by 2^|S| if the genuine endpoints S are finite. Therefore an unbounded lower bound on the identical soft sum over squarefree actual n in growing samples would exclude finite twins. No such lower bound is furnished by (1)--(3).

The score in (3) is an external common-row product of quadratic square-test penalties over a finite set of places. It is **not** an admissible valuation on Q or the single-place ATG price of the earlier common quadratic tensor. One must not exchange sum over physical n of products of scores with products of sums of scores.

## 3a. A compressed common subset of test places

The entire set of primes up to X is not necessary for the deterministic *existence* of a small common family on these genuine rows. Apply (1) at X and X/2, or the prime-count part of Corollary 1.2 of the same paper. Uniformly for each d_n>1, in the interval [X/2,X] the proportion of inert primes is 1/2+o(1). Excluding all divisors of the raw a_n changes this by o(1), since log a_n=O(L). Thus all nonsquare rows have at least, say, 2/5 of the primes of this interval rejecting as unit nonresidues, for sufficiently large B.

Choose K=ceil(C_0 L) primes independently and uniformly from the same interval, with an absolute C_0 sufficiently large. For any one nonsquare row the elementary binomial lower-tail bound gives probability exp(-cK) or less of having fewer than K/4 rejecting places, for an absolute c>0. A union bound covers the at most B actual rows; choose C_0 so this failure probability tends to zero. The probability of a repeated prime is at most O(K^2/(X/log X))=o(1). In particular there exists a **single** set S_B of K distinct odd primes, all in [X/2,X], with every actual square row passing every test and every nonsquare row rejecting at least K/4 tests. The random choice is only an existence proof of the common family; arithmetic rows and local outcomes have not been sampled independently.

For this family, log(prod_{ell in S_B} ell)=O(L log L), and if
```
E_S(n)=sum_{ell in S_B, a_n not square in Q_ell} log ell,
```
then every nonsquare row has E_S(n)>=c' L log L (every square row has E_S(n)=0). Consequently the same fixed-positive-lambda score in (3) has error O(B exp(-c' lambda L log L))=o(1) on this smaller shared family as well. This existence refinement requires no uniformity in a growing-degree compositum or independence of the true genealogy. It reduces the number and total logarithmic weight of the test places substantially; it does not produce a square row. A scalar divisibility marker faithful on all its rejecting places must still have log height Omega(L log L) on nonsquare rows.

## 3b. Matching order lower bound for the common family (lead's observation)

There is an unconditional necessity for the order of the number and log conductor of these common test places on **all** actual n<=B. It still holds on the squarefree rows of a full dyad. Choose all genuine nonterminal primes r in a fixed subinterval of [sqrt(B/2),sqrt(B)] of length comparable to sqrt(B). Their number N satisfies N asy sqrt(B)/log B: use the prime number theorem and the ordinary upper twin sieve to remove the O(sqrt(B)/(log B)^2) terminal endpoints.

For each such r take the fingerprint of its actual a_r=Gamma^2(r) in the product of the local groups Q_ell^*/(Q_ell^*)^2 over the prescribed common test places. Two distinct r,s cannot share that fingerprint if the test is exact on all original squarefree rows in the dyad. Indeed the actual integer n=rs is squarefree, (n,6)=1, and lies in the dyad (B/2,B]. Its true a_n=a_r a_s is a square at each of the prescribed places by the equal-fingerprint hypothesis. Yet its global squareclass is nontrivial: the two nonterminal columns of I+A^2 are independent by the triangular genuine-history argument. Thus it would be a concrete false pass. The same implication applies if the prescribed tests are merely square residues including zero, since integer local squares reduce to square residues.

For an odd place the local squareclass group has order 4; at 2 its order is 8. All a_r are positive so the real sign supplies no distinguishing information. Therefore with K distinct odd places, even allowing the place 2 as an extra test, exactness forces 8*4^K>=N. In particular
```
K >= (1/(2 log 4)-o(1)) log B.
```
The total logarithmic conductor is then at least log(K!), since the ordered distinct odd primes grow at least linearly in their index. By Stirling its lower bound is (1/(2 log 4)-o(1)) L log L. No ERH was used in this necessity argument. Together with section 3a this gives existence (using the published ERH proof) and an elementary matching necessity of orders Theta(L) and Theta(L log L) respectively for exact common local-square separation on the entire true sample. It does not make the same claim for a sample restricted **only to prime n** (the false witness rs is composite); nor is a lower bound on new square rows implied.

## 4. Why this deterministic separation is not a low-cost price transfer

The unit/nonunit distinction in the earlier quadratic multiplication proof is crucial. The total log mass of rational primes dividing the raw integer a_n is at most log a_n=O(L). Removing these from (2) still leaves (1/2+o(1)) X of genuinely unit inert places. At every such place the unnormalized multiplication tensor of Q[z]/(z^2-a_n) has exactly its generic price w log 2 by the integral product-algebra decomposition from the quadratic-squareclass note. Its canonical normalized basis has the same unramified invisibility. ERH supplies many local **non-splittings**, not many new rank defects in that tensor.

There is even a common polynomial residue carrier with no row-dependent label: use coefficient-wise CRT to choose one P_X(Z) in Z[Z] having local reduction Z^((ell-1)/2)+1 at each odd ell<=X. Its degree is at most X/2, and its coefficients may be taken positive with log height O(X), since the common modulus has log O(X). At an actual a_n, Euler's criterion says ell divides P_X(a_n) precisely for a nonzero nonresidue modulo ell; square residues including zero give a unit. The single polynomial is the same for every row, but the evaluated log height may be O(X L), and only the nonzero residue version of the mark is read.

More generally, if one introduces a new nonzero integer coefficient c_n divisible by every unit-inert ell in order to convert those quadratic tests into ordinary valuation penalties, its height must obey
```
log |c_n| >= sum_{unit-inert ell} log ell >= X/3
```
on every nonsquare row. This is order (log B)^4 rather than the original O(log B) scalar height. Likewise a nonsingular integer d-by-d matrix having rank deficiency >=r at all these places must have log |det|>=r X/3 (the Smith valuation of the determinant is at least r at each such prime). These are bounds for those specific proposed scalar or determinant carriers; no claim is made about every nonflattening configuration. Collapsing the number of rejected places into a power of one fixed prime would also explicitly insert the square-test outcome and incur an exponent of order X/log X on nonsquare rows. None of these observations is a new independent positive square supply.

**Status.** The same finite set of odd local square tests has zero classification error, using the cited published Dedekind ERH theorem, whose complete external formalization was not independently rebuilt here, and the same-row soft score has exponentially small absolute false mass at fixed lambda. The prior exact algebraic square criterion is unchanged. What remains unproved is an actual lower bound on the common squarefree-row score beyond the finite-terminal ceiling, or an independent legitimate tensor comparison providing one.
