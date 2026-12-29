# R90: patternwise dirty-transfer contraction and the original full-profile log-log-square rough-neighbor range

This note removes the principal shared-slot cost obstruction of R86. The original absolute memory-edge estimate charges the probe count and the supremum of the comparison coefficients to **all** dirty transfers, then uses the small-group omission count to suppress them. That is unnecessarily expensive for nonraw comparisons: every such pattern has a genuinely independent free auxiliary *big prime* in its displacement, which gives an exponential congruence saving whenever a pending particle is promoted. The raw pattern has no such auxiliary prime, but its unshared-slot count is fixed and its coefficient is one, so its dirty cost is independent of the comparison/probe parameters. Splitting these two cases permits polynomial rather than exponential growth of the auxiliary shared-list size.

We prove this as a norm estimate for the actual source memory operations, including their adjoints, and then re-check all moving-parameter margins. Combined with R86 and R87's same actual prime-slot proof and extraction bookkeeping, it upgrades the explicit relative single-mask and genuine second-neighbor roughness range to \(\exp(c(\log\log x)^2)\) under external Dirichlet GRH and the original #011 analytic/sieve inputs. It does not give a positive-power cutoff or twin-prime infinitude.

Primary source fixed commit 0364b3e06d1c3b91010358658966a9ae79491f15: OpenAI/math September 24 Weighted Dilation Graphs, companion §02 (physical operator, memory graph, weighted Schur, rare transfer and restoring distinct births) and §03 (ideal comparison family); September 17 #011 §03, §05, §07. In particular the exact source rules reviewed are companion §02 lines 84--108, 435--566 (memory row), 636--751 (adjoint identities), 759--805 (absolute memory bound), 830--896 (rare transfer), 899--1038 (clean norm and order), 1047--1252 (distinctness ranks). R86/R87 established the first moving-probe extension and original-carrier transfer with the external GRH input. We replace their specific J-growth choice, not any original endpoint/profile assumption.

## 1. A new uniform patternwise rare-transfer bound

Use the original notation: in each group there are \(J+\ell\) ordered active slots, ell fixed, J auxiliary shared-list parameter, and a pattern has \(t_g=\ell+|C_g|\) unshared slots. Big groups have primes in
\[
                   y_b=\exp(L^{c_g})\ \le p\le\
                   z_b=\exp(L^{d_g}),\qquad 0<c_g<d_g<0.47.
\]
Set \(H=\log L=\log\log x\). For every big group \(V_g=\sum_{p\in\mathcal P_g}1/p\) lies in fixed positive bounds. Its auxiliary free-label law is the source reciprocal probability \(1/(pV_g)\), independent of the active source state and of the other free draws. The signed ideal comparison family of the source has one raw pattern (all C_g empty, coefficient 1) and every nonraw pattern frees a nonempty subset in each of its two probe blocks, hence has at least one free auxiliary big-prime draw. Kernel coefficients K_nu can depend on all the indicated actual source/target/free labels; in this section we use their absolute sup as in the source weighted Schur estimate, not a fictitious independence of K_nu from the draw.

The memory state has pending indexed particles \((p,r)\) with \(p\) in a big group and residue \(r\bmod p\). Its size is capped by \(B=\lceil L^2\rceil\) exactly as in the original proof. The original edge step is \(\Delta=\sigma K D\), \(\sigma\in\{1,-1\}\), where \(D\) is the product of all its shared labels and independent auxiliary free draws. Here K denotes the integer shift, with no group prime dividing K (in our moving ranges \(|K|\) is smaller than all group primes). The old pending particles can be promoted only if their translated residue is zero and \(p\nmid D\). Newly stored particles are prohibited from immediate promotion, exactly as in the source. A store or promotion makes the step dirty. We count indexed particles, including possible numerical coincidences before global birth distinctness is restored. This matches precisely the state space of the source memory argument.

### 1a. Nonraw dirty patterns

