# A different structural view: the aligned prime-tile clock

2026-11-29 JST · exploratory checkpoint after 44f9edd · Issue #11. Motivated by the user's question whether waiting, repeated labels, coalescence and entropy arise from one mathematical structure rather than being separately estimated. This is a change of representation, with exact elementary deductions and actual finite audit. No new asymptotic twin-prime lower, Lean verification, independent review, or novelty claim. Existing work already uses linear combinations of height/clock, modular return constraints, reverse-flow and merger ledgers; the specific object investigated here is the common integer-line tiling and its cut partition. Full overlap review has not been carried out.

## 1. Conjugacy to an aligned prime tiling

Use Negative MIN on even x>=0 with state clock n and arrival clock t=n+1. For a moving odd prime p, the original two conditions are p|t and p|(x+1) at even t, or p|(t-2) and p|(x-1) at odd t; choose the least eligible p. If no moving prime, use p=1 for idle (Lean winner uses 0 for idle). The state update in either case is (x,n)->(x-p+1,n+1).

Change coordinates to u=n-x, keeping n. Since x even, u and n have the same parity. The original two divisibility conditions are exactly
    p|u,  p|n-(-1)^n.
For example at even t (odd n) both n+1 and x+1 must be divisible by p; their difference is u. At odd t (even n) use n-1 and x-1. Thus the rule is exactly
    p = least odd prime factor of gcd(u,n-(-1)^n), or 1 if none;
    (u,n) -> (u+p,n+1).
There is no gcd(0,0) state in the even-x domain; if u=0 then n=x is even and n-1 is odd nonzero. The ordinary gcd is taken nonnegative. No approximation to actual MIN, no assumed clock independence.

Every step covers the integer interval [u,u+p). For p>1, its left endpoint is a multiple of p, so this is precisely a whole block of the p-lattice. Unit steps fill in the remaining intervals. Along an actual path these tiles form a disjoint consecutive partition of its u-range. All paths use the SAME aligned grids for each prime, even if their births occur at different clocks. Distinct paths' p-tiles are either exactly the same horizontal interval or disjoint; they can have different n phases. The canonical birth A even divisible by 6 has
    n0=3-A/2, u0=3-3A/2=3n0-6.
Hence births lie on one straight line in (u,n). The known twice-height is H=2n+x=3n-u, initially 6; its update is H'=H+3-p. On actual canonical paths H>=0. This turns the height budget into the strip geometry of aligned horizontal steps (length p) with vertical increment 1. In any portion where source H<=B, every actual label p<=B+3.

## 2. Waiting and repeated labels in the same language

A waiting interval is a consecutive run of unit tiles: x=n-u stays constant. At each traversed left endpoint the other prime grids are either absent or their n gates are closed. No separate probabilistic waiting-time model is built into the representation.

For any fixed odd prime q and actual consecutive finite tile word starting at U0 and ending at U1, let N_q be the number of q-tiles. The exact q-slot budget is
    sum over tiles [floor((u+p)/q)-floor(u/q)] = floor(U1/q)-floor(U0/q).
A q-tile contributes exactly 1. Other tiles contribute the number of q-lattice boundaries they pass (with the right endpoint included and left excluded). Thus N_q<=floor(U1/q)-floor(U0/q), and the remaining slots are accounted for exactly by other tiles. This is a telescoping identity, not itself a new asymptotic repeat estimate.

If two firings of p occur at tile starts (u_i,n_i),(u_j,n_j), then
    sum_(i<=k<j) p_k = m p,
    j-i = n_j-n_i == (-1)^n_j-(-1)^n_i (mod p),
    H_j-H_i = 3(j-i)-m p,
where m>0 is an integer and p_k=1 on idle ticks. For the same parity, j-i is a positive multiple of 2p; for opposite parity, the shortest possible positive odd wait is p-2 or p+2 depending on initial parity. Equivalently the adjusted quantity H-3(-1)^n at p-event sources is a multiple of p, and any two such values differ by a multiple of p. If H lies in a strip of width less than p-6, then this adjusted value is the same at both firings, with a corresponding exact clock/gain balance. These are reformulations of return congruences in one shared tiling. A simple local consequence is that an uninterrupted word p,q,p of three moving tiles with distinct primes p,q is impossible, because both endpoints of the intervening q-tile must be divisible by p. Consecutive p,p is itself possible only for p=3 with the appropriate parity; do not assert all repeated labels have an intervening idle or different prime.

## 3. Synchronize by an integer cut rather than a clock

