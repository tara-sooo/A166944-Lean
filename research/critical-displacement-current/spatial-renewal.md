# Spatially renewable conductor budgets, projected residue information, and mass-independent exceptional shadows

2026-12-01 JST. Continuation of 849d57599c0fa2c8f34e5939d44d7d35c2eb3d77 on research/min-critical-displacement-current. Clock-reset greedy map, not chronological MIN. Paper deductions and executed finite diagnostics; no Lean verification, literature priority claim or twin-prime proof. This checkpoint explicitly repairs the parameter defect in adaptive-discovery.md section 5 flagged by the user. The old text is preserved as historical evidence and receives a correction link.

## 1. Correction of adaptive-discovery.md section 5

The earlier choice A=delta log X, delta>0 fixed, does NOT imply 6 exp A<d(p) for p>=Y=exp((log X)^gamma) with gamma<1. Indeed exp A/Y tends to infinity. The claimed exclusion of same-p repeats in that part of section 5 was not justified. No contradiction or twin-prime result had been obtained from that claim.

Keep the earlier notation L=log X, V=exp(L^beta), 0<beta<1, Y>=exp(L^gamma) for beta<gamma<1, or Y>=X^alpha with alpha>0. Replace A throughout sections 1--6 of that paper for the given tier by

    A_Y = min(10^-6 L, (log Y)/4).                               (1)

Keep lambda=L^((1-beta)/2). Then 6 exp A_Y <=6Y^(1/4)=o(Y), V=o(Y) in the subexponential tier, and log V=o(L). On a regularly completed segment the support conductor is <=6 exp A_Y (the overshoot applies only to stopped histories), hence its drift <=6 exp A_Y-6. For two successive high firings, the same-label source gap is at least 2d(p) by the two phase classes, whereas the actual gap is d(p)+L_2<2d(p). Thus p!=q. The top-product h=sigma+epsilon_p-tau-L_2 is odd nonzero and |h|<p; all stated nonzero affine differences are also valid.

All quantitative errors from sections 1--5 remain bounded by the previous estimates: H=exp(A_Y+log V)<=X^(delta+o(1)), B_*=32W+O(log L log V)<=64 A_Y+o(L), and A_Y<=delta L. The earlier finite upper transfer, first-high count, product-room four-form bound and top-product five-form hyperbola bound therefore give the same stated estimates, now for the corrected stopped class. In particular

    |R(V,Y)| << N[(log V/log Y)^4 (1+log L)^2
                    +(log V/L)^4]+O(X^.99)=o(N)

for fixed gamma>beta; the polynomial case is unchanged up to possibly smaller A. The second-scan veto argument with p pinned remains valid. This correction shrinks the class of conductor-regular histories; there is NO estimate on the extra conductor stops newly excluded by (1). All residual bounds in section 6 use A_Y in place of A. For finite families choose each tier's own A_Y. The repair is not an extension of the old, larger-budget claim in the subexponential range.

## 2. Exact local projection of old residue information

Work first under CRT uniform a mod the full period of all primes <=w, conditional on 6|a, with the restricted periodic map extended to integer 6Z. Actual integer paths will be handled separately. After any deterministic adaptive transcript of eligibility queries, the original residues a mod r remain independent conditional on the FULL transcript: a discovered/positively pinned r has a point mass c_r, and an unpinned r is uniform on the complement of its previous negative set E_r. This follows from the product-cylinder form, even though the next query is a function of the entire transcript.

At the start of a new local spatial window, current center x=a-D with known displacement D. For a lattice window of width R below x, let J_r be the set of candidate residues D+e+-1 mod r as e ranges over 0,6,...,R (R multiple of 6). All possible r-eligibility tests inside that window depend only on the projected symbol

    K_r = a mod r if a mod r in J_r, otherwise * (inactive).

