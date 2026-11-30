# Long compatible chains: positive-discovery branching, growing-dimensional roughness, and full-edge spatial shadows

2026-12-01 JST. Continuation of a314bbac427368260bc5c5562bab584d3e7f6830 on research/min-critical-displacement-current. Clock-reset greedy map, NOT chronological MIN. Retains the earlier spatial renewal, corrected adaptive discovery and formation arguments. Paper deductions, actual finite Node.js diagnostics; no Lean kernel check, literature priority assertion or twin-prime proof.

## 1. Setting and theorem

As before X=6 floor(w^2/48), N=X/6+1, L=log X; p(x)=min(lpf(x-1),lpf(x+1)) at a positive 6-center, d(p)=p-epsilon_p, epsilon_p=1 for p=1 mod6 and -1 for p=5 mod6. Real active elementary edge x->x-d(p) if p<=w, zero absorbing. Every actual tag path is strictly decreasing between edges and has lifetime drift <=X. The stage insertion process is the earlier exactly equivalent forest. We count actual paths from arbitrary integer vertices, not a putative uniform law of transported tags.

Choose fixed parameters
    0<beta<gamma<1,
    Y=exp(L^beta), Z=exp(L^gamma),
    eta=min(beta,1-gamma)/2,
    k=ceil((10/eta) L^gamma/log L).
All bounds are for sufficiently large X, so Z<w. High labels mean primes in [Y,Z]; medium labels V<p<Y and above-Z labels are not silently admitted. For the spatial version choose fixed
    0<a<2(1-gamma), R=6 floor(L^a/6), V=R+1.
A compatible k-block from a starting vertex s consists of k high edges, each preceded by a possibly empty, complete T_V low segment of drift <=R; no other labels intervene. Include the kth high edge itself, and no final low tail. The block is the actual elementary trajectory, not just endpoints. Its total displacement is <=
    H=k(Z+1+R) = Z^(1+o(1)).
The high labels may repeat and vary arbitrarily across the whole band. Define E_h as the set of starting vertices s in [0,X] cap 6Z with such a block having at most h distinct high labels. Choose h<=k with
    h log Z=o(L).                                            (1)
For gamma<=1/2 one can take h=k (no support cap), since k log Z=O(L^(2gamma)/log L)=o(L). For 1/2<gamma<1 one can take h=floor(L^(1-gamma-epsilon)) with fixed 0<epsilon<1-gamma (h<k eventually). More generally only (1) and h<=k are needed.

We prove the UNIFORM INTERVAL census: for every real interval I subset [0,X],
    # (E_h intersect I) <= C (|I|+1) Z^-5 + F_X,               (2)
where C may depend on fixed exponents and F_X=X^o(1), independent of I. An explicit bound from the proof is
    F_X <= exp(O(h log Z + k A_R + (log Z) log V
                     + log L log V + L^(gamma+eta) + log(k+1))),
    A_R=4(sqrt R+1) log(R+2).                                  (3)
All exponents on the right are o(L). In particular k A_R=O(L^(gamma+a/2)). This is stronger than an upper count on the whole slab only. It will allow a deterministic subpolynomial bound on uninterrupted compatible RUNS, not merely a small average drift.

Two essential differences from the previous fixed-size pair census: known high labels have at most ONE repeat branch at a given interface; and every additional high source adds TWO rough forms even if its label is repeated. Thus the degree of the sieve grows with the number of visits, not the number of distinct labels.

## 2. The positive-only high discovery tree, with exact low transcript

Work first under the full CRT model conditioned on a starting root s in 6Z, periodic extension of T_V to all integer 6-centers (previous conductor barrier). This is a tool to enumerate integer cylinders; no distributional assertion about actual large finite intervals is made here. At each high visit, let the current source be x=s-D, where D is determined by the past transcript. Maintain the high positive pins s mod p=c_p for discovered high labels. Low primes <=V use the exact priority query algorithm of adaptive-discovery.md: known pins, previously missed residues E_r, query remaining candidates, conditional h_r=1/(r-|E_r|), persist across low segments. The low and high pools are disjoint.

