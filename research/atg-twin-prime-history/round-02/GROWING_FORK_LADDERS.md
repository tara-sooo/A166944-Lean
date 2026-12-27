# Growing legal fork ladders with only one high-rough relay

**Paper result, not a proof of twin-prime infinitude.** This is a new cohort for the original legal ATG graph at base ac1fe6e. It is not the previously counted two-high-rough-center trajectory, and it uses no artificial moves. The entire cheap branching prefix has growing size, has two real outgoing choices at every fork, and costs only a subpower of \(\log X\) beyond the density of a single high-rough center. The screen keeps the two high choices *after* the ladder, with both original actual windows and with no contacts between different trees' specified prefixes. Arbitrary continuations past the resulting leaves are not asserted to remain disjoint.

## 1. Scales and claim

Use [round 3](../../openai-tensor-arithmetic-core-round3/CORE_CHALLENGE.md) notation \(X=6\lfloor w^2/48\rfloor,\ L=\log X,\ H=\log L,\ N=w/L^2\), \(I_J=(J,J+3w]\cap6\mathbb Z\), and the original legal labels \(p\mid v^2-1,\ p\le\min(w,p(v)^2)\). Here \(p(v)\) denotes the least prime divisor of \(v^2-1\). The boundary sources \(B_0\) and true terminals are unchanged. Take sufficiently small fixed \(\delta>0\), \(y=X^{3\delta}\). The *new* low and screening scales are
\[
 B=L^{1/10},\quad k=\lfloor\log H\rfloor,\quad
 W=\prod_{p\le 32k+16}p,\quad
 P_B=\prod_{p\le B^2}p,\quad R=6\lfloor L^{1/2}/6\rfloor,\quad Q=\exp(L^{3/4}).
\]
All large-scale assertions below are for sufficiently large \(X\). In particular \(k\to\infty\), \(W\mid P_B\), \(B^2=o(R)\), and \(Q=X^{o(1)}<y\).

There is an absolute constant \(C_*\), allowed to depend on fixed \(\delta\), such that on a positive proportion of cuts the number \(n_*\) of distinctly addressable, physically separated roots in the following family satisfies
\[
 n_*\gg \frac{w}{L^2}\exp(-C_* (\log H)^2),\qquad |B_0|\ll w/L^3,\qquad |B_0|=o(n_*).
\]
Each root has an actual descending branching ladder of \(k\) stages. At each of its \(k\) spine sources there are two distinct legal labels in \((B,B^2]\). Traversing the nonspine option reaches a separate side source with another two distinct legal choices in the same overall range. Only the common spine relay \(u\) has the fixed polynomial roughness requirement \(p(u)\ge y\), and it carries a lower and an upper legal polynomial mark in the original two bands. The other \(4k\) physical vertices only require \(p(v)>B\).

At the relay one can take either high mark and follow any legal first-exit walk through the corresponding interval \([a-R,a]\). All legal labels there are \(<Q\); the two windows and their possible exits have the global protection in §4. The roots are strictly above the boundary region. No specified path of one root (ladder, side tip, or either entire high-window first-exit path) can share a vertex with another root's specified paths; in fact their union sets are at distance \(>R/10\). In addition there is no incoming legal edge of label \(\ge Q\) within \(R/10\) of any resulting exit or within \(4R\) of any relay. This last prohibition concerns *all* physical source vertices, not merely the currently routed cohort.

Thus there are \(2k+2\) actual candidate prefix options per root, with common-root intersections allowed but with the prefixes from different roots wholly separated. This is a supply and initial protection theorem. It does not bound the ultimate numbers of contradictory choices or imply that two different tips of one root reach distinct terminals.

## 2. Bands, coordinates and local pins

Divide the logarithms between \(\log B\) and \(2\log B\) into \(8k\) equal parts and keep alternating parts:
\[
 {\cal I}_j=(B^{1+2j/(8k)},\ B^{1+(2j+1)/(8k)}],\qquad 0\le j<4k .
\]
There is a multiplicative gap of at least \(B^{1/(8k)}\) between successive bands. It tends to infinity faster than any fixed power of \(k\). Assign the bands in descending size order to
\[
 d_1,c_1,r_1,q_1,\ d_2,c_2,r_2,q_2,\ \ldots,\ d_k,c_k,r_k,q_k .
\]
These are primes (the symbol \(d_i\) is a label, not the parent displacement function). Require all of them to be \(1\bmod W\). Their actual jump distances are therefore \(q_i-1,r_i-1,c_i-1,d_i-1\).