The following elementary estimate is uniform in every reduced or nonreduced residue a modulo a big pending prime p and every big group:
\[
 \Pr_{q\sim\mu_g}(q\equiv a\pmod p)
   \le v_-^{-1}\sum_{\substack{y_b\le n\le z_b\\n\equiv a\ (p)}}\frac1n
   \ll \frac1{y_b}+\frac{1+\log(z_b/y_b)}p
   \ll L^{d_g}\exp(-L^{c_g}).                                \tag{1}
\]
The elementary progression bound follows by separating its first integer and integrating the decreasing function \(1/n\) along the subsequent step-p points. It handles intervals below p, between p and larger heights, and the case q=p. Disjoint groups or a sparse prime interval can only reduce the original probability. No character estimate or distribution of primes to moduli as large as these group primes is required.

Fix the source memory and active state, a nonraw pattern, the source permutations/omission choices, and all but one of its free auxiliary labels. Choose that remaining free slot by any deterministic rule depending only on the pattern (e.g. its first canonical free slot); it is a genuine independent draw before any target particle-selection operation. Write \(D=D_0 q\). For one old pending particle \((p,r)\), any allowable promotion across the step implies
\[
           r+\sigma K D_0q\equiv0\pmod p,\qquad p\nmid D .
                                                               \tag{2}
\]
If \(p\mid D_0\) no allowable promotion of this particle is possible. Otherwise \(K D_0\) is a unit modulo p, and (2) determines a unique residue class for the sole free q. If that class is zero, allowable promotion is again impossible, but (1) remains an upper. The same reasoning holds if the fixed auxiliary labels repeat each other or q has the same numerical value as another label: q is still an independent reciprocal draw, and the actual ban or unit condition can only reduce the event. In particular p can belong to the same group as q; we have not assumed otherwise.

The source memory row operation first fixes the actual displacement, then tests old pending promotions and fills the remaining unshared slots by fresh active integrations. Thus the event just described is necessary for any local choice with a promotion. No ghost birth or freshly stored particle is used to increase the old pending set in (2). There are at most B old pending indices at that local operation. By a union bound and (1), the total auxiliary probability for any promotion, conditionally on all the other data, is
\[
                          \ll B L^{d_g}e^{-L^{c_g}}.            \tag{3}
\]
This is a bound on the original independent free draws. It does not assert that the law conditioned on K_nu or on a promotion is reciprocal. Instead, for each fixed q the remaining absolute weighted row cost is bounded by the **same** source Schur proof with \(\sup|K_\nu|\) in place of its value. The exact factorial memory measure, promotion counts, stores, damping and all fresh-target integrations are still included there. Hence multiplying that uniform row bound by (3) and summing patterns is legitimate. Write \(L^{C_a}\) for the original absolute memory-edge weighted Schur bound, with \(C_a=O(m\log(m+2)+C_1+1)\) as checked explicitly in R86 (m is the probe count, C_1 the ideal pattern supremum exponent). The row sum for nonraw terms with a promotion is at most \(L^{C_a}B L^{d_g}e^{-L^{c_g}}\), while its column sum is at most the original \(L^{C_a}\). Weighted Schur gives their norm
\[
                          \ll L^{C_a+(d_g+2)/2}
                                      e^{-L^{c_g}/2}.          \tag{4}
\]

For the nonraw terms with a store and no promotion use the **actual adjoint** of that positive kernel. The source joint-measure/factorial reversal identity keeps the shared labels and the auxiliary free product unchanged upon reversal. Each auxiliary free label still has its original independent reciprocal integration in the reversed row action; it is neither a fresh active birth nor a ghost birth. Reversal exchanges store and promotion indices, and the extra transfer normalization \(V_g^{b-a}\) is already included in the uniform column/row costs of the source absolute memory lemma. Thus conditioning on the reversed source state and on all but the chosen auxiliary slot is legitimate exactly as above. A stored particle becomes an old pending retrieval in the reversed step and the test \(p\nmid D\) is unchanged. The reversed action with a promotion therefore has the improvement (3); going back gives the improved column bound for the original store term and (4) again.

