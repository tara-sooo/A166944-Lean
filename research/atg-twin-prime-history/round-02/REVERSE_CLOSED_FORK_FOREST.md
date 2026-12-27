# No external ingress into the all-choice binary forest; no competing large first arrival

**Status.** Paper addition to the lead's all-choice full binary tree construction. No twin-prime theorem is claimed. It uses the exact incidence of actual legal edges and the same short-CRT supply, not arbitrary independently labelled trees. It removes all mixed late-to-prefix collisions for this particular tree family and supplies another short continuation screen.

Use the lead's scales \(L=\log X,H=\log L\), height \(h\) with \(E=2^{h+1}-2\asymp H^{1/4}\) edges, \(z=\exp(\exp(H^{1/3}))\), \(E+1\) physical vertices, and a distinguished leaf \(u_*\). Each low label is a different prime in \([z,2z]\), is \(1\bmod W\), and its displacement is the label minus one. Here slightly enlarge the wheel to
\[
 W=\prod_{p\le8(E+2)}p .
\]
Its logarithm remains \(O(E)\), so \(W\le(\log z)^{O(1)}\) and in fact \(\log W=o(\log\log z)\). The distinguished leaf alone is additionally \(y=X^{3\delta}\)-rough and carries the two polynomial pins \(\alpha\mid u_*-1,\ \beta\mid u_*+1\) in the original disjoint bands \(y<\alpha\le X^{4\delta}\), \(X^{5\delta}<\beta\le X^{6\delta}\). Fix \(\delta\) sufficiently small. As before, root variable \(x\) means vertex at offset zero, and \(v=x-s_v\) is a tree vertex with a nonnegative offset \(s_v\).

## 1. An exact extra reverse constraint at the low primes

For any prime \(p\ge5\) write \(e(p)=1\) if \(p\equiv1\bmod6\) and \(-1\) otherwise, and \(d(p)=p-e(p)\). If an actual legal \(p\)-labelled edge lands at \(v\), its source is \(v+d(p)\). Consequently its necessary landing condition is
\[
 v\bmod p\ \in A_p:=\{0,2e(p)\}.
\]
Indeed a hit \(v+d(p)\equiv\pm1\pmod p\) gives \(v\equiv\pm1+e(p)\). These two residues are not the ordinary source residues \(\pm1\).

Add the following tests to the lead's tree:

* At every **unpinned** \(p\le4z^2\), \(p\ge5\), each vertex avoids **both** source residues \(\pm1\) and landing residues \(A_p\).
* At a chosen low label \(q\equiv1\bmod W\), the prescribed parent has residue \(1\), its designated child residue \(2\), and every other vertex avoids \(\{-1,0,1,2\}\). Thus the edge is a genuine hit at its parent and has its only possible landing inside the tree at its actual child.
* For the wheel primes, instead of forcing the root to be zero at all of them, impose \(x=0\bmod 6,\ x=2\bmod5,\ x=3\bmod p\) for every \(7\le p\mid W\). All \(s_v\) are multiples of \(W\), so exactly the same assignments hold for every vertex. At \(p=5\) the arrival residues are \(0,-2=3\bmod5\), leaving \(2\) valid; at every \(p\ge7\) the value \(3\) avoids all four prohibited classes, for either sign of \(e(p)\). The product of these fixed residue factors is \(1/W\) by CRT, as before.

This is possible with the original greedy prime-choice procedure. In detail, enumerate the edges in an order in which a parent already has an offset. For a candidate \(q\) at a parent \(s_a\), set \(s_c=s_a+q-1\). Its pinned root residue is \(x\equiv s_a+1\bmod q\). A preexisting vertex \(s_v\ne s_a\) would acquire a forbidden new incidence only if
\[
 q\mid s_v-s_a-b,\qquad b\in\{-1,0,1,2\}.
\]
These differences are nonzero: the offsets are distinct multiples of \(W\ge6\), so a nonzero offset difference cannot be any of the listed small shifts. Their magnitudes are \(O(Ez)\); each has \(O(1)\) prime factors in \([z,2z]\). At the newly created child the prescribed residue is automatically \(2\). For an older label \(p\) the new child is neither its old prescribed parent nor its old prescribed child: excluding these equalities follows also from the geometric separation test. Its forbidden incidences at the old pin remove at most four residue classes of \(q\bmod p\). Each such class contains \(O(1)\) integers in \([z,2z]\) since \(p\ge z\). Remove the finitely many old labels as candidates, and exclude new offsets within \(z^{1/3}\) of any previous offset, at cost \(O(Ez^{1/3})\) integers. Thus the total number of excluded candidates at an expansion stage is \(O(Ez^{1/3}+E)\).

