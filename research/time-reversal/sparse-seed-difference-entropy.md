# Sparse seed pair correlations and displacement-information compression

2026-11-29 JST · Issue #11 · continuation of 5a8bdb85bfcb87156a7b66c663f205b406c588eb. Actual near-3/11 gateway source, exact Negative MIN, paper-level deduction using the ordinary fixed-dimensional upper sieve. The aim is to eliminate the need to encode all low-relay words, all high labels, or even an a priori small total displacement. The key is the sparsity and four-form separation of the ORIGINAL source tags, not uniformity of occupied states. No Lean or independent specialist certification; the inherited analytic source lower is used as stated, not re-proved here. No novelty claim.

## 1. Source tags and uniform two-point upper

Write L=log R, ell=log L. Take the source of c3a5498f7e57739c7b97c1cfd474ae8870e257ed, especially its section 1: r,v prime, R^a<=r<=R^A with a=.272685,A=.272700, v=3 mod4 and rv-2 rough through 4R^.272702. Canonical birth is rv-1 in [R,2R]. After the actual first HIGH r and actual plus-3 gateway the spatial seed is

    x=r(v-1)-2,    h=r+1.

The two old forms, expressed in the seed variable, are rv=x+r+2 and rv-2=x+r. In the first form the cofactor v is prime and far above r. A tag is (r,v), not just x; two distinct tags may have the same seed center. A tag is determined by r,x and hence uniquely determines its canonical birth and gateway clock.

For distinct tags (r,v),(s,w) with seed difference d=x'-x (signed, |d|<=2R), four forms are

    x+r+2, x+r, x+d+s+2, x+d+s.

They are necessarily distinct. If the two undiminished products coincide, unique factorization and the disjoint small-r and large-v ranges force identical tags. If a diminished product equals an undiminished one, its small prime divisor r or s contradicts the roughness cutoff, which exceeds ALL small source primes. Equality of the two diminished products again forces identical tags. In particular the overlap values d=r-s+e, e in {-2,0,2}, are impossible for distinct tags. This removes overlap singularities even when offsets are chosen adaptively for each r,s; no averaging over a supposedly independent choice of d is needed.

For fixed r,s,d, the seed pins are

    x=-2 mod r,    x+d=-2 mod s.

They have no solution unless gcd(r,s)|d; when compatible, there is one progression modulo m=lcm(r,s). This includes r=s and d nonzero multiple of r. On the progression, for odd sieve primes q outside the finitely many q<=5 and those dividing m or the nonzero differences of the four forms, the four forbidden classes are distinct. Choose a sufficiently small FIXED polynomial cutoff R^delta<min(r,s,v,w) and a fixed polynomial upper-sieve level R^eta, with eta small relative to 1-2A and delta/eta sufficiently small for the four-dimensional upper sieve. Divisibility of the undiminished products by such q would force divisibility of v or w, and diminished products are rough. Thus we can sift all four forms.

For clarity, the progression length is O(R/m), m<=R^(2A). The four-form determinant product has O(log R) logarithmic size uniformly in d. Omitting its prime divisors from the Euler factor costs at most ell^C: split at L^2, bound the small factors by Mertens, and use the O(L) log-size bound for the large factors. The standard fixed-dimensional upper sieve with squarefree congruence remainders O(4^omega(modulus)), at a sufficiently small polynomial level, gives O((R/m)L^-4 ell^C + R^eta polylog(R)) after choosing the level and cutoff. The error is absorbed uniformly because 2A+eta<1 with fixed slack. Equivalently for some uniform U_R=L^o(1) (e.g. a sufficiently large fixed power of ell),

    C(r,s,d) <= C R U_R / (m L^4)                           (P1)

for every compatible nonoverlap triple; incompatible and overlap triples contribute zero off-diagonal pairs. This is an upper sieve only. We do not need a lower estimate for pairs, or independence among actual continuations. The hypotheses here hold in the exact inherited source band; the finite audits below use deliberately broader proxy bands.

Sum (P1) over distinct r,s using sum 1/r=O(1) on the polynomial source band. For r=s and d!=0 only primes r|d can occur (there are O_a(1) when |d|<=2R). For d=0 the equal-label off-diagonal count is zero. Thus for every signed integer d,

    # ordered distinct source tags with x'-x=d
             <= C R U_R/L^4.                               (P2)

