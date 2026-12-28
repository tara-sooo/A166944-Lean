# R50: actual lag-dependent tag difference removal, residue-contraction factorization, and a fixed-height density comparator

We keep the original true N-prime weighted matrix and the actual raw lag geometry of R47--49. The new three reductions are distinct: (i) an actual sparse Schur bound even when the selected prime/cofactor tag pair depends on its lag; (ii) relative 1/P individual Fourier and normalized residue-character contractions, which allow certain genuinely q-, k-, phase-dependent group relations without a group-count loss; (iii) the explicit fixed-height marked model density of the remaining atom-plus-density vector. No claim of the full far signed comparison is made.

Use the notation of R47--49: true p=mn, N=p+2, genuine small prime n, m R-rough, R=X^σ with 0<σ<γ fixed, S=X^s<R with fixed margin, UV≈X and L=log X. Every prime of the actual full column modulus q is below R, including the fixed residue-class modulus; τ(q)≤L^C on the actual trimmed columns. In the genuine physical c=(e,n) column, m is in its one unit progression of modulus q, its exact weighted DFT g_c has actual coefficients b_{c,ell}, and the tested normalized matrix is \(\widetilde W\) with \(\|\widetilde W\|^2\ll T_{*,Q}\), \(\mathcal E_*=UT_{*,Q}/L\). The true physical diagonal is \(O(U^2V L^C/S)\), power-small at \(\mathcal E_*\). For distinct actual occupied rows, h=m'−m=qk, \(0<|k|\le K=O(SL^C)<R\). In particular h has all prime factors below R and \(\gcd(m,m')=1\). We never assume such coprimality for arbitrary off-grid dense character columns.

## 1. A real lag-dependent Schur bound: small reduced numerator of the tag difference

Let P|m, P'|m' be distinct genuine prime tags >R, with m=Pr, m'=P'r'. Allow r=1 or r'=1 but exclude r=r'=1 for this assertion. Consider the actual pair condition
\[
          a=\frac{|P'-P|}{\gcd(|P'-P|,|h|)}\le A.                   \tag{1}
\]
Thus A=1 includes precisely the cases where the literal tag difference divides the literal physical lag. This is a condition on the actual two rows, not a fixed graph of prime labels. All pair weights supported on this selection may otherwise vary arbitrarily with c, h and the tags, of modulus at most one.

Write \(\Delta=P'-P=\pm a d\), \(d=\gcd(|\Delta|,|h|)\). Since d|qk, set d_1=gcd(d,q), d_2=d/d_1; then \(d_1\mid q,\ d_2\mid |k|\). Fix a real column c and a true tag P on its one row (each P>R can occur on at most one occupied row by the coprimality above). If d_2≤sqrt K, the candidate P'=P±a d_1 d_2 has at most O(A τ(q) sqrt K) choices. Each P' can be present on at most one other actual row of that c.

If d_2>sqrt K, put j=k/d_2, so j is a nonzero signed integer of height ≤sqrt K. The identity
\[
 h=P'(r'-r)+\Delta r,\qquad
 P'\,\frac{a(r'-r)}{\Delta}=\pm(q/d_1)j-ar                         \tag{2}