For a pinned r, this is deterministic: retain the exact pin if it is in J_r, otherwise the single symbol *. For an unpinned r write e_r=|E_r|, j_r=|J_r|, k_r=|E_r intersect J_r|. The exact projected distribution is

    Pr(K_r=c | history) = 0 for c in E_r intersect J_r,
                         1/(r-e_r) for c in J_r minus E_r;
    Pr(K_r=* | history) = (r-e_r-j_r+k_r)/(r-e_r).              (2)

Thus for the entire local window the old negatives can be compressed into E_r intersect J_r and the scalar e_r, and old inactive positive pins into one symbol. The projected variables are conditionally independent. Formula (2) suffices for all future adaptive queries inside this window; after new misses remove those symbols and renormalize. One can archive the full old sets for other windows, or replay them from the original transcript. The projection alone is NOT sufficient to reconstruct old information at a later arbitrary window.

This also quantifies the error in treating a restarted phase as fresh. Under fresh uniform residues the active candidates each have mass 1/r and * has mass 1-j_r/r. Exact total variation for an unpinned r is

    TV_r = max(k_r/r, (j_r-k_r)e_r/[r(r-e_r)]).                 (3)

Proof: the lost mass on excluded active symbols is k_r/r; the gained mass on allowed active symbols is (j_r-k_r)e_r/[r(r-e_r)]; the single inactive symbol balances their difference. For a pinned active symbol TV_r=1-1/r, and for a pinned inactive symbol TV_r=j_r/r. For independent projected variables the joint total variation is <=min(1,sum TV_r) by product coupling. The unpinned likelihood ratio of any symbol is <=r/(r-e_r), including * whenever it has positive fresh probability. This gives explicit sufficient criteria for a controlled probabilistic reset; there is no claim that those criteria hold for unrestricted histories.

### Fresh high-scale information beyond the entire traveled span

At an arrival before querying the new center, suppose the entire previous elementary path has displacement T. Every previously fired label r satisfies d(r)<=T, hence r<=T+1. For r>T+R+2, no positive pin from previous firings exists, and old candidate residues at previously visited centers are disjoint from J_r: all signed differences have absolute size <r and distinct 6-centers cannot differ by 0 or 2. This statement assumes only ordinary priority queries before executed moves, not an earlier lookahead that positively pinned an unexecuted high edge. It remains valid after arbitrarily many small-label discoveries.

For r>2(T+R+2), e_r<=2(floor(T/6)+1), j_r<=2(R/6+1). Thus by (3) the conditional joint law on any high pool r>=U>2(T+R+2) differs from fresh local symbols in TV by

    << (T+1)(R+1)/(U log U),                                   (4)

using the elementary prime bound sum_{r>=U}1/r^2 <<1/(U log U) (Chebyshev, dyadic summation). More strongly, even without the factor 2, the conditional probability of no candidate in a specified future window for such r is 1-j_r/(r-e_r)<=1-j_r/r. At the new center alone, for T+2<r<Y the fresh two candidates are disjoint from old vetoes. Consequently

    Pr(no eligible prime r in (T+2,Y) | history)
       <= prod_{T+2<r<Y,r>=5}(1-2/r)
       << (log(T+3)/log Y)^2,                                 (5)

when Y>T+2 (with a constant covering small T). The event that the next least label is >=Y is a subset. This is an exact conditional upper estimate on a leap past the entire previous spatial span, even when the accumulated positive conductor is huge. It is a full-CRT result, not a finite-slab conditional equidistribution assertion. For a window reached after a macroscopic prior path, one cannot replace T by just the most recent epoch's width in (4) or (5).

## 3. Deterministic renewable spatial conductor budget for every path

Let X=6 floor(w^2/48), N=X/6+1, L=log X. Choose any fixed 0<a<2, and

    R=6 floor(L^a/6), V=R+1,
    A_R=4(sqrt R+1) log(R+2).                                 (6)

