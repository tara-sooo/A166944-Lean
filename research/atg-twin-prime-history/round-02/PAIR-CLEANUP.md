# Two actual cleanup tracks: the joint-record collision barrier and a real post-window transfer

Paper result on the fixed branch `ac1fe6e3c88105112850aedb57e1742155d7f254`. Use the ordinary least-factor physical policy, the periodic cleanup \(F_T\), and period \(P_T=6\prod_{5\le p\le T}p\) as in `PERIODIC-CLEANUP.md`. All positions and gaps below are actual multiples of 6, not two independent copies of the prime residues.

## 1. New prime, shared residue: exact evolution

In the complete period through cutoff \(B\), translate both starting sites \(x,x+h\) using the **same** uniformly translated residual field. At prime \(p\le B\), reveal the full field through the previous prime \(p^-\). Put \(u=F_{p^-}(x)\), \(v=F_{p^-}(x+h)\), and suppose these old endpoints are distinct. The number of residues producing a hit at both old endpoints is exactly
\[
 c_p(v-u)=
 \begin{cases}2&v-u\equiv0\pmod p,\\1&v-u\equiv\pm2\pmod p,\\0&\text{otherwise}.\end{cases}
\]
The joint probabilities of both tracks changing, only the first changing, only the second changing, and neither changing are respectively \(c_p/p,(2-c_p)/p,(2-c_p)/p,1-(4-c_p)/p\). Conditional covariance of the two record indicators is \(c_p/p-4/p^2\), usually negative, possibly positive. If neither track has changed since cutoff \(A\), the gap remains the fixed old gap \(\Delta\); in particular the probability of no union record anywhere in \((A,B]\), conditional on the field through \(A\), is exactly
\[
 \prod_{A<p\le B}\left(1-\frac{4-c_p(\Delta)}p\right).
\]
The sum of overlap corrections \(\sum_{p>A}c_p(\Delta)/p\) is \(O(\log(2+|\Delta|)/(A\log A))\) for \(\Delta\ne0\), since the nonzero integer \(\Delta(\Delta-2)(\Delta+2)\) contains every such prime divisor.

The actual update is more than an indicator. Define on old rough gates the descending map
\[
 G_p(z)=F_{p^-}(z-d(p)).
\]
If a gate is hit by \(p\), make its actual \(p\) step, apply the full lower cleanup, and arrive at \(G_p(z)\). Otherwise keep it. Iterate on the \(p\)-hit gates until the first non-hit gate. This gives **exactly** the physical \(p\)-cleanup, including every repeated fire of \(p\) and every intermediate lower move. It is a finite descending iteration in the \(P_p\)-cell. Equality of resulting endpoints is equivalent to a physical intersection of the two complete cleanup paths: a common vertex forces the same subsequent deterministic path. The cutoff where this equality first occurs need not be the elapsed-time location of the first meeting within the complete paths.

For distinct old gates ordered \(u<v\), a new merger requires that \(v\) hit \(p\). Otherwise \(v\) stays where it is, and the other endpoint is at most \(u<v\). Thus conditional probability of initial merger at new prime \(p\) is at most \(2/p\). There is a stronger **zero** bound:
\[
 \boxed{\quad p>(v-u)+2\ \,\Longrightarrow\ \,\text{the two old gates cannot first merge at }p.\quad} \tag{17}
\]
Indeed the two hits cannot hold simultaneously because their separation is a nonzero multiple of 6 strictly below \(p-2\). When only the lower gate fires, the upper gate stays higher. When only the upper gate fires, its first displacement is \(d(p)\ge p-1>v-u\), sending it strictly below the lower gate, which stays fixed. No subsequent lower cleanup or recurrent \(p\)-fire can reverse that descent.

