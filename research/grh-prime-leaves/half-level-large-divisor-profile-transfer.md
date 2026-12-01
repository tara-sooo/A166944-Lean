# Lane XXXVI — half-level large-divisor incidence with a full opposite profile, actual composite lower bounds, and the remaining parity coupling

2026-12-02 JST. Continues XXXV at 20bf53c073a3e8dfd162388e28c97695c5e7bbda. The five authorized hypotheses and established Green64 methods remain unchanged. New paper-level results: a relative weighted l1 estimate for actual gap-two pairs, with an arbitrary squarefree large-prime divisor product on one endpoint up to any fixed exponent below 1/2 and the FULL bounded continuous factor-log profile on the other; explicit positive lower bounds for actual composite x semiprime and composite x composite rough pairs; a logarithmic no-overcount cover; a GRH-based centered parity coupling compatible with the marked incidence law at its proved error scale; and an exact abstract half-level profile null relation. No estimate for primality of BOTH residual cofactors, no conditional twin proof, no Lean or independent analytic review.

## 0. Scope and inputs

No fresh web retrieval. Reopened the actual XXXIV and XXXV arguments and active research context. Use these previously verified established sources: Ford Sieve Methods (Spring 2023), https://ford126.web.illinois.edu/sieve2023.pdf , Theorem 3.6(a),(b), pp38–39 (previous page images): fixed-dimensional fundamental lemma with pointwise upper/lower, squarefree coefficients bounded by 1, level D, relative error E(s) << exp(-c s log s) for large s=log D/log z. Take a decreasing envelope E(s), enlarging constants to cover both the ordinary and prime-relative dimension-one sieves. The standard dimension-one condition for local densities 1/p or 1/(p-1) on odd primes follows from Mertens. We use the theorem only for sufficiently large s. GRH uniform Dirichlet character bound for smooth multiplicative colors (34.3), derived in [XXXIV](https://github.com/tara-sooo/A166944-Lean/blob/068a701ce42f3fc801bc0808b6c18a0ea75629f7/research/grh-prime-leaves/relative-one-sided-factor-profile.md) via He–Huang Lemma 2 reciprocal L-function estimate, Borel–Caratheodory, Fourier and Perron. Also (33.7), the GRH Mobius sum on intervals with polynomial-size coprimality restriction. We use neither conjectural EH/GEH nor a strengthened Elliott/Chowla. The positive estimates here use GRH and established sieve/PNT inputs.

Let I=[X,2X), I_2={n:n,n+2 in I}, L=log X, S=2 C2, P=1_prime, z=X^delta (using this exact cutoff instead of (2X)^delta makes no material difference). Define
    R(n)=mu²(n) 1_{P^-(n)>z}, C_R=R-P,
    V(z)=prod_{p<=z}(1-1/p),
    V_P(z)=prod_{2<p<=z}(1-1/(p-1)) = S_z V(z),
    S_z=2 prod_{2<p<=z}(1-1/(p-1)^2) -> S.
All functions restricted to I unless specified. For fixed small delta, P<=R on I. By the ordinary one-dimensional fundamental lemma with a fixed power level,
    R0=sum_I R=(1+O(E(c0/delta))+o_delta(1)) X V(z),
    V(z)~exp(-EulerGamma)/(delta L),                       (36.0)
for some fixed c0>0, e.g. 1/8; remove squared divisors >z at power-small cost. This is a fixed-delta comparison, not an exact asymptotic with E=0 at fixed delta.

## 1. Large squarefree divisor products with a fully colored opposite endpoint

Fix 0<alpha<1/2, 0<beta<1/2-alpha and sufficiently small fixed 0<delta<min(alpha,beta). Let A be the set of squarefree a<=X^alpha with all prime factors >z, including 1. Allow an arbitrary moving family of nonnegative weights 0<=w_a<=1, and set H_w=sum_A w_a/phi_Euler(a). We always have H_w<=H_A<<alpha/delta by the Euler product over z<p<=X^alpha. Let U be a bounded continuous function of the sorted normalized prime-log fractions of a squarefree integer, separately continuous on each factor-count stratum, |U|<=1; put f=R U. The factor-count stratum is part of the test (e.g. select count 1, count 2, count>=2). We also allow piecewise-continuous tests cut by a finite number of fixed coordinate thresholds away from 0 and 1, by the transition argument below. These are fixed profile tests; not arbitrary moving discontinuous functions of prime identities.