Consider sufficiently large X, so R>=6 and V<w. At any actual lattice position s, run a local scan in true least-prime order using all primes <=V. Follow low moves only while the accumulated displacement from s remains <=R. At the first proposed edge that would exceed R, stop the scan BEFORE executing it, but record its label if <=V. If there is no eligible <=V prime, stop the low scan at that center (the true next label may exceed V or the trajectory may be terminal). This is a deterministic protocol based on relative offsets, so it makes sense on the periodic CRT extension too.

Every executed edge in the local segment has size <=R; its label <=R+1. For the set of distinct executed labels, sum d(r)<=R, since each has at least one executed edge. Split at sqrt R: at most sqrt R distinct labels below it, and at most R/(sqrt R-1)<=2 sqrt R above it. Adding at most one last proposed but unexecuted label gives the elementary bound

    S_local = sum_{distinct local labels} log r <= A_R.       (7)

No restriction on the total number of previous discoveries, the history of the starting position, or the actual component mass. The sharper Chebyshev split at sqrt(R log R) would give O(sqrt(R log R)); (6) suffices. Since a<2, A_R=o(L), so the local support conductor is exp(o(log X)) uniformly for ALL such scans. In contrast, a global positive conductor may be astronomically large. This is a deterministic result, not a high-probability conductor bound.

Define a physical epoch as follows. Execute the interior segment of the scan; if the trajectory is terminal, finish. Otherwise execute the single next edge, called the boundary edge, and restart the spatial budget at its landing. This boundary edge makes cumulative epoch displacement >R. In particular if its label >V its size exceeds R (R is a multiple of 6). If its label <=V, its size is <=R+1 (in fact <=R). Every nonterminal epoch, counting the boundary edge, moves >R, so each path of total displacement <=X uses at most floor(X/R)+1 epochs. These resets are exact on the original elementary path. They neither change the winner selection nor remove real ancestry. They can be made separately for each original tag, even for tags sharing a long common suffix; no simulation of fictitious independent trajectories is involved.

## 4. Conditional renewal of the supermartingale on CRT, with archive retained

Within each epoch retain the old posterior, using (2) for the local tests. Count S_local from zero for that epoch, charging log r on the FIRST local eligible label r even if the positive pin was already known from a previous epoch. Previously known misses have h=0; known first local hits h=1; known repeated local firings have no new charge. For an unpinned residue test use the actual conditional h=1/(r-|E_r|), with the archived E_r and subsequent misses (or the equivalent projection). On an actual stochastic miss charge log r[-log(1-h)] to W_local; deterministic misses cost zero. Archive all actual outcomes, including the subsequent boundary prime queries; high boundary tests do not add to the local low counters.

For each epoch the same conditional multiplier inequality of adaptive-discovery.md holds:
    Z_local=exp((W_local-2S_local)/(2 log V)),
    (1-h)^(1-x)+h exp(-2x)<=1, x=log r/(2 log V)<=1/2.
Deterministic first local hits have multiplier exp(-2x)<=1; deterministic misses and repeated known local firings have multiplier 1. Thus this is a supermartingale conditional on ANY prior full transcript. Resetting the counters does not reset the posterior. A diagnostic local veto overflow is

    W_local > 2 A_R + 8 (log V)^2.                             (8)

Using (7), its conditional probability during an epoch is <=V^-4. This follows by the nonnegative supermartingale maximal inequality, with lambda=8 log V. There is no conductor stop in this spatial protocol.

For a CRT path stopped at total distance X, the number of epochs is bounded deterministically as above. Each epoch's small-distance part (interior plus boundary edge IF its label <=V) has length <=2R+2. If an epoch has a veto overflow, charge this small part, even if the diagnostic would stop before its physical completion. Conditional expectation then gives
    E[sum small-distance parts of overflow epochs] << (X+R)V^-4.
No independence across epochs is needed. A high boundary edge is NOT included. This is a renewable conditional CRT budget for arbitrary total history lengths. It does not transfer automatically to [0,X], because the cumulative archive's modulus can exceed the slab length.

