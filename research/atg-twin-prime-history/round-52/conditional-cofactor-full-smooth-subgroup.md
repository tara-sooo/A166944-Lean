# R52: conditional cofactor Fourier on a whole smooth product, and actual relative-conductor bounds including large-class sparsity

Continuation of R50--51. We keep the same true N-prime physical matrix, normalized lag coefficient and numerical pair masks. We prove an actual stronger mean-zero additive bound on a **single arbitrary smooth modulus product** in the cofactor, then use it in the real relative subgroup formula. A separate large-residue support bound is important; it controls even the regime where the cofactor progression has length less than one. We also give the corresponding normalized residue-decorated estimate and a selected-column improvement near the top individual relative conductors. No product of unrelated CRT partial estimates is used to claim a full comparison.

Notation: X is the original input height, L=log X, U=X^u and V=X^v up to log margins with UV≈X. R=X^σ, 0<σ<γ<u (fixed), S=X^s<R with fixed positive margin. In the only nonzero conditional cofactor sector we have 2γ≤u up to O(1/L). The real prime factor tag P of m and cofactor r_c=m/P define R49's B_P(m); both P,r_c>X^γ on its support. Set T=U/P, so T≥X^γ/2. The genuine physical column modulus q≈U/S (including the fixed residue class) is R-smooth; every actual relative f|q and divisor r_0|f is R-smooth. Here a denotes a generic smooth modulus for conditioning, never a new sampled factor of a row. The physical pair mask and DFT normalization are exactly R51 (5)--(7): arbitrary actual normalized lag selections with coefficient cap H_0=X^{o(1)}, same-column HS²≪H_0² S L^C. The weighted norm is unchanged, natural energy \(\mathcal E_*=UT_{*,Q}/L=U^2V\) times fixed log/class factors. In the genuinely unweighted raw projection use UVS in all subsequent energy bounds by R51's explicit DFT coefficient scaling, not by changing the weighted norm.

## 1. Relative cofactor conditioning on an entire smooth product

For every polynomial-height R-smooth a, reduced class ν mod a, prime tag P and real θ, uniformly on subintervals J of the original m dyad,
\[
 \boxed{\left|\sum_{m\in J,\ m\equiv\nu\ (a)} B_P(m)e(\theta m)\right|
 \ll L^C\{ T X^{-\sigma/6}a^{-1/3}+T^{5/6}+TX^{-\sigma/2}\}.}       \tag{1}
\]
This is a true conditional cofactor estimate, with no requirement a<T or squarefree a. All cofactor sums below are on actual r_c in its T scale; the condition on m is precisely r_c≡νP^{-1} mod a, which is a reduced class because P>R and a is R-smooth. The constants are uniform in all polynomial moduli/heights in a fixed height range. We only invoke the previously established ordinary GRH polynomial-rough discrepancy and Vaughan prime-sum bound (R31, R41, R49--50).

Write v_a=νP^{-1} modulo a. The cofactor-centered ordinary partial mean on each real interval is O(TX^-σ/2 L^C), and the nonprincipal character sums are O(sqrt T L^C), by R49 (3),(5). These include the actual bounded-variation log weight and d(r_c), split at X^γ if needed. Take a Dirichlet approximation for each shifted additive frequency ω_j=θP+j/a, j mod a, with integer denominator parameter floor(T/M), where (constant roundings harmless)
\[
               M=\min\{X^{\sigma/3}a^{2/3},T^{1/3}\}.             \tag{2}
\]
Thus M is at least a fixed positive power of X and at most T^{1/3}. Let a major approximation mean some reduced b/k with k≤M. If at least one ω_j has such an approximation, use that one in the AP: e(jr_c/a) is a constant there, and |β|T≪M/k for its remaining frequency β.

On the unit group modulo lcm(a,k), expand the finite function 1_{r_c≡v_a(a)} e_k(br_c). Its normalized character coefficient ℓ² square is exactly 1/φ(a), since the unit group maps onto U_a and the support is one class. Its ℓ¹ norm is at most sqrt(φ(lcm(a,k))/φ(a))≤sqrt(k). The principal coefficient has absolute value ≤1/φ(a). These are joint product-unit identities, not multiplying separate AP bounds for the prime factors of a.

