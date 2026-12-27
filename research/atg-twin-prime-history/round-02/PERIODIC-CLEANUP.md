# Exact periodic cleanup: independent record primes, forced displacement, and the remaining correlations

Use the actual least-prime policy from the fixed ATG branch `ac1fe6e3c88105112850aedb57e1742155d7f254`. No replacement by a six-step scan and no time bound on low moves is made. This note separates exact periodic identities, a slab transfer at an affordable exposure, and what is still open at a larger exposure.

## 1. Exact identities in the full period

Let
\[
 V_T=\prod_{5\le p\le T}(1-2/p),\qquad P_T=6\prod_{5\le p\le T}p
\]
with prime products. On the lattice \(6\mathbb Z\) apply the least prime \(p\ge5\) hitting a current site \(v\equiv\pm1\pmod p\), if \(p\le T\), and subtract \(d(p)=p-e(p)\). Otherwise stop. The rule includes all integer translates to define a periodic map; at positive sites in the ATG strip with \(T\le w\), every such move is its actual legal least-factor move. For residue \(r\) in \([0,P_T)\cap6\mathbb Z\), a prime \(p\le T\) fitting this rule cannot fire at \(r<d(p)\): none of those multiples of 6 is \(\pm1\) modulo \(p\). Strict descent then keeps all these moves in the half-open cell of width \(P_T\). The terminal site, denoted \(F_T(x)\), exists uniquely, is \(T\)-rough, and satisfies \(F_T(x+P_T)=F_T(x)+P_T\). For \(A\le T\), one has exact prefix/nesting relations
\[
 F_T(F_A(x))=F_T(x),\qquad F_A(x)\ge F_T(x).
\]
The entire \(A\)-cleanup is a prefix of the \(T\)-cleanup. This is not a model of independent physical jumps.

Choose \(x\) uniformly from the \(T\)-period on the lattice. For each prime \(p\le T\), let \(p^-\) mean the previous cutoff (identity before 5), and put
\[
 I_p(x)=\mathbf1_{F_p(x)\ne F_{p^-}(x)}.
\]
The variables \(I_p\) are exactly mutually independent Bernoulli with parameters \(2/p\). Indeed the displacement \(x-F_{p^-}(x)\) is known from the residues at primes \(<p\); the new residue of \(x\) mod \(p\) is uniform and independent by CRT. The old endpoint is already \(p^-\)-rough. The new endpoint differs if and only if the old endpoint is hit by \(p\), precisely two allowed residues. This establishes the conditional probability \(2/p\) for *every* revealed history of smaller primes. Importantly, \(I_p=1\) has an actual trajectory interpretation: \(p\) is a new record-high label in the least-factor trajectory up to \(F_T(x)\). Earlier moves already used only smaller primes; after the first \(p\), cleanup of all labels \(\le p\) follows until reaching the next \(p\)-rough endpoint. All later record primes are larger, although nonrecord labels need not be.

**Quantitative consequence.** For the record pin product \(\Pi_T=\prod_{p\le T:I_p=1}p\),
\[
 \mathbf E \sum I_p=2\log\log T+O(1),\qquad
 \mathbf E\log\Pi_T=(2+o(1))\log T.
\]
These follow from the ordinary Mertens and prime harmonic weighted sums. For each fixed \(t>0\),
\[
 \mathbf E\exp(t\log\Pi_T/\log T)
 =\prod_{p\le T}\left[1+\frac2p(p^{t/\log T}-1)\right]
 \le\exp((2+o(1))(e^t-1)),
\]
using \(e^{tu}-1\le(e^t-1)u\) for \(0\le u\le1\). In particular the record pins by themselves satisfy a polynomial-in-\(T\) budget in probability; for cutoff \(T=\exp(L^\beta)\), fixed \(0<\beta<1\), their product is \(X^{o(1)}\) outside an event tending to zero. This is substantially fewer positive pins than counting one for every actual move. It does **not** transfer the independent record law to a slab by itself: the firing position of a record uses the completed smaller cleanup, not just the preceding record labels.

