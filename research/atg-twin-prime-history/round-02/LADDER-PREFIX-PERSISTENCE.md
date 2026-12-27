# Unconditional growing persistence of every low ladder tip under all legal choices

Paper deduction from GROWING_FORK_LADDERS.md, with the original all-legal edge graph q|v²−1, q≤min(w,p(v)²). This verifies genuine new early motion, not completion to true endpoints. Use the paper's scales L=log X, H=log L, A=L^{1/10} (its B), k=floor(log H), and the actual 2k low tips. Let

    T = exp(L^{1/50}),     h = floor(H/(100 log H)).

For sufficiently large X, on a positive proportion of good cuts remove o(n_*) roots. Every remaining root has the following property simultaneously for its 2k low tips:
1. All legal paths from each tip continue through h moves, no endpoint at or before h is an original stop, and all labels of their first h moves are ≤T.
2. For ANY two **different** tips, whether in the same or different retained roots, their complete sets of positions reachable in ≤h moves are disjoint. This includes different elapsed times and starts. There is no claim about disjointness between two choices from the same tip.
In particular even selecting one arbitrary legal h-step continuation for each tip yields 2k n_* pairwise disjoint actual physical paths, where the initial specified ladder prefixes have been forgotten. This is unconditional. Unfortunately h grows too slowly for a time-stop packing budget to imply a true endpoint, and a single later path could still merge with many earlier paths.

The proof below counts configurations of real labels and uses only fixed-dimensional (at most four-form) upper sieves. Repeated label pins are never charged twice as independent. The high mark windows aren't used as continuation arms. The single polynomially rough relay per root is indispensable to the estimates.

## 1. Joint word counting with already pinned scaffold labels

A ladder fixes 4k distinct primes in its prescribed low bands, all in (A,A²], together with its two high marks α,β. The low labels are 1 mod the paper's W, hence their displacement is prime minus 1. The full offsets of all its sites are affine combinations of its low labels with integer constants. Each low tip has a final label λ=c_i or d_i that occurs with coefficient −1 in that tip's offset and in NO other tip offset. The source v_i of that label depends only on the q_j,r_i and not on any c_j,d_j. All its positions are multiples of 6.

