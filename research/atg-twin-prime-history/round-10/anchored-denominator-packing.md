# A fixed-width, anchored denominator-packing criterion for infinitely many upper twin primes

Paper deduction, 2026-12-28. Uses the actual common-window cluster and history tests in `round-09/repetitions.md` at commit `e4f788e`, and its individual prime-progression and fixed second-moment estimate (4). It does not assume a positive growth exponent for the supply of upper twins, a twin asymptotic, or independent primality of the forms. It is an equivalence criterion, not a proof of infinite twins.

## 1. The exact observable

Fix `0<τ<5/12`. As in Round 09, take `Q=6^n`, `h=Q²`, `B=2^h`, `Y=B^τ`. A cluster C is a set of actual primes in `(B/2,B]`, congruent to 23 modulo 30, whose increasing pairs satisfy the congruence, narrow-gap, equal-leaf-count/equal-full-history-trace and reduced-numerator cap from `repetitions.md §1`.

For its minimum p₀ and every other prime p∈C, let

    (p+2)/(p₀+2)=v_p/u_p,      gcd(v_p,u_p)=1.

Here u_p is the **reduced denominator of the ratio from the same physical minimum**. On positive integers use the metric

    d_×(u,v)=log(lcm(u,v)/gcd(u,v))
            =Σ_{r prime}|ν_r(u)−ν_r(v)| log r.

Let P_n(δ) be the largest number of these outgoing denominators in one cluster which are pairwise ≥δ log B apart in this metric (empty maximum zero). Then, for the single fixed constant

    δ=τ/32,

we prove

    #𝒰=∞  ⇔  P_n(δ)→∞,                                 (1)

where 𝒰={u≥7: u and u−2 are both actual primes}. In the infinite case, for every fixed k, the construction gives k targets at **all sufficiently large n**, with d_×(u_p,u_q)≥δ log B for every two of them. In fact every outgoing denominator in the selected cluster is itself ≥B^δ, and the same separation between denominators holds if the fixed initial prime is any of its members (where the ratio is oriented from that member). The pairwise reduced height cap of Round 09 is preserved. The minimum convention above is retained in defining P_n; the extra arbitrary-pivot property is stronger and optional.

### The finite-support direction is uniform, not an asymptotic lattice count

Suppose #𝒰=R<∞. By the exact trace cancellation in `round-08/cross-gap.md §1`, every u_p is supported on these R fixed upper primes. Since p>p₀, its reduced denominator is smaller than its numerator and hence <B^τ. Normalize the nonnegative weighted exponent vector by

    x_p(r)=ν_r(u_p) log r/log B,        r∈𝒰.

Then `||x_p||₁≤τ`, and `||x_p−x_q||₁=d_×(u_p,u_q)/log B`. The open ℓ¹-balls of radius δ/2 about a separated collection are disjoint and contained in the ℓ¹-ball of radius τ+δ/2. Taking R-dimensional volume gives the all-index bound

    P_n(δ) ≤ (1+2τ/δ)^R.                              (2)

Nothing about the distribution of the true primes or the certified-index lattice bounds is needed. This direction holds for every δ>0, and even if the reduced denominators came from unrelated eligible rows rather than one cluster, or if repeated ratios were allowed among the underlying prime pairs. In particular unbounded packing on any subsequence is sufficient for infinite twins. Unlike the exponential-in-log-B spectrum of Round 09, this finite-dimensional metric bound detects infinitude without a positive κ assumption.

## 2. Making disjoint marker blocks with macroscopically large height and microscopic ratio

For the inverse direction suppose 𝒰 is infinite. Fix α=τ/4. Let m be a sufficiently large but **fixed** integer; it will be chosen depending on the desired finite packing size k. Take m pairwise disjoint lists S_j of eight distinct actual upper primes, and also reserve other disjoint lists for the filler below. All lists are fixed before n→∞; in particular no supply rate is assumed, even if the next upper twin is arbitrarily huge.

In each list `S_j={s_0,...,s_7}` form the usual integer products

    s_0^(7J−Σ_{i=1}^7 a_i) prod_{i=1}^7 s_i^{a_i},
    0≤a_i≤J, J=floor(√h).

They are distinct by unique factorization, have the same total factor count, and log height O_{S_j}(√h). There are ≫h^{7/2} products. Partition them by residue modulo Q and by half-open log bins of width h^{-2}. There are only `O_{S_j}(Q (1+√h h²))=O_{S_j}(h³)` cells; hence some cell contains two distinct products. Divide both by their actual gcd and orient as u<v. The resulting coprime pair on S_j has

    Ω(u)=Ω(v),  u≡v mod Q,  0<log(v/u)≤h^{-2},
    log v=O_{S_j}(√h).

