# Collective first/second tensor energy on the genuine 2/3-neighbor population

This is a new positive matrix estimate and a collective quantitative **P1/P2 residual readout** on precisely the genuine R110 least-child population. It does not assume that either residual-prime or residual-semiprime alternative has positive mass separately. The positive R110 theorem supplies the same actual p,q records and their near-full q lower count. The new arithmetic ingredient is the upper for collisions of **different residual prime labels across different genuine prime parents of the same prescribed q**, using four distinct affine prime forms after fixing short Collatz words. The second tensor has an independently proved uniform singular-value lower on *all* records, and the first bounded spectral energy (even after a short Collatz observation and centering) selects the actual P1 mass with a controlled relative error. A lower of the first energy independently of that mass is still missing. This is not a proof of twin-prime infinitude.

Input: R110, hard-cutoff-prescribed-least-prime-with-only-two-or-three-neighbor-factors.md (unconditional BFI/ordinary sieve result in its stated range). We use ordinary four-linear-form upper sifting in polynomial-length intervals, as in the existing R86/R105 arithmetic bounds, with uniform fixed-form singular correction. No extra lower for simultaneous prime forms or Dirichlet GRH is used in the new bounds.

## 1. The actual residual matrices and their collective ranks

Take x/2<p<=x-2, and genuine prime q in the R110 band

    x^(.12500)<q<=x^(.12501),   z=x^(.12502),   Y=x/q.

Let R_q be the ACTUAL set of prime roots furnished by the predicate in R110:

    p+2=q n,  q n squarefree, P^-(n)>=z,  1<=Omega(n)<=2.

By that theorem, for all q outside inverse-log-exceptional harmonic mass (each fixed precision), M=|R_q|>=c Y/L² with L=log x. This is the real whole set satisfying the predicate, not a synthetic subset with independently sampled prime residuals. We have Y/2<n<=Y (up to the harmless fixed endpoint shift). Let M1 and M2 be the true respective numbers with n prime and n a product of two distinct primes. Thus M1+M2=M. No positivity of either M1 or M2 is assumed.

Let H_q be ordinary counting l2 on the involved genuine residual prime labels, and the column space be l2(R_q). Define the literal residual log-share matrix

    A_q e_p = sum_{r|n} (log r/log n) e_r.                       (1)

This is the exact original true P-child column with its prescribed least q coordinate removed, the remaining entries renormalized by their true total log share. Multiplicities are one on this R110 squarefree population. All columns have sum one. It is an actual prime-factor incidence matrix, not a draw from a law independent of p.

For a P1 column its single residual prime n lies above Y/2, and different p give distinct n because p+2=q n with this same q. These columns are orthonormal singleton rows. For a P2 column n=r s, both true prime labels satisfy r,s<=Y/z. Thus every P1 row is disjoint from every P2 row at large x. Both residual weights in a P2 column are >=eta0 for a fixed eta0>0 (for example .12), since r,s>=z and log n<=log Y<.875 L. Let V_q be the number of residual vertices in the P2 graph; it is at most Y/z<=x^(.74998). The P2 columns correspond to the genuine simple unordered edges {r,s} of that graph, with no repeated edge, since different p have different residual products. Their weights are the ordinary signless incidence matrix multiplied on the rows by log r and on the columns by 1/log n. Accordingly their rank is

    rank(A_q restricted to P2 columns) = V_q - b_q,

where b_q is the number of bipartite connected components of the graph, including its vertices only when incident to an edge. Indeed the left kernel of the ordinary signless incidence consists of functions whose endpoint values sum to zero. Each connected bipartite component allows precisely one alternating constant, and each component with an odd cycle forces zero. The positive row and column scalings are invertible. Thus

    rank A_q = M1+V_q-b_q,      0<=rank A_q-M1<=Y/z.            (2)

This is a collective incidence-rank property of the true population, not just a formula for one residual's indicator.

Now take the actual columnwise second tensor

    B_q e_p = (A_q e_p) tensor (A_q e_p).                        (3)

It has a **private coordinate for every record**. For P1 it is (n,n), with coefficient one, disjoint from every P2 support. For P2 choose one ordered off-diagonal pair (r,s); it is present in no other column, since r s determines n and hence p. Its coefficient is at least eta0². Orthogonal projection onto those M private coordinates therefore gives a diagonal column matrix up to permutation, with minimum diagonal >=eta0². Hence on the full true column space,

    B_q^* B_q >= eta0^4 I_M,     rank B_q=M.                    (4)

This is a strictly positive higher-tensor energy bound independent of which residual alternative is present. One may also center the columns in their true uniform root law: multiplying on the right by I-u u^*, u=M^-1/2 (1,...,1), gives the same lower on the M-1-dimensional zero-sum column space. No unknown root moment is in its hypothesis.