For N_a(f)=sum_{n in I_2,a|n} R(n) f(n+2), prove for real nonnegative f
    sum_{a in A} w_a |N_a(f)-V_P(z) sum_I f/phi_Euler(a)|
      << E(beta/delta) V_P(z) H_w sum_I f
          + o_{alpha,beta,delta,U}(X/L²).                  (36.1)
For signed/complex f, replace sum f on the right by sum |f| and absorb a fixed factor by splitting real/imaginary positive/negative parts. The error is uniform in moving w_a. In particular one can choose arbitrary marked products or bounded signs depending on their actual prime identities. The reversed orientation follows with residue -2 instead of 2. This is a relative actual arithmetic law, extending the short-local/one-sided laws to large divisor products nearly as large as sqrt(X). It does NOT assert the full prime factorization on BOTH endpoints is independent.

### Proof for smooth nonnegative finite combinations

First take f nonnegative and a fixed finite linear combination of smooth colored functions from (34.3):
    mu²(m) v^Omega(m) prod_{p|m} phi(log p/L),
where |v|<=1, each phi fixed smooth compactly supported (rescale constants if necessary), and each vanishes on [0,delta/2]. On support m is odd for large X. A bounded finite combination is sufficient, with constants fixed before X.

Put D=X^beta. For a|n, n odd, the sieve for n rough at z uses odd squarefree d<=D supported on primes<=z, so (a,d)=1. Each expanded term is
    sum_{m in I, m-2 in I, m=2 mod ad} f(m).
This is a reduced residue (ad odd); (34.3) and character orthogonality give
    = 1/phi_Euler(ad) sum_{m in I,(m,ad)=1} f(m)
         + O_f(X^(1/2+epsilon)).
Endpoints removed from I cost at most O_f(1) per term. In the principal sum, any prime dividing ad and also an m in the support is >=X^(delta/2). The lost sum in absolute value is O_f(X^(1-delta/2) log X), by the union over prime factors of ad; this bound divided by phi_Euler(ad) is enough. Summing the absolute principal corrections over a,d is power-small since sum_a 1/phi_Euler(a)<<alpha/delta and sum_{d<=D,squarefree}1/phi_Euler(d)<<L^C by an Euler product. All nonprincipal errors sum to
    O_f(X^(1/2+alpha+beta+epsilon))=o(X/L²)
if epsilon is small relative to the fixed slack. Uniform in w_a; no prime weight inside the nonprincipal character bound except f of the ONE endpoint.

Use the dimension-one fundamental lemma with local g(p)=1/(p-1) for odd p<=z. Its upper and lower coefficients lambda_d^+,lambda_d^- satisfy pointwise inequalities for the rough indicator and
    sum_d lambda_d^+ /phi_Euler(d)=(1+O(E(s)))V_P(z),
    sum_d lambda_d^- /phi_Euler(d)=(1+O(E(s)))V_P(z),
where s=beta/delta. Since f>=0, the two expansions bracket the count with the unsigned rough left endpoint. The left squarefree restriction costs o(X/L²) summed over a: exceptional rough n with some p²|n, p>z, are O(X/z+sqrt X), and each has at most tau(n)=X^o(1) marked divisors. These give the displayed weighted l1 error by taking the larger error of the two brackets per a and summing. No uniform moving-form Elliott assumption is used.

### Sharp cutoff and full fixed profiles

For fixed 0<eta<delta/2 choose smooth [0,1]-valued prime-log cutoff functions psi_-,psi_+ with
    psi_-=0 at t<=delta, psi_-=1 at t>=delta+eta (up to t=2);
    psi_+=0 at t<=delta-eta, psi_+=1 at t>=delta (up to t=2).
