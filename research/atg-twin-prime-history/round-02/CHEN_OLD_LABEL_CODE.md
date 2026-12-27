# Longer actual Chen history: use the deterministic old-label choice

**Paper addendum to [CHEN_PERIODIC_ROOT_WEIGHTS.md](CHEN_PERIODIC_ROOT_WEIGHTS.md).** Suggested by the independent auditor, with proof checked here. It sharpens the growing actual least-factor horizon from \(o(H/\log H)\) to a small constant times \(H=\log\log X\). The forced initial Chen jump, exact all-low periodic map \(F_T\), unbalanced initial factor, and actual cut average are unchanged. No claim for arbitrary full boundary tails.

Use \(T=\kappa L/3\), \(M\le X^\kappa\) as before. Fix \(0<\alpha<1\), target gate threshold \(B=\exp(L^\alpha)\), and an inner sieve cutoff \(B_0=\exp(L^\gamma)\) with \(0<\gamma<\alpha\). Let \(k=\lfloor\eta H\rfloor\), for a sufficiently small fixed \(\eta>0\). We count actual roots that reach the first \(B\)-rough gate in at most \(k+1\) gate queries. This follows the original least policy, not the six-step scan. All previously completed post-reset high jumps have labels in \((T,B)\), and their total displacement and support product fit the preceding horizon automatically.

## 1. The two-symbol history code is valid with repeats

Condition on \(a\bmod M\), where \(a=x-d(s)\) is the landing of the forced initial Chen label. For each subsequent high jump record a single symbol: **new** if its prime has not yet appeared among the post-reset jumps, and **old** otherwise. At a new symbol record also the prime \(p\) and its hit sign \(+1\) or \(-1\); the gate offset is already determined by the previous part of the history and the exact low map \(F_T\). Thus this first hit fixes a residue class of \(a\bmod p\).

At an old symbol no label choice need be specified. Indeed the set of all previously seen primes that hit either neighbor at the current gate is determined by their stored residue classes and the current offset. If the actual least label is old, it is necessarily the minimum of that set. If the set is empty, drop the descriptor. If the set is nonempty and some previously **unseen** smaller prime actually hits, the old descriptor may represent a fictitious continuation; this is harmless for an upper bound because all its true occurrences are retained and we do not assert the converse. In the enlarged descriptors every executed high jump still decreases the coordinate and is followed by the exact decreasing low map. Hence all high decision/readout positions in any nonempty descriptor are distinct, including the positions at new symbols. The original root is distinct from them by the first polynomial jump; an empty first low phase is allowed.

This coding removes the factor counting an arbitrary equality partition of a word. There are at most \(2^{k+1}\) binary patterns over lengths \(0,\ldots,k\). Only first occurrences of new primes impose positive pins. They are all distinct, and none is \(s\) because \(B=X^{o(1)}\) whereas \(s\) belongs to the fixed polynomial band. If a repeated symbol contradicts its earlier pin it has no valid occurrences; consistency of the label used at each old symbol has already been enforced in generating its unique descriptor.

## 2. Keep only the useful high negative tests

