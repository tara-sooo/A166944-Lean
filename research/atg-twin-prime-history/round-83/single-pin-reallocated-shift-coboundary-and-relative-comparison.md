# R83: single-pin adaptive allocation, polynomial-shift coboundary, and the remaining relative physical residual

This note addresses the actual +3 Type II sum with a **single** opposite divisor pin. Slicing the outer n variable first makes all surviving off-diagonal shifts multiples of the same pin. The original allocation can be moved to recover the natural relative diagonal budget. Its new shift is too large for the original fixed-logarithmic-shift theorem, but the exact reverse congruence and pin together are a homogeneous multiplicative coboundary. Under the R52 true-centered-row hypotheses this is legally covered by the polynomial-shift comparison. More strongly, when the single pin is subpower but below the big-group prime scale, **every separated nonraw comparison term is negligible relative to the pin scale**, using an enlarged all-center Fourier argument. The signed physical residual is not paid at that precision. A second result, §5, removes high nonunit pins in long-cofactor raw cells by a purely arithmetic positive bound, regardless of the sign of the two live endpoint coefficients.

External analytic assumptions in §§3–4 are exactly the genuine centered fixed-power rough row GRH estimates and the full-profile transference of R52, not arbitrary Dirichlet twists of a synthetic row. The original primary source is #011 §03–05, commit 0364b3e06d1c3b91010358658966a9ae79491f15, and its companion §§02–04. See particularly R52 power-shift-full-profile-grh-correlation.md, equations (1)–(4),(7)–(10), and polynomial-shift-group-palette-pruning.md, §1. R44 gives the actual +3 determinant and fixed unit masks. The counting lemmas in §§1,5 do not invoke GRH.

## 1. Slicing before Cauchy and the exact diagonal scale

Keep each separated actual branch of #011 §05, with its original e,h coefficients (a_e,a_h), common signs and bounded degree/factorial weights. Write x=UV up to constants, U,V>=x^{b_*} with b_*>0 fixed. Its linear term with one divisor pin is
\[
 B_s=\sum_{e,n}a_e(e)\beta_n
       \sum_{\substack{mn=2eh+3\\mn\equiv2\ (s)}}\alpha_m a_h(h).
                                                               \tag{1}
\]
Here s is odd and squarefree, coprime to 6, with prime factors <=W=exp(sqrt L), L=log x. There is no coprimality assumption between s and the source ordinary slots. The actual n support and any previously fixed cyclic classes are retained; n is a unit modulo 3. All row factors are Wrough at least. A pin implies (mn,s)=(eh,s)=1. We may require e,n units modulo s in the Cauchy enlargement; n is also retained unit modulo 3 and e is unit modulo 3, as on the genuine branch. On the latter condition (n,2e)=1 follows from mn=2eh+3.

For n=b modulo s restrict both row factors in the square to m=2/b modulo s. Applying Cauchy **once**, with the original actual outer n support in the first norm and a legal nonnegative inner enlargement, gives
\[
 |B_s|^2\ll EVL^C\,\mathcal N_s ,
 \quad
 \mathcal N_s=\sum_{e,n}\eta_e(e/E)\eta_n(n/V)
  \left|\sum_{\substack{mn=2eh+3\\mn\equiv2\ (s)}}\alpha_m a_h(h)\right|^2 ,
                                                               \tag{2}
\]
where both e,n unit tests just stated can be kept in the inner norm. This is exactly the n-sector prescription, without separately bounding every n class. On expanded off-diagonal pairs we have
\[
 m'-m=2ek,\quad h'-h=kn,\quad z=m'h,\quad z'=mh'=z+3k ,
 \qquad s\mid k .                                             \tag{3}
\]
The last assertion follows from m congruent to m' modulo s and e unit (and 2 invertible). It does not assert the same for the mixed s,t square in which the two original pins differ.