By Siegel–Walfisz, uniformly at these moduli,
\[
 \#\{q\in[z,2z]:q\equiv1\bmod W,\ q\text{ prime}\}
 \asymp z/(\varphi(W)\log z).
\]
This is \(z^{1-o(1)}\), so the excluded fraction tends to zero. The sum of \(1/q\) over surviving candidates at each extension is \(\gg1/(\varphi(W)\log z)\), uniformly in the preceding choices. All required pins in a completed tree are at distinct primes.

An internal vertex has exactly its two designated legal moves: its least factor is the smaller of its two designated primes, and no other hit prime lies below \(4z^2\), while \(p(v)^2\le4z^2\). A leaf is rough to \(4z^2\), so any move from a leaf has label \(>4z^2\). At a nonroot vertex the only prime in \([z,2z]\) dividing \(v-2\) is its parent label, whereas no such prime exists at the root. This follows from \(e(q)=1\) for chosen primes and the enlarged unpinned exclusions (an unchosen prime with \(e(p)=-1\) only needs its two possible arrival residues; **retain also the old \(v-2\) exclusion in this band** to ensure the literal uniqueness of a divisor of \(v-2\)). This adds just one further prohibited residue in \([z,2z]\), where \(p\gg E\); it neither affects the greedy pins nor intersects the wheel. Alternatively the parent can be recovered uniquely from the exact \(A_p\)-arrival criterion without that redundant test. If two such physical trees share a vertex, both declare it a root or both have its uniquely determined parent \(v+q-1\); induction backwards forces the same root. Thus trees with distinct roots are automatically physically disjoint.

Moreover **any** legal arrival of label \(\le4z^2\) at any of these vertices is its designated parent edge (if nonroot). No other possible arrival of that size is compatible with the landing test.

### No cost in the leading supply exponent

At a free prime \(p>8(E+2)\) up to \(4z^2\), the forbidden count is at most \(4(E+1)\) (or \(5(E+1)\) in the large band with the redundant \(v-2\) test). Thus the ratio is at most \(1/2\) away from the band and \(o(1)\) inside it. The sum of the local bad densities is \(O(E\log\log z)=o(H)\) and their avoidance product is at least \(\exp(-O(E\log\log z))\). The even/odd Bonferroni orders adjacent to \(20H\) give a pointwise bracket; in the exact independent model their difference is at most
\[
 \left(\frac{e\,O(E\log\log z)}{20H}\right)^{20H}
 =\exp(-\Omega(H\log H)).
\]
Its size is negligible relative to the positive avoidance product. The number of expanded congruence classes, counted with absolute coefficients, is at most \(\exp(O(H\log z+H\log E))=X^{o(1)}\). This use of low sieve is an upper/lower polynomial approximation in the model before CRT, not an exact exposure of all primes up to \(4z^2\).

After the high marks the remaining roughness check at \(u_*\) above \(4z^2\) uses the fixed-dimensional fundamental lemma at level \(X^{1/10}\), say. To combine the two brackets, if \(V_i\le F_i\le U_i\), \(U_i\ge0\), and \(\Delta_i=U_i-V_i\), then
\[
 U_1U_2-\Delta_1U_2-U_1\Delta_2\le F_1F_2\le U_1U_2.
\]
This follows by writing each \(U_i-F_i\) as a nonnegative error; it does not multiply signed lower weights as though they were nonnegative. CRT main terms factor across the low and high-prime ranges. Rounding per fixed tuple and exact pins is \(O(X^{1/10+o(1)})\), and the progression length on a cut is at least \(X^{1/2-10\delta-o(1)}\). It follows that the lower supply proof of the lead is unchanged with enlarged wheel/incidence, losing only \(\exp(O(E^2+E\log\log z))=L^{o(1)}\) beyond \(L^{-2}\).

