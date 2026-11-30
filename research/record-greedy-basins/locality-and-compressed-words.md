# Locality, periodic contraction, and compressed high-label words

2026-12-01 JST. Continuation of record-greedy-basins at b9181540a0f33daa2270acb49618b8d29aa45127. Preserve the original G and chronological MIN. Paper deductions and actual executed C++/Python audits, no Lean verification and no twin-prime proof.

## 1. Low-block contraction without a factor equal to its radius

Positive centers are in 6Z. Let p(x)=min(lpf(x-1),lpf(x+1)), d(q)=q-1 for q=1 mod6 and q+1 for q=5 mod6, G(x)=x-d(p(x)). Let T_w be the terminal map when only primes <=w are allowed, P_w=6 product_{5<=q<=w}q, and L_w(x)=x-T_w(x). Multiples of P_w are barriers. Thus T_w(x+P_w)=T_w(x)+P_w, and L_w is a function of the initial residue modulo P_w, bounded by P_w-6. Extend these functions periodically (equivariantly for T_w) to all multiples of 6 if necessary; no negative positions are used in the actual chains.

A compressed forward chain is a sequence of k genuine non-twin high sources x_i with q_i=p(x_i)>w, then x_{i+1}=T_w(x_i-d(q_i)) for i=1..k, ending at B=x_(k+1)>0. Between high events exactly the actual low-only repair is performed. This is a real greedy prefix if each source is as specified. The last endpoint is always w-rough. The actual full basin of B is NOT necessarily described by these chains: it can have labels outside the high band or medium labels between the compressed events.

Fix the ordered word (q_1,...,q_k) and the residue a=x_1 mod P_w. All displacement offsets D_i=x_1-x_i are determined by recursion:
    D_1=0,
    D_(i+1)=D_i+d(q_i)+L_w(a-D_i-d(q_i)).
At each source x_1-D_i the winning prime pin is x_1=D_i+1 or D_i-1 mod q_i. Repeated q's constrain the SAME residue; inconsistent repetitions are rejected. Thus at most 2^k compatible APs of modulus P_w product_{distinct q_i}q_i cover all realizations for this residue a, regardless of the lengths of intervening low repairs. These congruences plus p(x_1-D_i)=q_i (the smaller-prime vetoes), positivity and desired terminal conditions are exact necessary and sufficient. No assumption of independent repeated pins or free choice of intermediate displacement.

There are exactly (P_w/6)V(w) possible initial residues a, V(w)=product_{5<=r<=w}(1-2/r), since x_1 is w-rough. This is the main saving: one need not enumerate every low displacement h in [0,P_w] or pay a multiplicative radius factor for each low block. If one instead counts arbitrary origins x_0 with initial prefix T_w(x_0)=x_1, all offsets including that initial low displacement are still fixed by x_0 mod P_w, but there are P_w/6 possible residues (the V(w) gain is lost).

## 2. Finite-slab theorem for real high-label chains ending at a rough center

Fix k>=1, alpha>0 and 0<epsilon<1/4. Choose w=c log R for a fixed sufficiently small positive c so P_w<=R^epsilon for large R (Chebyshev bound for the prime product). Take z=R^delta for a sufficiently small positive delta depending on epsilon,k,alpha, with delta<alpha and 1/delta>4.27. Consider actual compressed chains from section 1 with B in [R,2R], p(B)>z, all q_i>=R^alpha and
    product_{distinct q_i} q_i <= R^(1-2epsilon).
Each q_i is a non-twin label, so q_i^2<=x_i+1. Since x_1<=2R+k(sqrt(x_1+1)+1+P_w), x_1<=3R eventually and q_i<=2sqrt R. Thus all offsets are O(R), in fact O_k(sqrt R+P_w). All centers x_1-D_i including B are distinct multiples of 6. The 2(k+1) linear forms x_1-D_i+-1 are pairwise distinct, as the centers differ by >=6.

