# R34: sparse families of actual high-conductor column blocks

This note analyzes the actual unseparated weighted column matrix of R32, with either fixed logarithmic slack S=L^K or polynomial slack S=x^ε, and the R31 fixed-power rough support. It extends the R33 phase decomposition in one direction: an **entire primitive-conductor block** of the real columns, although its character expansion is dense, has small operator norm once its conductor exceeds the n scale. The same holds for the sum over a specified not-too-large set of such conductors. This is unconditional finite arithmetic (apart from using the already compatible R31 support if one wants that proxy). It does not assert that the actual positive exceptional eigenspace uses only a small number of conductors.

Use UV≈x, U/V power-large, D≪x^θ, E=U/(DS), d~D squarefree coprime 6, E L^{-C_s}≤e≤E. Fix the original geometry; all constants in log powers below are independent of S, allowing K to be chosen large after the accuracy or ε fixed small as in R32. The actual columns c=(d,e,n) have support on one unit class modulo q=2ed≈U/(S L^{O(1)}), and n lies in a dyad [V,2V). Their actual bounded weights W_c(m), including all factor slots, cutoffs, and possible parity, are zero at missing rows. For fixed m,n,d the sum of their absolute weights over e is ≤L^{C_A}, by the physical allocation's partition of its fixed candidate weight. We work on the actual R-rough rows, R=x^σ, with every prime dividing q less than R as in R31; therefore all those rows are units. If desired use the actual prime n cohort, but the norm estimates in this note also hold with all original admissible n.

## 1. A high conductor fixes an n-label up to the mask type

For a primitive conductor f dividing q define its **type** s=(f,d). Since (e,d)=1 and d is squarefree coprime 6, s is squarefree, coprime to 6, and (s,f/s)=1: any prime of f also dividing d occurs to exponent one in f. The original AP condition has m n≡1 mod 2e and m n≡−2 mod d. Consequently on the modulus f its right side is exactly the unit c_s determined by

\[
                   c_s\equiv -2\pmod s,\qquad c_s\equiv1\pmod {f/s}.             \tag{1}
\]

If two genuine columns c,c' with f|q,q' share a row m, then on these conductors their n labels satisfy

