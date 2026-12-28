# R48/49: true conditional cofactor centering, tag-uniform Fourier estimates, and the remaining density term

This note continues R47 on the **same genuine N-prime matrix** after false-N removal. A prime factor tag of the large row integer is denoted P, to distinguish it from the actual column modulus q and from any graph-lift high prime tag. All bounds use the actual conditional rough counts, not an independent cofactor model. Dirichlet GRH is the same external input as R31, R41 and R46. The matrix and all its actual source weights, residue, allocation, and N-prime zeros are kept.

Write p=mn=2eh+1, N=p+2, UV≈X, L=log X, R=X^σ, 0<σ<γ fixed, s=log S/log X>0 fixed with S<R. We use R47's true large m, genuine prime n and all ordinary/group factors below R. Use q for the full actual column modulus including the fixed class, so q≈U/S up to fixed class and log constants, with τ(q) log-bounded. Assume the strict q>V margin for the complete inverse-n Gram argument below. Put \(I_t(y)=1_{P^-(y)>X^t}\), \(w_y=\log y/L\), and \(d(y)=D_\gamma(w_y)/D_\sigma(w_y)\) on y>X^σ, with the finite actual rough-count density D_t of R31, interpreted as zero for height below t. The true continuous test is \(a(m)=I_\gamma(m)-d(m)I_\sigma(m)\). The R41/R43 real-cell replacement is unchanged. When a polynomial saving rather than arbitrary-log error is needed, use the continuous test or the already justified refined cell construction. The weighted full operator obeys \(\|\widetilde W\|^2\ll T_{*,Q}\), with
\[
 T_{*,Q}= UVH_QH_P^2/(\varphi(Q)^2L^6),\qquad \mathcal E_*=UT_{*,Q}/L.
\]
In the formulas below all fixed-class and harmonic/log factors may be absorbed into \(L^C\) when a strict power margin is kept. In particular \(U^2V\) and \(\mathcal E_*\) differ by fixed log/class factors, not a power of X. Write b_{c,ell} for the real weighted full-grid DFT, \(\sum_\ell|b_{c,\ell}|^2\ll(U/S)L^C\). There are \(O(U/S)L^C\) possible actual moduli/left tuples and O(V) right labels.

## 1. Exact conditional split (with a separately paid repeated-factor error)

For a genuine prime P>X^σ, m=Pr, r>1, and m in the true dyad, define
\[
\begin{split}
 B_P(m)&=\frac{\log P}{\log m}1_{P>X^\gamma}
              \{I_\gamma(r)-d(r)I_\sigma(r)\},\\
 C_P(m)&=\frac{\log P}{\log m}
       \{1_{P>X^\gamma}d(r)-d(m)\}I_\sigma(r),
\end{split}                                                   \tag{1}
\]
zero unless the indicated actual divisibility and r>X^σ hold. They are functions of the given factor tag, not of an independently sampled prime. All terms with r≤X^σ are zero. The true m-prime atom is \(A_\mathrm{pr}(m)=(1-d(m))1_{m\ \mathrm{prime}}\). On squarefree rough m,
\[
 a(m)=A_\mathrm{pr}(m)+\sum_P B_P(m)+\sum_P C_P(m),              \tag{2}
\]
by adding (1) and using \(\sum_{P\mid m}\log P=\log m\). Define (1) without requiring P∤r: their individual character estimates will then count the true r including its powers. The error in (2) on squareful rough m is O(1) pointwise, since even the sum of log weights of distinct factors is ≤1 and all ratios are bounded. Such m have count O(U/R) (sum U/P² for P>R, P≤sqrt(2U)). Thus their error under the original weighted adjoint has squared norm O(T_{*,Q}U/R)=o(\mathcal E_*), with a power margin. Restricting to squarefree rows in the actual matrix is equally permissible. No new factorization or independence estimate is used.

The B_P term has the critical property of a **conditional signed cofactor mean zero**. Uniformly for every subinterval J of the original m dyad, the R31 actual cofactor count and partial summation give
\[
 \left|\sum_{m\in J}B_P(m)\right|\ll (U/P)X^{-\sigma/2}L^C.     \tag{3}
\]
Apply that count at T=U/P, splitting at the fixed cutoff x^γ if necessary; D_t has only the harmless one-prime jump at height t, and the other finite simplex terms are bounded Lipschitz on the relevant fixed heights. In (1), whenever B_P is nonzero, both P and r exceed X^γ. Thus T≥X^γ/2, the cofactor denominator D_σ is bounded below there, and all multiplier variations are bounded uniformly, including a cutoff crossing. In particular B_P is identically zero for P≤X^γ; it is also zero when its whole cofactor dyad lies below X^γ. By contrast C_P need not be centered: for P≤X^γ it is exactly the negative density term there. Dropping it is not a valid parity comparison.