For a formal endpoint variable \(u\), put
\[
 S_i=\sum_{j=i}^k(q_j-1),\quad S_{k+1}=0,\quad
 x_i=u+S_i,\quad x_{k+1}=u,\quad V_i=(r_i-1)-S_i,
\]
and
\[
 v_i=u-V_i,\qquad
 t_i=v_i-c_i+1,\qquad z_i=v_i-d_i+1 .
\]
The \(4k+1\) points \(x_i\ (1\le i\le k),u,v_i,t_i,z_i\) are distinct, all within \(3B^2\) of \(u\). Indeed \(S_i=(1+o(1))q_i\), \(V_i=(1+o(1))r_i>0\), and the below-relay distances of \(v_i,t_i,z_i\) lie in pairwise disjoint multiplicatively separated ranges, with respective leading sizes \(r_i,c_i,d_i\). Each two consecutive spine sites differ by one positive jump. All offsets are multiples of \(W\).

Pin the four labels at their actual sources:
\[
 q_i\mid x_i-1,\quad r_i\mid x_i+1,\quad
 c_i\mid v_i-1,\quad d_i\mid v_i+1 .
\]
All four sources and both side tips (and the relay) are required to avoid every prime \(\le B\) in their two neighbors. At the relay require also \(p(u)\ge y\) and two distinct pins \(\alpha\mid u-1,\beta\mid u+1\) with
\(y<\alpha\le X^{4\delta}\), \(X^{5\delta}<\beta\le X^{6\delta}\).
These make all the low edges legal because \(p(x_i),p(v_i)>B\) and every low label is \(\le B^2\). Both polynomial marks at \(u\) are legal because \(p(u)^2\ge X^{6\delta}\). Every source with a specified outgoing edge is nonterminal; a terminal at a side tip would of course already be a true witness. Take \(u\) in the interior of the origin strip, e.g. \(J+(2.1w,2.9w)\), so every specified ladder point lies in the top strip.

### Two directions of band uniqueness

For every chosen label \(q_i\), require that it alone among primes in its own band divides \(x_i-1\), and it alone in that band divides \(x_{i+1}-2\). The second divisibility is exact: \(x_{i+1}=x_i-(q_i-1)\equiv2\bmod q_i\).
For \(r_i\), analogously require uniqueness at \(x_i+1\) and \(v_i\); for \(c_i\) at \(v_i-1\) and \(t_i-2\); for \(d_i\) at \(v_i+1\) and \(z_i\). Each backward test follows from its corresponding forward pin. These are genuine integer assertions about a single named band. They do not require the chosen label to be the least factor.

For any prime in \((B,B^2]\) there is at most **one** band imposing these two extra exclusions. At a chosen pin in that band we omit its same-band exclusions. The only other exclusions there are the two at \(u\). They are compatible with every pin, as follows. The pinned residue of \(u\) is respectively
\[
\begin{array}{c|c|c}
\text{prime}&u\bmod p&\text{reason it is not }\pm1\\
q_i&2-S_{i+1}&S_{i+1}=0\text{ or a multiple of }W;\ 0\le S_{i+1}<q_i/4\\
r_i&-1-S_i&2<S_i<r_i/4\\
c_i&1+V_i&2<V_i<c_i/4\\
d_i&-1+V_i&2<V_i<d_i/4
\end{array}
\]
The displayed strict fractional bounds follow directly from the band gaps. The residues are not congruent to either forbidden class even when one of the integers in the table is negative. All pins lie above \(B\); none can violate an exclusion at a smaller prime. The two final mark pins exceed \(y\) and are also outside every low band and every sieve cutoff.

### Exact low field and lower supply