For clarity one can express the *exact energy increment* using this genuine pair map. Write \(N=P_{p^-}/6\), let \(m(z)\) be the old physical fiber mass of gate \(z\), periodically extended, and let \(\mathcal U\) be representatives in one old cell. For \(u<v\) old gates let \(b_p(u,v)\) count the number of phases of the newly added residue (out of \(p\) equally likely phases) in which their two \(G_p\)-iterations reach the same new gate. All such phases are among the two hits at the upper gate. Thus \(b_p\in\{0,1,2\}\), with \(b_p=0\) if \(p>v-u+2\), and \(b_p(G_p(v),v)=2\) because every hit at \(v\) already forces the other old gate \(G_p(v)\) onto its physical path, irrespective of any further hits. If \(\mathcal H_T\) is the energy \(\sum m_T(z)^2/(P_T/6)\) over one \(T\)-cell, then
\[
 \mathcal H_p-\mathcal H_{p^-}
 =\frac{2}{pN}\sum_{v\in\mathcal U}\sum_{u<v}m(u)m(v)b_p(u,v). \tag{18}
\]
The inner sum is finite because coalescing gates must be in one \(P_p\)-cell. To see the normalization, lift each upper gate representative through the \(p\) translates of its old period. Its lower partner is translated by the same amount. This traverses all \(p\) phases once. Old equal-gate pairs already cost \(\mathcal H_{p^-}\); newly equal pairs have distinct old gates and are counted exactly once in order \(u<v\), with factor 2 for ordered starting pairs. Formula (18) implies, for example,
\[
 \mathcal H_p-\mathcal H_{p^-}\ge\frac{4}{pN}\sum_{v\in\mathcal U}m(v)m(G_p(v)).
\]
It isolates the unresolved stateful fiber-mass correlation rather than assuming independence of the endpoints.

## 2. A genuine two-record bound for nearby distinct old gates

For any previous exact field through \(A\), set \(S=\sum_{A<p\le B}1/p\). If
\[
 0<|F_A(x)-F_A(x+h)|<A-2,
\]
then (17) shows that **one new prime alone cannot produce the merger**; by the time of the first update the distinct old endpoints have not changed at all. Even arbitrarily many actual refirings of that same prime inside its extended cleanup cannot alter this fact. Thus a merger by cutoff \(B\) requires at least two different union record primes. The conditional probability for a union record at each prime, given all smaller fields (including any previous mergers), is at most \(4/p\). Summing over ordered primes and conditioning successively gives
\[
 \boxed{\ \Pr(F_B(x)=F_B(x+h)\mid\text{full field through } A)\le8S^2.\ }\tag{19}
\]
For a general distinct old gap \(\Delta\) a bound is \(2\sum_{A<p\le\min(B,|\Delta|+2)}1/p+8S^2\): separate mergers at the first union record, using its exact hazard and (17), from those needing two or more. For \(B=2A\), the nearby-gate estimate is \(O((\log A)^{-2})\), in place of the direct one-record \(O((\log A)^{-1})\).

The two-record condition is not an impossibility statement for later physical mergers. For example, at cutoff 11, sites 3342 and 3348 are both rough. At 13 only the lower site moves, to 3330, and at 17 the upper site moves to 3330. Thus two distinct union records really can create a merger from neighboring gates. More examples can involve lower cleanup after the two records. The finite check in \(\mathtt{check\_pair.py}\) tests the joint residue table and (17) on actual integer wheels.

## 3. Actual two-marked, post-window histories in a narrow transition band

**Proposition (integer transfer).** Use the original lower-mark window setup: \(x=a+d(q)\), \(q\mid x-1\), \(X^{3\delta}\le q\le X^{4\delta}\), source \(p(x)\ge X^{3\delta}\), successful least-factor window descent of length \(R=O(LH)\), \(L=\log X, H=\log L\), with all window labels at most \(Z_0=\exp(L^{0.55})\). Let \(E\) be the actual window exit, and put
\[
 A=\kappa L,\qquad B=A(1+1/H),
\]
where \(\kappa>0\) is fixed sufficiently small (and the original \(\delta\) is sufficiently small). On positive-proportion good cuts one can remove \(O_{\kappa,\delta}(n/H)=o(n)\) protected origins so that the following pair pattern never occurs among the retained ones:
* Their original marked landings differ by \(h\), \(0<|h|\le L^2H^3\).
* Their two post-window cutoff-\(A\) endpoints are distinct, with physical separation \(<A-2\).
* The two post-window least-factor cutoff-\(B\) paths meet (equivalently their endpoints equal).

