# Independent audit: conditional union of bad primes and adaptive conductor

**Paper result.** This checks and extends the exact-real-low-phase transfer of [CHEN_PERIODIC_ROOT_WEIGHTS.md](CHEN_PERIODIC_ROOT_WEIGHTS.md). The active-cost conductor construction was proposed by the lead; the finite-decision-tree normalization and overlap method were also independently investigated by the auditor. All uses of independent CRT residues are explicitly within the model; the residue-class expansion below transfers the actual integer upper counts. The result concerns a long initial horizon, not arbitrary boundary histories or a proof of twin-prime infinitude.

Work on the same macroscopic slabs of actual false Chen centers \(x=st-1\), with \(s\ge c_0X^{3/11}\) and unbalanced upper bound \(s\le X^{1/2-\epsilon}\); the two prime factors and prime neighbor are as in the parent. Keep
\[
 L=\log X,\qquad H=\log L,\qquad T=\kappa L/3,\qquad
 M=6\prod_{5\le p\le T}p\le X^\kappa,\qquad a=x-d(s).
\]
Fix sufficiently small constants \(\kappa>0\), outer sieve level exponent \(\zeta>0\), and conductor budget \(\lambda>0\). Their final choice is discussed in §4.

Every low phase is the exact periodic least-factor map \(F_T\), inside one half-open \(M\)-block, which terminates at a \(T\)-rough gate. Given \(a\bmod M\) and the ordered high labels/signs, the offsets of all successive gate positions are determined. Every executed positive high jump strictly decreases the gate coordinate, including when the following low phase is empty. The actual root \(x\) is strictly above the landing and all its successive gates. There is no duplicate physical decision site. This is the same deterministic real least procedure as in the earlier note, including its possible true readouts.

Choose
\[
 \log B=\sqrt{LH}\,f(H),\qquad f(H)\to\infty\ \text{slowly},
 \qquad \log B\,\log H=o(L).
\]
For example \(f(H)=\log H\) works. Then \(B=X^{o(1)}\), \(B>T\), and \(\log\log B=O(H)\). The final horizon will be \(k=\lfloor cL/H\rfloor\) for a sufficiently small fixed \(c>0\).

## 1. Full model and one uniform conditional tail

Fix \(s\), the initial low class \(a\bmod M\), and consider independent uniform root residues at primes \(T<p\le B\). First condition on the root \(x=a+d(s)\) avoiding both hit classes at all these primes. Its exact model probability is
\[
 V_{T,B}:=\prod_{T<p\le B}(1-2/p)\asymp (H/\log B)^2.
\]
The initial mark pin \(s\) is outside this range (\(s>B\) eventually).

At a \(T\)-rough gate query the least hitting prime in \((T,B]\), keeping all lower negative tests in the range and the particular positive hit sign. If no such prime exists, archive the gate as a \(B\)-rough readout rather than choosing a nonexistent large label. Otherwise take its actual jump, apply \(F_T\), and query the next gate. This model decision tree is deterministic given its residues. For any genuine prehistory with positive model probability, the remaining prime coordinates are independent: an earlier positive test pins one prime to one residue, and at an unpinned prime the previous negative tests and root condition merely exclude a set of classes. The offsets at the queried gates are fixed by the prehistory, so this assertion is exact even when those offsets were chosen adaptively.

Let \(b\) be the next gate, and let \(v_i\) range over the earlier decision sites and the root \(x\). If the new two forbidden classes at an unpinned prime \(p\) do not meet the previously excluded classes, their conditional avoidance factor is
\(1-2/(p-\nu_p)\le1-2/p\), where \(\nu_p\) is the old forbidden count. If either overlaps, pay at worst the factor 1 instead. At a positive pin also pay at worst 1. The compensated factor \((1-2/p)^{-1}\) is paid **once per bad prime**, not once per old site pair.

