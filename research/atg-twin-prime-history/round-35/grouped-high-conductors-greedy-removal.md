# R35: grouped conductor frames and removal of a full intermediate high-conductor range

This note builds on R34 `high-conductor-pinned-column-blocks.md`, on the same physical adaptive allocation of #011. The original e,h,n,d, actual weight W, and fixed-power rough support are retained. The new argument is a finite operator estimate, not a GRH prime-correlation estimate. Its stronger form uses the genuine geometric ordinary-slot bands. It applies to fixed logarithmic slack S=L^K or polynomial slack S=x^ε as in R32, and it removes a whole explicit **intermediate** conductor range. No general projection on the remaining positive exceptional space is asserted.

Use common positions m∈I≈[U,2U), UV≈x, U/V power-large, D≤x^θ, d~D, E=U/(DS), actual e∈[E L^{-C_s}, E], q=2ed≈U/(S L^{O(1)}). As in R34 retain the R-rough rows and all actual column values; q is R-smooth. For log-uniform estimates use the harmless physical τ(mn+2)>L^B deletion of R34 (its omitted signed bilinear mass is ≪_A x L^{-A}; recompute the original trace bounds on the retained subset). Thus every nonempty q, and each of its divisors, has τ(q) log-bounded uniformly, since τ(e) is log-bounded by the ordinary slot count. The R34 Taylor common-phase approximation has power-small operator error with modes e(ℓt)t^j, 0≤ℓ≤M≪S L^C, 0≤j≤O(L/log L), and all relevant coefficient ℓ² norms log-bounded independently of S. In this note all conductor families consist only of actual divisors f of some nonempty column's modulus q, with f>V. For exact character component W^{(f)} use the formula (6) of R34 on the R-rough rows. We may prove operator estimates in the common Taylor synthesis and pay its power-small error at the end, even for sums over all polynomially many conductors.

## 1. Joint synthesis for common denominators, or pairwise small lcm

For a specified family \(\mathcal F\) of distinct primitive conductors, let A_F synthesize all primitive characters χ modulo f∈F with the common modulation family e(ℓ t)t^j. Let B_F be the stacked coefficient maps of R34, so the sum of the actual primitive components W_F=sum_{f∈F}W^{(f)} is approximated by A_F B_F. We prove two joint bounds, stronger than summing the individual O(U) synthesis bounds.

If all f in F divide one common denominator Q, the exact primitive Gauss expansion embeds each χ into the reduced additive frequencies a/f=a(Q/f)/Q, (a,f)=1. Within one f the coefficient vectors of the primitive chars are mutually orthogonal, with squared norm φ(f)/f≤1, and distinct f have disjoint reduced-rational frequency slots. Thus this embedding is a contraction on coefficient vectors (separately for each common phase). Grouping m mod Q, the resulting integer-phase polynomial in t is sampled on an AP of spacing Q/U. The upper sample norm is O(U/Q+M+1) times its coefficient norm, by the elementary variation/orthogonality estimate in R34 (split a possible circular-end wrap). Orthogonality of the additive characters over the full Q residue classes and Cauchy over the log-power monomial degree give

\[
                  \boxed{\ \|A_{\mathcal F}\|^2\ll (U+QM)L^C .\ }            \tag{1}
\]

The bound remains true after restricting to R-rough rows. It is independent of how many conductors divide Q; Q need not be an actual column modulus.

There is a stronger spacing version. Suppose only that every pair of conductors in F (including equal conductors) satisfies [f,f']≤H_F. Distinct reduced rationals of these denominators then have circle spacing ≥1/H_F. With the common phase grid e(ℓt), the shifted frequencies on the m interval are a/f+ℓ/N, N=U+O(1), up to irrelevant initial phases. In a circle arc of length 1/N, each base rational contributes at most O(1) shifts, and only base rationals within an arc of length O((M+1)/N) can contribute. Hence the multiplicity in every such short arc of the shifted-frequency multiset is at most C(1+H_F M/U). For the additive synthesis put a fixed smooth upper bump on the m interval and apply Poisson summation: its Gram entries are bounded by O(U(1+U||ξ−ξ'||)^{-2}), with negligible aliases (equivalently periodize the decaying Fourier kernel). Summing this bound in consecutive short arcs around any one frequency bounds the absolute row sum by O(U+H_F M). The primitive-character embedding and the monomial factor give

\[
                  \boxed{\ \|A_{\mathcal F}\|^2\ll (U+H_{\mathcal F}M)L^C .\ } \tag{2}
\]

This needs no bound on the global lcm of the whole family. In particular it covers (1), as well as some much larger families. Repeated shifted frequencies are accounted for in the same local multiplicity, not declared independent.

