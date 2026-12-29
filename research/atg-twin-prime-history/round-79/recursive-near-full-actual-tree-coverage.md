# Round 79: recursive near-full actual tree coverage from two-ended join certificates

This builds on the audited R78 lead near-full join theorem, which uses the externally published Hughes low-start absolute-cofactor discrepancy (Theorem 36 and Corollary 37, arXiv:2612.15815v1), the true model lower from R72, and the published Dirichlet GRH for the prescribed residue version. No external result is independently rebuilt here.

The goal is to transport **almost every actual leaf tuple** through a prescribed fixed tree of actual near-full prime joins, without assuming independence of the real leaf labels or passing from a formal CRT certificate to primality.

## 1. Setup and result

Fix a finite rooted tree with K leaves and J internal vertices, every internal arity at least two. Fix leaf-height exponents gamma_i>0, sum gamma_i=1, and let labels at leaf i be actual primes in (V^{gamma_i},2V^{gamma_i}], all distinct. Write L=log V, H=log L. Let T be any family of ordered genuine leaf tuples of size at least V/L^{C1}. The tuples may be dependent and may be selected by genuine history conditions. The fixed exponent C1 is chosen before any transfer accuracy.

For each internal vertex specify any modulus M_z<=L^C3, coprime to 6, and any reduced residue r_z modulo M_z. They may vary with V but the number and bound are fixed. Put g_z=gcd(r_z-2,M_z). A vertex label p_z will be a genuine prime with p_z=1 mod6 and p_z=r_z mod M_z.

For every fixed D>0 there is a fixed marker setup, selected after C1,C3,D and the tree, such that all but O(L^-D) of the original tuples in T admit an injective labelling of the whole selected tree by genuine primes, with the following properties.

* For every internal vertex z, with genuine previously labelled children q_w,

      D(p_z) = p_z-2 = a_z g_z product_{w child of z} q_w,

  where the marker product a_z has only polylogarithmic prime factors, is coprime to M_z, and all child labels are polynomial-height primes. Thus these children occur exactly once as the full high-prime part; other literal children are only polylogarithmic. Every internal vertex is genuinely nonterminal.
* Put L_z0=sum_{leaf i below z} gamma_i L. Then

      log p_z = L_z0 + O_tree(H),

  and the selected child fraction of log p_z is 1-O_tree(H/L). Residue data at every chosen vertex are simultaneously realized.
* For the fixed compensated zero-slope complete-additive G with bounded local shift, the true root satisfies

      G(p_root) = sum_i G(q_i) + O_tree(H).

  This follows from the genuine integer factor identity and |G(a_z g_z)| << log(a_z g_z).

Consequently a fixed-depth prescribed tree can be constructed at near-full height rather than the strict subhalf capacity of the other R78 tree-shadowing theorem. This actually escapes the fixed theta<1 assumption of the R75 rate estimate on these inverse-log-density inputs. It supplies no new terminal by itself and no new fixed-proportion low-history source.

## 2. Fixed-scale single-join estimates

We use the proof, not merely the conclusion, of R78 §3b--3c. For child labels in any fixed collection of complete dyads, with product scale S polynomial in V, choose X/(log X)^D0 comparable to g S, where D0 is a fixed marker exponent. There are finitely many product dyads, since arity is fixed. The corresponding actual parent dyads have heights comparable to

      g S (log V)^D0

with comparison constants allowed to depend on the fixed tree, exponents and marker parameters. Here log X is comparable to log V on all these dyads. For prescribed r mod M and g=(r-2,M) we apply the theorem to h'=g h, h the high-child product. Marking the reduced residue a=(r-2)h^-1/g mod M/g and the sign class amounts to a character average of the allowed bounded multiplicative marker coefficients. The model lower is at least cY0/(H phi(M/g)), Y0=(log X)^D0.

For any fixed accuracy A, the bad distinct actual child tuples, those having fewer than

      c Y0/(L H phi(M/g))

actual prime-parent options, number at most

      O(S g phi(M/g) H L^-A) + V^{o(1)} S^{1/2}.        (1)