In fact all such bad primes divide the nonzero integer, with absolute values taken,
\[
 P=\prod_i (b-v_i)((b-v_i)^2-4)
      \prod_{p\ \mathrm{already\ pinned}}p .
\]
The site differences are nonzero lattice multiples of six; the root is also distinct, so their shifts by 2 never vanish. Under the specified finite horizon all offsets are \(O(X)\) (indeed they are much smaller, see §5). Thus \(\log|P|=O((k+2)L)\). With \(D=(k+2)L\),
\[
 \begin{split}
 \sum_{\substack{p>T\\p\mid P}}1/p
 &\le \sum_{T<p\le D}1/p+\frac{\log|P|}{D\log D}\\
 & = O_\kappa(1).
 \end{split}
\]
For \(k\le L/H\), \(\log D/\log T\) is bounded by an absolute constant, so the first sum is bounded by Mertens. The second bound counts all larger prime divisors using their factor-size cost. This is the union-cofactor improvement over a separate compensation for every pair of decision sites.

Consequently for **every** positive-probability prehistory, for \(u\in[\log T,\log B]\), the model's next queried label \(q\), with miss represented as \(q=\infty\), obeys
\[
 \Pr(\log\min(q,B)\ge u\mid\text{prehistory})
 \ll_\kappa (H/u)^2 .
\]
To see the threshold convention, requiring no hit at all primes \(T<p<e^u\) is necessary for this event, with an endpoint factor at most \(1+O(1/T)\). Multiply the generic avoidance factors and the bounded compensation above. For a genuine miss the stronger test \(T<p\le B\) gives probability \(O((H/\log B)^2)\). There is no independent-gates assumption; the probability bound applies conditionally to the full revealed history.

## 2. Conductor stopped process: a constant times L/H queries

Stop at the first of the following events:

1. a miss \(q>B\), i.e. a \(B\)-rough readout before a further jump;
2. execution of a high jump making the accumulated sum \(S=\sum\log q_i\) exceed \(\lambda L\);
3. completion of \(k\) high jumps without the preceding events.

The sum \(S\) counts **every** high jump, including repeated labels. In the model let \(Y_i=\log\min(q_i,B)\) at the \(i\)-th query before this stopping convention and set \(Y_i=0\) after stopping. The history filtration includes the conditioned root constraints. The conditional tail bound and integration give uniformly
\[
 \mathbb E(Y_i\mid{\cal F}_{i-1})\le C_\kappa H,\qquad
 \mathbb E(Y_i^2\mid{\cal F}_{i-1})
 \ll_\kappa H^2\left(1+\log\frac{\log B}{\log T}\right)=O_\kappa(H^3).
\]
For the first moment, the integral of \(CH^2/u^2\) above \(\log T\asymp H\) is \(O(H)\); for the second integrate \(2u CH^2/u^2\). The upper endpoint \(\log B\), including a possible miss, does not affect these stated orders.

Choose \(c<\lambda/(2C_\kappa)\), so \(k=\lfloor cL/H\rfloor\) has total predictable conditional mean \(\le\lambda L/2\). By the orthogonality of the martingale differences \(\xi_i=Y_i-\mathbb E(Y_i\mid{\cal F}_{i-1})\),
\[
 \mathbb E\left(\sum_{i=1}^k\xi_i\right)^2
 \le O_\kappa(kH^3)=O_\kappa(LH^2).
\]
If the conductor overshoots then \(\sum_{i=1}^kY_i>\lambda L\); a miss may add a term as well, which only enlarges this event. Chebyshev therefore bounds conductor overshoot probability by \(O(H^2/L)\). The union bound over all conditional miss queries gives
\[
 \Pr(\text{some miss before completion})\ll k(H/\log B)^2=O(f(H)^{-2}).
\]
Both are \(o(1)\). This uses neither a growing prime alphabet independence assumption nor an appeal to concentration of independent high labels.

Crucially, each model *bad stopping record* (miss or conductor overshoot) contains a positive word of total log size at most \(\lambda L+\log B\); a miss has no new positive pin. The previous negative tests and changing offsets are fully retained in this bad-record event.

## 3. Upper transfer by the actual active prime cost

For a fixed \(s\), low class, and raw positive word/signs of a stopping record, every site has a fixed shift. Check all consistency of the positive pins at repeated labels and of the negative tests at those pins. An inconsistent record contributes zero. At each unpinned prime in \((T,B]\) combine all actual required negative tests (root, previous gate least-primality tests, and any final miss) into one forbidden set. Thus a record's exact model weight is a product of the distinct positive pin reciprocals with all of these local avoidance factors. The sum of these record weights is **exactly** the relevant disjoint full decision-tree bad-event probability multiplied by \(V_{T,B}\). An outer root test is not yet included.