Adding the two cases establishes
\[
                 \|\mathcal E_{\rm dirty,nonraw}\|
                   \ll L^{C_a+O(1)}e^{-L^{c_g}/2}.             \tag{5}
\]
This proof is in the actual memory space with its original symmetrizations. The permutations are probability averages; freezing them does not charge a factorial. Distinctness of births has not yet been restored, exactly as in the source dirty estimate; multiple old indices of the same prime were safely counted by B. Later local multipliers on affected births may be treated by the original absolute bounds in the distinctness-rank argument. They are not needed to improve (5). No conditional comparison-kernel norm or cancellation of signs was assumed to prove (5).

### 1b. Raw dirty pattern has a genuinely fixed cost

The unique raw pattern has \(C_g=\varnothing\), so every unshared slot count is the original fixed ell and its coefficient is exactly one (with harmless unit phases). Applying the *same explicit* proof of the absolute memory lemma to that pattern alone gives a constant exponent \(C_{a,\mathrm{raw}}\) depending only on the fixed original group, mark and damping data, **independent of m, C_1 and J**. Its promotion factorial is bounded with a<=ell fixed, per-group transfer slot count <=4^ell, and free-pattern supremum summation is one. There are no free auxiliary draws in this case.

Use the original small-group omission argument for this raw dirty term alone. The \(\binom{J+\ell}{\ell}^{|\mathcal S|}\) omitted small-label products are distinct positive integers, each with log at most \(O(\ell H L^b)\), hence smaller than every big pending p. With the fixed other data a particular eligible promotion allows at most one such omitted product; the source symmetrization draws them uniformly. The union over B old pending indices and reversal for stores give exactly the original Schur proof but with the raw-only fixed cost:
\[
       \|\mathcal E_{\rm dirty,raw}\|
          \ll L^{C_{a,\mathrm{raw}}}
                 \left(\frac{B}{\binom{J+\ell}{\ell}^{|\mathcal S|}}\right)^{1/2}.
                                                               \tag{6}
\]
We did not attempt to reduce the potentially factorial promotion count for large t; it is only charged to the comparison terms, where (5) dominates it.

Combining (5) and (6) is the key new estimate:
\[
 \boxed{\displaystyle
       \|\mathcal E_{\rm dirty}\|\ll
        L^{C_{a,\mathrm{raw}}}
             \left(B/\binom{J+\ell}{\ell}^{|\mathcal S|}\right)^{1/2}
       +L^{C_a+O(1)}e^{-L^{c_g}/2}. }                         \tag{7}
\]
It improves the actual source rare-transfer bound exactly because that bound used small omissions to pay the absolute cost of *all* comparisons. The improved suppression of nonraw dirty terms is a positive congruence estimate with one real independent auxiliary draw. No signed cancellation of the dirty group kernels, no replacement of auxiliary measures by an abstract uniform law, and no projected row-labelled positive trace estimate are required.

## 2. Revised explicit moving parameters

Choose a sufficiently small fixed \(\omega>0\) satisfying, for example,
\[
       3\omega+0.52+d_g<1,\qquad 3\omega<a,\qquad 2\omega<c_g .
                                                               \tag{8}
\]
All constants a,c_g,d_g are the original fixed group exponents. These inequalities are possible because \(a,c_g>0,d_g<0.47\). Define
\[
           m=\lceil L^\omega\rceil,\qquad
           P=(m+1)\log(m+2)=L^{\omega+o(1)},\qquad
           J=\lceil m^3\rceil .
\]
We use P as the moving parameter-control exponent of R86, rather than its older \(T^{\delta+o(1)}\) choice. The group count, reciprocal constants, original marked ell and endpoint profiles are unchanged. Only the **internal auxiliary** counts m,J move. In particular J no longer needs to be exponential in m log m.