The rank gap in (2)-(4) approximates the true M2 count up to Y/z. Since M>=c Y/L² on the genuine near-full q family, this additive ambiguity is negligible relative to the provided root mass. But (4) is not itself a lower on rank A_q at scale M: a general signless edge incidence can have many more columns than vertices even while its columnwise second tensor has full rank. The arithmetic upper below makes this separation stable under an actual short Collatz observation as well.

## 2. Different residual PRIME labels from the same q almost never coalesce at a short Collatz observation

Use the actual accelerated integer map T from R105, and C_{h,t}e_v=e_{T^h(v+t)}, with fixed 0<=t<=15 and integer 0<=h<= (log L)/(2 log 4). We only need its action on actual residual labels. By the true elementary word growth, for a P1 residual prime n>Y/2,

    T^h(n+t) >= (Y/2) 2^-h,

whereas for a P2 factor r<=Y/z,

    T^h(r+t)+1 <= (3/2)^h (Y/z+t+1).

Their image height ranges are disjoint for large x: z is a fixed positive power of x while 3^h is a log power. Thus real P1 and P2 image-row supports do not mix. P2 image dimension is still at most Y/z. We next give an **unconditional arithmetic upper** for the number of collisions among actual distinct P1 residual prime labels n,n' in this same q population.

We can in fact bound every asynchronous collision T^i(n+t)=T^j(n'+t') with 0<=i,j<=h and 0<=t,t'<=15, not just the synchronous one defining the matrix. The true finite word formulas after clearing the two denominators give

    n'=(a n+b)/d,  a=2^j 3^u, d=2^i 3^v,
    0<=u<=i, 0<=v<=j, |b|<=C 6^h,

with O(4^h) word-pair and fixed-menu choices in total, since (sum_{i<=h}2^i)^2<=4^{h+1}. For distinct genuine primes n,n'>3, b cannot be zero: then a n=d n' with a,d supported on 2,3 would force n=n'. This excludes the coincident/homogeneous line for *all* the allowed times, including unequal lengths. Integrality of n' gives a single residue of n mod d/gcd(a,d), or an incompatible relation; use that single literal affine progression. The true P1 records also require p=q n−2 and p'=q n'−2 genuine primes. For a fixed compatible word pair this is a four-linear-form primality condition on the one free integer along the progression:

    n,        (a n+b)/d,        q n−2,        q(a n+b)/d−2.     (5)

These four forms have **distinct rational roots**. In the n coordinate their roots are

    0,          -b/a,          2/q,          (2d−q b)/(q a).

The equalities involving 0 or -b/a and either prime parent would require q to divide 2a or 2d (integers supported on 2 and 3), impossible. Equality of the two parent roots would give q b=2(d−a); since b!=0, a,d<=6^h and q>2·6^h for large x, this too is impossible. The remaining equalities are excluded by b!=0 or by the nonzero translate 2. This is why one can use a genuine dimension-four upper sieve here. The corresponding integer linear forms after restriction to the compatible progression have the same distinct rational roots. A form identically zero modulo a small prime makes the all-prime population empty apart from values equal to that fixed prime, impossible at these polynomial heights.

Use the ordinary four-form upper sieve on its true interval of length O(Y/(d/gcd(a,d))) (or enlarge to O(Y)). It is polynomial-long with fixed margin because d<=6^h is a log power. The integer coefficients after the indicated residue substitution, and the product Xi of their nonzero leading coefficients and pair determinants, have log size O(L) uniformly in these word choices, the two times and t,t'. Away from the prime divisors of Xi there are four distinct forbidden roots. The singular factors cost at most H^C (H=log L) uniformly: the reciprocal sum of factors of Xi below L is O(log log L), and there are O(L/log L) factors above L, costing O(1/log L). Omit primes <=4 and all Xi primes for this positive upper; fixed small prime costs are harmless. To make the elementary sieve uniform, write T0 for the genuine free progression length, choose a small fixed power R=T0^epsilon and Z=T0^(epsilon/20) below every tested prime height. In the positive Selberg square diagonal product with local forbidden density nu(l)/l, nu(l)<=4, the expected log of its squarefree index is sum_{l<=Z} (nu(l)/l)log l<=4 log Z+O(1)<(log R)/2. Markov retains a fixed fraction of the full reciprocal product on divisor indices <=R. The ordinary Selberg square CRT rounding is O(R^4 L^C), as in R105; the fixed dimension and the coefficient bounds suffice, and epsilon may be chosen small because T0 is polynomial-long. This is negligible versus T0/L^4. The good-prime main product is O(L^-4 H^C) by Mertens and the preceding Xi bound. Thus the standard fixed-dimensional positive Selberg upper gives, uniformly for one such actual word pair, count

                      << Y L^-4 (loglog x)^C.                (6)