\]
is exact. Its left cofactor is an integer since Δ divides a h and gcd(P',Δ)=1. Its right side is nonzero: equality to zero would imply r'=r, which by genuine rough-row coprimality forces r=r'=1, explicitly excluded. The height of that right side is polynomial in X whenever A is polynomial; for fixed a,d_1,j its distinct prime divisors >R therefore number O_σ(1), with constants depending on the fixed exponent budget of A. Again the actual P' identifies at most one row in this column. Thus the large-d_2 case costs the same bound. The relation is symmetric. On the actual prime-tag incidences of each genuine column the graph defined by (1) consequently has maximum degree
\[
                   O_\sigma(A\tau(q)\sqrt K).                      \tag{3}
\]
The proof handled varying h; no union over all K lags was paid. In particular it is stronger than merely counting divisors of each one lag and then paying all lags independently.

Schur on this actual graph bounds the absolute selected pair sum of tag-weighted row contributions by its degree times the physical tag diagonal in that column. More explicitly, a tag's scalar is the original row weight times its tested coefficient and log-factor weight (or the separately marked prime atom); each row has bounded total absolute tag weight, and its individual coefficients are bounded as in R49. Sum the resulting estimate over c, using the true physical diagonal, to get
\[
 \boxed{\quad |\mathrm{selected\ physical\ cross}|\ll
             U^2V L^C A/\sqrt S.\quad}                             \tag{4}
\]
Thus the entire lag-dependent family (1) is power-small at the real \(\mathcal E_*\) when A≤S^{1/2−η} for fixed η>0. This also handles a cross between a centered B tag and a density C or single prime tag, using the same degree, diagonal and Cauchy. The prime/prime case is deliberately excluded: r=r'=1 makes Δ=h, so every such pair would pass and (2) would give zero, not a prime-label divisor constraint.

There is a cofactor version on actual composite tags with both r,r'>1. Replace (1) by
\[
                 \frac{|r'-r|}{\gcd(|r'-r|,|h|)}\le A.              \tag{5}
\]
Distinct physical rows have coprime r,r', hence they are different. In the small-d_2 case r'=r±a d_1d_2 is fixed; a genuine cofactor r'>1, all of whose prime factors exceed R, identifies at most one actual other row in c. In the large-d_2 case interchange P and r in (2): \(r'\cdot a(P'-P)/(r'-r)=\pm(q/d_1)j-aP\), a nonzero actual integer by distinct prime tags. Now r' is an R-rough divisor of that fixed integer, instead of a prime divisor. There are still O_σ(1) possibilities: its actual high-prime part has total multiplicity ≤O(1/σ) since its height is polynomial. Each one identifies the unique other row and hence the true P'. This proves (3)--(4) for (5) as well. No factor search is involved; these are counts of possible existing divisors. Conditions (1),(5) do not cover general pairs, since the reduced numerator of the difference over h can be a large power. They are physical-lag results, not blanket statements for all off-grid character-expanded Gram entries.

## 2. Centered cofactor tags have individual relative additive savings

Retain R49's exact definition
\[
 B_P(m)=\frac{\log P}{\log m}\,1_{P>X^\gamma}\big(I_\gamma(m/P)-d(m/P)I_\sigma(m/P)\big)
\]
on actual prime tag P and actual cofactor r=m/P>R, with d=D_γ/D_σ at log height. It is zero elsewhere. Wherever B_P is nonzero, r>X^γ and P>X^γ, so T=U/P≥X^γ/2. The ordinary fixed-rough count of R31 gives its conditional cofactor principal partial sum O(TX^-σ/2 L^C); nonprincipal GRH on all subintervals gives O(sqrt T L^C). The ratio d and the log tag coefficient have uniformly bounded variation, splitting at the cutoff if necessary. The R41 ordinary additive proof in fact applies directly at **this cofactor scale**, not just after aggregating P as in R49:
\[
 \boxed{\quad\sup_{\theta,J}\left|\sum_{m\in J}B_P(m)e(\theta m)\right|
                  \ll (U/P) X^{-c},\qquad 0<c<\sigma/6.\quad}    \tag{6}
\]
Here J is any subinterval of the original m range, and constants are uniform in the prime tag. To check the exponent, apply Dirichlet approximation to the actual additive frequency on r with denominator parameter T X^-η, η=σ/3. On k≤X^η expand the rational additive phase on units and use the cofactor principal error and nonprincipal GRH. The remaining phase costs 1+X^η/k by partial summation. The product with the normalized nonprincipal character coefficient ℓ¹ bound sqrt(k) is O(X^η), rather than X^{3η/2}. Hence the two relative major costs are X^-σ/2+η and T^-1/2 X^η, both ≤X^-σ/6 up to logs since T≥X^γ/2. The minor denominators use Vaughan on the single true prime term, whose T^-1/5 cost is ≤O(X^-σ/5), and the R41 geometric-sum bilinear estimate for all multi-factor terms (all factors >X^σ). The exact finite cofactor product representation and the real bounded-variation d multiplier are the same as in R41. The denominator costs are ≤X^-η/2. This proves (6) with a strict margin; no extra tag modulus estimate is assumed. All cofactor prime powers/repeats cost O(TX^-σ), if they are omitted in the ordered product proof. The R31 count, or its split at the real cutoff, covers cofactor intervals crossing X^γ as well. This argument only needs T≥X^γ/2, not the original large-row exponent 2/3 used for a cruder major-arc estimate in R41.