\[
                         c_s^{-1}n\equiv c_{s'}^{-1}n'\pmod f.                   \tag{2}
\]

In particular for equal type and f>V the n labels coincide. This handles the possible difference of the two outer d divisors without incorrectly assuming f|(e,e'). When f>4D²V the same conclusion holds **across types**: (2) gives n≡n' modulo f/lcm(s,s'), since the two constants agree there. This modulus exceeds V, so n=n'; since n is a unit at f, c_s=c_{s'}, and the distinct constants 1 and −2 modulo any prime of s△s' (none divides 3) force s=s'. More generally the multiplicity

\[
 \nu_f=\max_{u\in(\mathbb Z/f)^\times}
           \#\{(s,n):\ \text{admissible type and dyad label},\ c_s^{-1}n=u\pmod f\}
\]

is at most τ(f)(1+V/f) up to an absolute constant, since each fixed s prescribes one n class. In particular ν_f≤τ(f) for f>V (the half-open n dyad has length V), and ν_f=1 if f>4D²V and the admissible family is nonempty. Empty families have no contribution. These are statements about actual arithmetic labels, not random independent conductor phases.

### An optional physical trimming to keep log-uniform constants

We may omit actual rows with v=mn for which τ(v+2)>L^B, B fixed sufficiently large after the desired accuracy. Directly in the original aggregate signed bilinear, using the absolute e-weight sum and bounded test coefficients, this removes at most

\[
 L^C\sum_{v\asymp x}\tau(v)\tau(v+2)1_{\tau(v+2)>L^B}\ll_A x L^{-A} .           \tag{3}
\]

Use any sufficiently high fixed divisor moment and Markov. The constants in this estimate are independent of S by the physical weight partition. This is a controlled deletion of actual terms, not a claim of operator-norm smallness for the deleted matrix. On the retained matrix, every column that is nonzero somewhere has τ(d)≤L^B. Also τ(e)≤2^{Ω(e)}≤L^C from the fixed geometry's O(log L) ordinary slot occurrences, including repeats. Thus τ(q) and τ(f) are log-bounded uniformly. The R32 entry, diagonal, absolute triangle-count and class-correction arguments apply to the retained actual subset with the same bounds (support is only reduced, physical weights not enlarged); one can recompute its rank bound. Alternatively omit this trimming and use a uniform x^{o(1)} divisor bound in the statements where only a fixed polynomial margin is needed. The estimates below with L^C are for the retained comparison, with (3) already paid.

### Literal physical column families

Let W_{\mid f} denote the matrix formed by keeping the full columns W_c with f|q_c. At any row m, there are at most τ(f) possible n labels across types when f>V, by (2). At one such n, the number of possible d is ≤τ(mn+2), and at each d the full e-weight sum is ≤L^{C_A}. In the retained matrix the row absolute sum is therefore a log power, whereas the column absolute sum is O(S L^C) by the actual short AP length. Schur gives

\[
                       \|W_{\mid f}\|^2\ll S L^C \quad(f>V).                  \tag{4}
\]

At f>4D²V the n-uniqueness holds without summing types. For a set F of J specified such conductors, the Gram of the **union** of their physical column families is positive semidefinite bounded above by sum_{f∈F} W_{\mid f}W_{\mid f}^*: a shared column is counted only once on the left and at least once on the right. Hence its norm is O(J S L^C). This is not yet a norm estimate for their *character components*, which are not sparse on the AP supports. We prove that separately next.

## 2. Actual primitive-character components: a common phase synthesis proof

For each column c interpolate its exact grid as in R30/R33,

\[
 W_c(m)=g_c(m)1_{m\equiv a_c(q_c)},\qquad
 g_c(m)=\sum_{\ell<S_c}b_{c,\ell} e(\ell(m-m_c)/(q_c S_c)),\quad
                          \sum_\ell|b_{c,\ell}|^2\le L^C .                  \tag{5}
\]

The grid has S_c=O(S L^{C_s}) points; all absent actual points on this grid are interpolated with zero weight. On the R-rough row space every induced character modulo q agrees exactly with its primitive character. Thus define the **exact primitive-conductor component** at f by

\[
 W^{(f)}_c(m)=1_{f\mid q_c}\frac{g_c(m)}{\varphi(q_c)}
                  \sum_{\chi\!\!\pmod f}^{\rm primitive}
                        \overline\chi(c_s)\chi(n)\chi(m) .                    \tag{6}
\]

The actual W is the sum of (6) over its divisors' primitive conductors, by exact unit character orthogonality. Formula (6) is dense in m in general; (4)'s row disjointness is not used as though it held for (6).

**Uniform common modulation in operator norm.** Let N=U+O(1) be the integer length of the common m interval, u_0 its initial integer, and t=(m−u_0)/N. The actual scaled phase frequencies λ_{c,ℓ}=ℓ N/(q_c S_c)=ℓ+O(1), since S_c is one of the two possible integer lengths of that AP grid and q_c S_c=N+O(q_c). Absorb the initial phase into b. Taylor expand e((λ_{c,ℓ}−ℓ)t) to degree J_0=ceil(C_0 L/log L), with C_0 taken sufficiently large for any prescribed fixed inverse power x^{-A}. Uniformly on 0≤t≤1, the factorial tail is x^{-A} times any further prescribed fixed inverse power (increase C_0), because |λ−ℓ|=O(1). Cauchy in the at most polynomially many ℓ in (5) thus gives a power-small uniform error. The approximation is of the form

\[
           \widetilde g_c(m)=\sum_{0\le\ell\le M,\ 0\le j\le J_0}
                         B_{c,\ell,j} e(\ell t)t^j,
        \quad M\ll S L^{C_s+O(1)},\quad
                         \sum_{\ell,j}|B_{c,\ell,j}|^2\ll L^C.                \tag{7}
\]

The coefficient bound follows from (5) and the squared sum of the Taylor coefficients (C^j/j!)², bounded independently of j. This common dictionary is used only for an **upper synthesis norm**; no Gram lower bound for the possibly ill-conditioned polynomial-phase family is assumed. Unlike an arbitrary-log-error periodic approximation, (7) has power-small error on the entire interval, including endpoints, for either slack regime. In (6) this error is multiplied by at most N_primitive(f)/φ(q_c)≤1. For a sum over any set F of conductors the total per-entry error is at most τ(q_c)x^{-A}. There are polynomially many actual rows and columns, so the total Frobenius error, hence its operator norm, is smaller than any desired fixed inverse power after increasing C_0. Thus we may prove the subsequent bounds using (7) and then return to the **exact** (6). No endpoint deletion or new spectral approximation assumption is needed.

**The fixed-f synthesis norm.** Let A_f synthesize the vectors χ(m)e(ℓt)t^j, for primitive χ mod f and the common indices in (7), on the R-rough rows. Then

\[
                            \|A_f\|^2\ll U L^C.                              \tag{8}
\]

Indeed it suffices to enlarge to the full dyad and use Cauchy over the J_0+1 log-power polynomial terms, since |t^j|≤1. For a fixed j and a residue a modulo f, group the m's with m≡a(f). The integer phase test is a trigonometric polynomial F(t)=sum_{ℓ≤M}u_ℓ e(ℓt), evaluated at points of spacing f/N. Its squared sample sum is ≪(N/f+M+1)sum|u_ℓ|². To verify this elementary bound, split any circular wrap-around pair if needed, integrate |F|² on disjoint arcs of length comparable to f/N at the sample points, and add its total variation. The latter is ≤2||F||₂||F'||₂≪M∑|u_ℓ|² by Fourier orthogonality. The split point alone costs ≤(M+1)sum|u_ℓ|². In the present case u_ℓ at residue a equals sum_{χ}z_{χ,ℓ}χ(a); summing over a and using exact orthogonality on U_f gives the bound φ(f)(N/f+M+1)sum|z_{χ,ℓ}|². Since f≤q≈U/(SL^{O(1)}) and M≪S L^C, we have fM≪U L^C. This proves (8), including the log-power polynomial factor. Restricting to R-rough rows cannot increase it.

**The exact coefficient incidence estimate.** For each c of type s and fixed n with f|q_c, the coefficient vector in the synthesis (7) is B_{c,ℓ,j}χ(c_s^{-1}n)/φ(q_c). For this type the number of possible (d,e) is O(U/(Sf)). Indeed d is a multiple of s, so there are O(D/s) choices; f/s divides 2e, so at most O(E s/f) choices, since a viable type requires f/s≤2E. Their product is O(DE/f), with DE=U/S. This is only a range count of actual columns, and does not assume factorizations of alternative e's. Uniformly for each admissible (s,n), therefore,

\[
 \sum_{c:\,s,n,\ f\mid q_c}\frac{\sum_{\ell,j}|B_{c,\ell,j}|^2}{\varphi(q_c)^2}
                          \ll\frac S{Uf} L^C .                              \tag{9}
\]

Let B_f be the coefficient map from actual column vectors x to the dictionary (7),(8). First group x by (s,n) and set y_{s,n,ℓ,j}=sum_{c:s,n,f|q_c} B_{c,ℓ,j}x_c/φ(q_c). Cauchy and (9) bound ∑|y|² by (S/(Uf)) L^C∑_{c:f|q_c}|x_c|². Then transform each ℓ,j over the complete unit character group mod f using (2). The possible residue c_s^{-1}n has multiplicity at most ν_f. Grouping equal residues by Cauchy, complete character orthogonality bounds the squared norm of this second transform by ν_f φ(f)∑|y|²; restricting to primitive characters only decreases it. Consequently

\[
                    \|B_f x\|^2\ll \nu_f(S/U)L^C
                                  \sum_{c:f\mid q_c}|x_c|^2.                 \tag{10}
\]

This is where the small n range and the actual inverse-residue classes enter; a generic dense endpoint family has no reason to satisfy (9),(10). The proof accounts explicitly for different outer d's by s and ν_f.

Combining (8),(10), with the uniform approximation error already paid, gives the promised actual dense-block estimate

\[
 \boxed{\quad \|W^{(f)}\|^2\ll S\nu_f L^C
                   \quad\text{and in particular}\quad
                  \|W^{(f)}\|^2\ll S L^C\quad(f>V).\quad}                  \tag{11}
\]

The last bound uses the optional divisor trim to pay ν_f≤τ(f); if f>4D²V, ν_f=1 and the same log-power estimate before trimming needs no worst-case τ(f) bound. The estimate extends with factor τ(f)(1+V/f) to lower f. It concerns the full actual weighted interpolation along the short AP, not only its unweighted AP indicator.

## 3. A selected sum of conductor components: linear, not quadratic, loss

Let F consist of J specified conductors f>V, and write W_F=sum_{f∈F}W^{(f)}, **a sum of component matrices on the same column index space**, not a union of disjoint supports. The linear estimate follows without assuming independence of their row vectors. In the approximation just used write A_F as the horizontal concatenation of A_f and B_F as their coefficient maps B_f stacked vertically. Then ||A_F||²≤sum_f||A_f||²≪J U L^C by (8). More importantly, (10) gives

\[
 \|B_F x\|^2=\sum_{f\in F}\|B_f x\|^2
    \ll(S/U)L^C\sum_{f\in F}\sum_{c:f\mid q_c}|x_c|^2
    \ll(S/U)L^C\|x\|^2,                                                    \tag{12}
\]

because each column has at most τ(q_c) log-bounded conductors on the retained matrix. Thus no factor J is paid in the coefficient norm. Returning to exact components by the power-small uniform Taylor error gives

\[
 \boxed{\qquad\|W_F\|^2\ll J S L^C .\qquad}                                  \tag{13}
\]

Equivalently one can use Cauchy at each **same actual column** in the adjoint pairing, allowing at most τ(q_c) components in that column, followed by (11). This gives the same linear bound and makes clear why neither independence nor disjointness of the dense row supports is needed. Before trimming the same argument gives an x^{o(1)} multiplier, enough for strictly polynomial margins.

An exact operator-level consequence at the R32 physical threshold: the original concatenated matrix satisfies ||W||²≪VS L^C. Hence W'=W−W_F obeys

\[
 \|WW^*-W'W'^*\|\le 2\|W\|\|W_F\|+\|W_F\|^2
                       \ll S(\sqrt{VJ}+J)L^C .                             \tag{14}
\]

Replacing Gram by off-diagonal Gram costs at most a factor two in this bound, since the operator norm of the removed diagonal is at most that of the corresponding Hermitian matrix. The same control with a fixed log-power cost holds after the original separate d residue-class compressions: for fixed d use the row-shift/character estimate directly and sum, or use the following sharper aggregate coefficient bookkeeping. At fixed d, ν_f can be replaced by 1 for f>V (the type s is then fixed), the number of e for a fixed n is at most O(E s/f). Its B-map bound is ≪(S/U)(s/D) L^C, with s=(f,d). The sum of s over d can be as large as D times a divisor log-power for f smooth: sum_{d~D}(f,d)≤sum_{a|f,a≤2D}φ(a)·O(D/a)≪D τ(f). Thus the fixed-f compressed column quadratic after the separate Q_d factors can be summed at the same level S L^C, using ||Q_d||≤1 on each term. Cauchy over the at most τ(q) components per column then yields (13) for the separately compressed W_F as well. The original compressed W norm is still ≪VS L^C by the physical per-d Schur bound and sum 1/d. Applying (14) directly to these compressed Gram terms and bounding the compressed diagonal correction per d gives again the stated aggregate error (for the diagonal use that each uncompressed d-block difference is bounded by S sqrt{(V/d)·∑_{f∈F}s_f/D} times a log power, and Cauchy over d with ∑1/d=O(1), ∑_d∑_f s_f/D≪J L^C). Thus the removal is small on the actual R32 compressed operator too whenever J≤V/L^B for sufficiently large B. Details of the per-d bound are below for clarity.

For fixed d, use (8) and the e-count O(E s/f) at fixed n in (9): the squared coefficient norm is ≤(S/U)(s/D)L^C, and hence ||W^{(f)}_d||²≪S(s/D)L^C for f>V. Cauchy in the actual columns gives ||W_{F,d}||²≪(S/D)(∑_{f∈F}s_f)L^C. Compare this with ||W_d||²≪(V/d)L^C, and use (14) with these norms. Sum over d, using the elementary gcd sum above. This proves ||sum_d Q_d(G_d−G'_d)Q_d||≪S(sqrt{VJ}+J)L^C, since Q_d is contractive and G'_d is the off-diagonal Gram of W_d−W_{F,d}. No unjustified compression of a single already-summed operator is involved.

In particular for any prescribed A, a selected set J≤V/L^B of high conductors may be removed with operator error O(VS L^{-A}), choosing B large after A and the fixed weights. This works even if the set F was selected with knowledge of the actual weight matrix: the estimates are uniform in the family. It is stronger than a pairing bound tested on α alone. In the power-rank range of R32 the numerical bound r≪(U/V)S^{-2}L^C may itself be smaller than V by a power (for v>(1−2ε)/3 with polynomial S=x^ε and fixed margin, or the analogous range at fixed log slack). Even removing **any** such r conductors does not substantially change the original high spectrum at the relevant VS threshold. This demonstrates why one should not expect a sparse-conductor explanation of a high positive mode merely from the rank count: that mode can be built from contributions of many different conductor components. It does not prove that its vector cannot be expressed in another sparse mode dictionary, nor that the actual α is orthogonal to it.

## Scope

The new unconditional structure is (2), (4), and particularly the dense primitive-component bounds (11)–(14) on the actual R-rough physical support, allowing a **specified** small family of high conductors to be removed in operator norm. The common modulation in (7) is only a tool for an upper synthesis bound, valid to power-small operator error; it does not impose a lower Gram condition or a generic sparse-vector premise. The separate R33 sparse primitive-mode projector estimates may be used for their specified families, but neither they nor (13) show how to represent the full actual exceptional eigenspace by a small selected family. The remaining high-conductor sum has potentially far more than V conductors; its dense component ranges need not be orthogonal, so extending (13) to all of them gives an inadequate factor. No high-exceptional projection theorem for the genuine discrepancy α, full Type II comparison, or twin-prime lower bound is established.