Take smooth compact extensions past 2. Set g_±=mu² prod psi_±(log p/L). Then g_-<=R<=g_+ on I. Their difference is supported on squarefree m with no prime<=X^(delta-eta) and a prime in [X^(delta-eta),X^(delta+eta)]. Its one-point mass is O_delta(eta X/L)+o_delta(X/L) as eta->0 after X. Indeed pin such a p, write m=p k with k rough at X^(delta-eta); an upper fundamental lemma with a fixed small power level in the interval I/p gives O_delta(X/(p L)). Sum reciprocal p by Mertens, O_delta(eta)+o_delta(1). The same proof bounds transition masses at any fixed prime-log coordinate threshold strictly between 0 and 1, using a possibly smaller fixed sieve exponent for k, whose length is a fixed power of X. This suffices for the sharp semiprime exponent intervals below.

On support g_+ there are at most a fixed number R_max of factors (depending on delta), since each log fraction is >=delta/2. For each fixed count r the products of smooth functions of the individual log fractions span a separating algebra of continuous symmetric functions on the compact sorted profile space, as in XXXIV section4. Include the constant function on [delta/2,2]. The normalized coordinates log p/log m are obtained continuously by dividing log p/L by their sum (sum~1). Extend on the compact support for each r. Stone–Weierstrass gives uniform approximation to any fixed continuous U. Count r can be isolated exactly on support g_± by polynomial interpolation using finitely many distinct v in [0,1], since v^Omega ranges over a finite set of exponents. Multiplying by g_- expresses the approximant as a finite combination of the smooth functions of the previous proof. For U>=0, add a small approximation constant before multiplying by g_- so that the approximant is nonnegative. Its pointwise difference from R U is bounded by a small multiple of g_+ plus g_+-g_-, nonnegative finite combinations to which the proven law applies. For fixed approximation error, apply the smooth law also to these error majorants; their one-point masses are O_delta(eta+approximation_error) X/L. Let approximation_error,eta->0 after X. This gives (36.1) with the same qualitative E(s) constant and an o(X/L²) remainder; no growth rate of the approximation constants is required. Sharp coordinate thresholds are handled by continuous upper/lower transitions and the one-point band estimate just proved. All signed versions follow by linearity and absolute errors. This step does not authorize arbitrary moving profile tests.

## 2. Genuine lower bounds for composite x semiprime and composite x composite

Let fixed delta<u<v<1/2 and
    f_{u,v}(m)=R(m) 1_{Omega(m)=2, X^u<P^-(m)<=X^v}.
This is a count stratum with fixed coordinate thresholds (log p/L rather than log p/log m differs by O(1/L), harmless by the transition estimate). These integers are genuine squarefree semiprimes, both prime factors >z, smaller prime q in that band. PNT on the other prime, uniformly >=X^(1-v), then Mertens partial summation give
    sum_I f_{u,v} = (J(u,v)+o(1)) X/L,
    J(u,v)=integral_u^v dt/[t(1-t)]
          = log(v(1-u)/(u(1-v))).                         (36.2)
In detail, for fixed q the prime interval [X/q,2X/q) is above q for large X because v<1/2, so the representation is unique. Its count is (1+o(1)) X/[q log(X/q)] uniformly. Reciprocal prime sums converge on the fixed exponent interval by PNT/Mertens. This uses no prime-pair asymptotic.

As one explicit genuine three-prime-plus-rough-cofactor count, choose fixed 1/3<u0<v0<=alpha (e.g. u0=7/20,v0=2/5,alpha=2/5,beta=1/20) and delta sufficiently small. Take w_a=1 on primes p in [X^u0,X^v0], zero otherwise. Then H_w=log(v0/u0)+o(1). Every marked pair is a solution
    q b - p k = 2,