In particular (6) is uniform even when one gives each P its own **linear additive phase in its cofactor**, \(e(\lambda_P r)\): it merely replaces its frequency on r by θP+λ_P. It also permits arbitrary tag-dependent subinterval endpoints and complex tag coefficients |z_P|≤1. Summing the actual reciprocal prime weights, for any such fixed decoration of the family,
\[
 \sum_P\sup_{J}|\widehat{B_P e(\lambda_P m/P)1_J}(\theta)|
                    \ll UX^{-c}\sum_{X^\gamma<P\le2U/X^\gamma}1/P
                    \ll UX^{-c}.                                 \tag{7}
\]
This strengthens R49 (9) and establishes the individual relative 1/P **additive** saving, not just the fixed-tag low-frame energy. The tag P is a true factor of m, not the different high graph tag on a reconstructed neighbor in the tensor proof. Also, if the coefficients/frequency decorations vary freely per lag, their global Plancherel estimates below need an appropriate fixed-family/orthogonality argument; a pointwise Fourier bound alone does not establish that.

We will also use a separate uniform multiplicative decoration: for any one common polynomial-modulus character χ (of R-smooth modulus), replace each B_P by χ(r)B_P. Its tag ℓ¹ sum as in R49 (9) holds uniformly: on small rational additive denominators apply (3),(5) of R49 to the product cofactor character; when that product is principal use the same centered mean error. On the minor denominators χ(r) is simply part of the bounded **common cofactor coefficient** in the prime-P/cofactor bilinear bound of R49, with arbitrary prime-tag coefficients. As before P,r have fixed positive-power height. This is not an arbitrary multiplicative decoration χ_P varying with P, nor a simultaneous arbitrary tag-dependent cofactor additive twist and multiplicative twist: those may break the prime/cofactor separation. We keep the two permitted families separate.

## 3. Actual residue relations with arbitrary sample-dependent right hand side

Let d be a fixed positive integer of polynomial height. For additive residues choose any two fixed maps A_i(P),B_i(P) in Z/dZ (i=1,2), defined on the genuine prime tags, and evaluate the actual numeric marks
\[
                M_i(P,r)=A_i(P)+B_i(P)r\pmod d .                 \tag{8}
\]
They may be quite irregular as functions of P, but are fixed before the relevant lag/frequency assembly. For any additive residue character ξ mod d the two corresponding decorated aggregate centered vectors are \(B^{(i)}_\xi(m)=\sum_P B_P(m)e_d(\xi M_i(P,m/P))\). By (7) both have genuine Fourier supremum O(UX^-c), uniformly in d, ξ, and **all** the maps in (8); their pointwise absolute values are bounded by the actual total log-tag weight. Hence for the restricted lag between these two decorated vectors, Plancherel h gives the R43/R49 bounds O(U³X^-2c/r_0) and derivative O(U⁵X^-2c/r_0) at the restricted residue class modulo r_0. (We now call the relative divisor r_0 to distinguish it from the cofactor.)

The actual sample-dependent pair mask
\[
                   M_2(P',r')-M_1(P,r)\in \mathcal B_{c,k,j}\pmod d     \tag{9}
\]
with any chosen target residue set of cardinality ≤J_0 (or bounded weights supported there) has an exact finite Fourier expansion. Write f_{c,k,j}(b) for its coefficient function on Z/dZ, and F^ξ for the sampled restricted lag transform of the two decorated vectors, with the left one conjugated. Then the masked lag equals \(\sum_\xi\widehat f_{c,k,j}(\xi)F^\xi\), with normalized Fourier coefficients. By complete residue Parseval,
\[
 |\mathrm{masked\ lag}|^2\le\frac{J_0}{d}\sum_{\xi\ (d)}|F^\xi|^2. \tag{10}
\]
For one selected residue there is just the normalized character average, **no d loss**, even when that residue changes arbitrarily with the physical q,k,j. The same statement holds for multiplicative ratio masks \(M_2/M_1\in\mathcal B_{c,k,j}\) on U_d when d is R-smooth and \(M_i(P,r)=A_i(P) r^{j_i}\) there, A_i any unit-valued prime-tag map and j_i fixed integers. Use the common multiplicative cofactor decoration above, normalized unit-group Fourier and replace d by φ(d) in (10). For j_i=0 this includes arbitrary tag multiplicative-ratio constraints. Additive (8) includes P'−P or r'−r and tag-dependent linear cofactor forms, without assuming any distribution of the map B_i(P).