For each low segment follow T_V until terminal, or discard the branch if the proposed next low edge would move it outside the width R. A prospective last low pin is allowed for the budget. At a low terminal, build a deliberately RELAXED high transition:
- Among discovered high labels, eligibility at x is known exactly: c_p-D is +/-1 mod p. If at least one is eligible, there is just one repeat child, for the LEAST eligible known label, with unchanged cylinder weight.
- For each not-yet-discovered prime p in [Y,Z], allow either sign pin s=D+/-1 mod p, a new child with weight 1/p times its parent's weight. Discard new children beyond h distinct high discoveries. One may also require p smaller than the least eligible known label when it exists, but omitting that restriction is safe.
- Take the selected actual-size edge -d(p), append its high source offset D, then begin next low segment, until k high edges have been executed.

Unknown high primes' negative eligibility information is NOT imposed by this tree. Medium labels are also not queried. Thus its sibling cylinders may overlap; it is an upper envelope, not the law of a stochastic approximation to the original map. Every actual qualifying block follows a branch because, if its true least label is known, it must be the least eligible known label, and if new, one of the allowed pins. At all intervening actual low steps true priority <=V agrees with T_V.

The raw cylinder weight of a leaf is exactly
    mu=(6/Q) rho prod_{new high p} 1/p,
    Q=6 prod_{discovered low r} r,
    rho=prod_{undiscovered low r<=V}(1-|E_r|/r).                (4)
No high negative information is contained in mu. Independence of low and high residues is exact under full CRT for this cylinder, even after adaptive choices. At a low query, child masses sum to the parent's mass. At each high transition, the sum is at most
    B=1+2 sum_{Y<=p<=Z} 1/p = O(1+log L)
times its parent's mass (Mertens). Consequently the sum of weights of complete k-high leaves is <=B^k, and the same bound holds for all stopped leaves taken together if each high branching is normalized by B and the resulting subprobability tree is completed by a cemetery outcome. In the latter statement unnormalizing leaves with j<=k completed high transitions costs at most B^k. In particular
    log B^k=O(k loglog L)=o(L^gamma).                          (5)
This removes the naive k^k count of repeated high choices. Repeated labels require no new positive pins, but they DO require every high source to obey least-factor roughness. That extra condition is imposed below.

## 3. Persistent low veto budget and compact replay

Use the spatial deterministic support estimate of spatial-renewal.md in each low segment:
    sum log r of its distinct used/prospective low labels <=A_R.
With at most k low segments, the union support has log product S<=k A_R. Thus there is no low conductor overflow even in a relaxed branch. The proof is purely geometric: sum d(r) over distinct executed labels <=R, split at sqrt R, add at most one proposed label. On the cumulative low query transcript define
    W=sum over stochastic low misses log r * [-log(1-h_r)],
    U=exp((W-2S)/(2 log V)).
S charges only the first global positive low discovery, not repeat tests. Low posterior is retained across high shifts, including old misses; known repeats have multiplier 1. The previous conditional inequality
    (1-h_r)^(1-x)+h_r exp(-2x)<=1, x=log r/(2log V)<=1/2
gives a nonnegative supermartingale. Stop before physical continuation on the first W>2k A_R+20 (log Z) log V. Then U>Z^10. Overshoot is <=log2 log V. At a normalized high transition U is unchanged on surviving branches (cemetery value 0), so it remains a supermartingale under the normalized tree measure; low queries use exactly the node's conditional product cylinder probabilities. The sum of RAW weights of veto-stopped leaves is therefore <=
    B^k Z^-10.                                               (6)
This does not assume high paths are mutually disjoint or that old low residues can be reset as fresh. Each scan is of bounded spatial length; tree depth in micro queries is finite at fixed X. A qualifying actual k-block whose diagnostic stops early is included in one of the veto leaves (its actual path still continues, and its full span is <=H).

