# Many choices per separated group, with simultaneous real prime pivots

This strengthens the quantifiers in the common-start question. It is about a family **selected** in one true Round 09 cluster, not arbitrarily prescribed ratios. The number of groups and the separation scale are fixed before \(n\) grows; the size *inside each group* grows. Distinct groups, but not arbitrary labels in the same group, are guaranteed separated.

Use \(Q,h,B,L,\rho,K\) and the fixed \(r\)-colour support of [the separated shapes](repeated-separated-shapes.md). Fix integers \(\ell\ge1,\ q\ge2,\ G\ge2\), with \(K\rho^\ell\to\infty\), \(K\rho^2\to\infty\), and \(\rho K^{1-(q-1)/\ell}\to\infty\). All implied constants may depend on these fixed choices. There exist a single prime cluster, a selected collection of (increasing) shifted labels in that cluster, and \(G\) groups of these labels, with the following properties:

* Each group contains \(\gg K\rho^\ell\) distinct labels. From any group take one, or from any group take several, up to \(q-1\) labels total: **all of them occur from each of \(\gg \rho K^{1-(q-1)/\ell}\) distinct common starting primes in that cluster**. The starting primes may depend on the requested labels. The occurrences for one fixed selection can be made pairwise root-disjoint at the cost of a constant depending on \(q\).
* The reduced denominators of labels in different groups have \(d_B\)-distance at least a fixed \(\delta>0\). They are each this far from 1. The very same family has both the separation-between-groups property and the universal simultaneous-occurrence property.
* With the verified 102 colours and \(\ell=q=99\), each group has \(\gg(\log h)^{99}\) labels, and **any 98 labels** from their union co-occur from \(\gg\log h\) different starting primes. For any desired *fixed* \(G\) this holds at some fixed \(\delta(\tau,G,\ell,q)>0\). We do not assert that a predetermined list of 99 linear forms is simultaneously prime, or that \(\delta\) can be fixed as \(G\to\infty\) with this palette.

## 1. Two full-dimensional sets of slopes may use the same colours

As in the linked proof, take \(M\) marker centres \(m_i\), to be fixed sufficiently large, a small cloud \(U\) of \(N\asymp K\) distinct slopes and \(V=\bigcup_{i=1}^M m_iU\). Take \(W=U\); no additional colours are needed. Shrink all fixed height and real-spread constants if necessary so that the products \(vw\) lie below \(B^{\tau_0}\) for a fixed \(\tau_0<\tau\) and their log spread is at most \(1/(4Q)\). They have common factor count and congruence modulo \(Q\). Use precisely one progression parameter \(t\) as in [Round 09, §3](../round-09/repetitions.md#3-common-factor-and-prime-form-moments). The successful outputs
\[
 p_t(v,w)=A(6(t+5x)+1)vw-2
\]
with repetitions of the same integer discarded form a cluster. The incidence graph can have different edges giving the same integer; we deal with them, rather than pretending that the two sets of slopes have disjoint support.

Choose \(\ell\) independent uniform right entries \(w_1,\ldots,w_\ell\) with replacement, in addition to a uniform \(t\). Let \(X_i\) count the slopes in \(m_i U\) adjacent to all the sampled entries. Conditional on \(t\), a fixed \(v\) is counted with probability \((\deg_t(v)/N)^\ell\). Jensen and the one-form lower estimate on \(t\) give \({\mathbb E}X_i\gg_\ell N\rho^\ell\).

For the second moment, fix distinct \(v,v'\) in the group. Suppose the sample has \(m\le\ell\) distinct right entries and there are \(b\) coincidences between \(vW_{\rm sample}\) and \(v'W_{\rm sample}\). On the \(m\) distinct right values these coincidences are precisely edges with fixed ratio \(v/v'\) (orient the larger-to-smaller or reverse consistently). Their graph has in- and out-degrees at most one and no cycle, so is a disjoint union of paths, with isolated values allowed. Given the equalities and order pattern, there are only \(m-b\) free seeds; all other values are determined. There are at most \(C_\ell N^{m-b}\) such ordered samples. They require exactly \(2m-b\) distinct prime outputs. The upper bound (4) in Round 09 gives probability \(\ll_\ell\rho^{2m-b}\) in \(t\). Relative to \(\rho^{2\ell}\) the cost is thus
\[
 O_\ell((N\rho^2)^{-(\ell-m)}(N\rho)^{-b}).
\]
For \(v=v'\), there are \(m\) distinct required outputs, giving \(O_\ell(\rho^\ell)\) after summing multiplicities. Consequently \({\mathbb E}X_i^2\ll_\ell(N\rho^\ell)^2\). These moment constants are independent of \(M\) for the fixed admissible height regime. As before, with positive probability at least \(c_\ell M\) groups have \(X_i\ge c_\ell N\rho^\ell\).

## 2. Make every requested subset simultaneously good

For a fixed \(t\), call a \(q\)-element subset of \(V\) bad if its members have fewer than \(T=\lfloor c_0\rho N^{1-(q-1)/\ell}\rfloor\) common neighbours in the *original* \(W\). The expected number of bad subsets retained in the sampled common left neighbourhood, even conditional on \(t\), is at most
\[
 (MN)^q(T/N)^\ell\le M^q c_0^\ell N\rho^\ell .
\]
First choose \(M\) with \(c_\ell M\ge G+1\); then choose \(c_0>0\) small enough that Markov's inequality and the positive-probability event of §1 can hold together with fewer than \(c_\ell N\rho^\ell/2\) retained bad sets. Fix this \(t\) and this sample. Delete one left entry from each remaining bad subset. There are still \(\gg N\rho^\ell\) entries in each rich group, and every \(q\)-subset of the survivors has at least \(T\) common \(W\)-neighbours. The conclusion for smaller subsets follows by extending them to \(q\) elements; the survivor count tends to infinity.

Let \(v_0\) be the smallest remaining slope and discard its group from the output labels; at least \(G\) other rich groups remain. For each retained \(v>v_0\) use the *distinct* label \(v/v_0\). Any at most \(q-1\) requested labels together with \(v_0\) have \(T\) common neighbours. A common neighbour \(w\) gives a physical starting prime \(p_t(v_0,w)\), strictly increasing with \(w\), and the higher prime with slope \(v\) gives exactly the prescribed shifted ratio. Distinct \(w\) can give overlapping copies through other positions, but each fixed copy of a shape of length at most \(q\) meets at most \(q^2\) copies; dividing by \(q^2\) suffices for disjoint copies. Distances between denominators are computed at \(v_0\) and independent of \(w\); the Lipschitz calculation from the linked note applies to every pair of *different* groups, including \(v_0\)'s group. This proves the assertions. For \(r=102,\ q=\ell=99,\ K\gg h^{99}\), the two bounds specialise to the stated powers of \(\log h\).

**Scope.** Having unboundedly many prime-realised labels inside each one of a finite number of denominator neighbourhoods is compatible with a finite supply of upper twin primes. This proof does not turn labels in one group into arbitrarily many uniformly separated groups. That is exactly the distinction needed for the fixed-width infinitude test.