Apply (10) to the actual R43 sampled grids with one relative conductor f, r_0|f, columns f|q. For fixed f,r_0,type,n the decorated vectors in each Fourier average are the same across all q,k,j (the target residue may vary). Sum the squares first using the local Sobolev sampling and divisor multiplicity of R43 for each ξ, and then the normalized average; no derivatives of the changing target residue are needed. The true lag coefficient Parseval is unchanged. Consequently the entire selected nonzero-shift R43 term is
\[
 \boxed{\quad\ll \sqrt{J_0}\ U^2V X^{o(1)}\sqrt S\,X^{-c}\sqrt{r_0/f}.\quad} \tag{11}
\]
This is stronger than treating (9) as a large family of unrelated residue permutation matrices: d can be polynomial-height. Only the support size of the selected residue weights, not the number of possible residues, is paid. The grouped algebra uses actual conditional B tests; no arbitrary character-pair mask is hidden in (10).

There is also a useful q-dependent choice of d. If d|f, all its possible choices lie among at most τ(f) fixed moduli; one takes the normalized average for each, then sums their squared sampled bounds before Cauchy, costing at most sqrt(τ(f)) in (11). More generally on a fixed relative f family with actual q/f≤B_0, any d|q can be written d=d_0 d_1 with d_0|f and d_1|(q/f) (take d_0=gcd(d,f)). There are at most τ(f)B_0 possible numeric moduli, so (11) costs only the extra sqrt(B_0) up to divisor factors. This includes, for example, the genuine near-top b=q/f fixed complement case. Fixed maps may depend on the chosen d and f,r_0,type,n; any finite additional map family selected per sample costs the square root of its count by the same argument. We do not allow unrestricted changing maps with q except by this explicit payment. For (9) specialized to tag equality/ratio and true d|q, the genuine identity P r≡P'r' (d) makes P'/P≡r/r' (d); a separate simultaneous specified cofactor ratio is therefore either the same constraint or incompatible. This illustrates that those are actual residue relations, not independent new endpoint choices.

The bound is for each relative f and its lawful full-character/subgroup Möbius contraction, not the union of all far relative conductors for free. Its diagonal h=0 is paid by the original physical bound if required, or by the R43 diagonal bound for the expanded subgroup. No argument assumes the actual high graph family automatically decomposes into these scalar residue masks, and the large prime factor tags of reconstructed N are not identified with the present P factor tags of m.

## 4. The genuine density mismatch becomes one fixed-height marked test, with explicit model zero

Here retain the complementary R49 vector
\[
 D(m)=A_{\rm pr}(m)+\sum_P C_P(m).
\]
It is not cofactor-centered at each P. We use the existing R48/R49 positive marked model law, without assuming its transfer to the genuine N-prime population. On a fixed m height u=log U/L>γ with strict margin, write d_*(w)=D_γ(w)/D_σ(w) for w>σ (zero below γ on positive cofactor heights). Define the real bounded height mark
\[
 K_u(t)=1_{t>\gamma}d_*(u-t)-d_*(u),\qquad \sigma\le t\le u-\sigma,
 \qquad K_u(u)=1-d_*(u).                                            \tag{12}
\]
Extend it near u by the last constant and outside the actual tag range in any bounded way. The prime atom is separated from all composite tags by the fixed σ height gap. For m in a fixed-width dyad at U, the actual log height differs from u by O(1/L), and (1),(2) of R49 show that, apart from already-paid repeated factors, D is the fixed-height marked test
\[
       I_\sigma(m)\sum_{P\mid m}\frac{\log P}{\log m}K_u(\log P/L) \tag{13}
\]
up to a controlled error. To be explicit, smooth the finitely many fixed cutoff transitions in (12) over width η>0, then if desired approximate the rest of this bounded piecewise Lipschitz mark by fixed height bins of mesh η. On the actual rough m rows outside those transition windows the error is O_σ,γ(η+1/L) pointwise. Inside, genuine composite tags P in a window with reciprocal mass O_σ(η+1/L) occupy at most
\[
 \sum_{P\ \mathrm{in\ window}}\#\{r>1:r\le 2U/P,\ P^-(r)>R\}
            \ll_\sigma (U/L)\sum_{P\ \mathrm{in\ window}}1/P
            \ll_\sigma (\eta+1/L)U/L                           \tag{14}
\]
rows, by the elementary rough upper sieve at the true cofactor's positive-power height and prime reciprocal partial summation. The prime atom is not in the transition windows. Thus the actual squared row error is O((η+o(1))U/L) and its genuine weighted tested squared norm O((η+o(1))\(\mathcal E_*\)). A corresponding true linear dyad comparison loses O(sqrt η) at its original outer Cauchy scale. This part needs no conditional true N-prime mass theorem; the physical Schur bound pays the fixed-height approximation.