Compact replay of leaves:
- record the ordered positive low discoveries (r, s mod r) across all k scans; repeated low firings and negative tests are reconstructed in priority order;
- for high discoveries record only their index j among high visits, prime p, and sign. At every unlisted high visit the repeat must be the least eligible known label, so it is unique. Its shift and subsequent low query offsets follow deterministically. Include the number of high transitions completed and stop type.
For the next listed low discovery, assume misses until its first matching unknown query, replaying all prior known tests and the high transitions; a feasible transcript cannot skip an earlier occurrence of its own true residue. On exhaustion of the list replay to the specified completion or stop. Invalid records are discarded. Thus no low firing count, high repeat word, or arbitrary gap lengths must be encoded.

There are at most exp(O(h log Z + log(k+1))) high discovery lists (choose <=h indices and labels/signs, crude (2kZ+1)^h). For the low list, its squarefree product n<=exp(k A_R), there are <=n residue assignments and <=n orderings (if j distinct primes their product is >=j!). Sum n^2 to obtain <=exp(O(k A_R)) lists. The total stopped/complete leaf count is
    exp(O(h log Z + k A_R + log(k+1)))=X^o(1).                 (7)
The actual high pin modulus is <=Z^h, though the rounding argument below needs only the leaf count and coprimality. All offsets are fixed in each leaf. For a complete leaf there are k distinct high source offsets, with total displacement <=H even on this relaxed trajectory.

## 4. A growing-dimensional roughness sieve independent of high pin reuse

At a true high source x=s-D_i its two neighbors avoid every prime below Y. For a complete leaf, consider the 2k affine forms s-D_i+-1, i=1..k. They are distinct because D_i are strictly increasing multiples of 6; within one pair the difference is 2. Let Delta be the nonzero product of their pairwise differences. We have
    log |Delta|=O(k^2 log(H+2)).
This uses the whole spatial span, not a bound on the size of the original s. Use sieve primes
    L^4 < r <= z=exp(L^eta), r not dividing Delta.
They exceed V, are less than Y, and are disjoint from ALL low and high pin moduli. The number of forbidden residues at each retained prime is exactly 2k. Since r>L^4, all densities g_r=2k/r are small. Lost reciprocal mass from excluded factors is at most log|Delta|/(L^4 log(L^4))=o(1), uniformly in the leaf (gamma<1). Mertens gives
    sum_good 1/r = eta log L - log(4 log L)+O(1),
and sum_good (2k/r)^2=o(1). Hence
    rho_high=prod_good(1-2k/r)
             =exp(-(2eta+o(1)) k log L).                       (8)
This is a uniform estimate for growing dimension 2k; it is not an application of a fixed-dimensional sieve with unspecified dimension-dependent constants. Even if all k high moves recycle a small support, their source offsets remain distinct and (8) still holds.

For finite-interval transfer use a nonnegative even Bonferroni polynomial for this high veto, of degree the smallest even integer >=C0 k log L, C0 an absolute sufficiently large constant. The upper inequality follows at each integer with m violations from sum_{j<=d}(-1)^j binom(m,j) >=1_{m=0}. For independent CRT residues its expectation is between rho_high and rho_high+Lambda^(d+1)/(d+1)!, Lambda=sum_good g_r=O(k log L). Since rho_high>=exp(-C1 k log L), taking C0 large yields expectation (1+o(1))rho_high, uniformly. Its largest expansion log modulus is
    O(k log L log z)=O(L^(gamma+eta))=o(L).                    (9)

The low veto polynomial is the previous grouped logarithmic-band construction: for dyadic bands of log r let T_j=sum -log(1-|E_r|/r), degree smallest even >=16(T_j+log L). Each band polynomial nonnegative; product expectation (1+o(1))rho; largest expansion log modulus
    B_low<=32 W+O(log L log V)=o(L)
