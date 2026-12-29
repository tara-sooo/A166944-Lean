# A fixed translation can collapse the relaxed-Collatz distance on genuine prime-root populations

Let the underlying undirected relaxed graph have moves U(n)=3n+1, D(n)=n/2 when even, B(n)=2n, and V(n)=(n-1)/3 when its value is a positive integer. Distances and paths in this note are in the graph on positive integers. When extending an affine formula to a negative or zero integer for the proof, no such extension is called a legal positive path.

## 1. Two local germs that cannot meet uniformly quickly

Suppose h>=1 and p=-1 mod 6^h. Given words w,v of length <=h legally followed from p,p+2 respectively, write their real affine formulas as (a_w x+b_w)/c_w and (a_v x+b_v)/c_v. All coefficients have absolute value <=4^h by the row-sum bound for the four elementary matrices.

Every prefix formula has denominator dividing 6^h. Hence a word legal from p evaluates to an integer at -1 at every prefix; the second word likewise evaluates integrally from +1. This follows because the respective starting points differ by p+1 divisible by 6^h and the rational slopes have denominators dividing 6^h. From a negative integer each of the four affine steps, whenever integral, stays negative. From a nonnegative integer each integral step stays nonnegative; V cannot produce a negative integer there. Consequently F_w(-1)<0<=F_v(1).

If the two rational slopes agree, F_w(p)=F_v(p+2) would now force F_w(-1)=F_v(1), an impossibility. Otherwise the difference of the two slopes after clearing denominators is a nonzero integer. Equality of the two outputs gives

    p(a_w c_v-a_v c_w)=2 a_v c_w+b_v c_w-b_w c_v,

so p<=4*16^h. We have proved that if p>4*16^h, the two legal radius-h balls of p and p+2 are disjoint. Reversibility in this undirected graph gives dist(p,p+2)>2h. This excludes every possible pair of words in the menu, not just ordinary deterministic trajectories.

For h>=4 one also has p=-1 mod 16, so p+9=16k+8 and p+11=16k+10. Under the usual accelerated ordinary map T (even half, odd (3n+1)/2), their fourth iterates both equal 3k+2. The explicit ordinary vertex lists are

    16k+8, 8k+4, 4k+2, 2k+1, 3k+2;
    16k+10, 8k+5, 12k+8, 6k+4, 3k+2.

Each list uses just one odd step, so each is five forward elementary relaxed moves (one U and four D). Therefore the same pair translated by the *fixed* +9 always has undirected distance <=10. Nothing about (p+2)'s primality was used.

## 2. Unconditional natural Chen mass on a moving residue progression

