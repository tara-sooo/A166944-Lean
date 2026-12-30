# Whole terminal reach has the order property iff there are infinitely many true twin pairs

Independent-auditor proposal, verified by routing. This is the bare-infinitude counterpart of the quantitative-supply whole-history shattering result. It uses only classical Dirichlet prime progressions and elementary graph geometry; no quantitative twin density, GRH, Hughes, or ordinary Collatz conjecture is required.

Let E be the set of lower terminal labels t>3, t=5 mod 6, such that t and t+2 are both prime. Let G(p,t) be the R125 unclocked directed reach to this specified actual terminal t from an actual prime p>3. Zero steps and genuine terminal swaps are allowed. At a nonterminal p the child labels strictly decrease. At a terminal the two labels differ by 2 and form a closed pair. Consequently every label at any date along a directed path from p is at most p+2. A nonterminal ancestor may choose different children; all are still subject to that upper bound.

## 1. Infinite half-graph, conditional only on bare infinitude

The following conditions are equivalent:

(i) E is infinite.

(ii) For every k there are genuine prime roots p_1,...,p_k and genuine lower terminal labels t_1,...,t_k with

    G(p_i,t_j) = [j <= i]   for every 1<=i,j<=k.                 (1)

Indeed one infinite sequence with (1) for every pair of positive indices exists if (i).

Proof. Suppose E infinite. Inductively select t_i in E larger than the maximum of all previously chosen roots plus 2 and all earlier labels, and let h_i=t_1...t_i. Choose a prime p_i in the reduced class

    p_i = 2 mod h_i,    p_i = 1 mod 6.

The class modulo 6 h_i is reduced, so Dirichlet supplies arbitrarily large genuine p_i. Require p_i>h_i+2 and increasing beyond earlier roots. Then p_i-2=a_i h_i with integer a_i>1 and its actual D(p_i) is composite. For each j<=i, t_j divides D(p_i), so t_j is a genuine direct child, and G(p_i,t_j)=1. For j>i, t_j>p_i+2 by construction. The universal descendant-height bound proves G(p_i,t_j)=0, regardless of every possible side branch. Induct indefinitely.

Conversely, in any matrix (1) its columns must have distinct labels: two indices j<j' differ in row i=j. Thus k<=|E| whenever the palette is finite. Arbitrarily large matrices force E infinite. No label count is inferred from CRT without the chosen terminal inputs. End proof.

In model-theoretic terms the formula G restricted to actual lower terminal columns has the order property precisely under bare twin infinitude. This is a statement about that specific relation, not stability of a larger structure containing other predicates. A finite palette makes every column family finite. Unlike R125 direct-divisibility shattering, (1) does not show the independence property (IP); a half-graph is a nested chain, not arbitrary subsets. The R129 quantitative-supply theorem giving all subsets uses actual near-minimal cofactor joins to control all smaller *unselected* labels even when they lie below the root. Under bare infinitude the present argument only excludes future labels by their height; it cannot exclude an arbitrary smaller unselected label.

## 2. Every root can carry a prescribed finite ordinary Collatz repair state

Fix the R125 grid I, its shifts y_i, common K, and row offsets a_S. Fix once and for all a deadline d sufficiently large that every grid pattern S has at least one symbolic residue class J_{S,d} (proved in the R128 joint-prime-root manuscript, from the R125 grid theorem). For any S choose a class j_S in J_{S,d}. Define r_S=a_S+2^K j_S mod 2^(K+d), which is odd.

Under (i), we can construct the infinite half-graph (1) such that, **for any prescribed sequence S_1,S_2,... of grid patterns**, the same actual prime roots satisfy

    F_d(p_i+y_c) = [c in S_i]   for every c in I and every i.   (2)

To do so, retain the induction above, and add the reduced condition

    p_i = r_{S_i} mod 2^(K+d)

while imposing p_i=1 mod 3. This is equivalent to requiring the earlier orientation p_i=1 mod 6 because r_S is odd. The new modulus is coprime to h_i except for factors 2 and 3 absent from all the labels. CRT and Dirichlet again give arbitrarily large primes. For each fixed pattern S, the symbolic row agrees with the actual finite repair vector except at finitely many isolated integer roots (at most O_I((d+1)^2 2^d)), since any nonidentity meeting between two finite affine expressions determines at most one integer. Choose p_i larger than all such exceptions for all the finitely many S. This verifies (2) on the same physical prime and preserves every lower-triangular G entry.

In particular the entire half-graph can be placed on any one fixed finite repair vector, or on arbitrary varying vectors. No condition is imposed on eventual ordinary Collatz convergence of those roots. All translated starts in (2) are actual integers, not simultaneous primes. Conversely (1) with any further grid constraint still requires arbitrarily many distinct true terminal labels, so no new premise affects the iff in Section 1.

## 3. Unbounded actual history multiplicities do not force this order property

A useful precise control, without any additional label supply, is obtained from the fixed known true terminal label t0=5. For every m>=1, choose a true prime p with

    p = 2+5^m mod 5^(m+1),   p=1 mod 6,

and require p>5^m+2. As above one may prescribe any fixed finite repair state (2). Every reduced CRT class has infinitely many genuine primes by Dirichlet. This is a genuine nonterminal and

    v_5(D(p)) = m

exactly. Thus with columns indexed by positive integer thresholds j, the direct occurrence-multiplicity relation

    M(p,j) = [at least j literal occurrences of terminal 5
               among the immediate children of p]

has an infinite half-graph M(p_m,j)=[j<=m], even using just one known terminal and the arbitrary finite repair state.

This is not a half-graph for G: all the literal copies represent the same terminal column t0, and an existential reach entry collapses them to one. It rigorously separates arithmetic growth of path/leaf multiplicity, or order on depth/cost thresholds, from the order property of *distinct genuine terminal labels*. In particular no inference of infinitely many actual terminals from an unbounded multiplicity statistic is valid on this basis.

## 4. Remaining supply problem for the mixed basin-terminal indicator

Retain the existing R128 mixed predicate S(n) = B(n) and [some actual t in E divides n+1]. R128's original Monks-based mixed-predicate-periods theorem classifies it on every arithmetic progression; we do not repeat that proof. In particular its nonperiodicity by itself need not isolate twin infinitude, since failure of ordinary Collatz also produces it.

To eliminate every already supplied terminal in a finite collection E0, restrict to n=0 mod P0, P0=product of E0. All the old divisibility events are then absent from n+1. A positive actual S observation in this progression necessarily supplies a genuine new t dividing n+1. Conversely, if such an additional terminal already exists, CRT followed by Monks's ordinary basin-progression theorem supplies a convergent n in this progression with n=-1 mod t. This specifies why a positive test here would be a true new-label certificate rather than a duplicate weighted occurrence. It is **not** an independent lower bound for that event: both the half-graph construction and this CRT converse start from the new terminal as input.

There is no non-circular prime supply from the present order-theoretic argument or the finite Collatz repair information. To exploit this reduction one still needs a positive actual S bound in the old-terminal-excluding progression, or another arithmetic mechanism producing a genuine new endpoint independently. Numerical complexity of finite repair rows, unbounded literal multiplicity of a fixed terminal, and formal nonterminal common ancestors are insufficient by the explicit controls above.