At every new-label gate with chosen prime \(p\), retain absence of hits at each unpinned prime \(T<l<\min(p,B_0)\), a consequence of actual leastness. Drop negatives at old gates. At the root and final \(B\)-rough readout keep their two neighbor avoidances through \(B_0\). At primes above \(B_0\) the root alone is sieved through \(X^c\) (small fixed polynomial cutoff as before), the readout through \(B^{c'}\) (small fixed power of \(B\)), and the other decision sites no longer participate. Both these outer cutoffs eventually exceed \(B_0\) since \(\gamma<\alpha\). All pins and exact low classes remain in place; incompatible tests may be discarded and do not contribute.

For an unpinned prime \(l>T\) in the inner range let \(\nu_l\) be the cardinality of the union of all active forbidden residues, and let \(u_l\le k+2\) count the active centers there. Absent overlaps its avoidance factor is \(1-2u_l/l\le (1-2/l)^{u_l}\); if overlap reduces the number of forbidden residues by \(d_l\), the comparison incurs a factor at most \(\exp(O(d_l/l))\), since \(l\gg k\). Every overlapping pair of classes corresponds to a prime divisor of a nonzero difference of centers or of its shifts by \(\pm2\). The centers are distinct lattice points, so none of these integers is zero; all have height \(O(X)\). For a fixed nonzero such integer the reciprocal sum of prime divisors \(l>T\) is
\[
 \ll L/(T\log T)\ll_\kappa 1/H.
\]
Summing over the \(O(k^2)\) possible center pairs bounds the total overlap compensation by \(\exp(O_\kappa(k^2/H))\). Omitting all the previously positive pins costs at most \(\exp(O(k^2/T))\), since a dropped prime could have been active at at most \(k+2\) centers. This gives an upper model product even if the tested locations and overlaps depend heavily on the word.

Combining the inner and outer ranges as below, the model bound for one descriptor is at most the bound for the root and readout's independent roughness factors, multiplied by
\[
 \exp(O_\kappa(k^2/H))\prod_{p\text{ new}}
       \frac{2}{p}\prod_{T<l<\min(p,B_0)}(1-2/l).
\]
The sign choices have been summed in \(2/p\); low root classes and the initial \(s\)-pin have the factors of the preceding paper. No conditional independence of actual gate arrivals has been taken.

For the new-letter weights put
\[
 \nu_0(p)=\frac{2}{p}\prod_{T<l<\min(p,B_0)}(1-2/l).
\]
By telescoping, the sum below \(B_0\) is at most 1. Above \(B_0\), the survival factor is \(O((\log T/\log B_0)^2)=O(H^2/L^{2\gamma})\), and the sum of the extra \(2/p\) up to \(w\) is \(O(H)\). Thus
\[
 \sum_{T<p\le w}\nu_0(p)\le1+O(H^3/L^{2\gamma}),\qquad
 \sum_{\text{word patterns, new labels}} \prod_p\nu_0(p)
 \le 2^{k+1}(1+O(H^3/L^{2\gamma}))^k
 \ll 2^{k+1}.
\]
Dropping the distinctness restrictions on the new values in this purely numerical upper sum only enlarges it. The actual descriptor construction uses each new value once.

## 3. Arithmetic transfer, including the growing negative dimension

For fixed descriptor and positive pins, handle the inner forbidden prime events by one even Bonferroni polynomial of order \(r\asymp C H^2\), with its following odd polynomial as a model error control. Its true mean gap in the independent residue model is at most
\[
 \frac{(O(kH))^{r+1}}{(r+1)!}=\exp(-C'H^2)
\]
with \(C'\) as large as desired by fixing \(C\) large. Indeed all forbidden densities are at most \(2(k+2)/l=o(1)\) and their sum is \(O(k\log\log B_0)=O(kH)\). The exact product is at least \(\exp(-O(kH))\); choosing the approximation constants first makes the relative error exponentially small uniformly. This polynomial upper bound is pointwise nonnegative. Its number of expanded classes with absolute coefficients is at most \(\exp(O(r(\log B_0+\log(k+2))))=\exp(O(H^2L^\gamma))=X^{o(1)}\).

At primes above \(B_0\) use only the fixed-dimensional upper sieve with the two root-neighbor and two readout-neighbor forms at their respective cutoffs, omitting all pins. Its bounded singular-product comparison uses exactly the nonzero root/readout differences, and there are no growing-dimensional words in this range. The resulting nonnegative upper weight multiplies the nonnegative even inner polynomial before counting actual integers. Different prime ranges factor in the CRT main term.

For the rounding, the total number of possible raw descriptors remains subpower after accounting for the prescribed low-class count \(M\le X^\kappa\); the high-word enumeration alone is at most \(B^k 2^{O(k)}=X^{o(1)}\), or \(X^\lambda X^{o(1)}\) when using the fixed support cap of the preceding paper, because the binary-symbol pattern requires no extra independent choices at old steps. The positive sign choices cost \(2^k=X^{o(1)}\) and the inner class expansion also costs \(X^{o(1)}\). Then apply the level \(X^\zeta\) outer sieve. The initial \(s\)-enumeration and, when applicable, a final fresh near-square false pin consume exactly the previous exponents \(1/2-\epsilon\) and \(1/2\). Thus all total errors are still power-saving under \(\kappa+\lambda+\zeta<\epsilon\) when that additional final pin is needed, and better without it. No smoothness or unproved arithmetic independence of the adaptive transcript is necessary.

## 4. Result with a constant times H jumps

The two-center external roughness product, including the corresponding inner factors and the exact root low-class cost, gives just the previous factor \(XH^2/(L^2(\log B)^2)\) for the first \(B\)-readout. The new-letter weight sum and overlap compensation therefore give the macro upper bound
\[
 O\left(\frac{XH^2}{L^{2+2\alpha}}\ 2^{k+1}\exp(O_\kappa(k^2/H))\right)
 + O(X^{1-\delta_0})
\]
for some fixed \(\delta_0>0\), under the same small parameter margins. For \(k=\lfloor\eta H\rfloor\),
\[
 2^{k+1}\exp(O_\kappa(k^2/H))
 = L^{\eta\log2+O_\kappa(\eta^2)}.
\]
Choose \(\eta>0\) sufficiently small in terms of \(\alpha,\kappa\) and the fixed constants, so the exponent is less than \(2\alpha\). The resulting count is \(o(X/L^2)\), giving the same conclusion on the positive-proportion real Chen cuts after cut averaging.

Consequently almost all selected practical Chen roots on these mathematical cuts complete \(\Theta(H)\) genuine post-reset least jumps of label \(>T\), all below \(B\), and each intervening low phase can have arbitrary physical step length. Their complete specified displacement is \(o(w)\), so this is not an artificial pre-boundary count or a new stop. True gates are read before assigning any next letter and are among the archived above-\(B\) gates; no word is continued after them.

The other bounds of the preceding article (the fixed small-polynomial readout and its optional first near-square false factor) likewise admit the substitution \(2^{k+1}\exp(O_\kappa(k^2/H))\) for the previous \(L^{o(1)}\) word factor if they are used at the enlarged horizon, keeping the explicit small loss in their power of \(L\). They remain root-weight estimates on a finite specified horizon. Neither this coding improvement nor the exact periodic low map provides a bound for arbitrary full-length high histories or the mass of a late common suffix.
