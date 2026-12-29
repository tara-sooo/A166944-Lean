# All-depth growing Collatz neighborhoods transfer to the actual rare hard-rough and marked Chen populations

The R112 ordinary-prime theorem alone did not give a relative estimate on a set of density about 1/log X or smaller among primes. Here that extra logarithm is paid by **actual prime-divisor incidence** on the same roots. This yields full-depth, growing-radius synchronization for genuine hard-rough neighborhoods, and for the exact weighted positive Chen source of R109, not only at their first generation. The analytic ordinary-prime input remains the R88/R92 Hughes one-step law used in R112. No assertion on all integer starting points, or that either of the two Chen alternatives is independently positive, is made.

## 1. Results

Fix 0<alpha<1, 0<delta<1/2, 0<eta<1/2, and any fixed 0<nu<eta. Put L=log X, R=floor L^(1/2-eta), K=floor(kappa log_2 X), with kappa>0 sufficiently small in the indicated order. We consider genuine prime roots X/2<p<=X-2 with all prime factors of N=p+2 at least X^delta. For large X such p are necessarily 5 mod 6 and the actual neighbor D(p) is N. Use the whole genuine prime genealogy stopped when a node has a prime neighbor.

Except for O(X/L^(2+nu)) such roots, the following is true simultaneously. Every literal prime occurrence v>=X^alpha at every depth of that whole stopped tree satisfies T^K(v+c)=T^K(v) for every integer |c|<=R+2, and the ordinary orbit tubes {T^i(v+c):i<=K,|c|<=R} for any two distinct such occurrences are disjoint. These estimates are on the real integer roots, not independent branch samples. In particular they retain almost all of either unconditional positive population of R108/R110 (with delta=1/8), whose total size is >>X/L². For their near-full per-label version, an extra set of designated least-prime labels or label pairs of harmonic mass O(L^-nu) may now be exceptional. We do **not** claim the additional full-tree conclusion individually for every good label of those earlier theorems with arbitrary-inverse-log exceptions.

The exact positive weighted Chen source in R109, with its stated small polynomial predecessor cutoff and the same weight lambda_d and scale

       S = X/(epsilon L³) sum_d lambda_d/phi(d) >= X/L^C,

also keeps these two full-depth properties after deleting only O(L^-nu S) weighted mass. This version uses the actual relative incidence bounds already proved in R109 and its original analytic inputs (in particular the external Dirichlet GRH for that exact moving source's positive lower). It is not an automatic density transfer to every possible smaller fixed positive pad cell or to arbitrary sparse leaf weights.

## 2. Bad child subtrees have little actual prime harmonic mass

Choose nu<eta1<eta and choose c1 and nu1 with nu<nu1<min(eta1,c1), c1<1/2. For prime r in an ordinary dyad of scale Y between X^delta/2 and X, apply R112's ordinary uniform root theorem with local exponent alpha'=alpha/2, local radius (log Y)^(1/2-eta1), and small local time K_Y=floor(kappa' log_2 Y). Choose kappa'<kappa allowing harmless dyadic endpoint constants. Uniformly over these dyads, for all large X the local radius exceeds R+2 up to the extra two shifts in that theorem, and K_Y<=K. The local threshold Y^(alpha/2) is smaller than X^alpha. Equalities valid at K_Y persist at K. The R112 proof bounds the ordinary exceptional **fraction** by O((1+log log Y)((log Y)^(-eta1)log log Y+(log Y)^(-c1))), hence O(L^-nu1). Constants are uniform since log Y is between two fixed positive multiples of L and the local parameters do not vary. Only the synchronization part of the child theorem is needed here.

Let B_X be the actual prime labels r in [X^delta,X] for whose stopped tree some v>=X^alpha fails synchronization for these shifts at K. The preceding per-dyad estimate and the ordinary prime upper O(Y/log Y) imply, upon summing dyads,

                   sum_{r in B_X} 1/r << L^-nu1.                 (1)

There are O(L) dyads and each contributes O(L^(-1-nu1)). R112's logarithmic error, while too large to apply directly to the rare original prime roots, therefore gives a small **harmonic sum of actual bad child labels**.

## 3. Pricing the condition on the same true prime parents

If the root is nonterminal then N is composite. Every prime factor r of N lies between X^delta and X^(1-delta), since the complementary factor m=N/r is also >=X^delta. To bound roots having this specified child observe that m and rm-2 avoid all primes up to a sufficiently small fixed power of X: the former is rough and the latter is actually prime. The free interval for m has length comparable to X/r>=X^delta, and the linear forms m,rm-2 have two distinct roots at odd primes outside r. The fixed-dimensional Selberg upper sieve, with positive cutoff a small power of X chosen below X^delta and with level a smaller fixed power than the interval length, gives uniformly

      #hard-rough prime roots with the specified child r <<_delta X/(rL²).    (2)

The sole large prime r in the local discriminant is harmless and can be above the cutoff. Primality of m is not required. Hence (1)(2) pay O(X/L^(2+nu1)) actual roots for all nonterminal first-generation edges into any bad subtree. Every occurrence below the root belongs to such a child subtree; possible multiple occurrences merely overcount in this upper.

The root itself may fail the simultaneous certificates independently of its child. As in R109 section 1, R85's sufficient finite repair bounds for shifts |c|<=R+2 give at most O(2^K L^-eta log L) bad residue classes modulo 2^K. In each actual odd class the two forms p and p+2 avoid all sufficiently small primes, and an elementary two-form upper on its long progression gives O(X/[2^K L²]). The total is O(X/L^(2+nu)). For a true terminal root its stopped tree contains only itself, so no true mate outside the stopped tree needs to be deleted as a separate occurrence. Its translated mate neighborhood, if requested, is automatically included via p+c+2.

Finally R109's fixed-alpha power-saving top-root exception for meeting of distinct high occurrences through 2K is O(X^(1-epsilon_alpha)). Decrease kappa as needed. Outside it, two good tubes cannot intersect: following an intersection another K steps would force the two actual bases to meet by 2K, by the simultaneous K-step identities. This completes the unweighted bound. In R108/R110 each true root specifies its designated one or two least primes uniquely. If a set of such previously nonexceptional labels loses at least a fixed fraction of c X/[phi(b)L²] per label after these exclusions, summing those actual losses gives at most O(X/L^(2+nu)), so its harmonic mass is O(L^-nu). This is an averaged exception, not conditional independence of the other large factors at fixed b.

## 4. Exact known predecessor weights

For the specific R109 marked Chen carrier (prime N or balanced N=r s), the first-generation estimate (3) in growing-ordinary-collatz-clusters-on-actual-chen-stars.md proves **actual weighted incidence** O(S/r) for each specified factor of a genuine balanced semiprime. It follows from the same root and complementary prime plus the known third low-exclusion sieve root, not from a probability law on unconditioned primes. It applies to the set B_X in (1) regardless of the internal arithmetic definition of B_X, since that estimate is uniform per actual value of r. It charges O(S L^-nu1) for either child leading to a failing subtree. The bad-shift root cylinders themselves cost O(S L^-eta log L) in that very same predecessor-weighted calculation of R109. Terminal roots cause no additional branches. The full-tree short base-separation exceptional set of size O(X^(1-epsilon_alpha)), even multiplied by the stated maximum root weight X^o(1), is o(S L^-nu). This proves the stated marked version, covering the whole tree rather than just the first marked star. We have neither assigned mass to the true prime-neighbor alternative alone nor transferred a logarithmic ordinary-prime error directly to an arbitrarily rare carrier.