At every prime \(p\le32k+16\), fix \(u\equiv0\bmod p\); all \(4k+1\) centers are then zero and their neighbors are nonzero. This costs \(1/W\). For every \(32k+16<p\le B\), even without distinguishing collisions, at most \(2(4k+1)=8k+2<p/4\) residues are forbidden. Thus these factors have product
\[
 \prod_{32k+16<p\le B}(1-(8k+2)/p)\ \ge \exp(-O(k\log\log B))
 =\exp(-O(k\log H)).
\]
This is an elementary **lower** bound on the exact local density: larger singular coincidences only help. There is no growing-dimensional sieve approximation at these primes. At unpinned primes \(B<p\le B^2\) we remove at most four residues, by the band uniqueness and relay roughness described above; their product is \(\gg1\), since \(\sum_{B<p\le B^2}1/p=O(1)\). At all the \(4k\) pinned primes, the compatible exact probability is the reciprocal prime. Consequently the set of allowed residue classes modulo \(P_B\) has proportion at least
\[
 W^{-1}\exp(-O(k\log H))\,\prod_i(q_ir_ic_id_i)^{-1}.
\]
The modulus \(P_B=\exp(O(B^2))=X^{o(1)}\) is for an exact count; no upper restriction on the number of low queried labels is being postulated.

For each allowed residue class and each fixed polynomial mark pair, impose the two extra pins at \(\alpha,\beta\) by CRT. Only the two forms \(u\pm1\) remain to sieve at primes \(B^2<p<y\). Use the fixed-dimensional lower fundamental lemma with, say, level \(X^{1/10}\) and small enough fixed \(\delta\), so it gives a positive constant times the local product
\[
 \prod_{B^2<p<y}(1-2/p)\asymp(\log B^2/\log y)^2\asymp H^2/L^2.
\]
The free progression has length \(\gg w/(P_B\alpha\beta)\ge X^{1/2-10\delta-o(1)}\), so total rounding \(O(X^{1/10+o(1)})\) *per pinned class* is absorbed uniformly. Summing over all allowed classes preserves the correct lower bound, without an interchange of positive and signed errors.

For each band the harmonic supply of primes in the required progression is
\[
 \sum_{p\in{\cal I}_j,\ p\equiv1\bmod W}1/p\gg\frac1{k\varphi(W)}.
\]
Indeed \(\log W=O(k)=O(\log H)\) by the prime Chebyshev bound, so \(W\le H^{C_0}\) for a fixed constant \(C_0\). On all the band intervals \(\log p\asymp H\). The Siegel–Walfisz theorem is uniform for these polylogarithmic-in-\(p\) moduli. Partial summation gives the main term \(\varphi(W)^{-1}\log[(1+(2j+1)/(8k))/(1+2j/(8k))]\asymp1/(k\varphi(W))\); its relative error tends to zero uniformly in \(j\), e.g. use the version with any fixed inverse-logarithmic-power saving, choose the saving exponent larger than \(C_0+10\), and absorb the factor \(k\). This is not a distribution theorem for moduli polynomial in the variable prime.

The reciprocal sums over \(\alpha,\beta\) are both bounded below by constants depending on \(\delta\). Multiplying all \(4k\) independent band harmonic bounds and the above exact lower density yields
\[
 \#\{\text{marked ladders in the strip}\}
 \gg
 \frac{w}{L^2}\,
 H^2 W^{-1}\exp(-O(k\log H))
 \left(\frac{c}{k\varphi(W)}\right)^{4k}
 \gg\frac{w}{L^2}\exp(-C_*(\log H)^2).
\]
In the last step \(\log W=O(k)\), \(k\asymp\log H\). Thus the entire growing low history, including all wheel restrictions, loses only \(\exp(O((\log H)^2))=L^{o(1)}\), not a fixed power of \(L\).

A potential multiplicity loss from enumerating harmonic label choices does **not** occur. Given a relay \(u\), recover \(q_k\) as the unique prime in its band dividing \(u-2\), hence recover \(x_k=u+q_k-1\); work backward to \(x_1\). At each reconstructed source the corresponding \(r_i,c_i,d_i\) are recovered by their forward unique factors. Thus all low coordinates and labels are determined by \(u\). Each \(\alpha,\beta> X^{3\delta}\) is a divisor of a specific \(O(X)\)-sized integer, so there are \(O_\delta(1)\) choices for their pair. Dividing by this fixed bound gives the same lower bound on distinct relay locations. The backward uniqueness also recovers the relay from any prescribed role among the \(4k+1\) coordinates; the only possible multiplicity across roles is \(O_\delta(k)\). We use the stronger spacing screen on relays below rather than spend this latter factor.