The ideal construction is the same exact one as audited in R86. Its \(\theta_m\le 2\ell^\ell m^{-\ell}\) full-component bound, with at least \(c_0H/3\) groups per block, permits
\[
                 E_{\rm id}=(c_0\ell/12)\log m
                               =(c_0\ell\omega/12)H+O(1).
\]
The other ideal costs are now bounded by \(L^{O(P)}\) for allowed initial Mellin/character exponents \(O(P)\). The reason is the same explicit parameter inequalities of R86: \(\kappa=O(m\log(m+2))\), A_0=O(E_id+m), and the ideal rational cutoff, log cell, retained mass and pattern coefficient exponents are all \(O(P)\), when the frequency exponent is of that size. Their moduli and weights therefore have logarithms \(O(PH)=L^{\omega+o(1)}=o(L^a)\), so the GRH group-prime-character cell error exp(-cL^{c_g}) is still more than sufficient. Free product scales at least exp(L^{c_g}) dominate all these cutoff/cell costs; their upper log size \(O(m H L^{d_g})=L^{\omega+d_g+o(1)}=o(L)\). The ideal symmetry size condition \(J+\ell\ge(m+\ell)(m+\ell-1)\) holds for \(J=m^3\). No change to the original comparison-kernel formula or its independent free products is made.

The absolute memory cost exponents \(C_{\rm abs},C_a,C_h=O(P)\), since the same explicit promotion sup, number of transfer subsets, fixed v and V factors, and comparison coefficient total have exactly this bound (R86 §3). The fixed ghost and small-map constants \(C_v,C_s\) remain unchanged. Choose \(E=E_{\rm id}/2\) and \(G=E+C_v+4\). From (7), the nonraw error is \(\exp(O(PH)-\tfrac12 L^{c_g})=o(L^{-G})\). For the raw term \(\log\binom{J+\ell}{\ell}\ge 3\ell\log m-O(1)\), so its exponent in the original small omission estimate is at most
\[
     C_{a,\mathrm{raw}}+1-(c_0/2)\log\binom{J+\ell}{\ell}
                    \le -\tfrac32 c_0\ell\log m+O(1) .
\]
This is much smaller than -G for large x. The original clean norm supplies the other part, yielding the whole-edge contraction \(\|\mathcal E_i\|\le L^{-G}\). This is the actual source **unlabelled** transfer; we do not impose row labels as internal state constraints.

For completeness all uniform margins in the R86 proof are re-evaluated below at this larger m,J. These checks establish that the new dirty improvement advances the *actual full-profile theorem*, not only a local graph bound.

### 2a. Physical transfer