## 2. Actual coefficient incidence and the aggregate/centered operator

Partition a specified conductor collection into disjoint groups F_i, with either common Q_i or pairwise lcm bound H_i as above. Let Z_i denote Q_i or H_i respectively, and w_i=1+Z_i M/U. The horizontal concatenation of group syntheses has norm squared at most their summed upper bounds, O(U L^C∑_i w_i). The stacked B_F map still has the R34 norm bound O(S/U·L^C), irrespective of the number of groups: each B_f acts only on columns c with f|q_c and each q_c has at most τ(q_c) log-bounded eligible conductors. Apply this to the exact sum of character components (after paying the power-small common-Taylor approximation error). It follows that

\[
                  \boxed{\ \|W_{\cup_i F_i}\|^2
                              \ll S L^C\sum_i w_i .\ }                       \tag{3}
\]

This may be much better than the R34 linear bound in the number of conductor **values**. It does not assume the families' ranges to be orthogonal. A group with Z_i≤U/S times a fixed log power costs one S-sized block up to log powers. For the uncompressed aggregate this immediately gives the small Gram correction by the same mixed bound as R34:
\(\|WW^*-(W-W_{\cup F_i})(W-W_{\cup F_i})^*\|\le2\|W\|\|W_{\cup F_i}\|+\|W_{\cup F_i}\|^2\), and ||W||²≪VS L^C.

For the actual separately compressed HΣ, keep d fixed first. The R34 coefficient-map bound at fixed d and f is O((S/U)(s_f/D)L^C) in squared norm, with s_f=(f,d) (the type is fixed and f>V makes the n classes distinct). Put

\[
                          g_i(d)=\max_{f\in F_i}(f,d).
\]

Within one group the coefficient stack norm costs at most (S/U)(g_i(d)/D)L^C, again by each column's τ(q) bound. Thus ||W_{F_i,d}||²≪(S/D)w_i g_i(d)L^C. Among all groups each column has nonzero components in at most τ(q) groups, since the conductor sets are disjoint. Cauchy over the groups **at that column in the adjoint norm** then gives the summed estimate

\[
 \sum_{d\asymp D}\|W_{\cup F_i,d}\|^2
                \ll S L^C\,\mathcal J,\qquad
 \mathcal J=\sum_i w_i\frac1D\sum_{d\asymp D}g_i(d).                        \tag{4}
\]

The actual d-separated Gram corrections, then the diagonal removals and Q_d-compressions, are bounded by

\[
          \boxed{\qquad S L^C(\sqrt{V\mathcal J}+\mathcal J).\qquad}          \tag{5}
\]

Indeed use ||W_d||²≪(V/d)S L^C and Cauchy in d with ∑_{d~D}1/d≪1. Diagonal removal costs at most the corresponding Hermitian Gram difference and Q_d is contractive. This keeps the same physical residue compression as R32; it is not a compression of an already aggregated new matrix. In particular if \(\mathcal J\ll V/L^B\) with B sufficiently large after the desired accuracy, the groups' removal is small at the physical threshold VS L^{-A} in operator norm.

For common-denominator groups g_i(d)≤(Q_i,d), and

\[
                  \sum_{d\asymp D}(Q_i,d)\ll D\tau(Q_i).                    \tag{6}
\]

This does not license replacing τ(Q_i) by a log power without checking its structure. If Q_i is one actual q or lcm of a fixed number of actual q's it is log-bounded after R34 trim; for any Q_i of polynomial height it is only x^{o(1)}, enough with fixed power margins but not an arbitrary-log proof. For pairwise-lcm groups we keep the actual max-gcd factor in (4) unless a stronger structural estimate is available. The next section provides it for a whole interval of actual conductors.

## 3. Deterministic greedy divisor grouping: removal of all intermediate conductors

Let F>V be a dyadic conductor scale and let the collection consist of **every actual conductor value f in [F,2F)**. All such f are R-smooth in the compatible fixed-power proxy setting. For a parameter A with 1≤A≤F, choose from each f its divisor a as follows: list its prime factors with multiplicity in increasing order and multiply successively until the product first reaches A. This is a deterministic unique choice, always existing from f≥A, with

\[
                                A\le a\le AR .                              \tag{7}
\]

Put g=f/a and choose the unique dyadic bucket A_j=2^j A with A_j≤a<2A_j. Group by the pair (g,j). All conductors have been assigned once, not sampled independently. Each nonempty bucket with a≈A_j has g in [F/(2A_j),2F/A_j], so its number of possible g is O(F/A_j) (since A_j≤2F on any nonempty bucket). Summing the geometric series gives **O(F/A) groups total**, not a separate log-power cost per possible divisor tuple. If f=g a and f'=g a' in the same group,