For comparisons below it is useful to retain the *actual* local weights, rather than comparing a loose upper exponent with this lower exponent. For a tree-label tuple and its high pins \(T\), let
\[
 a_T=\frac1{W\alpha\beta\prod_{\text{tree }q}q}
 \left(\prod_{\substack{8(E+2)<p\le4z^2\\p\ \mathrm{not\ a\ chosen\ label}}}
 (1-\nu_{T,p}/p)\right)
 \left(\prod_{4z^2<p<y}(1-2/p)\right),
 \qquad A_X=\sum_T a_T .
\]
The tuples range over the greedy-admissible choices and the two polynomial bands; \(\nu_{T,p}\) is the exact number of forbidden root residues at that prime. All terms are positive. The uniform bracket proves that before any good-cut thinning the total marked tree-history count on every origin interval of length comparable with \(w\) is \(\asymp w A_X\), with absolute-in-the-scale comparison constants. On the full slab it is \(\asymp X A_X\). In particular \(A_X\gg L^{-2-o(1)}\) by the harmonic iteration. Every physical root supports at most \(2^{E/2}\) ordered trees (each internal vertex's two outgoing physical edges are determined), with \(O_\delta(1)\) choices for the high pin pair at the stipulated marked leaf. This costs just \(L^{o(1)}\). Screen bad **tuples** against these exact \(A_X\) quantities before dividing by the root multiplicity.

## 2. Remove every external high incoming edge to the entire tree

A possible high arrival, of legal label \(P>4z^2\), at a tree vertex \(v=x-s_i\) must have source
\[
 v_0=v+d(P)=x-s_i+d(P).
\]
The tree spans at most \(E(2z+1)=o(z^2)\), so \(v_0\) is distinct from every vertex of the tree. If \(P\) equals one of the high marks \(\alpha,\beta\), simultaneous hits at \(v_0\) and \(u_*\) would imply \(s_*-s_i-e(P)\equiv0,\pm2\pmod P\). The difference of offsets is a multiple of six; the integer is odd, nonzero and of magnitude \(o(P)\). Contradiction. It cannot equal any of the low pinned primes either. Thus \(P\) is a new prime pin.

Because its edge is legal, \(p(v_0)\ge\sqrt P>2z\). In addition to the previous tree tests retain just the avoidance of source hits at primes
\[
 L^3<l\le z^{1/3}.
\]
This entire range eventually lies above the wheel and below the low pinned labels. The extra tests are inside the existing low sieve range, and increase the total local intensity by only \(O(\log\log z)\). The same Bonferroni approximation therefore applies.

For the exact model, conditional on the tree's low restrictions, these extra tests cost a factor
\[
 \ll (H/\log z)^2
\]
**uniformly in the chosen tuple, target role and the incoming label**. To check this, at any such prime \(l\) where the two new source-hit residues do not overlap with the old forbidden root residues, the conditional ratio is \(1-2/(l-\nu_{T,l})\le1-2/l\). Overlap requires \(l\) to divide some nonzero integer
\[
 s_j-s_i+d(P)+c,\quad |c|\le3,
\]
up to harmless reversal of all signs (the residue coincidence is between a source at \(x-s_i+d(P)\) and a tree center \(x-s_j\), with the displayed finite set of shifts). These integers are nonzero since the source lies far beyond the entire tree, and have magnitude \(O(X)\). For every such integer, the reciprocal sum of its prime divisors \(l>L^3\) is \(O(L/L^3)\). There are \(O(E)\) differences, so the product of any compensating factors \(1+O(1/l)\) at overlapping primes is \(1+o(1)\). Mertens on the given prime range yields the claimed factor. This is a conditional ratio for fixed positions and CRT masks, not an independence of an actual hit from a prior history.

Pin \(v_0=\pm1\bmod P\). At primes \(>4z^2\) keep the two-center (two form) roughness requirement at \(u_*\) only; if \(P<y\), omit its two high tests after checking consistency, at cost at most \((1-2/P)^{-1}\). For an upper bound this gives a total model factor \(O(a_T (H/\log z)^2/P)\). Summing \(P\) uses \(\sum_{4z^2<P\le w}1/P=O(H)\). Now sum over both signs and \(E+1\) target nodes. The slab count of marked tuples admitting **any** such external incoming edge is at most
\[
 O\left(X A_X\frac{(E+1)H^3}{(\log z)^2}\right) + O(X^{3/5+10\delta+o(1)}).
\]
Indeed there are at most \((2z)^E=X^{o(1)}\) low tuples, \(X^{10\delta}\) high-mark choices, and \(O(X^{1/2})\) incoming primes. For each fixed set of pins the expanded low and high sieve coefficients cost at most \(X^{1/10+o(1)}\) classes. The same bound for lower/upper differences was verified in §1; for this upper bound the relative polynomial approximation at the low primes remains valid uniformly even with the additional two root classes per new sieve prime. All rounding errors are \(O(1)\) per residue class. The resulting exponent is strictly less than 1 for small fixed \(\delta\).

Both terms are \(o(XA_X)\). Each offending tuple's root lies in \(O(w)\) cuts; the cut average of the bad-tuple count is \(o(w A_X)\). Since the unfiltered lower bound is uniform on every cut, a positive proportion have only \(o(1)\) relative loss, also with the usual \(K=|B_0|\ll w/L^3\) boundary bound. Retain the good tuples and only then remove the bounded ordering multiplicity. The surviving number of roots is still \(\gg w/L^{2+o(1)}\gg K\). The leaves remain above the boundary region because the diameter is \(X^{o(1)}=o(w)\). This counts high arrivals from *every* potential integer source with an allowed label, including outside the routed cohort, and not just from other selected roots or among already tested trajectories.

Together with §1 this establishes the **absolute reverse closure**:
> Every actual legal edge entering any vertex of a retained full tree is its designated parent edge inside that same tree; there is no incoming legal edge from the complement of that tree.

An edge from a leaf to a different vertex in its own tree is also impossible: it would have label \(>4z^2\) and displacement larger than the tree's diameter. The property holds simultaneously for all possible choices and at every vertex of the physical forest.

## 3. Additional screen: the first high landings

One can also remove a negligible further fraction so that each possible first edge out of any retained leaf has no other arrival of label \(>4z^2\) from a different source into its landing.

For a fixed tree tuple and fixed leaf \(v=x-s_i\), consider its legal edge of label \(P>4z^2\), landing at \(v-d(P)\). A competing source with legal label \(r>4z^2\) is \(v'=v-d(P)+d(r)\), distinct from \(v\). In particular \(P\ne r\). Split into two cases at a small fixed power \(X^\sigma\), say \(\sigma=1/20\).

**At least one label \(\le X^\sigma\).** First consider \(v'\) distinct from every vertex of this tree. Pin the two labels at their actual sources, with both hit signs when necessary. They are distinct from all the low tree pins. If a label equals \(\alpha\) or \(\beta\), check its consistency against that already specified high pin and do not charge it again. There are at most two such existing choices of each label. Independently of whether the labels are old or new pins, legality at \(v'\) permits the same extra roughness tests on \(L^3<l\le z^{1/3}\) as in §2. The finite differences between \(v'\) and the tree vertices are nonzero multiples of six; a shift of magnitude at most three is still nonzero. Thus exactly the same overlap proof, even if \(v'\) lies geometrically close to some tree vertex, gives conditional cost \(O((H/\log z)^2)\). A new positive pin costs at most \(2/P\) or \(2/r\) in the CRT main term; an existing one costs no further reciprocal prime. Summing over the high labels gives \(O(H^2)\) for the product of these charges, as \(\sum_{p>4z^2}^{w}1/p=O(H)\). Omitting the at most two new pinned primes from the high roughness test changes its product by a bounded factor. Thus for all \(E+1\) possible leaves enlarged to this many sites, the relative main cost is \(O(EH^4/(\log z)^2)=o(1)\).

Next suppose \(v'\) is another vertex of the same tree. It must be another leaf, because internal legal labels are \(\le2z\). For two fixed leaflet positions the equation \(d(r)-d(P)=v'-v\) determines \(r\) up to finitely many choices once \(P\) is specified, and \(|r-P|=O(Ez)=o(z^2)\). If both pins are new, the reciprocal product summed over \(P\) is \(O(H/z^2)\); if one is old, the other is determined within finitely many choices and costs \(O(1/z^2)\). Both cannot be already pinned high marks, since the two high-mark bands are separated by a polynomial gap \(\gg E z\). There are \(O(E^2)\) target/source role pairs; the relative main cost is \(O(E^2 H/z^2)=o(1)\). This case needs no extra roughness condition at the competing source.

For the rounding in either case it suffices to count all pairs of high labels with the smaller one \(\le X^\sigma\). Including the low tuples, marks, expanded sieve weights and signs costs \(X^{1/2+\sigma+10\delta+1/10+o(1)}\). Consequently the macro bad-tuple count is \(o(XA_X)\), and the good-cut removal argument is identical to §2.

**Both labels \(>X^\sigma\).** The actual-integer two-large-arrival theorem [sparse-gate transfer, Theorem C, exact offset \(0\)](../../twin-prime-sparse-gate-transfer/arrivals.md) gives \(O(X/L^4)\) such pairs from different sources, including the upper ends of both label ranges. In particular no termwise CRT of two near-square-root labels is being used here. Perform this screen *after* retaining one tree per root: the physical trees are pairwise disjoint. Each offending pair, if incident to any of their leaf sources, affects at most two trees. On positive-proportion cuts the high-high count is \(O(w/L^4)\) after cut averaging, negligible against the remaining root supply. Remove all affected trees. No multiplicity of adaptively chosen leaf sets is hidden in this step.

It follows that the possible first landings from **different** leaves in the whole retained forest are mutually different, whatever legal moves are selected there; parallel labels out of one and the same leaf are not counted as distinct physical landings. Moreover no other large edge can later enter such a first landing from a different source. Smaller-label entries at such landings are not screened by this extra result.

## 4. Direct implication for the history program and its boundary

Arbitrary legal continuation after leaving a retained tree cannot meet **any** earlier tree vertex (its own or another selected tree's) at a later time. A first such meeting would require an external edge into a reverse-closed tree, contrary to §2. Thus one can start the post-prefix history analysis at **all the actual leaves**, including different leaves of the same original root, without having to charge late visits to the earlier forest. If the objective is merely existence of a true endpoint, there is no need also to pack the paths back through the common ancestors. When a root-choice certificate is wanted, the explicit tree supplies distinct possible root prefixes, and those of different trees are physically disjoint.

If there are only finitely many twins, for all sufficiently large cuts every leaf is a nonterminal. Each of its actual continuations starts with a high edge. By §3 the full family of first landing choices is physically disjoint across different leaves, and two leaf tails cannot first merge through two large incoming edges at one of these first landing sites. The local forest has \(\asymp E\) leaves per root and \(\gg w/L^{2+o(1)}\) roots, whereas there are only \(O(w/L^3)\) boundary sites. The complete-absorption hypothesis is therefore pushed to actual mergers **after** the leaf stage (and past the first landings, except for smaller incoming labels); it cannot be modeled by immediate reuse of the incoming forest or by a late return to its earlier segments. This resolves an early/late mixed contact difficulty for this new cohort, not for the old independently screened scan histories.

What is not yet bounded is the total number of remaining suffix mergers, their unavoidable contradictory root-choice supports, or all descendants' reachability of the boundary. In particular reverse closure of the initial forest does not imply forward closure of the leaves' continuation region. It does not rule out mergers via a small incoming edge after a high jump, or via two high edges later at other sites. No additional roughness of ordinary first landings or full-depth CRT transfer is claimed.

All analytic assertions are on paper. Inputs are the original fixed-dimensional fundamental lemma, the uniform Siegel–Walfisz progression estimate, prime harmonic sums, and the already-derived large-arrival theorem at its stated cutoff. No conjectural prime independence is used.
