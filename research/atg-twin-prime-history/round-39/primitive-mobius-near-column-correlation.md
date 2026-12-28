# R39: the exact primitive Möbius kernel removes near-column interactions

This note concerns the natural branch-weighted physical matrix of R37 on the **actual R-rough row support**, after the genuine fixed-power proxy redesign. Every q=2ed is R-smooth, the actual n are true primes above R, and the original e/h slots, group marks, cutoff and optional parity are retained in the weight. We use the already established weighted short-AP interpolation and primitive conductor components (R34, R36, R37). No external distribution result is used in the near-interaction bounds below. They apply to the exact dense primitive components, not to unweighted AP indicators substituted for the actual columns. They locate a part of the residual column Gram that is small at the natural scale; the signed α projection onto the surviving high spectrum is still unproved.

Use U V≈x, U/V power-large, S=x^ε (or fixed log slack with the corresponding interpretation), D≤x^θ, actual e∈[U/(DS L^{C_s}),U/(DS)], q=2ed≈U/(S L^{O(1)}). Retain the harmless R34 physical trimming τ(mn+2)≤L^C at nonzero original rows, with its already proved negligible signed mass; consequently nonempty actual q and their divisors have log-bounded divisor count. The results may alternatively be read with x^{o(1)} losses where fixed power margins absorb them. Let c denote one actual column (d,e,n), and c_{d,e} its natural scalar weight of R36–37. Its weighted column W̃_c=W_c/√c_{d,e} has exact short-grid interpolation g̃_c(m), whose normalized squared DFT coefficients are ≪(U/S)L^C by R37. There are O(S L^C) DFT coefficients. Thus uniformly on the m-dyad,

\[
                   \sup_m|\widetilde g_c(m)|\ll\sqrt U L^C.         \tag{1}
\]

This is true on every real position, including the off-grid positions used by primitive components. No differentiability of the physical row values is assumed. We keep the full actual same c weights at their exact AP grid points.

## 1. Exact primitive kernel on the actual units

Let b=q/f be an actual complementary divisor, f>V a primitive conductor, and s=(f,d). By the actual original congruences the type constant satisfies c_s=−2 mod s and c_s=1 mod f/s, with (s,f/s)=1. Extend each component by zero outside the R-rough ambient rows. On that ambient the values m,n are units mod f, so exact primitive orthogonality gives

\[
 \begin{split}
 \widetilde W_{c,b}(m)&=\widetilde g_c(m)\,K_{f,s,n}(m),\\
 K_{f,s,n}(m)&=\frac1{\varphi(q)}
       \sum_{\chi\bmod f}^{\rm primitive}\overline\chi(c_s)\chi(mn)\\
 &=\sum_{t\mid f}\mu(t)\frac{\varphi(f/t)}{\varphi(q)}
                         1_{mn\equiv c_s\;(f/t)}.                           \tag{2}
 \end{split}
\]

Indeed the sum of all characters modulo a divisor is the sum over the induced primitive characters of its divisors; Möbius inversion gives the last equality on genuine units. The coefficient is at most L^C/(bt) in modulus, since f=q/b and q/φ(q) is at most a log power. Formula (2) remains exact when a prime power divides e or f, and t need not include every prime of f. The squarefree Möbius support handles the exponent decrease correctly. For top b=2, f=ed is odd and φ(q)=φ(f), as intended.

The following arguments use this **signed Möbius kernel exactly**. In the upper estimates we will sometimes take absolute values termwise after the physical intersections have been counted; that gives a legitimate upper on the actual mixed column entry, not an independent-prime-slot approximation. Work on an expanded index (c,b) for the kept complement family, and denote by Z the matrix whose columns are W̃_{c,b}. Its physical summed residual is W̃_R=Z C, where C copies each original column coordinate to all its retained b indices. Crucially ||C||²≤max_q τ(q)≤L^C. A small norm of any part of the expanded **column Gram** Z*Z consequently remains small after applying C* and C. This distinction from row Gram is needed when interpreting the conclusions below.

## 2. Actual large common conductor: n mismatch forces a small intersection modulus