No prime-pair lower or conjectural independence is required. Summing the O(4^h) word-pair/menu choices, all the stated distinct actual residual-prime (including asynchronous) collisions are consequently bounded; in particular

    # {p!=p' in true P1 subset of R_q :
              T^h(n(p)+t)=T^h(n(p')+t)}
               << 4^h Y L^-4 (loglog x)^C
               <= Y L^(-7/2) (loglog x)^C.                   (7)

The bound is uniform in the actual q band, including q outside its near-full positive count assertion; it is an absolute upper for the actual P1 subpopulation. In particular, on that near-full family (7) is o(M). Fixed h=4 and any of the sixteen original translations have the sharper O(Y L^-4 (loglog x)^C). Notice that R105 short parent/child separation alone would not give (7): these are different prime parents of the same q, with their residual label collisions. The factor q has truly been kept in the two extra primality conditions.

## 3. A bounded true spectral-energy comparison with power/log relative ambiguity

Define the first-level observed Gram and a bounded eigenvalue-energy functional by

    G_q(h,t) = (C_{h,t} A_q)^* (C_{h,t} A_q),
    S_q(h,t) = 2 Tr[G_q(h,t) (I+G_q(h,t))^-1].                (8)

These finite positive semidefinite matrices operate on the genuine record columns. We use the bounded increasing function f(lambda)=2lambda/(1+lambda) rather than an unbounded high Schatten moment: a genuine P2 shared-row graph may have large degrees, so its high eigenvalues should not overwhelm the desired first-level count. Equation (8) is an actual Gram-energy calculation on all the same records, with no individual residual-primality predicate inserted into it.

The P1 and P2 image-row blocks are disjoint by the height argument in §2. A P1 collision fiber of size m has Gram equal to the m by m all-ones matrix, hence its contribution to (8) is exactly 2m/(1+m); for a singleton this is one. The loss from replacing m by this contribution is m(m-1)/(1+m), between 0 and m-1, paid by the number of distinct collision pairs in that fiber. The entire P2 Gram contributes between zero and twice its rank, at most 2Y/z. Therefore

    |S_q(h,t)-M1| <= 2Y/z + O(4^h Y L^-4 (loglog x)^C).       (9)

On the actual near-full q family with M>=c Y/L² this gives the quantitative fraction estimator

    S_q(h,t)/M = M1/M +
          O(L²/z + 4^h L^-2 (loglog x)^C)
         = M1/M+o(1).                                       (10)

In particular it is stable through the prescribed fixed four-step Collatz map, even though its image observation is generally many-to-one. There is no terminal count input in the collision or rank errors of (9). Setting h=0,t=0 gives the even sharper O(Y/z) ambiguity of the unobserved collective matrix. The signless incidence formula (2) explains that bound directly.

For a genuine centered comparison replace A_q on the right by A_q H where H=I-u u^*, u=M^-1/2(1,...,1), and compute the same (8). Its Gram is the codimension-one compression of G_q(h,t), with one zero eigenvalue appended. Eigenvalue interlacing and the monotone function f in [0,2] show that the total trace energy changes by at most 2. For example, if the nonzero ambient eigenvalues are ordered, each compressed eigenvalue lies between successive ambient ones, so summing the monotone inequalities telescopes. Thus (9)-(10) remain valid for the true root-centered residual-column covariance energy. This does not identify the different scalar additive-history covariance of R55 with this matrix; it is its own genuine collective comparison.

At the same time (4) supplies a positive second-level energy on precisely these same columns:

    Tr[B_q^*B_q (I+B_q^*B_q)^-1] >=
                      (eta0^4/(1+eta0^4)) M.                 (11)

After root centering the right side may be replaced by the same constant times (M-1). This is an independent large lower by R110, even if the first-level energy in (8) is small. It is not valid to infer a comparable lower for (8) from (11); the rank collapse from a true graph's private edge coordinates to its much smaller shared vertex coordinates is exactly the missing step. Conversely, if the first energy on some positive R110 subcohort were small, (9) would show that almost all its genuine residuals are P2; if it exceeded a fixed positive fraction of M, (9) would give actual P1 residuals in its correct near-full-q natural scale. Neither sign comparison has been independently established. The true P1 case here makes p+2 a product of two primes (q and n), not a twin pair.

## 4. Limits and relation to the desired next arithmetic comparison

The unconditional high tensor bound (4),(11) is a concrete positive energy on the very near-full-q prime records of R110. The first-level comparisons (2),(9) and the actual different-parent collision estimate (7) distinguish its two residual alternatives at a power/log-relative precision, uniformly without knowing which alternative dominates. They use collective ranks and bounded spectral energies, not simply a scalar recoding of the known P1/P2 indicator or a synthetic prime-factor model. They also locate the exact loss: a potentially huge collection of true distinct edges on a smaller set of residual prime vertices has private second coordinates but can share all first coordinates. No new lower on that shared first-level energy follows just from the positive high tensor. In particular we do not claim a one-sided signed inequality proving a positive P1 fraction, exact three-factor fracture, or new twin primes.

Everything here remains on the actual R110 root q and actual genuine prime children. It is a finite-matrix/ordinary upper-sieve argument, not an assertion of a general high-conductor signed comparison, a new proof of the R110 positive theorem, or a new Lean verification.

