# One low-height history tensor, genuine rank drops at every selected prime, and the distinction between cuts and a single adelic comparison

Use a good prime root from [the distinct-generation theorem](distinct-place-generations.md), or from [its unconditional distributional strengthening](UNCONDITIONAL-HIGH-GENERATIONS.md). Put \(V=\{v:\ v>Y,\ v\) occurs to the stated depth\(\}\), ordered by actual ancestry, root included. Identify an occurrence with its prime since the selected labels are mutually distinct *on this one root*. For sufficiently large \(X\) there is a high descendant of the root since the next generation has mass asymptotic to \(\log p\). Write \(z_v=e(v)v\). Use one labeled physical binary leg at each \(v\) and the **one integral tensor**
\[
 T=\sum_{\substack{A\subseteq V\\A\text{ an antichain}}}
    \left(\prod_{v\in A}z_v\right)
    \bigotimes_{v\in V}|1_{v\in A}\rangle .
\]
An antichain here means precisely that a branch cannot have two chosen prefix stops. The empty term is present. The choice is fixed over the integers; neither its basis nor its coefficients are reconstructed independently for each prime.

**It comes from genuine choices.** The generating polynomial is computed recursively by the two alternatives at a marked node \(v\): stop here with \(z_v x_v\), or multiply the independent choice polynomials from its children. An unmarked boundary below all marked sites contributes 1 to the choice polynomial. The stored *value* \(z_v\) is different from that choice polynomial: on a nonterminal it is \(2-\prod_c z_c\). All these signed values come from the same actual complete terminal inputs; in particular finite twins would give a fixed finite alphabet of terminal pairs. No separate prime-dependent linear functional is used to define \(T\).

**Height.** Expand only the proper ancestors of a given antichain down to their designated stops, leaving other available branches unexpanded. This completes it to an actual frontier whose product is \(p\prod_{u\ {\rm expanded}}D(u)/u\); all expanded ancestors exceed \(Y\), and there are at most \(B_j\le\sqrt L\) of them. Forgetting positive factors outside the antichain cannot increase the product. The root-only coefficient is \(\pm p\); the empty coefficient is 1. Writing \(\mathcal A\) for the antichain set, the primitive integral tensor satisfies
\[
 \log p\le h_\infty(T)=\log\|T\|_F
 \le \log p+O(B_j/Y)+\tfrac12\log|\mathcal A|
 \le \log p+O(\sqrt L).
\]

**Local rank on every actual cut.** At a selected \(q\), put the \(q\)-leg on one side and all other legs on the other. In the resulting \(2\)-row matrix the entire bit-1 row is divisible by \(q\). Choose any other comparable vertex \(u\): use the root for a nonroot and a high descendant for the root. The columns empty and \(\{u\}\), in the other-leg coordinates, give the minor
\[
 \begin{pmatrix}1&z_u\\ z_q&0\end{pmatrix}.
\]
It has valuation exactly 1 at \(q\). Thus the rational rank is 2, the rank in the residue field is 1, and the two Smith valuations are exactly 0 and 1. No alternative choice can turn a term supported on incomparable vertices into one on comparable vertices. For the unit-distance two-leg matrix functional the true local deficit on this cut is \(f_{1/2}(\lambda\log q)\), where \(f_c(s)=-\log(1-c+ce^{-s})\). With \(\lambda=t/L,\ t>0\) fixed, the sum of these cut measurements is \(\Theta_t(j+1)\) on the good population (use the applicable smaller depth in the unconditional theorem). Indeed \(\log q\le L+O(1)\), \(f_{1/2}\) is strictly increasing and concave, and the sum of the distinct \(\log q\)'s is \((1+o(1))(j+1)\log p\).

This improves the earlier *representation*: the honest tensor already has height \((1+o(1))\log p\), not \(j\log p\), while every indicated reduction has a fixed \(1/2\) rank loss. But these are **different spatial cuts of the same tensor, not losses of one fixed spatial placement**. Simply summing them in the common adelic inequality would be false.

**Common-type accounting.** To see why the difference matters without treating the cuts as independent inputs, consider \(T^{\otimes n}\) on any one fixed placement. At every binary leg project onto the words with a given Hamming weight \(n_v\). These simultaneous projections are integral and common to all places. The number of possible marginal types is at most \((n+1)^{|V|}\), polynomial in \(n\) for the fixed arithmetic instance. Each nonempty type consists of \(n\)-tuples of actual antichains, has the same scalar \(a_{\bf n}=\prod_v z_v^{n_v}\) on all its occupied slots, and satisfies
\[
 \frac1n\sum_v n_v\log v\le\log p+O(B_j/Y).
\]
The unweighted type tensor \(C_{\bf n}\) is a zero-one tensor with Frobenius norm at most \(|\mathcal A|^{n/2}\). The hard soft-sum inequality on the polynomially many types lets one choose a type with \(H(C_{\bf n})\ge nH(T)-O_W(|V|\log(n+1))\). At any integral finite place the same actual projection into the selected type gives \(nP_{\lambda}(T)\ge P_\lambda(C_{\bf n})-\lambda v_q(a_{\bf n})\log q\). Apply the simultaneous adelic comparison to that common \(C_{\bf n}\), retain only the selected places using integral domination elsewhere, divide by \(n\), and let \(n\to\infty\) before varying \(X\). It gives at most
\[
 \lambda\{\log p+O(B_j/Y)+\tfrac12\log|\mathcal A|\}
\]
for the *expected aggregate* hard-minus-local price of one fixed placement. This is also the direct height budget. For \(t/L\) it is \(t+o_t(1)\), even though the observed \(q\)-specific, dimension-two cut deficiencies sum to order \(j\). The type calculation explains why a different per-prime choice of the cheap cut or of a preferred population of antichains is not a common-function comparison.

The open step is not the existence of these local reductions, or even their simultaneous presence in one small-height arithmetic tensor. A proof would need a genuinely different common spectral or arithmetic inequality exploiting the **signed two-sided relation at the very same real prime sites**, not the above sum across incompatible placements. See the ordinary Pratt control in the unconditional theorem. This is a paper result, not a proof of prime-pair infinitude.
