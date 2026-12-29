# R83: finite-observation entropy barrier and stopped transport, for Collatz and prime histories

This is a common-theory theorem about information and finite observations, together with an actual quantitative descent-delay lower for a class of affine integer dynamics containing Collatz. It separates WELL-FOUNDEDNESS from terminal-palette multiplicity; no equivalence of the two conjectures is assumed. The prime-side input is the actual local/mixed comparison and positive covariance dual of R82, not a claim of new twin endpoints.

## 1. Full-branch affine residue dynamics: a quantitative no-descent theorem

Let b>=2 be an integer. Consider a deterministic map on positive integers, with one affine rule per residue class i modulo b,

    T(n)=(a_i n+c_i)/b      if n=i mod b,

where a_i are positive integers, gcd(a_i,b)=1, c_i>=0 are fixed integers, each numerator is integral on its designated residue, and all positive states stay positive. Assume both

    (1/b) sum_i log(a_i/b) < 0,
    max_i log(a_i/b)>0.                                (1)

The first assumption is negative logarithmic drift under uniform residues; the second is a genuine expansive branch. For k positive let M_X(k) count actual n in the dyad [X,2X] whose trajectory has no strict descent below its own starting value at any of times 1,...,k. We prove

    M_X(k) >= c X exp(-I k) k^(-(b+1)/2),
                1<=k<=floor(log_b X),                 (2)

with a positive constant depending only on the map, for large X, where

    I=-min_(t>=0) log( (1/b) sum_i (a_i/b)^t )
          is in (0,log b).

The count is of ACTUAL positive integer trajectories and uses no conjecture about their eventual behavior.

### Exact finite word law

For any length k, the successive residue itinerary mod b is a bijection of the b^k starting residue classes mod b^k. Indeed, fixing the first k itinerary values gives an affine expression

    T^k(n)= (A_k n+C_k)/b^k,    A_k=prod_(j<k) a_(i_j),

with gcd(A_k,b)=1. Starting from the unique class modulo b^k for this word, replacing n by n+b^k j changes T^k(n) by A_k j; the next residue takes each of the b values exactly once as j runs mod b. Induction proves the assertion, and compatibility between adjacent depths is exact. Positive representatives are not a problem: every class has arbitrarily large positive starting values. Because all c_i>=0, along any actual prefix the affine additive part is nonnegative. In particular a word for which every partial sum of log(a_i/b) is nonnegative forces

    T^j(n) >= n   for every 1<=j<=k                       (3)

for every actual starting n having that finite word.

### Entropy and the cyclic rotation argument

Write d_i=log(a_i/b) and psi(t)=log(b^-1 sum exp(t d_i)). By (1), psi'(0)<0 and psi(t) tends to +infinity as t tends to infinity. Thus psi attains its strictly negative minimum at a finite t_*>0, with I=-psi(t_*)>0. Because the expansive term alone is greater than 1/b at t_*, exp(psi(t_*))>1/b, so I<log b. The strictly positive tilted probabilities p_i=exp(t_*d_i)/(sum exp(t_*d_j)) have sum p_i d_i=0 and entropy

    -sum p_i log p_i = log b-I.

For large k choose integer counts k_i differing from k p_i by O(1), of sum k, with sum k_i d_i>=0: rounding gives an O(1) discrepancy, and moving a bounded number of letters from a negative-d_i branch to a positive branch fixes its sign. All p_i are fixed positive, so this adjustment is feasible for large k. Multinomial Stirling gives at least c_1 b^k exp(-I k) k^(-(b-1)/2) words of this type. Every word with nonnegative total increment has a cyclic rotation whose every initial partial sum is nonnegative: rotate immediately after a place of the smallest cumulative sum (choose one if tied). Each rotation orbit has at most k words. Therefore at least the displayed type count divided by k gives distinct words satisfying (3). This is a deterministic rotation count, not an independence assertion about iterates after the finite word.

Every residue class mod b^k occurs at least floor(X/b^k)>=X/(2b^k), up to harmless integer endpoint conventions, in the dyad when b^k<=X. Multiply by the number of good words to obtain (2) for large k. Finitely many smaller k follow by reducing the constant, since the all-expansive word satisfies (3).

