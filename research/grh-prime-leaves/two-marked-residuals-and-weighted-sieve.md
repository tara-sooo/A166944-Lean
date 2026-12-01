# Lane XXXVII — two actual divisor marks, residual parity and prime laws beyond half-level, and a bounded-factor lower bound

2026-12-02 JST. Continues XXXVI at ad6cd049a69a1904d03888016294602cc8d029a0. The five authorized assumptions and established Green64 methods remain unchanged. New paper-level results: actual TWO-marked incidence to a sum of exponents close to 1; GRH weighted l1 cancellation of ONE residual Liouville sign in a larger asymmetric exponent region; actual prime-residual transfer retaining arbitrary joint marked-product labels, including one mark above sqrt(X); and an explicit weighted linear-sieve lower bound for pairs with one endpoint a squarefree product of 2–4 primes and the other exactly two primes, with specified disjoint small-prime bands. No double-residual signed cancellation or simultaneous primality of the two residuals. No twin-prime proof, Lean verification, or independent analytic review.

## 0. Inputs and scope

I=[X,2X), I_2={n:n,n+2 in I}, L=log X, P=1_prime, S=2 C2. For fixed small delta>0, z=X^delta, R(n)=mu²(n)1_{P^-(n)>z}, C_R=R-P. Set
    V(z)=prod_{p<=z}(1-1/p),
    V_P(z)=prod_{2<p<=z}(1-1/(p-1))=S_z V(z),
    V_2(z)=(1/2)prod_{2<p<=z}(1-2/p)=S_z V(z)^2,
    S_z=2 prod_{2<p<=z}(1-1/(p-1)^2)->S.