## 2. A forced broad displacement distribution

Let \(M_T(x)\) be the largest label selected anywhere in complete cleanup, zero if no move, and \(D_T=x-F_T(x)\) (physical integer distance, not number of lattice sites). For any \(5\le A<T\),
\[
 \Pr(M_T\le A)=\Pr(F_T=F_A)=\Pr(I_p=0\ \forall A<p\le T)=V_T/V_A. \tag{15}
\]
This is exact, including runs in which a prime is repeatedly selected. Moreover \(D_T\ge M_T-1\) whenever there is a move. Taking \(A=T^\theta\) with fixed \(0<\theta<1\), Mertens yields
\[
 \Pr(D_T>A-1)\ge 1-\theta^2+o(1).
\]
In particular when \(\log A=o(\log T)\) and \(A\to\infty\), almost every complete cleanup from a uniformly translated start exceeds \(A-1\). This rules out replacing the exact periodic map by a map of polylogarithmic-in-\(T\) physical displacement on a positive fraction of uniformly translated starts. The first label \(p>A\), when it exists, has exact law
\[
 \Pr(p\textrm{ is first above }A)=\frac2p\prod_{A<q<p}(1-2/q),\quad A<p\le T.
\]
Consequently \(\mathbf E[D_T-D_{T/2}]\gg T/\log T\): sum the first-above-\(T/2\) probabilities over \((T/2,T]\), where the product is bounded below and each such step has length \(\gg T\). Small observed displacement averages at small wheels need not predict their limiting order.

**Collision-density constraint.** For a gate \(z\) in a fundamental cell let \(m_T(z)\) be its number of preimages in that cell and let \(N_T=P_T/6\). The gate count is exactly \(N_T V_T\). Counting all signed gaps on the lattice and *actual equal endpoints* (not equal endpoint residues in different cells) gives
\[
 \sum_{h\in6\mathbb Z}\Pr(F_T(x+h)=F_T(x))
   = \frac{1}{N_T}\sum_z m_T(z)^2\ \ge\ V_T^{-1}.
\]
Only gaps strictly below \(P_T\) can contribute. This is Cauchy–Schwarz on the genuine fibers; the same count includes the zero gap. For \(T=\exp(L^\beta)\) it forces total gap mass \(\gg L^{2\beta}\). In particular a uniform-in-gap domination treating different residues entering the cleanup as essentially injective is false. It does not supply the *upper* collision-density bound needed for marked starts.

## 3. What a real protected post-window exit must do

There is also a modest, but actual, integer transfer of the large-record requirement. Keep the already proved protected lower-mark windows: \(q\in[X^{3\delta},X^{4\delta}]\) prime with \(q\mid x-1\), \(p(x)\ge X^{3\delta}\), landing \(a=x-d(q)\); window of descent \(R=O(L\log L)\); every actual window label at most \(Z_0=\exp(L^{0.55})\) (the stronger protected bound is fine). Use the least-factor window exit \(E\). Fix a sufficiently small positive constant \(\kappa\) and let \(A=\kappa L\), \(T=\exp(L^{3/5})\), so \(Z_0<T<X^{3\delta}\) eventually. Then on positive-proportion good cuts all but \(o(n)\) of the protected exits have this property:
the periodic \(T\)-cleanup from \(E\) has a label \(>A\). More explicitly the **first** such label is already at most \(T\), before any original boundary stop, and so is a real legal firing. This assertion concerns a necessary extra jump, not the end of a long cleanup reaching a true terminal.

