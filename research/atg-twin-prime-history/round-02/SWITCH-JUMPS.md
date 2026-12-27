# Short signed switches after finitely many uncharged actual jumps

Extension of `SHORT-SWITCH.md`. It is helpful to measure an arithmetic history budget rather than total distance. Additional jumps are *physical legal edges*, not teleportations with unweighted, freely chosen displacements.

Fix the maximum root support \(s\ge2\) and the nonnegative integer \(j\). Keep the same separated launch marks, shrinking the fixed \(\delta\) if necessary so that
\[
 6\delta(2s-1)+4\delta j s\le 1/2,\qquad24\delta+8\delta j\le 2/3.
\]
Within each of two actual prefixes witnessing a clause after the marked landings, allow a selected list of at most \(j\) additional legal jumps with labels \(\le X^{2\delta}\). The *total displacement* of every other post-launch move on that prefix is at most \(Y\). The two lists may be different. The same option used in different clauses may use separate lists for an upper count. This gives a larger class of clauses than the pure distance budget. The two original marks have labels at least \(X^{3\delta}\), disjoint from every auxiliary prime.

The number of marked origins sufficient to delete every self-complement path on at most \(s\) roots in this budgeted-clause system, on good cuts, is
\[
 O_{s,j,\delta}\!\left(w(1+Y)^{(2j+1)s}
                       (1+\log L)^{2js} X^{-3\delta}\right). \tag{13}
\]
Taking \(Y=X^{\delta/((2j+1)s)}\) makes this \(o(n/L)\), while each individual extra jump can have displacement as large as \(X^{2\delta}+1\). For the open three-root statistic defined in (12), using this budget on both sides of both contacts gives
\[
 T_3^{\rm budget}\ll_{j,\delta}
 w(1+Y)^{2+4j}(1+\log L)^{4j}(L^{-6}+X^{-3\delta}). \tag{14}
\]
Thus \(Y=L^{(3-\eta)/(2j+1)}\) for any fixed \(0<\eta<3\) gives \(o(n L^2)\), in the presence of the \(j\) extra physical jumps on each incident arm. Original, long or mixed contacts outside these budgets cannot be dropped from the full disjoint path problem.

**Counting the offsets, primes and actual sources.** In each of the \(2\ell\) incidences of a closed path in the proof of (10) fix the auxiliary prime labels in order. For each auxiliary fire, record the cumulative displacement of the *other* post-launch moves up to that fire, a multiple of 6 in \([0,Y]\). Its source is the launch landing minus that stored offset and the known displacements of the previous auxiliary jumps on this incidence. At each contact also record the difference of the two final ordinary (non-auxiliary) displacements. Its magnitude is at most \(Y\); the individual final displacements are not needed. Equation (11) now holds with an explicitly known signed sum of the auxiliary displacements added to \(h_j\). There are at most \(\ell+2j\ell\) small offset parameters. Fixing them and all labels puts every launch and auxiliary firing site at a specific translate of the single free integer \(z\). The positive pin bound for \(z\) uses one necessary congruence per distinct prime over all these sites; discard inconsistencies or drop extra hits. This remains valid if some of the auxiliary firing sites coincide, or their prime labels repeat. The product bound from the displayed hypothesis pays the CRT rounding.

After fixing the auxiliary primes, their displacements are independent of each launch prime as a variable, because the numeric bands do not overlap. The signed-sum uniqueness argument and the two-distinct-sources nonzero-divisor argument for a repeated *launch* prime in (10) therefore yield the same \(O_{s,\delta}(X^{-3\delta})\) reciprocal saving. An auxiliary prime as small as 5 costs only its single harmonic weight, \(\sum_{p\le X^{2\delta}}1/p=O(1+\log L)\). Summing once for each distinct such label gives the powers in (13). If a record uses neither actual displacement nor an actual auxiliary divisibility pin it must not be counted using this bound.

For (14), four incidences contribute at most \(4j\) auxiliary pins and offsets in addition to the two final ordinary-offset differences. After fixing that data, the three centers for (12) are unchanged translates in the two outer launch labels with only their shifts altered. Thus the same uniform prime means apply to their singular factors. Omit all pinned primes from the three-center sieve, including small auxiliary pins: their number is bounded in terms of \(j\), so this inflates the product by a bounded factor (sieve primes \(\le11\) were already discarded). The progression length is \(\gg X^{1/3}\) and the identical rounding estimate is absorbed. Repeated launch marks are treated as in (12), before any roughness sieving, and the auxiliary harmonic sums are as above. This proves (14).

**Unlimited small edges, without a displacement hypothesis.** If all non-auxiliary legal steps on an incidence have label at most \(R\), set \(P_R=6\prod_{5\le p\le R}p\), the product being over primes. Each such step stays in its current \(P_R\)-block: the residue of the source modulo \(P_R\) is a multiple of 6, and no such residue in \([0,d(p))\) is \(1\) or \(-1\) modulo \(p\). Strict descent bounds the displacement of each uninterrupted run by \(P_R\), regardless of its number of moves. The selected \(j\) auxiliary steps split the other steps into at most \(j+1\) runs. Thus (13) and (14) apply with \(Y=(j+1)P_R\), *without any limit on the number of small steps*. For (14), fixed \(0<\eta<3/2\), take \(R=((3-2\eta)/(2j+1))\log L\). The prime number theorem gives \((j+1)P_R\le L^{(3-\eta)/(2j+1)}\) eventually. Similarly for (13) one can take \(R=(\delta/(2(2j+1)s))L\). Neither statement controls an unbounded number of auxiliary jumps above \(R\).