Use the previously verified dimension1 and dimension2 fundamental lemma (Ford, Sieve Methods Spring 2023, Theorem 3.6(a),(b), pp38–39, https://ford126.web.illinois.edu/sieve2023.pdf), with a decreasing envelope E(s)<<exp(-c s log s) for sufficiently large s, bounded squarefree upper/lower coefficients and relative main error O(E(s)). Use GRH Möbius sum with polynomial coprimality restriction and progression modulus (33.7), as proved in XXXIII, and standard Dirichlet GRH prime AP with error O(sqrt(Y) log² X) for prime counts in subintervals of [1,Y], polynomial conductor (log-power enlargement harmless). No strengthened Elliott or Chowla quantifier.

For section 4, rechecked primary expository sources in this turn after the research preflight:
- Kevin Ford, The linear sieve, https://ford126.web.illinois.edu/Sieve_methods_notes_part6.pdf , actual page images printed p.1 (7.3), p.3 Theorem LS, PDF indices 0 and 2 (also pages 2 and 4 inspected). Theorem LS gives upper/lower with F(log D/log z), f(log D/log z), uniform error O_A(loglog D/(log D)^(.25)) in the bracket under dimension condition (Omega_1), plus sum |r_d|, for 2<=z<=D. Formula (7.3): F(s)=2 exp(EulerGamma)/s for 0<s<=3, f(s)=2 exp(EulerGamma) log(s-1)/s for 2<=s<=4.
- Terence Tao, 254A Supplement 5 (2015), https://terrytao.wordpress.com/2015/01/29/254a-supplement-5-the-linear-sieve-and-chens-theorem-optional/ , exact HTML equations (10),(11), Theorem 2, (12),(13), lines 67–86. Use the established theorem, not the incomplete proof in the blog (the 2020 correction points to Friedlander–Iwaniec Chapter 11). The ranges below satisfy s>1 even for the upper sieve. Dimension1 densities are 1/(p-1) on selected odd primes, with finitely many deletions; Mertens gives uniform (Omega_1). No use of Chen's theorem as an implication of a double-prime estimate. New estimates in this note are derivations from these inputs and GRH, not external theorem-priority claims.

Fix exponents alpha,beta,gamma>0 with alpha,beta<1 and delta sufficiently small compared with them. Let A,B be squarefree z-rough products a<=X^alpha,b<=X^beta (include 1). We restrict pairs to gcd(a,b)=1: all marks odd and any common factor would divide 2, so incompatible cells have no actual mass. Arbitrary possibly moving joint weights 0<=w_{ab}<=1 are allowed, not necessarily separable. All fixed exponent inequalities below have strict slack before choosing X. Write
    H_w=sum_{a,b compatible} w_{ab}/(ab).
The one-list reciprocal sums are O_{alpha,beta,delta}(1) by the Euler product over z<p<=X^alpha or X^beta; indeed O(alpha/delta+1), O(beta/delta+1). Thus H_w is bounded for fixed delta. All l1 estimates have an absolute power-small or o(X/L²) remainder summed over all marks; they are not relative pointwise estimates in every cell after the large-square exclusions.

## 1. Full two-marked uncolored incidence below total level 1

Define
    N_ab=sum_{n in I_2, a|n,b|n+2} R(n) R(n+2).
If alpha+beta+gamma<1, then
    sum_{a,b compatible} w_ab |N_ab - X V_2(z)/(ab)|
        << E(gamma/delta) X V_2(z) H_w + o_fixed(X/L²).   (37.1)
In particular both marks may be large and their total product as large as X^(1-epsilon) with fixed slack for the sieve. This is an actual simultaneous divisor-incidence law, not a statement of full factorization independence.

Proof: prescribe n odd, n=0 mod a,n=-2 mod b. The CRT gives one class modulo 2ab. Each odd prime <=z excludes two distinct residues of n; none divides ab. On this progression the dimension2 fundamental lemma at D=X^gamma has density 2/p at odd p<=z. Count each squarefree sieve modulus d with at most 2^omega(d) classes modulo 2abd. The main term for each compatible cell is X/(2ab) times prod_{2<p<=z}(1-2/p), with relative error O(E(gamma/delta)); the O(1) endpoint shift from I_2 causes only a smaller error. The rounding remainders sum over all cells to
    << X^(alpha+beta) sum_{d<=D} 2^omega(d)
    << X^(alpha+beta+gamma) log(2D)=o(X/L²).
This first counts both endpoints rough, not necessarily squarefree. A square-divisible rough endpoint has p² dividing n or n+2 for some p>z. The total such exceptional integers is O(X/z+sqrt X) by summing over p. Each n belongs to at most tau(n)tau(n+2)=X^o(1) mark cells. Thus imposing squarefreeness costs o(X/L²) in the total l1 error. The same argument handles any interval endpoints clipped by O(1). This proves (37.1).

## 2. GRH cancellation of one residual parity, retaining BOTH actual marks

On compatible cells write n=a k, n+2=b l, and define
    U_ab=sum_{n in I_2,a|n,b|n+2} R(n) R(n+2) lambda(n/a),
    W_ab=sum_{n in I_2,a|n,b|n+2} R(n) R(n+2) lambda((n+2)/b).
These residual signs, not signs attached just to the removed products, detect the factors left after division. If
    alpha/2+beta+gamma<1/2,                               (37.2)
then under GRH
    sum_{a,b compatible} w_ab |U_ab|
         << E(gamma/delta) X V_2(z) H_w + o_fixed(X/L²).  (37.3)
The reverse residual W_ab has the corresponding condition alpha+beta/2+gamma<1/2. In particular a signed-side mark can be past sqrt(X), e.g. alpha=.7,beta=.05,gamma=.05; the remaining residual on that side has size about X/a. For cancellation in both orientations at once impose BOTH inequalities. This is NOT cancellation of the product of the two residual signs.

Proof of (37.3). First remove squarefreeness at the right endpoint only, at total cost o(X/L²) as in section1. Keep the left exactly: for squarefree a,
    Q(a k) lambda(k)=mu(k)1_{(a,k)=1}.
On a cell k odd, a k=-2 mod b, use the same dimension2 sieve in the n variable for the two roughness conditions. Let S^+,S^- denote its upper and lower sieve polynomials. For the bounded signed weight mu(k)1_{(a,k)=1}, replacement of the exact rough indicator by S^+ has absolute error bounded by the UNSIGNED sum of S^+-S^- over the full compatible progression. By the fundamental lemma and CRT this error summed against w is
    << E(gamma/delta) X V_2(z) H_w
          + X^(alpha+beta+gamma+o(1)).
The latter is power-small, since (37.2) implies alpha+beta+gamma<.5+alpha/2<1.

Expand S^+ in squarefree d<=D, odd primes<=z, coefficients bounded by1. On the condition d|n(n+2), split d=d1 d2 into the pair of disjoint factors d1|n,d2|n+2 (unique for a given n because gcd(n,n+2)=1 on odd n). Since (a,d)=1 this is d1|k. Write k=d1 t. Then
    mu(k)1_{(a,k)=1}=mu(d1) mu(t)1_{(t,a d1)=1}.
The constraints are t odd and a d1 t=-2 mod b d2. They give one residue class modulo 2 b d2, because (a d1,b d2)=1. The length/upper size of the t interval is O(X/(a d1)). The GRH Möbius progression estimate (33.7) gives
    <<_epsilon X^epsilon sqrt(X/(a d1))
for the sum of mu(t) with that coprimality and residue, uniformly in all marks and sieve terms. No second shifted multiplicative function is present in this inner sum. Sum over a,b and the at most 2^omega(d) splits, discarding the d1^-1/2 saving:
    << X^(1/2+epsilon) X^(alpha/2) X^beta D log(2D).
By (37.2) this is a power smaller than X, so proves (37.3). Reversing n and n+2 changes the residue constant from -2 to 2 and exchanges alpha,beta.

For clarity, if U,W are both controlled, define the still unestimated
    Z_ab=sum_{I_2,a|n,b|n+2} R(n)R(n+2)lambda(n/a)lambda((n+2)/b).
The exact four sign cell counts are
    N_ab^{sigma,tau}=(N_ab+sigma U_ab+tau W_ab+sigma tau Z_ab)/4,
    sigma,tau in {-1,+1}.                               (37.4)
This follows by expanding the two indicators. Thus the double marked one-residual marginals now follow from (37.1),(37.3), but not the double signed entry. Substituting a bounded coefficient lambda((a d1 t+2)/b) inside the GRH Möbius estimate would invalidate the argument. Even exactly balanced marginal signs admit perfect negative coupling. Ordinary fixed-form Chowla/Elliott do not supply the required quantitative moving-modulus, rare-scale estimate here.

## 3. Actual prime on the opposite residual, with arbitrary joint mark labels

For each compatible a,b choose ANY interval J_ab contained in [(X+2)/b,2X/b) intersected with (z,infty); endpoints can depend on the actual marks, not just their sizes. Let Q_ab=#{q in J_ab:q prime}. Define
    Pi_ab= #{q prime in J_ab:
             b q squarefree, n=b q-2 in I_2, a|n, R(n)=1}.