For a word and a, impose compatible pins, modulus M=P_w product_{distinct q_i}q_i <= R^(1-epsilon). The remaining progression has length H=O(R/M), with R/M>=R^epsilon. Every prime r between w and z is coprime to M and must divide none of the m=2(k+1) forms, since q_i>=R^alpha>z and p(B)>z. In the progression parameter the forbidden residue count nu(r) equals m except at primes dividing the nonzero discriminant Delta=product_{all distinct form offsets i<j}|offset_i-offset_j|. It is at most m; if nu(r)=r the progression is empty (for large R all r>w>m). Since Delta<=R^O_k(1), the primes r>w dividing Delta contribute
    sum_{r>w,r|Delta} 1/r <= log|Delta|/(w log w)=O_k,c(1/loglog R).
Hence the exceptional-prime multiplicative factor compared with the m-dimensional Mertens product is bounded (indeed 1+o(1)). The product of (1-nu(r)/r) for w<r<=z is O_{k,c,delta}((log w/log R)^m). This bound is uniform over offsets, including coincidences modulo primes; the actual forms never coincide as integers.

Use the standard fixed-dimensional upper-bound fundamental lemma of sieve on the progression parameter, at level D=R^(epsilon/2) and with delta chosen so log D/log z is sufficiently large. For squarefree d of sieve primes the remainder is O(nu(d))<=m^omega(d). The total remainder with the usual bounded sieve weights is O(D (log D)^C_k) (allow a fixed power of divisor weights), absorbed into (R/M)(log w/log R)^m. Dimension hypothesis follows from nu(r)<=m, with constants independent of the word and residues. A reference for the sieve tool is Kevin Ford, Sieve Methods (Spring 2023), Theorem 3.6, p.38, https://ford126.web.illinois.edu/sieve2023.pdf , previously read and screenshot-checked in the parent research; no new literature survey. The standard Mertens product and upper-bound prime harmonic sum are used here.

For each pin class the count is therefore
    O((R/M)(log w/log R)^(2k+2)).
Multiply by <=2^k pin classes and by (P_w/6)V(w) possible residues. As V(w) << 1/log^2 w, the count for a word is
    O(R (log w)^(2k)/(log R)^(2k+2) / product_{distinct q_i}q_i).
For fixed k, group words by equality patterns, of which there are finitely many. The sum of reciprocals over distinct primes in [R^alpha,2sqrt R] is O_alpha(1), so summing over all words (including repetitions, keeping only product-room words) gives the theorem:
    number of chains <<_{k,alpha,epsilon,c,delta} R (loglog R)^(2k)/(log R)^(2k+2).
It counts actual starting-source/chain/endpoint incidences, not all possible arbitrary CRT paths. It also bounds the number of distinct rough endpoints. If a low prefix at an arbitrary initial origin is allowed, the corresponding bound has (loglog R)^(2k+2) instead of (loglog R)^(2k).

For k=1, the product-room condition is automatic with epsilon<1/4 (q<=2sqrt R, strict exponent slack), so all high q>=R^alpha are covered, including the square-root scale. For k>=2 one sufficient condition is q_i<=R^beta with k beta<1-2epsilon, and repeated labels may enlarge this region. For instance k=2 and beta=.4 with epsilon=.05. The actual numerical experiment below is a diagnostic and does not assume the asymptotic room for all tested words (notably k=3, beta=.4).

For sufficiently small delta the dimension-two lower sieve gives # {B in [R,2R]∩6Z:p(B)>z} >> R/log^2 R (apply it directly in this interval, using the same two forbidden classes and level below R). Thus among these unconditionally numerous z-rough candidates, the proportion with a high q>=R^alpha entering after only a w-low repair is O((loglog R)^2/log^2 R) ->0. This is a genuine average locality statement, including arbitrary low-block span <=P_w, with no P_w multiplier. Actual twin roots are included in the upper count, but no relative proportion among actual twins is claimed since their lower density is not known. The existence of rough roots with no such incoming edge does not certify that they are twins: they may themselves retire at a higher stage.