Both reduced factors exceed one for sufficiently large h (otherwise the log gap is at least log 2). Set

    ell_j=floor((α/m) log B/log v),
    U_j=u^{ell_j},  V_j=v^{ell_j}.

For all sufficiently large n, with the lists and m fixed, these are still coprime and equal-degree, congruent modulo Q, and

    (α/(2m)) log B ≤ log U_j ≤ log V_j ≤ (α/m) log B,
    0<log(V_j/U_j)≤ell_j h^{-2} ≪ (α/m) h^{-1}.       (3)

Indeed the loss from taking the integer floor is at most log v=O(√h)=o(h), and the increase of the small log ratio under taking the power is at most `(α/m)(log B/log 2) h^{-2}`. The logarithmic height has thus been amplified to a fixed fraction per block, while the ratio is narrower than 1/Q even after summing over the m blocks.

Take a binary code E⊂{0,1}^m of minimum Hamming distance at least m/4 and cardinality exponential in m. The elementary greedy packing of binary strings provides such a code: the deleted Hamming ball of radius floor(m/4) has size at most exp(m H_bin(1/4)+O(log m)), where `H_bin(1/4)<log 2`. All codewords and all block lists are fixed as finite index sets; only U_j,V_j depend on the actual Q.

For a codeword ω define its marker product

    W_ω=prod_j Z_{j,ω_j},  Z_{j,0}=U_j, Z_{j,1}=V_j.

Every marker has log height at most α log B, and all markers have the same factor count and residue modulo Q. Their log spread is O(1/h) by (3). Distinct markers are distinct by the disjoint supports and coprimality in each block. Crucially, they encode separated **denominators from any pivot**, not just a large pairwise numerator. Fix a pivot word ω₀. On block j the reduced denominator in `W_ω/W_ω₀` consists of the entire pivot factor `Z_{j,ω₀,j}` if ω_j≠ω₀,j and of 1 otherwise, since U_j,V_j are coprime. For any two different target words the two denominator projections thus differ in exactly the Hamming-distance-many blocks of the two target words, independently of the pivot. Hence their logarithmic lcm/gcd distance on the marker blocks is at least

    (m/4)(α/(2m)) log B = δ log B.                    (4)

Likewise any target word unequal to the pivot has reduced denominator at least B^δ. Multiplying each marker by arbitrary additional factors on a support disjoint from every marker block can only add to these distances, since the reduced denominator's marker projection is unchanged. The log scale and δ are independent of m and the target cardinality k.

## 3. One common parameter supplies many separated groups of genuine primes

A finite set of pairwise separated slopes alone is not enough to invoke the individual AP estimate: its number can be a very large constant but its expected simultaneous prime hits still tends to zero. Therefore use a distinct filler support of five fixed upper primes, disjoint from all the marker blocks. Form equal-degree products with log height at most α log B using the same exponent box as above but exponents up to floor(c h), with a sufficiently small fixed c depending on this list. Pigeonhole modulo Q and log bins of width 1/(16Q). There are ≫h⁴ products and O(hQ²)=O(h²) cells. Hence a common cell V has

    N_V=|V| ≫ h²,   N_V=O(h⁴),

all its elements having the same degree and residue and log spread ≤1/(16Q). For each marker form the whole group of possible slopes

    { W_ω v : v∈V }.

The groups are disjoint by their actual factor support. All combined slopes are supported on fixed upper primes, have log height ≤2α log B<τ log B, the same total degree and residue modulo Q, and total log spread ≤1/(4Q) eventually. Hence they are legitimate inputs to exactly the individual progression + moments construction `round-09/repetitions.md §3` with fixed smoothness exponent D=2 and any fixed τ<σ<5/12. The exceptional prime e=e(B) in the individual progression estimate tends to infinity along exceptional indices, so eventually avoids every selected fixed list. The common multiplier A(t) there (including its low-prime presieving factor) and its parameter interval [x,2x) are used for the **entire** combined list. Every successful prime value is a member of one actual cluster at that t.

Let K_ω(t) be the number of actual prime outputs in group ω, and put ρ=(log h)/h. The single-form and two-distinct-form estimates of that construction give, for a uniform actual integer t in [x,2x),

    E K_ω ≫ N_V ρ,
    E K_ω² ≪ N_Vρ + N_V² ρ².

