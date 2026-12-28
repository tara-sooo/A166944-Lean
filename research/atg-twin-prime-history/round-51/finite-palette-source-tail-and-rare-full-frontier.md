# R50 alternate-route audit: finite-palette source tail and the rare whole-frontier event for the envelope weight

We revisit the R02 weight h_beta and the actual R21–R38 genealogy results, rather than any prime-pair Selberg comparison. The new quantitative statement is an arbitrarily small inverse-log tail for the *actual limiting source-visit mass* under finite upper palette, and a finite-root version via a modified stopped process. We then identify the near-total frontier event that would suffice for a fixed-beta positive lower; the existing one-lineage harmonic comparison and labelled support growth do not force that rare event. This is a precise limitation of those inputs under the finite palette hypothesis, not a proof that a stronger whole-tree lower is impossible.

## 1. Exact charge and the real source set

Assume for this audit that the true twin set E is finite. Write U for its actual upper primes, Z=max E, and r=|U|. As usual p>3, e(p)=±1 according to p mod6, D(p)=p−2e(p); nonterminal primes split into all actual prime factors of D(p), stopping at either true terminal. Write M(p) for the upper-terminal envelope and d(p)=log(M(p)/p), \(h_\beta(p)=e^{-\beta d(p)}\). The exact R02 signed occupation estimate is
\[
              (18/25)Q(p)\le d(p)\le Q(p),\qquad
           Q(p)=\sum_{\text{literal lower-sign occurrences }v}\log(1+2/v).
\]
All sums count actual occurrences, not distinct labels. We use the unconditional bound d(p)≤C_0 log p, and R03's stronger conditional estimate (for fixed finite U and each fixed beta>0): \(\sum_{p\le X}h_\beta(p)\ll_{U,\beta}X^{1-\xi}\) for some xi>0. Hence a genuine lower \(X^{1-o(1)}\) for one fixed beta on an unbounded sequence would already contradict finite U, without needing to restrict to a Chen subpopulation or to specify a fixed log power in advance.

As in R03, call s a **source** if it is a lower terminal or a nonterminal all of whose children are in U. In both cases s is lower-sign and \(s+2\in U^*\), the actual upper-smooth monoid. Conversely a prime s>3 with s+2 in this monoid is a source. Every actual prime vertex outside U contains a source below it (itself permitted), by repeatedly following a child outside U until there is none. In a full tree different source occurrences never descend from one another: all children of a nonterminal source are upper leaves. This is specific to the actual upper/lower stopping trees and the R03 use of signed sources. It is not a generic statement that every prime factor in a recursive expansion is an upper leaf.

Write \(\mathcal A\) for the set of these source primes, not occurrences. Finiteness of U implies the elementary narrow-log-bin count
\[
        \#\{s\in\mathcal A:Y\le s<2Y\}\ll_U(1+\log Y)^{r-1},\qquad
        \#\{s\in\mathcal A:s\le Y\}\ll_U(1+\log Y)^r.               \tag{1}
\]
Indeed for s+2=product u_i^{a_i} in a bounded-width logarithmic interval, choose the first r−1 nonnegative exponents; the final exponent has O_U(1) choices. This is an upper bound using actual source labels, not an assertion about primes of the form upper-smooth−2. In particular \(\sum_{s\ge Y,s\in\mathcal A}\log s/s\ll_U(\log Y)^r/Y\). That harmonic upper on its own need not be a pointwise visit-probability estimate.

## 2. Genuine high-source tail in the limiting and finite-root path laws

Use the actual size-biased one-lineage kernel of R21: a nonterminal vertex p chooses q with probability \(v_q(D(p))\log q/\log D(p)\); a true terminal stops. Let rho(s) be the limiting visit probability from the high-root dyads nu_X of R25. R30's `individual-high-label-ap-defect.md` proves for every fixed J>0
\[
                           \rho(s)\ll_J(\log s)^{-J}
\]
on every genuine prime s, using arbitrary-power accelerated positive domination and the actual short/long near-run bounds; it is not a claimed relative 1/s comparison. This is nevertheless enough on the finite-palette source set, since (1) is only polylogarithmic. Summing its dyads with J chosen greater than r+A gives the new source-specific estimate
\[
                  \boxed{\sum_{s\in\mathcal A,\ s>Y}\rho(s)
                                 \ll_{U,A}(\log Y)^{-A}\quad(A>0).}    \tag{2}
\]
Here r is fixed by the whole finite U, and A is fixed before Y grows. This estimate is about actual sources, not arbitrary subsets of high primes, and it does not assume any 1/s pointwise approximation for their weights.

