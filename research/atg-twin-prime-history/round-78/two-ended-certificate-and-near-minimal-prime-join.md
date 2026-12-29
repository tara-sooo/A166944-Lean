# Round 78: two-ended certificates and the cost of an actual near-minimal prime join

## 1. What the two relaxed Collatz proofs provide

Sources supplied by the owner:

* Price repository, [paper.tex](https://github.com/Leeham06972452/relaxed-collatz-conjecture/blob/main/paper.tex), especially Proposition 1.2 and Lemma 2.2; the associated Lean definitions in `lean/RelaxedCollatz/Path.lean`, `Verified.lean`, and the top-level theorem `reach_coprime`.
* Crnjak, [merged PR 368327](https://github.com/lefttosolve2/open-math-agents/pull/368327), final merge commit beginning 33c8b498, proof blob b777293509f22ee1c724a9bd5cba9b18418e4cb0; in particular the staircase induction and join.
* [December 25 explanatory article](https://progresser-en-maths.com/conjecture-de-syracuse-relachee/). It distinguishes these results from the open deterministic Collatz conjecture.

These are external proofs. The two source developments were inspected by the team and the independent auditor; their large Lean builds were not independently replayed in the present environment.

Price works with a prescribed number a of multiplications U(x)=3x+1 and b of halvings D. Put r=2^b/3^a and d=ry-x-1/2. Prefix and suffix words remove a positive bounded number of U's and transform the pair (r,d) by affine formulas. A finite certificate (with actual residue refinements modulo powers of 2 and 3) ensures a smaller admissible problem. Crucially, if a rational word begins and ends at integers, all its intermediate values are integers: a denominator 2^k, k>0, cannot disappear under either operation. Thus the certificate is about *actual* valid steps, not merely an approximation to valid steps. The irrational logarithm ratio allows an arbitrary pair of admissible endpoints to enter an open window. Crnjak uses an independently organized integer staircase/downset induction and finite closure boxes to reconstruct legal paths.

For ATG, a useful target of the same form is a finite family of reductions preserving a joint **actual** congruence and archimedean support, with a decreasing complexity, an exact base case, and positivity of the transported physical population. Two-sided reduction is especially attractive where one-sided continuation loses a logarithmic budget. But the endpoint-validity fact has no primality analogue. For example a formal signed six-unit rule u -> 2+5u carries 7 to 37 to 187 to 937. The endpoints are prime and the internal positive six-unit 187 is not. Here u represents the signed value epsilon(p)p; the rule is the formal parent operation u -> 2-c u with fixed signed cofactor c=-5. No claim that this is an actual prime path. Routing's separate R78 CRT obstruction rules out universal fixed finite menus of such actual steps, and tensor's separate R78 theorem shows genuine subordinate trees can nevertheless be built at strict subhalf height capacity.

## 2. A new quantitative obstruction: near-minimal shared genuine parent

The natural relaxed prime analogue of joining two existing endpoints is to find a genuine common parent. Write D(p)=p-2 epsilon(p) for primes p>3 with epsilon(p)=+1 for p=1 mod 6 and -1 for p=5 mod 6. A parent of distinct primes q_1,...,q_k in the literal ATG tree must satisfy

    p=A q_1...q_k + 2 epsilon(p),     A>=1,  gcd(A,6)=1.

The following result does not require any prime-gap theorem, and is a limitation on the *coverage of actual endpoint tuples*, not just on formal residues.

**Proposition.** Fix k>=2 and let Y_i tend to infinity, with each q_i sampled independently from the true primes in (Y_i,2Y_i], restricting to distinct labels if desired. Let B>=1. The fraction of distinct tuples admitting even one genuine common parent of the displayed form with A<=B is

    O_k(min(1, B/log(max_i Y_i))).

The estimate is uniform in the relative heights of the dyads and B. Accordingly, a bounded-multiplier join, and even a growing multiplier B=o(log(max Y_i)), does not cover a positive fraction of such endpoint tuples. The common parent may be chosen with either sign. Since A=1 already gives a composite D(p) when k>=2, every successful such join is a nonterminal root.

**Proof.** Relabel so Y_k=T=max_i Y_i. Fix q_1,...,q_{k-1} and A, and write C=A q_1...q_{k-1}. The last variable q_k must be prime, and so must C q_k+2 or C q_k-2. For each odd prime l not dividing C, the two forbidden roots in the variable q_k are distinct. For l|C only the root q_k=0 remains, except at 2 which is treated as a fixed local factor. Standard two-dimensional Selberg upper-bound sieving on the length-T interval, with a small fixed power-of-T level, gives, uniformly in C,

    #{T<q<=2T: q and Cq +/-2 prime}
       <= C0 T/(log T)^2 * J(C),
    J(C)=product_{l|C,l>2} (l-1)/(l-2).

In this application both test forms are larger than any chosen sieve cutoff. The progression-root counts have a uniform O(2^omega(d)) remainder independent of C; hence the usual modest-power level absorbs the sieve rounding, and the upper bound really is uniform even if C is very large. For completeness, one may use a Selberg square with radius T^(1/20), coefficients bounded by a fixed power of log T for these local densities, and a smaller prime cutoff T^(1/200). Its diagonal denominator is bounded below by a constant times the inverse local Euler survivor product, by the standard positive harmonic tail estimate on squarefree divisors (equivalently the R72 elementary Rankin proof of the Selberg upper bound). The rounding is O(T^(1/5) polylog T) and is absorbed.

For fixed k and q_i tending to infinity, J(q_1...q_{k-1})=1+o(1) uniformly. Moreover J(A)=sum_{d|A}j(d), with j supported on odd squarefree d, j(d)=product_{l|d}1/(l-2). Consequently

    sum_{A<=B}J(A) <= B sum_{d>=1}j(d)/d
                   = B product_{l>2}(1+1/(l(l-2))) = O(B).

Union over A and signs therefore bounds the number of eligible last prime endpoints by O(B T/(log T)^2), with the trivial upper bound pi(2T)-pi(T). Summing the other genuine prime labels and dividing by the total tuple population proves the claim. Distinctness deletes at most o(1) of the unconditional tuple population, since every dyad prime count tends to infinity and k is fixed. QED.

The proof even holds conditional on any individually fixed first k-1 endpoints. If the last endpoint must belong to a genuine selected subset with proportion rho in its prime dyad, the resulting relative upper bound is O(min(1,B/(rho log T))). This is not a useful prohibition for very sparse selected families unless B is correspondingly smaller. In particular the unconditional proposition must not be applied to declare the R67 rare families impossible.

The comparison with Collatz is direct: the arithmetic product relation D(p)=A product q_i is perfectly soluble with A=1 or a bounded auxiliary integer, but the final intermediate root is prime only on a small part of the real endpoint population. A finite covering of continuous height ratios and fixed residues could never establish that this particular near-minimal bridge works for every genuine endpoint tuple. The result leaves open B around log T or larger and does not rule out a height gap o(log p) on positive cohorts.

## 3. A valid bridge certificate at the existing GRH level

There is a positive rigorous analogue, but at a different height. For a given finite tuple of true primes q_i, write d=product q_i. For either sign e, true parent primes in a dyad (X,2X] with p=e mod 6 and p=2e mod d lie in a reduced CRT class modulo 6d. Dirichlet already supplies infinitely many parents for a fixed d. The published external Dirichlet GRH (OpenAI/math #384) gives the uniform asymptotic

    #{X<p<=2X: p=e (mod 6), p=2e (mod d)}
        = (Li(2X)-Li(X))/(2 phi(d)) + O(sqrt(X) polylog X)

for d<=X^theta, theta<1/2 fixed. Every such sufficiently large p is genuinely nonterminal; D(p)=da. For fixed disjoint extra modulus one can specify compatible residue data too. If the selected labels have bounded multiplicity, exact direct occurrence can be imposed by removing other divisibility conditions or using the already proved actual rough-residual conditioning in R74--76. Those restrictions require their stated margins, rather than following from the count alone.

In particular, for d fixed on a scale, this guarantees a common parent at heights log X>(2+epsilon)log d. This is an actual join in the graph allowed to traverse a prime-child edge both directions, not a directed prime-history orbit. A path q_1 <- p -> q_2 does not create a new terminal. Common ancestors and residue patterns can be plentiful without forcing a twin pair.

The near-minimal bridge above has log X=log d+O(log log T), whereas this uniform genuine certificate costs a fixed multiplicative margin in log height. R72's structured rare-tag/broad-palette extraction goes beyond half on particular actual populations; R73's adaptive near-full factor grouping and R74's predetermined mixed generic b also yield real near-full selectors. None supplies a uniform near-minimal common-parent certificate for two independently specified rare endpoints.

## 3b. Positive new coverage result at near-full height (external Hughes input)

There is also a considerably stronger *averaged* actual two-ended join, beyond the individual GRH scale. The distinction is that the cofactor-discrepancy theorem used in R72 §4 is an **absolute sum over h**, not cancellation after summing h. This permits controlling the coverage of the prescribed endpoints themselves, not just obtaining many parents in aggregate.

**Theorem (almost every genuine endpoint tuple has a near-minimal common parent).** Fix k, a polynomial-height margin epsilon>0, and a fixed count exponent C1. Let V=product Y_i, where Y_i>=V^epsilon, and let T be any collection of ordered distinct actual prime tuples q_i in (Y_i,2Y_i] with cardinality at least V/(log V)^C1. No independence between q_i is assumed. For any fixed D>0, there is a fixed C2=D-dependent (also depending on C1,k,epsilon and the stated external Hughes input) such that all but an O((log V)^(-D)) fraction of T admit genuine common parents

    p=a product q_i+2, p=1 mod 6, a=(log V)^(O(1))>1,

in fact at least (log V)^(C2-1)/loglog V such parents up to a fixed positive constant, at the height p roughly V (log V)^C2. Every selected q_i occurs exactly once and the other prime factors of D(p) are polylogarithmic. Here the notation for a=(log V)^(O(1)) denotes an upper bound; the marker-product interval below also gives its precise comparable size.

**Proof.** Use the already scoped external theorem of Hughes, arXiv:2612.15815v1, Theorem 36 and Corollary 37 proof, as in R72 arithmetic §4--4b. For a fixed accuracy A1, the first K0 low-start geometric bands define a marker product set A_T with each marker prime polylogarithmic and

    Y0=(log X)^D0.

The constants K0,D0, the model threshold and marker-band start are fixed only after A1. The actual-cofactor discrepancy bound, including the mod-3 sign selection, is

    sum_{h in (X/(2Y0), X/Y0]} | E_X(h) | = O(X L^(-A1)),    L=log X,

where

    E_X(h)= sum_{a in A_T, X<ah+2<=2X, ah=5 (mod6)}
                 [Lambda(ah+2)-Lambda_w(ah+2)].

The fixed mod-3 selection is implemented by the two allowed multiplicative marker coefficients 1 and chi_3, as proved in R72. On every six-unit h in this interval whose prime divisors exceed the model threshold, the corresponding nonnegative model sum is at least c Y0/log L. This is R72 (9), whose proof frees the final marker prime in its actual multiplicative-length interval and applies the stated small-prime sieve; all actual h considered here meet that threshold for large V. No equidistribution of the chosen high endpoints is assumed.

It follows by Markov's inequality that the number of h for which the true weighted incidence is less than c Y0/(2 log L) is

    O((X/Y0) (log L) L^(-A1)).

For h with large true weighted incidence, also discard those for which proper prime powers contribute more than c Y0/(4 log L). Over all h together the latter contribution is O(X^(1/2+o(1))): every integer prime power in the interval has at most X^o(1) possible h divisors and a is determined. Thus the number of such h is O(X^(1/2+o(1)) log L/Y0), negligible at any fixed logarithmic precision. Every other h has at least c' Y0/(L log L) distinct genuine prime parents in the corresponding dyad.

Now the endpoint products lie in (V,2^k V]. Partition this range into k complete dyads (V_j/2,V_j]. For each such dyad choose the large solution of X_j/(log X_j)^D0=V_j, so X_j=V_j(log V)^(D0)(1+o(1)); harmless integer rounding can be accommodated by a dyad endpoint shift. Apply the bound above on that dyad. Each fixed product has at most k! ordered distinct prime tuples. The total bad tuple count is therefore

    O_k(V loglog V /(log V)^A1) + V^(1/2+o(1)).

Choose A1>C1+D+2 first and only then the external low-start constants, as required by R72. The asserted relative error follows. Finally D(p)=ah is exact, h is the full product of the high factors (each polynomial in V), and all markers are polylogarithmic. This keeps the genealogy and all selected endpoint labels actual, with no multiplicity coming from an artificial choice of h. Take C2=D0. QED.

This genuinely changes the coverage conclusion of Section 2: bounded cofactors cannot cover dense true endpoint tuples, whereas a sufficiently large fixed logarithmic power of slack suffices for almost all tuples, including arbitrary inverse-log-density subsets. This is a useful two-ended **distributional** certificate at selected-child log-height fraction 1-o(1), and is outside the fixed-theta premise of R75. It uses the strong previous R72 analytic input, not an implication from the Collatz theorem alone. It is not uniform for individual endpoints, for arbitrary power-sparse endpoint families, or for recursive levels whose accumulated rarity exponent grows; the accuracy A1 is fixed before the marker construction. Moreover, joining known prime labels in this manner still gives a composite D(p), rather than a new terminal. The discrepancy estimate at super-inverse-log rarity remains a separate analytic problem.

## 3c. Simultaneous prescribed residue states for the near-full join

The genuine certificate of §3b can incorporate the discrete state variable as well as height. Fix any C3>0. Under its hypotheses, all but O((log V)^(-D)) of the original tuple population have, **for every** M<=(log V)^C3 coprime to 6 and every reduced class r modulo M, a genuine parent

    p=a g h+2,       p=1 mod 6,       p=r mod M,
    h=product q_i,  g=gcd(r-2,M).

The choice of parent is allowed to depend on M,r; their heights are V times fixed powers of log V. Apart from the specified high labels, all factors of D(p) are polylogarithmic. In particular this gives an almost-all actual lift of arbitrarily specified polylogarithmic residue states with height fraction 1-o(1), not only the strict subhalf shadowing regime.

To see this, let m=M/g and set h0=g h. Since h is a unit modulo M for large V, the required condition on the marker product is the reduced class

    a = ((r-2)/g) h^(-1) mod m.

This is well-defined using any integer representative of r. The marker products have prime factors exceeding M after the original low-start constant is enlarged. The prescribed congruence then fixes the exact forced local divisor g of p-2 at the primes of M, including the full valuation of any prime for which r-2=0 modulo its entire power in M; h and a are both coprime to M. Also impose ah0=5 mod6.

The model lower for each h0 in the corresponding dyad is now at least cY0/(H phi(m)), H=loglog X. Indeed, fix all but the last marker. Prescribe its reduced residue modulo 3m. All primes dividing M are automatically harmless to p, since p=r mod M with (r,M)=1. Primes already dividing h0 likewise impose no forbidden residue. For all remaining small odd primes, the sieve on this actual last-prime variable deletes at most one reduced residue. The fundamental-lemma proof of R72 (9) remains valid after adding the modulus m. More explicitly the individual GRH errors for the final marker class and squarefree sieve moduli are bounded by sqrt(P1) times a polynomial in logs of the moduli and P1; their total number is at most a fixed power of log X. Enlarge the fixed low-start constant C_flat so that the least P1 (which exceeds exp(1.4 w_K0)) dominates all these powers, including m<=L^(C3+o(1)). Then the errors are negligible even after dividing the main by phi(m). The model normalizer cancels the remaining survivor factor up to an absolute constant, as in R72. This argument does not require residue disjointness among the original endpoints other than their being polynomial-height actual primes.

The discrepancy restriction is exact rather than another unproved equidistribution assertion. For the reduced class c(h) above, expand its indicator as

    1_{a=c(h) mod m}=(1/phi(m)) sum_{chi mod m} chi(a) conjugate(chi(c(h))).

For each character use the allowed multiplicative coefficient chi(a), or chi(a)chi_3(a) for the mod-3 sign factor. Hughes Theorem 36 has a uniform bound for multiplicative coefficients of modulus at most one in the fixed marker setup. Taking the absolute cofactor sum before summing characters absorbs the h-dependent outer phases, and averaging over the characters leaves O(X L^(-A1)), not a further large factor. (Even a polynomial logarithmic loss here could be paid by choosing A1 first.)

For fixed M,r and each product dyad V_j, choose X/(log X)^D0=g V_j. The preceding argument shows that the number of bad input products h is

    O(g V_j H phi(m) L^(-A1)) + V^(1/2+o(1)),

where the second term also pays the proper-prime-power discrepancy (all extra factors are polylogarithmic). Every remaining h has at least cY0/(L H phi(m)) genuine distinct parents in the specified class. The dyad and tuple multiplicity argument of §3b is unchanged.

There are O((log V)^(2C3)) pairs (M,r) in the stated range, and g phi(m)<=(log V)^(2C3) is a sufficient crude bound. Choose A1>C1+4C3+D+3 before all marker constants, and use a union bound. This yields the same retained tuple population for **all** requested states. No growing-accuracy assertion is needed. This strengthened dual residue/height certificate makes the comparison with the two-ended relaxed Collatz proof concrete: it transports most actual endpoints into a genuinely prescribed reduced state at almost-full height. It is still probabilistic rather than an every-input finite cover, and it does not prescribe the exact integer destination or supply a new terminal.

## 4. Consequence for the R75 rate upper bound and the priority of a new certificate

The two-ended idea offers an organization for a new proof, not an automatic contradiction to the R75 theorem. R75 applies when each selected vertex has a bounded controlled child log-mass fraction theta<1, with ordinary remainder charge controlled and the same input type-rate slopes. Peeling a word from either end, inserting a finite CRT state, or joining by the strict subhalf certificate above does not change these actual hypotheses after flattening the construction into the literal tree. Thus that particular rate upper bound persists, including for arbitrarily deep such trees.

Section 3b supplies near-full joins on inverse-log-density actual tuples, so it already avoids the literal fixed-theta hypothesis for that population; it does not improve their fixed-linear history rate. A genuine bypass for the latter could use independently controlled actual prime joins whose selected children cumulatively fill 1-o(1) of the log height and whose relative cost beats the R75 rate budget at the required much smaller source mass, or a different true nonlocal invariant that forces a new terminal without demanding a dense low-history family. The near-minimal bridge upper bound in Section 2 only prohibits the bounded-cofactor version, not the first possibility. One would have to prove actual positive coverage for the larger cofactor family; treating CRT-admissible candidates as prime would be precisely the invalid step.

The concrete finite-certificate design guideline is therefore: track not just the endpoint residue and the continuous height/defect window, but the genuine lifting measure of each step and its exact arithmetic cost, including selected-label rarity and side children. A step of the iterative proof must transport the same real population or explicitly prove a relative conditional lower bound. The remaining central high two-prime covariance or new low-history-source supply is still open. No new twin-prime existence statement is claimed here.