The right endpoint is b times a genuine prime. If
    alpha+beta/2+gamma<1/2,                               (37.5)
then under GRH
    sum_{a,b compatible} w_ab
       |Pi_ab - V_P(z) Q_ab/phi_Euler(a)|
       << E(gamma/delta) V_P(z)
                      sum_{a,b compatible} w_ab Q_ab/phi_Euler(a)
          + o_fixed(X/L²).                              (37.6)
This law permits arbitrary joint selection of marked prime identities, and one cofactor product b can exceed sqrt(X), e.g. alpha=.05,beta=.7,gamma=.05. It differs from (36.1): it keeps the actual right marked product, the actual prime residual and a possibly mark-dependent interval. For example impose q>P^+(b) by choosing the interval accordingly; on squarefree integers this makes b the unique product left after deleting the largest prime factor. Arbitrary colors of such b are allowed, rather than only fixed continuous log-factor colors. With beta>.5, this includes factorizations whose uniquely selected b lies past half-level.

Proof: omit squarefreeness conditions temporarily. For q prime>z, b squarefree z-rough, n odd, the roughness of n uses odd squarefree d<=D supported on primes<=z. Since (b,ad)=1, the congruence is
    b q=2 mod ad,
a reduced residue. GRH prime AP in J_ab gives count
    Q_ab/phi_Euler(ad)+O(sqrt(X/b) log^C X),
