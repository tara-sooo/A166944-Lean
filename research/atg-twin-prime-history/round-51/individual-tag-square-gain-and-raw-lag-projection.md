# R51: the extra individual-tag square saving on actual numerical raw-lag projections

This complements the tensor R50 aggregate moment and the lead's R50 whole-prime numerical matching. It does **not** turn that whole direct-sum moment into a moment of a sum of conductors. The new result is a specific physical-lag reduction: whenever the raw genuine high-prime-tagged incidence is projected to its actual same-column arithmetic pair coefficients, all contributions with at least one conditional cofactor-centered endpoint admit a stronger partial relative-conductor bound, even for an arbitrary selected physical pair mask. This handles the actual high tag identities on the projected raw edges without multiplying by the number of high neighboring primes or by a polynomial count of tag pairs. The density-plus-prime residual with neither endpoint centered is different.

Throughout a row factor m is R=X^σ-rough with 0<σ<γ fixed; UV≈X in the original factor dyad, S=X^s<R with fixed positive margin, h_row=m'−m=qk, 0<|k|≤SL^C<R, q≈U/S up to fixed class/log constants. All factors of q are below R as in the actual R47 geometry. For the physical root dyad in the lifted graph write Z, to avoid confusing it with X. We use R49--50's genuine tag B_P, centered conditionally in m/P, with P and m/P both >X^γ on its nonzero support. Its true Fourier bound on all subintervals, from R50 (6), is
\[
             |\widehat B_P(\theta)|\ll (U/P)X^{-c},\qquad 0<c<\sigma/6.        \tag{1}
\]
Dirichlet GRH is the same external input as that proof. The finitely bounded number of positive-power factors and all tag pointwise weight bounds are as in R47--49. Squareful rough rows have already been paid at the actual weighted diagonal scale; one may retain distinct prime tags and the corresponding bounded individual log-weight coefficients without a multiplicity problem.

## 1. Where raw numerical matching does and does not project to the same column

In the **literal raw** graph use the lead/tensor R50 notation: physical source z=D a h, target z'=D b h', z'-z=kD, a-b=2ek, h'=(a h+k)/b. On the genuine determinant edges, b n=2eh+1 and a n=2eh'+1 with the same true n. Thus after fixing c=(e,n) and integer k, the actual row b determines all of
\[
       a=b+2ek,\quad h=(bn-1)/(2e),\quad h'=(an-1)/(2e),\quad
       Q=bn+2,\quad Q'=an+2.                                      \tag{2}
\]
They are the actual integers, and any allowed raw D lifts them back to the indicated z,z'. With the fixed residue class, use the enlarged q of R45; then the physical lag is k_0 q=2ek, and the admissible k are a selected set of its multiples. Either notation gives the exact physical lag grid, with its original integral parity/class constraints. The high whole prime test is thus a truthful pair of separate row tests on this real column. This statement stops at the raw literal edges; in the nonraw comparison N_C^{hom} is not automatically the actual N. We do not replace it by (2).