There is a necessary check when k is larger than R. The actual cofactor is already R-rough, so nonunits on lcm(a,k) can come only from a prime p|k with p>R. There are O_σ(1) such p, since k has polynomial height. They are coprime to the R-smooth a. The actual integers in our **selected reduced AP** with this extra divisibility are at most O(T/(ap)+1) each, by one CRT progression; therefore discarding them from the original conditional additive sum costs O_σ(T/(aR)+1), even when a>T. For the principal Fourier term on the entire cofactor interval, excluding these nonunits costs O_σ(T/R+1), smaller than the already established TX^-σ/2 error, since T≥X^γ/2 and γ>σ. The nonprincipal character estimate is valid for the actual possibly imprimitive characters of this polynomial modulus; their natural zeros already implement the unit restriction. We do not use a primitivity or coprime-label assumption about the omitted cofactor rows.

Partial summation for the remaining phase costs 1+M/k. Thus the principal contribution is O(L^C(T/a)X^-σ/2 M), the nonprincipal contribution O(L^C sqrt T sqrt k (1+M/k))=O(L^C sqrt T M), and the above nonunit error is added directly, not multiplied by M. By (2) the first two are bounded by T X^-σ/6 a^-1/3 and T^{5/6}, respectively. This uses the **conditional** principal coefficient 1/φ(a) and the true zero cofactor density; no unweighted global prime count is substituted for a conditional main.

If all shifted ω_j have minor denominators M<k≤T/M, use the exact normalized additive residue expansion and average their ordinary cofactor exponential bounds. The one-prime part is bounded by Vaughan as in R41, by O(L^C T(M^-1/2+T^-1/5)). The other terms use the same genuine finite prime-factor tuples and geometric-sum bilinear estimate, with both factors ≥X^σ, hence O(L^C T(M^-1/2+X^-σ/2)). The t=γ and t=σ terms, and the actual d(r_c) weight, are handled by the same bounded-variation partial summation; repeated factors if separated cost O(T/R). The normalized residue average pays no extra a, and no independence of the different shifted frequencies is presumed. Now M^-1/2=max(X^-σ/6 a^-1/3,T^-1/6), and T^-1/5 is smaller than T^-1/6. This proves (1), absorbing T/(aR)+1. All conditions also cover an interval with zero or one actual cofactor value; the proof never asserts a relative density asymptotic for such a short AP.

For 0<c<σ/6, (1) in particular gives the individual relative 1/P estimate with additional factor a^-1/3 until the genuine square-root/principal cofactor error dominates. One may take a to be any actual product of the small ordinary e factors present in the relative subgroup; there is no need to assume independently sampled groups or that individual factor cancellations multiply. For a small fixed power a=X^ρ with ρ<min(σ/4,(γ-σ)/2), it gives the particularly transparent **relative-to-AP-length** bound \((U/(Pa))X^{-c+2\rho/3}\); its absolute gain over the unconditioned Fourier is a^-1/3. For larger a use (1) and the support bound in §2 instead. In particular we do not extrapolate a pure relative saving into an empty-length progression.

## 2. Joint tag square estimate and the large-residue support bound

Summing the squares of (1) over actual P>X^γ gives, uniformly on any one fixed reduced residue modulo a,
\[
 \boxed{\quad K(a):=\sup_\theta\sum_P\left|\widehat {B_P1_{m\equiv\nu(a)}}(\theta)\right|^2
 \ll U^2 X^{-\gamma-2c}L^C(a^{-2/3}+X^{-2\Lambda}),\quad}          \tag{3}
\]
where any strict positive \(\Lambda<\min((u-\gamma-\sigma)/6,\sigma/3)\) is permitted (absorbing dyadic widths and logs). To verify the crucial second term using the actual cofactor heights, \(\sum_P T^{5/3}\ll U^{5/3}X^{-2\gamma/3}\), while \(\sum_P T^2\ll U^2 X^{-\gamma}\). Thus the ratio of the middle term in the squared (1) to the original X^-γ-σ/3 norm has saving exponent (u-γ-σ)/3. The TX^-σ/2 term gives exponent 2σ/3. Since u≥2γ and γ>σ, both margins are positive. No factor equal to the number of tags appears. For any desired fixed strict c and Λ the displayed L^C absorbs the original ordinary Fourier constants.