This establishes a common structural entropy obstruction for *any* affine full-branch negative-drift map satisfying (1). At the largest full CRT observation depth k=floor(log_b X), the right side of (2) is

    >> X^(1-I/log b) / (log X)^((b+1)/2),

a positive power of real initial states which cannot yet be certified descending. The theorem says nothing about their first descent later, eventual absorption, periodicity, or divergence.

## 2. Collatz specialization and sharp finite-observation rate gap

Take the accelerated deterministic Collatz map T(n)=n/2 for even n and T(n)=(3n+1)/2 for odd n. It has b=2, branches (a,c)=(1,0),(3,1). The tilted odd frequency for zero multiplicative drift is theta=log 2/log 3=0.630929753... and

    I=theta log(2theta)+(1-theta)log(2(1-theta))
       =0.03468818523...,
    I/log 2=0.05004447281....

Thus (2) gives in EVERY sufficiently large dyad at k=floor(log_2 X),

    #{n in [X,2X]: T^j(n)>=n for all 1<=j<=k}
       >> X^0.9499555271... / (log X)^(3/2).          (4)

The exponent is an ordinary real-number evaluation of the exact entropy expression; the proof uses the expression, not numerical evidence. The lower includes only words whose multiplicative slopes never go below one. There may be additional no-descent trajectories because of the additive terms. None of these counts is asserted to be a divergent orbit or a nontrivial cycle.

There is a precise observation-budget gap. On the uniform dyad the first k parity word law has each residue count within one of X/2^k, hence TV from uniform on all words is O(2^k/X). For k well below log_2 X this gives exact asymptotic finite-word mixing. For k well above log_2 X, the actual word law has support size at most the number of actual roots, so its TV distance from uniform on 2^k words is at least 1-(X+O(1))/2^k. At the maximal full-residue depth (4) gives the strong actual bad-prefix lower irrespective of the small details of that TV estimate.

In the independent word model, the final nonnegative multiplicative drift large-deviation scale is exp(-I k) (with a polynomial prefactor from the fixed tilted type). To make an error of this scale less than one state out of X just by increasing k requires k of order log X/I ~28.83 log X, whereas the full-residue mixing length is at most log X/log 2 ~1.443 log X. Polynomial corrections do not close this strict exponent gap. This is a failure of a particular uniform finite-prefix certification method, not a statement that a different descent theorem or a different observable cannot resolve Collatz. In particular negative logarithmic drift, even along the exact deterministic word distribution at maximal CRT depth, does not prove all positive starting integers descend by that depth.

The prime-history dynamics is structurally different: if p>3 is nonterminal, D(p)=p-2e(p) is composite, with all prime factors >=5. Each child q<=D(p)/5<p (even when D(p)=p+2), so the prime history is deterministically well-founded. The negative-drift theorem with an expansive branch does NOT apply to that descent. Its major unknown is the number/unboundedness of terminal pairs, not whether every descending history ends. Thus the common theory below is an information/transfer theory, not an identification of the two terminal conjectures.

## 3. A genuine finite-itinerary dual on the same deterministic 2-adic Collatz map

The positive-integer no-descent count is complemented by a topological finite-observation obstruction which is exact on 2-adic states. Extend the same accelerated Collatz map continuously to Z_2, applying the even or odd rule according to the first residue. The parity map Q to one-sided binary itineraries is a homeomorphism: the induction above gives the unique compatible residue for each finite word, and hence the unique 2-adic state with any full itinerary. It intertwines T with the left shift. This is the standard parity conjugacy, proved here directly at finite levels.

For EACH k and each binary word w of length k there is therefore a genuine 2-adic state whose itinerary is w followed by (10)(10)..., and a different one whose itinerary is w followed by 111.... They hit the respective actual 2-adic dynamics of 1 (cycle 1,2) and -1 (fixed point) after k steps. Define mu_k to be uniform on the first collection of 2^k states, and nu_k uniform on the second. Then

    the entire depth-k observed word law is EXACTLY the same,
    mu_k(hit 1 eventually)=1,     nu_k(hit 1 eventually)=0.