uniformly in a,b,d and in the interval. The comparison to the exact Q_ab rather than the integral costs the same GRH error (q dividing the modulus does not enter the reduced residue). The dimension1 sieve density is 1/(p-1) at odd primes <=z, and its upper and lower main terms are (1+O(E(gamma/delta))) V_P(z). Positivity of the prime count permits the pointwise bracketing. Summing the absolute AP errors over a,b,d gives
    << X^(1/2+alpha+beta/2+gamma+o(1))=o(X/L²)
by (37.5). Each excluded square-divisible rough n or bq is a large-square exception as before, and each integer pair appears at most tau(n)tau(n+2) times. Its total cost is o(X/L²). This gives (37.6), even if q|b is not excluded by the choice of J. The total displayed main term is O_fixed(X/L²), since Q_ab<<_beta X/(b L), sum_a 1/phi(a),sum_b 1/b bounded for fixed delta, and V_P(z)<<_delta1/L. The exact prime q can thus be retained with genuine relative accuracy after arbitrary joint weighting. Reversed orientation has alpha,beta exchanged and sign of 2 reversed. This is still NOT a signed residual on the opposite side simultaneously with q prime.

## 4. New actual lower bound with a uniformly bounded residual factor count

We now use the SAME two-marked prime-residual congruence method, but the sharp linear sieve instead of a fundamental-lemma asymptotic. This gives a positive numerical margin at a much higher rough cutoff on the LEFT residual.

Choose fixed constants
    a0=1/200=.005, a1=1/100=.01,
    b0=3/200=.015, b1=1/50=.02,
    theta=47/100=.47, h=1/8, j=1/3.
Use actual primes p in (X^a0,X^a1], b in (X^b0,X^b1]; the bands are disjoint. Put z1=X^h, y=X^j, D=X^theta. For each p,b let the sequence on integers k consist of the nonnegative indicator of
    X<=p k<2X-2, (p k+2)/b=q prime.
All q are >X^(.98) eventually, so b is the unique smaller prime factor of bq. Let J_b=[(X+2)/b,2X/b) and Q_b=#{q prime in J_b}. The total main scale for this sequence is Y_pb=Q_b/(p-1).

For odd squarefree d coprime to p b, d|k iff
    b q=2 mod p d.
GRH therefore gives
    # sequence elements divisible by d =
       Y_pb/phi_Euler(d) + O(sqrt(X/b) log^C X).
This is exactly the linear sieve input with multiplicative density g(r)=1/(r-1) at odd r not p,b (delete 2,p,b). The k in the sequence are odd automatically, and b cannot divide k because b|pk+2 and b odd. The excluded p may divide k; this is a square exception handled below. The sieve product for each p,b is
    V_pb(z1)=prod_{2<r<z1, r not p,b}(1-1/(r-1))
            =(8 S exp(-EulerGamma)+o(1))/L
uniformly (Mertens; the deleted primes both tend to infinity).

Let S_pb(z1) count sequence elements with no prime <z1 outside {2,p,b} dividing k. For r prime in [z1,y), let S_pb,r(z1) count the same with r|k. The weighted sum is
    W_pb = S_pb(z1) - sum_{z1<=r<y} (1-log r/log y) S_pb,r(z1).    (37.7)