Fix an integer cut K and a finite cohort whose actual tiled paths all traverse [K,K+1). Every root crosses K on exactly ONE tile e=(u,n,p), meaning u<=K<u+p.

For ANY given p, its horizontal tile is forced:
    u = p floor(K/p).
This uses the signed floor for negative u. There is no need to encode or sum over a spatial landing or departure location at this cut. The n gate for an odd prime p is forced to exactly one residue modulo 2p, determined by the parity of u:
    n=p+1 mod 2p if u even,
    n=2p-1 mod 2p if u odd.
If the crossing tile's source H=3n-u lies in a fixed interval of length B (in particular [0,B]), there are at most floor(B/(6p))+1 different physical p-tiles crossing K. This is a candidate upper: exact winner competition can only decrease it. For unit tiles the same bound at p=1 follows from parity alone. In particular, when B<6Y, for p>=Y the prime label alone identifies at most ONE crossing tile. Two roots crossing the cut on the same such label must share the full physical state and have coalesced. This is not merely a congruence of their spatial positions. The high-label cut rank is at most sum_(Y<=p<=B+3) (1+floor(B/(6p))) when sources are in [0,B]. It does not by itself force the twin asymptotic: one needs an actual population or weighted cut occupancy estimate, and the raw rank bound is too large for the old near-density source.

For a fixed cohort spanning a common cut interval, let E_K be the tile containing cut K for a uniform root. The partitions by E_K are nested: if two roots share a tile at K, deterministic MIN gives the same endpoint and all subsequent states, hence the same tile at every later cut. Unlike a projection to spatial x alone, equality can never split at a later u-cut. Partitions may already contain mergers before the first observed cut; births after it must be treated as injections, not as part of the fixed cohort.

Exact entropy identity for each adjacent pair of cuts:
    H(E_K)-H(E_(K+1)) = H(E_K | E_(K+1)) >= 0.
At K->K+1 a tile spanning both cuts retains its mass and identity. Only tiles ending at K+1 can coalesce, and they do so exactly when their endpoint clocks match (same physical state); then they take one common next tile. If a next tile has incoming root masses m_i and M=sum_i m_i, its contribution to the entropy loss is (1/N)sum_i m_i log(M/m_i). Thus all coalescence and entropy accounting is localized at the tile junctions, while tile lengths are exactly the labels, and waiting is the run of unit tiles. For fixed cohort this identity is exact, with no cutoff, no reverse probability construction, no independent residue assumption. This is an elementary deterministic partition identity; it does not show that the total entropy loss is small.

## 4. Research direction and limitations

The common object is a directed graph of aligned prime tiles, with unit tiles, height strip and a birth line. One can propagate ancestry masses in increasing u (or reverse them), with birth injections at u0 and no cycles. At a cut only a single horizontal interval per prime is possible. The basic obstacles are now the occupied n phases at its endpoints and the merging of those phases, not four unrelated phenomena. Possible next investigation: use the arithmetic structure of a cut and the synchronized phase capacity to bound actual entropy production on a height strip, or derive a conserved/monotone weighted occupation of the aligned grids that forces long unit runs. It is important to seek a theorem that improves a real lower or upper, rather than merely rename previous bounds; this checkpoint alone does not yield such a theorem. It is not yet known whether this representation is substantially easier to analyze than the original clock or previous coarse-cell and exact-clock inverse descriptions.

## 5. Finite audit

[aligned_prime_tiles_audit.mjs](aligned_prime_tiles_audit.mjs), commit 0b6d6d349bca6d99ecb49456a10f78acdcbb6ed8, blob f00fe7421ca613086f0effce33dd539d50bcc88c. Run node research/time-reversal/aligned_prime_tiles_audit.mjs. Exact ECMAScript function executed in the research runtime before commit; remote source compared exactly. No standalone Node process or Lean kernel run. Four actual cohorts of canonical multiples of 6 with A starting 1200,12000,120000,1200000; sizes 40,80,120,160; common cut widths 1000,1500,2000,3000. 400 roots,759384 actual ticks,13507 moving tile alignments,880400 cut-root incidences,12697 prime-phase capacities,880000 partition incidences,7500 adjacent entropy checks including direct merger sum,3600 prime-slot conservation checks. All assertions passed. At largest base, 160 roots already merged into 18 distinct tiles at first common cut, falling to 9 by final cut; entropy from 1.990656 to 1.461002 nats. These small clustered cohorts are diagnostics only, not estimates for the near-3/11 source or asymptotic entropy. Audit field mergedPairs is an unused zero-initialized counter, not a measured merger statistic; use mergerCuts and distinct tile counts. Main and sibling branches unchanged.