Indeed Markov applied to the *absolute* discrepancy pays the first term; proper prime powers in the overall parent interval pay the second, as in R78. The fixed tuple ordering multiplicity is bounded by arity factorial. Restricting to a subset does not enlarge the absolute bad cardinality. The power term stays negligible as S is a fixed positive power of V, up to fixed logarithmic factors. We can and do enlarge the fixed low-start marker choice so D0>C3+4, ensuring the number of options tends to infinity. Equivalently, if needed choose the marker-band start larger after fixing A and the fixed model sieve parameters, as in the R72/R78 lower. This does not alter the accuracy's uniformity.

Important property of (1): the number of options includes a factor Y0 and the new height also contains Y0. Therefore the growth of a normalized counting density across one join depends on g phi(M/g)L H, **not on the marker exponent D0**. This prevents a circular choice of accuracy.

## 3. Simultaneous real joins: a frontier counting argument

Process the J internal vertices in bottom-up order, each time replacing all its immediate child labels by one parent label on the current frontier. Initially sample a leaf tuple uniformly in T. At every step, if the input child tuple is good in (1), choose uniformly from its genuine available parents, excluding the finitely many already used selected vertex labels. Each parent is larger than its children; any potential equality with a different selected vertex is removed by this finite exclusion. The number of options is still at least half the displayed bound for sufficiently large V. If the child tuple is bad, discard that sample path; use a subprobability law rather than renormalizing successful paths.

The current frontier coordinates lie in a finite union of boxes of product scale S_fr, each potentially a constant multiple of the fixed height scale obtained recursively by multiplying child scales by g L^D0. Constants arising from different product dyads and from log X/log V are bounded independently of V, since the tree and all height exponents are fixed. In particular the number of boxes at every stage is fixed. This remains true with varying M and g under their prescribed polylog bound: for each node g is fixed for that V, so we include that exact g in its height scale.

Maintain an atom bound for the frontier subprobability:

      max_{frontier tuple} mass <= C_j L^{B_j}/S_fr,

where B_0=C1 with a fixed factor absorbing initial endpoint intervals. Suppose it holds before one join and the resulting frontier tuple is specified. Its new genuine parent p determines its high-prime child product exactly: all child labels are polynomial-height, all g and markers are polylogarithmic, so the high part of p-2 is exactly that product. At most k_z! ordered child tuples can give that parent. Other frontier coordinates are unchanged. Even if many previously constructed internal labellings lead to a given frontier tuple, their combined subprobability is already bounded by the earlier atom bound. The conditional chance to select this particular surviving parent is at most the reciprocal of the number of available options, at most

      O(L H phi(M_z/g_z)/Y0).

Therefore this join multiplies the atom bound by O_tree(L H phi(M_z/g_z)/L^D0). Since the new frontier product scale is the old scale times g_z L^D0, the new normalized density exponent can be chosen

      B_{j+1}=B_j+C3+3,

using g_z phi(M_z/g_z)<=M_z<=L^C3. This bound is independent of A,D0. All constants once fixed may be absorbed by sufficiently large V. We do not use a product law for the leaf tuple or a conditional primality assumption.

At a fixed stage, the bad child tuples in any box are bounded by (1). For all remaining frontier coordinates there are at most a constant times the product of their height scales possible integer values. The existing atom bound gives a total discarded subprobability at most

      O_tree(L^{B_j+C3+1-A}) + V^{-c+o(1)}

for a fixed c>0, since each child product has positive polynomial height. Box refinements only cost fixed constants. Choose A>C1+J(C3+3)+C3+D+5 **before** the marker constants. Then the union of all stages loses O(L^-D) probability. The marginal leaf law was uniform in T; the set of original leaf tuples with no valid complete extension has conditional failure probability one, hence occupies at most that lost fraction. This proves the almost-all extension claim.

Every selected internal node has at least two distinct literal prime children, so is nonterminal. For each node the AP and exact high part were kept, not an approximate residue class. The logarithmic identities follow by adding O(H) per fixed join. The complete-additive G identities, with local error bounded uniformly at actual nonterminal primes, telescope along the selected tree with the marker charges paid O(H) per vertex.

## 4. Scope and non-effective diagonal

