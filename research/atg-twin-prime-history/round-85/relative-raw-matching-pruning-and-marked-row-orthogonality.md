# R85: relative raw matching pruning and true centered-row orthogonality with actual marked factors

This note gives a positive repair of part of the failed high-moment approach in R84. In the strict small-row, long-cofactor cells, the literal raw single-pin pairings can be pruned **at their true weighted relative scale** to disjoint two-position matchings with unique row labels. All genuine endpoint divisor-bounded weights, including the complete ordinary factors, are allowed in this pruning. No operator spectral cancellation is used to delete the actual branching. The remaining matching contribution is not bounded by a nonbacktracking moment. We prove a direct centered-row signed cancellation on this same matching for a class of exact ordinary residue cylinders and a fixed number of **actual** ordinary prime marks at polynomial heights. This is a partial relative theorem, not cancellation for the full ordinary all-slot profile or the true opposite-prime mask.

Analytic inputs are the R52 genuine actual centered alpha estimates (equations (1)--(3) there), Dirichlet GRH for positive row classes as in R84 §2, and the original companion uniform residue-replacement proof. We retain the real R83 single-pin reallocation and its exact high-modulus coboundary. The limitations of R83 post-Cauchy Fourier tails and R84 full row-labelled positive trace remain relevant.

## 1. Actual raw edge occurrences and the positive relative matching theorem

