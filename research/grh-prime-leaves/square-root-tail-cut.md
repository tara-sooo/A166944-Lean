# The terminal square-root cut and disjoint prime factors before merger

2026-12-01 JST. Paper estimates on the real trajectories. Start with [the prescribed polynomial records](polynomial-record-factor-replacement.md) and [the exact detector](square-root-factor-transport.md). Here a cut is a height in the positive lattice, not a cutoff on label size.

## A signed loss sufficient for the conditional target

Use any one of the many-mark subpopulations from the preceding paper, with N>=X^(1-epsilon) and epsilon small. Its origins lie in one progression mod K. A fixed positive fraction of the ambient history cell was retained, including the leaf restriction. For each origin let T_* be its last marked position among the prescribed positions. Its entire prefix has labels <=Y=sqrt(2X+1), and H_-(T_*)>=1/2+eta. Write the remaining actual chronological steps up to the Y-stopped endpoint as s -> F(s). For the event G of any actual record >Y,

    (1+O(1/L)) Pr(G) >= E H_-(T_*)
                             - E sum_{T_* to S_Y} (H_-(s)-H_-(F(s))).

This follows by telescoping and H_-(S_Y)<=log(2X+1) G/L. No conditioning on a stopping-time filtration is needed: it holds for each path. A strict uniform deficit below the starting mean on an unbounded sequence gives the desired theorem. If G vanishes, every selected path loses at least 1/2+eta in signed normalized logarithm on its remaining
suffix. Earlier replacements have already occurred. The construction permits a vanishing fraction of the original seed set, so even a positive conditional lower bound here need not give a positive limiting fraction of all seeds; it would still yield unbounded twin centers.

## A low cut that sees every failure without assuming finite twins

Use the positive forest with twin-to-zero edges removed. Put Z=Y+1. For real t in [Z,2Z], list **all non-twin** edges e=(b,F(b)) with b>t>=F(b)>0; write J(t) for their number. Let n_e be the number of the N origins whose paths use this edge. Even a path with G=1 can cross this cut. Every path with G=0 does cross it, since its positive root has smaller prime <=Y, so its height is <=Z, and its origin is above 2Z. Each path crosses at most once. Therefore N(1-Pr(G))<=sum_e n_e.

There is a set of t of measure >=Z/2 on which J(t)<=C sqrt(Z)/(log Z)^3. For the integral over the cut interval, an edge with label r contributes at most d(r)<=r+1. Its source b lies in [Z,3Z] for Z large, and r<=sqrt(3Z+1), since the edge is non-twin and d(r)<=sqrt(b+1)+1. For fixed prime r>=5 there are two possible pins b=±1 mod r. In either progression the two neighbors must avoid primes <r. Away from 2,3,r these are two distinct residue exclusions. An upper sieve through min(r/2,Z^kappa), with small fixed kappa and progression length asymp Z/r>=c sqrt Z, bounds the number of such sources by C Z/[r (log r)^2]. For bounded r use the trivial progression count. One may use an upper-sieve level Z^0.2 and absorb its divisor remainder in the free length. Here log min(r/2,Z^kappa) is comparable to log r with a fixed constant for large r<=sqrt(3Z+1). Integrating and summing over r gives mean J(t) <= C sum_{r<=sqrt(3Z+1), prime}1/(log r)^2 <= C' sqrt Z/(log Z)^3. Markov proves the assertion. Thus the number of possible crossing edges is O(X^(1/4)/L^3) on these cuts.

An interval of origins of length 2R with R=lambda X^(3/4)L^3, for any small fixed lambda>0, contains at most C_k N R/X members of our subpopulation. For the ambient history cell apply the same polynomial-record upper sieve in the shorter interval on its progression mod K, retaining B-1 and all the rough forms. Its free length is >=X^(3/4-C_k gamma-o(1)), so fixed upper levels and the same Euler comparison apply. The positive fraction retained compares the ambient count with N. The interval can be clipped against the seed slab; majorize by a full interval of length 2R. No spatial equidistribution of the selected marks is assumed.

Let E_far(t) count ordered pairs of different origins at initial distance >R using the same crossing edge. Pairs at distance <=R contribute O_k(N^2 R/X), by the local bound. Cauchy on the edges, including the diagonal separately, gives on the cuts above

    (1-Pr(G))^2 <= J(t)/N + O_k(J(t) R/X) + J(t) E_far(t)/N^2
                <= o(1) + C_k lambda + C_k X^(1/4) E_far(t)/(N^2 L^3).

In particular, if Pr(G)=o(1) and lambda is a sufficiently small fixed constant, then E_far(t) >= c_k N^2 L^3/X^(1/4) on a set of t of measure at least Z/2. The same implication with adjusted constants holds whenever a fixed positive fraction fails. A pair counted here has a first common positive vertex at or before the crossing edge. The upper origin must descend at least R before this first meeting. All its intervening steps are non-twin, hence each covers at most Y+1. It needs at least R/(Y+1) >>_k X^(1/4)L^3 steps **before that meeting**, with the stated lambda fixed. This lower bound concerns a meeting of distant origins and not the length of an already shared suffix.