This holds also for d=0. It applies to any subset of the original tags, regardless of how selected by actual MIN. It is not a uniform bound on the density of reached centers. The sparsity comes from the two old forms of each seed.

## 2. Mean collision bound and spatial tube packing

Let S be ANY selected subset of N tags from this source. Suppose every tag chooses a center y (in the comparable positive slab) with gain D=x-y in [0,G]. It may choose a distinct time and arbitrary actual prefix for every root. Monotonicity is used only to keep the gain nonnegative; in fact the counting statement works for arbitrary maps with that property. Put m_y=# tags mapped to y. If two tags map to the same y, |x'-x|<=G. By (P2),

    sum_y m_y^2 <= N+C R U_R (1+G)/L^4.                    (P3)

Hence the number of occupied distinct spatial centers, without any separate clock-index cost, is at least

    N^2/[N+C R U_R(1+G)/L^4].                              (P4)

The entropy H(tag|y) for a uniform chosen tag is at most the logarithm of (P3)/N (Jensen on log m_y). When N>=R L^(-2-o(1)), the multiplicity loss is at most 1+(1+G)L^(-2+o(1)). This is a population mean (collision) bound, not a uniform per-center multiplicity bound.

More strongly, delete both ends of every distinct tag pair whose seed centers are at distance <=G. At most C R U_R(1+G)/L^4 tags are deleted. If G<=L^(2-epsilon) for fixed epsilon>0 and N>=R L^(-2-o(1)), the retained fraction is 1-o(1). Their ENTIRE spatial tubes [x-G,x] are mutually disjoint, including all actual states in any such prefix, irrespective of clocks or whether different roots choose different observations. No pairwise near-r clock correction or reverse word enumeration is needed.

### Actual composition with existing lower

Use the wide-band positive-relay lower of c3a5498 section 1, choosing fixed J and fixed 0<a1<b1<...<aJ<bJ<2-epsilon, and ANY fixed terminal quiet exponent C0>0. This is the inherited paper-level lower N>=c R/(L^2 ell^(2J+2)); the true plus labels t_i lie in [L^ai,L^bi], with positive height gains, and terminal quiet period >=L^C0, with both neighbors rough through Z=L^B. Gain from the actual gateway throughout these J moves and terminal quiet period is <=J L^bJ, so (P2) deletes o(N) if the tube bound is chosen, for example, as L^(2-epsilon/2). This upgrades the earlier noncontacting physical-prefix statement to pairwise DISJOINT SPATIAL tubes and distinct terminal centers on the SAME actual root population. For each fixed J the implied loss is o(1); all pair-bound constants depend only on the old source, not the relay word or J.

A slow diagonal gives R L^(-2-o(1)) original tags with a growing number of actual successive distinct positive relay labels, all below L^(2-epsilon), all spatial prefixes through the final quiet window disjoint, total gain <=L^(2-epsilon/2), and a terminal quiet exponent C0(R)->infinity (arbitrarily slowly chosen). Indeed for each fixed integer j choose j separated bands with final exponent <2-epsilon, choose C0=j and B as in the inherited theorem, then take thresholds sufficiently large to ensure density, tube removal, and displacement inequalities. Let j grow only at these thresholds. This is a genuine new spatial transport consequence of the inherited actual lower, not an extrapolation of finite tests. It does NOT assert superpolylogarithmic durations for EACH moving wait (the labels were deliberately restricted below L^2), nor a fixed positive power of R for the final wait. Nor does it reach a near-square quiet success.

## 3. Difference-set code: magnitude of displacement is irrelevant

Allow arbitrary finite lists D_r of nonnegative gains shared by all tags of initial label r; they may be determined after looking at the actual continuations. All selected gains must belong to their respective lists, but no upper bound on gain size is needed except that the selected center stays in the comparable slab. Truncate irrelevant differences to |d|<=2R.

For each ordered label pair r,s, put
    E_rs = (D_s-D_r) intersect [-2R,2R],
with incompatible values gcd(r,s) not dividing d and overlap values r-s+{-2,0,2} removed. Define

    C_D = sum_(r,s) |E_rs|/lcm(r,s).                         (P5)

