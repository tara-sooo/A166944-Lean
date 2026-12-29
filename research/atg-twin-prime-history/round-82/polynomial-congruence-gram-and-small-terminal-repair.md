# Round 82: actual polynomial-congruence Gram and exact small-terminal repair

The preceding R82 note preserved all root congruences up to c log X by moving actual terminal atoms within a single simultaneous residue class. Here we obtain an actual well-conditioned polynomial-size congruence dictionary on a true rough **nonterminal** population, using uniform GRH and compatible prime sieves. This permits exact repair of a sufficiently small set of actual terminal atoms while preserving *all* root congruences up to a fixed power of X, without requiring their huge common lcm. For the full possible natural-frequency terminal population the construction gives a signed L2 correction, not necessarily a nonnegative reweighting. Both conclusions are exact controls on the specified statistics, not a result about the actual unweighted prime law.

All prime AP estimates below use the published Dirichlet GRH. Standard positive upper/lower combinatorial sieve weights with fixed margin and uniform dimension-one or dimension-two local densities can be used; the positivity comparisons are on real integer/prime populations.

## 1. The correct local dictionary

Fix one sign e in {+1,-1}; restrict roots to p=e mod 6 in the dyad (X,2X]. Let L=log X. Choose small constants kappa, eta, delta, gamma, Delta>0 in this order of required inequalities:

    0<kappa<eta<gamma,
    5 kappa+delta<1/2,
    5 kappa+Delta<1.

Choose gamma and Delta fixed with Delta/gamma sufficiently large for a dimension-two upper fundamental lemma. Choose delta fixed less than 1/2, eta sufficiently small so delta/eta has the required dimension-one upper/lower sieve margin and the comparison below gives a nonterminal Gram lower, and kappa positive sufficiently smaller than eta. Write D=X^kappa, Z=X^eta, Z_E=X^gamma.

At a prime q>3 and a positive exponent a, define the allowed residues modulo q^a by excluding p=0 and p=2e modulo q; there are q^{a-1}(q-2) such states. At 2 and 3 restrict to the given sign class and take its actual lifts. Use uniform measure on each allowed finite set. Its projection to the lower exponent has equal fibres, so the function spaces form a nested filtration. Choose a real orthonormal basis of the subspace of exact conductor q^a, orthogonal to the pullback of the lower level (the trivial local space has constant basis 1). Extend each function of exact positive conductor by zero on the disallowed residues at that prime. For product conductors d<=D, take all tensor products of these local exact-conductor basis functions, together with the global constant. Denote the resulting family by psi_j, j<=N. It has

    N <= sum_{d<=D} phi(d) <= O(D^2),

and spans every residue indicator modulo every d<=D when restricted to roots satisfying the allowed local states. More precisely any indicator of an allowed class expands in the tensor filtration for that d; forbidden classes are identically zero on this population. The use of orthonormal functions on the allowed set, rather than plain Dirichlet characters on the unit set, matters because we must treat the excluded predecessor root exactly.

Each local exact basis has sum of squared evaluations equal to its dimension at every allowed residue: it is the diagonal of the complete local reproducing kernel minus that of the lower-level kernel, both diagonal constants by the equal fibres. Multiplying over a conductor and summing gives

    sum_{j<=N} |psi_j(p)|^2 = N                            (1)

at any p having all allowed states. Also individual |psi_j|<=sqrt(D) everywhere by its normalized finite-array norm. For a finite real coefficient vector c put f(p)=sum c_j psi_j(p).

## 2. True rough-root Gram from a prime-variable sieve

Let U be the actual true primes p in this dyad and sign for which D(p)=p-2e has no prime divisor <=Z. These primes satisfy every allowed state of the dictionary (all its primes <=D<Z). Terminal primes of this sign form a subset E of U for large X. Define the actual matrices

    G_U=sum_{p in U} v(p)v(p)^T,  v(p)=(psi_j(p))_j.

We show the uniform quadratic bounds

    c_0 X/(eta L^2) ||c||^2 <= sum_{p in U}|f(p)|^2
          <= C_0 X/(eta L^2) ||c||^2.                      (2)

Here c_0,C_0 can be chosen independent of sufficiently small eta, after choosing a fixed sieve accuracy.

Apply upper/lower dimension-one sieve weights at level X^delta to the prime-variable condition that p-2e avoids primes <=Z. These are pointwise inequalities for the rough indicator, so multiplication by the nonnegative |f(p)|^2 is legitimate. The prime population already excludes p=0 mod q; the local survival test for each q>3 is to remove one of its q-1 unit residues. At any pair of basis entries psi_i,psi_j let Q=lcm(d_i,d_j)<=D^2 be their actual joint modulus. If a sieve divisor s has a prime shared with Q, the tested forbidden predecessor root makes the product basis entry zero, since that prime is in at least one exact-conductor support. The 2 and 3 tests are automatic on the selected sign and are omitted.

For coprime s,Q the reduced prime AP counts are given by GRH, and the principal local integration factors. On every prime of Q the relevant basis is integrated over its allowed set with the survivor factor (q-2)/(q-1) relative to the prime-unit reference (the sign-prime factors are included in the initial sign count). Therefore the **model matrix is diagonal for each sieve monomial**: if two tensor bases differ in exact conductor or their local index, at some prime their allowed inner product is zero, including the case that just one basis is constant. On the diagonal the factor from Q equals V(Q)=product_{q|Q,q>3}(1-1/(q-1)). The rest of that entry is the scalar sieve main omitting Q primes. The standard uniform fundamental lemma applies with these finitely or variably omitted primes (local density zero at them), so the total diagonal is, between fixed relative bounds, the common main

    [Li(2X)-Li(X)]/2 * product_{3<q<=Z}(1-1/(q-1))
                        asy X/(eta L^2).