A single cutoff-independent order \(CkH\) for all primes would waste the conductor budget. Instead partition the prime range into logarithmically doubling bins:
\[
   T<p\le T^2,\quad T^2<p\le T^4,\quad\ldots,
\]
clipping the last endpoint at \(B\). Write \(z_j\) for the upper endpoint in a bin, \(n_j\le k+2\) for the number of centers whose actual negative-test cutoff reaches the bin (active for at least some primes in it). The local bad density at an unpinned prime in the bin is at most \(2n_j/p\). Since \(k/T=O(1/H)\to0\) and the bin's harmonic prime sum is bounded uniformly, the total bad density is \(O(n_j)\), and the exact avoidance product is at least \(\exp(-C_1 n_j)\).

Use the even Bonferroni order \(r_j\) just above \(C_2(n_j+\log H)\). It is a pointwise nonnegative upper bound; the next odd polynomial differs by a nonnegative elementary symmetric term whose model mean is at most \((eC_3 n_j/(r_j+1))^{r_j+1}\). With fixed \(C_2\) sufficiently large, the ratio of this gap to the exact avoidance product is at most \(H^{-2}\) (even \(H^{-3}\) is possible). Consequently the product of the nonnegative upper polynomials has model mean at most \(1+O(1/H)\) times the exact negative product, since there are \(O(H)\) bins and the model factors across primes. This is a multiplicative comparison **for each full stopping record**, not an exponentially small error multiplied by an unspecified path count. In particular summing these upper model weights over bad records retains their \(o(1)\) conditional model probability.

For absolute CRT class enumeration the logarithm contributed by bin \(j\) is at most
\[
 O\big((n_j+\log H)(\log z_j+\log(k+2))\big).
\]
The extra \(\log(k+2)\) is absorbed by \(\log z_j\), as \(\log z_j\ge\log T\asymp H\) and \(\log k\le H\). For a site with negative-test cutoff \(q\), the cumulative upper-log endpoints of bins it reaches sum to \(O(\log q)\), since these endpoints form a geometric series truncated at the first bin meeting the cutoff. The root and possible final miss each cost \(O(\log B)\). Thus
\[
 \begin{split}
 \sum_j O\big((n_j+\log H)(\log z_j+\log(k+2))\big)
 &= O\left(\sum_i\log q_i+\log B\log H\right)\\
 &\le C_4\lambda L+o(L).
 \end{split}
\]
The finite overshoot contributes at most \(\log B=o(L)\); the extra accuracy budget is \(o(L)\) by the chosen \(B\)-scale. The bound counts every repeated label in \(\sum_i\log q_i\), just as the actual stopping rule does. No bound on the number of distinct labels is substituted for that actual cost.

The raw collection of possible words is bounded by multiplying the reciprocal product over **all occurrences** by the conductor cap:
\[
 \sum_{\substack{j\le k,\ T<p_i\le B\\
                   \sum_i\log p_i\le\lambda L+\log B}}2^j
 \le e^{\lambda L+\log B}
        \sum_{j\le k}\left(2\sum_{T<p\le B}\frac1p\right)^j
 =\exp(\lambda L+o(L)).
\]
Here \(\log(k+1)+O(k\log H)=o(L)\) for \(k=O(L/H)\). This enumeration bound is on the raw descriptor count used for rounding; it does not require repeating a positive prime pin in the density. The exact class at that prime is imposed only once. Sign and stopping choices cost at most a further subexponential factor. The calculation avoids the impossible transfer of an unconstrained high-dimensional CRT transcript.

## 4. Outer root sieve and real root mass

At primes \(B<p<X^c\) retain just the original root's two neighbor roughness tests (with the small fixed *cutoff exponent* here distinct from the horizon constant \(c\); call this exponent \(c_{\rm sieve}\)). Choose \(c_{\rm sieve}<3/11\) sufficiently small relative to \(\zeta\). A fixed-dimensional nonnegative upper fundamental-lemma weight at level \(X^\zeta\) has model mean \(\ll(\log B/L)^2\), and its expansion in residue classes costs \(X^{\zeta+o(1)}\). No previous label pin reaches this range; the initial polynomial pin \(s\) lies above this cutoff. The outer product is therefore on disjoint primes and multiplies the pointwise nonnegative inner majorant, not a signed lower polynomial.