The actual density cancellation in the *sum* is exact at unweighted main-term level. For w>t the finite simplex densities satisfy the log-tag identity
\[
 wD_t(w)=1+\int_t^{w-t}D_t(w-z)\,dz                          \tag{4}
\]
(the integral is zero if w<2t). Indeed for each k-prime simplex let the sum of the k log heights be w; multiplying its integrand by this sum and using symmetry singles out a factor, leaving the (k−1)-prime density, with 1/(k−1)! normalization. The one-prime contribution is 1. Equivalently tag the actual prime by its log weight, and use the prime continuous density dP/log P; the log P cancels and dP/P=L dz. Hence in the continuous density of (2) all \(\sum B_P\) contributions cancel individually; the atom plus \(\sum C_P\) has exact continuous principal density zero by (4) at both t=σ and γ. Quantitatively, this latter sum has ordinary principal partial sum O(UX^{-σ/2}L^C) by (2), (3), \(\sum 1/P=O_\sigma(1)\) on the positive-power tag range, and the actual R31 principal bound for a. This does not cancel the density term in the true N-prime weights.

For the compact R47 band \(\mathcal I=[X^\delta,U/X^\epsilon]\), one can retain only those P in (1), keeping A_pr. The omitted physical terms are covered by R47, since their absolute pointwise weights are bounded by a constant times the omitted log-tag weights. The compact residual density of \(A_\mathrm{pr}+\sum_{P\in\mathcal I}C_P\) is explicit: it is the negative of the omitted C integral in (4). In fact its sup relative to D_σ(w) is \(O_{\sigma,\gamma}((\delta-\sigma)_++(\epsilon-\sigma)_++L^{-1})\), since D_t is bounded on the fixed positive heights, and the omitted z ranges have precisely those total lengths (with O(1/L) dyad endpoints). Subtract this relative drift times I_σ(m) if a separately centered compact density vector is needed. Its weighted tested squared norm is bounded by the square of that relative drift times \(O(\mathcal E_*)\). This extra correction is explicit and small when the real R47 tail margins allow δ,ε close to σ; not a claim of power-small drift for arbitrary fixed truncations. For clarity its stated continuous density is also a power-accurate unweighted main for any fixed exponent band: apply R31 (4) in the true r interval at each fixed P and use the bounded-variation log and density weights. The error sums to O(UX^{-σ/2}L^C) by the harmonic prime mass. Swap the remaining m integral and P sum; for each m the principal weighted prime measure ∑(log P)/P times the bounded-variation function of log P/L differs from its continuous log-height integral (with factor L) by O(X^{-σ/2}L^C), by GRH partial summation starting at X^σ. All constraints r>R and tag-band endpoints are actual intervals; the threshold discontinuities have bounded variation. This gives the explicit drift and the same principal error after its subtraction. The drift as a function of w_m has bounded variation on the dyad, by the same bounded simplex integrands and moving cutoffs, with the fixed positive D_σ denominator.

## 2. Relative cofactor character estimates and actual low-frame testing

On the scaled cofactor dyad T=U/P, every nonprincipal χ of polynomial modulus has, uniformly for polynomial Mellin times t and every J,
\[
 \left|\sum_{m\in J}B_P(m)\chi(m)(m/U)^{it}\right|
             \ll \sqrt{U/P}\,L^C.                              \tag{5}
\]
Here P itself is a unit at the actual modulus. Factor its character and apply the genuine fixed-rough GRH polynomial bound of R31 to r, with bounded-variation ratio in (1); the conditional cofactor weight is at the true scale T. Principal estimates (3) and the R33 curved-contour bound at T give polynomial-height Mellin bound \(O(L^C(\sqrt T+T/(1+|t|)))\). The latter holds for each exact cofactor rough test and bounded-variation multiplier by real partial summation. Combining it with (3) at low time and the separated-phase Mellin-Bessel argument of R33 proves, on every actual full-grid phase set of size O(S)L^C,
\[
 \sum_\ell\left|\sum_m B_P(m)\chi(m)e(\ell m/(qN_c))\right|^2
 \ll L^C\{(U/P)S+1_{\chi=1}(U/P)^2X^{-\eta_1}\}              \tag{6}
\]
with fixed \(\eta_1>0\), say any η_1<σ/4. Indeed split the principal Mellin integral at X^{σ/4}: the low-time integrated squared error from (3) and one partial summation is \(O(T^2 X^{-\sigma+3\sigma/4}L^C)\), and the high-time damping term is \(O(T^2 X^{-\sigma/4}L^C)\). The square-root term costs TS, and the same nonstationary tails as R33 apply on the rescaled interval since m/U=r/T. This proves the 1/P scale relative to the untagged nonprincipal grid energy; in particular no Q-factor loss from treating a cofactor support as U independent rows.