We count the opposite event \(F_A(E)\) is \(T\)-rough on the macroscopic slab, including all origins satisfying these window properties, before any further adaptive selection. The complete exposure through \(A\) fixes a class of \(a\) mod \(P_A\), with \(P_A\le X^{2\kappa}\). In the window there are at most \(M=O_\kappa(1+R/A)=O_\kappa(\log L)\) fires with label \(>A\), since each such step has length at least \(A-1\). Within the exposed class, record these labels and hit signs in order, allowing repeats, and reconstruct all small moves until the next big search or exit. Every consistent successful record determines \(E\), hence \(y=F_A(E)\) and its offset from \(a\) (the latter needs only the exposed low field). The \(M\) high searches impose positive pins and explicit earlier-negative residue sets. The site \(y\le E\) is strictly below every window firing site; it is also different from the marked origin \(x\). These sites are in the slab up to harmless boundary enlargement: \(y\ge E-P_A\), with \(P_A=o(w)\).

In the independent-residue model for primes through \(T\), condition on the rough-mark event and the full successful window transcript, including any repeated positive pins. At each previously unpinned prime \(p>A\), the field is uniform over the residues left by the recorded negatives (and the marked source's exclusions), independently over these primes. If the two forbidden residues at \(y\) do not overlap these other exclusions, the conditional survival factor is at most \(1-2/p\). Where they overlap, use the trivial factor 1. An overlap with any one of the \(M+1\) other sites forces \(p\mid D(D-2)(D+2)\) for its nonzero multiple-of-six difference \(D\) from \(y\). The reciprocal sum of these exceptional primes \(p>A\), for one difference, is at most \(O(L/(A\log A))\), by its nonzero polynomial of height \(O(X^3)\) and prime-factor count. Summed over \(M+1\) sites this is \(O_\kappa(1)\); skipping the at most \(M\) pinned primes also costs just a bounded factor. Thus the conditional probability that \(y\) is \(T\)-rough is
\[
 \ll_\kappa V_T/V_A\ll_\kappa (\log A/\log T)^2
\]
uniformly in every consistent transcript. The probability of the mark roughness through \(T\) is \(V_T\), since its site is the fixed translate \(a+d(q)\). Sum over the disjoint successful transcripts. This proves the upper bound \(O_\kappa((\log A)^2/(\log T)^4)\) in the residue model.

**Transfer details (positive count, not independence on a short slab).** For each mark \(q\), exposed class, and consistent successful record, keep the positive pins. Their distinct product outside \(P_A q\) is \(\le Z_0^M=X^{o(1)}\). Away from pins every remaining negative condition through \(T\) (window, mark, and proposed final gate) excludes at most \(2M+4\) residues per prime. Apply an even Bonferroni upper polynomial of order the next even integer to \(L^{1/10}\), and also a pointwise nonnegative fixed-dimensional upper sieve for the two mark forms at primes \(T<p<X^{c_0}\), with \(c_0<\min(3\delta,1/1000)\) and support \(X^{1/20}\). All conditions are necessary and the product of these pointwise majorants remains an upper bound. The latter factor has CRT mean \(O((\log T/L)^2)\). In the former, the conditional product-model remainder is bounded by \(\mu^{r+1}/(r+1)!\), \(\mu=O_\kappa((\log L)^2)\) and \(r\asymp L^{1/10}\). This is \(\exp(-\Omega(L^{1/10}\log L))\).

When summing remainders it is important not to multiply by the **unweighted** number of possible window transcripts. In the main term their positive pins have reciprocal weights. Counting equality patterns, ranks, signs and window lengths costs \(\exp(O_\kappa(M\log(M+2)))\); summing each distinct positive pin costs \(\sum_{A<p\le Z_0}1/p=O(\log L)\). Thus the total weighted multiplier is only \(\exp(O_\kappa(\log L\log\log L))\). The low exposed classes are averaged with their correct CRT weights. The model remainder therefore stays negligible uniformly in \(q\). For the absolute CRT rounding alone, the number of exposed classes is \(\le X^{2\kappa}\), number of raw transcripts \(\le(2Z_0+2)^{M+1}=X^{o(1)}\), and the sum of absolute Bonferroni coefficients times residue multiplicities is \(\le(1+(2M+4)T)^{r+1}=X^{o(1)}\). The final two-form upper-sieve squared-weight expansion costs at most \(X^{1/10}(1+L)^{O(1)}\). Thus even rounding at unit cost for each \(q\) gives total \(O(X^{2\kappa+1/10+4\delta+o(1)})=o(X/L^C)\) for every fixed \(C\), by small fixed \(\kappa,\delta\). There are no high pins between \(T\) and the end of the residual sieve: \(q\ge X^{3\delta}\). This justifies separately the main terms and all rounding.

After summing \(q\) with \(\sum 1/q=O_\delta(1)\), the actual bad-exit count is
\[
 \ll_{\kappa,\delta} \frac{X}{L^2}
              \left(\frac{\log A}{\log T}\right)^2 + o(X/L^2) = o(X/L^2).
\]
Every such origin contributes to \(O(w)\) cuts; by averaging this is \(o(w/L^2)=o(n)\) on a positive proportion of the original good cuts after a slowly increasing Markov multiplier. If \(y=F_A(E)\) is not \(T\)-rough, the actual least policy from \(E\) executes precisely the low prefix to \(y\) (all are still above \(J+w+1\) because \(E>J+(2-o(1))w\) and \(P_A=o(w)\)), then fires its next least label in \((A,T]\). This proves the claim without presuming the whole \(T\)-cleanup is contained in the slab.

## 4. Remaining obstruction and the finite check

The exact record law bounds the **record** pin count and product, not every nonrecord fire. For example on the true 7-cutoff wheel,
\[
 90\xrightarrow{7}84\xrightarrow{5}78\xrightarrow{7}72
\]
has one record prime 7 and a subsequent firing of that same prime. Changing a whole 7-period by translation realizes this arithmetically on arbitrarily large sites. The 5 hit after the first 7 is also not a record. More generally, the first next large record cannot be located from only the pin at the previous one: the lower-prime cleanup between them is genuine, and after selecting a prime the same residue can recirculate. Hence a short CRT transcript consisting of record primes alone is not an exact description of the physical path.

The complete-period C++ check `cleanup.cpp` computes the endpoint and top-cutoff fire count for each lattice residue of the wheels through 5,7,11,13,17,19,23. Its assertion verifies for every residue that \(F_p\ne F_{p^-}\) iff the previous endpoint actually hits \(p\), and the count is exactly \(2N_p/p\). See `cleanup-results.txt`. At 23 there are \(37,182,145\) lattice residues and \(7,952,175\) gates. Of the \(3,233,230\) residues with top record 23, \(155,761\) actually fire 23 at least twice. The mean displacement is \(4.12681\) lattice sites, but (15) and its mean implication show why this small-wheel value cannot justify a polylogarithmic mean asymptotic. The mean squared fiber mass is \(8.38745\) per lattice site, against the unavoidable uniform-fiber lower bound \(4.67572\). These finite data neither give an upper collision-density bound for large \(T\), nor certify the original twin-prime target.

The original question requiring large \(T\) (e.g. subexponential in \(L\)) and gap estimates at actual marked exits is not resolved by exposing the \(T\)-period: \(P_T\) is exponentially large in \(T\). Although the record pins themselves have affordable product in the full-period model, the missing arithmetic input is a transfer of the *conditional cleanup map* or a tail/energy upper bound excluding costly nonrecord histories. The exact displacement distribution makes a uniformly small-displacement replacement invalid in that model. No conclusion on the full three-root late-contact error or on infinitely many twin primes follows.

## 5. From the record law to real **marked launch landings** at an affordable cutoff

The independent record law does transfer in a precise smaller range, without assuming uniform distribution of an adaptively screened cohort. This additional argument was supplied by the lead. Set \(B=\kappa L\), with fixed sufficiently small \(\kappa\ll\delta\), and use a designated lower mark \(q\in[X^{3\delta},X^{4\delta}]\), landing \(a=x-d(q)\), original source \(p(x)\ge X^{3\delta}\). Let \(\mathcal E\) be **any** set of lattice residue classes mod \(P_B\), of uniform probability \(\varepsilon\). The number, on a macroscopic slab, of such marked pairs with \(a\bmod P_B\in\mathcal E\) is
\[
 O_{\kappa,\delta}(X\sqrt\varepsilon/L^2)+O(X^{1/10+2\kappa+4\delta+o(1)}). \tag{16}
\]
It suffices to count single lower marks, dropping the second mark entirely for this upper bound; every selected two-mark protected origin is included. This avoids assuming that the screen selecting such origins preserves a uniform arithmetic distribution.

For fixed \(q\) and class of \(x\) mod \(P_B\) avoiding \(\pm1\) at every \(5\le p\le B\), pin \(q\mid x-1\). The progression length is \(\asymp X/(q P_B)\). Sieve the mark forms \(x\pm1\) at primes \(B<p<X^{c_0}\) for small fixed \(c_0<\min(3\delta,1/1000)\). The usual two-form upper-sieve weight supported through \(X^{1/20}\) gives the bound \(O(X/(qP_B)(\log B/L)^2)+O(X^{1/10}(1+L)^{O(1)})\). These are the same explicit Selberg weights as in the earlier notes. Summing the rounding over all \(q\) and low classes yields exactly the second term in (16), negligible compared to \(X/L^C\) for every fixed \(C\). Group the weighted main term by the unit residue class of \(q\) modulo \(P_B\). Uniform Brun–Titchmarsh plus partial summation over the fixed polynomial band gives
\[
 \sum_{X^{3\delta}\le q\le X^{4\delta},\ q\equiv c\pmod{P_B}}1/q
   \ll_\delta 1/\varphi(P_B),
\]
uniformly in unit \(c\), since \(P_B\le X^{2\kappa}\ll X^{3\delta}\). Thus one may dominate the weighted main sum using independent uniform unit residues of \(q\) and uniform residues of \(x\) satisfying the small-source avoidance.

The law of the landing under these uniform CRT residues has bounded \(L^2\) density relative to uniform lattice residues. Fix the sign \(e=e(q)\), i.e. a choice of the unit class modulo 6. At each \(5\le p\le B\), \(x\) is uniform excluding \(\pm1\), and \(q\) is uniform on nonzero classes. The law of \(a=x-q+e\pmod p\) has density
\[
 W_p(a)=\frac{p[p-3+\mathbf1_{a-e\in\{-1,1\}}]}{(p-2)(p-1)}
 =\begin{cases}
 1+1/(p-1)&a-e=\pm1,\\
 1-2/((p-2)(p-1))&\text{otherwise}.
 \end{cases}
\]
The two exceptional classes are distinct. In particular \(\mathbf E W_p=1\) and \(\mathbf E W_p^2=1+O(p^{-3})\). The independent CRT product has bounded \(L^2\) norm, uniformly in \(B\) and the chosen sign. Hence the weighted fraction of bad landing classes is at most \(C\sqrt\varepsilon\) by Cauchy–Schwarz. The number of permitted source classes divided by \(P_B\) is \(V_B/6\); its factor cancels \((\log B)^2\) in the main sieve estimate. Summing the two signs proves (16).

In the uniform \(B\)-period the variance of the independent record count is \(\le 2\log\log B+O(1)\), so Chebyshev yields \(\sum I_p=(2+o(1))\log\log B\) outside a set of probability tending to zero (choose, for example, a relative tolerance \((\log\log B)^{-1/4}\)). The same holds for the actual least-factor prefix from **each marked landing** through its first \(B\)-rough site, except for \(o(n)\) protected roots on positive-proportion good cuts, by (16) and the usual cut averaging. All these prefixes are genuine, with displacement \(<P_B=o(w)\), above the boundary and using only labels \(\le B<w\). At its endpoint a true terminal, if encountered, may of course end the original path. The statement is also valid for any other high-probability record observable in the uniform period, such as \(\log\Pi_B\le\log B\cdot K(B)\) for any \(K(B)\to\infty\). It applies at the **launch landing**, not at arbitrary later adaptive post-window exits. Section 3 establishes a different and more limited conclusion for those exits. For \(B\gg L\), this full-period real-integer transfer no longer has the required progression and rounding room.

**Arbitrarily high omitted-prime counterexample to record-only reconstruction.** The insufficiency of the short record transcript is not restricted to repeated top labels on the first few wheels. For any specified exposure threshold \(A\), choose any prime \(q>\max(A,5)\) and by Bertrand a prime \(q<p<2q\). Set the cleanup cutoff at \(p\). Since \(d(p)\) is a multiple of 6 of size less than \(6q\), it is nonzero mod \(q\). Prescribe \(x\equiv-e(p)\pmod p\) so that its first \(p\)-landing \(y=x-d(p)\) is zero mod \(p\). At every other prime \(5\le\ell<p\) except \(q\), choose an identical class for the two examples with both \(x,y\) avoiding \(\pm1\): at most four forbidden classes and \(\ell\ge5\) leave a choice. At \(q\), choose in the first example a class with both \(x,y\) avoiding \(\pm1\); in the second choose \(x\bmod q\) from \(d(p)\pm1\) outside \(\{\pm1\}\). Such a class exists because \(q\nmid d(p)\) and an odd prime has no nonzero translation preserving the two-element subset \(\{\pm1\}\). CRT with \(6\mid x\) realizes both examples, and positive periodic translates make the first two sites arbitrarily large. Their first move is the same signed prime \(p\); their full record sequence at cutoff \(p\) is precisely that letter. Their small exposed residues (indeed all residues except the omitted prime \(q\)) and positive record pin in mod \(p\) agree. Nevertheless the first example stops at \(y\), and the second is forced to use prime \(q\) at \(y\), so the total physical displacement of its cleanup is greater by at least \(d(q)\). This gives a literal counterexample to reconstructing displacement from the initial low field and the recorded large-prime pins alone. It is not a lower bound on the probability of this exact construction under the marked cohort.

Small example at cutoff 11: \(318\to306\to300\to294\to288\to282\) with labels \((11,5,7,5,7)\), and \(648\to636\to630\) with labels \((11,5)\). Both initial sites are 18 mod 30 and \(-1\) mod 11, and in both cases the only record is prime 11 with hit sign \(-1\). The 7-field differs and changes the displacement from 36 to 18.

**Refined subsequent record scale in §3.** The fixed exponent \(T=\exp(L^{3/5})\) was only a convenient upper range for all transcripts. For any \(A<T\le\exp(L^{3/5})\), set \(T_0=\max(T,Z_0)\), put the original mark roughness through \(T_0\) in the intermediate model, and require the post-low-cleanup gate to be rough through \(T\) only. All window tests are still within \(T_0\). The overlap argument costs the same bounded factor and gives probability \(\ll V_{T_0}(\log A/\log T)^2\). The residual sieve at the mark above \(T_0\) gives \(O((\log T_0/L)^2)\), restoring exactly the same bad-slab bound, including the rounding as before. Consequently if \(g(L)\to\infty\) arbitrarily slowly, with \(A^{g(L)}\le\exp(L^{3/5})\), for all but \(o(n)\) protected exits on appropriate good cuts the first label above \(A=\kappa L\) is at most \(A^{g(L)}\). There is no cap on the number of low actual moves before it. If \(T=A^C\) for a fixed \(C>1\) instead, the averaged proportion of failures is bounded by \(O_{\kappa,\delta}(C^{-2})\) (not an error tending to zero for fixed \(C\)). This controls the next-record label scale relative to \(A\) in actual protected histories, not a long sequence of such records.