We can transfer (2) to the genuine finite-root averaged source-hitting event without losing probability at arbitrarily high sources. Fix Y>Z and modify the actual stopped process to stop also at its first source s>Y. This modified terminal set is \(E\cup(\mathcal A\cap(Y,\infty))\). Its nonterminal edges are unchanged, and are still strictly descending by the usual geometric factor. The R21 whole-first-passage proof extends to this modification: the uniform one-step formula is the original unstopped K formula and does not depend on the chosen stopping labels. In its §2 replacement of Ku by the stopped reward u on a dyad, the additional exceptional roots are sources; their number is bounded by (1), uniformly in Y, hence their normalized error is much smaller than O(1/L). The original twin exceptional roots are already handled. The summable harmonic-renewal proof and the total variation Cauchy estimate on the countable stopped labels then give a probability limit \(\lambda^*_Y\) with the same O((log X)^-b) convergence rate for fixed b<1/2, uniformly in the chosen cutoff Y (with constants now allowed to depend on the fixed finite U). At each fixed source s>Y this modified stop probability is at most the original probability of visiting s, so \(\lambda^*_Y(s)\le\rho(s)\). Total variation convergence, and (2), therefore imply
\[
                 \boxed{\mathbb E_{p\sim\nu_X}
                  \Pr_p(\text{visit some source }s>Y)
                \ll_{U,A}(\log Y)^{-A}+O_U((\log X)^{-b}).}          \tag{3}
\]
This use of a modified stopped process is important: merely summing limits of finite-source visit probabilities would give no upper for trajectories that visit sources escaping to infinity with X. The modification does not create new arithmetic edges or source labels. Stopping at the first source counts the same event, since sources have only upper-terminal children or are terminal themselves.

There is an equivalent literal occurrence-mass version here. Along the ancestors of any source s>Y, the true path-prefix probability equals its ordinary log-mass fraction \(\log s/\log p\) times a product \(1+O(1/(Y\log Y))\), uniformly by geometric reverse descent. Different source occurrences are disjoint along a path. It follows that (3) also bounds the expected sum over all actual high-source occurrences of \(\log s/\log p\). It bounds \(\sum \log(s+2)/\log p\) just as well, with a vanishing relative factor. We do not infer a corresponding bound on the rootwise maximum or on a prescribed exceptional family of roots of size X^(1-o(1)).

## 3. Necessary near-total upper frontier concentration, not one successful path

For an actual root p above Y>Z, stop at its first label at most Y, and let \(\mathcal F_Y(p)\) be the complete literal frontier of this cut. Since all true terminals are below Y, every actual branch exits the cut. Define the probability
\[
       H_Y(p)=\Pr_p(\text{first exit below }Y\text{ is an upper terminal in }U).
\]
For every occurrence at the frontier with label q outside U, its retained subtree contains a source s≤q≤Y. Pick one such source occurrence; distinct frontier occurrences have disjoint subtrees, so all those chosen source occurrences are distinct. Each is lower-sign and contributes at least 2/(Y+2) to Q(p). The number of non-U frontier occurrences is therefore at most (Y+2)Q(p)/2. Their ordinary total log fraction is at most this times logY/logp. Using the first-passage prefix probability/log-mass comparison, whose ancestors all exceed Y, gives the exact deterministic implication
\[
                 1-H_Y(p)\ll Y\log Y\,Q(p)/\log p.               \tag{4}
\]
Conversely, control of *near-total* U-exit probability, rather than existence of one upper path, is adequate to control d(p). All low frontier subtrees at U are already zero-charge upper leaves. For every other frontier q, \(Q(q)\le(25/18)d(q)\ll\log q\). Thus the normalized Q from all below-Y subtrees is O(1−H_Y(p)), by the same log-mass/probability comparison on the prefix. The remaining charges occur at nodes v>Y; each normalized charge is bounded by its path-prefix probability times O(1/(v log v)). Along any path the sum of these terms is O(1/(Y log Y)) by geometric descent, so the normalized total high charge has the same deterministic bound. Therefore
\[
                 Q(p)/\log p\ll (1-H_Y(p))+1/(Y\log Y).           \tag{5}
\]
This establishes the precise two directions at their actual scales. Choosing Y=L/H², L=log X, H=log L, if one could exhibit X/L^A actual prime roots in a high dyad with \(1-H_Y(p)=O(H/L)\), (5) would give Q=O(H) and hence a genuine fixed-beta logarithmic lower for h_beta. To force just the weaker subpower lower against R03, near-total U-exit mass 1-o(1) at any growing Y would suffice on X^(1-o(1)) roots. Conversely, for the logarithmic target Q=O(H), choosing even Y=L^gamma with any fixed 0<gamma<1 forces by (4) \(H_Y(p)=1-o(1)\), quantitatively its deficit O(L^(gamma−1)H²). None of these conditions follows from a positive probability of visiting a previously existing upper endpoint.