## 3. A short mixed-prefix bound

Another consequence of the same exact compression uses only one large-label source for the sieve. Allow an arbitrary initial w-repair, followed by at most k high events (>w), the first polynomial-size one occurring at the last event, with q_last>=R^alpha and all earlier q_i<R^alpha. Work with origins in [R,2R], staying positive. Every non-twin q<=2sqrt R. Choose alpha so (k-1)alpha+1/2<1-2epsilon (if k=1 no restriction other than a nonempty band). The distinct-label product then has the required room. Sieve only the two forms at the last source through z=R^delta, omitting any primes in the pin modulus (at most k further primes beyond w). Use all P_w/6 starting residue classes. Sum over words: one polynomial-size prime has bounded reciprocal sum, each of at most k-1 smaller distinct primes has harmonic sum O(loglog R). For fixed k, repeated pins are counted once. Thus
    # such origins << R (loglog R)^(k+1)/(log R)^2 = o(R).
There is no requirement that the final endpoint be rough. This says a polynomial-scale jump within the first fixed number of events above w is a density-zero event, but does not bound the total number of events or late-stage jumps on a full basin path.

## 4. Complete full-period capacities

For every w, the maximum L_w is exactly a finite computation over P_w. In units k=x/6, mark the least q<=w with 6k=+-1 mod q. Displacement recurrence in units of 6 is L(k)=0 at a sink or d(q)/6+L(k-d(q)/6). The period barrier makes the index nonnegative on [0,P_w/6). A rolling array suffices; the program uses a base period through 19 and streams the 23,29 lifts instead of storing a billion cells. It verifies the exact sink count product(q-2) and directly reconstructs the maximizing word by modular tests. Outputs (w, P_w, max L_w, max x with T_w(x)=0 in this period, mean L_w):
    5, 30, 6, 6, 2.4
    7, 210, 24, 6, 5.82857
    11, 2310, 60, 12, 9.16364
    13, 30030, 90, 12, 12.5538
    17, 510510, 162, 24, 16.5852
    19, 9699690, 204, 24, 20.5861
    23, 223092870, 414, 24, 24.7609
    29, 6469693230, 564, 36, 28.4731
For 29, scanned 1,078,282,205 residues, 214,708,725 sinks. Max at x=785209074, endpoint785208510, multiplicities 5:19,7:13,11:7,13:1,17:5,19:3,23:3,29:2. The mean is floating-point diagnostic; exact extrema and counts use integers. 29 is not an asymptotic bound. Global capacity B_w=max L_w and the zero basin are very different: at w29, B_w=564 vs zero_max=36.

A general alternate sufficient criterion follows directly: M(w)=first positive w-rough center. Every positive x<M(w) descends to 0 under T_w, so M(w)<=B_w+6. If B_w+7<q_next^2 for arbitrarily large w, where q_next is the next prime after w, M(w) is a twin center (both neighbors have no prime <=w and are less than q_next^2). This would prove infinitely many twin primes; e.g. B_w=o(w^2) suffices. Current finite data through 29 cannot establish it. This is a global alternative to the individual quadratic low-basin criterion in README.md.

## 5. Complete large-root reverse trees

Exact reverse enumeration as in README: factor y,y-2,y+2, candidate q>=5 must satisfy y>=q^2-q-2; test the true minimum on x=y+d(q). BFS until queue empty, with complete factorization of each integer and exact factor-product/primality checks, numbers <2^64 (SymPy 1.14.0 isprime deterministic in that range). Choose two deterministic roots at each scale: first twin center at or above 10^s and at or above 10^s+1234567, s=8,10,12,14,16. This is a selected sample, not random or uniform. All 10 queues exhausted; cap100000 never hit. (B, size, max x-B, depth, max interior q):
    100000038,2,6,1,5
    101234658,10,246,7,163
    10000000278,2,6,1,5
    10001234742,8,72,4,61
    1000000000062,4,360,2,353
    1000001235420,7,54,5,19
    100000000000098,7,36,2,31
    100000001234592,1,0,0,0
    10000000000001550,5,36,2,29
    10000000001234610,3,12,2,7