For each fixed \(s\), at most \(O(M/H^2)\) initial low classes make the root rough through \(T\), by Mertens. The root pin gives \(1/s\) in the CRT probability, and its sum over the polynomial initial band is \(O(1)\). The root inner condition \(V_{T,B}\asymp H^2/(\log B)^2\), the conditional bad probability from §2, and the outer root sieve factor combine *in this order* to give the real slab upper main term
\[
 \begin{split}
 &O\left(X\,H^{-2}\ V_{T,B}
           \left[f(H)^{-2}+H^2/L\right](\log B/L)^2\right)\\
 &\hspace{2cm}
 =O\left(\frac{X}{L^2}
            [f(H)^{-2}+H^2/L]\right).
 \end{split}
\]
The exact decision-tree normalization is essential here: no sum of independently reweighted trajectories or parity claim is being used. The inequality counts roots with multiplicity even when arbitrarily many reach the same model or integer readout.

The \(\kappa,\lambda,\zeta\) constants may be chosen sufficiently small to absorb all absolute CRT errors uniformly. For each macro progression/class the counting remainder is \(O(1)\). There are at most \(X^\kappa\) low classes, \(X^{1/2-\epsilon}\) initial marks \(s\), \(\exp(\lambda L+o(L))\) raw records, \(\exp(C_4\lambda L+o(L))\) inner class expansion, and \(X^{\zeta+o(1)}\) outer classes. Thus the total rounding is
\[
 X^{1/2-\epsilon+\kappa+\zeta+(C_4+1)\lambda+o(1)}
 =O(X^{1-\delta_1})
\]
for some fixed \(\delta_1>0\). Choose the approximation constant \(C_2\) first, then the small \(\lambda\), then the horizon constant \(c\). Bounding the initial \(s\)-enumeration merely by \(X^{1/2}\) would also fit with sufficiently small constants; the preceding actual unbalanced Chen cohort remains the stated population here. No two unconstrained near-square prime factors have been pinned together.

## 5. Arithmetic consequence and precise unresolved scope

After cut averaging the total bad-root count above is \(o(w/L^2)\) on all but a vanishing proportion of cuts (use any slowly increasing Markov multiplier still making the upper bound little-oh). Intersect this with the original positive-density good-cut Chen population. On its complement of the counted bad roots, the **actual** post-reset least-factor history executes all
\[
 k=\lfloor cL/H\rfloor=\Theta(\log X/\log\log X)
\]
high jumps, with each label in \((T,B]\) and cumulative total log label sum \(\le\lambda L\). Each high jump is preceded/followed by its full actual, arbitrarily long low phase. The individual low phases have displacement \(<M\), so the displacement after the forced first landing is at most \((k+1)M+k(B+1)=o(w)\); the first unbalanced polynomial jump has length \(o(w)\) as well. Consequently no original physical boundary stop has been reached along this history (the root lies on the upper strip), and every executed least jump is legal. A true terminal before a further query would have been a \(B\)-rough miss at its gate and cannot be continued. If the very last executed jump itself lands at a true site, it is already a twin witness; one may also include an extra terminal query to exclude this in the surviving finite-horizon cohort without altering any estimate.

This provides an initial genuine medium history on the same real Chen cohort, not just on artificially scanned starts. The endpoint root-weight control applies to the first above-\(B\) gate **before this conductor horizon**, plus overshoot of the actual summed conductor. It does not provide a bound on how many roots could merge before, during, or after those histories; in particular the upper model counts in this proof are single-root counts, not pairwise-transfer collision estimates. It also says nothing about the roughness or sign of the ultimate full-depth boundary endpoint. These suffix problems remain necessary for a twin-prime proof.

For comparison only, omitting the variable per-band order and using a single global Bonferroni order \(CkH\) transfers the same conditional union argument whenever \(kH\log B=o(L)\). One may then take \(\log B=L^{1/3}H^{1/3}\), \(k=\lfloor L^{2/3}/(H^{4/3}g(H))\rfloor\) with \(g(H)\to\infty\) slowly; both the class-count exponent and the early-hit proportion have the required margins. The adaptive-band result above is strictly stronger and retains the log-sum stop explicitly.