For later use we record an elementary reduced progression divisor-moment bound. Let q<=Y^{1-epsilon}, a be reduced, and J fixed. Then
\[
                  \sum_{\substack{v\asymp Y\\v=a\ (q)}}\tau(v)^J
                               \ll_{\epsilon,J}(Y/q)(\log Y)^C .
                                                               \tag{4}
\]
A direct proof suffices here: choose a fixed tiny t<epsilon/3. Separate the >Y^t prime factors of v (counting multiplicity, at most O_t(1)). Pack the remaining prime factors, including powers as repeated labels, greedily into products <=Y^t. Consecutive completed packs have product >Y^t, so there are O_t(1) packs. Since tau is submultiplicative, a pack with maximal tau gives
tau(v)^J <=C_{t,J} sum_{d|v, d<=Y^t} tau(d)^{C_{t,J}} (include d=1). For reduced a all such d are coprime to q. CRT counts O(Y/(qd)+1)=O(Y/(qd)); summing the harmonic fixed divisor moments gives (4). For a nonreduced class with g=gcd(a,q), divide v and q by g and use tau(v)<=tau(g)tau(v/g). The same argument gives a bound with a factor tau(g)^J whenever the reduced height and free progression length retain a fixed power margin. This proof uses only multiplicative divisor bounds and does not need a theorem about primes in short intervals.

The diagonal in (2), collected by v=mn, is bounded by
\[
 \mathcal N_{s,\mathrm{diag}}
    \ll L^C\sum_{\substack{v\asymp x\\v\equiv2\ (s)}}\tau(v)\tau(v-3)^3
    \ll (x/s)L^{C_1}.                                         \tag{5}
\]
Here Cauchy and (4) apply to both v and v-3 because their residues 2 and -1 are reduced. Enlarging the original e divisor set in this diagonal gives fixed C_1 independent of the allocation offset. The estimate is valid for s subpower, indeed with any fixed upper power s<=x^{1-epsilon}.

In the original allocation E=U/S_0 with S_0=L^{K_0}, the e support is E L^{-C_s}<=e<=E and |k|<=S_0 L^{C_s+O(1)}. If s exceeds this upper bound then there is no off-diagonal. But (2),(5) then give only
\[
                   |B_s|\ll x L^C/\sqrt{S_0s}.                \tag{6}
\]
This does not bound the natural linear pin scale x/s relatively; their ratio, even before log losses, is sqrt(s/S_0). Taking Cauchy separately in every n class does not improve this: the two diagonal norms acquire the corresponding reciprocal class densities, which are consumed by the class sum. This is a specific limitation of this Cauchy estimate, not a lower bound for the true signed sum.

## 2. Reallocate and encode the exact high pin by a coboundary

Choose instead
\[
                         E=\frac{U}{sS_0},\qquad S_0=L^{K_0}.
\]
Take s<=x^theta with theta a sufficiently small fixed positive number (<b_*); in all subpower regimes below the margin is automatic. The original allocation invariant is unchanged: its available ordinary logarithms exceed log E, and the final residual and packed e ratio E/e<=L^{C_s} do not depend on log E. Its Fourier separation uses log E only in a scalar phase of modulus one; the branch count, coefficient bounds and truncation exponents are the same. In particular no factor s is paid in the smooth allocation. After expansion m,m'~U, h,h'~x/e, (3) becomes
\[
            k=s\ell,\quad 0<|\ell|\ll S_0 L^{C_s+O(1)},\qquad
            z\asymp x s S_0\,L^{O(1)}.                       \tag{7}
\]
There are only fixed-log-power many possible ell, not s times that many. The original pulled-back size cutoff derivatives are again log powers:
U/(|k|E)=S_0/|\ell| and Z/(|k|UV)=S_0 L^{O(1)}/|\ell|. Thus its fixed-dimensional Mellin separation works without a new polynomial cost. The diagonal now contributes at most (x/s)^2 L^{C-K_0} to (2), which is relatively as small as desired by choosing K_0 first as usual.