Use lower linear sieve for S_pb at level D, s0=theta/h=3.76. Use upper linear sieve for S_pb,r at level D/r, s_r=(theta-log r/L)/h in [1.0933...,2.76], hence entirely in the verified 1<s<=3 formula range. Its main scale is Y_pb/(r-1), same V_pb(z1); r>=z1 and coprime to sieve moduli d. The two sieve functions, denoted f_lin,F_lin, give
    sum_{p,b} W_pb >= [c_theta+o(1)] sum_{p,b}Y_pb V_pb(z1)
                     + o(X/L²),                         (37.8)
where
    c_theta=f_lin(theta/h)
             - integral_h^j (1-t/j) F_lin((theta-t)/h) dt/t.

Here all sieve theorem error constants are uniform: the dimension1 condition for g(p)=1/(p-1) follows from Mertens, the exclusions only decrease its upper product, and the s ranges lie in fixed compact intervals. The relative o(1) terms of the linear sieve summed over r cost O(1) times Y_pb V_pb, because sum_{z1<=r<y}1/(r-1)=O(1). The absolute GRH errors across both expansions, including r d<=D, sum to
    << X^(1/2+a1+b1/2+theta+o(1))=X^(.99+o(1)).
Indeed for fixed p,b, the sum over d<=D is O(D), and over r,d with r d<=D is O(D log D); sum b^-1/2<=O(X^(b1/2)), sum p<=X^a1. This is o(X/L²). No EH or prime-pair estimate. Mertens partial summation on the fixed exponent interval [h,j] gives the integral. Endpoints chosen < versus <= at z1,y are harmless: their single-prime harmonic contribution tends to zero.

The constant is explicitly positive. Using the checked formula ranges,
    c_theta = (2 exp(EulerGamma) h)
       [log(theta/h-1)/theta - I_theta],
    I_theta=integral_h^j (1-3t)/(t(theta-t)) dt
           = log(j/h)/theta
                +(3-1/theta) log((theta-j)/(theta-h)).
Numerical values (finite audit):
    f_lin(3.76)=0.961808171044...
    upper integral=0.569535269474...
    c_theta=0.392272901570... >0.35.                       (37.9)
For a positivity proof without numerical quadrature, theta=.47,h=.125,j=1/3 gives
    log(theta/h-1)=log(2.76)>1,
    log(j/h)=log(8/3)<1,
    3-1/theta>0,
    log((theta-j)/(theta-h))<0.
Thus log(theta/h-1)/theta - I_theta>0 directly (the log inequalities follow from 8/3<e<2.76, e.g. elementary series bounds). The decimal margin is descriptive, not needed for existence. The evaluated integral also checked by midpoint quadrature.

Remove exceptions from the weighted sum: if p|k, then p²|n=p k, with p>X^a0. If k has any other square factor, it must come from a prime >=z1 because the sequence was sifted and b,2 do not divide k. The total number of such n is O(X^(1-a0)+sqrt X+X^(1-h)), even summing over p, and the mark multiplicity is <=tau(n)tau(n+2)=X^o(1). Each weight in (37.7) is bounded in absolute value by 1+omega(k)=O(L). The exceptional total is o(X/L²). Thereafter k is squarefree, all its factors >=z1, and p does not divide k.

The weight at a surviving k is
    1-sum_{r|k,z1<=r<y}(1-log r/log y)
        <= 1-omega(k)+log k/log y,
since replacing negative terms at r>=y by zero can only increase the sum being subtracted. If omega(k)>=4, log k<= (1-a0)L+log2 and log y=L/3, so this weight is <= -3a0+o(1)<0. It is always <=1. Thus a positive lower bound for the total weight yields a lower bound for the number of distinct pairs with 1<=Omega(k)<=3. The lower bound Omega>=1 holds since k~X/p>1. The small marked prime p is UNIQUE on n after the exclusions (all other factors >=z1); b is unique on n+2 because q>X^(.98). Hence the counts across p,b do not double count such integer pairs.

