# Charging the actual history, not the worst possible word: a log X / loglog X true-jump horizon

**Result (paper proof).** Put L=log X, H=log L, T=kappa L with a small fixed kappa (any harmless constant rescaling is allowed), B=exp(sqrt(L) H). On the actual polynomially rough prime-plus-semiprime Chen starts of [the bridge](chen-boundary-bridge.md), apart from o(X/L²) macroscopic origins, the genuine least path after its first polynomial jump makes at least

    k=floor(c L/H)

further jumps of prime label in (T,B), with only actual labels <=T intervening; c>0 is an absolute small constant after the other fixed constants have been chosen. The number of intervening low jumps is unrestricted. The sum of log labels on these k medium jumps, **including repetitions**, is at most lambda L, with lambda an arbitrarily preassigned sufficiently small positive constant and c chosen afterwards. In particular it is between (c+o(1))L and lambda L: the positive-label logarithmic budget is already of order the log of the entire real interval. Counting repeated labels as new arithmetic constraints would be incorrect.

Exactly the same relative saving holds on the [Lewulis gateway progression](primorial-chen-gateways.md) of modulus D0=product of primes <=S, S=H/8. Its natural counting unit is X (log S)²/(D0 L²), not X/L². More generally the argument gives an upper bound on the bad subset of these structured starts; the positive lower supply is the separate Chen theorem. The colored small-cut theorem is not needed for the probabilistic transfer. This sharpens [the earlier two-symbol bound](CHEN_OLD_LABEL_CODE.md) and uses no independence of different real origins.

### Input, masks and the exact comparison experiment

Use x=su-1 with x-1 prime, s,u prime, X^tau<=s<=X^(1/2-epsilon), u large; tau>0 fixed (1/8 times a harmless scale constant suffices). Fix s and the first landing a=x-d(s) modulo M=product of primes <=T. Then M<=X^(2 kappa) for large X. The exact map F_T, which takes every real low least step until reaching a T-rough site, commutes with translation by M and decreases each input by less than M. Thus all successive gate offsets from x are determined by this one low class and the positive labels seen so far. Every visited gate is strictly below its predecessor, and below x. Whatever occurs in the truncated experiment of k medium jumps, all differences have magnitude O(w): total post-first travel is at most (k+1)M+k(B+1)=o(w). When using a real cut, keep the upper starting strip as before so these events occur strictly before the lower stopping boundary.

For a comparison only, sample independently *one* residue of x at each prime T<p<B shared by every query; condition initially on x-1 and x+1 missing every such p. At each T-rough gate read the smallest hit below B or report B-rough. Stop at a B-rough gate. A word records the chosen prime and actual sign at each firing, with all the earlier candidate misses required by leastness. If no candidate is hit the last query records no positive label. For any fixed prefix these conditions are a product of per-prime constraints: previously hit primes are pinned, others are uniform on the complement of finitely many classes. This model is used only to calculate the main term of the finite sieve below.

**Uniform tail at a new gate.** Given any consistent prefix of at most k<=L queries, write Z=log(min(q,B)) for the next least label truncated at B; a rough report is assigned log B. For log T<=y<=log B,
    
    Pr(Z>=y | prefix and root rough in the band) <= C (H/y)².       (2)

Constants are independent of the arithmetic marks in this range. To see this, at any previously unpinned p with T<p<exp(y), if neither of the two forbidden classes at the new site coincides with any earlier forbidden class, the conditional miss factor is at most 1-2/p. It does not matter how many other residues have been removed. Every prime which must be omitted divides a nonzero integer: take the product of the previous positive primes and all Delta(Delta-2)(Delta+2), where Delta ranges over the new site's distances from the old decision sites and the root. All differences are strictly positive multiples of six; they are not 0 or ±2. The product A satisfies log |A|=O((k+1)L). Do **not** bound the prime reciprocal loss separately for each site. With Y=(k+1)L, count each distinct prime only once:
    
    sum_(p>T, p|A) 1/p <= sum_(T<p<=Y) 1/p + log|A|/(Y log Y) = O(1).

The last estimate follows from the prime harmonic formula, since log Y/log T is bounded for k<=L. Multiplying the remaining miss factors and applying Mertens' theorem proves (2). This is an upper bound, not a two-sided independent law for true gates.

After a first B-rough report set later Z_i=0. Integration of (2), with the trivial bound 1 below log T, gives E[Z_i|past]<=C_1 H and E[Z_i²|past]<=C_2 H³, since log(log B)=O(H). If c<lambda/(2C_1), k<=cL/H and the sum S_k of these log costs exceeds lambda L, its deviation above its conditional-mean sum is at least lambda L/2. Successive centered increments are orthogonal by iterated expectation. Chebyshev therefore bounds this event by O_lambda(kH³/L²)=O_lambda(H²/L). By (2) the probability of any B-rough report among k queries is O(kH²/(log B)²)=O(1/H). Both estimates hold for each low class and each s. It is important that the allowed overspend is in **real log cost**, not a separate upper bound of log B paid at every gate.

### Transfer both stopping events back to actual integers

