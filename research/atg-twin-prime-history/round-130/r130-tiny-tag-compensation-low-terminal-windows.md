# The exact tiny-tag compensation also survives every low-terminal residue window

This is a same-measure refinement of the R126 exact two-tag signed variation, for the literal R124 coefficients \(W'\) and \(W''\). There is no new correction and no new positive prime-root source. It retains every original tagged-cell restriction, and disintegrates those signed cells further by the actual small terminal labels of the nearby integers. It is useful on the primary arithmetic scale \(H=\Pi_2 x/\log x\). The only conditional statement concerning the eventual Collatz predicate is expressly separated.

Put \(L=\log x,\ H_0=\log L,\ \delta=1/3650,\ \alpha=36\delta,\ \zeta=.00035\), and take \(Y=H_0\). Let
\[
 Q=\prod_{\substack{t\in\mathcal L\\t\le Y}}t
\]
using all the actual existing lower terminal labels at these heights (empty product 1). The classical twin upper and partial summation yield \(\log Q\ll Y/\log(2Y)\), so \(Q=L^{o(1)}\). In particular all its primes are below \(x^\delta\) and \(x^{.01}\). Take the two unchanged orientations \((m,y)=(n,n+2),(n+2,n)\), set \(y=m+\iota,\ \iota=\pm2\), and let \(\mathcal D\) be the R124 squarefree parent rough above \(x^\delta\). The partner always has \(P^-(y)>x^{.01}\) on its nonzero \(P\) or \(A\) support. Hence only the residues
\[
             \mathcal A_\iota=\{a\bmod Q:(a(a+\iota),Q)=1\}
\]
can occur on the rough actual rows. There are exactly \(\prod_{t\mid Q}(t-2)\) such classes. Write \(d_Q=1/\prod_{t\mid Q}(t-2)\); this is the correct normalized admissible-class factor for these **two-rough-coordinate** tests, rather than \(1/\varphi(Q)\).

For an exact unordered pair \(r<s\) of actual parent labels in \((x^\delta,x^\zeta]\), let
\[
 Z_{\iota,a}^{(*)}(r,s)=
  \sum_{\substack{\mathcal D,\ m\equiv a\bmod Q\\
          \{p\mid m:x^\delta<p\le x^\zeta\}=\{r,s\}}}W^{(*)}(m,y)
\]
where \(W^{(*)}=W'\) or \(W''\). These are all original degrees, not separate unweighted observations. We prove
\[
 \limsup_x H^{-1}\sum_{\iota,a\in\mathcal A_\iota}\sum_{r<s}
 |Z_{\iota,a}^{(')}(r,s)|<1.091\cdot10^{-6},
 \quad
 \limsup_x H^{-1}\sum_{\iota,a\in\mathcal A_\iota}\sum_{r<s}
 |Z_{\iota,a}^{('')}(r,s)|<.009941.                        \tag{1}
\]
The notation \(( ' ),( '' )\) here denotes the original single- and triple-corrected summands, respectively. The constants are exactly the earlier R126 bounds, not an additional expense or reduction. This is a genuinely finer absolute signed variation estimate: it includes **every admissible residue of the entire low terminal modulus** jointly with the exact two pin labels. No per-residue lower for a selected true prime cohort is assumed.

## 1. The same short-divisibility identities on admissible classes

The needed analytic input is the ordinary product BV up to any strict sub-half level from R121 short-divisors.md §3, with fixed divisor weights and uniform reduced classes/subintervals. We show that the original short-divisibility estimate
\[
 \sum_{\substack{1<b\le x^\alpha\\b\ {\rm odd\ squarefree}}}
 \left|\sum_{b\mid m}W^{(*)}(m,y)\right|\ll_N xL^{-N}
\]
also holds on \(m\equiv a\bmod Q\), uniformly and summed over the at most \(Q\) admissible classes and both orientations:
\[
 \sum_{\iota,a\in\mathcal A_\iota}
 \sum_{\substack{1<b\le x^\alpha\\b\ {\rm odd\ squarefree}}}
 \left|\sum_{\substack{b\mid m\\m\equiv a\bmod Q}}W^{(*)}(m,y)\right|
                      \ll_N xL^{-N}.                        \tag{2}
\]
As in the original proof, this is before the \(\mathcal D\) mask. It does not assert such an estimate at \(b=1\) for the raw \(B(A-P)\) term.

Indeed a nontrivial \(b\) sharing a factor with \(Q\) is impossible on such \(a\). Every divisor variable of \(m\) is coprime to \(Q\); in particular each old odd divisibility modulus \(D\) for \(m\) in the proof is coprime to \(Q\). The CRT gives one reduced residue for the actual partner modulo \(QD\): it is \(\iota\bmod D\) and \(a+\iota\bmod Q\). All exponents in the R121/R122/R123/R124 short-divisor proofs have fixed slack (the smallest gap used at \(36\delta\) is \(1/7300\)); appending \(Q=L^{o(1)}\) keeps the level strictly below a half. The representation multiplicities are unchanged for the odd part \(D\), and the sum over \(a\) costs at most \(Q\). The usual ordinary BV estimates are at maximum reduced residue and arbitrary-log accuracy, so allow this factor. The reference unit-overlap error is unchanged; no partner \(y\) on this support has a prime divisor in \(Q\).

For completeness consider the principal cancellation in each constituent:

* For \(B(A-P)\) the original R121 use of the Vaughan elementary short expression at \(b>1\) remains valid: such a \(b\) contains a prime below \(x^v\), and the prime-power and sole-big-factor exceptions have the same power-small raw costs, even after class restriction. In the \(T_1\) contribution split the squarefree divisor as \(d=e f\), \(e\mid b\), \((f,bQ)=1\). Appending \(Q\) adds the fixed factor \(1/\varphi(Q)\) to the principal weights. The log-derivative main for \(\mu(f)/\varphi(f)\) now has the Euler-factor multiplier for the primes of \(bQ\); crucially it is still independent of \(e\) at the large endpoints \(x^{.48}/e\). Thus the same \(\sum_{e\mid b}\mu(e)=0\) cancels it. The \(T_2\) contribution similarly has the ordinary zero harmonic main after deleting the primes of \(bQ\) and the marked prime power's base, with the same reciprocal extra factor at repeated prime overlaps. No residue dependent constant is left.
* For \(Z,Y,X\), the tag products in the R122/R123/R124 proofs are coprime to \(Q\) (their labels exceed \(x^\delta\)). The same split \(d=e f\), with \(e\) supported on the primes of the auxiliary \(b\) and tag product, now requires \(f\) also coprime to \(Q\). The reciprocal principal factor has the additional \(1/\varphi(Q)\). If \(e\mid b\) the old strictly positive exponent gap remains; otherwise the old extra reciprocal of a genuine tag prime \(>x^\delta\) gives power saving, as in the original overlap proof. The zero harmonic main proves cancellation as before, including at \(b=1\) for these marked corrections.

The uniform harmonic estimates after deleting the extra \(Q\)-primes used in both steps follow by the same Euler inverse convolution as R121 §4/R122 §2. The extra prime set has product \(L^{o(1)}\), and the moment bound at order \(1/5\) is still \(\exp(o(L))\) uniformly for the combined excluded primes of \(b\), \(Q\), and the tag product. Hence the small convolution range uses the ordinary arbitrary-log Möbius estimates at a fixed polynomial endpoint and the large convolution tail is power-small up to \(\exp(o(L))\). The log derivative main for \(T_1\) is simply the product of these deleted local factors times the old constant, independent of \(e\). This proves (2). No well-factorable switched product distribution with an arbitrary added residue is required: only ordinary BV with maximum reduced classes is used in (2).

## 2. The positive error scales by the exact admissible-class factor

Use the same product bands \(\gamma_i=\zeta16^{-i},\theta_i=\gamma_i/16,B_i=26+4i\) of R126. At a class \(a\in\mathcal A_\iota\), no selected band label dividing \(m\) belongs to \(Q\). In the positive sieve proof of the product-cut error, write \(m=D_0 u\) for the original selected product with auxiliary hyperbola divisor. If \(D_0\) shares a factor with \(Q\), there is no contribution. Otherwise \(m\equiv a\bmod Q\) prescribes exactly one reduced class of \(u\) modulo \(Q\); the opposite \(y=m+\iota\) is also reduced.

The original two-roughness square sieve on \(u\) now omits its local tests at all primes dividing \(Q\). At any such prime at most two forbidden roots had been present. The principal interval length is reduced by \(1/Q\), while removing those primes can increase the numerator of the sieve main bound by at most the product of \(1/(1-2/t)\) over \(t\mid Q\). Together these yield precisely the upper multiplier \(d_Q\). The original Markov bound for the truncated square-sieve harmonic denominator cannot worsen on removing primes; the expected log size of the free sieve divisor only decreases. At every fixed band, all primes in \(Q\) are eventually below both roughness cutoffs, so the same limiting .38 coefficient applies with the factor \(d_Q\), uniformly in admissible \(a\).

This scaling also works for the varying-band absolute majorant. The square expansion rounding error is unchanged per class; dividing by the original interval length now costs at most \(Q=L^{o(1)}\). The old bound \(D_0\le x^{.52}\), sieve length \(R_0=x^{.07}\) and \(R_0^6=x^{.42}\) have ample strict slack, so rounding is still uniformly negligible (also relative to the scaled main upper). The old possible extra \(D_0/\varphi(D_0)\), the rough hyperbola harmonic bound and the factorial summable band majorant stay valid after taking out \(d_Q\). This proves that the whole R126 positive product-cut error, restricted to one admissible class, is bounded by its old coefficient times \(d_Q\), with an \(o(1)\) in the limiting scalar uniform over these classes. Equivalently one may sum the scaled main and the positive varying-band majorant directly over all classes: the number of admissible classes is exactly \(1/d_Q\). There is no multiplication of independent terminal probabilities at the level of rows.

## 3. Joint cell variation and compensation

Choose arbitrary bounded real weights \(w_{\iota,a}(r,s)\) for unordered exact tiny-label pairs, separately in each actual admissible class and orientation. As in the R126 exact cell-variation proof, the top-band polynomial for an exact two-high-label pattern with those weights has coefficient at subset \(u\)
\[
             \mu(u)\sum_{\{r,s\}\subset u,\ r,s\ {\rm high}}
                          w_{\iota,a}(r,s).
\]
Its constant coefficient is zero. Pairing the remaining labels with one toggled prime at fixed \(r,s\) gives the same product-cut boundary error counted at most \(\binom{34}2=561\) times, and only once (the lower bands are the original ones). The monomial support remains below \(x^{36\delta}\). Apply (2) in each class with these bounded coefficients, and the preceding admissible-class scaled positive error bound. On summing classes the factor \(d_Q\) cancels exactly. Squareful parents after the rough mask have the same negligible global error as previously. Uniformity in the arbitrary cell weights then allows choosing the sign of every actual cell sum, proving (1) with the original coefficients \( (561/35)\cdot6.80\cdot10^{-8}\) and its already computed \(W''\) scaling by \(242962465351/26641351\). These are strict \(<1.091\cdot10^{-6}\) and \(<.009941\), respectively.

Retain exactly the favorable tiny-two-pin family \(C_{\rm tiny}\) of R126/R129: its two labels lie in this band and its other factors all exceed \(x^{.245}\). Its actual \(W''\le0\) pointwise and its total negative mass is \(>.071H\), as proved on the genuine rows in R126. For each joint cell define
\[
 c_{\iota,a,r,s}=-\sum_{C_{\rm tiny}\cap{\rm cell}}W''\ge0,
 \qquad d_{\iota,a,r,s}=\sum_{{\rm cell}\setminus C_{\rm tiny}}W''.
\]
Equation (1) says precisely
\[
         \limsup_x H^{-1}\sum_{\iota,a,r,s}|d_{\iota,a,r,s}
                            -c_{\iota,a,r,s}|<.009941.       \tag{3}
\]
This refines the actual same-label compensation: corrections match to small absolute error within the **same low-terminal residue class**, not merely after summing those classes. One may condition any choice of cells on any predetermined bounded set of observations of the small actual divisors of finitely many neighboring affine forms of the start (all determined by the residue modulo \(Q\)), with the same absolute estimate. The global \(>.071H\) credit is not assumed to occur uniformly on each residue or each exact pair; no new conditional BFI prime lower or arbitrary-residue Wu extension is used. In particular a selection carrying a known \(c\)-mass has compensating signed \(d\)-mass to error at most \(.009941H+o(H)\). Positive and negative masses are never subtracted twice.

## 4. Relation to the real \(S\)-window and the remaining eventual factor

The R130 S-window terminal-tail estimate applies to the whole nonzero squarefree rough summand for this compensation as well: the number of distinct prime factors on \(\mathcal D\) is at most the fixed 3650. The proof at literal endpoints uses a second free prime factor whenever the parent is composite; if the parent is prime, \(W',W''\) vanish on this slab (no eligible singleton, pair or triple and \(B=0\)). At general fixed offsets the proof uses only the two genuine roughness supports, and multiplying by the bounded-degree constant is still a fixed constant even with this upper degree. Thus restriction to the actual tiny cells, with their original coefficients, makes the total absolute high-label short-window error \(o(H)\).

Consequently **if ordinary Collatz is true**, all the truncated short-window \(S\)-bits are exactly the corresponding small-label divisor observations (the eventual factor is then 1 at all our positive inputs). It follows from (3) that a selection of exact tiny cells by these fixed short-window bits retains matched same-cell complement to the stated small error, and the remaining high terminal tail does not change this conclusion on the natural signed scale. This is a conditional no-extra-credit statement for the specified actual observation scheme, not a derivation of an implication between the conjectures.

Without that assumption, \(S_{\le Y}\) still contains the actual \(B\) factors at the shifted coordinates; they are not determined by \(a\bmod Q\). These signed conditional correlations on the genuine rare rows are still unproved, and neither the unweighted fingerprint decorrelation nor the finite-clock itinerary construction supplies them. In particular (3) is not a bound for selection by the unknown full eventual basin in a cell. Likewise it does not evaluate the other outside profiles at all, or the whole \(R-Q_{AA}\) comparison. This paper uses the original ordinary AP estimates and product-cut proof, with the explicit modular scaling above. No new Lean or twin-prime proof is claimed.