Since N_Vρ→∞, Cauchy/Paley–Zygmund yields `Pr(K_ω>0)≥c_*>0`. The constants are uniform across all the groups: the lower estimate uses the uniform individual AP estimate at fixed σ,D and the common presieve whose Euler factor is ≍log h, and the upper bound is the fixed j=2 sieve, with its discriminant log O(h) uniformly for the slopes in this fixed height range. Neither constant worsens with the number of groups, though the starting n can depend on the chosen finite lists. No growing-dimensional simultaneous prime theorem is being used.

The expected number of occupied groups is ≥c_*|E|. Choose m large enough, **before** taking n large, that the code has ≥4(k+1)/c_* words. In fact at least a fixed positive proportion of t have at least k+1 occupied groups, since the occupied count is always ≤|E| and its expectation is ≥c_*|E|. Fix such a t. Choose one actual prime output from each of k+1 different occupied groups. All belong to this common cluster and are distinct. For its true smallest prime apply (4); the common multiplier A(t) cancels, and the actual remaining filler support is disjoint from all marker blocks. Thus the k outgoing reduced denominators satisfy precisely the required lcm/gcd separation. This proves the infinite direction in (1) at all sufficiently large n, without invoking any growth exponent κ>0 or controlling its rate.

## 4. A simultaneous strengthening: arbitrary fixed log-power repetitions of the same separated shape

One can additionally require many disjoint copies of the separated shape inside one actual cluster, for every fixed desired exponent a>0 and cardinality k+1. This is not needed for the equivalence (1), but connects to the actual Round 09 repeated-configuration observable. No stronger prime correlation theorem or DRC hypothesis is required.

Keep the same marker construction and first filler V. Add a second filler list W on r disjoint additional upper primes, where the integer r will be sufficiently large but fixed depending on k,a. By the same equal-degree box and common log/residue cell construction, with height cap α log B and log bin width 1/(16Q), obtain

    N_W=|W| ≫ h^{r−3}.

Now all possible input slopes are `W_ω v w`, for ω∈E,v∈V,w∈W. Distinct products remain distinct by disjoint supports. Their total log height is ≤3α log B<τ log B, and log spread ≤1/(4Q), with a common factor count and residue. Use the same entire-list common parameter construction again. For each fixed column w and group ω, the N_V slopes have the same individual and second moment estimates as before, uniformly in w. Hence for each fixed column, at least a fixed positive proportion of t have ≥k+1 occupied groups within that column. Average over the common t and all columns: there exists one t with ≫N_W successful columns. Inside each successful column choose a tuple of k+1 actual successful row indices `(ω,v)` from distinct groups; order them by their row products `W_ω v`. There are at most `(M N_V)^{k+1}=O(h^{4(k+1)})` possible row tuples, M=|E| fixed. If `r−3>4(k+1)+a`, some one row tuple therefore succeeds on at least h^a distinct columns, for all sufficiently large n. In this one cluster the actual primes in each such column form the **same** primitive shifted shape (the column w and common A(t) cancel); different columns use disjoint actual primes by the disjoint support of W from all row products and injectivity of the output form in its product. Every copy has the same denominator separation (4), at any chosen pivot.

One may moreover require every pair label throughout the selected cluster to be frequent in the full window at the Round 08 threshold `B^(1−τ)/h³`. In either construction the number of possible slopes is polynomial in h with fixed lists, and their height is ≤B^(3τ/4). The common parameter length therefore satisfies `x≥B^(1−3τ/4−o(1))`. For each fixed pair of slope indices, a globally rare label removes at most `B^(1−τ)/h³` parameters t (different t give different rows). The union over all pairs of indices is o(x). The above positive-proportion and positive-mean arguments persist after removing these parameters; in the repeated-column case each removed t accounts for at most N_W columns. Thus the same construction can supply frequent labels, while the essential repeated shapes here are disjoint **inside one cluster**, not just across different cuts or parameters.

## 5. A weaker average observable and the distinction from a single large denominator

The finite packing bound does not require full pairwise separation among every originally retained root. For example, fix δ>0 and take any common anchored cluster, with an arbitrary finite selected set of other root indices (including potentially equal reduced denominators). Let ε be the fraction of ordered pairs, **including the diagonal**, whose outgoing denominators have `d_×(u_i,u_j)<δ log B`. Maximal δ/2-separated packing of this set gives a cover by balls of radius δ/2; assign each index to one covering ball. Points assigned to the same ball have distance <δ log B (use the open radius δ/2 convention; if equality occurs, one can take a maximal packing at a slightly smaller radius). If its size is m, Cauchy gives ε≥1/m. Under finite support m is bounded uniformly by (2) with δ/2. Hence a sequence of genuine clusters with ε→0 is already sufficient for infinite twins, even without demanding every pair be separated. Conversely the infinite-case construction supplies such sequences at the same fixed δ, using k→∞ by a slow diagonal choice after its finite-list theorems. This yields an equivalent vanishing-close-pair criterion with no quantitative growth rate.