Use the notation of R83/R84:
\[
      k=sj,\quad K=3k,\quad
      Q=2|k|s,\quad \mathcal L(N,m)=m\Phi(N)\pmod Q,
      \qquad s\le \exp(L^{c_g-\epsilon}) .
\]
The selected pin s is squarefree, (s,6)=1, |j| at most a fixed log power, Q=x^{o(1)}, and the group palette is pruned at the primes dividing K. Choose the original actual raw pattern of the physical operator: shared J distinct labels in each group, their product D, source and target lists contain those shared labels, and the actual displacement is \(N'=N+K D\). There are no free auxiliary labels in this raw pattern. Retain positive polynomial-height physical positions near X, row labels m,m'~U, all factors of the row labels >x^sigma, U>x^{sigma+fixed positive margin}. We require
\[
                         U^4\le X x^{-\eta}                   \tag{1}
\]
with eta>0 fixed. This is one strict subrange of the original Type II dyads, not their entirety.

An edge occurrence consists of the actual ordered source and target mark lists, the shared labels/slot permutations, the two positions, and the two actual row divisors \(m\mid N,\ m'\mid N'\) in the chosen support with common unit label lambda=\(\mathcal L(N,m)=\mathcal L(N',m')\). Require (N,s)=1. Allow all possible prime or fixed-power rough row labels, or restrict to the actual row support being used. These occurrences are counted with their real multiplicities, including the symmetrization expansion before taking absolute values. The original state masses and absolute raw pattern coefficients are at most L^C; the group damping is <=1. Thus unweighted occurrences give a safe positive counting measure after a fixed-log cost. They are not assumed to have a lower coefficient.

For this section regard \((N,\lambda)\) as a vertex. Declare an adverse vertex to have either

* two distinct neighboring **integer positions** along actual raw occurrences (incoming or outgoing, ignoring orientation for the definition), or
* two distinct admissible actual row divisors at the same position and same common lambda, even if one of those divisors does not participate in a raw edge.

Work within a larger fixed-ratio positive-height interval containing all occurrences relevant to the pairing. The transference locality displacements are x^{o(1)}, so boundary choices can also be buffered by a fixed ratio. X throughout is the physical-position scale in one of the original fixed-ratio cells (in a shared-product cell it is comparable to Z times that product scale). Dividing the displayed counting bounds by X gives the original harmonic normalization. The actual fixed-ratio product cells and their fixed-log number/cost can be retained, rather than confusing physical X with the stripped Z. An edge that occurs in the original sum and has an adverse endpoint in this graph will be deleted. Multiple distinct mark lists on the same two positions are **not** treated as distinct neighboring integer positions.

### 1a. Branch occurrences are genuinely lower order

We use an actual two-edge wedge, with its center position and common label specified and two different neighboring positions. The two mark lists at the central position can be independent. This is not required to be a path in the original operator with the intervening ordered list unchanged. It is just a positive finite configuration involving at most four original mark lists and their two shared products D_1,D_2. Its arithmetic offsets are the actual integers \(0,\pm K D_1,\pm K D_2\); require the three positions to be distinct. All group label choices fix these offsets exactly.

At distinct positions, row labels have disjoint prime supports by R84: a common prime >x^sigma would have to divide a nonzero difference K(T_i-T_j), whose group-product offset has subpower height and whose K factors are all subpower. At the same central position the two rows may be distinct, but the LCM innovation proof of R84 applies. In the wedge there are at least three innovations. The root CRT has at most four row factors times a subpower group/label modulus, so (1) gives a fixed power margin. The required row class for each new label, once the root residue mod Q_s and lambda are given, is exactly (6) of R84. The harmonic upper \(O(1/(\varphi(Q)L))\) for every new quotient and bounded number of possible old LCM divisors apply without change.

For this positive upper we may discard all group damping and all nondivisibility factors. The actual group active congruences either are inconsistent or specify one reduced root residue per distinct active prime. For fixed choices their root density is the product of these reciprocals. Summing these densities over the actual ordered labels costs at most a fixed constant per group: partition the bounded number of slots per group into equality patterns and use \(\sum_{p\in P_g}1/p\le v_+\) for every distinct label. This elementary argument remains valid when the central mark lists differ. Original normalizers, phase suprema and symmetrization have only fixed-log costs. Thus the total count of these wedges, summed over lambda, is
\[
                    \ll X L^C/\varphi(Q)^2.                  \tag{2}
\]
The arbitrary offset values are retained throughout; no independent position substitution is made.

Each adverse-branch edge occurrence has a companion at one of its endpoints with a distinct neighboring integer position and the same lambda. Record the original edge, its central endpoint, and one such true companion. This maps the adverse edge occurrences into the preceding wedges with the original edge as a specified component. Hence (2) bounds their number. In particular there is no need to assume a pointwise log bound on the number of all possible companion configurations at unusually high group counts.

For the row-ambiguity event use the original single edge and an extra distinct row divisor at one of its endpoints in the same lambda class. This extra row makes a third LCM innovation: two distinct integers in [U,2U) cannot divide one another, so the second label at that position cannot divide the LCM of the first alone; its new quotient has a prime >x^sigma. Its true residue is prescribed by the same lambda and position. The extra quotient pays its harmonic class reciprocal as in R84, and the CRT modulus is at most three row products times subpower factors. There is again an upper \(X L^C/\varphi(Q)^2\), with no independence assumption about composite partial overlap. Record the edge and one extra witness; the edge-ambiguity count is bounded by this triple-row count.

It follows that the union of all the adverse raw edge occurrences is at most \(X L^C/\varphi(Q)^2\).

### 1b. Preserve the relative scale for the actual full endpoint weights

We need not pretend that all endpoint profiles on a raw edge have a bounded supremum of fixed log size. The actual invariant core with all ordinary slots has fixed divisor-power bounds, not merely a fixed-log bound. Take any actual raw edge weight w(e) whose absolute value is bounded by
\[
                   L^C\tau(N)^C\tau(N')^C .
\]
This includes the full actual endpoint profiles, their true signs/damping, bounded Mellin phases and original normalizations. It also permits all arbitrary genuine sub-restrictions of this positive magnitude. For each fixed positive P,
\[
                  \sum_{\text{all raw occurrences}} |w(e)|^P
                                   \ll_{P} X L^{C_P}/\varphi(Q).           \tag{3}
\]
Here, unlike an unconditioned divisor moment, the reciprocal pin density is retained.

To prove (3), fix the group label configuration (active group modulus A), D, the compatible actual rows m,m', common lambda and root residue v mod Q_s. The true root progression has modulus \(Q_s\,m\,m'\,A\), with a fixed power capacity margin. Its gcd with N (or N') has only the appropriate row factors and a subset of the chosen group-prime factors: the other row is coprime because the physical difference KD is subpower, and N,N' are units mod Q_s. Thus its divisor-count factor is bounded by L^C (fixed-power rough rows have bounded prime-factor multiplicity, and the active lists supply O(log L) group-prime factors). Apply R83's elementary progression divisor moment to N/g and N'/g' in their reduced classes, with Cauchy on the common free parameter. The interval still has free progression length X/(Q_s m m' A)>=x^{eta+o(1)}, so it costs at most
\[
                         \frac{X}{Q_s\,m\,m'\,A} L^{C_P}.
\]
Sum over the actual group label configurations using the harmonic bounds above, and over root residues and true row classes. The class relation (6) of R84 gives, when summed over lambda, the reciprocal \(\varphi(Q)^{-1}\) up to fixed logs (the actual rough harmonic class upper suffices). This proves (3). It uses genuine full-weight divisor bounds, not a replacement of ordinary factors by a model. Taking P=1 also bounds the complete unsigned edge mass at its expected reciprocal scale.

By Holder applied only to the deleted occurrences,
\[
 \begin{split}
 \sum_{\text{adverse raw occurrences}} |w(e)|
   &\ll \left(XL^C/\varphi(Q)^2\right)^{1-1/P}
         \left(XL^{C_P}/\varphi(Q)\right)^{1/P}\\
   &\ll_P X L^{C_P}\varphi(Q)^{-2+1/P},\qquad P>1 .            \tag{4}
 \end{split}
\]
In particular if Q grows beyond every fixed logarithmic power, this is smaller than \(X/\varphi(Q)\) with any prescribed extra inverse-log power. There is no growth of P with x required. This is an **actual full raw weighted** deletion of branching and same-position row ambiguity. It does not depend on the ideal residual or its high moments, and does not treat synthetic endpoints.

After the deletion the surviving \((N,\lambda)\) components are isolated vertices or genuine two-position matches, with a unique actual row label at each participating vertex. Several allowed real mark lists and raw occurrences on a matched pair are retained and continue to have their exact weights. The true full signed raw pairing equals its matching-restricted value plus the relative error (4). This is the nonbacktracking/branch repair: it makes no assertion about the sign of the remaining two-position matches. The original full physical **nonraw** operator has not been turned into this matching. R83's retained separated nonraw estimates are separate, and their post-Cauchy tails remain as stated there.

## 2. A true centered-row cancellation on marked ordinary cylinders

There is an unconditional-in-the-graph comparison on part of the surviving matching that uses the genuine centered alpha, not a positive graph norm. We now prove it for actual retained ordinary prime marks and bounded low periodic conditions. It does not allow the signal of true opposite primality to be replaced by a model.

Assume the actual first-row sequence alpha satisfies the R52 power-centered discrepancy and log-sharp GRH row hypotheses on every subinterval. In particular, for some fixed c>0, for every reduced progression at a polynomially bounded modulus M,
\[
 \left|\sum_{\substack{m\in I_m\\m=a\ (M)}}\alpha_m/m\right|
                      \ll x^{-c}L^C .                        \tag{5}
\]
Indeed normalized character expansion uses the nonprincipal reciprocal size \(U^{-1/2}L^C\) and the genuine principal subinterval centering \(x^{-c_0}L^C\); take c smaller than those fixed exponents. Any additional centered bounded-variation row profile must preserve this hypothesis. We will use true signed alpha, not the assertion that an arbitrary weighted class has mean zero. On the other row an arbitrary bounded actual coefficient of m' is allowed. By partial summation (5) also holds, with a log-power factor, against bounded smooth weights in log m of fixed-log derivative bounds. These are the derivatives naturally occurring in the R83 adaptive allocation's pulled-back size cutoffs.

### 2a. Precisely which ordinary factors may be retained

In a raw group move the unstripped positions are N,N'=N+KD, and the actual stripped positions are z=N/D and z'=N'/D. Orient the two row factors as m_0,m_1, so \(z=m_0 h,\ z'=m_1 h'\). The real reverse determinant gives
\[
        e=(m_0-m_1)/(2k),\qquad n=(2eh+3)/m_1 .
\]
The high pin condition is exactly \(\mathcal L(N,m_0)=\mathcal L(N',m_1)\). The usual positive-size restrictions on e,n can be imposed by the existing smooth buffers; if fixed n/e residue conditions are desired they are included below. This is the same actual reconstructed arithmetic, not a new affine system.

One may retain the following genuine positive marks and bounded tests:
1. Any fixed finite number of actual ordinary prime factors of h and h' in prescribed positive-polynomial-height bands, with all these primes below x^sigma and in disjoint marked allocations. Write their total squarefree product P_h. Require \(U^2 P_h\le X x^{-\eta_1}\) for a fixed eta_1>0. Repeated or overlapping slots are not claimed by this statement; select distinct marked primes as indicated. The primes are outside the subpower group palette and do not divide K, s or the row factors. Their coefficient phases or bounded mark weights may be kept exactly.
2. A fixed finite number of actual ordinary prime factors of e in such bands, disjoint also from the h,h' marks, with product P_e<=x^theta, where \(0<\theta<c/3\) (and smaller than the fixed row exponents). All are coprime to the rows, K and group palette.
3. A bounded periodic test of the resulting ordinary residues, with modulus R_0=x^{o(1)} coprime to the group primes and to the selected polynomial-height pins, and all of whose prime factors are below the fixed row roughness threshold. This includes tests on h,h',e,n and on row/position residues. It can be an arbitrary coupled bounded function of these residues; no independence of the two ordinary residues is required. Retain the actual smooth magnitude cutoffs, after their existing log-coordinate derivative bounds, and the actual common group parity/damping of the source.

These are **marked genuine factors** of the actual arithmetic, including actual primes in their prescribed bands. They do not assert an independent probability that the rest of h, h' or e is in the complete prescribed ordinary-slot profile. A literal full residual prime or all ordinary primes whose product consumes the remaining long cofactor is not a permitted pin under the capacity bound.

### 2b. CRT and smooth centering in the same true row sum

Fix the actual group raw move and the actual marked prime choices above. Each p marked on h forces N=0 mod p, and each p marked on h' forces N'=0 mod p, because D and the row factors are units at p. Cross-endpoint sharing of such a p would be incompatible with the nonzero KD modulo p; by the stated disjoint selections no such extra constraint arises. The corresponding joint root modulus is exactly P_h. For the e marks, integrality of e is already imposed by the common high label. Since selected primes are coprime to 2k,
\[
                       p\mid e\quad\Longleftrightarrow\quad m_0=m_1\pmod p .
\]
Thus P_e costs a genuine row-class restriction, not a separate independent pin on the root.

To impose the remaining low test, partition N modulo \(\mathrm{lcm}(Q_s,R_0)\) and the rows modulo \(M=\mathrm{lcm}(Q,2|k|R_0,P_e)\). Given these true residues, h,h' residues follow from N,N',D,m_0,m_1 by unit division; e residue is determined by the difference of the two row residues modulo 2|k|R_0; and n residue then follows from the exact reverse formula using the row unit. The periodic predicate is therefore a bounded function constant on these partitions. The original high label fixes both row classes modulo Q for a fixed root residue and lambda, and e pins additionally fix m_0 modulo P_e once m_1 is given.

With distinct-offset coprime rows the root CRT has total modulus
\[
 \mathrm{lcm}(Q_s,R_0)\,m_0m_1\,P_h\,A_{\rm act}
\]
before any extra group-prime damping constraints. The coprimality of its displayed non-row factors is as above; overlapping Q_s,R_0 factors are already merged. Its free length retains a fixed power margin by assumption on U² P_h. All compatible active group congruences have the original reciprocal density. As in R84, the full group damping can be retained by the same relative bounded-prime omission argument. With smooth cutoffs, use the CRT counts on partial intervals in N and partial summation. The rounding error per CRT term is uniform for any such interval, so the total absolute error is bounded by its original full-interval relative error times the fixed-log total variation of the smooth function. (One need not assert relative asymptotics on arbitrarily short partial intervals.) The main is the true root density multiplied by the integral of the smooth cutoff over N.

The source parity sign can also be kept at this precision. For active or unselected group primes with p² dividing either endpoint, additional actual root CRT conditions cost respectively an extra 1/p or 1/p². Their sum is superlogarithmically small since all group primes exceed exp(L^a); the same one-edge positive density and modulus margin show this can be discarded with arbitrary-log **relative** error. The squarefree group parity then depends on the actual group hit pattern at the two vertices (their common shared factor cancels from the parity product). Enumerate all extra hit lists of length at most h, with h a sufficiently large fixed multiple of log s+log L. For each list the required no-other-hit event is a positive Bonferroni CRT condition exactly as R84; the parity sign and damping on that hit list are constants. The excess-hit tail is bounded by the same factorial-moment estimate relative to the positive density. The number and moduli of the added primes remain x^{o(1)}, and summing their error against extra hit-list probabilities costs only the original positive active density. Hence this is a calibration to the **signed** group-residue expectation with arbitrary-log relative error against its positive absolute mass, not an assumption that the signed expectation is nonzero. This argument uses the actual integer group parity and mark law; the square-prime deletion is only arbitrary-log relative and no stronger s-power claim about it is needed.

Now fix the actual other row m_1 and the compatible residue classes. The main root density is independent of the variable m_0 except for its reciprocal factor \(1/m_0\) and the known smooth weight. The integrated smooth cutoff has fixed-log derivatives in log m_0, by its original log-coordinate derivative bounds. Apply (5) by partial summation in the specified combined class modulo M. Excluding m_0 sharing a prime with m_1 changes this signed harmonic sum by at most a fixed-log times \(1/(pM)+1/U\) per possible shared rough prime, hence fixed-power-small. This follows from actual progression counting rather than a hypothetical independently signed row assortment. Because M<=P_e x^{o(1)} and \(\theta<c/3\), even the bound x^-c multiplied by a subpower number of low auxiliary residue classes is power-small **relative to \(1/(Q P_e)\)**. Equivalently the signed partial-row harmonic discrepancy beats the required positive row density for these actual moderate pins. The second row is summed with its true bounded coefficient; no hypothesis of sign cancellation on it is used. Fixed-log factors, including \(\varphi(Q)\) versus Q and the ordinary harmonic density, are absorbed in the margin.

For the positive error budget, apply the same CRT count without signs. For fixed m_1 and root class, the m_0 designation has one class modulo Q P_e, while m_1 itself has its Q class at fixed lambda. Elementary progression upper bounds apply because these moduli are smaller than U by a fixed power. Sum over root residues and all lambda: the true positive mass, per fixed marked pin choice, is at most \(X L^C/(A_{\rm act}Q P_e P_h)\). Thus the arbitrary-log relative CRT, parity and square-factor errors just described are small at this very same pin density. The main signed row estimate has a fixed power gain compared to this mass. Finally sum over all the actual marked-prime choices by their reciprocal products. Each fixed polynomial-height band has bounded prime reciprocal mass; there are only the fixed number of marked slots, and disjointness is kept rather than inferred. Bounded phases/logarithmic costs can be retained. Summing over the genuine raw group moves has the original harmonic normalizer cost L^C. It follows that this actual retained-mark signed raw sum, in counting normalization, is
\[
                         O_D\!\left(\frac{X}{\varphi(Q)}L^{-D}\right)
                           \quad\hbox{for every fixed D}.       \tag{6}
\]
All size-capacity and centering margins above are fixed before x. Extra fixed-log separated terms can be paid by choosing D afterward. A polynomial-time cutoff tail was not inserted in this proof: smooth root/row weights were handled by variation of actual progression sums, avoiding the post-Cauchy tail issue of R83 in this limited cylinder setting.

The same relative estimate holds after the matching pruning of §1 for this test: genuine polynomial-height prime assignments are bounded in number per actual integer e,h,h' (their factors have fixed polynomial lower heights), so the marked test still satisfies a fixed divisor-power bound. The positive error (4) is negligible on the full relative scale. Thus (6) applies on precisely the true isolated edge support constructed earlier as well as before pruning.

## 3. What is reduced and what remains

The genuine weighted raw single-pin pairing in (1) has a relative matching reduction (4): branching and same-position row ambiguities need not be part of the difficult signal. Nonbacktracking moments eliminate an isolated raw edge only because they fail to see its linear pairing; this is not a proof of cancellation. The R84 signed root-moment lower persists for the unmodified physical block, and no converse inference from nonbacktracking norm to the surviving linear pairing has been used.

The actual centered-row class law does give (6) on the same true matching when the ordinary arithmetic retained consists of moderate real prime pins, bounded periodic ordinary tests and smooth size factors. This uses **both** actual row alpha and actual marked prime factors; it is not a statement about a generic independent graph mask. But the entire original ordinary all-slot profiles have much greater total product budgets than the new CRT capacity allows, and their residual cofactor conditions are not periodic low-cylinder tests. In particular the true opposite-prime mask cannot be inserted in (6). No replacement of the full endpoint's ordinary residual by the comparison law has been justified here.

Therefore the remaining obstruction in the strict small-row range is a genuine signed correlation on a sparse isolated two-position physical matching with the **complete** ordinary profiles (and their necessary relative untruncated error). It requires information about actual residual arithmetic on those matched edges beyond a positive row spectrum or a factor count. We have obtained a real relative positive deletion and a direct signed marked subcase; neither closes the full twin-prime comparison.