Both post-window cutoff paths use actual legal edges and remain within the original strip above any boundary stop: \(P_B=X^{\kappa+o(1)}=o(w)\), and protected exits are above \(J+(2-o(1))w\). No individual low path length or time budget is imposed. This proposition does not claim that earlier approach paths are disjoint, or treat paths which already meet at cutoff \(A\).

**Conditional residue argument.** Write \(S=\sum_{A<p\le B}1/p\ll H^{-2}\); the upper bound follows from Brun–Titchmarsh for the whole short interval of length \(A/H\), whose logarithm is comparable to \(H\). A window contains at most \(M=O_\kappa(H)\) moves with label \(>A\), since each has length at least \(A-1\). In an independent-residue model through \(Z_0\), first condition on the field through \(A\) and on roughness of the marked source(s). Up to the first window firing in the transition band \((A,B]\), no positive prime of that band has been pinned. At each search above \(A\), any such prime retains at least \(p-O_\kappa(H)\) possible residues after the preceding negative tests. Conditional hit probability is at most \(2/(p-O_\kappa(H))\). A union bound over these primes and at most \(M\) searches bounds the probability that any actual window fire uses the band by \(O_\kappa(HS)=O_\kappa(1/H)\). A search failure can be dropped; this estimate bounds successful windows using the band uniformly.

Call a window clean if no such band fire occurs. For a pair of clean successful windows now condition on the whole field through \(A\) and their complete ordered positive transcripts above \(B\), retaining all reconstructed negative tests (and the original mark roughness). The counted transcripts determine both window exits using only the low field and the recorded high moves. This conditioning is a product of pins and residue exclusions at individual primes: once the transcript is fixed, every searched position is explicitly determined. In particular on each band prime there are only exclusions, at most \(O_\kappa(H)\) residues; its uniform allowed field remains independent of the other band primes. Repeated positive primes above \(B\) are permitted and checked consistently. Thus, as the band primes are added in order to post-window cleanup, all deterministic arguments of (17) are unchanged, while each successive union record has conditional probability \(\le4/(p-O_\kappa(H))\). For the nearby distinct cutoff-\(A\) endpoints in the proposition the same two-record union bound is \(O_\kappa(S^2)=O_\kappa(H^{-4})\) for every consistent pair of clean window transcripts. This argument does not claim that the band record indicators retain their exact unconditioned marginal parameters after window selection.

**Slab transfer, with actual integer rather than model probabilities.** We give the details since the field of the two adaptive windows cannot just be replaced by fresh independent residues. Count one or two lower marked origins on the macroscopic slab before any adaptive screening. In the two-origin case fix \(h\), and write
\[
 a_1=a,\quad a_2=a+h,\quad x_i=a_i+d(q_i),\quad d=2
\]
(\(d=1\) for a single origin; here the standalone \(d\) denotes the number of marked origins). The mark primes are distinct for two physically distinct origins with \(0<|h|\le L^2H^3\), since equal marks would force \(q_i\mid h\). Distinct origins give a nonzero multiple-of-six source difference.

In the residue model conditional on the low class through \(A\), the mark roughness from \(A\) through \(Z_0\) has probability \(\ll(\log A/\log Z_0)^{2d}\). For two origins the singular correction for overlapping marked forbidden classes is bounded, because above \(A\), the reciprocal sum of the prime divisors of the nonzero three-factor source difference is \(O(L/(A\log A))=O_\kappa(1/H)\). Given this marked roughness the above uniform conditional counts apply: \(U=O(1/H)\) for one dirty window, \(U=O(1/H^4)\) for the two clean windows with the specified new merger, independent of the low class and marks. The relevant model main term is therefore at most the low mark-roughness indicator times \(O((\log A/\log Z_0)^{2d}U)\).

