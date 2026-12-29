# R65: actual cofactor costs on a mixed-owner stop, and the finite affine-candidate obstruction

We use the genuine two-root stopped block of R64, which is a restricted positive transfer inspired by the stopping arithmetic in OpenAI/math #021, not a two-root Jacobsthal theorem. We show that its whole **actual integer cofactors** can be made to have their ordinary genealogy costs without losing the stopped block's relative mass. This still does not extract a prime parent. We also give an elementary structural obstruction to forcing a genuine genealogy edge merely by guaranteeing several primes among a fixed family of affine candidates (as in a cardinality-only application of a Maynard tuple result). Neither argument assumes no new twin terminals; the two-sided normal-cost comparison is stated under finite E where needed.

## 1. A uniform per-tag capacity

Use R64's notation in two-root-aligned-stops.md. Put \(A=d_0\), \(B=d_2\), and use tag prime \(r\in I\subset[R,(1+\eta)R]\). All selected prime factors of \(AB\) and r are at least P and \((A,B)=1\), with tag primes dividing AB discarded. The parameters satisfy \(P\to\infty\), \(P\le(\log R)^C\), \(|I|\ge R/(\log R)^C\) and
\[
       J_r=X/(rAB)\in[P^{s_0},P^{s_1}],\quad
       1<s_0\le s_1<\infty,\qquad
       B\le R^{1/2-\epsilon}.
\]
As in R64 the latter bound uses the external published Dirichlet GRH when B is not polylogarithmic. We write \(J=X/(RAB)\), so \(J_r\asymp J\). The stop counts actual n satisfying
\[
       X<n\le2X,\quad n=r A m,\quad B\mid n+2,\quad
       (n(n+2),\prod_{\ell<P}\ell)=1.
\]
Here m is an actual integer whose permitted interval has scale BJ. Let \(T_r\) be the number of such n at a given tag, and \(N_I=\#(I\cap\{\text{prime}\})\). R64 proves
\[
       \sum_{r\in I\ {\rm prime}} T_r\gg N_I J V_2(P),
       \qquad
       V_2(P)=\frac12\prod_{3\le\ell<P}(1-2/\ell)
                       \asymp(\log P)^{-2}.                   \tag{1}
\]
All fixed constants here may depend on the declared stop parameters.

There is also a uniform capacity bound
\[
                          T_r\ll J V_2(P).                    \tag{2}
\]
Indeed the opposite-owner constraint specifies one class \(m=m_0+Bv\) modulo B, and the free variable v ranges over an interval of length \(J_r+O(1)\). At each odd prime \(\ell<P\) the two forbidden equations \(m=0\) and \(r A m+2=0\) give two distinct classes of v, since r,A,B are units modulo \(\ell\) and \(2\ne0\). At 2 there is one forbidden class. Apply the ordinary dimension-two upper sieve in v at a small fixed power \(P^\delta\) of P with \(\delta>0\) sufficiently small in terms of \(s_0\); elementary intersection remainders \(O(1)\) in this interval are then negligible, and the product is \(\asymp(\log P)^{-2}\). This proves (2), without any prime progression estimate for this fixed tag. In particular (1)--(2) force a positive fraction of the actual tag primes to have \(T_r\gg J V_2(P)\), not just an unspecified collection of possibly overloaded tags. This is still a rough-pair stop, not a prime-parent count.

## 2. Keep genuinely typical whole residual costs on the same stopped pairs

Take W from R64's actual observables: the terminal leaf count N, the fixed internal count \(F_{23}\), the full lower occupation Q, the original nonnegative envelope defect \(\log(M(p)/p)\), or any fixed nonnegative combination. Extend completely additively to all positive units modulo six. Denote its ordinary slope by \(c_W\). The R55 moments with R56 terminal compensation imply in ordinary integer dyads
\[
 \#\{Z<u\le2Z:(u,6)=1,\ W(u)>(c_W+\delta)\log u\}
       \ll_{\delta,H,W} Z/(\log Z)^H                         \tag{3}
\]
for every fixed \(\delta>0,H>0\). The corresponding count in prime dyads is \(O(Z/(\log Z)^{H+1})\). If E is finite the two-sided version holds with \(|W-c_W\log|\le\delta\log\). These earlier bounds use their stated external analytic inputs; we do not replace them by a Cramer cofactor model. A fixed finite list of W may also be used, by a union bound.

The actual stopped pairs counted in (1) can simultaneously be required to satisfy
\[
                W(r)\le(c_W+\delta)\log r,\qquad
                W(m)\le(c_W+\delta)\log m                    \tag{4}
\]
with an \(o(1)\) relative loss in the lower bound as \(R\to\infty\). To see this for m, retain the common interval used in the R64 proof. Its length \(M_*= (1-O(\eta))BJ\) and height are comparable. Its P-rough, B-coprime integer count is at least a constant times
\[
                         M_*\,\frac{\phi(B)}{B}\frac1{\log P}.
\]
The bad m in (3) have count \(O(M_*/(\log M_*)^H)\), with fixed H chosen large. The relative loss is
\(O((B/\phi(B))\log P/(\log M_*)^H)=o(1)\), since the elementary Euler bound \(B/\phi(B)\ll1+\log\log(3B)\) and \(\log P\ll\log M_*\) apply. This removal is done **before** the relative prime-tag count for each retained m. Thus the same uniform relative tag AP argument as in R64 applies to all remaining m.

For the bad tags themselves, do not attempt to subtract the unconditional prime exceptional set inside each individual AP modulo B. Use (2) after obtaining the relative stopped lower. The bad tags in the full tag dyad have number \(\ll R/(\log R)^{H+1}\) by the prime version of (3). Their total stopped mass is at most this number times \(O(J V_2(P))\). Since \(N_I\gg R/(\log R)^{C+1}\), pick \(H>C+1\); the loss relative to (1) is \(o(1)\). This also shows that a positive fraction of all tags can be retained with the stated typical cost and the positive number of genuine good stops. No independence of the two genealogy forests is being invoked.

The result supplies, on the exact same stopped configurations, the whole source weight
\[
                  W(n)=W(A)+W(r)+W(m)
                       \le W(A)+(c_W+\delta)\log(n/A).         \tag{5}
\]
This is complete additivity on actual n, even when the factors overlap. Under finite E the analogous two-sided relation with \(c_W\pm\delta\) is available on the same retained pair family. If B=1 then m has only polylogarithmic height in R, and its cost is in fact \(O(\log\log R)\) from the pointwise bound \(W(m)\ll\log m\), irrespective of a moment estimate.

There is a further genuine two-sided-**owner** version if
\[
                              A\le(\log R)^D                   \tag{6}
\]
with D fixed. Here the superscript two-owner means imposing the upper costs on **both integers** n and n+2 (not assuming finite E). Put \(k=(n+2)/B\), so k belongs to an ordinary interval of scale \(X/B=R A J\), with log-height \(\asymp\log R\). Bad k in (3) number at most \(O(R A J/(\log R)^H)\). Each bad k fixes n exactly, and the number of possible tags r dividing that n is \(O(1)\): indeed \(n\ll R^{3/2+o(1)}\) by (6), the bound on B and the polylogarithmic J. Subtract this upper from (1), choosing \(H>C+D+4\). The relative loss is \(o(1)\) because \(\log P\ll\log\log R\). We have therefore proved the simultaneous whole-forest bounds
\[
 \begin{split}
 W(n)&\le W(A)+(c_W+\delta)\log(n/A),\\
 W(n+2)&\le W(B)+(c_W+\delta)\log((n+2)/B)
 \end{split}                                                   \tag{7}
\]
on a genuine positive proportion of the same stopped reference mass, with if desired the two-sided versions under finite E. The tag multiplicity is bounded, so (7) holds on \(\gg N_I J V_2(P)\) distinct n. For \(A=R^{a+o(1)}\), \(a>0\), the direct opposite-cofactor bad count has an extra factor \(R^a\) relative to the stopped main. A fixed inverse-log moment cannot pay it; the bad k would need to be controlled *relative to their actual progression modulo A* or by a new coupled cost estimate. This is the precise restriction in (6).

For example take \(B=R^{b+o(1)}\) with fixed \(0<b<1/2\) and assume its genuine cost \(W(B)\le a_0\log B\). If (6) holds, then \(X=R^{1+b+o(1)}\), and the positive pair count in (7) is \(X^{1/(1+b)+o(1)}\) (the incidence upper from (2) matches that exponent). The normalized opposite-owner bound is
\[
              W(n+2)/\log X
                 \le \frac{c_W+b a_0}{1+b}+O(\delta)+o(1).
\]
Thus when B is cheap this does realize a true fixed fractional cost reduction of the **actual integer forest**. Its count exponent loses \(b/(1+b)\), the same height fraction devoted to the cheap source in the R64 AP budget. This is not a prime-root deficit: the required B is an input low-cost source, and \(B>1\) forces n+2 composite.

## 3. Why the mixed stop does not upgrade a true prime-root source exponent

The two candidate sides have fixed owner factors \(rA\mid n\), \(B\mid n+2\). For B>1 the second side is forced composite, since \(n+2>B\); the first side is always composite in the stated scale because \(m\gg P^{s_0}\). The prime-tag r is real, but its own D(r) is not n or n+2. To have a genuine prime parent \(v=n+2\) with child product \(n\), the stop must at least have B=1. In that case (5) would give the desired full-root upper whenever v is actually prime, since its sign is then +1 and \(D(v)=n\). But avoiding primes below \(P\le(\log R)^C\) does not force v prime at height \(X\ge R\). The actual prime extraction problem is exactly left over after the stop. A prime divisor q of the opposite cofactor k when B>1 is not a substitute for that parent: \(D(q)=q\pm2\), not the polynomially much larger source n. Its whole history is not controlled by the direct divisibility \(q\mid n+2\).

There is also an elementary count budget which applies even **if** a new extraction successfully makes any chosen subset of the multiple candidates prime. Suppose a prefix A is drawn from a genuine source set with size \(X^{a\sigma+o(1)}\) at scale \(X^a\), while the remainder has its ordinary cost. Regardless of the number of labels or tag candidates attached to each n, there are at most
\[
                     \sum_A O(X/A)=X^{1-a+a\sigma+o(1)}        \tag{8}
\]
distinct possible n (or translated prime parents). This is an upper on the arithmetic candidate set, without a prime sieve or assumption of disjoint stops. Their potential cost reduction from their specified normal cofactors is at most the log-height fraction a of the source/typical cost difference, as in (5). Under finite E the two-sided normal bound makes this statement precise. With exponential weight the same computation is the convex interpolation of R64 §3, up to log powers and the fixed normal-cost tolerance. Multiple candidate labels may improve logarithmic efficiencies, not this distinct candidate exponent.

In particular for a fixed finite palette of zero-cost sources (such as the known upper terminals for Q), the number of source products A up to 3X is at most \(O((1+\log X)^s)\) for a fixed source palette size s. If one tries to obtain \(W(n)=o(\log X)\) while the cofactor remains typical with \(c_W>0\), then \(\log(n/A)=o(\log X)\), that is \(A\ge X^{1-o(1)}\). Even granting primality of all resulting parent candidates, their total number is \(X^{o(1)}\) by (8) or direct summation. In the original stopped block the factors of A must exceed P, so after P passes the fixed palette there is not even such an A>1. Allowing those small known factors by a relaxed local sieve would not rescue the exponent. This is a count limitation for this particular normal-residual construction; it is not an upper on all genuinely low-history roots or on unknown non-typical cofactors.

## 4. A fixed affine tuple cannot force a compatible genealogy edge by cardinality alone

There is another exact limitation on a possible way to extract genuine parents from many candidates using a multiple-prime tuple theorem. Fix \(k\) distinct integral affine forms
\[
                       L_i(u)=a_i u+b_i,\quad a_i>0.
\]
Restrict to an admissible class of u modulo six so that \(L_i(u)>3\) all have fixed unit signs \(e_i\). Assume the forms are pairwise nonproportional. Proportional forms can be collapsed for this discussion: two distinct proportional integer affine values cannot both be prime for sufficiently large u. We consider actual prime values among the forms with u tending to infinity. If \(L_i(u)\) is a child of a genuine nonterminal \(L_j(u)\), an integer cofactor C at least five satisfies
\[
                    L_j(u)-2e_j=C L_i(u).                     \tag{9}
\]
Even if the cofactor is *not prescribed*, its ratio is asymptotic to \(a_j/a_i\); for all sufficiently large u an integer ratio must equal that fixed ratio, if it is an integer at all. Thus (9) eventually holds only when it is a polynomial identity with \(C=a_j/a_i\ge5\). The compatible pairs have a fixed graph.

Write \(s_i=b_i/a_i\). For a given j the identity forces
\[
                         s_i=s_j-2e_j/a_j.
\]
There is at most one i with that normalized constant because the forms are nonproportional. Consequently each j has at most one incoming compatible edge from a child i; the edge follows strictly increasing slopes since \(a_j=C a_i\). The undirected compatibility graph is a forest: any cycle would have a maximal-slope vertex with two incoming edges from smaller slopes. In particular its independence number is at least \(\lceil k/2\rceil\) by bipartite coloring.

This proves a precise **cardinality-only obstruction**: a statement that some m of the k affine forms are simultaneously prime, for \(m\le\lceil k/2\rceil\), does not imply a genuine child-parent edge by combinatorics of the fixed arrangement. An independent set of that size is always a compatible pattern with respect to cardinality and has no such edge. The statement does not claim that this independent pattern is necessarily realized by infinitely many u, only that cardinality alone cannot force the edge. Ordinary Maynard-type guarantees with k sufficiently large for a prescribed m do not provide the \(>k/2\) guarantee needed to infer an edge simply by cardinality for every forest. In particular a star of many candidate parent forms cannot be made to contain its specified tag prime by a mere count of several successful forms.

A deeper path certified by affine candidates would require all its nonconstant intermediate prime labels to be genuinely prime; with the fixed tuple, every certified step belongs to this same forest. No path of positive length can be inferred from an independent set. A branch involving two nonconstant affine children cannot multiply to an affine parent identity, since their product has positive quadratic leading coefficient. This does not exclude joint-primality estimates **on specific related edges**, nonlinear or changing-height constructions, or a proof that the actual selected prime subset has additional graph structure. Those are precisely additional arithmetic inputs, not consequences of finite-multiple-prime cardinality.

For comparison Banthia's Collatz finite-word last-hit construction has a genuinely valid integer inverse word after the appropriate modular constraints and a canonical last-high hit that identifies its depth. The signed prime genealogy also has genuine first downward hits once the tree exists, but a selected inverse word \(a r+2e\) is only an integer *candidate* parent before its primality is known. Equations (1)--(7) preserve actual real integer cost and stop mass; (9) describes why a finite fixed candidate cardinality lower is not equivalent to this needed edge primality. The last-hit bookkeeping cannot turn the same local roughness event into a prime birth, nor reduce the distinct source count (8) by relabeling the same candidate.

**Status.** The actual mixed stopped block retains simultaneous normal residual whole-history costs, including both owners within (6), and has genuine per-tag coverage. Its exponent budget and the fixed affine compatibility forest isolate two concrete impediments to multiple-candidate source amplification. No new independent positive prime-root cohort with low whole-tree charge, and no new twin terminal, is proved here.