For a fixed genuine k=s ell, let
\[
             Q=2|k|s,\qquad
             Q_s=\prod_{p|s}p^{v_p(Q)},\qquad Q'=Q/Q_s .
\]
Rows m,m' are units modulo Q. Both raw positions are units modulo s on a pinned pair: h unit there and h'-h=kn. The exact reverse-integrality condition and the pin together, on positive factorizations z=m'h, z'=mh'=z+3k, are
\[
 \frac{m'}m\equiv(1+k/z)^{-1}\pmod {Q_s},\qquad
 \frac{m'}m\equiv1\pmod {Q'}.                                 \tag{8}
\]
To verify, m'-m=2ek and 2eh+1=0 modulo s imply
m'-m=-k/h=-k m'/z modulo ks. Its p-primary modulus at every p|s is exactly the p-primary part of Q (since p is odd). Conversely (8) forces the integer divisibility m'-m by 2|k|, and on dividing the p-primary congruences by k forces 2eh+1=0 modulo each p|s. This uses the actual p-adic valuations even when p divides ell. Unit conditions ensure e is a unit at s. The determinant gives m(h'-h)=k(2eh+3); because m is coprime to k, n=(2eh+3)/m is an integer and h'-h=kn. With the original size cutoffs and fixed n/e congruences one has the same exact inverse parametrization as R44. Negative k and composite ell cause no alteration; Q is positive. The old mod-3/e,n restrictions are fixed residue conditions and can be imposed with the old exact masks. No whole-integer primality mask has been introduced into the inner square.

For each p|s choose an integer a_p such that
\[
          a_p=0\pmod {p-1},\qquad 3a_p=1\pmod p .
\]
This is possible by CRT (p>3). Define a multiplicative map on integers unit modulo s, with values in the units modulo Q, by
\[
              \Phi(z)=z^{-a_p}\pmod {p^{v_p(Q)}}\quad(p|s),
                         \qquad \Phi(z)=1\pmod {Q'} .
\]
Since k² is divisible by Q_s, the binomial identity for any integer exponent gives
\[
       \frac{\Phi(z')}{\Phi(z)}
              =(1+3k/z)^{-a_p}=1-k/z=(1+k/z)^{-1}
                          \pmod {p^{v_p(Q)}} .
\]
The ratio is 1 modulo Q'. Hence (8) is exactly
\[
                         m'\Phi(z)=m\Phi(z')\pmod Q .         \tag{9}
\]
In particular the following **normalized** character sum encodes the full e-integrality and pin, with the unit indicator at s:
\[
  \frac1{\varphi(Q)}\sum_{\chi\bmod Q}
                 \chi(m'\Phi(z))\overline{\chi(m\Phi(z'))}.   \tag{10}
\]
Set the multiplier to zero on nonunit positions at s; (9) does not infer any formula there. The unit event is necessary for the actual single-pin diagonal and off-diagonal. The two source weights involving group products are left unchanged.

This exact lift is different from the coprime-shift affine line incidence of R82: here the shift itself contains the pin and there is a higher p-adic congruence. For a physical lift N=D_R z, N'=D_R z', the common multiplicative factor Phi(D_R) cancels from (9) whenever D_R is a unit at s. Thus the endpoint labels m'Phi(N) and mPhi(N') implement (10) on a genuine graph without knowing the shared mark subset. For nonraw patterns the same homogeneous relation is a controlled comparison mask, not a literal reconstructed neighboring-integer pin. The label equality factorization has unit Hilbert cost, in contrast with the sqrt(r) complete-grid lower bound of R82 for coprime shifts.

Moreover writing the source twist as a product on m' and h gives the row-character exponent 1-a_p at p|s (up to conjugation), and the character on h has exponent -a_p. Since 1-a_p is a unit modulo both p and p-1, it is a unit modulo phi(p^{v_p(Q)}). Thus, including the Q' part, the effective row twist is a **bijection of the entire character group of Q**. The choice a_p divisible by p-1 means the extra h twist is trivial on the tame p-1 component. No character count is lost by this substitution.