On integers expose the complete field through **\(B\)**, not just \(A\); its modulus \(P_B\le X^{4\kappa}\). Enumerate all actual window records above \(B\) through \(Z_0\), at most \(O_\kappa(H)\) positive moves, and reconstruct every smaller decision as well as signed positive and negative tests. For each full exposed class and record the dirty event, or the clean-window cutoff-\(A,B\) merger test, is an explicit integer check using the class and the determined exits. Positive pins outside the exposed field are kept once per distinct label. Their product is \(\le Z_0^{O_\kappa(H)}=X^{o(1)}\). Inconsistent records are discarded. Apply the even Bonferroni polynomial of order \(r\asymp L^{1/10}\) to the remaining forbidden-prime indicators through \(Z_0\) after these pins, and the nonnegative \(2d\)-form upper sieve above \(Z_0\) at the original marked sites (through \(X^{c_0}\) for small fixed \(c_0<3\delta\), support \(X^{1/20}\)). Each upper weight is pointwise nonnegative, so their product can be expanded. The latter CRT mean is \(O((\log Z_0/L)^{2d})\), including the bounded large-prime singular correction.

The Bonferroni conditional remainder is \(\le\mu^{r+1}/(r+1)!\), where \(\mu=O_\kappa(H^2)\), hence \(\exp(-\Omega(L^{1/10}H))\). In the main term sum this with the positive-pin reciprocal weights, not with raw transcript multiplicity. Equality patterns, ordering and signs cost \(\exp(O_\kappa(H\log H))\), and each distinct window pin pays a harmonic sum \(\le O(H)\), so the total weighted multiplier is still \(\exp(O_\kappa(H\log H))\). The exposed classes are averaged with their correct CRT weights. This negligible remainder justifies summing the exact product-model estimates above: summing exposed \((A,B]\)-classes restores precisely the band-residue average under the transcript constraints.

For absolute CRT rounding the raw transcript count and the sum of coefficients times residue multiplicity in the Bonferroni expansion are \(X^{o(1)}\), since respectively \(\log Z_0\cdot O(H)=o(L)\) and \(r\log Z_0=o(L)\). Low exposed classes cost at most \(X^{4\kappa}\), the residual sieve \(X^{1/10}(1+L)^{O(1)}\), and all choices of \(q_i\) cost at most \(X^{4d\delta}\). Thus the total rounding per fixed \(h\) is \(X^{1/10+4\kappa+4d\delta+o(1)}\), negligible compared to \(X/L^C\) for every fixed \(C\).