Same-label distinct tags are counted here too, via their nonzero differences divisible by r. From (P1), exactly the same root-map collision argument gives

    sum_y m_y^2 <= N+C R U_R C_D/L^4.                       (P6)

No maximum list size restriction is required: the per-triple sieve error was absorbed before summing. Since arbitrary differences within [-2R,2R] were treated uniformly, this remains valid for adaptive lists by r. This is not an independence model or a count of ordered histories. If desired, replace the same-label contribution by the smaller exact residue capacity: within label r a fixed y admits at most B_r=max_c # {d in D_r:d=c mod r} different tags, since x=y+d=-2 mod r. Thus its within-label square-mass is <=B_r N_r, where N_r is its selected tag count.

In particular for N>=R L^(-2-o(1)),

    H(tag|y) <= log(1+L^(-2+o(1)) C_D).                     (P7)

If C_D<=L^(2+a+o(1)), a>=0, the mean information loss is <=(a+o(1))ell. This is the requested displacement-information bound. The lists may contain very large gains: the relevant quantity is their pairwise difference-set size and the congruence compatibility, not their largest entry.

Examples:
* For a common interval of gains [0,G], C_D=O(1+G) (also follows directly from P2).
* A common list of s values gives C_D=O(|D-D|)<=O(s^2).
* For possibly different translations u_r of arithmetic progressions with a COMMON step M and length at most s, D_r subset {u_r+jM:0<=j<s}, every difference set has size <=2s-1. Thus C_D=O(s), completely independent of the translations or the size of M. This holds for same-label terms as well since sum_r 1/r=O(1).
* More generally, if total HIGH gain belongs to an r-dependent list H_r and the residual low gain belongs to [0,G], then D_r subset H_r+[0,G]. Cross-difference sizes are at most (2G+1)|H_s-H_r|. The same bound includes r=s. Only distinct total high-gain sums matter, not chronological ordering or the number of high-label words. In the special case of one deterministic HIGH gain sum per initial r, its arbitrarily large r-dependent translation is free apart from the low residual gain width.

The last observation is an actual mathematical target for the continuation: prove concentration or additive structure of total gain sums, rather than requiring all large labels to be identical or all relays to have small gain. No such near-square concentration is established here.

## 4. Variable gains, frequency ranks, and entropy

Let N>=R L^(-2-o(1)). Write j(D)=least j>=0 such that D<=ceil(L^2)2^j. Partition selected tags by j, f_j=N_j/N. Within bin j, (P3) gives

    H(tag|y,J=j) <= log(1+L^o(1) 2^j/f_j).

Entropy chain rule yields

    H(tag|y) <= E[J] log 2 + 2 H(J) + o(ell)+O(1).        (P8)

Indeed J is a function of the tag, H(J|y)<=H(J); average the bin bound and its log(1/f_j) cost. For a nonnegative integer with mean M the entropy is <=log(1+M)+1 (compare with the geometric law of mean M, including M=0). If E log(1+D/L^2)=O(ell), then E J=O(ell), H(J)=o(ell), and

    H(tag|y) <= E log(1+D/L^2)+o(ell).                     (P9)

This allows a heterogeneous population rather than removing all large-gain roots. It improves on multiplying a worst-case displacement factor for every relay.

There is a pure-information alternative. Give the admissible distinct gains within each old label r ANY fixed order, with rank K>=1 (rank of a value, not of a chronological word). Partition by least j>=0 with K<=ceil(L)2^j. Each bin contains at most ceil(L)2^j possible gains per label. Apply (P5)-(P6) within that bin: all difference-set sizes are O(L^2 4^j), and sum_(r,s) 1/lcm(r,s)=O(1). Thus

    H(tag|y) <= 2 E[J] log 2 + 2 H(J)+o(ell)+O(1).

In particular if E log(1+K/L)=O(ell),

    H(tag|y) <= 2 E log(1+K/L)+o(ell).                     (P10)

No displacement size restriction. Sorting gains within r by decreasing conditional frequency gives K Pr(D|r)<=1. The excess-rank term can therefore be bounded by E[(log(1/Pr(D|r))-ell)_+]+O(1). Merely knowing mean conditional entropy H(D|r) without its tail is not enough to replace this truncated expectation by (H(D|r)-ell)_+; the positive part must remain inside the expectation. A per-r list of L^(1+a/2+o(1)) gains suffices for loss <=(a+o(1))ell even without additive structure; structured difference sets allow larger lists.