Fix two expanded columns (c,b),(c',b') at f=q/b, f'=q'/b'. Let G=(f,f'), and consider terms r=f/t, r'=f'/t' of their exact kernels. Write G'=(r,r'). An actual common ambient row m must satisfy

\[
                         mn=c_s\;(r),\qquad mn'=c_{s'}\;(r').               \tag{3}
\]

For n≠n' these imply a useful restriction on G'. On the part of G' away from primes of d or d', both constants in (3) are 1. Remove from G' all primes of d or d': their total modulus is at most d d', because if such a prime occurs in G' its valuation there is at most one (each divides at least one of f,f' on its squarefree d-side). The remaining modulus divides n−n', since m is a unit there. As n,n' lie in the same V dyad and are distinct,

\[
                      G'\ll V D^2=:V_* .                                  \tag{4}
\]

Also elementary valuation comparison gives G'≥G/(tt'). Thus when the intersection is nonempty with n≠n', necessarily tt'≥G/O(V_*). The simultaneous two congruences (3) either have no solution, or prescribe one integer class of m modulo [r,r']=rr'/G'. Before even imposing R-roughness, its number of rows in I is ≤U G'/(rr')+O(1). Applying (1) to the two actual weighted interpolation amplitudes and using (2) now yields the mixed entry bound

\[
 \boxed{\quad
 |\langle\widetilde W_{c,b},\widetilde W_{c',b'}\rangle|
  \ll \frac{U L^C}{bb'}\left(\frac{U V_*}{ff'}+\frac{V_*}{G}\right)
                         \qquad (n\ne n').\quad}                          \tag{5}
\]

In detail the product coefficient of a t,t' term is ≪L^C/(bb'tt'). Its CRT main upper times that product is U G'/(bb' f f') times a log power, at most the first term in parentheses times 1/(bb'). Its rounding upper is at most V_*/(bb' G) by the forced lower bound on tt'. There are at most log-power many terms by the retained divisor bound. Thus even the short-progression rounding has a genuine near-common-conductor saving, not an averaged-density assumption. The two different d-types are fully paid in V_*. For the same n we simply use the actual weighted column norm from R37, giving

\[
         |\langle\widetilde W_{c,b},\widetilde W_{c',b'}\rangle|
                                \ll U L^C/\sqrt{bb'}.                      \tag{6}
\]

### Aggregate control of the near-common-conductor column Gram

Keep complements b≤B_0, where B_0=√(U/(VS)) times fixed log powers, the actual kept high range after R36–37. For a parameter B≥1 call a pair near in common factor when G≥max(f,f')/B. Allow B to be a large log power or a small fixed power, with precise margin below. Since f=q/b, f'=q'/b', the expression (5) in this near case is bounded by

\[
                L^C\big(V D^2 S^2+V D^2 S B/\max(b,b')\big).              \tag{7}
\]

For a fixed f there are at most O(B τ(f)) possible distinct near f': choose f/G≤B as a divisor of f and then f'/G≤B. For fixed f',b' there are at most τ(q') choices of actual (d',e') because q'=b'f'=2e'd'. Nearness also implies f'≥f/B and therefore b'≤B b L^C. The total row contribution to the near-column Gram from n'=n is, by (6), at most

\[
                       U B^{3/2}L^C,
\]

using ∑_{b'≤B b L^C}(bb')^{-1/2}≪√B L^C. For n'≠n use (7), the O(V) possible n' values (no statistical prime-count lower needed), and b'≤B_0. Thus the Hermitian matrix N_gcd consisting of **all** expanded Gram entries on these near pairs, with other entries zero, has

\[
 \boxed{\quad\|N_{\rm gcd}\|\ll L^C\big(UB^{3/2}
                   +B B_0 V^2D^2 S^2+B^2 B_0 V^2D^2 S\big).\quad}         \tag{8}
\]

The estimate is by the absolute row sums; Hermitian symmetry gives the same columns. It includes same f, same q, repeated physical n and all kept b. Multiplying by C* and C costs only a fixed log power. Relative to the natural weighted T_*=UV H_QH_P²/L^{2k}, k=2,3, the three displayed ratios are, up to log powers,

\[
               B^{3/2}/V,\qquad B D^2 S^{3/2}\sqrt{V/U},\qquad
               B^2 D^2 S^{1/2}\sqrt{V/U}.                              \tag{9}
\]

They are power-small for B any fixed log power in the strict actual triangle range U≥V^{3/2}(DS)^{9/2}x^{c_0}. For example the second ratio is at most B V^{-1/4}D^{-1/4}S^{-3/4}x^{-c_0/2}, and similarly for the third. One may also take B=x^δ with δ>0 fixed sufficiently small (e.g. δ<b_*/16 under V≥x^{b_*}). This is a rigorous removal in column-space operator norm of actual large-common-factor interactions at the natural weighted threshold. It is not an assumption that original column values from two n's had independent prime factors.

## 3. Actual additive-near q or f: a separate row-sum saving

There is an independent near estimate that does not require their large common factor. Fix one expanded (c,b), and fix f',b' (thus q'=b'f') and an admissible pair d',e'. Use (2) for both columns, but fix t,t' before summing over n'. On the left residue r=f/t there are at most O(1+U/r)≪S b t L^C possible m. For each actual ambient m the right congruence determines n' modulo r'=f'/t' (m is a unit), so among its dyad there are at most 1+V/r' choices. True prime restrictions can only reduce this count. Using (1), the product of the two kernel coefficients, and summing t,t', we obtain for fixed f',b',d',e'

\[
 \begin{split}
 \sum_{n'}|\langle\widetilde W_{c,b},\widetilde W_{c',b'}\rangle|
 &\ll U L^C\sum_{t\mid f,t'\mid f'}\frac{(Sbt)(1+Vt'/f')}{bb'tt'}\\
 &\ll US L^C/b' \qquad (f'>V).                               \tag{10}
 \end{split}
\]

The last bound follows from the fixed log divisor counts and V/f'<1. It includes both equality and inequality patterns of n,n', and no density discrepancy in the short m residue classes is needed. There are at most τ(q') possible d',e' for fixed q'. If we fix f' and sum all admissible b' (not only the kept small complements), their reciprocal sum up to polynomial height is O(L). If instead fix q', the b' lie among its divisors and the bound is the same or better. Thus for each fixed **f'** or fixed **q'**, the row contribution after summing all other allowed indices is O(US L^C).

Let N_add be the expanded column Gram restricted to any pairs satisfying either |f−f'|≤H, or |q−q'|≤H, or their union, for H≥1. The number of possible integer counterpart values in either short interval is O(1+H). Consequently

\[
                       \boxed{\ \|N_{\rm add}\|\ll US(1+H)L^C.\ }        \tag{11}
\]

After C*·C the same log-power estimate holds. Its relative factor at the natural scale is S(1+H)/V up to log powers. In particular additive-near comparisons of both the actual q-values and the conductor values, including equal values and all their complement groups, are small for H≤V/S times a fixed negative power of x. This is unconditional physical row-envelope counting, not a Fourier asymptotic for the original many-prime history weight.

## 4. The far-CRT contracted discrepancy remaining after both removals

Take B,H in the verified margins above and remove the union of those near-pair entries from the expanded column Gram. The overlap of the two removals has a norm bounded by either corresponding absolute row-sum estimate, so their union remains small. In the exact kept residual physical comparison W̃_R=Z C, write

\[
 W̃_{\mathcal R}^*W̃_{\mathcal R}=C^*(N_{\rm near}+K_{\rm far})C,\qquad
                        \|C^*N_{\rm near}C\|\ll T_* x^{-c}                \tag{12}
\]

up to fixed log powers and a strict power margin c>0. Thus high singular values, if present in this residual, require substantial contributions from the **far** pairs. This is a statement in column space: nonzero singular values agree with those of the row-space PSD Gram, but (12) by itself does not control the projection of α onto its left singular vectors. We record the exact arithmetic discrepancy for the far entries, rather than assert a generic norm for them.

In particular a far pair has f≠f'. Put \(Q_{ff'}=\mathrm{lcm}(f,f')\), and use the actual rough-row weight \(w_{cc'}(m)=\overline{\widetilde g_c(m)}\widetilde g_{c'}(m)\), with the original cutoff in m. For divisors r=f/t,r'=f'/t' in (2), let a_r,a'_{r'} be the corresponding unit m classes from (3). If compatible let l=[r,r'] and a the unique class modulo l combining them. Define the **actual weighted rough CRT discrepancy**

\[
 \Delta_{r,r'}=\sum_{m\in I\atop P^-(m)>R,\ m\equiv a\;(l)} w_{cc'}(m)
           -\frac1{\varphi(l)}\sum_{m\in I\atop P^-(m)>R}w_{cc'}(m),         \tag{13}
\]

and define it to be zero if those prescribed classes are incompatible. Because f,f' are R-smooth, all rows in the comparison are units modulo Q_ff'. In the **complete unit group** U_{Q_ff'}, the normalized mean of the product of the two primitive kernels is zero when f≠f': no primitive characters of distinct conductors can induce the same character on this group. Therefore the exact far-entry identity is

\[
 \boxed{\quad
 \langle\widetilde W_{c,b},\widetilde W_{c',b'}\rangle
  =\frac1{\varphi(q)\varphi(q')}
       \sum_{t\mid f,t'\mid f'}\mu(t)\mu(t')
                   \varphi(f/t)\varphi(f'/t')\,\Delta_{f/t,f'/t'}.\quad}      \tag{14}
\]

Indeed a compatible CRT class modulo l lifts to φ(Q_ff')/φ(l) unit classes modulo the common full modulus. Summing the main terms in (13) with the exact Möbius coefficients is precisely that complete-group mean and vanishes. This cancellation is exact for **each pair of distinct primitive conductors**, with no assumption about prime distribution in the actual interval and no approximation of its weights. Formula (14) has the actual weighted rough input, the short-progressions interpolation and the specific right n-labels throughout. In the far region the modulus l of a typical small-t,t' term can exceed U, in which case its true row intersection may be a singleton, and the needed aggregate control of these paired CRT discrepancies is not furnished by individual AP estimates for smaller moduli. They must not be replaced by their complete-period means on a short interval.

The genuine positive results here are (8) and (11), which remove two substantial specified near portions of the remaining high-cofactor **column Gram** at operator precision on the true weights, and the exact far reduction (14). They go beyond the earlier selected-conductor frame removals, as they also remove cross interactions between many different conductor values in these near configurations. However they do not bound the far contracted discrepancy (14) or give the left-singular-vector α projection of the real residual. In particular no full fixed-power shifted comparison, second-neighbor roughness upper bound or twin-prime lower bound is proved.