The ordinary log-marked density of (13) at height u is exactly zero:
\[
\begin{split}
 \mathcal D^{K_u}_\sigma(u)
 &=K_u(u)+\int_\sigma^{u-\sigma}K_u(t)D_\sigma(u-t)\,dt\\
 &=1-d_*(u)+\int_\gamma^{u-\gamma}D_\gamma(u-t)\,dt
                     -d_*(u)\int_\sigma^{u-\sigma}D_\sigma(u-t)\,dt=0. \tag{15}
\end{split}
\]
The final identity is precisely the true log-tag density identity (4) of R49; integrals over empty ranges vanish. The actual weight in (13) divides the displayed marked density by u. For smoothed marks or fixed bins the density main differs by O(η), and for nearby dyad heights by o(1) at each fixed η. A density sign is not assumed (the Buchstab ratio is not declared monotone).

There is a genuine model consequence at the **same unallocated, positive n-pinned source** of R48/R49. Use their reversed model (the actual p=mn is the hard rough/factor-count form, N=p+2 has the log-rough model normalizer); let \(\mathcal S=X_A/(\varphi(Q)L^2)\), H'≈\(\mathcal S\), as in the routing R49 `compact-prime-tag-model-and-harmonic-envelope.md`. Restrict the actual pin D of R48 to true primes n∼V≤X^{1/2−Δ}. Keep the *entire* original fixed source support (m=p/n in its corresponding constant-width scale at U), not an arbitrary extra varying-in-n interval restriction or a fixed allocated e-column. For fixed smooth or piecewise smoothed K_u, use the ordinary marked complement proxy of routing R49 in R48's model divisor-tag proof (D=n). Its per-pin main is \(H'/\varphi(n)\) times \(\mathcal D^{K_u}_\sigma(\log(X/n)/L)/(\log(X/n)/L)\), up to the same o(1) variation in the original fixed source width. In this restricted prime dyad (15) makes that coefficient O(η)+o(1). One obtains an actual summed L1 model bound O(η\(\mathcal S/L\))+o(\mathcal S/L) for the smoothed density residual across these genuine n pins. The precision here is **rechecked**, not an inference from the original theorem's quoted o(\(\mathcal S\)): rerun its same proof with D restricted to these primes. All relative fixed-accuracy/ordinary-density errors then sum with \(\sum_{n\sim V}1/\varphi(n)=O(1/L)\); the weighted AP remainders and Type II reference replacements already have much higher fixed log precision and stay o(\(\mathcal S/L\)). Uniqueness of the high part D=n in the modulus is unchanged. The smooth-log-rough sandwich errors are relative, with the same harmonic sum. For signed K_u use its positive and negative parts, smoothing fixed discontinuities and using the ordinary main integrals; the weighted model proof allows arbitrary bounded signs of the n pins. This proves the model statement without a polynomial cardinality loss or cancellation assumed inside the actual N-prime cohort. The marked test does not need a Selberg polynomial; retaining one would require the actual extra lcm pins and coefficients of routing R49, not an automatic transfer of this argument.

Consequently on the full scalar comparison the density residual only asks for one particular signed combination of true-minus-model **nonnegative fixed-height bin masses** (plus the separate true m-prime bin), not per-P relative two-row cancellation. After freezing, these coefficients are known deterministic K_u values; one-sided upper or lower mass estimates in the required adverse sign directions suffice at arbitrary small fixed relative error. The true weighted approximation is (14); the model density and its scale are supplied by (15) and the genuine existing model input. No actual true-side bin mass main, nor a model density law in each physical weighted e-column, has been proved. In particular actual N-prime conditioning does not follow from ordinary log-height neutrality. This is the precise remaining base-mass comparison on this branch, not a lower bound for the true twin atom.

## 5. Scope

The new arithmetic pair removals (1),(5) are verified in the real physical lag square and allow varying sample masks; the residue contraction (11) is verified for the indicated fixed-map Fourier families on the actual relative-conductor subgroup assembly, even with varying q,k,j target residues. The individual cofactor estimate (6) is a genuine 1/P relative pointwise Fourier bound for the centered part, with all-P harmonic summation in (7). It does not supply the missing nonprincipal 1/q relative graph comparison for a distinct high reconstructed-neighbor tag. Finally the model zero in (15) reduces the residual density part to a fixed-height real positive source comparison, which is different from solving the centered cofactor part. The unrestricted high mixed graph and adverse true density-bin mass comparison remain unproved. Twin-prime infinitude is not claimed.