\[
                [f,f']\le g a a'\ll F A_j\le F A R.                        \tag{8}
\]

Consequently all groups have w_i≪L^C provided F A R≤U/S times a fixed log power. This uses pairwise spacing, not a false assertion that their global lcm is small.

In the general R-smooth case g_i(d)≤(g,d)min(2A_j,2D) in each of these groups. The core g divides an actual q because the group is nonempty, so τ(g) is log-bounded on the retained physical matrix. Thus (6) implies ∑_d g_i(d)≪D² L^C. Choose A=(DF/V)L^B. For the fixed strictly unbalanced R32 range D≪V by a power, so A≤F for large x. Then (4) yields \(\mathcal J\ll V L^{-B+C}\). The height budget F A R≤U/S holds as long as

\[
                     F\le \frac{\sqrt{UV/(S D R)}}{L^{B'}},                 \tag{9}
\]

where B' is taken sufficiently large after the desired accuracy. Thus all such conductor values at every dyad above V can be removed simultaneously from HΣ with operator error O(VS L^{-A_0}) for arbitrary fixed A_0, by summing O(L) dyads and increasing B. This is a genuine positive all-conductors-in-range statement, not a selective sparse-families premise. If only the uncompressed target is needed, choose A=(F/V)L^B and omit the D loss in (9), since (3) does not require (4).

### The actual ordinary-band geometry removes both the D loss and the larger R overshoot

In the source ordinary allocation every prime of e lies in one of the ordinary bands

\[
 [x^{c_1 s'2^{-j}},x^{c_2 s'2^{-j}}],
 \qquad j=0,1,\ldots,j_x,
\]

with at most the fixed r_0 slots per band, counted with multiplicity. The largest ordinary prime exponent is η_0=c_2/[r_0(c_1+c_2)], and we write P_0=x^{η_0}<R using the compatible fixed-power redesign. If a prime in e is at most 2D, its band's lower exponent is at most log(2D)/L≤θ+O(1/L). Summing the **geometric tail** of all such bands' complete logarithmic upper slot bounds gives

\[
 \log\bigl(q_{\le2D}\bigr)
   \le \log(2d)+2r_0(c_2/c_1)\log(2D)
   \le C_{\rm geom}\,\theta L+O_{\rm geom}(1),                 \tag{10}
\]

where q_{≤2D} denotes the full part of q=2ed supported on these primes, including powers, and one may take C_geom=1+2r_0 c_2/c_1 with a harmless enlargement. All d-primes are in that small part; no assumption of squarefree ordinary-slot products is used. This is a stronger statement than generic R-smoothness. Choose θ after the fixed geometry, sufficiently small that C_geom θ < b_*/2 for the fixed V≥x^{b_*} of the actual extraction. Then every f in dyad [F,2F), f>V, dividing an actual q has its full part of primes greater than 2D of size ≥f x^{-C_geom θ}/O(1). This exceeds A=(F/V)L^B for every fixed B and all large x. Thus redo the deterministic greedy choice in (7), but **using only primes greater than 2D**; all those primes come from the ordinary e slots, and individually they are ≤P_0. The choice exists for every actual conductor, and now

\[
             A\le a\le A P_0,\qquad (a,d)=1\quad\text{for every }d\asymp D.    \tag{11}
\]

Group exactly as before by g=f/a and dyadic a bucket. Each group has g_i(d)=(g,d) since f=g a and a is coprime to all d in the dyad. Thus ∑_d g_i(d)≪D τ(g)≪D L^C. Pairwise lcm is ≪F A P_0. The total grouping cost in (4) is now ≪(F/A)L^C≪V L^{-B+C}, with no factor D. The height budget requires only F A P_0≪U/S, not F A R.

We have proved the stronger compressed result:

\[
 \boxed{\quad \text{Remove all actual }f\text{ in }V<f\le
      \frac{\sqrt{UV/(S P_0)}}{L^{B'}}\text{ from the physical column expansion,}
 \quad \|H_\Sigma-H_\Sigma^{\rm rem}\|\ll_{A_0} VS L^{-A_0}.\quad}              \tag{12}
\]

Here H_Σ^{rem} is the actual separately compressed off-diagonal Gram built after subtracting exactly these primitive-conductor components; the original e,h,n and weights are not replaced by a model. The log exponents B,B' are fixed after the accuracy A_0 and the geometry, independent of S. To pass from one dyad to the whole range, use the disjoint dyadic family assignment above, sum the grouping cost in (4) over O(L) dyads and choose B sufficiently large before applying (5). Tiny partial end dyads can be included in the same estimates. All actual primitive conductors counted in a group are covered, not a randomly chosen subset. The removal of classes below V available from R31/R33 remains a separate result on the signed test, and is not required to assert the operator estimate (12) for this intermediate range.

For U=x^{1-v+o(1)}, V=x^{v+o(1)}, S=x^ε, the cutoff (9) has exponent (1−ε−θ−σ)/2; the stronger (12) has exponent (1−ε−η_0)/2, up to the fixed log margin. Compare the earlier prime-n low-frame cutoff max(V, sqrt(U/S)V^{1/4}) up to logs. The general new cutoff is larger in power than its latter branch if θ+σ<v/2; the geometric improvement needs only η_0<v/2 (and C_geom θ < b_*/2 as stated). It also exceeds V when U/(S P_0)>V by a fixed power, as in the strict lower-compact unbalanced range with small σ,ε and v≤1/3. By choosing large fixed r_0 in the compatible redesign the overshoot exponent η_0 can be made small before θ and the allocation constants are selected. We do not extrapolate this to a balanced range or choose a parameter after its geometry-dependent bound was used.

As a simple special example of (8),(11), a common core g with conductors g p for primes p in [Y,2Y], p>2D, p not dividing g, and gY²≤U/S times log powers, has one S-sized group cost, even when the common lcm of all these conductors is enormous. Our greedy rule generalizes this variable-prime grouping to all actual conductor values in the explicit range and to composite selected cofactors as well. No independent supply of these conductors or artificial q values is presumed.

## 4. The remaining top-conductor range: a precise synthesis limitation

The preceding removal is not a cover of the entire high-conductor collection. In the genuine source e is odd (its ordinary primes exceed 2), so the largest possible primitive conductor of q=2ed is f=q/2=ed, which is odd and on the full top scale U/S up to fixed log powers. Primitive characters of that conductor really exist. Their number is multiplicative, with local count p−2 at p||f and p^{a−2}(p−1)^2 at p^a||f, a≥2. Since p is odd, the product gives φ^*(f)≫f/L^C by the usual reciprocal prime sum bound. In particular the actual top conductors do not vanish from the unit-character expansion by smoothness or conductor parity.

For a collection of J distinct such top conductors, a common-denominator group Q≤U/S times log powers contains only log-power many of them: each Q/f is a positive integer of log-power size. Even the pairwise-lcm condition at this height has the same limitation. Fix a top f_0 in one group; [f,f_0]≤U/S times logs forces both f/gcd(f,f_0) and f_0/gcd(f,f_0) to have log-power size, so there are only log-power many possible ratios f/f_0. This is a bound on actual top-value grouping, not a generic graph analogy.

Moreover the joint synthesis bound cannot generally gain a power over J U just from spacing if it retains the **full** top-conductor dictionary. For each such f include all its primitive characters and common phase modes ℓ=0,…,M (the j=0 Taylor terms already suffice), with M≥cS as in the actual grid. Choose any supported R-rough integer m in I (e.g. a sufficiently large prime in that dyad). Every such character and phase then has modulus one. The corresponding diagonal entry of A_F A_F* is at least

\[
                           (M+1)\sum_{f\in F}\varphi^*(f)
                                \gg U J/L^C .                              \tag{13}
\]

Thus the full synthesis norm's linear top-conductor cost is sharp up to log factors on the actual R-rough ambient space. This is **not** a lower bound on A_F B_F or on the signed α quadratic: the actual coefficient map may suppress modes and its different component ranges may correlate. It identifies what spacing of the complete dictionaries alone cannot buy.

For a sufficiently populated actual dyad this distinction is quantitatively relevant. If its total absolute physical row mass is ≫UV L^{-C}, there must be ≫(U/S)L^{-C'} distinct active q values: per q there are at most τ(q) log-bounded (e,d) pairs, O(V) n labels, O(S L^C) m points and log-bounded weights. Their top f=q/2 are distinct. Covering all those top f by groups of the height used in (1) or (2) therefore costs at least (U/S)L^{-C''} groups, which is larger than V by a power in the strict physical triangle range. This last count is conditional on that mass bound on the specific cohort; we do not infer that every divisor dyad has it. It explains why the intermediate-range theorem cannot simply be extended to the top by declaring more common denominator groups.

The new rigorous gain is (12), using actual smooth divisor geometry to remove an entire intermediate-conductor interval in the original compressed operator, and the separate exact grouped estimates (1)–(6). The remaining high top conductors above this cutoff, their coefficient-map correlations, and the true α projection on the R32 positive exceptional spectrum are still unproved. No full masked Type II or twin-prime lower bound is claimed.
