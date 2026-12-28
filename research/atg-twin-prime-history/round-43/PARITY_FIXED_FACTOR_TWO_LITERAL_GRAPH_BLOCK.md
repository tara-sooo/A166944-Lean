# R43: two ordinary roughness literals on a fixed true determinant-factor block

We give a genuine two-literal extension of the R42 unsigned graph moment when the two large factor labels are fixed, including the correct adjoint edge condition. Its root CRT normalization is the real joint factor modulus. We then quantify why summing these fixed blocks does not yet produce the required signed comparison at the natural Cauchy scale.

## 1. The fixed block and the two-sided affine edge mask

Retain R42's exact group-count, group-squarefree physical projection P, with fixed group counts and mark numbers ell_g, J=ceil(L^a), R=ceil(J H^2), N=2R, a>0 small. Group primes are polylog-height and disjoint from the prime divisors of a graph shift k. Pattern coefficients have total absolute supremum L^{o(1)}, with fixed probe bound; the argument is unsigned. Work on a fixed coset modulo |k| when it is power-sized. Choose the two distinct actual large factor labels m,m'~U, all their prime factors >=x^sigma for a fixed sigma>0, and

    gcd(m,m')=1, gcd(k,mm')=1,
    m'>m, k>0, c=m'-m=2e k,    e a positive integer,
    c>=eta U