There is another bound, often stronger at high a, purely from actual support. Because P and a are coprime, the rows with this prime tag P and the fixed class modulo a have count ≤U/(aP)+O(1). The sum of squared tag weights on all rows of the AP is O(U/a+1) (each rough m has bounded prime multiplicity and the weight sum is bounded). Individual Cauchy, then the same pointwise sum, therefore gives
\[
 \boxed{\quad K(a)\ll (U/a+1)(U/(a X^\gamma)+1).\quad}             \tag{4}
\]
In the actual relative subgroup a≤q<U, this is O(U²X^-γ/a²+U/a). It is especially important at a≫T, when a tag occupies at most one actual cofactor row, so a signed Fourier bound cannot be interpreted as cancellation within that row. The +1 term of (4) is real and will not be dropped.

For reference the conditional ordinary low-phase Bessel identity also remains exact for any whole smooth product a. On the actual fixed phase grid ℓ of length O(S)L^C, let A_{P,a,ν,ℓ} be the cofactor test on class ν(a), and A_{P,χ,ℓ} its cofactor unit-character coefficients. Complete character Parseval and R49 (6) give
\[
 \sum_{\nu\in U_a,\ell}|A_{P,a,\nu,\ell}|^2
   =\frac1{\varphi(a)}\sum_{\chi,\ell}|A_{P,\chi,\ell}|^2
   \ll L^C\left(TS+\frac{T^2 X^{-\eta_1}}{\varphi(a)}\right) .    \tag{5}
\]
Here η_1 is any of the R49 fixed principal damping exponents. If a is split into its actual ordinary factors, CRT merely rewrites the unit sum in (5) as the joint product-residue sum; it does not generate the product of several separate Bessel gains. Conditional averaging over true n labels in a residue factor is legitimate, for example if a≤V^{1−δ} with a fixed margin, by the usual Brun--Titchmarsh prime progression bound at n≈V, giving at most O(V/(φ(a)L)) genuine n per reduced residue; for larger a use 1+V/a instead. This is an upper on the actual residue multiplicity, not a statement about an unconditioned product distribution of e and n. The proof of (3),(4) does not need this auxiliary low-phase n average. One actual common factor product a can be chosen uniformly for each fixed f,r_0 assembly; choosing a different product after seeing each h would require an additional family argument. We avoid that issue below by choosing the entire a=r_0.

## 3. Apply to the original relative subgroup with its full smooth divisor

For the nonzero lag h=kq, both rows in a restricted sum m≡ν_n(r_0) (r_0|q) have that same residue modulo every a|r_0. Thus in the genuine R51 lag transform, we may replace the unchanged shifted centered family B_P by \(B_P1_{m\equiv\nu_n(a)}\). This is an exact identity at **every actual sampled lag**, no extra conditional distribution assumption. For global Plancherel in h extend using this one fixed restricted family; values of other, unsampled h are harmless. Keeping the first (possibly density) family restricted modulo the full r_0, equation (4) of R51 now has right side
\[
                      O((U/r_0)K(a)).                            \tag{6}
\]
The derivative analogue costs U² as before. If the centered endpoint is first, reverse the lag and conjugate phase, using that the actual class is unchanged by h≡0 (r_0). Full subgroup weights remain the same. In a fixed f,r_0,type,n assembly take a=r_0 itself: the full actual relative divisor is a smooth product and (1)--(4) hold for it. Alternatively one can condition only on a genuine common partial product of the e ordinary prime factors, chosen deterministically from r_0; this uses one product bound, never multiplying partial estimates into a full factor bound. We choose the entire divisor here because no polynomial-size cutoff for (1)--(4) was needed.