by section 3, including the veto overshoot. Telescoping miss charges for still unpinned r justify the inequality even when some earlier misses belonged to now-discovered primes. This low polynomial is used on both stopped and complete leaves. Multiply it by the high polynomial on complete leaves only. Disjoint prime pools give factorization of the CRT main term; nonnegativity gives a pointwise upper bound on the actual conditions in that leaf.

On ANY real interval I, one fixed pinned progression modulo Q prod p together with one expansion residue class modulo m has count |I|/(Q prod p m)+O(1), uniformly in its endpoints. Every subset modulus m occurs once in the combined expansion; at most m residue classes, coefficients +/-1. Thus absolute rounding error per leaf is <=O(exp(2(B_low+O(L^(gamma+eta))))). Summing all leaves using (7) gives (3), independent of |I|. This avoids any assumption of equidistribution on a huge full CRT period, and works for arbitrarily located I even if far shorter than X.

For regular complete leaves the sum of main terms is <=
    (1+o(1)) |I|/6 * B^k exp(-(2eta+o(1))k log L).
For veto-stopped leaves it is <=(1+o(1)) |I|/6 * B^k Z^-10. By (5) and k=(10/eta+o(1)) L^gamma/log L these are O((|I|+1)Z^-5) with substantial slack. This proves (2). We have included all actual qualifying blocks, whether their low diagnostic is regular or veto-stopped. No estimate is made on a chain with a low span >R, an intervening medium label, an above-band label, or more than h distinct highs.

## 5. Full low-phase variant: no bound required on low segment lengths

For a complementary useful theorem choose V=floor(L^b), fixed 0<b<beta, and take ALL primes 5<=r<=V as low (not an arbitrary selected subset). Their full conductor
    P=6 prod_{5<=r<=V} r=exp(O(L^b))=X^o(1), P=o(Y)
by Chebyshev. All low runs, including arbitrary chains of ordinary low spatial renewals, have drift <=P-6 by the exact conductor barrier. Fix the initial residue s mod P; then the entire low map and all repeated low calls after prescribed high shifts are determined with no veto budget, and the phase weight is 6/P. Use the same positive high discovery tree; per high phase branching mass <=B and sum over initial low phases is 1. Replay counts exp(O(log P+h log Z+log k)), no low adaptive leaf factors. Apply sections 4's high sieve, with U=L^4>V and offsets bounded by
    H'=k(Z+1+P)=Z^(1+o(1)).
The same (2) holds, now for blocks with ARBITRARILY LONG low segments (in practice bounded by P-6), with F_X<=exp(O(L^b+h log Z+L^(gamma+eta)+log k)). The final low tail after a block need not be included; any such tail is <=P-6. This is not the previous fixed-selected-small-conductor hypothesis on each actual low support: every label below the chosen V is allowed and the entire trajectory through those labels is reconstructed exactly. The price is a gap between V and Y. It does not handle a run containing arbitrary labels in (V,Y).

Theorems in sections 1--4 are useful with V=R+1 larger than this complete low-phase choice (potentially V>L), and with low support differing from segment to segment; they retain the physical span condition. The two versions should not be conflated.

## 6. A shadow for the ENTIRE block, including its long high edges

Use H from section 1 or H' from section 5; write H_* for either. For every actual qualifying block start s in E_h, form the full downward interval [max(0,s-H_*),s]. Let Omega be their union. A block's actual elementary edge intervals (including all high jumps, not just entrance/exit low repairs) are contained in this shadow. For any real interval I=[l,r] within [0,X], all such shadows intersecting its interior have starts in [l,r+H_*] intersect [0,X]. Thus (2) gives the UNIFORM local measure bound
    |Omega intersect I| <= H_* #(E_h intersect [l,r+H_*])
                         <= epsilon_X |I| + G_X,              (10)