For example let \(\widetilde W_{\le F}\) be the actual individual-character conductor truncation cond(χ)≤F of the full columns, not an arbitrary selected χ-pair mask. The nonprincipal inverse-n Gram at fixed q and grid length has norm \(\ll L^C\min(V+F\sqrt V,q)\), by the genuine prime n GRH Gram and the alternative complete unit-residue Gram (our q>V assumption). The number of relevant characters is \(\ll F L^C\). Cauchy in the true DFT coefficients first, then use (6) and this Gram, exactly with the R37 weighted scale. Summing the O(U/S)L^C actual modulus tuples and allowing the principal separately gives
\[
\boxed{\quad
 \|\widetilde W_{\le F}^*B_P\|^2\ll L^C\left[
 \frac1P\min\{US(FV+F^2\sqrt V),U^2F\}
       +\frac{UVS}{P}+\frac{U^2V}{P^2}X^{-\eta_1}\right].\quad} \tag{7}
\]
The first term has the honest 1/P relative energy, the principal density-error term the stronger 1/P². This tests the actual matrix with all its N-prime zeros retained in b. Summing (7) over P costs only the harmonic tag mass for the first two terms. Thus at the earlier strict low-conductor cutoffs (e.g. F≤V X^{-c0}, or F≤sqrt(U/S)V^{1/4}X^{-c0} for fixed c0>0), the sum of the fixed-tag squared energies is power-small. One must not replace that sum of squares by a squared norm of the sum without further work. In particular it is not a bound on a fully mixed high-tag energy.

A different partial range really allows arbitrary column-dependent tag weights: replace the test in each physical column by \(\sum_{P\le P_{\max}} z_{c,P}B_P\), \(|z_{c,P}|\le1\). Apply (6) to each P and χ and use the actual coefficient norm sqrt(U/S)L^C. Division by φ(q) and summing the at most FL^C characters bounds one tested column by
\[
 L^C\left(FS\sum_{P\le P_{\max}}P^{-1/2}
      +\sqrt{US} X^{-\eta_1/2}\sum_P P^{-1}\right)
 \ll L^C(FS\sqrt{P_{\max}}+\sqrt{US}X^{-\eta_1/2}).
\]
The O(UV/S)L^C actual columns therefore prove
\[
 \boxed{\quad \sum_c\left|\left\langle\sum_P z_{c,P}B_P,
          \widetilde W_{\le F,c}\right\rangle\right|^2
     \ll U^2V L^C(F^2 S P_{\max}/U+X^{-\eta_1}).\quad}           \tag{8}
\]
This is a real mixed-tag control for arbitrary column-dependent tag selections in the stated small individual-conductor range \(F^2SP_{\max}<UX^{-c0}\). It requires no tag independence. With P_max≈U/X^ε this is F<X^{(ε−s)/2} with a margin. This smaller range is distinct from (7). It is not an assertion about the top modulus conductor.

## 3. A stronger **tag-uniform** additive Fourier estimate

Unlike the ordinary full-proxy Fourier estimate, one can prove arbitrary bounded prime-tag selection for the centered part. For every \(0<c<\min(\sigma,\epsilon)/6\), provided P≤U/X^ε, we have uniformly in θ and subinterval J,
\[
 \boxed{\quad
    \sum_{P\le U/X^\epsilon}
       \left|\sum_{m\in J}B_P(m)e(\theta m)\right|
                 \ll U X^{-c}.\quad}                             \tag{9}
\]
Equivalently the same bound holds when the true prime tags are summed with **any** complex coefficients z_P, |z_P|≤1 (fixed for that sum). In fact on all nonzero B_P one has P≤2U/X^γ, so the compact upper cutoff may be omitted and one can choose any ε<γ. This is not available for the uncentered C_P terms.