## 5. An adaptive witness score with a global quadratic bound

The following further removes the need to assume a small entropy or displacement beforehand. Use the inherited soft roughness weight w_R(y) from 1d0e2c5147fd4cc32908062da6f32a573798d10a:

    S=sqrt(2R+1), q=min(lpf(y-1),lpf(y+1),S), b=log(S/q),
    w_R(y)=(log(q)/log(S))^2/[(1+b)(1+log(1+b))^2].

Its non-twin capacity on a fixed comparable slab containing the selected centers is O(R/L^3). The cited proof for [R-C sqrt R-C,2R] uses only the two-form upper sieve and the same least-composite-factor split and applies equally on [R/2,2R] (or restrict to the original smaller slab). Twin centers have weight 1 for large R. No new weighted-capacity theorem is being claimed.

For displacement bin j use a_j=2^(-j/2)/(j+1)^2. Let m_j(y) count bin-j tags at y. (P3) implies ||m_j||_2^2<=N_j+C R U_R L^-2 2^j <= N L^o(1) 2^j, because N>=R L^(-2-o(1)). Minkowski followed by the convergent sum of (j+1)^-2 gives

    ||sum_j a_j m_j||_2^2 <= N L^o(1).

Apply Cauchy-Schwarz with sqrt(w_R) on occupied y:

    sum_(distinct y) w_R(y)
       >= N L^(-o(1)) [ E_tag a_(j(D)) sqrt(w_R(y)) ]^2.   (P11)

This is valid for EVERY root-dependent selection simultaneously: all bounds are uniform in the choices, and only the fixed seed pairs are counted. Consequently choose y independently for each root to MAXIMIZE a_(j(D)) sqrt(w_R(y)) over its actual visited centers in the slab. No new synchronization, event-count bound, or relay count is needed. The choice can be optimized locally without knowing which other roots select the same y. Since D increases monotonically and w<=1, once the current discount falls below the best score, no later center can improve that score. This is also a finite evaluation rule on actual trajectories.

Likewise for fixed per-label gain ranks from section4, choose a_j=2^-j/(j+1)^2. The rank-bin second moments are <=N L^o(1)4^j, hence exactly the same (P11) holds with rank discount. One may optimize over the actual path using any fixed rank lists; or analyze an existing selected map with its empirical frequency ranking. The rank order must be shared by tags of a given r, not separately invented for each individual tag.

If either mean witness score is >=L^(-1/2+epsilon) for some fixed epsilon>0 on unbounded slabs, (P11) dominates the inherited non-twin capacity, proving twin-prime infinitude. This is an exact new sufficient mean-score condition. It permits rare large gains and nonuniform stopping times, and does not insist that all roots reach a particular height. Its needed asymptotic lower is OPEN.

For a direct entropy version, if

    E log(1+D/L^2) + E[-log w_R(y)] <= (1-epsilon)ell

or the corresponding rank expression with twice E log(1+K/L), (P9)/(P10) plus the inherited soft support inequality likewise proves twins. Under finite twins these budgets necessarily fail. A finite small entropy in the audits is not evidence of the asymptotic lower.

## 6. Relation to near-square targets and first high stop

Let T=floor(sqrt R exp(-L^(1-xi))), fixed 0<xi<1. On the selected near-square scale q(y)>=cT the inherited non-twin upper is O(R L^(-2-xi)): for each least composite factor in [cT,sqrt(2R+1)] use the two-form upper with fixed p and sum 1/p=O(L^-xi). Thus if N>=R L^(-2-o(1)) tags have actual (arbitrarily timed) q(y)>=cT witnesses and C_D<=L^(2+a+o(1)) for a<xi, (P4)/(P6) gives >=R L^(-2-a-o(1)) distinct rough centers and forces infinitely many twins. In the interval case it suffices to have gain <=L^(2+a); the previously paid product of low-block widths has disappeared. The difference-set version permits enormous absolute gains. This is not itself a lower on the number of such actual witnesses.