## 3. Legal polynomial-shift comparison and pruning

Assume the genuine alpha of the particular Type II application satisfies the actual R52 estimates (1)--(3): log-sharp polynomial-height GRH reciprocal sums for all nonprincipal twists, the principal time bound, and the centered principal low-time estimate on all subintervals. Its support for this application is fixed-power rough (all factors exceed x^sigma, sigma>0 fixed), and the original other endpoint may be any bounded true coefficient. This is an existing conditional/external analytic input of R31/R52 for their actual centered proxy. We do not assert it for arbitrary weight alpha satisfying only the original #011 log-range discrepancy.

For s<=x^theta choose the fixed theta sufficiently small relative to sigma and b_*, so that K=3k in (7) satisfies |K| below x^sigma and U by fixed power margins, |K|^3<=Z²x^-epsilon, and |K|/Z power-small. Its modulus Q has polynomial height and its prime factors are <=W. All row factors of either endpoint are therefore units at Q and at the major-arc moduli prescribed in R52. Original #011 h includes the exact ordinary prime slots, designated prime and group weights, so it is one of the profiles in the all-product R52 proof: after removing the m row, the remaining coefficients have fixed divisor-moment bounds. They need not satisfy an independent prime asymptotic. The common character of physical position in (10) multiplies the original endpoint vectors by a mark-independent bounded phase. Shared dilations cancel by multiplicativity; after stripping the remaining h phases can stay inside the true residual-factor coefficients. The bijective effective character on the row is within the true R52 GRH hypothesis, including at polynomial heights. No new Dirichlet-character bound for an arbitrary weighted row is used.

To address palette overlap prune, for each fixed K, every group prime dividing K exactly as in R52's palette-pruning lemma. Since ell has fixed-log-power height and group primes are much larger, the removed primes are precisely group primes in s. Its compressed ideal law, retained auxiliary labels and re-normalization retain the absolute arbitrary-log ideal estimate. On the present **raw unit event at s**, the old and new marked weights are even exactly proportional, with one deterministic product of reciprocal group normalizers: every removed prime is absent from both actual endpoints. The common parity sign and distinct mark selection agree, including the exact-count specialization when used. The ratio of normalizers is 1+O(L^C sum_{p|s, p group}1/p). There is no need to pay an exceptional-site raw absolute error to make this equality on the unit sector. The genuine ordinary coefficients still avoid the original group primes as appropriate; one may retain these restrictions in their bounded coefficients. On all physical vectors and comparison patterns use the pruned operator, whose share products are units at s; no illicit assumption of old-palette unit overlap is required.

All conditions of the R52 polynomial-shift argument are now met. For precision regarding the mod-3 outer enlargement and any other fixed residue masks retained from R44: split the necessary e residue e0 modulo a fixed-log d, then impose m' = m+2k e0 modulo 2|k|d by the normalized character average of R52 §6. The argument shifted by the known 2k e0 is placed on the other bounded row coefficient, not on the genuinely centered row. The resulting first-endpoint character can be multiplied into the existing row twist of (10); all its moduli still have polynomial height. The finite residue classes of the two rows and positions modulo d determine the old fixed masks (including unit/nonunit tests on the small modulus), with R44's physical periodic gauge. On the actual e and n support we keep the original unit conditions; no arbitrary nonperiodic restriction is added after Cauchy. Fixed residue split counts and periodic phases only enlarge the fixed-log arc costs. The normalized character expansion (10) has total coefficient mass one. In particular one obtains an arbitrary-log-small **absolute** raw correlation for the fixed k,Z, with all true endpoint profiles and the exact single pin. Its counting bound is O_D(Z L^-D). Compare it with the current natural diagonal-size target after (7): to achieve O((x/s)L^-D) in the off-diagonal square it is enough to obtain O_D(Z s^-2 L^-D) per fixed k,Z (summing the fixed-log number of terms). The absolute R52 estimate is not this relative estimate for superlogarithmic s.