To compare with the actual available result, under finite U the R21 whole-first-passage law gives
\[
             \mathbb E_{\nu_X} H_Y(p)=\pi_Y(U)+O((\log Y)^{-b})
                      \ll_U (\log Y)^{-b},\qquad Y>Z, X\ge Y,
\]
since the actual upper palette's harmonic-log mass is a fixed finite number. Thus it says the **ordinary average** of the required good-frontier probability is small, not near one. Even the successful R22 moving-threshold individual-root MSE controls exceptions only in the upper direction. On Y=L^gamma its limiting scalar mean has the preceding small size, and the variance bound \(O(L^{-b}+(\log Y/L)^s)\), s<1, bounds the proportion of near-total U-exit roots by \(O(L^{-b}+(H/L)^s)\) for fixed gamma. This is not a lower at any prescribed inverse-log rare-root scale, much less a proof of such roots. It is also weaker than the independent R03 finite-palette power upper on actual low-defect roots. One exact good path to a known upper terminal takes ordinary frontier log mass at most \(\log Z/\log p\), and the log/probability ratio is bounded. A fixed number of successful tagged paths controls only O(1/log p) of this total mass. Even the later multiplicity and support growth for many existing labels does not establish that nearly all mass is on U, since lower labels are also present. The missing arithmetic supply is a **same-root rare near-total frontier event** or an all-branches alternative, not another positive individual visit law.

## 4. A finite-size source-avoidance target and the precise unary-marker obstacle

There is an especially transparent sufficient all-branches target. Suppose an actual prime root p in the dyad has **no source occurrence at most Y**. Then it has no non-upper prime vertex at most Y (any such vertex has a source descendant no larger than itself). Thus all lower-sign occurrences exceed Y and the high-charge estimate used in (5) gives
\[
                  Q(p)\ll \log p/(Y\log Y).
\]
For Y=L/H², the forbidden actual source label set has only O_U(H^r) elements by (1), and avoiding *all their occurrences* would give Q=O(H), good enough for the R02 fixed-beta logarithmic lower on any genuinely logarithmically numerous prime-root subpopulation. This is an exact whole-tree avoidance requirement, not a claim that local D(p) avoids those few primes. Its indicator is recursively completely multiplicative on prime factors; knowing a prime p avoids the forbidden labels in its first step does not certify its descendants. Under finite U and sufficiently large Y the R03 small-source penalty (all sources with degree≤7) is a subset of these forbidden labels. R03 actually proves a power upper on this avoidance subpopulation (under the assumed finite palette). Thus a logarithmic lower for it would contradict a genuine sharp upper, rather than follow automatically from positive first-passage or finite label counts.

To see what remains on the physical arithmetic side, split the source contribution from the rest of the upper terminal mass. Every upper terminal leaf is either a child of a source, or an upper-terminal side leaf of a non-source vertex (or the root upper leaf). Each source s contributes exactly log(s+2) to the full upper envelope log mass, whether it is a lower terminal or a nonterminal with all upper children. Therefore
\[
        \log M(p)=\sum_{\text{source occurrences }s}\log(s+2)
                   +\sum_{\text{other upper leaf occurrences }u}\log u.
\]
On a low-Q root the contribution of sources ≤Y divided by log p is O(Y logY Q(p)/log p); the contribution of high sources has the actual rare average (3) but there is no bound that forces it small on a desired rare X^(1-o(1)) set. If it is small on such a root, nearly all its envelope logarithmic mass must come from upper side leaves of non-source vertices. A natural low-cost mechanism would repeatedly use \(D(p)=a q\) with a in U^* (upper side leaves) and a single outside-U true prime child q; this preserves the envelope weight up to the real small local displacement.

But **these literal cheap unary transitions lie exactly in the omitted marker-deficit sector of the R21 relative rare-tag transfer**. Under finite U, the marker bands of its Theorem 12/Lemma 14 argument begin at exp(L^kappa), above every member of U eventually. A cofactor a made entirely of upper primes carries no prime marker in any such band. The large tagged child q is also outside those bands. Thus D(p)=a q has zero occupied marker bands (and all branching label information is in the actual smooth cofactor and the true prime child). The first-K occupied-band partition supplying the positive relative tag main never reaches this unary arithmetic class; its treatment there is only a small weighted upper on omitted rows. One cannot obtain a low-loss chain of these transitions by assigning ordinary tag main terms to them. A line of fixed U-smooth multipliers requires genuine simultaneous affine prime values even for two successive prime labels; the ordinary first-passage law averaged over arbitrary real cofactors does not supply those specific values. More general branching trees need still stronger simultaneous all-branch control. Accumulating a generic largest-child near cutoff estimate is also insufficient: the arbitrary possible cofactor defect bound O(log cofactor) telescopes to O(log p) along descent to a fixed terminal, rather than o(log p).

**Result and limitation.** The proven new finite-palette source-specific tail (2),(3) and whole-frontier bounds (4),(5) isolate the remaining rare **same-root** low-loss event. A positive fixed-log or subpower-many-root lower for it would suffice by the existing R02/R03 power upper. Existing R21/R32 transfer and support growth address a positive fraction or a fixed number/weight of actual paths, and their first-mark mechanism even excludes the literal cheap unary class under finite U. The finite-source tail is an average statement, too coarse to exclude or to supply a prescribed rare family. No such new whole-tree arithmetic lower has been established; nor can the existing Green terminal tail be mistaken for a positive new endpoint, because with finite E it is exactly zero beyond Z.