Here are details of the uniform estimate. Choose η=min(σ,ε)/3 and Dirichlet approximate θ by b/k+β, k≤U X^-η, |β|≤X^η/(kU). On k≤X^η all prime factors of k are below R; both P and r are units. Expand e(bPr/k) on r units. The normalized coefficients have sum of absolute values ≤sqrt(k), principal coefficient ≤1. In the cofactor at T, (3) gives principal partial sum \(TX^{-\sigma/2}L^C\), (5) gives nonprincipal sqrt(T)L^C. The remaining β phase costs at most 1+X^η/k by partial summation. As sqrt(k)(1+X^η/k)=O(X^η) on this range, the total absolute sum over tags is
\[
 \ll L^C X^\eta\left(UX^{-\sigma/2}\sum_P P^{-1}
              +\sqrt U\sum_{P\le U/X^\epsilon}P^{-1/2}\right)
 \ll U L^C\left(X^{-\sigma/2+\eta}+X^{-\epsilon/2+\eta}\right).  \tag{10}
\]
This works for arbitrary actual tag selection, even without prime character cancellation in P. On the minor denominators X^η<k≤UX^-η, sum with arbitrary z_P; split (1) into the two actual separated prime P/cofactor r terms with bounded coefficients. The factors log P/L and L/log(Pr) are handled respectively as a factor coefficient and a product partial summation. The cofactor ratio d(r) is itself a factor coefficient. Dyadic boxes P≈A,r≈B intersecting J have AB≈U, both A,B≫X^σ, and the exact product interval is retained. The R41 geometric-sum Type II bound for arbitrary bounded coefficients is
\[
 |\mathscr S|^2\ll (AB)^2L^C(A^{-1}+B^{-1}+k^{-1}+k/(AB)).
\]
It saves X^{-η/2} in the sum before absorbing logs. This argument makes no use of primality independence of P and r and permits arbitrary z_P. Therefore choosing their phases to align the individual Fourier sums proves (9) by duality, with the strict c margin. No Vaughan prime-only term is needed in this centered composite part.

For contrast, for a **fixed exponent interval/tag band** (not arbitrary selected primes) the aggregated B band also has the true nonprincipal Mellin bound sqrt(U)L^C: use dyadic boxes of P and r, on Re(s)=1/2 multiply the genuine nonprincipal prime polynomial for P by the R31 fixed-rough cofactor polynomial with bounded-variation d(r), log P weights and t twist. The product is log-bounded by GRH at polynomial heights. Perron to the actual product interval and partial summation for L/log m give the assertion. The same argument applies to the two separated pieces of the aggregate C band and to A_pr, so the full atom-plus-C residual has this nonprincipal bound as well. Its unweighted principal partial sum is small by §1; for compact recentering one uses the explicit bounded-variation drift there. By the same R41 major/minor proof (Vaughan for its prime term), this residual has the ordinary additive saving c<σ/6. For full B and full residual separately all earlier additive/character diagonal, low relative and selected individual-conductor bounds therefore apply. The cancellation of the B tag family in (9) is stronger: it does not require the z_P coefficients to be smooth, and remains true when they are chosen to align Fourier phases. For the C family such an assertion is false already at θ=0 (e.g. the low tags are all negative). The residual's smooth drift treatment does not replace the actual weighted density comparison.

## 4. True tag-group cross correlations and the actual R43 lag coefficient