It remains to sum the mark reciprocals and their low avoidance; simply dropping low roughness would lose the desired powers of \(L\). Group the mark primes by unit residue classes modulo \(P_A\), including their signs modulo 6. Since \(P_A\le X^{2\kappa}\ll X^{3\delta}\), Brun–Titchmarsh and partial summation over the fixed polynomial mark bands furnish reciprocal sums \(O_\delta(1/\varphi(P_A))\) per class. For each low prime the remaining probabilities of a uniform unit mark residue making \(a_i+d(q_i)\) avoid \(\pm1\) are exactly \((1-2/p)W_{p,e(q_i)}(a_i)\), with the density \(W\) in `PERIODIC-CLEANUP.md`, §5. The total low factor is bounded by \(O(V_A^d)\): for a pair and any fixed shift \(h\), Cauchy–Schwarz bounds the expectation of \(W_A(a)W'_A(a+h)\) uniformly, because each individual product density has bounded \(L^2\) norm. A single density has mean 1. This cancels the \((\log A)^{2d}\) remaining from the high-model and residual-sieve factors. We obtain the actual bound
\[
 O_{\kappa,\delta}(XU/L^{2d})+X^{1/10+4\kappa+4d\delta+o(1)}.
\]
For the single-origin dirty event this is \(O(X/(L^2H))\); for each fixed pair gap \(h\) it is \(O(X/(L^4H^4))\), apart from negligible rounding. Sum the pair estimate over \(0<|h|\le L^2H^3\). Both final counts on the slab are \(O(X/(L^2H))\). Every recorded origin or pair can occur on only \(O(w)\) of \(\asymp X\) cuts; Markov on a positive proportion of the original good cuts gives \(O(w/(L^2H))=O(n/H)\) dirty origins and pairs. Delete dirty origins and both ends of any counted exceptional pair. This proves the proposition.

The restriction to clean windows is necessary for this proof: an already positive pinned prime in the band would not have conditional hit probability \(O(1/p)\) later. Narrowing the band makes the excluded dirty windows rare without assuming any uniform distribution of their adaptive exits; no such assertion for a wide band is made.

## 4. Reach and remaining gap

The physical collision barrier and exact recurrence (17)–(18) operate at all cutoffs, even where full-period exposure is far larger than the integer slab. The two-record estimate is conditional on the exact previous field, and hence does not ignore shared small-prime correlations. The real-window application uses an affordable full upper field \(B=O(L)\) and controls only those distinct nearby new gates whose original landing gap lies in the specified range. It removes no pair on the basis of independence after a meeting.

The outstanding terms are old convergences left of cutoff \(A\), pairs with distant old gates or landing gaps beyond the stated horizon, and iterating the estimate through a much larger range of cutoffs. Formula (18) weights its transitions by the actual lower cleanup fiber masses: no upper estimate for that weighted state is proved here. Exposing all primes through \(\exp(L^\beta)\) at once is not a slab transfer. Treating the record sequence alone as a reconstruction of the intervening low fields is also invalid, by the omitted-prime counterexample in `PERIODIC-CLEANUP.md`. These are precisely the remaining history correlations. No bound on complete absorption, total late contact toll, or twin-prime infinitude is claimed.

## 5. A polynomial enlargement of the actual landing-gap range

The affordable-band argument need not take \(A\) proportional to \(L\). Fix any constant \(0.55<\alpha<1\), and instead choose
\[
 A=L^\alpha,\qquad B=A(1+L^{\alpha-1}/H).
\]
Then the proposition of §3 holds with the landing-gap range increased to
\[
 0<|h|\le L^{4-2\alpha}H^3
\]
and the same total deletion cost \(O_{\alpha,\delta}(n/H)\). The requirement on the cutoff-\(A\) endpoints remains that they are distinct and separated by less than \(A-2\); this condition is more restrictive than at \(A=\kappa L\). At \(\alpha=3/4\), for example, the range is \(L^{5/2}H^3\). The proof uses the exact same two-record barrier, with the following scale checks.

The band width is \(L^{2\alpha-1}/H\), whose logarithm is comparable to \(H\); Brun–Titchmarsh gives \(S\ll_\alpha L^{\alpha-1}/H^2\). The number of searches above \(A\) in a successful window is \(M=O(L^{1-\alpha}H)=o(A)\). Thus conditional single-prime hit denominators are still comparable to \(p\), and the dirty bound is \(O(MS)=O(1/H)\). The nearby-gate two-record bound is \(O(S^2)=O(L^{2\alpha-2}/H^4)\). The *direct* one-record bound without the gate-nearness condition is only \(O(S)\). Multiplying the quadratic bound by the asserted gap range gives \(O(L^2/H)\), just as in §3.

For the marked high-field product, the prime-overlap correction remains uniformly bounded despite \(A=o(L)\): by Mertens the reciprocal sum of **all** primes in \((A,L^2]\) is \(O_\alpha(1)\), and those \(>L^2\) dividing a fixed nonzero integer of polynomial-in-\(X\) height have reciprocal sum \(o(1)\). This is used only for the finitely many original marked-center differences, not for a growing number of window comparisons (which need just the conditional denominator \(p-O(M)\)).

The exposure modulus satisfies \(P_B=\exp(O(L^\alpha))=X^{o(1)}\). Raw window transcription costs \(\exp(O(M\log Z_0))=\exp(O(L^{1-\alpha+0.55}H))=X^{o(1)}\), including the distinct positive-pin product bound. Choose the even Bonferroni order \(r\asymp L^\gamma\) with \(1-\alpha<\gamma<0.45\), possible by the assumed \(\alpha>0.55\). Then \(r\log Z_0=o(L)\) for rounding and \(\mu=O(MH)\ll r\) for the model remainder. The weighted record-pattern multiplier \(\exp(O(M\log(M+2)+M\log(H+2)))\) is absorbed by \(\exp(-\Omega(rH))\). Low mark reciprocal means and the shifted density Cauchy bound apply unchanged, since \(P_A=X^{o(1)}\). Hence the slab bound is \(O(X/(L^2H))\) for dirty single origins and \(O(XS^2/L^4)\) per fixed pair gap, with negligible total rounding. Averaging and deletion finish the enlarged claim. This does not imply an upper bound for all pairs of old gates or for a long chain of growing cutoffs.

**Explicit near-cubic range using the sharper already-protected windows.** In the original screen all actual window labels are below \(Q=\exp(\sqrt L H)\), which is stronger than the convenient \(Z_0\) used above. Use \(Q\) in place of \(Z_0\) in all transcript, model and residual-sieve steps. Then fixed \(\alpha>1/2\) is sufficient. More quantitatively set
\[
 A=\sqrt L\,H^4,\qquad B=A+H^6\log H.
\]
Brun–Titchmarsh on that band of length \(H^6\log H\) gives \(S=O(H^2/\sqrt L)\), since its logarithm is of order \(\log H\). Now \(M=O(R/A)=O(\sqrt L/H^3)=o(A)\), so dirty windows again cost \(O(MS)=O(1/H)\). The two-record probability is \(O(S^2)=O(H^4/L)\). Raw transcript log size \(O(M\log Q)=O(L/H^2)\) is \(o(L)\). An even Bonferroni order \(r\asymp\sqrt L/H^{3/2}\) satisfies \(r\log Q=O(L/\sqrt H)\); the model mean \(\mu=O(MH)=O(\sqrt L/H^2)\) incurs remainder \(\exp(-\Omega(r\log H))\), dominating the weighted transcript multiplier \(\exp(O(M\log(M+2)+M\log(H+2)))=\exp(O(\sqrt L/H^2))\). Full exposed modulus \(P_B=X^{o(1)}\), mark harmonic bounds and prime-overlap bounds are as before. The result is the same \(O(n/H)\) removal of dirty origins and pair origins, now for landing gaps
\[
 0<|h|\le L^3/H^5
\]
and distinct post-window cutoff-\(A\) endpoints at physical distance less than \(A-2\). The closer-old-gate hypothesis is essential and this is still a narrow-band transition at \(\sqrt L H^4\), not a bound on the entire trajectory beyond it. This explicit choice again trades a smaller gap at the intermediate rough gates against a larger admissible range of initial landing gaps.

**Sharper nearby-pair probability in the full period.** One can require not merely two distinct union records but a new record on **each** track. At the first update after a nearby distinct old pair, only one track fires; if it was the upper one it overshoots the other, and if it was the lower one it remains lower. As long as the other track never moves, the already moved track remains strictly below it, so merger is impossible. Because the two old endpoints had gap \(<A-2\), the probability that neither track ever records in this band is exactly \(r_0=\prod_{A<p\le B}(1-4/p)\), while the probability that either individual track never records is \(r=\prod_{A<p\le B}(1-2/p)\). Inclusion–exclusion thus sharpens (19) to
\[
 \Pr(F_B(x)=F_B(x+h)\mid\text{field through }A)
 \le 1-2r+r_0\le (1-r)^2\le4S^2.
\]
This uses no independence of the two subsequent paths; the marginal no-record law and the exact shared-field no-union-record law suffice. For a narrow band with conditioned clean window transcripts, exact marginal parameters may change, but requiring the second track to acquire its first record at a different prime gives a union bound \(4(\sum_{A<p\le B}(p-O(M))^{-1})^2\), counting either order of the two tracks. The preceding real-integer rates are unchanged. The exact bound is on the new merger event from distinct nearby cutoff-\(A\) endpoints, not on the probability that two arbitrary initial paths ever meet.
