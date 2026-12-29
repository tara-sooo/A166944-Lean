# R86: exact Haar affine-confluence classification, dense genuine inverse basins, and separated true-prime inputs

Paper-level continuation of the audited R83 and R85 local-repair theorems. We classify which affine 2-adic charts admit almost-sure genuine deterministic Collatz confluence; exhibit a genuine, quantitatively dense inverse-basin construction that nevertheless cannot give a uniform chart repair of arbitrary seed pairs; and prove a rare true-prime congruence family with **actual** long separation, not merely absent affine certificates. These results sharpen the distinction between average/local joining and prescribed arithmetic inputs. They do not assert convergence of every positive integer, an implication between the two conjectures, or a new twin-prime endpoint.

Write T(x)=x/2 for x even and (3x+1)/2 for x odd, on Z_2 or on positive integers. Two orbits join if they have any common point, with possibly unequal iteration counts, equivalently if the respective usual nonaccelerated Collatz orbits join. A valid length-n parity word with a odd steps has affine formula (3^a x+S)/2^n, with S a nonnegative integer. The length-n prefix is equivalent to a residue class modulo 2^n; on that class T^n is a rescaled affine Haar bijection. We use the integer-offset return drift and local repair of R83 and the uniform alignment/conditional prime transfer of R85, with the latter's external Dirichlet GRH only in the stated prime AP applications.

## 1. An exact affine chart dichotomy on 2-adic measure

Let u!=0 and r belong to Q_2, and take the affine chart y=u x+r. Give its domain

    Omega={x in Z_2: u x+r in Z_2}

normalized Haar measure, whenever nonempty (it is then a clopen cylinder or all of Z_2 with positive Haar measure). The following is a complete classification:

* If u belongs to 2^Z 3^Z and r belongs to Z[1/2,1/3], then Haar-almost every x in Omega has a finite deterministic **affine** joining certificate for x,y.
* In every other case Haar-almost every x in Omega has no eventual T-orbit intersection with y at all.

Here an affine certificate is a pair of valid deterministic words whose resulting affine expressions agree identically, as opposed to equality at one isolated x. The criterion concerns the actual 3x+1 map; it is not an arbitrary relation chosen on orbit classes.

**Necessity and the nonconfluence assertion.** Fix lengths s,t and both parity words, with odd counts a,a' and constants S,S'. On their common valid domain the equality to be tested is

    (3^a x+S)/2^s=(3^a' (u x+r)+S')/2^t.