The R51 actual same-c,lag sparse matrices have HS²≪H_0² S L^C. Insert (6), its derivative bound, and exactly the same actual sampled lag coefficient Parseval and divisor multiplicity of R43/R51. The resulting R51 (7) is now, for each f and r_0|f,
\[
 \sum_{c:f\mid q}|H_c^M(r_0)_{h\ne0}|
   \ll H_0 U^2V S\,X^{o(1)}\sqrt{r_0/f}\,\frac{\sqrt{K(r_0)}}{U}. \tag{7}
\]
The physical weighted DFT norm is unchanged. The same bound on every actual projected raw family in the unweighted R51 branch has UVS in place of U²V, with its genuine subpower coefficient cap. The raw mask is encoded by the exact numerical same-column tag-pair incidences as in R51; if the original high graph projection is not that scalar, (7) does not automatically estimate it.

The conditional Fourier bound (3) makes the factor in (7) at most
\(X^{-c-\gamma/2}(r_0^{-1/3}+X^{-\Lambda})\sqrt{r_0/f}\). Summing r_0|f by its actual Möbius coefficients gives at most \(X^{-c-\gamma/2}(f^{-1/3}+X^{-\Lambda})\) up to divisor factors. Consequently the sum over relative f≤X^t is power-small at the original scale whenever
\[
       t<\min\{\tfrac32 A_0,A_0+\Lambda\},\qquad A_0=c+\gamma/2-s. \tag{8}
\]
This is already an improvement on the R51 cutoff A_0. But using the genuine support count (4) as well yields a stronger high-divisor bound.

Indeed, factor out f^-1/2 from (7), and use both (3) and (4). The remaining scalar is at most a log factor times
\[
 \min\{X^{-c-\gamma/2}(r_0^{1/6}+X^{-\Lambda}r_0^{1/2}),
                 \ X^{-\gamma/2}r_0^{-1/2}+U^{-1/2}\}.            \tag{9}
\]
For nonnegative A,B,C,D use min(A+B,C+D)≤min(A,C)+min(B,C)+D. The increasing/decreasing pairs intersect at r_0=X^{3c/2} and r_0=X^{c+\Lambda}, respectively. Their maximal minima are at most X^-γ/2-3c/4 and X^-γ/2-(c+Λ)/2. Thus set \(\beta_*=\min(3c/4,(c+\Lambda)/2)>0\), and obtain the uniform relative conductor estimate
\[
 \boxed{\quad\sum_{c:f\mid q}|K_c^M(f)_{h\ne0}|
    \ll H_0 U^2V S\,X^{o(1)} f^{-1/2}
                    (X^{-\gamma/2-\beta_*}+U^{-1/2}).\quad}       \tag{10}
\]
We have treated each reduced r_0 with the actual support and conditional cofactor bounds before the divisor sum. Each factor of f is not presumed to give an independent relative saving. Summation over actual f≤X^t costs at most O(X^{t/2}); hence the entire selected relative family is now power-small when
\[
                    t<\min(\gamma+2\beta_*-2s,u-2s) .              \tag{11}
\]
If one used only the R51 individual Fourier and this new support count, the intersection would give β*=c/2, i.e. t<γ+c−2s (and u−2s). Thus (11) has a genuine extra improvement beyond that useful intermediate bound, from the smooth conditional cofactor Fourier gain, not just a previously uncharged support factor.