This use of actual allowed-set orthogonality is what avoids multiplying a scalar relative sieve error by the polynomial number of basis columns.

The remaining GRH error for each Gram entry is at most X^(1/2+delta+3 kappa+o(1)): sum over s<=X^delta, over at most Q<=D^2 residue values, with pointwise product of the two basis functions <=D and the uniform prime AP error sqrt(X) polylog X. The usual combinatorial sieve coefficients of absolute value <=1 suffice (a fixed divisor-factor bound also costs only X^o(1)). The spectral norm of the entry error matrix is at most N times this error, <=X^(1/2+delta+5 kappa+o(1))=o(X/L^2). This proves (2) with genuine prime sums, not a schematic CRT model.

## 3. Remove the actual terminal population in the Gram norm

The true terminal subset E satisfies both p and p-2e prime. Therefore, as nonnegative tests on the sign-class integer population, its indicator is at most the dimension-two upper sieve for the two forms p,p-2e avoiding primes <=Z_E. Use level X^Delta with the fixed ratio Delta/gamma chosen for a uniform upper bound. Repeat the same Gram computation now on the integer residue reference. On Q, the allowed-set survivor fraction for q>3 is (q-2)/q; every pin shared with Q still annihilates the basis product, and orthogonality still gives a diagonal model. The uniform dimension-two upper fundamental lemma produces a model diagonal at most a fixed constant times

    X * product_{3<q<=Z_E}(1-2/q) << X/L^2,

where the constant depends on fixed gamma but not eta. On the actual sign-class integers, a CRT root count error is at most 2^omega(s) per residue, and the same Q residue and basis-envelope costs plus the level yield an entry error <=X^(Delta+3 kappa+o(1)). Thus the whole matrix error is <=X^(Delta+5 kappa+o(1))=o(X/L^2). We have proved on the actual terminals

    G_E=sum_{p in E} v(p)v(p)^T <= C_E X/L^2 I.            (3)

Here and below matrix inequalities are PSD order. Crucially C_E is independent of the smaller rough cutoff exponent eta and the dictionary exponent kappa as long as the fixed margins hold.

Take eta sufficiently small compared with c_0/C_E. Then the nonterminal reservoir U0=U minus E has true Gram

    G=sum_{p in U0} v(p)v(p)^T = G_U-G_E,
    c_1 X/(eta L^2) I <= G <= C_1 X/(eta L^2) I.           (4)

This is a genuine well-conditioned full low-congruence dictionary on actual nonterminal prime labels. It permits high-dimensional residue variations without inserting artificial labels.

## 4. An exact repair vector preserving all congruence counts up to D

Let F be any subset of actual terminals E. Put b=sum_{t in F}v(t). On the genuine nonterminal reservoir define the real correction

    x_p=v(p)^T G^(-1)b,  p in U0.

Equation (4) makes the inverse well-defined. By construction

    sum_{p in U0} x_p v(p)=b.                             (5)

Thus deleting the unit weight of every t in F and adding x_p to the original unit weight at p in U0 preserves **exactly** every basis-function count and hence every root congruence marginal modulo all d<=D, including the total count. Both affected groups are sign-matched predecessor-rough at the fixed power Z, exceeding every previous admissible marker cutoff. Consequently every marked-incidence comparison of the preceding rounds is exactly unchanged, including all history/profile tests within the marked incidences.

There are quantitative bounds. From (3), Cauchy gives ||b||^2<=|F| C_E X/L^2. Consequently

    sum_{p in U0} x_p^2=b^T G^(-1)b <= C eta |F|,          (6)
    max |x_p| <= C eta sqrt(N) L sqrt(|F|/X).              (7)

In particular, whenever |F|<=X^(1-2 kappa-epsilon0) for any fixed epsilon0>0, (7) is o(1), since N=O(X^(2 kappa)). Thus the repaired measure is a nonnegative bounded reweighting (weights zero at removed terminal roots, 1+o(1) on U0, 1 elsewhere) on the true prime-label universe. It changes the selected terminal atoms but preserves all polynomial-low-level congruence marginals and all mandatory-marker incidences exactly. A singleton terminal can always be removed in this sense. The same repair removes every terminal in any dyad where the actual terminal count has the specified power-sparse bound.

Without the stated smallness of F, (6) is a useful signed L2 correction but does not imply x_p>=-1 individually. We do not infer a nonnegative repair of the whole natural-frequency terminal population at polynomial modulus level from (6). The linear-logarithmic-modulus result in the companion R82 note uses a different classwise injection and does remove the whole terminal population nonnegatively at that smaller level.

## 5. Scope

This supplies an exact actual-prime information control stronger than abstract CRT-state rank: the nonterminal reservoir itself spans all the polynomial-level residue data with a quantitative Gram lower, even after terminal deletion in the Gram. It does not preserve arbitrary high-history statistics on the unmarked roots, the original special #011 full slot-profile weighting, or the fact that true roots initially have individually unit weights. It cannot turn the weighted reallocation argument into a counterexample to the unweighted twin conjecture. The principal high-conductor signed comparison of the actual original operator, or new terminal forcing beyond those marker/low-congruence measurements, remains unresolved.