Compute the main scale:
    sum_p 1/(p-1) -> log(a1/a0)=log2,
    sum_b Q_b = (J(b0,b1)+o(1)) X/L,
    J(b0,b1)=integral_b0^b1 dt/[t(1-t)]
             =log(b1(1-b0)/(b0(1-b1))).
The last formula follows from uniform PNT in the prime q interval and harmonic prime sums for b. Thus (37.8) proves under GRH
    # {n in I_2:
        n=p k squarefree, p prime in (X^a0,X^a1],
        all factors of k>=X^(1/8), 1<=Omega(k)<=3;
        n+2=b q, b prime in (X^b0,X^b1], q prime}
        >= (K+o(1)) X/L²,                                (37.10)
where
    K=8 S exp(-EulerGamma) c_theta log2 J(b0,b1)>0.
Using the numerical S=1.32032363169... gives K≈0.4720965655. The theorem is the positive exact expression, not an estimate of actual density or a novel-literature claim. It counts genuine actual squarefree integers with 2–4 factors on the left and exactly two on the right; both marks are polynomially large, and the left residual factor count is now uniformly capped by 3. This is stronger than merely requiring its least prime factor >X^delta for arbitrarily small delta. It does not show which of the three possibilities Omega(k)=1,2,3 gives the lower bound. In particular a 2x2 lower bound cannot be extracted by dropping the 3x2 and 4x2 cases.

## 5. Connection to the remaining proof

For any fixed delta<a0, (37.10) supplies a concrete positive subfamily of C_rough=sum C_R C_R'. For the small-delta twin criterion (XXXV) the required bound is N00-M10-M01+c X/L², whose leading size is S exp(-2 EulerGamma)/delta² times X/L² as delta->0. The single subfamily with constant K does not beat it; it is not additive to earlier lower covers unless overlaps are removed. The more general two-mark laws (37.1),(37.3),(37.6) identify actual residual sign/prime statistics in asymmetric regions beyond half-level, but cannot be combined as if a one-signed residual estimate still held after imposing primality or a nonprincipal phase on the other residual. The positive weighted sieve does not distinguish the remaining 1,2,3-factor cases, and a new estimate in that direction is required. The genuinely double residual Z_ab in (37.4), and especially a mixed signed-residual × prime-residual estimate, are now concrete targets, not generic first-order mark refinements. The double-residual gate at polynomial rough cutoff still needs relative precision, which is not provided by fixed-function, fixed-affine ordinary Elliott or Chowla. No use of EP on rare gap-two populations, no new Jacobsthal consequence, and no new conjectures. No conditional twin proof.

## 6. Finite audit and persistence

[two-residual-sieve-audit.mjs](https://github.com/tara-sooo/A166944-Lean/blob/6a1ffab6d1cdd867bd6dbd12b4e919fd235e5f99/research/grh-prime-leaves/two-residual-sieve-audit.mjs), commit 6a1ffab6d1cdd867bd6dbd12b4e919fd235e5f99, blob ae09a1eb457dec99729ff244e04208f85d0d15ee; exact readback. Run node research/grh-prime-leaves/two-residual-sieve-audit.mjs. Actual execution in chat ECMAScript (not Node/Lean): n<=320002, three slabs 10k,40k,150k and toy marks/sieve factors, 165 exact signed expansion equalities, 530028 split CRT checks, 1320 actual prime-residual CRT equalities, 23019 squarefree rough residual parity identity checks; 1960 synthetic normalized log partitions satisfying sum<=.995, including460 with at least4 factors, all Richert exclusion inequalities passed. Evaluated f, upper integral, positive margin and K; midpoint quadrature with200000 points agrees with exact elementary integral to <1e-9. Toy finite marks are NOT the asymptotic exponent bands. These are algebra/constant tests, not checks of analytic asymptotics, GRH or Lean. Only research/min-grh-prime-leaves changed. No independent analytic proof review or novelty claim.