## 5. A different, fresh local diagnostic transfers to the finite slab uniformly

To avoid conditional finite-slab equidistribution at arbitrary internal positions, for EACH possible integer starting vertex s in [0,X] define a FRESH local diagnostic of the protocol in section 3, starting with no old pins or misses (but not changing the physical path). It uses actual residues of that s, true priority and same spatial cutoff, and stops on (8). The fresh diagnostic and archived diagnostic give the SAME physical winners if not stopped, but generally DIFFERENT W_local; neither is substituted for the other.

Apply the stopped-cylinder proof of adaptive-discovery.md with V=R+1, A=A_R, lambda=8 log V, and the extra deterministic spatial stop. The ordered positive pins plus stop type reconstruct the transcript exactly (spatial stop is determined from the prospective winner and accumulated offset); no fixed discovery depth. Here (7) eliminates all conductor stops; S<=A_R, W<=2A_R+8(log V)^2+log 2 log V for veto stop or regular completion. The number of leaves is at most exp(3 A_R+O(log V))=X^o(1) by the product counting argument. At any leaf with pin modulus Q and unpinned veto density rho, conditional Haar probability mu=6rho/Q. Group primes by dyadic log r, even Bonferroni degree >=16(T_j+log L) as in the earlier paper. The nonnegative product upper polynomial has relative CRT expectation 1+o(1). Its maximum log expansion modulus is
    B_* <=32 W+O(log L log V)=o(L).
The total rounding error on one pinned progression is exp(2B_*), and summing leaves still X^o(1). For any family of local diagnostic transcripts the actual count is <=(1+o(1))N sum mu+X^o(1). In particular the set B_R of all starting positions with fresh veto overflow satisfies

    |B_R| <= (1+o(1)) N V^-4 + X^o(1).                         (9)

This is an unconditional census of integer positions, not a census of weighted internal ancestry. The following spatial argument is needed to use it on arbitrary transported tags.

### Spatial shadow principle (deterministic, all paths simultaneously)

For each b in B_R put a real interval [max(0,b-2R-2),b] in a union Omega_R. Its Lebesgue length satisfies

    |Omega_R| <= (2R+2)|B_R|
              << X R^-3 + X^o(1) = o(X).                      (10)

Any actual physical epoch starting at b in B_R has all its small-distance part within Omega_R: interior drift <=R and any small boundary edge <=R+1. High boundary edges are deliberately excluded. For each original tag, its elementary edge intervals [landing,source] have pairwise disjoint interiors by strict descent; hence its total small-distance displacement on ALL such exceptional epochs is <=|Omega_R|, even if it restarts in the bad set repeatedly. Summing over N tags gives

    D_fresh-veto,small <= N |Omega_R| = o(NX).                 (11)

No probability statement at the transported internal start was made. No mass clipping, no multiplication by the mass of a bad vertex, no need for independence across successive local resets. The same shadow bounds ALL choices of renewal starts along actual paths, provided the charged segment lies within the stated spatial extent. It is unnecessary to construct a disjoint random grid; one global interval union is enough.

For any finite or growing PREDETERMINED mesh of radii R between L^a_min and L^a_max, with 0<a_min<a_max<2 and O(log L) members (e.g. dyadic radii rounded to multiples of 6), the deterministic conductor estimates and X^o(1) errors are uniform, and the union of shadows has length o(X) since sum R^-3=o(1). Thus one may choose the local radius adaptively based on the actual path or even its entire history, from this mesh. The same charge bound holds for the union, without assuming that a selected radius has a fresh distribution. This is a finite-slab renewable local conductor/veto principle for the full trajectory, but only controls the stated exceptional SMALL movement. It does not give a bound on the total ordinary movement or on large boundary jumps.

## 6. Intermediate/high first-discovery gates after spatially bounded local histories