## 3. Relay-local contact screen

For all sufficiently large \(X\) work on the macroscopic slab containing the cuts and their origin strips, as in the parent. Use the parent's fixed-dimensional sieve estimates and singular-product prime mean; their constants here are uniformly fixed (at most four two-neighbor centers), never growing with \(k\). The variable low prefixes have been absorbed into the single marked relay and are **not** expanded inside these upper bounds. All products of pinned polynomial labels below have exponents \(<1\) with fixed slack when \(\delta\) is sufficiently small; level \(X^{1/10}\) leaves room even for one prime up to \(w\), and errors are uniformly absorbed. The cuts are selected after bounding the global bad configurations.

* The number of pairs of distinct \(y\)-rough relays within \(4R\) is \(O(XR/L^4)\): use the two-center upper sieve and the bounded mean over nonzero lattice gaps of \(\prod_{p\mid h(h-2)(h+2),p\ge5}(1+C/p)\). The latter is the short-integer-interval variant of the parent's prime mean (or expand each single-integer factor and use Hölder). The ladder clusters have radius \(3B^2=o(R)\).
* The number of pairs of any \(y\)-rough relay \(u\) and a high legal arrival within \(4R\) of it is \(O(XR/(L^2(\log Q)^2))\). For offset \(h\) and label \(P\ge Q\), the source is \(u+h+(P-e(P))\), distinct from \(u\). Pin the source hit and impose roughness \(y\) at \(u\) and \(P^c\) at the source for some sufficiently small fixed \(c>0\). The cost is \(O(XF(h+d(P))/(P L^2\log^2P))\), where \(d(P)=P-e(P)\) is the parent's displacement and \(F\) its singular product. Sum over \(P\) by the prime mean and then over \(h\), using \(\sum_{P\ge Q}1/(P\log^2P)\ll1/\log^2Q\).

Discard every participating relay. No assumptions about the distribution of the lower ladders are used. These global losses are \(O(X/L^3)\) or smaller, and after cut averaging are \(O(w/L^3)=o(n_*)\).

## 4. The two high windows and all possible first exits

For either polynomial mark \(P=\alpha,\beta\) of a marked relay \(u\), let \(a=u-d(P)\), and consider \(W_a=[a-R,a]\cap6\mathbb Z\). Both of a single relay's windows are widely separated because its two marks belong to the separated polynomial bands. The same scattering and protection applied in the parent can be reproduced at the *new* \(R,Q\); details below are included because the former scale \(R\asymp LH\) would not justify the smaller supply simply by citing an \(o(N)\) loss.

**Window protection.** By the parent two-center sieve with a pin at \(P\), the number of (relay, mark, bad window site) with \(p(v)\ge\sqrt Q\) somewhere in \(W_a\) is \(O(XR/(L^2(\log Q)^2))\). This follows by specifying \(P,t=a-v\in[0,R]\), requiring roughness \(y\) at \(u\) and small fixed power \(Q^c\) at \(v\), and using the prime mean on \(P\). Remove all offending relays. Any legal label in a retained window is then \(<Q\). The windows lie above the boundary region, contain no true terminal, and a least-factor step always exists. The global number of competing legal arrivals of labels \(\ge Q\), from a source other than \(u\), within \(2R\) of a marked landing \(a\) is bounded by the same \(O(XR/(L^2(\log Q)^2))\): use two pinned distinct primes \(P,p\), two centers, roughness \(y,p^c\), and sum by prime means. If \(P=p\), distinct source positions satisfying hits at the same prime cannot differ by a nonzero lattice offset \(<2R+1\ll P\). If the source is \(u\) it is not counted as competing. Both specified high marks of any relay are at distance \(\gg Q+R\) from each other's landing. This deletion ensures the marked landings of distinct retained relays are separated by \(>2R\). By §3 every marked landing is also at distance \(>4R\) from any retained relay. The windows and all ladder clusters from different roots therefore have positive separation.

A first exit from a window is witnessed by some source \(v=u-d(P)-t\), \(0\le t\le R\), and some legal label \(\ell<Q\) with \(t+d(\ell)>R\). The exit is \(e=v-d(\ell)\). We screen **all** such witnesses, whether reached by any particular policy or not. For fixed \(\ell\) the number of eligible \(t\)'s is \(O(\min(R,\ell))\). Any first-exit walk from \(a\) remains in its window until this exit. All these vertices remain in the strip and far above the boundary, since the polynomial marks \(\ll X^{6\delta}\), \(Q\), and \(R\) are \(o(w)\).