Partition the prime tags P in (9) into any disjoint groups G, with optional fixed bounded individual tag coefficients. Write B_G for their sum, each supported on actual rough m. Pointwise \(\sum_G|B_G(m)|\ll1\) since the actual log weights sum to at most one; by (9), \(\sum_G|\widehat B_G(\theta)|\ll UX^{-c}\). Consequently, for the genuine lag transforms
\[
 F^{GG'}_{h;r,a}(\theta)=\sum_{m\equiv a\ (r)}
            \overline{B_G(m)}B_{G'}(m+h)e(\theta m),
\]
where r now denotes a relative divisor of the column modulus, Plancherel in h gives
\[
\begin{split}
 \sum_{G,G'}\sum_h|F^{GG'}_{h;r,a}(\theta)|^2
 &=\int_0^1\left(\sum_G|\widehat{\overline{B_G}1_{m\equiv a(r)}}(\xi+\theta)|^2\right)
           \left(\sum_{G'}|\widehat B_{G'}(\pm\xi)|^2\right)d\xi\\
 &\ll (U/r+1)U^2X^{-2c}\ll U^3X^{-2c}/r.                         \tag{11}
\end{split}
\]
Signs in the Fourier argument depend on the transform convention and have no effect on the bound. The derivative analogue is O(U^5 X^-2c/r) by applying the same proof with the first factor multiplied by 2πim. There is **no factor equal to the number of groups** in these bounds. One may add the single separately centered full density residual from §3 as one more group: its pointwise norm is bounded, and its own uniform additive estimate extends the Fourier square bound. For the proof of (11), groups are fixed globally, not chosen anew for each residue/lag; the coefficients contracting their responses can vary afterwards.

For any family of actual physical lag/phase samples indexed by c,k',j, suppose a group-pair coefficient matrix A_{c,k',j} is specified with Hilbert-Schmidt norm ≤H_0 uniformly. (The matrices are just coefficients in this statement; no assertion that the real graph contraction automatically has this bound.) Then
\[
 \left|\sum_{G,G'} A_{c,k',j}^{GG'}
               F^{GG'}_{k'q;r,\nu_n(r)}(j/(qN_c))\right|^2
    \le H_0^2\sum_{G,G'}|F^{GG'}_{k'q;r,\nu_n(r)}(j/(qN_c))|^2.
\]
The R43 local Sobolev step uses only (11) and its derivative analogue: separated frequencies *within* one grid, divisor multiplicity of each nonzero physical lag h, actual class ν_n(r) and actual true n labels. Thus its entire summed nonzero-shift bound survives for such a contraction with a factor H_0, since the actual lag coefficient still satisfies the exact DFT Parseval \(\sum_{k',j}|C_{c,j}(k')|^2\ll U^2L^C/S\). Specifically for a fixed full relative conductor f and r|f and columns f|q the contracted nonzero-shift bound is
\[
      \boxed{\quad\ll H_0 U^2V X^{o(1)}\sqrt S X^{-c}\sqrt{r/f}.\quad} \tag{12}
\]
Its Möbius sum has the usual divisor cost. This is a genuine simultaneous tag-pair estimate for actual subgroup lag geometry; it pays bounded-HS contractions (or polynomial H_0 small enough compared to the explicit saving), even if their coefficients vary with the actual sampled lag and column. The unrestricted all-ones matrix of tag pairs itself has HS norm equal to the number of groups; (11) does not license dropping that factor. For an ordinary unmasked global sum of the B_P one uses the scalar uniform Fourier bound (9) directly, not the HS estimate with this oversized coefficient. Nor is the full far cross-conductor physical Gram such a bounded-HS sampled contraction merely by its dimension or by high-prime tag uniqueness.

A complementary stronger variant is available for **fixed operator contractions**. If the coefficient matrix A on group indices is fixed over h and θ, Plancherel directly on the contracted sum, rather than entrywise, gives
\[
 \sum_h\left|\sum_{G,G'} A^{GG'} F^{GG'}_{h;r,a}(\theta)\right|^2
  =\int_0^1|v_{r,a}(\xi+\theta)^* A v(\pm\xi)|^2d\xi
  \ll \|A\|_{\rm op}^2 U^3X^{-2c}/r,                           \tag{13}
\]
with the appropriate conjugations in v and with the same derivative bound. Here v is the vector of true group Fourier sums and v_{r,a} that of the restricted group sums. This follows from the same vector square-sup and integrated square in (11). In (12) one may therefore use operator norm H_0 instead of HS norm when A is fixed for each f,r,type,n (so it is constant when assembling all actual q, lag and frequency samples at that fixed type,n). This includes fixed dense unitary contractions and does not cost the number of groups. A family of J such fixed matrices, selected at each actual sample, can be paid with a factor sqrt(J) by summing their squared sampled bounds before Cauchy. It does not handle unrestricted q-dependent matrices or varying lag phases, except by paying that actual family size or the previous pointwise HS norm. The exact all-ones unrestricted coefficient has operator norm equal to the number of groups as well.

## 5. Exact limitation

The actual weighted problem has been separated into a cofactor-centered composite term with the tag-uniform bound (9), and a bounded smooth-density coefficient on genuine factor tags **plus the true prime atom**, whose unweighted density cancels exactly by (4). The same real N-prime matrix and all weights are used in (7), (8), (12). These furnish the relative 1/P fixed-tag grid/energy scale, an arbitrary column-dependent tag selection range, and a group-pair HS contraction range, rather than a synthetic low-rank argument. At a highly rough cutoff γ where two γ-large factors cannot fit in m, B is identically zero; the entire original problem then lies in the density-plus-prime residual. Even where B is present, the full mixed graph/column comparison and the original weighted density residual remain separate and unproved. Fixed-prime-tag contraction without the proper normalized all-tag cross bound, or cancellation of a density only in an *unweighted* model, does not suffice for a twin-prime lower bound.