for fixed eta>0. The reversed sign is just a relabeling. These conditions are checked on the actual block, not declared independent. The lower bound on c is the separate far-row cutoff used in the natural Cauchy approach. Require the root length X in the position index to satisfy

    X/(mm') >= x^nu                                                   (1)

with fixed nu>0. In particular X~Z/k on a long coset. In the adaptive geometry Z/k~x, this is the smaller-factor orientation U<x^{1/2-constant}. It is not the large-row orientation of the fixed-ordinary-v cylinder.

For one forward transition from physical position z carrying factor m' to z'=z+k D_R D_C carrying factor m, D_R is its actual shared product and D_C its auxiliary free product. In the raw pattern D_C=1. Define the two rational affine edge tests

    F_L(z)= (2e z/D_R + m')/(mm'),
    F_R(z')=(2e z'/D_R + m )/(mm').                                   (2)

At the raw transition z=D_R w=D_R m'h, z'=D_R(w+k)=D_R m h'. The tests (2) are then identical to the original actual integer n:

    F_L= (2e h+1)/m = (2e h'+1)/m'= F_R.

Indeed m'h+k is divisible by m; multiplying this congruence by 2e and using 2e k=m'-m proves m|(2e h+1), since m' is a unit modulo m. This includes the original integrality, not an integer reconstructed by rounding. In comparisons the two rational expressions may differ and need not be integers. There we use only the test of nonzero numerator modulo ordinary primes coprime to their denominators and slopes; we do not claim a comparison counterpart of the actual integer n.

Define a block operator B from the physical m side to the m' side (row acts on target). Enlarge the endpoint label condition to the true divisibilities m'|z, m|z'; the exact actual R-rough-part classes, when needed for the endpoint core, are subsets of these projections. In addition to P and outside-group ordinary roughness R_ord of R42, impose **both** tests (2) at each edge, for the same ordinary primes. On the raw block this is one genuine n roughness predicate, not two independent tests of n. The adjoint carries the identical two-test restriction under reversal; we will use the test attached to the current source in the moment. This is a well-defined new comparison mask, not a claim that the original ideal cancellation survives introducing it. The unsigned proof needs no such claim.

## 2. Two distinct literals per typical step

Write the coset positions as z=a_0+k(u+h_i), with graph index offsets h_i. Put

    lambda_L=m'/c>1,   lambda_R=m/c>0.

Their magnitudes are bounded in terms of eta. Ordinary position roughness corresponds to the literal h_i plus the common a_0/k. On a forward move starting at h_i the source-side n-test (2) has ordinary congruence root literal

    h_i + lambda_L D_R + a_0/k,

whereas the next physical position literal is h_i+D_R D_C+a_0/k. On a reversed move from the m side, the source-side test is F_R and its literal is h_i+lambda_R D_R+a_0/k; the next physical position literal is h_i-D_R D_C+a_0/k. This uses the precise adjoint of the defined both-test mask, and the raw root literal is consistent on reversal. For forward raw D_C=1 distinctness follows from lambda_L>1. For a nonraw comparison D_C contains at least one group prime tending to infinity, so D_C>lambda_L for large x. Reversal has a positive n-root offset and a negative physical step. Thus at every step the selected n literal is distinct from both the current and the next physical positions.

Given the full path so far, coincidence of the next physical position with any one previously recorded literal determines D (if possible at all). The R42 fixed-target count applies. Coincidence of the selected n literal with any one previously recorded literal determines D_R itself. Auxiliaries are forbidden from the source, so specifying D_R determines the source shared subset in every group, with probability 1/binom(M_g,t_g) under symmetrization. Even if the still-free auxiliary choices are arbitrary, their probability mass is at most one; exact-count target unshared list count is t_g!. Thus the same per-collision estimate applies:

    lambda_J <= L^{-a sum_g ell_g+o(1)}.                              (3)

It is a bound from the actual source state, conditional on its entire history. In particular no equality of n values between different block histories has been assumed. There are at most 2N+1 previously recorded physical and n literals. Call an edge good when both the next physical position and the selected n literal are new; whenever the edge is not good its row mass is <=O(N) lambda_J. Unrestricted absolute row mass remains L^{o(1)}. We may use only the selected current-side n-literal in the upper count, dropping the other side of the edge mask. These estimates hold for every direction, including the adjoint.

## 3. Actual conditional root CRT moment with the joint factor modulus

Use the same R42 parameters W=exp(C J H) and z_cut=exp(L/(NH)^b), b>1 fixed, a(b+1)<1, and c_0=1-(b+1)a>0. W dominates the coset span and the numerators before multiplication by c of the bounded-lambda root offsets above. Exclude ordinary q dividing k mm' c (or slopes/denominators in (2)); all extra group denominators D_R have prime factors below W. On a specified path with d distinct rational literals (physical and selected n literals, counted together), any residual root collisions can occur only at primes dividing their nonzero difference numerators. Each such numerator has log magnitude O(L) since c~U and all index offsets are subpower; their count is O(N^2). The total reciprocal mass of these bad primes q>W is

    O(N^2 L/(W log W))=o(1).

Discard them from the positive upper sieve. At every remaining ordinary prime in (W,z_cut], q∤k, there are exactly d distinct forbidden root residues. Their independent CRT product is at most L^{-(c_0+o(1))d}, as in R42. There is no assertion of independent primality of moving labels.

After fixing a path's labels and transitions, all even positions carry the divisibility m' and all odd positions the divisibility m. Since m,m',k are pairwise coprime as required here, compatible pins fix one root class modulo mm'; incompatible pins give zero. With all active group pins the base congruence has modulus mm' Q_act, disjoint between its two parts. The conditional root interval length in this class is power-long by (1) and log Q_act=O(N J H)=o(L). Exact P is handled exactly as in R42: unmarked positions at an active prime's prescribed root give incompatibility, active squarefree conditions exclude at most N+1 lifts, and nonactive group conditions exclude at most N+1 classes. Total group hazard O(N) and ordinary hazard O(NH); individual densities are small. Ordinary p and the conditional active prime coordinates are all independent CRT coordinates after fixing the base class.

Degree O(NH) Bonferroni and log modulus/term budget O(NJH+NH log z_cut)=o(L) give relative precision relative to this **actual mm' base congruence**, uniformly for its compatible paths. One additional factor 1/(mm') in the root average is retained, not replaced by a square root. The independent group factor is exactly the same positive path law as in R42 except that the roughness-literal factor is now determined by physical offsets and the two fixed labels. Dropping any remaining m-profile predicates is valid for this upper bound only.

On the positive path sum each good edge produces two new literals and therefore costs at most L^{-2c_0+o(1)} after the unrestricted row cost. The bad-edge cost is <=O(N)lambda_J by section 2. Choose the fixed mark count so that

    a sum_g ell_g > a+2c_0.

As before, ignore the additional initial-literal cost, drop the return condition in the positive sum, and iterate the conditional row bound starting with normalized group-list mass at most one. We obtain the actual block moment

    (1/X) sum_{root positions} <u,(B B*)^R u>
       <= (mm')^{-1} L^{-(2c_0-o(1))2R}.                             (4)

This is a genuine two-literal roughness-supported moment in a fixed determinant-label block. It holds for the actual raw mask and also for the artificial both-side comparison mask specified above. It does not imply a signed identity of the raw and those comparison masks.

## 4. What the block moment norm really gives

The localized spectral Holder argument of R42 takes the 1/(2R) power of (4). For a mark-independent f on the m' side and g on the m side, with true natural upper norms N_f,N_g and pointwise truncation as in R42, it yields

    |<f,Bg>| <= L^{-2c_0+o(1)} N_f N_g
                       (X/(mm' N_f^2))^{1/(2R)}.                    (5)

This is valid when the indicated localization/upper norm bounds are used; one may keep the last factor without approximating it. In summing long cosets use Holder on their root lengths and squared norms, so X can be replaced by the full physical length Z in the global version. The base joint reciprocal factor mm' in (4) is taken to the small power 1/(2R), not retained in full in (5). For example if N_f^2 has the natural single-endpoint size Z/m' times a log-power density, this last factor is m^{-1/(2R)} up to negligible log terms. Although this may be extremely small compared to inverse log powers, it is U^{-o(1)}, not U^{-1}.

For the actual fixed-power rough proxy and ordinary profile, uniqueness of the rough factor gives the true endpoint decomposition into orthogonal m classes. The designated ordinary prime still localizes the ordinary product to its actual ratio window, as in the tensor endpoint norm calculation. For fixed factors this gives, before any extra pair structure, norm scales

    N_f^2 <= C Z H_h/(m' L),      N_g^2 <= C Z H_h'/(m L).

The natural product of these bounds has denominator sqrt(mm') rather than mm'. Substituting into (5) is not a proof of a relative signed smallness at the **joint** fixed-block count scale Z/(mm'). In particular it does not become that scale merely because m,m' are true labels.

There is also a stronger block orthogonality fact, which nevertheless does not solve the aggregation. Since max index shift D=x^{o(1)}<m,m', for fixed label pair distinct shifts D give disjoint source congruence classes modulo m and disjoint target classes modulo m' in the coset index. Thus their physical operator blocks are orthogonal in both position coordinates. It is legitimate to take a maximum of their operator bounds *within a fixed pair* rather than summing that bound over all D. Across varying label pairs one cannot use this same decomposition simultaneously with every m; and the normalized reciprocal shared-list sums in a direct count are still of full order. 

## 5. Direct joint count at fixed factors and a concrete positive control

Unlike extracting a norm from a long moment, one-edge absolute counting can retain the full factor 1/(mm'). For any fixed compatible group lists and fixed displacement, its actual root class is modulo mm' times the group lcm, subject to the group squarefree and absence conditions. Ordinary roughness at the two positions and the selected affine root gives three distinct literals on an actual raw edge. The same direct CRT sieve, or a fixed small-power dimension-three upper sieve in the long interval, yields baseline joint count Z/(mm') times its group reciprocal factor and a cubic roughness density (with the usual singular factors if exceptional roots coincide for small primes). Summing over the normalized ordered group lists costs at most constant reciprocal mass: the normalizing powers V_g^{-M_g-t_g} precisely accompany one reciprocal draw for each distinct shared or unshared label. In the exact distinct case their sum is the probability of distinct draws under the specified harmonic label laws, at most one. This does not insert an extra square-root factor in the count. It is an **unsigned bound**, not a signed residual smaller than the count.

A positive real control shows why a blockwise raw cancellation should not be assumed once the two factor coefficients have fixed signs. Choose true prime m,m'≡1 mod12 in two disjoint proportional subintervals of the same large dyad, using PNT in the fixed AP; take k=6, e=(m'-m)/12. Take the small-factor orientation with Z/(mm') power-long. For any fixed compatible distinct raw shared and unshared group labels D_R,U_g,U'_g, require the stripped physical positions w,w+6 to satisfy

    w=m'h,   w+6=mh',
    U_*=prod_g U_g divides w,   U_*'=prod_g U'_g divides w+6.

Here U_g and U'_g denote the actual products of the ell_g unshared labels in their respective groups and are disjoint from each other, the shared labels and both large factors. These are compatible CRT pins, fixing one w class mod mm' U_* U_*'. The original z interval has w length comparable to Z/D_R, leaving power-long free length Z/(D_R mm' U_* U_*'). The genuine third integer is n=(2e h+1)/m=(2e h'+1)/m'. Positivity holds over this dyadic interval.

Choose a sufficiently small fixed power y=x^delta below the large rough factors. On its free progression, require true exact group-squarefree counts, h and h' rough outside group primes, and n rough up to y. These are actual residue exclusions of dimension at most three. For a pinned group prime in U_* or U_*' the squarefree requirement is one lift-exclusion in the free coordinate and n is already a unit. The other group primes (including D_R after stripping) are simply forbidden at the two unshared endpoints; n roughness adds at most one root. For ordinary primes q<=y the two quotient h,h' slopes are units except for already pinned coordinates; if q divides 2e the n condition is automatically a unit. For q=2, h and h' have coincident parity constraint (k=6) and n is odd. At q=3 the two h/h' roots coincide and at most one additional n root is forbidden. Every q>=5 has at most three roots, hence no local obstruction. All this is checked on actual h,h',n, not on an independently selected pair.

A dimension-three lower fundamental lemma on the free progression now gives at least a fixed multiple of

    Z/(D_R mm' U_* U_*' L^3)

integer rows. Indeed the local g(q)<=3/q for q>=5 has the uniform dimension-three product bound, the small primes leave a fixed positive fraction, the remaining sieve product is bounded below by a fixed multiple of (log y)^{-3}, and choose a small fixed positive-power sieve level below the free interval exponent, then delta sufficiently smaller. CRT remainder sums with <=3^omega(d) terms are negligible at this level. This constructs only rough h,h',n; it does not impose their full ordinary bands or e's original smooth allocation.

The normalized ordered reciprocal sum over the compatible group lists is 1-o(1) if A_min>2a, since J^2/P_min=o(1). Thus summing actual raw cylinders gives weighted positive ordered-list mass >=c Z/(mm' L^3), with the exact group counts. On true prime m,m' the usual rough prime-proxy coefficients have the same positive sign when their fixed parameters make them positive on primes; alternatively simply use positive fixed endpoint weights. At zero phases the raw block has no sign cancellation on this control. This is not a lower bound for the real full ordinary profile. It demonstrates that the roughness-only fixed true-label block itself can carry the full cubic baseline mass; a new cancellation statement must use the actual varying factor coefficients, or a verified comparison identity on the same masked population.

## 6. Why varying-factor aggregation is not automatic

Let m range over the actual R-rough part of a physical integer; since ordinary/group primes are strictly below R=x^sigma, this factor is unique on the true support. The endpoint projections onto m therefore are genuinely orthogonal, not a speculative decomposition. Nevertheless the operator obtained by imposing the pair-dependent affine n-mask has blocks depending on **both** m,m'. In the genuine off-diagonal rows m'-m=2ek, so for a fixed m' the other label has at most O(1+U/|k|) candidates in the same dyad. Direct block Schur/Cauchy using only a uniform fixed-block bound gives

    sum_{compatible m,m'} ||f_{m'}|| ||g_m||
       <= O(1+U/|k|) ||f|| ||g||.

Here U/|k| is normally comparable to E, a positive power of x on the adaptive allocation branch. Even a factor U^{-1/(2R)} in a fixed block norm, or arbitrary fixed L-power savings, does not repay this polynomial bound. Weighting label vectors by 1/m does not remove it on a common dyad, where those weights are comparable. The absolute counts of section 5 **do** sum with full factors 1/(mm') (and hence no such polynomial norm cost), but give no signed residual gain. Orthogonality of labels alone does not exchange these two estimates.

There is an arithmetic obstruction to the naive alternative of fixing the actual moving rough factor at every visit and then using the R42 root CRT replacement. The index span W=x^{o(1)} is smaller than every prime factor of such an m. If two distinct visited positions had actual rough factors sharing any prime q>=R=x^sigma, with q∤k, then q would divide their nonzero index difference, impossible. Thus, under the k-unit condition on **every** moving rough label (as in the compatible coprime blocks here), the true rough factors at distinct physical positions are pairwise coprime. Without that condition one must first separate their k-prime parts; the full-label conclusion is not automatic. Conditioning on d distinct such labels fixes a compatible root class modulo their product >=(c U)^d. For X<=x^C, and U a fixed positive power, after only O(1) distinct positions this modulus already exhausts the entire root interval. The long free progression needed for a relative CRT model no longer exists. This is precisely the many-new-position regime the R42 moment uses to gain densities; one cannot silently pay these moving labels as if they were independent polylog mark pins.

The fixed-(m,m') block result is therefore complementary to the large-row fixed ordinary-v cylinder in R40/R39, but not a proof of the required full factor-averaged Cauchy estimate. The tensor joint ordinary-profile mass, actual moving n-mask, and primitive fragment signed comparison must still be coupled at their real natural scale. A positive fixed-label raw roughness mass is not twin-prime supply. Twin-prime infinitude remains unproved.