For example in the nominal exponent cell u=.70, γ=.30, σ=.03, c=.0049, s=.0001, choose Λ strictly just below .01. Then A_0=.1548, (8) gives nearly .1648, the support-only improvement of R51 would give .3047, and β*=.003675 in (11) gives cutoff .30715. The top actual modulus exponent is .6999, still a gap .39275. With σ=.13, c=.0215 (same u,γ,s; Λ just below .04333), (11) gives cutoff .33205. These are transparent exponent budgets under the earlier separate geometry margins, not a claim about every original Type II cell. In general γ≤u/2, c<σ/6<γ/6, and β*≤3c/4<γ/8; hence γ+2β*≤5γ/4≤5u/8, so the full-top obstacle still has a fixed positive gap (at least 3u/8 up to slack). The large-factor method has not magically paid the complete physical modulus.

## 4. Mixed normalized residue contractions, rather than independent factor products

The strengthened ℓ¹ version of the conditional bound is also useful. For any fixed prime-tag coefficients of modulus ≤1 and any tag-dependent **linear additive decoration** in its cofactor, (1) holds individually after replacing its real frequency, so summing absolute values gives
\[
 \sup_\theta\sum_P|\widehat {B_{P,\lambda_P}1_{m\equiv\nu(a)}}(\theta)|
 \ll U L^C X^{-c}(a^{-1/3}+X^{-\Lambda_1}),
 \qquad \Lambda_1<\min((\gamma-\sigma)/6,\sigma/3).               \tag{12}
\]
Here \(\sum_P (U/P)^{5/6}\ll U X^{-\gamma/6}\) over the actual nonzero B range, and the other terms sum harmonically. Fixed per-tag interval cuts are allowed by (1), but the decorrelation proof needs the chosen vector fixed across the relevant assembled lag/frequency samples, or an explicitly normalized family average.

There is likewise (12) for any **one common multiplicative** cofactor character χ_c of polynomial R-smooth modulus, with arbitrary prime-tag coefficients. This is a separate proof, since an arbitrary multiplicatively decorated prime-only cofactor minor bound was NOT assumed in (1). To verify it, use shifts θ+j/a in the full m frequency with denominator parameter U/M, now M=min(X^σ/3 a^{2/3},X^γ/3). If any shift is major, at each P its cofactor rational phase numerator is bP/k; the same char expansion of the cofactor class and rational phase has coefficient norms as above. Multiply its character by the common χ_c. There is at most one coefficient for which the combined character is principal on the common enlarged unit group, and **every** expansion coefficient is bounded in absolute value by 1/φ(a), the mass of its AP support. Use the centered principal cofactor error there and GRH elsewhere. The possible p|k, p>R nonunits are discarded as in §1. The remaining phase costs M/k since Pr_c≈U. Sum the principal error harmonically and the nonprincipal sqrt T errors absolutely; their sum is O(U X^-γ/2 L^C), giving (12) with the chosen M. If all shifts are minor, use additive residue averaging in m of the genuine P/r_c bilinear sum with common χ_c(r_c) in its bounded cofactor coefficient and arbitrary bounded coefficients of the true prime P. Both factors exceed X^γ, so the geometric-sum bound is O(U M^-1/2 L^C+U X^-γ/2 L^C), independently of the choices of prime tag coefficients. There is no one-prime term in this centered prime/cofactor product. Choosing coefficients to align the tag contributions proves (12). We do not combine arbitrary tag-dependent additive cofactor phases WITH arbitrary multiplicative cofactor decorations in this proof.

Consequently the R50 normalized sample-varying additive-linear or multiplicative-ratio residue target masks can be used together with conditioning on the actual full relative r_0. Fix their modulus, maps and character index in each term of the normalized character average; on the B endpoint additionally condition modulo r_0 as in §3. For additive-linear maps use the first proof of (12), for multiplicative-ratio maps the second. On the opposite family the bounded tag weights need only the same physical restricted norm. The exact R50 residue Parseval then allows a target set of size J_0 changing with each actual c,k,j, with no modulus-cardinality factor, while the conditional Fourier factor contributes r_0^-1/3+X^-Λ1. The resulting nonzero relative f bound is O(U²V sqrt(S) X^-c+o sqrt(J_0)(f^-1/3+X^-Λ1)) in that normalized residue-mask family. This is distinct from the arbitrary physical-mask extension (10), where one uses individual tag squares and pays HS sqrt(S). No product of separate CRT group contractions is claimed, and an unrestricted q-dependent map still needs its actual family/orthogonality costs as in R50.