with p prime and n=p k squarefree z-rough, q,b distinct primes and n+2=q b as in (36.2). Since u0>1/3, n<=2X can contain at most two such p. Thus the actual number of DISTINCT pairs with at least one such p and the opposite specified semiprime is at least
    (1-O(E(s))) [S exp(-EulerGamma)/(2 delta)]
         log(v0/u0) J(u,v) X/L² + o(X/L²).                (36.3)
This is positive for small enough fixed delta. It does not require the cofactor k to be prime, and therefore is not a semiprime x semiprime lower bound.

More generally the logarithmic fractional cover avoids all multiplicity losses without using primality of k. Define
    J_alpha(n)=1/log(2X) sum_{z<p<=X^alpha,p|n} log p.
On R, 0<=J_alpha<=1, because the sum of logs of distinct prime divisors is <=log n. At primes in I J_alpha=0. Hence the exact pointwise inequality R J_alpha <= C_R. Choose w_p=log p/log(2X) for primes z<p<=X^alpha and zero otherwise. Mertens partial summation yields
    H_w = alpha-delta+o(1).
Apply (36.1) to any nonnegative fixed profile test f<=R:
    sum_{I_2} C_R(n) f(n+2)
      >= (1-O(E(s))) (alpha-delta) V_P(z) sum_I f
          + o(X/L²).                                    (36.4)
This is an actual simultaneous arithmetic lower bound, not a statement about an artificial model. In particular f=f_{u,v} gives positive coefficient (1-O(E(s))) S exp(-EulerGamma)(alpha-delta)J(u,v)/delta; f=C_R gives
    C_rough(X)=sum C_R(n) C_R(n+2)
      >= (1-O(E(s))) (alpha-delta) V_P(z)(R0-sum P)
         + o(X/L²).                                     (36.5)
The last count is the composite-only residual in XXXV. It is of order X/L² for fixed delta, with coefficient of order delta^-2 as delta tends to zero (after X).

Quantitative test against proof threshold: write r_delta=exp(-EulerGamma)/delta. From (36.0) and the prime-relative fundamental lemma,
    N00=(S r_delta²[1+O(E(c/delta))]+o_delta(1)) X/L²,
    M10,M01=(S r_delta[1+O(E(c/delta))]+o_delta(1)) X/L²,
where N00=sum RR', M10=sum PR', M01=sum RP'. The required lower bound to prove T>0 at the twin scale is N00-M10-M01+c X/L². The leading guaranteed coefficient of (36.5) divided by that baseline tends to alpha as delta->0, with alpha<1/2. Thus this particular logarithmic cover is insufficient to exceed the threshold even taking alpha arbitrarily close to 1/2 BEFORE delta. It is not an upper bound on C_rough or a theorem excluding all fractional covers. (36.3) for fixed u,v instead gives order delta^-1 coefficient, still smaller than the delta^-2 baseline. No positive twin lower follows.

## 3. Centered rough parity remains compatible with the proved marked laws

This is a quantitative obstruction to concluding from (36.1) alone, stronger than a local small-factor recoupling. Use actual one-point rough arithmetic. Let g(n)=-lambda(n) on R, so g(p)=1 on primes. For all a in A, the GRH one-variable signed marked sum satisfies
    |sum_{I,a|n} R(n) g(n)|
       << [E(gamma/delta)+o_delta(1)] X V(z)/a,           (36.6)
uniformly, where gamma=(1-alpha)/2 > beta. To see this write n=a k, Y=X/a>=X^(1-alpha), and use
    R(n)g(n)=-mu(n)1_{P^-(n)>z}
      = -mu(a)mu(k)1_{(a,k)=1}1_{P^-(k)>z}.