**Exit versus any other relay cluster.** Suppose a retained window's possible exit lies within \(R\) of a retained \(y\)-rough relay \(u'\). Since its marked landing has distance \(>4R\) from \(u'\), necessarily \(\ell\gg R\). The three distinct centers \(u,v,u'\) have roughness cutoffs \(y,\ell^c,y\) and two distinct pinned primes \(P,\ell\). Distinctness follows from window protection and from the large mark displacement; if \(u'=u\) an exit in this range is geometrically impossible. Hold \(t,h=u'-e\) fixed. Average the singular factors involving \(u\) first in \(P\); the remaining difference \(v-u'=d(\ell)-h\) is handled by the prime mean in \(\ell\ge cR\). Then sum the logarithmic weights and the \(O(R^2)\) choices of \(t,h\). This costs
\[
 O\left(\frac{XR^2}{L^4(\log R)^2}\right).
\]
Remove the relay(s) of each offending pair. In particular exit-to-ladder distances exceed \(R-3B^2>R/10\).

**Exit versus another window.** Suppose the exit \(e\) is within \(R/10\) of the other retained window of relay \(u'\ne u\), with mark \(P'\). Write \(u'=e+d(P')+t'\) where \(-R/10\le t'\le R+R/10\). The separation of distinct mark landings \(>2R\), and \(e\) below its own window, force \(\ell\gg R\). The two high centers and the last firing center are distinct: the latter has \(p(v)<\sqrt Q\ll y\), and cannot be either high relay. The high marks \(P,P'\) cannot coincide, since if they did the two distinct high centers would differ by a nonzero multiple of six of magnitude \(O(Q+R)=o(P)\). Thus there are three distinct pins \(P,P',\ell\). The same sieve and first averaging over \(P'\) and \(P\) yields the same \(O(X R^2/(L^4(\log R)^2))\) cost. The case of the other window of the **same** relay is automatically excluded by the mark-band separation, much larger than \(Q+R\). Remove both relay endpoints of every offending configuration.

**Exit versus exit.** Now two different retained relay windows with marks \(P,P'\) and last labels \(\ell,\ell'\) have exits of distance at most \(R/10\). Put \(C=d(\ell')-d(\ell)+h=v'-v\), where \(h=e'-e\). The separation of landings \(>2R\) implies \(|C|>R\). Hence \(\ell\ne\ell'\), and at least one exceeds \(R/3\) when \(X\) is large. As before the high labels are distinct, the four centers are distinct, and all four pinned primes differ. The fixed-dimensional upper bound is
\[
 \ll \frac{X\prod_{i<j}F(A_i-A_j)}
 {PP'\ell\ell' L^4(\log\ell)^2(\log\ell')^2}
\]
with \(A_i\) the four shifts relative to the first center. Average first over \(P'\), then \(P\), with the low labels fixed. Only \(F(C)\) remains and average it in whichever low label exceeds \(R/3\). For either remaining low label the harmonic weight with its time multiplicity satisfies
\[
 \sum_{\ell<Q}\frac{\min(R,\ell)}{\ell(\log\ell)^2}\ll\frac{R}{(\log R)^2}
\]
by splitting at \(R\) and summing dyadic Chebyshev bounds. Finally summing the \(O(R)\) gaps costs \(O(XR^3/(L^4(\log R)^4))\). The two possible exit sets of the same relay are again far apart, since its marks differ by \(\gg Q+R\). Discard all offending relay pairs.

**High arrivals near any exit.** Count a possible exit \(e\) and any legal high edge of label \(r\ge Q\) landing within \(R/10\) of it. Its source is \(z=e+h+d(r)\). If \(r=P\), then \(z-u=h-t-d(\ell)\) is a nonzero multiple of six of magnitude \(O(Q+R)=o(P)\); it is nonzero because \(t+d(\ell)>R>|h|\). The two signed pin conditions are impossible. If \(z=v\), the source is in the window, where no legal label \(\ge Q\) exists. If \(z=u,r\ne P\), both high pins occur at the same source and \(|r-P|=O(Q+R)\). This has \(O(X^{1-3\delta+o(1)})\) configurations by the two distinct pins and crude enumeration of the subpower-sized parameters (details also in the parent's eight-form argument). Otherwise the three distinct pins \(P,\ell,r\) at three distinct centers permit the upper sieve with cutoffs \(y,\ell^c,r^c\). Average the two \(P\)-dependent singular factors first in \(P\), then the remaining singular factor in \(r\); sum the \(t\) weight and \(h\) as above. The count is
\[
 O\left(\frac{XR^2}{L^2(\log Q)^2(\log R)^2}\right)+O(X^{1-3\delta+o(1)}).
\]
Remove the offending relay. Even an edge from an unselected source or from a part of a later history is counted in this screen.

For these fixed-dimensional upper calculations the largest pinned product has at most two polynomial marks plus low \(X^{o(1)}\) labels, or at most one polynomial mark and one high label \(\le w\) plus a low \(X^{o(1)}\) label. In particular \(X/\text{product}\gg X^{1/2-6\delta-o(1)}\) in the latter case, and the fixed sieve level \(X^{1/10}\) absorbs rounding uniformly. The cases with fewer pins have more room. As in the parent estimate, very small labels use \(\max(1,\log\ell)\). All local means are bounded above by using the actual distinct centers; no source-vertex multiplicity is assumed to be independent.

### Total loss and relation to boundary count

With \(R\asymp L^{1/2}\), \(\log Q=L^{3/4}\),
\[
\frac{XR}{L^2(\log Q)^2}=O(X/L^3),\quad
\frac{XR^2}{L^4(\log R)^2}=O(X/(L^3H^2)),\quad
\frac{XR^3}{L^4(\log R)^4}=O(X/(L^{5/2}H^4)),
\]
and the last high-arrival term is \(O(X/(L^{5/2}H^2))\). These are all \(O(X/L^{5/2})\). Each offending configuration involves at most two retained relays, each occurring in \(O(w)\) cuts out of order \(X\). Thus on a positive proportion of cuts the simultaneous number of removed relays is \(O(w/L^{5/2})\). The classical boundary count \(O(w/L^3)\), obtained by charging each legal edge its crossing length and using the one-label upper sieve, also holds simultaneously there (take sufficiently large fixed Markov multipliers). Both losses are \(o(w L^{-2}\exp(-C_*(\log H)^2))\), since \((\log H)^2=o(H)\). Because the lower supply held on every sufficiently large cut, this selects a genuine large cohort, not a Markov assertion about a favorable rare subpopulation. After deletion the various stated positive-separation inequalities hold at once for all possible first-exit paths.

For any one root the two high choices and \(2k\) lower tip choices need not be mutually disjoint within the root. The result gives the exact supply of disjoint **families of possible prefixes** needed for a later contact/choice certificate. No copy of a physical vertex is used as a distinct slot. At an upper bound of \(K\) boundary vertices a complete absorbed family would need a later merger or contradiction; this paper does not estimate that continuation cost. Likewise no claim is made that any of the cheap tips are polynomially rough, or that two high-rough exits of the same root were produced: the sole polynomially rough vertex required in the ladder is \(u\).

## Sources and reproducibility scope

The fixed-dimension lower and upper sieve are the classical fundamental lemma (see [Tao, Notes 4, lemma 17](https://terrytao.wordpress.com/2015/01/21/254a-notes-4-some-sieve-theory/)); the prime progression input is Siegel–Walfisz (e.g. [Tao, Notes 2, exercise 64 and following discussion](https://terrytao.wordpress.com/2014/12/09/254a-notes-2-complex-analytic-multiplicative-number-theory/), or Montgomery–Vaughan, *Multiplicative Number Theory I*, §11.3). The parent [round-3 proof](../../openai-tensor-arithmetic-core-round3/README.md) supplies its fixed-dimensional singular-product averages and the original arithmetic graph conventions; the [paired audit](../../twin-prime-paired-congruences/audit.md) details the collision and cut bookkeeping. Here only the protection argument is inherited, after recomputation at the new scales. Neither sieve independence at growing dimension nor a high-conditioned new prime distribution theorem is used. All argumentation here is on paper; no Lean kernel verification or completion of a long-history terminal theorem is asserted.