## Removing pairs that shared a large prime anywhere in their early paths

This further calculation bounds an actual part of E_far. Take 0<xi<1/8, W=X^xi. For each origin, collect primes >Y dividing either neighbor of ANY of its visited positive vertices at a displacement <=W from that origin. Each origin contributes O(W+1) distinct primes, since each neighbor is <=2X+1 and has at most one such divisor. Fix a contributed prime p. If a second origin shares it at an early vertex, then B' is in one of O(W+1) residue classes mod p, since its displacement is between 0 and W. As all origins are in a single class mod K, and p is coprime to K, at most O((W+1)(X/(Kp)+1)) ambient integers are possible. This argument overcounts so it needs no distributional estimate for pairs.

Consequently, even **before** imposing a common edge or distant separation, the total number of ordered origins sharing such an early factor is

    O(N (W+1)^2 (X/(KY)+1))
      = o(N^2 L^3/X^(1/4)).

For the last comparison use N>=X/K times L^(-O_k(1)) (positive fraction of the cell), K<=X^(C_k gamma+o(1)), C_k gamma<1/16, and 2xi<1/4. Thus if the crossing probability tends to zero, the forced lower bound for E_far persists on pairs whose **entire spatial prefixes of width X^xi have disjoint square-root prime factors**. Choose gamma small enough that the prescribed records and the many marked factors all lie inside that width. The same counting works for factors >X^beta, beta>1/4, with O_beta(1) factors per integer and 2xi<beta-1/4, provided also 2xi+C_k gamma<3/4 and the primes of K are smaller than X^beta.

The remaining far-pair quantity has an explicit interpretation: same positive low-cut edge, initially separated by >lambda X^(3/4)L^3, no shared large factors over the first X^xi spatial units of either orbit, and a long path before their first merger. The count above controls shared-factor pairs. It gives no upper estimate of the required size for the complementary, disjoint-factor pairs. The signed loss on the remaining trajectory and this complementary merger count are the unresolved parts of the proof attempt.

## Analytic inputs and finite checks

- Kiran S. Kedlaya, *Notes on analytic number theory*, chapter 10, explicit formula (10.2.1) and GRH consequence (10.3.1), inspected 2026-12-01. Character orthogonality gives the reduced-AP error used in the cell counts. [Chapter 10](https://kskedlaya.org/ant/chap-errorbounds2.html)
- Kevin Ford, *Sieve Methods*, Spring 2023, Theorem 3.6(a), printed pp. 38–39, inspected 2026-12-01. We use upper/lower weights with absolute value <=1, dimension fixed for fixed k, and a large level-to-sifting exponent for the lower estimate. The cofactor and cut upper bounds only need a bounded upper-sieve factor. [Lecture notes](https://ford126.web.illinois.edu/sieve2023.pdf)
- Banks and Shparlinski, *On values taken by the largest prime factor of shifted primes*, J. Aust. Math. Soc. 82 (2007), abstract and opening background, inspected 2026-12-01. Fixed shifted primes provide context for the large-factor question; their result is not an input about adaptive endpoints. [Publisher](https://www.cambridge.org/core/journals/journal-of-the-australian-mathematical-society/article/on-values-taken-by-the-largest-prime-factor-of-shifted-primes/70E8936E1A6D912AD175E23624CF9FB3)
- The copy of the preceding record law used here is [lane X at its original commit](https://github.com/tara-sooo/A166944-Lean/blob/01b8203a80f83a4b293e2ba615615b85d12191ef/research/grh-prime-leaves/prime-sweep-record-law.md). The proofs here use the prime-sweep map, not independence of a full CRT word at polynomial cutoff. No additional distribution conjecture or novelty claim.

Run `python3 research/grh-prime-leaves/square_root_factor_audit.py` from the repository root. [Code](square_root_factor_audit.py) and [observed JSON](square-root-factor-results.json). The three tagged slabs (X=300000, 1000000, 3000000) contain 253 seeds. All reach a large root in the finite sample. Independent trial-factor roots on four full small lattices exercise small roots and equality at the integer square-root threshold. The separate exact B=5743065249732 witness has consecutive true record labels 211 and 265861 and three distinct minus-side factors above sqrt(2X+1) at X=3190591805406. The modular pins alone would not verify these label updates: the code also checks every smaller prime at each firing. These finite checks do not test the asymptotic probabilities or the final GRH implication. No Lean verification of the new mathematical estimates.

The extension of the audit checks three true square-root-height cuts with 4, 11 and 10 failed origins and nonzero ordered far-pair counts. It also refutes a stronger possible route pointwise. At X=1000000 the two fixed-7 tags B=1595082 and 1598022 (v=17, z0=43 in this finite test) have disjoint sets of primes >sqrt(2000001) over **all** visited vertices within 96 of their respective origins. They nevertheless first meet at 1595058 and both use 1595058 -> 1595040. Their root is 1593540. The example tests mere disjointness as an exclusion of a positive merger; it is not a failure of the large-root gate or a test of its asymptotic far-pair threshold.

[Exact test strip, actual visit rate and repeated-label histories](square-root-trial-strip.md)