Apply the ordinary dimension-one sieve in k with D'=X^gamma, coefficients lambda_d^±. The absolute error when replacing the rough indicator by its upper polynomial, in this signed sum, is bounded by the UNSIGNED sum of the nonnegative gap lambda^+-lambda^- over k. It is O(E(gamma/delta)Y V(z)+D'), since count of multiples of d in I/a is Y/d+O(1). The restriction (a,k)=1 can be dropped in this gap bound. In the signed expanded sum, for squarefree d and d|k, write k=d l; if (d,a)>1 the term vanishes, otherwise mu(k)=mu(d)mu(l)1_{(d,l)=1}. GRH (33.7), with coprimality a d, bounds the sum by O(X^epsilon sqrt(Y/d)) uniformly in d. Sum d<=D' to get O(X^epsilon sqrt(Y D')). Both rounding and this error are o(Y V(z)) uniformly a<=X^alpha, since alpha+gamma<1. This proves (36.6). It includes a=1. No assumption about a two-point Mobius sum.

The unsigned marked count also satisfies uniformly
    A_a=sum_{I,a|n} R(n)
         =(1+O(E(gamma/delta))+o_delta(1)) X V(z)/a.      (36.7)
Use the same sieve in k and remove k with a prime factor of a (all such primes >z), or with square p²|k, p>z. The losses are O_delta(Y/z+sqrt Y+1): a has at most alpha/delta factors, each contributing at most Y/z+1. Uniformly negligible compared to Y V(z).

For sufficiently small delta, (36.0),(36.6) give R0 >> X/(delta L), total g=o_delta-small relative to R0, and each sign class has size close to R0/2. The positive sign class contains all primes but also >> R0 odd-factor composites. Center g exactly while retaining prime values: if sum_R g>=0 reduce every positive COMPOSITE g value by sum_R g divided by the number of positive composites; if negative reduce the absolute negative values by |sum_R g| divided by the negative class size. Define h on R by this adjustment. For large X it obeys
    |h|<=1, h(p)=1, sum_R h=0,
    |h-g| << E(gamma/delta)+o_delta(1)
uniformly. By (36.6),(36.7) the same signed marked sum bound holds for h.

Define a NONARITHMETIC synthetic pair measure on independent actual rough integers n,m in I:
    mathcal M_X(U,W)=(S/X) sum_{n,m in I} R(n)R(m)
                             (1-h(n)h(m)) U(n)W(m).
It is nonnegative, exactly zero on all prime-prime pairs, and has the exact same one-point marginals as the independent rough product measure (because sum_R h=0). For EVERY bounded test f=R U on the right (even moving or discontinuous), and arbitrary a in A, the difference from the independent marked expectation is bounded by
    |mathcal M_X(1_{a|n},U) - (S/X) A_a sum_I f|
      <= (S/X)|sum_{I,a|n} R h| sum_I |f|
      << [E(gamma/delta)+o_delta(1)] S V(z)/a sum_I |f|.
Since a has only factors >z, phi_Euler(a)=a(1+O_delta(1/z)); also V_P(z)=S_z V(z) and S_z->S. By (36.7), its principal comparison to V_P(z) sum f/phi_Euler(a) has the same E(gamma/delta) relative envelope. Summing against w_a gives the same qualitative error envelope as (36.1), since gamma>beta and the fundamental lemma envelope can be chosen decreasing, with an absolute constant enlarged. The uniform o(1) terms times V_P H_A sum_R are o_delta(X/L²). The reverse is identical. Thus these relative incidence comparisons, even in both directions and with the actual one-point arithmetic profiles, are compatible with zero twin mass at their proved accuracy. The constructed measure does not obey m=n+2, does not give an alternative coherent multiplicative world, and is NOT a countermodel to the five hypotheses. It says no proof follows just from the leading product laws with this type of error bound and positivity, without further arithmetic information.

## 4. Exact abstract half-level null relation (no asymptotic claims)

An additional algebraic example explains the overlap issue. On normalized prime-log partitions let the mark transform M_alpha list every submultiset of factors whose log fractions sum <=alpha, including the empty mark. Choose three distinct x,y,w strictly between 0 and 1/2, sum1, e.g. .31,.33,.36. Any two sum>1/2. For alpha=1/2:
    2 M_alpha((1)) + M_alpha((x,y,w))
      - M_alpha((x,1-x)) - M_alpha((y,1-y))
      - M_alpha((w,1-w)) = 0.