Fix A>0, L=log X, and h=floor(A log L). Take M=6^h and p=-1 mod M, so M<=L^(A log 6), and both target residues -1 and 1 are units modulo M. Theorem 1.3 of P. Lewulis, "Chen primes in arithmetic progressions", arXiv:1601.02873v4 (https://arxiv.org/html/1601.02873v4), is explicitly uniform on this polylogarithmic range. It gives, in the half-slab [X/2,X-2], at least

    c_A X/[phi_2(M) L^2]                                      (1)

genuine primes p with p+2 either prime or a product of two actual primes >=X^(1/8). Here phi_2 is the author's two-root factor, phi_2(6^h)=6^h/6. To pass from the theorem's log weights remove O(sqrt(X)log^2 X) from all proper prime powers and divide by L; square neighbors can likewise be removed for O(sqrt X) roots. These losses are negligible uniformly in this fixed logarithmic range. Especially, (1) is on the genuine Chen population, not a positive count of arbitrary integers in the congruence class.

On every retained row the unshifted separation is >2h, while after translation by 9 the distance is <=10. This neither selects the true twin rows from the semiprime rows nor supplies a new positive mass at any specified predecessor profile. If twin primes are finite all these rows eventually have the composite alternative. The generic almost-everywhere early repair results at a sufficiently small positive multiple of log X do not give a uniform bounded repair or contradict the present substantial log-scale families.

## 3. Logarithmic delay with genuine prime roots and two prescribed large prime tags, without a hard roughness claim

There is a simple sparse polynomial-height strengthening which uses only Linnik's theorem on the least prime in a reduced arithmetic progression (as already employed in R83). Put D0=6^j, choose two distinct primes q1 in [D0,2D0] and q2 in [3D0,4D0], and solve the compatible reduced classes

    p=-1 mod D0,        p=-2 mod q1 q2.

The CRT class is a unit modulo D0 q1 q2. Linnik supplies a true prime p <=C(D0 q1 q2)^K <=C' D0^(3K), for some absolute fixed exponent K; enlarge K>1 if needed. For D0 large p+2 must be a positive multiple of q1 q2, hence p>=D0^2-2. Take h=floor(j/2); then p>4*16^h, h is bounded below by a positive constant times log p, and both q_i are >=p^c for a fixed c>0. The preceding section 1 gives dist(p,p+2) >> log p and dist(p+9,p+11)<=10. The round-115 elementary contraction gives the matching O(log p) upper, so these unshifted distances really have order log p.

This construction yields polynomially many distinct actual prime roots on an unbounded sequence of dyads, not only one prime after each change of D0. Vary q1,q2 over their true prime dyads. There are >>D0^2/(log D0)^2 choices. A single p supplied here has at most O_K(1) prime factors of p+2 >=D0, by the upper height bound, hence it accounts for at most O_K(1) of these choices. The roots lie in O_K(log D0) dyads up to C'D0^(3K), all of comparable logarithmic scale because p>=D0^2-2. In one such dyad [X,2X] there are >>D0^2/(log D0)^3 >> X^c distinct roots, for a smaller absolute c>0. No classical least-prime result is being applied to an unknown pair of prime values: only a single genuine prime root is required in each selected class. The neighbor is genuinely composite and has two macroscopic prime factors, but its other factors may be small; neither an X^(1/8)-rough condition nor an upper bound on their total number was proved by this step.

## 4. Conditional full marked polynomial-delay controls

One may retain a genuinely hard roughness cutoff and a bounded total degree at a stronger external cost. Use the R107 paper "Genuine composite-neighbor controls with a prescribed least prime and at most four occurrences", its exact predecessor d and pad a, its q in [X^(1/8),X^(1/8+delta)], and its definitions H_(d,a), M_a, epsilon, theta_d, rho, C_R zeta. Let h=floor(kappa log X), with kappa>0 sufficiently small, and M=6^h. Replace R107's fixed base class p=11 mod12 by p=-1 mod M. For h>=2 this implies the old class. Every selected d,a,q and every nontrivial ordinary sieve index is coprime to 6; unselected primes 2,3 were already excluded from the local masks. Consequently this changes the positive reference by exactly phi(12)/phi(M), and nothing at the other primes. The GRH bound for one genuine prime progression at each divisor index still has absolute error O(sqrt X L^C), since the full modulus remains polynomial and only the one specified reduced CRT class is used. Thus the same per-cell sum of absolute errors O(sqrt(X) D X^(C_R zeta+rho+o(1))) is power-small on the new relative reference provided that the earlier strict margin is strengthened to

    delta+theta_d+C_R zeta+2rho+kappa log 6 < epsilon.

Also choose kappa small enough that the raw square/square-of-q deletions O(X/q^2+sqrt(X/q)) in the R107 count are negligible on the new per-cell reference. This is possible by the original strict square-deletion margin; for instance require theta_d+rho+kappa log 6<1/8-epsilon0. The fixed scalar Richert margin and the conditional vector sieve do not otherwise change. Finally choose kappa so 2 kappa log 4<1 for the word obstruction; equivalently kappa log 16<1.

For each fixed admissible d,a and actual least q this gives, under the independently specified external Dirichlet GRH, at least

    c X H_(d,a) / [phi(M) phi(q) L^2]

actual prime roots in the progression; their neighbors p+2 are squarefree, have exactly 2, 3, or 4 genuine factors all at least X^(1/8), and retain the specified least q, exact d,a and original weights. For fixed a the q,d are unique per root, so summation retains the corresponding positive weighted scale c X M_a/[phi(M)L^2] on the full q band. Every one of these real rows has an unshifted distance of order log X, collapsed to <=10 by the same fixed +9. None of the general signs for the unresolved prime-neighbor alternative can be inferred. This conditional strong marked statement must not be substituted for the unconditional two other populations above.

The number-theoretic counting inputs here are paper-level. The Lean kernel in the main R115 paper concerns the undirected graph upper, not these arithmetic-progression lower bounds. We have not proved that any of these residue classes supplies a new true twin endpoint or that ordinary Collatz trajectories converge for all positive integers.