## 5. Selected actual column tag sets and the precise singleton top term

A further range is available when f is high relative to q, by taking the actual set of tags of one column c **fixed over all its k,phase samples**. It has O(SL^C) prime tags by R51 uniqueness, including any selected B tag subset; those B tags all exceed X^γ. We can use this specific family in (6) for each c separately, paying the number of q's/e tuples at this f instead of applying the global divisor assembly. This allows arbitrary actual tag pair masks as before. Put \(T_*=U/X^\gamma\) just in this paragraph for the maximum cofactor length (not the weighted operator scale). Individual (1) and the tag count give the selected centered Fourier square bound
\[
 K_{\rm sel}^{1/2}\ll \sqrt S L^C\left[T_* X^{-c}r_0^{-1/3}+T_*^{5/6}+T_*X^{-\sigma/2}\right]. \tag{13}
\]
Also directly \(K_{\rm sel}^{1/2}\ll\sqrt S L^C(T_*/r_0+1)\), by true AP/cofactor support. There is no varying tag choice during the Plancherel proof: the set consists of all allowed tags in this actual column, and the varying k,j masks are still paid by their actual HS size.

For one c, the actual coefficient Parseval times φ(r_0)/φ(q) costs r_0 sqrt(S), the mask costs H_0 sqrt(S), and the sampled lag square sum is at most \(S(U/r_0)K_{\rm sel}\) up to logs by (6) and the same short phase Sobolev argument. Summing separately over at most O(UV/(Sf))L^C actual columns yields \(UV\sqrt S/f\cdot\sqrt{r_0 U K_{\rm sel}}\), with H_0 and log factors. Insert the better of the two selected bounds in (13). With \(\ell_* =\min((u-\gamma)/6,\sigma/2)\), its remaining scalar relative to U²VS is
\[
 \frac{\sqrt U}{f}\min\{ X^{-\gamma-c}r_0^{1/6}+X^{-\gamma-\ell_*}r_0^{1/2},
                    \ X^{-\gamma}r_0^{-1/2}+r_0^{1/2}/U\}.
\]
Optimize the two increasing/decreasing pairs exactly as in (9), and use r_0≤f on the final support term. Defining \(\beta'_* =\min(3c/4,(u-\gamma)/12,\sigma/4)>0\), the full relative Möbius sum therefore obeys the alternative actual bound
\[
 \boxed{\quad\sum_{c:f\mid q}|K_c^M(f)_{h\ne0}|
 \ll H_0 U^2V S X^{o(1)}\left(\frac{\sqrt U}{f}X^{-\gamma-\beta'_*}
                                  +\frac1{\sqrt{Uf}}\right).\quad} \tag{14}
\]
This may be taken together with (10) pointwise in f. The first term is now **harmonically summable across every f**, and on near-balanced cofactor scales satisfying s+u/2<γ+β'_* it is power-small even over the whole actual f range. The second term must be retained: summing it over f up to U/S gives √S at the natural scale, not a power saving. It comes from the actual singleton tag support in a large relative residue class, not from a missing conditional Fourier estimate in the small cofactor intervals. In particular at r_0≈f≈q the progression can have only one row per factor tag and this term need not be removed by (1). Equation (14) does not assert that all other high terms vanish; it gives an explicit sufficient near-top normalization for the first component and isolates the still insufficient last bound. A true additional signed comparison or sparse support cost below sqrt(S), not just a new square-root CRT marginal, would be required for that remaining component.

All results (7)--(14) remain in the true original weighted/normalized physical lag problem described in R51, with genuine source coefficient cap, and for the corresponding unweighted raw projection at its own UVS scale. They are valid in sectors with a conditional cofactor-centered endpoint. They do not establish the density-plus-prime × density-plus-prime sector, the fully mixed high graph-conductor comparison on nonraw literal prime tags, or twin-prime infinitude.