The certificate is finite-tree uniform for any prescribed residue states within the stated polylog bound and any actual inverse-log-density original leaf family. Unlike the relaxed Collatz theorem, it is not a deterministic all-input reachability certificate. It does not retain a prescribed exact integer parent, nor guarantee a genuine prime if the model high tuple is selected at power-small or super-inverse-log density.

One can take a non-effective diagonal through a sequence of fixed larger trees (e.g. complete binary trees with equal positive leaf-height exponents at each fixed depth), using the theorem separately at each depth and choosing thresholds large enough to ensure that the smallest leaf heights remain huge and the accumulated O_tree(H) marker cost is o(L). This gives existence of real arbitrarily deep near-full selected trees, with prescribed finite residue patterns, on suitable scales; it gives no explicit uniform growing-depth accuracy, and no fixed negative fraction of G. For fixed depth the original families of arbitrary inverse-log-density leaves have only sublinear typical/history-selected deficits under the previous bounds. To transport a fixed-linear rare source requiring X^-alpha density, one would need relative absolute-cofactor discrepancy below that mass, which remains unproved.

The result therefore specifies a genuine two-ended iterative construction principle and removes the fixed-theta rate-ceiling hypothesis in that explicit regime, while retaining the true population and exact prime-child labels. It does not resolve the remaining twin-prime signed comparison or force an unknown terminal.

## 5. Growing arity with a fixed number of joins: the explicit factorial budget

The fixed-tree conclusion has a useful uniform variant. Keep J (number of internal vertices), C1, C3, and a positive epsilon fixed, but permit the arities, the number K of leaves, the leaf dyads and the tree to vary with V, subject to

* K <= C4 H/log H for a fixed C4, or more generally sum_z log(k_z!)=O(H) and K=o(H);
* the lower endpoints Y_i of the leaf dyads satisfy product Y_i=V and min_i log Y_i/H -> infinity;
* every internal node's nominal child product scale, before polylogarithmic markers, is at least V^epsilon;
* the prescribed original tuple family still contains at least V/L^C1 distinct ordered actual prime tuples.

Then the same O(L^-D) almost-all genuine extension holds, with a fixed marker setup chosen from these uniform bounds. This includes highly unequal growing lists of small-but-more-than-polylogarithmic prime labels and a few balancing macro labels. It asserts no such input density for equal-size large lists where the individual prime-density product would be much smaller.

Here are the changes in the proof. All vertices' high labels still exceed every fixed power of L, while markers are bounded by such a power. Every internal scale has log-height comparable to L uniformly. An arity k_z's child product once ranges over at most O(k_z+1) dyads at that stage; the product of the leaf dyad width factors over the entire desired tree is at most 2^K=L^o(1). Since the number J of join stages is fixed, variation in the resulting parent height scales and in the number of cover boxes costs at most L^o(1). One can use the nominal frontier scales of §3 so that all actual frontier products differ by at most L^o(1) from those scales.

The bad-product count still follows from the absolute-cofactor estimate, independently of arity. In converting it to ordered true child tuples the factor k_z! is now at most L^{C5} for a fixed C5, by the stated factorial budget. Summing all the product dyads costs their total height, at most the nominal product scale times L^o(1). The same factor k_z! appears when reconstructing the possible ordered children from an actually chosen parent, so the atom-bound recurrence increases by at most C3+C5+4 in its fixed logarithmic exponent at a join. No new factor depending exponentially on the marker exponent is introduced. Excluding the O(K+J) already used selected prime labels is still negligible compared to the number Y0/(L H phi(M/g)) of genuine parent options (take the fixed D0>C3+5).

Thus choose a single fixed accuracy A greater than C1+J(C3+C5+4)+C3+C5+D+6 before the marker constants, and repeat the frontier-subprobability proof with the harmless L^o(1) dyad costs. All failure bounds remain O(L^-D). The proper prime-power bound is uniform because every internal product has size at least V^epsilon. This proves the growing-arity variant.

The high part of every actual parent is again exactly the selected child product, and the other factor log-height is O(H) at each of the bounded number of internal joins. In particular the charge telescope has error O(JH), even with growing K. The distinction between this fixed-accuracy factorial budget and an arbitrarily growing number of recursive joins is important: allowing J to grow without a separate uniform approximation would no longer be justified. The theorem cannot turn a super-inverse-log selected input mass into the assumed inverse-log mass.