## 4. Relative comparison terms at subpower pins below the big-group scale

There is a genuine further simplification in the nonraw comparison terms, not just their reformulation. Denote the fixed lower big-group exponent by c_g>0. In this section assume
\[
                         s\le\exp(L^{c_g-\epsilon})            \tag{11}
\]
for some fixed epsilon>0 with c_g-epsilon>0. Retain all the actual full profiles and parameters of §3. Each nonempty free product in a separated comparison contains an actual big-group prime and has scale A0 or B0>=exp(L^{c_g}) up to fixed ratio. Let H'=A0 B0 and Y=ZH', with the original fixed-ratio and log-power cell conventions. All fixed J,m and multiplier/endpoint coefficient normalizations cost fixed log powers, as in the original. The pruning of §3 does not alter these lower heights or moment bounds.

Choose R_*=s^M L^{C_M} with M a sufficiently large fixed number and then C_M sufficiently large. Equation (11) implies log R_*=o(L^{c_g}), so R_* is smaller than both free-product scales by an exponential margin. Apply the original elementary normalized bilinear estimate to the product of the two free products at frequency K theta. Dirichlet approximation with denominator at most floor(H'/R_*) gives, outside arcs in K theta with denominators r0<=R_* and widths O(R_*/H'), the same estimate with saving
\[
    L^C(1/A0+1/B0+R_*^{-1}+R_*/H')^{1/2}
                         \ll L^C R_*^{-1/2} .                \tag{12}
\]
Indeed the approximation now has denominator between R_* and H'/R_*; the integer bilinear estimate retains the original coefficient-square norms, and its logarithmic denominator factor is at most a fixed log power. This works for the actual bounded free-product coefficients, including the retained residue restrictions from separated fixed masks and any harmless character phases. The total Fourier energy of either endpoint is O(Y L^C), so the minor comparison contribution in the harmonic normalization is O(L^C R_*^-1/2).

On major arcs retain **all** additive centers modulo q_arc=|K|r0 for each r0<=R_*. Their half width after division by K is O(1/B), B=|K|H'/R_*. Within each denominator family these arcs are disjoint for large x; inter-family overcounting is allowed. Fixed-log additional factors alter all the following bounds by fixed L powers. R52's exact gcd-sector and character orthogonality argument, equations (7)--(10), applies with these q_arc and B. For clarity the needed ingredients are: the supported m row is unit at all q_arc (these are subpower here); different residual gcd sectors are orthogonal after summing all additive centers; and the original Mellin mean for each bounded divisor profile after extracting that gcd uses its true length Y/U. All q_arc, B and Mellin heights are polynomially bounded, as required for the actual log-sharp GRH row sums. The time truncation errors can be made fixed-power-small. This proves the same uniform total arc energy bound for every chi in (10),
\[
 \frac1Y\sum_{v\bmod q_{\rm arc}}
      \int_{|\beta|\ll1/B}|\widehat{\mathcal U}(v/q_{\rm arc}+\beta)|^2d\beta
 \ll L^C\left(\frac{q_{\rm arc}}B+\frac{q_{\rm arc}}U
          +q_{\rm arc}(B/Y)^2+x^{-c_1}\right) .              \tag{13}
\]
Here c_1>0 is the actual centered principal margin of R52, and the implicit constants can be chosen for the fixed original analytic parameters. In particular this is not using a fixed-log-height nonprincipal estimate at a new uncontrolled modulus.

Since q_arc/B<=R_*²/H', q_arc/U<=|K|R_*/U=x^{-c+o(1)}, and q_arc(B/Y)^2<=|K|³/Z²=x^{-c'+o(1)}, summing these bounds over r0<=R_* gives
\[
       L^C\big(R_*^3/H'+x^{-c''+o(1)}\big) .                 \tag{14}
\]
The first term is exp(-2L^{c_g}+o(L^{c_g})), and the second fixed-power-small. By (11), both beat s^{-M'}L^{-D} for every fixed M',D. After Cauchy in the union of major arcs with the other actual endpoint L2 norm, and (12) with M chosen sufficiently large, **each separated nonraw comparison term** is consequently O_{M',D}(s^{-M'}L^{-D}) in the source harmonic normalization. The fixed-log sum and Mellin integration cost, and the normalized Q-character average, preserve this. This is true even for superlogarithmic s in (11), and in particular pays the required relative s^-2 with any extra fixed logarithmic accuracy.

One further exact observation about the principal exception in (13): since the effective Q-row-character map in (10) is bijective, for any fixed residual gcd sector whose additive character modulus is q0|q_arc, the effective Q-character can be cancelled by some q0-character only if it factors through gcd(Q,q0). (This follows from surjectivity of reduction of the finite unit groups; with any fixed extra normalized-character twist from the preceding residue split, the possible chi form either the empty set or a coset of the same subgroup.) Thus the fraction of all chi in (10) permitting such a principal exception is at most phi(gcd(Q,q_arc))/phi(Q). For the **original** fixed-log r0 range this is O(L^C/s), because gcd(2|k|s,3|k|r0)=|k|gcd(2s,3r0). This improves that exceptional component under the normalized average, not the full physical pairing. With enlarged r0 it is at most min(1,O(L^C r0/s)); estimate (14) did not need this extra saving.

What remains, even under (11), is the actual **signed physical raw-minus-comparison pairing** at relative s^-2. The coboundary gives simultaneous endpoint labels on the lifted operator, and the family Holder of R82 aggregates them without their cardinality. It supplies only the original absolute arbitrary-log bound. In the original ideal construction (§03 of the companion, full component bound), the suppression is theta_m^{s_1/2} with s_1 proportional to log log x and theta_m<=2 ell_mark^{ell_mark}/m^{ell_mark}. Its m and J are chosen fixed after the desired fixed log exponent; J must at least accommodate the probe and shared slots. There is no established uniform estimate at the moving m needed to turn this published bound into s^-2 for superlogarithmic s. One may not choose an arbitrarily growing log accuracy after x or silently enlarge the ideal kernel parameter/vary its constants. Nor does splitting the true position vectors into the Q equality classes reduce their aggregate squared norm by 1/Q: the class assignment is a partition of actual factor contributions, potentially sparse at each position. Thus the R52 full comparison, the relative diagonal and the now-relative separated nonraw terms do not yet prove the desired signed single-pin estimate. Summing arbitrary distinct single pins after Cauchy would require another estimate as well.

## 5. Actual high nonunit pin deletion in long-h raw dyads

This is a separate positive result about the two-pin expanded raw sector of R82, with the original log-size shift and without the adaptive allocation of §2. Let m,m'~U, h,h'~H, Z~UH, all positive polynomial height, with
\[
       H\ge U x^{\epsilon_0},\qquad
       z=m'h,\ z'=mh'=z+3k,\quad 0<|k|\le L^C .
\]
Take squarefree disjoint opposite pins s,t, r=st=x^{o(1)}, all p|r in (3,W], p not dividing k. Keep the actual possible row factors Wrough and true slot coefficients. Allow all physical nonunit cases at these pins. The actual off-diagonal pairs in the Cauchy sum are a subset of the displayed equation with the two pin constraints below; we bound their absolute mass, freely dropping other positive restrictions. The endpoints have fixed-log-power coefficients times fixed divisor powers of their ordinary integers, as in the original #011 branch. All marked weights and their exact restrictions can be upper-bounded by these same positive bounds since the damping and original group counts are bounded as in §03. We do not replace the actual signed sequence by independent rows.

Here (m,m')=1 because a common prime divides 3k, while each row is Wrough. For p|r the rows are units. The raw literal pins, obtained directly from P=2eh+1 and P'=2eh'+1 with m'-m=2ek, are the linear equations modulo p
\[
             (m'-m)h=-k \quad(p|s),\qquad
             (m'-m)h'=-k \quad(p|t).
\]
No z or h-unit assumption is needed for these equations. Thus m'=m modulo p is impossible, and each pin determines one residue of h (equivalently h', since 3k is a unit and the determinant is linear). Chinese remaindering gives a unique h class modulo r for fixed m,m'. If p|s, h is necessarily unit, so the only possible nonunit event is p|h'. The determinant then gives m'h=-3k modulo p; combined with the pin this implies
\[
                            3m=2m'\pmod p .
\]
Likewise p|t and p|h imply 3m'=2m modulo p. A fixed high nonunit prime thus imposes an **extra genuine row ratio**, and at most O(U²/p) pairs of possible row factors satisfy it (p<=W is much smaller than U). The reverse congruence is exact for every prime p|r, not merely heuristic relative to a random prime pair.

For each compatible pair (m,m'), the equality mh'-m'h=3k with coprime rows parametrizes the possible h,h' by one integer parameter, in progressions of steps m and m'. The r pin class restricts that parameter modulo r, since all row factors are units at r. The free parameter length is O(H/(Ur)) and H/(Ur)>=x^{epsilon_0/2}. Each of h,h' is therefore in one progression of modulus m r or m' r, respectively. Its class gcd with the modulus divides r times a divisor of 3k (indeed coprimality of the rows and their roughness force the gcd with the m factor to be one). Factor that gcd off first as in (4). The reduced height is still polynomial and the free parameter length has the same fixed margin. Since the same parameter runs injectively through both progressions, Cauchy and (4) bound the actual positive product of their fixed divisor powers by
\[
                       \ll \frac{H}{Ur}\tau(r)^C L^C .
\]
Any residual divisor factor depending on m,m' is harmless if rows have fixed-power roughness (bounded number of prime factors). For the original Wrough rows with possibly larger multiplicity, the original row coefficients alpha are already assumed L^C-bounded; no divisor weight on the rows is needed. Thus the actual weighted absolute high-nonunit raw mass for a fixed p|r is
\[
                       \ll \frac{Z}{rp}\tau(r)^C L^C .       \tag{15}
\]
All constants depend only on the original fixed exponents and the strict long-h margin; none depends on s,t,p as they move in the subpower ranges. Positivity permits this deletion for the signed sum itself. It treats large nonunit slots directly, without any GRH average or relative error from an artificial independent h-profile.

For bounded divisor-pin coefficients, or coefficients bounded by a fixed power of tau, sum (15) over all r selections and the high nonunit primes p|r,p>R_0=L^A. A prime has at most two opposite allocations. Factoring out one such p shows the sum, divided by Z, is at most
\[
       L^C\prod_{q\le W}(1+C'/q)\sum_{p>R_0}O(1/p^2)
                      \ll L^{C'}/R_0 .
\]
Removing the product bound only makes this positive upper larger. Hence by choosing fixed A after the desired log accuracy, the full high nonunit contribution of these long-h dyads is smaller than any prescribed log power in their harmonic scale. For each individual pin pair the estimate retains the natural reciprocal 1/r (up to its divisor factors) and supplies the additional 1/p. Low nonunit primes require their original exact masks. This result says nothing about the ordinary-weighted short-h or balanced cells, for which H/(Ur) can be too short, or the high **unit** incidence. It is an actual raw absolute deletion, not a relative signed comparison on arbitrary physical nonraw patterns.

## Result

The high single-pin regime now has a relative diagonal, only log-many rescaled genuine shifts, an exact homogeneous unit-cost coboundary for the enlarged integrality+pin modulus, and relative arbitrary fixed s-power-small separated comparisons in (11). The signed physical residual itself still lacks its 1/s² relative precision. Independently, high selected nonunit events of the original two-live raw square can be deleted with their natural reciprocal budget in strict long-cofactor dyads. These are two limited progress statements on actual arithmetic supports, neither a full live-live pin comparison, a new prime-only lower bound, nor a proof of twin-prime infinitude.