Terminate a bad descriptor at its first B-rough gate or at its first jump pushing the cumulative log above lambda L, whichever comes first within k queries. The sum of the logarithms of its positive labels is <=lambda L+log B. A realizable complete signed descriptor has at most one consistent pin per distinct positive prime, and all its smaller-prime misses are imposed. Contradictory pins or a pin incompatible with a negative condition give an empty event. The corresponding events are disjoint in the comparison model, so their total probability after initially imposing root roughness in the middle band is at most the bound just proved.

We upper-sieve these events with finite support on the true integers. Split the primes (T,B) into consecutive bands in which the *logarithm* of the upper cutoff doubles, truncating the last one at B. There are O(H) bands. For a band kappa_j write t_j for log of its upper cutoff, and n_j for the number of sites (root, firing sites, and possibly final rough gate) at which any misses are required in that band. Remove the positive pinned primes; the remaining union of forbidden classes at each p has size at most 2n_j. Its sum of densities over the band is O(n_j), since the sum of 1/p on the band is bounded. Its exact product-model survival is at least exp(-C_3 n_j): indeed 2(k+2)/T=o(1). An even Bonferroni polynomial of order 2 ceil(C_4(n_j+log(2H))) is pointwise nonnegative and upper-bounds this band's actual avoidance indicator. Its model excess is at most the next elementary symmetric sum, <=(e C_5 n_j/(r_j+1))^(r_j+1). With C_4 sufficiently large the result is at most H^(-3) times the **exact survival product** in the band. Bands with no sites can be skipped. Multiplication over disjoint prime bands gives for *each whole descriptor* a nonnegative upper weight whose comparison main term is at most (1+O(H^-2)) times the correct signed-descriptor probability. Thus we can sum the disjoint actual decision-tree descriptions using their true model probabilities, without multiplying a generic model bound by the huge number of words.

For completeness the absolute rounding cost is different. The number of expanded residue classes, counting coefficients absolutely, in one such upper polynomial is <=(1+2(k+2) exp(t_j))^(r_j+1). Since log(k+2)=O(log T) and t_j doubles, its aggregate log bound across all bands is
    
    O(sum_j (n_j+log(2H)) t_j)
    = O(sum_(all sites i) log(cutoff_i) + log(2H) log B)
    = O(lambda L + (1+log(2H)) log B).

The middle equality uses summation of a geometric sequence separately for each site. The root and the possible last rough report cost log B each. A single optional final positive jump costs at most log B beyond the budget. This is precisely the point at which a worst-case bound k log B would lose the result.

The number of raw signed positive words (including repeats), for fixed s, low class, and length, is at most exp(lambda L+log B) times (2 sum_(T<p<B) 1/p)^k, up to 1 or replacing the last base by its maximum with 1. Indeed the product of the primes of every admissible word, *with multiplicity*, is <=exp(lambda L+log B); then sum its reciprocal over all words by dropping the product cap. Summing the k+1 lengths costs exp(lambda L+o(L)), since k log H=o(L). The middle-band class expansion and this word count together are <=X^(C_6 lambda+o(1)). All implied constants here are fixed before lambda and c.

At primes above B impose just the two root roughness conditions up to X^a with a>0 small and a<tau. Use an ordinary fixed-dimensional nonnegative upper-sieve weight (equivalently the Selberg square weight), of small fixed power level with absolute class/weight cost <=X^zeta for a preassigned small zeta, and mean O((log B/L)²). One can take a small enough relative to zeta. This is disjoint from the prime ranges of all middle weights and from the prescribed initial s. It may be multiplied by them before counting. Each expanded term, with the class modulo M, the s-pin, and every distinct positive middle pin, is an ordinary compatible congruence progression and has O(1) absolute interval-rounding error. There are O(X^(1/2-epsilon)) values of s and <=X^(2 kappa) low classes. The total rounding error is at most

    X^(1/2-epsilon + 2 kappa + zeta + C_6 lambda + o(1)),

which is O(X^(1-delta)) on first fixing the small constants; it is negligible even on the specified polylogarithmically sparse gateway progression. No full primorial through B is used for real counting.

For the main terms sum 1/s over the fixed polynomial prime band (bounded). The fraction of low classes admissible at the root is O(1/H²), or O((log S)²/(D0 H²)) when D0|x is also required, since D0 divides M. The unconditioned chance that the root is rough in (T,B) is O((H/log B)²). The outer factor is O((log B/L)²). Multiplying these, the disjoint descriptor failure bound above, and the actual interval length X gives:
    
    bad ordinary origins <= O((H^-1+H²/L) X/L²) + O(X^(1-delta)),
    bad D0-origins <= O((H^-1+H²/L) X(log S)²/(D0 L²)) + O(X^(1-delta)).

This counts origins with their full multiplicity, not rare gate addresses. Transfer macroscopic exceptional bounds to the chosen good cuts by the earlier incidence averaging; alternatively remove bad gateway origins in the entire macro population before constructing the two-sided pairs. The estimates are not uniform relative lower bounds inside every individual short interval.

**Limit.** This reaches the natural positive-word budget of the elementary finite-conductor argument: k labels all greater than order L already contribute at least k log L with multiplicity. The argument neither proves that these primes are all distinct nor that the roots stay separate. It gives no logarithmic cap on a whole physical path reaching its true lower border, which may take enormously more than k medium jumps. The surviving medium-boundary congestion and the tensor comparison across a whole true basin remain open. No conclusion of infinitely many twins is drawn.