The local conductor bound also allows a fresh census of arbitrary local starts (not necessarily original first-ever starts). For Y>=exp(L^gamma), fixed 0<gamma<1, or Y>=X^alpha (write gamma=1, constants may depend on alpha), require Y<=w. Let G_R(Y) be the actual starting positions whose low scan finishes normally at positive x with Y<=p(x)<=w, having drift <=R, without fresh veto overflow. It has discovered ANY subset of primes <=V; no fixed base or assumed small support is needed.

On a regular leaf x=s-D with D determined by the stopped transcript. The two forms x+-1 avoid V<r<Y. Multiply the nonnegative grouped low Bonferroni upper by a dimension-two Selberg square at primes V<r<=z=min(Y^.1,X^.0005). Pins and low veto moduli are disjoint from these primes. The Euler-product/Markov argument in adaptive-discovery.md gives G(z)>> (log z/log V)^2, and ordinary quadratic rounding error O(z^6). Sum over local leaves using sum mu<=1 and X^o(1) low error factors. Thus

    |G_R(Y)| << N (log V/log Y)^2 + O(X^.01).                  (12)

Here log V~a log L. For a<2gamma, multiplying by the spatial radius still gives

    R |G_R(Y)| / X << L^(a-2gamma) (log L)^2 + o(1)=o(1).      (13)