where epsilon_X=O(H_* Z^-5)=o(1) and G_X=O(H_* F_X+H_* (H_*+1) Z^-5)=X^o(1). Consequently |Omega|=o(X). Unlike the previous two-high fixed-k census, the rare event here is sufficiently rare compared with the size of the HIGH jumps, since the growing dimension gives a factor Z^-5 rather than a log power.

For any original tag, its successive elementary edge intervals have disjoint interiors. For any selection of actual qualifying blocks along its path, counting traversed intervals once, their total transport is <=|Omega|. Therefore for ALL original tags combined, the true current of such blocks (including the high jumps) obeys
    D_blocks <= N |Omega|=o(NX).                              (11)
No bound on the mass at a block start, no cap on total number of later renewals, no fresh-residue assumption at an internal position. This is a direct extension of the spatial shadow principle to full long-distance transport in the specified class. The high jump cannot be paid for by just its short entrance shadow; it is the entire long block that is rare enough here. A fixed finite family of these band/radius choices can be used adaptively along the actual paths by taking the union of their deterministic shadows (sum of epsilon and G bounds); no selection-independence assertion.

## 7. Uniform bound on long chains and necessary dense local discovery blocks

A compatible RUN is a consecutive sequence of high edges in [Y,Z], each preceded by a qualifying low segment. Count from its actual first low-segment start to the last high landing, with no uncounted intervening edges. Split into successive nonoverlapping k-blocks and a final remainder of fewer than k high edges, whose total length <=H_*. Let I be the spatial interval of the run.

If h=k, or if every complete block has <=h distinct high labels, then EVERY complete block is contained in Omega, and together they cover all of I except the final remainder. By the uniform local bound (10),
    |I| <= |Omega intersect I|+H_*
         <= epsilon_X |I| + G_X+H_*.
Thus
    |I| <= B_X := (G_X+H_*)/(1-epsilon_X)=X^o(1).              (12)
This is a UNIFORM spatial obstruction to long chains, stronger than an average current bound. We do not need the crude total shadow width o(X) to be small compared with each individual run. For gamma<=1/2 it holds for every such run, with no restriction on its number of distinct high primes or repeated labels. For 1/2<gamma<1 and h=floor(L^(1-gamma-epsilon)), it applies to runs whose individual k-blocks have sparse distinct-high support, even if the union of supports across blocks is huge. In the full low-phase variant the bound applies to every trajectory segment using only labels <=V or in [Y,Z], with a final low-only tail <=P. In particular such segments cannot achieve macroscopic displacement on the quadratic slab. This deals with normal low runs interleaved with arbitrarily many high renewals in that spectrum.

For general h<=k, call a complete block dense if it has >h distinct high labels. The identical argument, now leaving dense block lengths uncharged, gives
    |I| <= epsilon_X |I| + G_X + H_* + D_dense(I),
    D_dense(I) >= (1-epsilon_X)|I| - G_X-H_*.                  (13)
Thus any long compatible run with |I| much larger than G_X+H_* must carry almost all its transport through dense blocks. Each such block requires >h local distinct high labels, and local positive log conductor >=(h+1)log Y. Those need not be globally new labels; do NOT charge a local discovery as a first lifetime discovery. This is a structural constraint for subexponential scales beyond sqrt(log X), not a mass bound for the dense blocks themselves.

A further exact residual for gamma<=1/2 in the complete low-phase setting: let A be the allowed spectrum <=V or [Y,Z]. Each maximal A-only piece of any actual path has drift <=B_X+P (also a low-only piece). Separate other labels into intermediate outside-A labels <X^alpha, and polynomial labels >=X^alpha, with fixed 0<alpha<1/2. There are at most 1+n_mid+n_poly A-only pieces on a path, and n_poly<=X/(X^alpha-1) by descent. Thus over all tags
    D_A <= (B_X+P) sum_tags n_mid + o(NX).                    (14)