Given the numerical scaffold labels, represent h-step continuation words by the choice at each step of a known scaffold prime, a previously used new prime, or a new prime ≤T. A fresh prime has at most two signed source pins. Each distinct prime is assigned its first prescribed pin and costs its reciprocal in the CRT bound, even if it is later used again. If a prime is reused no additional reciprocal cost is taken. Charging the number of possible fresh prime choices in harmonic weight and the number of already named labels gives at most

    (C H + 8k + 2h + 4)^{j+j'} ≤ L^{.02+o(1)}

for two words of lengths j,j'≤h; for one word the analogous bound is L^{.01+o(1)}. Here Σ_{p≤T} 2/p≪ log log T=H/50. Include all shorter words, all start-tip roles (O(k²)), residue mod 6 signs determining displacements of non-scaffold labels, and the two mark roles, at a multiplicative L^{o(1)} cost. This enumeration may discard some legal conditions; it does not count a reuse as a new independent prime test.

For each low band the harmonic sum is at most an absolute constant by prime Mertens; for either high polynomial band the harmonic sum is O_δ(1). To upper-bound a one-ladder count by dropping low roughness and uniqueness restrictions, summing the 4k actual band pins thus costs at most C^{4k}=L^{o(1)}. For two ladders low bands still match by role: when enumerating the second ladder's pin there is at most one previously fixed scaffold prime in that band, from the first ladder, and otherwise its new-prime harmonic sum is O(1). Thus the upper bound C^{8k} also holds including all potential reuse between the two scaffolds. This deliberately sacrifices the lower-bound rarity factors of the selected cohort; the estimates below have a positive power of L saving to pay for them.

The CRT modulus of all distinct pins for one or two ladders and two continuation words is ≤ X^{20δ} A^{16k} T^{2h}=X^{20δ+o(1)}. With an additional possible new first-large legal prime s≤w the corresponding one-ladder modulus is ≤X^{1/2+10δ+o(1)}. For sufficiently small fixed δ, the length in the residue class absorbs the uniformly summed squarefree remainders of the upper sieve at level X^{1/10}, even after its inverse powers of L. The count is per fixed numerical prime tuple and choices of signs, so we never freely reweight a sieve estimate by an adaptively selected word population. Given the tuple, all source offsets in both words are fixed, including a second root offset when a meeting relation fixes it.

Use the usual fixed-dimensional upper sieve with all pinned primes omitted, losing at worst H^{O(1)}: their number is O(k+h) and the product of the inverse omission factors is bounded by a fixed power of that number (the small primes 2,3 are already prescribed by the lattice). For two distinct physical centers with difference C0∈6Z, C0≠0, the exceptional local product for the four forms is at most H^{O(1)} uniformly for |C0|=O(X), by splitting at L² in the prime factors of C0(C0−2)(C0+2) and using Mertens below that threshold. Thus a one-relay upper sieve contributes O(L^{-2+o(1)}) relative to its pin progression and a two-relay sieve O(L^{-4+o(1)}). For two centers with mixed roughness cutoffs p(u)≥X^{3δ} and p(v)≥sqrt(s) (s a legal label), the same dimension≤4 upper sieve (two forms above the smaller cutoff, four below it) contributes O(L^{-2+o(1)}/(log s)^2). One can take fixed small powers of X and of s as the actual sieve cutoffs; capping the second by the first only costs a constant depending on fixed δ, since s≤w. These are the classical fixed-dimensional sieve uses already detailed and sourced in the pinned core/ladder documents.

## 2. Actual h-step paths exist with small-enough labels

Find the first legal label s>T within the first h moves, or any original stop at a site reached in ≤h moves before the first such large edge. Its current source v is strictly below the relay u by an initial low tip offset plus cumulative descent ≤3A²+h(T+1)=X^{o(1)}. It cannot be u, and lies far above the boundary sources (all ladder relays satisfy u≥J+2.1w). Thus an original stop here is a true endpoint and has p(v)>w. For a large edge, s is not a low scaffold label or earlier word label. It cannot equal either high mark at u: two signed hits at the same prime would force u−v≡0,±2 mod s, impossible since u−v is a positive nonzero multiple of 6 of magnitude o(X^{3δ})<s−2 for such a shared mark.

For a new large label, add one pin at v and the mixed roughness upper sieve from §1, since legality implies p(v)≥sqrt(s). Sum the harmonic factor

    Σ_{s>T} 1/(s (log s)²) ≪ (log T)^{-2}=L^{-1/25}.

If a true stop is reached, use no s pin and instead a second full rough-center cost O(L^{-2}), smaller. The total macroscopic count of bad ladder occurrences, over all initial tips and prefixes, is at most

    (X/L²) L^{.01−.04+o(1)} = X L^{-2.03+o(1)}.

Here the first high mark and band multiplicities, and any omitted pins, have the costs already paid in §1. Earlier all-path continuations have at most h labels ≤T, so their source positions remain in the same macroscopic slab. These are rejected roots, not an assertion that there are no true endpoints among them.

## 3. Internal early contacts: use the two unique tip labels

For two different tips of the SAME scaffold, write λ and μ for their final, uniquely occurring scaffold labels (c_i or d_i). They are distinct primes in (A,A²]. Count contacts after j and j' moves, j,j'≤h, with all word labels ≤T. If neither λ nor μ is used by either word, the meeting equation (tip offset minus cumulative displacement on each side) has coefficient −1 for λ and +1 for μ. Fix all other labels and signs. The equation determines λ and so saves its harmonic factor to O(1/A).

Otherwise there is a first occurrence of either λ or μ on at least one of the two words; choose such a word and its corresponding first occurrence. Before this occurrence neither distinguished label has been used on that word. Call the reused label λ without loss of generality. Its intended source v_i has no dependence on either λ or μ.

* Reuse on its OWN tip's word: at that time the site equals v_i−(λ−1)−D with D the intervening displacement, D≥0, D∈6Z, D≤h(T+1). Both this site and v_i carry λ dividing a neighboring integer. Their difference is therefore 0,±2 mod λ. Consequently λ divides one of 1−D,3−D,−1−D. Each integer is nonzero because D is a multiple of 6; it has absolute value at most h(T+1)+3. Fix all other labels and signs (D is now fixed and independent of λ and μ). The number of possible λ≥A is O(log(hT+3)/log A). Their total reciprocal weight is
          O(log(hT+3)/(A log A)) = L^{-.08+o(1)}.
* Reuse on the OTHER tip's word: the position relative to v_i has a term −μ from the other tip and coefficient zero for μ in all preceding displacement and source components. Fix λ and all other labels except μ. The signed pin comparison forces μ into at most three residue classes modulo λ (indeed two suffice for specified signs). In ANY such class the reciprocal sum over integers μ∈[A,A²] is O((log A)/λ+1/A)≪H/A, by splitting into dyadic intervals. This argument does not assume a uniform distribution of primes in that modulus. It is enough to bound even nonprime possible representatives, giving a saving L^{-.1+o(1)}.

All cases are exhaustive, including λ=μ as a tempting invalid simplification (distinct bands guarantee that cannot occur), repeated later words, and equality of sites at different times. These tests impose only one additional arithmetic restriction on the symbolic word, and can save a scaffold label's original reciprocal pin cost without mistakenly assigning extra product weight for its later use. All other labels and their signs are fixed while making the divisor or residue-class count. If two labels happen numerically to coincide contrary to their chosen distinct-symbol pattern, discard the configuration; keeping failed choices only increases the bound.

Summing the worst saving L^{-.08+o(1)} against the one-relay upper sieve and BOTH continuation word sums gives a total macroscopic bound for internal early contact occurrences

    (X/L²) L^{-.08+.02+o(1)} = X L^{-2.06+o(1)}.

All inputs concern actual source/label divisibility, not a finite-word independent prime approximation.

## 4. Inter-root early contacts: two rough relays

For tips of two DIFFERENT scaffolds, with word labels as above, a meeting fixes u'−u equal to a function of the two sets of scaffold labels and both words. This is an actual equality of lattice positions in the same slab. We ignore the zero-difference configurations (a relay determines its ladder; origins here are distinct). The difference has magnitude O(A²+hT)=X^{o(1)}. The two polynomial lower marks cannot be equal: equality would force their distinct relay centers to coincide modulo that prime, which exceeds X^{3δ} and hence the nonzero difference for large X. The same holds for the two upper marks; different bands cannot coincide either. The remaining low scaffold and continuation prime reuses are enumerated exactly as described in §1, one pin per distinct prime.

On the progression determined by these pins impose roughness at both DISTINCT relays with four forms, thereby costing L^{-4+o(1)}. Summing all specified letters and the contact roles incurs only L^{.02+o(1)}, including a factor for all possible shorter prefixes. Therefore the number of inter-root early contact configurations in the macroscopic slab is

    O(X L^{-3.98+o(1)}).

Neither this counting nor §3 requires that the two paths are produced by the same choice rule; these estimates cover all legal prefixes of the stated lengths.

Each offending configuration in §§2–4 supplies at most two discarded relay roots, each such position occurring in O(w) cut origin strips out of order X possible macroscopic cuts. Averaging gives a simultaneous loss O(w L^{-2.03+o(1)}), o(n_*) since the ladder's rare-population loss exp(C(log H)^2)=L^{o(1)}. The lower supply held on each cut in the macroscopic family; choose the good cuts with all these losses simultaneously controlled, using the fixed positive-proportion selection margins of the ladder proof. Consequently all the asserted local properties persist on the remaining full ladder cohort.

## 5. Consequence and open continuation

In GROWING-ARM-STARS.md take any common deterministic full continuation from the low tips on this stronger cohort. Every within-root self-coalescence pair of F has its first meeting after **more than h genuine moves on at least one arm**. The same is true of every one of the r disjoint contacts in any S_r star, again at its own maximum common physical position. The spatial late thresholds in that note also hold after its separate relay-separation screen. In fact all 2k n_* independent tip paths are initially protected for h actual moves under arbitrary legal choices; no artificial −6 steps or clocks enter this conclusion.

None of the estimates above control a contact after h moves. Nor do they allow us to redefine the new artificial time h endpoints as true terminals. For h≈H/log H, the physical cost of stopping all routes could still exceed the full source supply. The residual inequality for deep F or S_r remains the problem. No Lean claim for the analytic estimates is made. All sieve inputs are the fixed-dimensional classical estimates cited in the pinned ladder/core papers.

## 6. Independent finite check

The pinned supplied ladder CRT verifier was loaded with its returned integer relay (21608 decimal digits), 4 low tips and 8 named low edges. For each tip, independently enumerate every legal prefix through 3 moves using all prime labels ≤40000. A nonempty list of hit primes through this cap determines the true least prime exactly, so their admissibility q≤p(v)^2 is tested without an unknown larger divisor. Actual legal prefix counts were 4,8,22,33, using 23 queried physical source sites, with zero shared positions between different tips. No assertion about every path using labels above the cap, or true endpoint status, is made by this experiment. Additionally the own-tip and other-tip congruence consequences in §3 were checked in respectively 1395 and 7084 applicable finite algebraic cases; these are sign/divisibility controls, not claims of actual paths for arbitrary algebraic parameters.

    python3 -B check_ladder_prefix.py path/to/verify_fork_ladders.py

Actual exit 0; result ladder-prefix-results.json. These practical finite scales are not the asymptotic scales. The proof of §§2–4 remains the paper sieve argument, independently read back by the auditor without finding a logical failure in its local pin cases.

## 7. Arbitrarily long small-label runs without paying a step counter for them

There is a stronger controlled-word version of the same argument. Set U=floor(c log H) with fixed c>0 sufficiently small and let P=6 prod_{5≤p≤U}p≤H for large X (Chebyshev). Take h'=floor(H/(200 log H)). Every legal edge with label q≤U preserves its P-block: writing the source as bP+s, 0≤s<P, a lower-block crossing would require s<d(q), q|s²−1, and s≡0 mod6. If q≡1 mod6, d(q)=q−1 and no allowed residue below it is a multiple of 6. If q≡−1 mod6, d(q)=q+1 and its possible positive representatives below it (1 and q−1) are both nonmultiples of 6. Therefore an arbitrarily long run of such legal moves stays inside one block with cumulative displacement <P. There is no smoothness or probabilistic assumption in this observation.

Keep T=exp(L^{1/50}), but now count only labels >U as word letters. Permit arbitrary consecutive runs of labels ≤U before, after, and between the counted moves. Record each entire small run only by its ACTUAL physical displacement, one of ≤P possible integers in [0,P); do not guess its internal history or impose any of its prime pins. This enlarges the enumeration and preserves every true path. Enumerate through h' counted letters and include a last small run after the h'-th. The added per-word multiplicity is at most P^(h'+1), so the same word bound is

    P^(h'+1)(C H+8k+2h'+4)^h' ≤ L^{.01+o(1)}

and the two-word bound L^{.02+o(1)}. The actual total displacement is now at most (h'+1)P+h'(T+1)+3A²=X^{o(1)}, the same scale as before. The fresh s>T exclusion and early true-endpoint counting apply without any change of exponents. In the internal pin test the two distinguished terminal marks λ,μ>A>U cannot be hidden inside a small run; all intervening small offsets have been fixed as explicit integer parameters. Thus the same first-reuse arithmetic saving applies (with log of the slightly enlarged displacement upper bound in the divisor count). All contact bounds and cut-averaging losses remain as in §§2–4.

On the remaining cohort all the original legal paths from a tip genuinely execute at least h' moves of label >U (all their first h' counted labels ≤T); otherwise they would stop in the above screened prefix, since a strictly decreasing path cannot move forever within a finite low block. All positions reachable from distinct tips with at most h' such counted moves and arbitrary small runs in between or at the ends are disjoint. In particular these are genuine progressing medium-label trajectories, not just a lower bound on the number of individually tiny movements. This remains a growing but insufficient time/deformation budget for forcing a true terminal.

The finite checker below also exhaustively follows the practical ≤40000 eligible-label graph with at most two counted moves >7 and arbitrary moves of labels ≤7, verifying the P=210 block preservation at each observed small edge. The 4 reachable physical-set sizes are 3,4,10,10, with all 6 pairwise intersections empty. This checks implementation of the count convention; it does not prove there are no legal edges >40000, or that the practical data realizes the asymptotic parameters.