At fixed c,k and a qualifying b, each allowed group/numerical product D only changes the lift and the actual mark/weight data, not the two row factors or their true Q,Q'. The lead's high-tag matching proves uniqueness of D,e at one fixed lifted endpoint z,a with its own high Q, under its stated size and unit assumptions. It does not prove uniqueness of D when one forgets z: the same (c,k,b,Q,Q') may lift through several true anchors. Thus one must not infer a norm-free embedding into all the high tags by that matching. Indeed on the genuine mark-independent endpoint space, inserting the same B_P(a) at several eligible Q gives a **sum of squares** equal to the true multiplicity times |B_P(a)|², irrespective of its Fourier cancellation in the separate a variable. The tensor's support estimates are the appropriate positive way of improving that norm; the centered Fourier estimate below is instead for a signed physical lag projection.

There is nevertheless a concrete low-cost projection of any selected **raw numerical family** at the scalar level. After the genuine mark sums, project each such edge to (c,k,b). The summed coefficient at that raw physical pair, including arbitrary bounded edge selections, is subpower bounded at the unweighted branch normalization (one can also keep a normalized actual weighted-column factorization when already supplied). To check the subpower bound in the exact-count raw geometry: D≤D_max=X^{o(1)} so there are at most X^{o(1)} numerical D choices; for each D, z,z' in (2) are fixed, their genuine full group factors are determined, and the exact-count ordered active-list possibilities cost at most (M!)^{O(log L)}=X^{o(1)} for fixed J,ell. Symmetrizations, group reciprocal normalizers and the absolute raw row bound have only fixed-log or subpower cost. At a fixed h the original ordinary/rough profile representations number at most exp(O((log L)^2)): all slot primes are ≥L^20, so there are O(L/log L) available prime occurrences and O(log L) ordinary slots; the remaining rough-slot integer is determined once the ordinary profile is chosen. Their positive factorial coefficients are bounded by this same envelope. These facts give a uniform X^{o(1)} scalar cap on the projected raw pair coefficient. The genuine endpoint tests and any true high-prime, row, support, or numerical-anchor restrictions remain in that coefficient; nothing about their independence is assumed. This check is in the original unweighted raw branch units (common fixed scalar factors in a chosen normalization are of course carried unchanged). A physical comparison with a different weighted column normalization below requires its own bounded-mask hypothesis; the subpower projection alone does not identify an arbitrary weighted spectral operator.

Equivalently when the actual raw coefficient has already been normalized as a bounded weight times the true two physical row weights, one may project the *selection* only: the weight of the selection is then ≤1 (or its actual permitted fixed log bound). This includes masks of the true whole high tag matching, and arbitrary further selections of the actual raw edges if their summed anchor multiplicity has been paid. With the subpower cap just proved, the same power estimates in the unweighted normalization are available even without choosing such a normalized selection. We never need to count lifted Q or Q' as independent endpoints at this step.

## 2. An extra power in the actual prime-factor family square sum

By (1), and the positive-power tag threshold,
\[
 \sup_\theta\sum_P|\widehat B_P(\theta)|^2
   \ll U^2 X^{-2c}\sum_{P>X^\gamma}P^{-2}
   \ll U^2 X^{-2c-\gamma}.                                        \tag{3}
\]
This is an improvement over squaring only the scalar arbitrary-selection ℓ¹ Fourier bound. More generally for any fixed disjoint groups G of the actual tags put \(\mu_G=\sum_{P\in G}1/P\), \(\mu_{\max}=\max_G\mu_G\). The same triangle estimate gives the grouped square bound \(U^2 X^{-2c}\sum_G\mu_G^2\ll U^2 X^{-2c}\mu_{\max}\). Individual tags give the clean gain (3), which is useful even if the contraction is selected separately at each sample.

Let A_{P'}(m) be any one of the other R49 actual tag families, including B, C or the genuine m-prime atom with tag P'=m. We require only the original bounded pointwise total absolute tag weight \(\sum_{P'}|A_{P'}(m)|\ll1\), not a conditional mean for A. If the shifted endpoint is the centered family B, the actual restricted lag transforms
\[
 F^{P'P}_{h;r,\nu}(\theta)=\sum_{m\equiv\nu\ (r)}
                \overline{A_{P'}(m)} B_P(m+h)e(\theta m)
\]
satisfy by Plancherel in h
\[
\begin{split}
 \sum_{P',P,h}|F^{P'P}_{h;r,\nu}(\theta)|^2
 &\le \sup_\xi\sum_P|\widehat B_P(\xi)|^2\cdot
                       \sum_{P'}\|A_{P'}1_{m\equiv\nu(r)}\|^2\\
 &\ll U^3 X^{-2c-\gamma}/r,\qquad r\le q\ll U.                    \tag{4}
\end{split}
\]
The first factor is (3) and the second is at most O(U/r+1), since all tests live in the actual m interval and the total tag weight is bounded. The derivative version costs U². If the centered family comes on the first rather than the shifted endpoint, reverse m,m+h: on the physical lag h=kq and r|q, the restricted residue remains the same. Conjugate the phase and multiply by a harmless e(±θh); derivatives cost O(U) as before. The subsequent sampled bound then uses exactly the reversed transforms. Thus (4) applies to **every pair sector with at least one B endpoint**. The density-prime sector with neither centered is not asserted to satisfy (3) or (4).

The same calculation for a fixed group-pair operator matrix uses its operator norm and (3), in place of the earlier R49 ℓ¹-based vector-square bound. For a changing matrix one may instead use the entrywise Hilbert-Schmidt bound and (4); the gain X^-γ is genuine in the latter summed squares. We next check that the matrices needed for arbitrary **actual** same-column raw selections have a controlled Hilbert-Schmidt size, without assuming a fixed across-lag graph matrix.

## 3. Actual tag-pair matrices and a lawful relative decomposition

Fix an actual column c and nonzero grid lag h=kq. A true prime tag P can occur at at most one physical row m in this column: two such rows would have difference q j with |j|≤SL^C<R and all prime factors of that difference below R, impossible if P divides both. At most O_σ(1) actual prime tags are present on any one rough row. The same holds for the distinct prime atom tag. There are O(SL^C) physical rows in the whole grid. Consequently the set of actual tag pairs (P',P) occurring across the physical lag h has cardinality at most O_σ(SL^C), and each pair refers to **at most one** ordered pair of physical rows in that column. This is independent of the number of eligible whole high neighboring tags Q,Q'.

A completely arbitrary actual bounded selection of these pairs (possibly depending on e,n,k, the genuine Q,Q' and the admissible numerical D or support data) is therefore an exact tag-pair matrix \(M_{c,k}^{P'P}\) on these actual incidences. Let its pointwise coefficient bound be H_0 (e.g. one for a normalized mask). Then
\[
                 \|M_{c,k}\|_{\rm HS}^2\ll H_0^2 S L^C.           \tag{5}
\]
This is an **actual real-grid support bound**. It does not say an arbitrary off-grid pair matrix of expanded individual primitive columns has this support. It also does not assert an operator-norm selection can vary at no cost; we will explicitly pay (5).

For clarity there is a legal way to use such a sparse mask inside a relative expansion of the original **physical** scalar itself, without guessing an old expanded character mask. Let the two physical row weights have exact full-grid DFTs g_{1,c},g_{2,c} with coefficients b_{1,c,l},b_{2,c,l}. For a relative divisor r|q, define the subgroup contraction
\[
 H_c^M(r)=\frac{\varphi(r)}{\varphi(q)}\sum_k\sum_{m\equiv\nu_n(r)\ (r)}
           \sum_{P',P} M_{c,k}^{P'P}
            \overline{A_{P'}(m)}B_P(m+kq)g_{1,c}(m)\overline{g_{2,c}(m+kq)}. \tag{6}
\]
Use the **same matrix** chosen from the actual physical grid for every r|q, extending it numerically to those subgroup sample values. At r=q this is precisely the selected physical pair expression; each actual tag pair refers to the desired real pair and the DFTs agree with the genuine row weights there. Define \(K_c^M(f)=\sum_{r\mid f}\mu(f/r)H_c^M(r)\) for f|q. Then \(\sum_{f\mid q}K_c^M(f)=H_c^M(q)\) identically. This is a legitimate relative decomposition of this physical scalar, and agrees with the usual subgroup algebra for a tag mask inserted before relative character summation. We do not identify it with an arbitrary previously expanded relative-pair mask in the fully coupled lifted graph. In particular the off-grid values of (6) are an algebraic extension used to prove the identity, not new true prime rows. For an ordinary raw original column both row weights can be set to their unit AP support with all raw coefficient in M, using §1's subpower coefficient bound; alternatively retain actual physical weighted DFTs and only the normalized bounded selection in M. No dependence on k is hidden inside the DFTs in this argument.

For the nonzero shifts, use the coefficient
\[
 C_{c,j}(k)=\sum_\ell b_{1,c,\ell+j}\overline{b_{2,c,\ell}}e(-\ell k/N_c).
\]
Identical Parseval to R43, without requiring the two weights equal, yields \(\sum_{k,j}|C|^2\ll N_c(\sum|b_1|^2)(\sum|b_2|^2)\), with |k|≤O(N_c) paid by boundedly many periods. With the actual R37 weighted coefficient bound \(\sum |b_i|^2\ll(U/S)L^C\), this is O(U²L^C/S). Now Cauchy and (5) at each sampled F in (6) cost H_0 sqrt(S)L^C times the family square root. The same R43 local Sobolev and integer divisor multiplicity argument uses (4) and its derivative bound: for fixed f,r|f,type,n, assemble q multiple of f with nonzero h=kq and at most τ(|h|) moduli at a given h; the class ν_n(r) is fixed within that assembly. The extra sum over tag pairs has already been paid in (4), with the chosen varying matrices handled pointwise by (5). Summing the true columns and using their count O(UV/(Sf))L^C as in R43 gives
\[
 \boxed{\quad
 \sum_{c:f\mid q}|H_c^M(r)_{h\ne0}|
    \ll H_0 U^2V X^{o(1)} S\,X^{-c-\gamma/2}\sqrt{r/f}.\quad}   \tag{7}
\]
In particular the extra square saving X^-γ/2 beats the entire varying physical mask penalty sqrt(S) since γ>s. This is an actual post-Cauchy physical mask estimate: one need not bound the number of Q or anchor labels, once their actual selection weights are in M with the stated cap. The pre-mask DFT needs its actual coefficient bound, not a fictitious interpolation of independent tags.

For the unweighted projected raw coefficient version of §1, use unit row DFTs with coefficient squares ≤1 (or X^{o(1)} for bounded unweighted row envelopes); then the coefficient Parseval scale divides the right side of (7) by U/S up to subpower factors, giving UVS in place of U²V. H_0=X^{o(1)} is also harmless for a fixed power saving. This is the natural physical root size Z≈UVS·X^{o(1)} for this allocation (D and fixed-class/log factors have subpower height). Its original harmonic and log factors only affect the power criterion by X^{o(1)}. In the actual weighted columns retain U²V as above, differing from \(\mathcal E_*\) by fixed log/class factors. These two normalizations are not interchanged without the indicated coefficient scale. If a projection lacks either the raw subpower cap or the corresponding weighted physical DFT structure, (7) is not an automatic estimate of that new operator.

There is no dangerous h=0 term from raw k≠0. If one includes real diagonal masks in a quadratic comparison, their physical tag sum is paid by the original R47 diagonal bound; the relative expansion pays its known harmonic diagonal cost as in R43. In any event (7) asserts the newly relevant nonzero-shift comparison.

## 4. Explicit enlarged relative range and remaining top gap

Möbius sum over r|f in (7) costs a divisor factor X^{o(1)}. Thus summing all relative f≤X^t yields a power-small nonzero-shift contribution at the genuine physical normalization whenever
\[
                 t+s<c+\gamma/2,                                 \tag{8}
\]
with a fixed margin, H_0 log- or subpower-bounded. This applies to arbitrary selected physical pair masks on all sectors with at least one centered cofactor endpoint. It enlarges R43's earlier scalar relative cutoff t+s/2<c, even after allowing the real varying pair selections, since γ>s. For a genuinely fixed bounded operator-norm tag contraction across the assembly, (3) and the fixed-A R49 argument instead permit t+s/2<c+γ/2, but that freedom is not assumed for the general changing physical mask in (7).

The relative cutoff still stops far below the complete actual modulus. In exponent notation U=X^u, q≈X^{u-s}, top f may be as large as q. Condition (8) stops at c+γ/2-s, so the missing power exponent gap is
\[
                  u-c-\gamma/2>u-\sigma/6-\gamma/2\ge 2u/3,        \tag{9}
\]
using σ<γ and γ≤u/2 for the nontrivial centered cofactor support (if γ>u/2 this support is absent rather than providing a new bound). For an illustrative nominal exponent cell u=.70, γ=.30, σ=.03, c=.0049 and tiny s=.0001, the enlarged cutoff is about .1548, while the top physical modulus exponent is .6999, leaving gap .5451. These are exponent budgets, not a claim that every other carrier constraint has been verified at those particular choices. The all-relative high family remains a substantive obstacle. In particular applying the tensor aggregate high-conductor moment to all Q tags is not the same as summing the different f components in (6); the exact high tag Q is the neighboring prime, while P here is the genuine row factor tag.

## 5. What is and is not paid at the joint endpoint

The tensor's independent `opposite-profile-three-root-tagged-norm.md` addresses the **nonnegative** duplicated endpoint support norm using real opposite low/profile pins, the necessary residual rough exclusion, and source/target group harmonic costs. In the true n-prime extraction subbranch the same free-common-product AP has the additional genuine root n=(2eCW+1)/b, namely W=−1/(2eC), distinct from the Q,Q' and h' roots outside its listed exceptional prime divisors. This gains one logarithmic density in that positive norm with a dimension-four upper sieve under the same margin. We do not count it again here: the natural target for a pair population which already includes true n-prime may itself have this density, and the tensor/lead original normalization decides whether an additional relative log is obtained. This endpoint arithmetic is distinct from the signed lag saving (7). It is not legitimate to multiply a mean-zero cofactor Fourier statement into the positive square norm as though B_P changed the number of compatible high tag endpoints. The cofactor-centered signed factorization instead uses actual row-pair incidences and an exact physical subgroup decomposition (6).

The original all-s projected moment of R50 and the raw high tag matching remain valid with their own scope; no density residual, nonraw literal neighboring prime relation, broad high-relative sum or true twin-prime existence is proved here. The new physical selection range (8) is not an extra A^-1 factor on every term of those other operators.