This holds entrywise: empty mark has coefficient 2+1-3=0, the three singleton marks occur once on either side, and no larger nonempty marks are visible. It holds also for any smaller cutoff by restriction. Let A be probability 2/3 on (1) and 1/3 on the triple, B uniform on the three semiprime profiles. They have identical mark incidence, but A has prime mass 2/3 and B has none. The two joint distributions ((A+B)/2) tensor ((A+B)/2) and (A tensor B+B tensor A)/2 have identical full one-point marginals and identical mark-on-one-side/full-profile-on-the-other tests in BOTH orientations; the latter has no prime-prime mass. This is an exact finite factor-profile example, not the actual arithmetic one-point measure (the quantitative actual-marginal version is section3).

Generalization (pure combinatorics): take r>=3 distinct labeled atoms with positive logs summing1, all <1/2. For every set partition pi coalesce the atoms in each block to a single factor of that summed log. Assign signed coefficient mu_Pi(pi)=prod_{B in pi} (-1)^(|B|-1)(|B|-1)!, the partition-lattice Mobius coefficient from the discrete partition. For any selected marked block list of total log<=1/2, the unmarked complement contains >=2 original atoms, since no atom weighs >=1/2. The sum over all partitions of that complement of the same coefficient is zero (it equals the sum of signs of permutations on >=2 letters by their cycle partitions). Hence the total signed mark measure is identically zero, even keeping labels of marked blocks; forgetting labels preserves the identity. The coarsest prime profile has nonzero coefficient (-1)^(r-1)(r-1)!. This gives a family of invisible perturbations for such abstract half-level marks. It is not a construction of actual integer pairs.

## 5. Where the proof still needs new arithmetic

The actual relation q b - p k=2 is used in section1 through the reduced congruence q b=2 mod p and through the simultaneous rough sieve. We have a quantitative lower bound with p,q,b prime and k rough, and conditional marked-divisor incidence for arbitrary full opposite profile. This does not certify k prime; multiplying the nonprincipal GRH estimate by an arbitrary k-dependent coefficient would not be valid. To use Green64, a comparison retaining both actual residual labels on this polynomial-rough cell is still needed: (30.6) has a special many-factor source weight, not the semiprime source f_{u,v}. The synthetic parity coupling shows why extending the first-order marked laws alone at the same error scale is not enough. Candidate next targets: a genuinely two-sided residual-core correlation conditioned on actual divisor products; a prime-producing Type II comparison that distinguishes residual parity; or an exact arithmetic exchange using a factorization past the half-level rather than merely additional divisor incidences below it. No use of unapproved conjectures; no completed twin proof.

## 6. Finite audit and persistence

[large-divisor-profile-audit.mjs](https://github.com/tara-sooo/A166944-Lean/blob/3dcd77f322fba1369641e097a2e17abcd77fe233/research/grh-prime-leaves/large-divisor-profile-audit.mjs), commit 3dcd77f322fba1369641e097a2e17abcd77fe233, blob 8b64e1b9a9b858ac33318a51804e7a62ee0a53cf, exact remote readback. Executed in chat ECMAScript, not Node/Lean. First attempted finite cutoff z=13 at X=20k had insufficient positive composite parity mass for exact centering (finite parameters not in the asymptotic regime); final audit uses z=7 and all checks pass. n<=620002, slabs X=20k,80k,300k, mark A=floor(X^.4). 147316 signed divisor/complement checks, 85254 CRT equivalences, 26855 actual log-cover pointwise checks,67 full marked reindex checks of count/parity/prime/semiprime and centered one-point values,27 exact BigInt synthetic nonnegative cell and row-marginal checks,4 exact balanced triple half-mark null tests. Three finite log-cover inequalities for rough composite x composite and composite x semiprime. No asymptotic inference from these small values. No Lean files modified. Only research/min-grh-prime-leaves changed; no independent analytic review or literature-priority claim.