* **Root CRT and Bonferroni.** At moment length \(N=2\lceil L^{0.52}\rceil\), the active group modulus has logarithm \(O(J N H L^{d_g})=L^{3\omega+0.52+d_g+o(1)}=o(L)\) by (8). After deterministic active damping is factored out, the remaining independent-residue omission mean is \(O(NH)\). Use truncation degree \(h_{\rm crt}=\lceil C P N H\rceil\) as in R86. Its relative factorial gap beats \(\exp(-C'P N H)\); the added prime-product logarithms and log of total terms are \(L^{\omega+0.52+d_g+o(1)}=o(L)\). Actual root CRT rounding is therefore \(\exp(-\gamma L+o(L))\) at positive polynomial height, negligible relative to the original active density and all required moment costs. Absolute path mass is \(\exp(O(PNH))\), already covered by the truncation constant. This verifies the moving high-moment transfer's residue replacement without inserting any polynomial row product at each visit.

* **Clean measure/collision error.** The explicit tilted-density perturbation and auxiliary ban costs are polynomial in \(J,m,H,N\) times \(L^{C_1}\exp(-L^{c_g})\) (the estimates of R86 §3 come directly from active/fresh-law product densities and the number of pairwise possible collisions). Their logs are \(-L^{c_g}+O(PH+\log(JmHN))\), hence negligible relative to the moving norm \(L^{-E_{\rm id}}\). The clean Fourier argument is the same exact unitary small/memory residue reduction with its fixed-log \(C_s\).

* **Ghost truncation.** Store count \(O(m H N)=L^{\omega+0.52+o(1)}\ll L^2\). Doubling ghost births bounds the cap violation by \(2^{-L^2+O(mHN)}\exp(O(PNH))=\exp(-\Omega(L^2))\); the original fixed ghost Schur factors persist. The initial tilted active-list mass differs from one by \(O(JHN e^{-L^{c_g}})=o(1)\).

* **Rare transfer.** This is now (7), not the original single bound (which would force log J proportional to \(C_a\sim m\log m\)). All source inverse/omission arguments use small products of ell fixed omitted labels, still < every big prime. Our shifts below are smaller than every group prime, so their invertibility is genuine.

* **Distinct births.** The number of potential birth addresses is polynomial in L since J=m³=L^{3\omega+o(1)} and the memory cap remains L². The original rank-r coefficient bound \(A_*^{2r}\le L^{C'r}\) has fixed C'. Take the high-rank threshold \(r_0=\lceil C P N H/L^{c_g}\rceil\) with C fixed sufficiently large. The chronological true fresh birth point-mass factor \(O(e^{-L^{c_g}})\) per dependent birth beats the absolute \(L^{C_h(N+1)}\), so the high-rank sum is negligible at the target \(L^{-EN}\). A low-rank equality expansion affects at most \(2r\) edges; at those edges use the absolute \(L^{C_a}\) because their extra local multipliers may destroy the dirty estimate. Unaffected edges retain full signed contraction by (7) and the clean norm. The resulting error exponent per N is
\[
   O\big((r_0/N)(G+C_a+C')\big)
      = L^{2\omega-c_g+o(1)}+L^{-\;0.52+\omega+o(1)}=o(1).
\]
Thus the original signed moment estimate \(L^{-EN}\) follows at these moving parameters, with its same return Fourier identity and finite equality expansion. This computation is where the stronger \(2\omega<c_g\) margin is used.

* **Endpoint norm and blocks.** The companion's true list reciprocal moment argument gives endpoint squared norms \(XL^{O(1)}\) independent of J,m, as checked in R86: dividing n by the full group list product leaves a long polynomial interval and the invariant ordinary core is bounded by its fixed divisor moment. Its mark-independent pointwise bound remains \(\exp(O(\sqrt L))\) for Wrough rows. The actual block log displacement is \(O(JH L^{d_g}+\log|K|)=L^{3\omega+d_g+o(1)}\); divided by \(R=\lceil L^{0.52}\rceil\) this is o(1) by (8). With the pointwise endpoint factor this gives the original bounded local Holder loss. Hence the unlabelled physical pairing normalized harmonically is \(O(L^{-E+O(1)})=\exp(-bH^2)\) for some fixed b>0. No growing ideal coefficient cost is multiplied outside this controlled signed physical operator.

These estimates re-establish the actual physical moment and pairing with the revised J, rather than invoking the fixed-J theorem. Their validity depends on (7); without splitting raw from nonraw dirty patterns the original required \(J\) would exceed its CRT budget. They also explain why the R84 row-labelled-root lower is irrelevant to this particular method: it is the original unlabelled root moment, with the actual row coefficients kept in the endpoint vector and the normalized high character expansion outside it.

## 3. Full actual prime-slot comparison at the new precision

Keep the original #011 endpoint form with true fixed polynomial-height designated prime and Wrough row, actual ordinary slots and common parity. We allow input shifts, row-character moduli and frequencies up to \(L^{C P}\) for fixed C, and the same raw fixed-log smooth cutoffs as R86. Since \(\log(L^{CP})=L^{\omega+o(1)}=o(L^a)\), every group prime and W exceeds all their prime factors. In this range no group-palette pruning is even needed. The actual centered row discrepancy must hold to exponent \(B_P=C_B P\); the original exact-cell proxies do so as checked below.

The R86 full comparison proof applies with the following substantive uniform rechecks:

* Shared overlap error in stripping: the original O(JH) shared draws and their O(JH+L+mH) forbidden values give a polynomial factor in J,m,L times \(\exp(-L^a)\). Its worst damping loss is \(q^{-O(JH)}=\exp(O(L^{3\omega}H))\). The remaining unshared marked weights have magnitude \(L^{O(P)}\) and the ordinary coefficient uses only a fixed divisor moment. Thus the overlap error is \(\exp(-L^a+L^{3\omega+o(1)})\), which tends to zero faster than the required \(\exp(-bH^2)\) by (8). Free labels dividing endpoints are removed by the same actual multiples argument, with at most O(mH) such labels and cost \(L^{O(P)}/p\) per label; they are big primes so this is negligible. Group parity and common multiplicative twists on unit positions cancel shared labels exactly.

* All separated comparison coefficient/cell/marked suprema cost \(L^{O(P)}\). The two free product scales each exceed exp(L^{c_g}) and have log sizes \(O(m H L^{d_g})=o(L)\). Choosing Dirichlet arc cutoff \(L^{C P}\) in the original bilinear multiplier therefore gives a moving minor-arc saving \(L^{-A P}\) for any prescribed fixed A, with a sufficiently large fixed C. The full set of centers including the lift by the shift K still costs \(L^{O(P)}\). This is smaller than the least small-mark/big-product exponential margins. The post-Cauchy/physical/ordinary smooth separation tails within this theorem can all be truncated at \(L^{O(P)}\) by fixed sufficiently many integrations by parts, because their log derivatives are fixed input powers, and the only moving frequencies outside the cutoffs enter as phases. The absolute comparison/Schur costs \(L^{O(P)}\) are paid by those fixed derivative orders; choose the frequency exponent constant first, choose the ideal parameters and absolute proportionality constants, then the fixed derivative order. The outer raw cutoff's L1 norm remains a fixed log power. This is the same noncircular order as R86, not a moving derivative order assumption.

* For major arcs retain the original #011 four-factor/small-mark proof. Removing one small-group designated mark has coefficient bounded independent of m (its marked count remains fixed ell); the square-prime error is \(YL^{O(P)}e^{-L^a}\). The sparse-time count with \(j_0=O(L^{1-a})\) and threshold \(L^{-C'P}\) has logarithm \(O(L^b+L^{1-a}(H+PH))=L^{1-a+\omega+o(1)}+O(L^b)=o(L)\). Thus it is still \(Y^{o(1)}\), and the residual Gram at length \(>Y^{0.6}\) retains its original fixed-power separation. No growing divisor moment is introduced; there are only four convolution factors. The remaining coefficient suprema \(L^{O(P)}\) handle mean squares and sparse-supremum sums. At high times apply the genuine GRH long-prime polynomial bound from the audited R86 proof, using Perron for \(-L'/L(s-it,\chi)\), contour at real part \(1/2+1/\log p\), and principal pole oscillation. The polynomial-height time ranges are unchanged in nature, so for \(|t|\ge L^{C''P}\) with C'' fixed sufficiently large the long-prime factor beats all moving \(L^{O(P)}\) costs. At low times use the actual centered row discrepancy with exponent \(B_P=C_B P\), C_B fixed after the arc/time/mark costs. The local Fourier-to-Mellin tail and separating-frequency tail use moving cutoffs \(L^{O(P)}\) and fixed derivative orders, with the same polynomial margins as in R86. Because \(P\) increases faster than H, these comparison estimates are much smaller than the needed final \(\exp(-bH^2)\). This is the actual full ordinary profile of #011; we did not switch to fixed-power rough whole-row estimates or to a simplified endpoint.

Subtract the true separated nonraw comparison terms (including their paid tails) from the controlled unlabelled physical residual. The complete actual raw shifted correlation in the R86 notation now satisfies
\[
 \boxed{\displaystyle
 \left|\sum_{w>0,w+K>0}\frac{\Psi(w/Z)}w
    w^{ia_1}(w+K)^{ia_2}\overline{F(w)}G(w+K)
    W_\ell(w)W_\ell(w+K)\varepsilon(w)\varepsilon(w+K)\right|
                      \ll\exp(-b_0H^2)}                       \tag{9}
\]
for some fixed \(b_0>0\), with the actual row-discrepancy hypothesis to exponent \(C_BP\). All stated moving constants depend only on the fixed source data and chosen omega. This holds at the actual real full-profile endpoint, not just on the R85 cylinder. The R83 normalized exact high-pin multiplicative coboundary also fits the permitted moduli and shifts for \(s\le\exp(\xi H^2)\) with sufficiently small \(\xi>0\); the common twist is legitimate as in R86 (shared unit character cancels, row and long prime factors get the corresponding character, group small-mark coefficient remains bounded). Thus (9) pays its relative raw s^-2 as well. We do not claim arbitrary polynomial s from the present scale.

### Original moving Wrough row and extraction proxies

The true #011 full-cell proxy uses log cell width \(\Delta=L^{-S_1}\), now with \(S_1=O(P)\) chosen larger than \(2B_P+3\). The exact original denominator count is \((1+o(1))\Delta Y V(W)\) on actual polynomial-height cells: the elementary small-prime Bonferroni depth \(H^2\) uses W^{O(H²)}=x^{o(1)} moduli and true rounding, while the cell length is \(Y L^{-O(P)}=Yx^{-o(1)}\). The same chosen depth has an independent factorial relative error tending to zero. The ratio coefficient is in [0,1] because the true I_pr and I_gamma are subsets of Wrough on those cells.

The R86 moving discrepancy proof still works: principal full-cell sums cancel **exactly**, and variation of the reciprocal oscillatory weight on a cell costs \(\Delta(1+|t|)\); end cells have the same positive length bound. For nonprincipal characters on Wrough rows, separate repeated high primes >W and then fix all factors except the unique largest true prime. GRH prime estimates bound the entire actual row-character sum on any interval in a dyad by \(Y W^{-1/2}L^C\), as in R86 §5. Partial summation and summing the genuine short cells lose at most \(L^{O(P)}=\exp(L^{\omega+o(1)})\), much smaller than \(\exp(\sqrt L/2)\) by (8). Thus the new moving discrepancy exponent is available for the same actual prime/rough ratio, even though it is a moving exponent far above all fixed log powers. The R87 moving numerator proof also extends verbatim at this width: \(\Delta=x^{-o(1)}\) means its power-small last-prime error \(Yx^{-\gamma/2}L^C\) and large repeated-prime error remain \(o(\Delta Y/L)\); its harmonic convolution/density continuity argument has all gamma and w ranges fixed before x. So the true original proxy density constants are unchanged.

## 4. Actual original-carrier extraction and exact scope

The bookkeeping of R87 §1 for original #011 Type II now uses moving allocation offset \(K_0=\kappa_0 H\) instead of \(\kappa_0\log H\). Its target \(E_{\rm alloc}=U/L^{K_0}\) still has polynomial height; the original branch invariant, Fourier phase scalar and the constants \(C_s,C_f\) are independent of this offset. The original positive diagonal contributes \(x^2 L^{-K_0+C}\), a gain \(\exp(-\kappa_0H^2)\) up to fixed logs. The pulled-back size-cutoff derivatives cost \(L^{C(K_0+1)(|\nu|+1)}\), and the L1 external separation cost is \(L^{C'(K_0+1)}\); their moving tails can be truncated at \(L^{O(P)}\) with fixed derivative orders, since \(K_0=O(H)=o(P)\). The original determinant k-count and Z-scale likewise cost \(L^{O(K_0)}\). Inserting (9) into the original off-diagonal Cauchy calculation bounds its contribution by \(x^2 L^{C_2 K_0+C_3}\exp(-b_0H^2)\) for fixed C_2,C_3, exactly the previous R87 accounting with \(\log H\) replaced by H. Choose \(\kappa_0>0\) sufficiently small before x such that \(C_2\kappa_0<b_0/2\). Both parts thus give a true original Type II saving \(\exp(-b_{\rm II}H^2)\) for fixed \(b_{\rm II}>0\), including the moving pre-/post-Cauchy tails. This keeps the actual original ordinary h/e support and source phases; it is not a projected raw-radius model.

For the opposite divisor mask \(d\mid mn+2\) in the original \(mn=2u+1\) Type II, with d squarefree prime factors >=5, absorb its exact normalized product-character identity into alpha,beta before Cauchy as in R87. Any \(d\le\exp(\xi_0 H^2)\) fits the modulus bound of §3 and its corresponding stronger moving discrepancy. The coefficient sum of the normalized identity is one. Summing the true per-d absolute Type II bounds over this entire support costs at most \(\exp(\xi_0 H^2)\); choose \(\xi_0<b_{\rm II}/4\). This pays an arbitrary fixed log power for the actual signed opposite sieve polynomial. No power-level modulus sum or mixed d,d' Cauchy estimate is being asserted.

Under the original #011/ R27 Type I, sieve, lattice and density-integral inputs, the positive extraction now works with
\[
                              y=\exp(\xi H^2)
\]
for a sufficiently small fixed positive xi. The order of the original choices (balanced margin, small initial cutoff, fixed second upper polynomial depth \(h_2\), then moving Type II precision) is kept. In the actual source cohort \(a_x=A\Psi,\ X_A=\sum a_x\), put \(N_1=2u+1,\ N_2=2u+3\). The second upper block polynomial from R27 has squarefree support at most \(y^{4h_2+4}\), bounded divisor coefficients, and the same uniform local probability bounds and expectation error \(O(e^{-h_2})\). Choose \((4h_2+4)\xi<\xi_0\), so its replacement errors are covered by the moving Type II result. The only changes needed in the remaining R27/R87 estimates are:

* initial Type I joint unit-class product \(V_1(z)K_2(y)\), where \(K_2(y)=\prod_{5\le p\le y}(1-1/(p-2))\asymp1/\log y\), and the original fixed power-level distribution support/remainder with divisor multiplicity stay valid, since y=x^{o(1)}.
* The original Wrough poly of depth \(O(H^2)\) and balanced low poly at primes <=y still have subpower levels \(W^{O(H^2)}\) and \(y^{O(H^2)}=\exp(O(H^4))\), respectively. All previously strict unbalanced and balanced CRT/lattice margins remain. The crude U2 supremum is now \(\exp((4h_2+4)\xi H^2)\), rather than the \(e^{O(H\log H)}\) of R87. Choose xi additionally small relative to the fixed constant in the original \(e^{-cH^2}\) block omission errors; this pays both the low-exclusion and Wrough model replacements even at the printed weaker error bound. The deeper factorial errors would allow more, but are unnecessary. All true local conditional second densities remain \(1/(p-2)\) outside the prescribed assignment exceptions, exactly as in R27.
* The actual numerator density constants at moving proxy cells were verified above. Therefore the original unbalanced integral bound and balanced composite upper constant, with the \(K_2(y)\) multiplier, retain the same coefficient margins. No new relative prime density conjecture is invoked. The original \(2u\)-squareful deletion \(O(X_A H L^{-19})\) is negligible relative to \(X_A/(L\log y)\).

Thus under the same stated positive extraction inputs and external Dirichlet GRH we obtain the strengthened actual supply
\[
 \boxed{\displaystyle
       \sum_{\substack{u:\ N_1=2u+1\ {\rm prime}\\
                      P^-(N_2)>\exp(\xi(\log\log x)^2)\\
                      2u\ {\rm squarefree}}} a_x(u)
                     \gg \frac{X_A}{L\log y}.}                \tag{10}
\]
This is strictly stronger than R87's explicit \(\exp(cH\log H)\) second roughness cutoff. It retains the original genuine parity-selecting carrier, not a model weight or independently generated history. Since \(\log y=\xi H^2=o(L)\), the original true two-prime upper \(O(X_A/L^2)\) is still negligible relative to (10); removing all true twin rows leaves the dominant genuine false composite sector. No twin-prime lower follows.

### Limitation of the present improvement

The old raw and comparison dirty costs have now been separated, so the exponential-in-m lower requirement on J is no longer needed. The present explicit mechanism still uses the ideal symmetric full-component gain \(m^{-\Theta(H)}\); with \(m=L^\omega\) under all actual CRT/power margins it produces \(\exp(-\Theta(H^2))\) accuracy. Achieving positive power of x would need a substantially different ideal contraction or row-specific cancellation, not just the one-free-auxiliary congruence bound proved here. Also the original row-labelled positive trace obstruction of R84 remains true. We have not extrapolated either source operator to a final all-relative polynomial-conductor theorem.