A single large reduced denominator, or a positive average distance alone, is not the asserted metric-entropy criterion. In finite dimensions two well-separated clusters of densely many points may have a positive average distance while their fixed-scale packing number stays bounded. The established positive-log-power counts and repeated shapes in Round 09 on a fixed finite color list are likewise compatible with (2). The new observable specifically demands unbounded **fixed-fraction logarithmic separation** of outgoing denominators, using all their genuine factor exponents, and can be realized by the above block codes even if the upper-twin supply has exponent κ=0.

## 6. Optional refinements of the scale and finite dimension

The explicit δ=τ/32 was chosen to leave ample height room, preserve all window-frequency and repetition strengthenings, and avoid optimizing the code. For the bare separation equivalence (and the same fixed-power disjoint repetition without the window-frequency clause), the method actually works at every fixed

    0<δ<min(τ,5/24).

Choose α with `2δ<α<min(2τ,5/12)` and then a small fixed ε>0 with `α(1/2−ε)>δ` and `α(1/2+ε)<τ`. Use marker block height α log B/m instead of τ log B/(4m). For fixed arbitrarily many codewords there exists, for sufficiently large finite m, a binary code all of whose pair distances lie in `[(1/2−ε)m,(1/2+ε)m]`: sample finitely many independent uniform strings and use the elementary binomial tail bound and union bound over their finitely many pairs. Choose the one or two filler height budgets small enough that both the total **absolute** slope log height stays strictly below `(5/12) log B` and every reduced pair log numerator/denominator stays below τ log B: the marker pair contributes at most `α(1/2+ε) log B` by disjoint blocks, plus the filler budgets. The individual AP + moments construction is then applied at a fixed absolute slope exponent τ' strictly below 5/12 and above their actual absolute heights; the pair height cap defining the original cluster is checked separately. Its constants are uniform at that fixed τ'. Each pivot-denominator distance is at least `(α(1/2−ε)−o(1)) log B` by the more precise floor estimates in (3), hence exceeds δ log B. This proves the claimed wider fixed range. When the absolute slope exponent exceeds τ, the parameter length need not justify the original full-window rarity union bound, so no frequency clause is claimed in that case.

There is also a dimension refinement of (2) for denominators in one actual narrow cluster, due to the independent-auditor observation. Under finite support S of R≥2 upper primes, put g equal to the gcd of *all* its shifted integers p_i+2, and x_i=(p_i+2)/g. Each x_i is supported on S: any positive valuation in x_i has zero valuation in some x_j by primitivity of the tuple, and thus survives in an actual reduced pair ratio. The equal-degree condition of the history cancellation gives Ω(x_i) independent of i. Normalize `z_i(r)=ν_r(x_i)log r/log B`. Then z_i are in the nonnegative ℓ¹ ball of radius 1+o(1). Their differences satisfy

    Σ_r (z_i(r)−z_j(r))/log r = 0,
    |Σ_r (z_i(r)−z_j(r))| = O(1/(Q log B)).

The second equality is the actual narrow-gap estimate. For a fixed pivot z₀, the outgoing denominator vector is coordinatewise `(z₀−z_i)_+`; its pairwise distances cannot exceed those of z_i. Choose two distinct colors r_1,r_2. Solving the displayed pair of linear relations for those two coordinates of a difference gives

    ||z_i−z_j||₁ ≤ C_S ||(z_i−z_j) restricted to S\{r_1,r_2}||₁
                         +O_S(1/(Q log B)).

The coefficient matrix is invertible because log r_1 ≠ log r_2. Thus fixed δ denominator separation implies δ/C'_S separation of the projected R−2 remaining coordinates at all sufficiently large n. A compact-ball packing in R−2 dimensions gives the uniform bound `P_n(δ)≪_S(1+1/δ)^(R−2)` for each fixed δ>0, after absorbing the finitely many small scales. Dimension zero means at most one separated target for sufficiently large n. The earlier bound (2) remains simpler, explicit, and applies to unrelated rows too; this sharper dimension uses the exact **one cluster** history and log constraints.