These are complete basins over all positive integers, not truncated forward searches; exact reverse candidates guarantee completeness. Total 49 nodes. The large-root singleton and tiny spans do not imply a uniform bound on rare large basins.

## 6. Independent exact checks and finite slab diagnostic

word_crt_audit.py independently compares exhaustive enumeration of all ordered words of length 1..3, all low residues and all prime sign pins, to literal trial-division paths at origins [12000,24000], q in {11,13,17,19,23,29}. Equality of complete sets of (origin,word,endpoint) checked, not only counts. Outputs w5: 458,175,70 (repeated-label paths 0,0,12); w7: 458,237,111 (repeats 0,1,27). Nonempty CRT pin classes 36,360,2912 and 180,1802,14638 respectively. Nested k counts, not independent. This checks the exact encoding, not the asymptotic sieve.

locality_audit.cpp scans all sources with q in [ceil(R^.25),floor(R^.4)] (lower threshold max(w+1,ceil(R^.25))), k=1..3 compressed events, endpoint B in [R,2R], rough test p(B)>Q-1. All input positions up to 2R+3(U+1+max L_w)+12 scanned; positive non-twin edges only. w=7,13,19, R=1e5,1e6,1e7,3e7. Period tables w5..19 independently tested by trial-division low-repair oracle at 7143 inputs each, plus source subset x divisible1009. At R=30M, Q75,U979, 127667 actual twins, 630864 rough candidates:
  w=7: chains 367623/62764/10689; rough-ended incidences108145/18398/3079; distinct rough ends97489/16345/2727; twin-ended incidences22136/3750/626; distinct twin ends19958/3370/558.
  w=13: chains367623/90061/21808; rough incidences155309/37784/8997; distinct rough131114/30933/7303; twin incidences31849/7786/1803; distinct twins26896/6438/1471.
  w=19: chains367623/113858/34918; rough incidences196612/60433/18512; distinct rough155472/45454/13651; twin incidences40297/12447/3774; distinct twins31819/9447/2770.
Trial-oracle counts at largest R 427,458,485. Counts nested and conditional on fixed finite parameters, not a fit of the asymptotic exponent. Larger w allows more intervening labels, so stronger connection counts at same R. The data test the actual low-block contraction; high path product-room and root rough exponents of the theorem are not imposed in this diagnostic.

Sources compiled with -O3 -std=c++17 -Wall -Wextra -Werror and run with assertions enabled. Python scripts run with Python3, SymPy1.14.0 only for large_roots. Four source blobs verified to equal the executed local git hash: locality_audit.cpp 0701f1579e6910649b5939ac351239bb1e6b0bee; period_audit.cpp 914b7d11e016124fbc5e1d8e09fa2928d8e8be36; large_roots.py 9ec96d486043abbc0b535c8775aabc2c62e7d1ee; word_crt_audit.py 4716dae496ccaa2d84b8a615d1d0fc03d773b0d6.

## 7. Remaining obstacle and next target

The compressed-word sieve proves a real sparseness theorem, and removes the potentially polynomial factor for low-block radius. It does not yet control arbitrary many medium-label events or high words whose distinct prime product exceeds the physical slab. A fixed-root basin could consist of rare starting positions feeding it through long paths; small density of short high words does not itself bound total ancestral mass. A lower bound on rough-center count cannot be converted into a lower bound on twin roots by this result. For the global capacity route, a word can still have many repeated labels; no proof of B_w=o(w^2), no proof that each actual root's basin is finite or density zero. Next: exploit the exact insertion map T_<q(s-d(q)) on old sinks to handle medium repairs, and seek a finite-slab weighted bound on repair lengths with arbitrary repetitions, or a deterministic bound on global B_w. Compare actual lower-sieve-scale rough endpoints with stage-specific mass, not just unweighted high-edge incidences. No Lean verification or literature novelty claim.