A convenient STOP from these gateway seeds: follow for T ticks or until the first completed event with p>=T, whichever comes first. In the latter case select its pre-event center; otherwise select the terminal center. Suppose the gain G before this stop (excluding the crossing event) is <=L^(2+a), a<xi. Initial twice-height H0=2(r+1)=o(T); previous complete waits sum v<=3G. If there is a crossing, postheight nonnegative implies its full wait w>=(p-1-H0-5G)/2, so the source roughness q>=w/2>=cT. Without a crossing, final idle lasts at least T-3G, again giving q>=cT. It is unnecessary to constrain the path after this stop or to constrain every block individually. Thus an actual near-density seed lower satisfying this pre-stop total gain condition suffices. The elementary waiting certificate is the same mechanism as the earlier first-cell-exit result c7f471e17088db7a62013bdb7da62c9687b6dd08; the improved mean multiplicity estimate is the new part. The old positive relay lower and forced support exits do NOT give the required gain condition or near-square lower. In this specific old source one may also derive related hard-offset obstructions by direct terminal sieve; P1-P11 add a general source-collision transport inequality independent of which roughness witness is chosen, not a claim to have solved that analytic obstruction.

The actual positive relay composition in section2 is unconditional relative to the inherited analytic lower. The near-square/rank/weighted-mean targets here remain conditional. The mathematically useful next step is a genuine lower on the new mean score, or structural control of actual total-gain difference lists conditional on the old r. A huge number of possible ordered histories is no longer by itself an obstruction.

## 7. Executed audit

File research/time-reversal/seed_pair_entropy_audit.mjs; final verified source commit 209861f15777a43e7203d54c53cbede930d64c72, blob 367376a90917848bfb75f49af60d6fc3c4bd0c36. Run node research/time-reversal/seed_pair_entropy_audit.mjs. The exact ECMAScript function was executed in the research runtime, final source committed and exact remote content compared; no separate Node process or Lean kernel check. Initial local script had a syntax error in an uncommitted line, fixed before the first commit; a later ref fetch used an incorrect SHA, corrected before continuing.

Four finite proxy slabs R=120000,480000,1920000,7680000; r in [ceil(R^.22),floor(R^.32)], v=11 mod12, r=2 mod3, rv-2 rough through 4 floor(R^.32). Broader bands are deliberately used because the exact narrow asymptotic source is too sparse at these R. Actual first HIGH and actual plus-3 gateway checked, then literal first-event trajectories through T=ceil(sqrt(2R+1)). Candidate observations: maximum roughness weight, maximum displacement-discounted score, terminal, and first near-rough position (fallback terminal if absent). All observations are actual visited positions. The finite candidate source construction does not test the inherited asymptotic analytic lower.

Totals: 8771 candidate prime products; 8141 actual gateway seeds; 256656 completed events; 100334 independent literal gcd tick checks; 81615 nearby seed pair checks and four-form nonoverlap checks, 74865 distinct-prime CRT pins; 32564 chosen witnesses, 85781 list-potential-pair incidences, 4431 collision checks, 16 unified lcm capacity checks; 24803 disjoint retained tube checks; 48 entropy and 64 kernel inequality checks, 128 translated-residue list checks, 14255 rank-frequency checks, 62 rank-bin capacity checks, 32 rank entropy and 48 rank kernel checks. All final assertions passed; floating-point inequalities are finite numerical diagnostics, not interval-verified asymptotics.

Largest finite slab R=7680000: 5847 actual gateway seeds. For G=15,125,251,502 the disjoint-tube retained counts were respectively 5733,4944,4089,2841. For the maximum displacement-discounted score map, mean gain 113.64, actual spatial conditional entropy .06310 nats, interval entropy bound 1.21235, unified difference-list bound .68344, rank-bin entropy bound 1.60842. Actual conditional gain entropy 3.66910, mean excess log rank above ceil(log R) .23131. The finite displacement-kernel certificate 342.82 and rank-kernel certificate 451.04, using exact finite pair/bin capacities, are both below finite non-twin weight capacity 10728.29; actual weighted support 2123.98, also below it. For the maximum-roughness map mean gain 1579.03, actual entropy .30293, unified list bound 2.52457; high actual roughness includes known finite twins. This neither establishes the desired asymptotic mean nor warrants extrapolation. It shows the proof mechanisms are valid on actual data and why different witness choices trade off gain and roughness.

No main/sibling changes. Both twin infinitude and original A166944 conjecture remain open. No further work scheduled in background.