Include [max(0,s-R),s] for each gate start s in the shadow union. Then on every actual path, every low-only suffix of length <=R ending at a high discovery >=Y is contained in the union of gate and veto shadows, regardless of the path BEFORE that suffix (take the suffix's actual starting vertex as the diagnostic root). Thus the same o(NX) bound holds for the union of all such low displacement intervals, counting each elementary traversal once. This is a global spatial census of candidate local histories, rather than a false upper bound on their incoming mass. The small low-tail displacement also has the elementary pathwise bound O(R(X/Y+1)), so the significance of (12)--(13) is the spatial scarcity and the ability to mark ANY potential local start, not a new bound on the high jumps themselves.

### Optional two-high local gate census, with no conductor-overflow input

For completeness the earlier repaired first-pair argument has a further spatial version. Count local starts s whose first two labels >V are p,q>=Y and <=w, and whose initial and intervening low segments each finish within distance R. For regular two-segment diagnostic keep the same low transcript across the prescribed shift -d(p), resetting the spatial width but using the union support bound 2A_R from (7). Set veto threshold 4A_R+8(log V)^2. There is no conductor stop; p!=q since R<d(p). For any fixed p, the two-scan protocol stops on spatial excess or veto as needed; complete leaves have the two shifts determined. Exactly the product-room and top-product proofs of the corrected adaptive-discovery.md section 5 apply, with low pin and veto error factors X^o(1) and q,u to s=qu+c as before. There is one change in the bad-prime estimate: V is now polylogarithmic rather than subexponential. If a polynomial-sized nonzero exception integer has bad prime factors r>V, those <=L^2 have Mertens loss bounded by O_a((log(L^2)/log V)^k)=O_a(1) for fixed sieve dimension k, and those >L^2 have total reciprocal sum o(1). Thus the same sieve orders hold. The pair count is

    |G_R^(2)(Y)| << N[(log V/log Y)^4(1+log L)^2
                             +(log V/L)^4]+O(X^.99).          (14)

Details of the error: product pq<=X^.9, at most O(X^.9 log X) pairs, z^6<=X^.003, low leaf factors X^o(1); top product both >>X^.4, rectangular hyperbola discrepancy N0 X^(-.02)log^2 X, N0~X/p, low factors X^o(1), high z^8<=X^.004, sum N0 over p and O(L) q-bands O(X L). The high five-form density is 5r-4 on good primes; low unpinned q!=0 and s-veto density (1-1/r)(1-g_r), added weighted charge O(log V); pinned phi(Q) phase cancellation recovers product_{r<=V}(1-1/r). Thus top main O(X(log V/L)^4). These are the same arithmetic identities, not a conditional reapplication to a weighted root.

First-scan veto stops bounded by (9) with the two-scan threshold. Second-scan veto stops after first high p are counted by pinning p on the stopped two-scan leaf; main bound O(N V^-4(1+log L)), total rounding error O(X^.51), since there are O(sqrt X) candidate p and X^o(1) low errors. The first actual p for a local start s is unique. For each actual qualifying pair (including such veto-stop starts whose actual two low spans are <=R), take the two small spatial intervals from s to its first high source and from the first high landing to its second source. Their total length <=2R per start (use radius R if desired). The union length is o(X) if a<min(2,4gamma); indeed the main bound times R is O(X L^(a-4gamma)(log L)^6 + X L^(a-4)(log L)^4), plus negligible errors. This gives a two-discovery shadow for a wider range of radii than the one-gate estimate when gamma<1/2. It controls only the low parts, not the intervening high edge(s). It can be used in the same finite adaptive mesh, provided the inequalities have fixed positive margins. No claim that every actual pair has low span <=R or no medium labels before it. As with the one-gate tail, the pathwise small-length/high-count bound already suppresses low current of these specific pairs; the novel information is the unweighted uniform spatial exceptional-set bound.

## 7. Longer subexponential windows: rare veto blocks and the remaining conductor channel

The short-window method eliminates conductor overflow by design, but can require many ordinary renewals. A complementary result at longer spatial scale illustrates the tradeoff. Take V=exp(L^beta) with 0<beta<1/2, Y>=exp(L^gamma), beta<gamma<1 or polynomial Y, corrected A_Y from (1), and use lambda=8 log V in the original one-segment (not spatially capped) discovery protocol. Then lambda log V=8L^(2beta)=o(L), and previous finite transfer still applies, with veto-stop set B of size <=(1+o(1))N V^-4+O(X^.01). Let C be its conductor-stop set (no bound on |C|). Choose a block width H0 in 6Z, H0>12 exp A_Y+2(V+1), H0~12 exp A_Y. This is possible since beta<gamma, and H0=o(Y), H0=o(X).

Partition space by a translated H0-grid (translate uniformly over H0/6 lattice shifts). For each complete block, consider its top strip of width V+1, including endpoints. Call it veto-bad if the strip contains a position in B, conductor-bad if it contains a position in C. Each integer position can belong to such a strip for O(V) of the H0/6 shifts. Expected total block lengths respectively <=O(V |B|) and O(V |C|), with the obvious truncation to [0,X] plus end blocks. There is a shift for which both are at most four times their respective expected bounds (Markov/union bound; zero expectations exact). In particular veto-bad length is o(X), since V X^.01=o(X); conductor-bad length remains unbounded apart from X.

Every low-only run (labels <=V) traversing a complete block has a first vertex in its top strip, because individual low jumps <=V+1. A regular completed fresh scan from that vertex has drift <=6 exp A_Y, too short to reach the bottom. Thus every completely traversed block of such a run must be veto-bad or conductor-bad. End blocks and partial intersections cost at most 2H0 per run (partition with full lattice grid, clip at [0,X]). For an actual path with n_mid labels V<r<Y, n_high labels >=Y, the number of low runs is <=1+n_mid+n_high and n_high <=X/(Y-1). Strict descent prevents counting a full block twice on the same path. Writing D_<=V for total actual low current across all tags,

    D_<=V <= N |conductor-bad blocks| + o(NX)
                      + 2H0 sum_over_tags n_mid.              (15)

Here 2NH0(1+X/(Y-1))=o(NX), and veto blocks paid by their spatial length. All high/medium elementary transport itself is outside this bound. This is a noncircular spatial long-run reduction for arbitrary heavy starts; it does not claim that conductor-bad blocks occupy little space, or that the count of medium moves is small. The grid statement is useful precisely when a future bound on conductor-stop entrances (not merely unit-tag fraction o(1)) or medium visit counts is obtained. The short-window theorem (sections 3--5) instead has no conductor-bad channel at its own spatial scale, but admits many ordinary short renewals.

## 8. Global current and unresolved step

The physical local reset decomposition partitions EVERY actual elementary path into interior low movements, small boundary edges, and large boundary edges. Let D_small,reg be the sum over all tags of the interior plus small boundary parts of epochs that are not fresh-veto exceptional, and D_large be all large boundary edges (including those at an exceptional epoch). Then exactly, for a fixed radius or any adaptive radius from the finite mesh,

    D = D_small,reg + D_large + D_fresh-veto,small,
    D_fresh-veto,small=o(NX).                                  (16)

There is no conductor overflow at the short spatial scale. Under complete zero collapse D=NX/2, so D_small,reg+D_large >=(1/2-o(1))NX. The ordinary small part can be macroscopic if a tag makes O(X/R) normal renewals; the large boundary edge length may far exceed the rare-shadow radius. These two contributions have NOT been bounded. In particular a local uniform bound on log conductor does not bound how many times a local budget is used, and rare local gates do not bound the mass-weighted length of the subsequent large jumps. The long-block inequality (15) gives an additional residual relation, not a contradiction.

The earlier global U_K+E_{K,M_big} target remains open. A possible next target is a current estimate on chains of regular spatial exits, with an interface that records the large boundary edge and the next local window's projected information, or a noncircular bound on long conductor-bad blocks via such short-epoch chains. Reapplying a uniform root census to arbitrary transported positions, discarding the archive while claiming the same conditional h, or bounding a large jump by its short entrance shadow would be invalid. No full twin-prime proof is obtained. The correction of section 1 is essential independent of these new results.

## 9. Executed finite diagnostics

Run node spatial-renewal-audit.mjs. Actual V8 execution, source blob affecceba50567dfe913020b4b9ab7e39ea54809 and results blob 76161e80030afbfea6da3141135181758403bed2, exact remote readback at b475d4e4404797fc15290470b24733ed73b7d3c6. Projection: 49,888 exact finite residue-set configurations (complete subset pairs for r=5,7, deterministic sampled masks for 11,17), including 3,068 disjoint E,J cases; maximum TV formula error 3.33e-16. Verified likelihood bound and no-hit domination. Five actual finite slabs up to X=960000,N=160001, R=24,60,120; diagnostics used intentionally varied W thresholds T, not the asymptotic (8), to exercise both stop and no-stop cases. SPF independently determines physical low winners and final displacement. No conductor bound violation; epoch number bound and per-tag shadow displacement bound hold in all cases. Largest R120,Y601,T12: 4,721 veto starts, 5,093 regular high gates, 50,150 small and 59,133 large boundary starts, 674,921 interior low moves checked over all local starts, max local S=22.8751 (A_R=229.7177), max W=18.2803; union shadow length 646002, total paid current 2432928, total D=98039376, max paid per original tag486, max epochs21. At T40 there are no veto starts, 5247 gates, gate shadow length185190 and paid current597810. These finite shadow widths need not be small fractions; deliberately tight thresholds are classification controls, not asymptotic tests.

Sampled archived versus fresh scans reproduce identical true winners, but their W values differ (largest slab 3326 differing epoch values in 1600 sampled starts). Example a142548, epoch start142284/end142200, archived W=4.264010894..., fresh W=8.272867547...; another case a47520, start47436/end47430, archived W=2.590355604..., fresh W=2.531769786... shows the opposite ordering. This explicitly tests that resetting counters does not license treating the posterior as fresh. Audit uses same SPF for oracle paths; it validates deterministic identities and local distributions, not asymptotic sieve constants or conditional finite-slab laws. No external literature search or Lean verification.

Provenance: previous critical-displacement README at d5e9839e, formation.md at 6ab84f2c, first-complexity.md at b1943d39, adaptive-discovery.md at 849d5759 (section 5 parameter defect repaired here at user request); earlier structural-breakthrough first-discovery CRT replay is for a different actual-clock model. All previous source and audit files retained.