No conductor-bad block width remains in this inequality; it is a new consequence of uniform run control for a spectrum with a gap. But B_X can exceed individual medium jump lengths; (14) does not bound all medium or polynomial transport. It implies if the path uses only A and polynomial labels >=X^alpha, all A transport is o(NX), even without bounds on giant groups. More generally complete collapse forces
    D_mid + D_poly + (B_X+P) sum_tags n_mid >= (1/2-o(1))NX.
D_mid, D_poly are actual elementary currents at those labels. This is not a contradiction.

The theorem does NOT prove that all labels up to Z can be used without a gap: many medium discoveries between V,Y are still permitted on real paths and break these chains. In spatial version a low gap exceeding R breaks the run as well. For gamma>1/2 high pin discovery lists without the cap h may exceed the available finite interval budget. At polynomial high scales, even the growing high sieve budget (9) for a chain long enough to beat the polynomial jump width is no longer sublinear in L. No bound on those dense, medium or polynomial channels, no full twin-prime proof. In particular one must not multiply a fixed-pair roughness estimate by an arbitrarily large high jump length, or treat repeated high label choices as independent.

## 8. Executed finite diagnostics and exact preservation

Run node chain-shadow-audit.mjs. Actual Node.js v22.16.0 container execution, source blob 06e8994202cc45f9e2716c2540cf2012a1c0a651, results blob 489399c65ecdf4d3f50b3734b967b35735036af2. Exact remote blob match at cc12170fdfd8a85089e5d10c13637e6a58356e95. An earlier scratch/transcription of the SPF sieve omitted the guard if(!spf[j]), producing a priority inconsistency; the verified final code includes this guard, was executed in Node, and both actual file hashes match remote. No inference drawn from failed scratch runs.

Four complete CRT controls (full low phase variant), max 85085 lattice phases. With low {5}, medium {7}, high {11,13,17}, k=h=3: 244 complete relaxed leaves, CRT weighted count with medium vetoes 860 (integer leaf memberships, multiplicities allowed), independent full phase enumeration also860, actual qualifying roots806 incl204 repeated-label histories. With low {5}, no medium, high {7,11,13}, k=h=3: 278 relaxed leaves, 676 exact memberships and brute676, actual460 incl364 repeats. Two controls with capped distinct support h2 and longer chain had zero complete leaves and zero actual. Raw weight <=B^k in all. These checks test the exact positive-pin branching/roughness multiplication, not the asymptotic large-dimensional sieve.

Six actual integer controls up to X6000000,N1000001, R120..240, finite high bands and k3..5; these do NOT satisfy the asymptotic separated-band/large-k parameters, and are not fitted to the theorem's density. Every actual k-block's first positive pins and known-repeat eligibility/least priority checked; all elementary distances and low log support budgets checked. Largest X6M,V29,Y31,Z607,R240,k=h5: 184629 starts,35504 repeated-label blocks,923145 high-source compatibility checks, max uninterrupted high run30 visits/span5436, max block2400<=H4240, max low log support20.7986. Full exact block shadow width4612764, total selected actual block current285704754, total actual D1279153332, max paid per tag5502. h3 same paths: 1922 sparse,182707 dense blocks, shadow170652, paid3411552, max dense run5328. Example actual chain 6108->5850, word31,59,53,31,43, low gaps0,0,30,12,0 (span258); example two-palette recurrent block 2502->2346, word41,23,41,23, gaps0,0,18,6. All per-tag shadow, exact run partition, 12000 local interval-shadow checks, and independent reverse mass-current total passed. Full finite shadow coverage may be large (parameters intentionally small); no extrapolation, no finite numerical verification of the growing-dimensional asymptotics.

Provenance: prior spatial-renewal.md @a314bbac (local deterministic conductor and shadow, corrected adaptive budget), adaptive-discovery.md @849d5759 with explicit correction at 6cedb2b8 (weighted low query and grouped Bonferroni), formation.md @6ab84f2c and first-complexity.md @b1943d39 (least-prime phase structure). The positive-only high tree plus growing-dimensional uniform local sieve and whole-block shadow is the present paper deduction. No external literature search or Lean verification.