If the two affine functions are not identical, its set of solutions contains at most one x in Q_2 (or is empty). Identity requires exactly

    u=2^(t-s) 3^(a-a'),
    r=(2^(t-s) S-S')/3^a'.                                 (1)

These satisfy the two declared arithmetic restrictions. Thus if either restriction fails, the union over the countably many finite word pairs is Haar-null. This establishes almost-sure failure of eventual intersection in that case, not just failure to find a bounded chart. It does not rule out individual coincidences.

**Sufficiency, reduction to odd multiplier.** Suppose u=2^b 3^D, r in Z[1/2,1/3].

If b>=0 then Omega is all Z_2 (otherwise empty), and the first b parity bits of y are determined by r modulo 2^b. Apply their actual T word to y, leaving x unchanged. The new relation is y'=3^(D+a) x+R, where a is that word's odd count and R=(3^a r+S)/2^b belongs to Z[1/2,1/3] intersect Z_2 = Z[1/3].

If b<0, write k=-b. Then Omega is one class modulo 2^k: multiplying by 2^k reduces the constraint on y to a single unit-coefficient congruence for x. Apply the fixed first k T steps of x. This gives x'=(3^a x+S)/2^k, which is Haar under the normalized conditional measure of Omega. Substitution in y gives the odd-slope relation y=3^(D-a) x'+R. Again R belongs to Z[1/3] since both the rational denominator and the required 2-adic integrality are preserved. This offset of one orbit's initial steps does not change eventual orbit equivalence.

It remains to prove the assertion on a relation y=3^D x+R, x Haar, R in Z[1/3]. The paired parity process of R83/R85 applies: the two trajectories are marginally Haar, their difference in powers of 3 in their affine slopes is a mismatch-embedded fair random walk, and the holding-time alignment bound (R85 (3)) gives first alignment D=0 almost surely. One small additional detail is needed if the given R has denominator 3^k and the starting chart has no simultaneous ordinary-integer realization. Wait until the y parity sequence has accumulated at least k odd steps. This is a finite stopping time almost surely, since its parity bits are marginally iid fair. It is also a stopping time of the x parity prefixes, since the affine relation fixes the entire y prefix from the x prefix. Now use the same almost-sure alignment result from its current relation (or use immediate alignment if already D=0). At this alignment the actual synchronous-word formula for the difference is

    c = (3^a' R+S'-S)/2^n,

where a'>=k, so the numerator is an ordinary integer. Since c is also 2-adically integral, it is an ordinary integer. The subsequent x coordinate is Haar conditional on that finite prefix; R83's integer-offset repair/return theorem now gives an almost-sure finite affine merge. This proves sufficiency, including rational offsets with a power of 3 in their denominator; it is not necessary to assume integer compatibility of the original chart.

There is also a quantitative compatible-chart version. For each fixed admissible (u,r), the probability of no certificate by N deterministic steps of both coordinates is O_{u,r}(1/sqrt N), with a harmless constant adjustment for their fixed initial unsynchronized steps. Indeed the denominator-clearing wait above has finite expectation at most 2k in synchronous steps. At that stop the absolute slope exponent and log-size of the offset are bounded by a constant depending on the initial chart plus O(the elapsed steps), by exactly the affine coefficient bounds of R85 (8). The conditional alignment tail, stopped intercept log bound and return-chain duration bound in R85 Sections 1--2 then give the O(1/sqrt N) failure after the wait, uniformly conditional on its current state with a factor bounded by those state parameters. Split off waits longer than N/2 by Markov and average the finite-expectation factor. This proves the quantitative assertion. It only concerns a fixed chart; growing chart constants need uniform state/denominator estimates.

The dichotomy points to a sharp difference between the ordinary-integer question and a Haar theorem. For example x and 5x almost surely have **disjoint deterministic orbits** under Haar measure, because 5 is not a power of 3 in the odd-unit case. Nevertheless the classical positive-integer Collatz conjecture, if true, implies that every positive pair m,5m eventually joins. There is no contradiction: the ordinary positive integers are countable and Haar-null. In contrast the local repair chart x,6x+1 in R83 is compatible, so its overwhelmingly many affine certificates are a much stronger property than merely checking integer samples. This classification does not identify the fate of any individual exceptional positive integer.

### Non-affine charts and finite-time ordinary complexity

The same necessary-affine argument immediately shows Haar-almost-sure nonconfluence for any genuinely non-affine rational function y=P(x)/Q(x) over Q_2, on a measurable positive-measure domain of Z_2 where the denominator is nonzero and y integral. For each fixed pair of words, equality would assert that this function equals an affine function. Clearing denominators gives a nonzero polynomial with finitely many roots. The countable union is Haar-null. No analytic continuation from a positive-measure set of 2-adic orbit joins can make such a non-affine chart a universal deterministic simulation.

There is an actual positive-integer bound for simple incompatible charts, independent of the measure conclusion. Take a fixed positive integer k with k not in 2^Z 3^Z, so the map y=km+r_0 with any fixed ordinary integer r_0 has no affine identity. On each residue m mod 2^R the first R parity words of both integers are fixed. For each pair of times s,t<=R, their equality is a nonidentity affine equation in m, hence has at most one integer solution within that class. Thus the number of actual m in any dyad with an orbit intersection using at most R accelerated steps on each side is at most

    (R+1)^2 2^R.                                           (2)

The same proof, with an extra constant factor equal to the degree, applies to any fixed non-affine integer-coefficient polynomial y=P(m) taking positive values on the dyad, in place of the affine chart: each equality is a nonzero polynomial. Taking R=floor((1-epsilon)log_2 X), the bound is O_epsilon(X^(1-epsilon) L^2), where L=log X. It is o(X) for all integer inputs and o(X/L) for actual prime inputs. Therefore most genuine primes, as well as most integers, in those charts have no deterministic orbit intersection within these logarithmic time windows. No randomness of prime values is used. This is a quantitative distinction between a genuine finite affine repair chart and a chart whose potential integer joins necessarily rely on coincidences beyond such a bounded local test.

## 2. Actual ordinary inverse basins are dense in every 2-adic residue cylinder

This is a separate constructive positive fact, which explains a limitation of using density alone to exclude a particular Collatz component.

Fix any positive integer seed n. Some actual forward iterate q=T^j(n) is coprime to 3: if n is divisible by 3, the even halvings eventually reach an odd positive integer, and its odd step has numerator congruent to 1 mod 3 and hence result coprime to 3. (If n is already coprime to 3, use q=n.) Fix any depth d residue cylinder m=r_w mod 2^d, choose 0<=r_w<2^d, and let w be its actual length-d parity word with a odd steps. Its image is the exact integer progression

    T^d(r_w+2^d j)=s_w+3^a j,
    s_w=(3^a r_w+S_w)/2^d.                                  (3)

When a>=1, s_w is a unit modulo 3: modulo 3 the affine word constant S_w is its last odd addition term, a nonzero power of 2. The numerator 3^a r_w vanishes modulo 3. The case a=0 is unrestricted modulus 1.

The powers of 2 generate the units modulo 3^a. One elementary proof is that 2 has order 2 modulo 3 and v_3(2^2-1)=1, with v_3(2^(2*3^j)-1)=j+1 by expanding the cube at each step. Hence its order modulo 3^a is 2*3^(a-1), the full unit group size. We may therefore select infinitely many exponents b in one arithmetic progression with

    2^b q = s_w mod 3^a.

For all sufficiently large such b, the integer

    m_b=(2^(d+b) q-S_w)/3^a                                (4)

is positive and in the original cylinder (3); its actual valid deterministic word w lands at 2^b q. It then follows ordinary even halvings to q and so belongs to the eventual orbit class of n. If n was originally coprime to 3 and q=n, these m_b actually reach the specified seed itself, not merely a common descendant.

Thus **every positive eventual-orbit class is dense in every 2-adic cylinder**, with infinitely many positive representatives. In particular the actual ordinary inverse basin of seed 1 is dense. If a fixed depth d quantitative representative is desired, choose b>=2d+2 inside the above exponent residue class, increasing by at most its period 2*3^(a-1). Since s_w<2*3^a, this ensures positive inverse j and gives some representative m<=q 2^(C 3^d+C). Once q and the word are fixed, (4) supplies an explicit geometrically spaced inverse sequence.

This is a topological density statement, not a natural-density lower (a cylinder may be represented here only at astronomically large sizes). It explains why the R83 dense-open certificate set cannot independently select a prescribed good basin representative near an arbitrary bad seed: different genuine orbit classes, if they exist, would both be topologically dense in the same 2-adic space. Choosing arithmetic classes to be close in its congruence geometry does not imply actual deterministic joining. Conversely, the earlier fixed-seed inverse fibre entropy bound of R85 concerns a fixed backward depth; it is consistent with the above density at unbounded depths using the even inverse steps.

## 3. Distinct inverse seeds and the obstruction to a fixed chart repair across their dense rays

The preceding construction makes the distinction concrete for two actual seeds q_1,q_2 coprime to 3. Use the same arbitrary depth-d word w for their inverse representatives. Choose exponent solutions b_1,b_2 to their corresponding congruences, and use the same period P=2*3^(a-1) when a>=1 (P=1 if a=0). Then for large k both positive sequences

    m_i(k)=(2^(d+b_i) q_i/3^a) 2^(P k)-S_w/3^a,
                  i=1,2,                                  (5)

are genuinely in the common residue cylinder, and independently reach q_i by their proven inverse words. As k increases, both sequences converge 2-adically to the same rational limit -S_w/3^a. Their exact affine relation, however, has slope

    u=2^(b_2-b_1) q_2/q_1

and the constant term is (1-u)(-S_w/3^a).

If q_2/q_1 does not belong to 2^Z 3^Z, no pair of finite deterministic words can give an identity between these two chart families, by the slope necessity (1). More concretely, for any fixed bound R on both forward word lengths, there are only finitely many possible word pairs, and each of their nonidentity equalities in the parameter 2^(Pk) has at most one solution. Thus all sufficiently large k have no actual join of the two positive orbits within those R steps. This conclusion does not assume that q_1 and q_2 in fact belong to different Collatz components; even if they both converge to 1, their coalescence need not be via any uniformly bounded prescribed words across this common 2-adic inverse limit.

This is an actual inverse-law obstruction, complementary to R84 strict return-word Kraft mass and R85 fixed-depth inverse entropy. It rules out a naive universal finite chart repair between arbitrary dense inverse-seed congruence rays: matching arbitrarily many genuine endpoint low bits still retains the actual seed slope ratio. It does not rule out a variable chart or a number of deterministic steps growing with k, nor does it show that two specified positive seeds fail to join eventually. In particular the density proof (4) cannot be turned into a proof that every ordinary orbit meets the basin of 1 simply by finding arbitrarily close inverse points in it.

## 4. A true-prime congruence family with long actual local-repair separation

We now use the negative-cycle conditional obstruction of R85, together with its improved GRH character-L1 comparison, to obtain a rare *actual prime* population on which not only affine certificates but all early ordinary orbit intersections are absent.

Fix 1/2<alpha<1 and 0<kappa<1. At scale X, L=log X, take a depth d=3k with d comparable to L^alpha, and continuation budget N=floor(kappa log_2 X). Consider the true primes

    P*={X<m<=2X: m prime, m=-1 mod 2^d}.

The modulus is subpower X and reduced, so the actual relative GRH AP count gives

    |P*| ~ (Li(2X)-Li(X))/2^(d-1)
         comparable to X/(L 2^d).                         (6)

This is a genuine subpower-density prime family; its relative ordinary prime mass is of order exp(-c L^alpha), not a fixed inverse-log probability.

On the specified prefix the first d synchronized steps of x=m and y=9m+2 follow the parity words of the negative comparison orbits x=-1 and y=-7. The relation slope exponent is exactly D=2-k: the left has an odd step every time, the right two odd steps per three-cycle. No affine absorption occurred on this prefix, because the two negative cycles are disjoint. R85 (12) therefore bounds the conditional Haar fraction of continuations admitting any affine repair by synchronous time d+N by

    beta_good <= 2 exp(-c d^2/N).                           (7)

The R85 character estimate is valid for this *good* residue union as well as the bad union. Its refined classes are modulo 2^(d+N), inside the fixed base class. Since 2^(2d+N)<=X^(1-epsilon) for some fixed epsilon>0 when X is large, it gives the actual prime relative affine-success upper

    P_{P*}(affine certificate by d+N)
            <= beta_good + O(L^C 2^d sqrt(beta_good 2^N/X)).

The second term is power-small in X. Thus this actual success fraction is O(exp(-c' L^(2alpha-1))). One need not infer any relative error on an individual member of this very thin prime progression.

To upgrade to *ordinary orbit intersection* rather than affine identity, take R=d+N+1 and consider all pairs of word lengths s,t<=R on the original m,6m+1. Their first R parity words are fixed on each continuation class modulo 2^R of the prescribed base cylinder. If the two word functions agree identically, slope comparison forces t=s+1 and hence gives the synchronized affine certificate by s<=d+N, already counted above. Every other pair of affine expressions has at most one isolated equality on this class. There are at most (R+1)^2 pairs and 2^(R-d) continuation classes. Thus the additional number of actual integers, and a fortiori primes in P*, with some nonidentity join by this time is

    O((R+1)^2 2^(R-d))=O(L^2 2^N).

Divide by (6): its actual relative mass is O(L^3 2^(d+N)/X), also power-small. We have proved

    P_{P*}(T^s(m)=T^t(6m+1) for some s,t<=d+N+1)
                   = O(exp(-c'' L^(2alpha-1))).           (8)

In particular an almost-full proportion of this real prime family has no deterministic orbit join within a time window comparable to log X. This is stronger than the R85 negative-cylinder statement about affine certification alone. It emphatically does not show that those actual prime pairs never join; for each fixed X the assertion is only about the specified finite times. The sparse congruence family does not contradict the ordinary prime-density-one repair law.

## 5. What this does and does not contribute to the common theory

The affine-chart classification distinguishes a necessary algebraic invariant (the slope/intercept ring) from a true positive conditional confluence theorem. In the branching prime genealogy, legal intermediate prime supply and the complete terminal multiplicity profile are separate invariants; one must not transfer the Collatz chart theorem to arbitrary prime-child paths. Conversely the actual inverse dense-basin construction shows that arithmetic congruence density by itself has insufficient force even in the original deterministic system. The synchronized positive theorem handles compatible charts on Haar-typical inputs; incompatible charts may agree at isolated integer values and almost surely fail in the 2-adic reference. The actual rare-prime separation (8) is a concrete demonstration of nonuniformity at deep prescribed arithmetic states. It remains compatible with eventual convergence of every positive integer and has no independent implication of an infinite terminal palette in the twin-prime genealogy. The missing pointwise mechanism for a fixed exceptional local repair, or an actual signed positive twin source beyond relative errors, is not supplied by any of these chart or density statements.