Both laws tend weakly to Haar on Z_2, since each fixed-prefix distribution is eventually uniform and locally constant functions uniformly approximate continuous functions. The eventual-hit-1 set and its complement are both dense: each finite residue cylinder contains a point of each specified tail. The hit-1 set is countable (finite preimage sets at each depth); its Haar measure is zero. Thus even on the very same deterministic 2-adic transformation, the finite prefix law does not control the limiting eventual-hit probability. This is an exact positive dual for finite observation, not a change of transition map or fictitious random independent parity along an actual trajectory.

Crucial scope: the states in these measures need not be positive integers. The construction gives no counterexample to Collatz on positive integers. On those integers the actual finite-horizon lower (4) is the separate result. Also two FIXED probabilities agreeing on ALL finite prefix distributions are the same measure; the obstruction concerns arbitrarily long finite windows and a varying sequence of laws, not failure of uniqueness from a complete infinite itinerary.

In general, the same argument holds for any deterministic map conjugate to a full one-sided shift on a compact prefix space whenever two accepted/rejected tail itineraries (stable under finite prefixes) exist. Replacing the tail after a given depth preserves the entire finite prefix law. The two tail outcome sets are dense, and unless one pays a tail-stability estimate their probabilities need not be continuous under weak prefix convergence.

## 4. General finite-observation extremal bounds and a stopped transport theorem

Let Omega be a state or path space and pi_k a finite-prefix observation (or any finite partition). For an event A let

    L_k=1_{observation fiber entirely contained in A},
    U_k=1_{observation fiber intersects A}.

These are the greatest observable pointwise lower and least observable pointwise upper for 1_A. For any prescribed distribution on the observed fibers, every compatible actual probability satisfies E L_k<=Pr(A)<=E U_k. Both bounds are sharp on an unconstrained finite observation space, by selecting an accepted or rejected representative on each ambiguous fiber. For countably many choices one makes the same finite argument node by node. The 2-adic example above has L_k=0 and U_k=1 for the terminal-hit event at every finite k, while the finite-horizon positive integer descent event has real certificates via its affine prefix and initial height. When observations specify only moments rather than the complete partition law, the appropriate extremal problem is the positive moment LP; matching just its finite-dimensional data is still weaker than matching the whole prefix partition. The R81/R82 colored moment duals belong to this latter scope.

Here is an actual sufficient transfer principle with a checkable, noncircular input. It explains the extra uniformity that would turn local statistics into a global witness. Consider two distributions P,Q on the paths of a common finitely branching observation tree rooted at the initial state class. They need not be Markov in a small state; use their exact conditional transitions P_v,Q_v at each FULL observed prefix v. Let tau be any stopping rule determined by that observed prefix, allowing infinite time. At matched surviving nodes let epsilon_v bound the TV distance between these actual/model conditional distributions (undefined zero-mass nodes need not be used). Let p_v,q_v denote the unconditional probabilities of reaching v without prior stopping. For a finite horizon k define

    E_k = sum_(v alive, depth(v)<k) min(p_v,q_v) epsilon_v.

Then for any stopping outcome observable by depth k the difference of its probabilities is at most E_k (also at most one). To prove it, couple the two processes to agree at the root and use a maximal conditional coupling at each matched surviving node. Until the first mismatch, stopping occurs simultaneously because it is prefix-determined. The probability of first mismatch at v is at most the probability of reaching v matched times epsilon_v, bounded by min(p_v,q_v) epsilon_v. Sum over nodes; on all remaining matched trajectories the observed stopped outcome is identical. This proves the assertion with adaptive stopping and state-dependent errors, without independence of successive observations. Different initial-root distributions may be included with their initial TV distance. If a further target outcome is not itself decided by the stopping prefix, add the actual and model probabilities of uncaptured outcomes (or the respective tail error bounds). For infinite stopping use the finite-horizon result and monotone convergence of the alive probabilities; no positive inference follows unless the uncaptured tails are paid. One may likewise apply the statement to a nonnegative count by normalizing its root masses and then restoring their total scales.

This theorem requires FULL conditional transition control or an equivalent coupling bound, not just ordinary marginal moments, spectral norm of a local reference, or a fair-word model. It supplies an operational noncircular criterion once its inputs have been established from genuine arithmetic:

* For a rare witnessed terminal event of model mass r_X>0, if the genuine observed certificate is valid on the actual states and the accumulated stopped conditional error plus actual/model uncaptured mass is o(r_X), the actual terminal event has positive mass. An actual positive finite witness then exists. No independent twin-prime assumption enters this implication; proving that the certificate and its tail bound are valid is substantive.
* For universal descent on a finite dyad of N_X equally weighted roots, if the model exceptional mass plus coupling error and actual uncaptured error is STRICTLY smaller than 1/N_X, every actual root has a genuinely certified strict descent. Any finite exceptional small initial domain can be checked separately, and strong induction then proves global descent into that domain. This is a different required rate from a positive rare-event witness. A mere o(1) exceptional fraction proves neither this integer zero-exception condition nor a rare atom of smaller mass.

In the finite observation setting, if no such certificate is available, a useful additional sufficient input is a genuine *outer-minus-inner tail bound*: prove that positive model mass lies on actual-valid certificates to within the required error, or bound the actual mass of unresolved outer fibers. This is quantitatively stated rather than assuming the desired terminal event. It is precisely the missing step exposed by the two dense 2-adic tail laws, not something that their equal prefix probabilities can supply. For the accelerated Collatz real dyads, (4) shows that no coupling or certificate based solely on guaranteeing descent by the maximal full-residue horizon can meet the <1/N_X exceptional requirement: a huge actual undecided/no-descent set already exists.

## 5. Application of the same information distinction to actual prime masks

The R82 prime-side duals calibrate BOTH low moment information and one-prime mixed corner information at the same natural positive column scale M0 with row probabilities a_i~1/(L V(W)). They even coexist with the actual single-row high parity estimate at its proved ordinary AP scope. Yet their joint centered prime covariance differs by sign with magnitude M0 a_1 a_2. These are positive auxiliary arithmetic/moment models, NOT two actual full-A ensembles. In particular the actual prime low moment data are not the complete joint distribution of every prime mask: the paid product level covers many pin moments, not the entire enormous CRT partition. The general extremal principle and R82 give the following correct conclusion: no transfer to the true joint atom is forced from just those marginal and one-corner constraints. A new joint signed input on the same actual rows, or a genuine positive certificate plus quantified false tail, is needed.

For comparison, on an actual finite prime-height interval with each integer >1, checking all prime divisor absences up to its square-root bound certifies primality exactly. There is no logical ambiguity if that full observation and its correct distribution are supplied. The difficulty is analytical and quantitative: the known conditional divisor levels/moments do not give the relative joint law of this complete test on the actual source. At a subpower rough cutoff there are real composite survivors (R78), and R82 gives conditional moment duals differing at the prime-atom scale. This is analogous to an uncovered tail of an observation, but not the same ultimate dynamical event as Collatz. The prime-history terminal palette is an arithmetic object independent of the (already finite) descent depth.

For the particular prime-neighbor schemes around R73/R74, a roughness lower at the model scale and a negligible real false mass outside the certified prime part would suffice through the rare-event version of the coupling/outer-tail criterion. R73 has the matching true upper for a low-part zero count, not its needed lower; R74 local/CRT pieces and R82 mixed parity estimates do not provide the complete true atom transfer. In the R82 dual comparison the explicitly distinguishing tests are the actual mixed true-prime/other-high-parity correlation at scale M0 a_i, or the actual two-high-parity correlation at scale M0. Even establishing one such discriminator is not in general a sufficient positivity theorem, but is genuine information beyond the paid marginals. The remaining signed comparison must use actual rows, not choose one of the dual models.

Thus the common theorems distinguish: exact deterministic bounded observation, completeness of finite certificates, quantitative probability transport with tails, and the different rates needed for a universal descent statement versus a rare positive terminal witness. The actual entropy lower (2)/(4) shows why a uniform CRT-depth Collatz certification fails for an expansive negative-drift affine map even with exact finite-word statistics; the actual prime-mask and conditional dual results of R78/R82 show a different missing rare-event boundary. No implication between Collatz and twin primes, no assertion of positive-integer divergence, and no new twin endpoint are claimed.

Inputs: the parity-vector homeomorphism for the accelerated Collatz map is proved directly here by residue induction; the usual finite-word entropy estimate is derived here by elementary tilted multinomial counting and rotation. The stopped transport lemma uses only maximal coupling on a finite tree. R78/R82 arithmetic and dual results retain their stated external RH/GRH and actual-moment scope. This is paper-level verification; no fresh Lean replay.
