# R41: a signed joint-density comparison on actual two-rough endpoints, without the high primitive mask

This note combines the fixed-Q ideal estimate with genuine long CRT cylinders. It recovers the **product** of the two ordinary/rough densities in a signed graph comparison for small fixed-power rough windows, without a physical spectral projection. Its limitations are essential: the endpoints are two rough integers, not two true prime-discrepancy tests; the primitive signed modulus s>1, an extra unseparated actual prime or determinant restriction, and the full weighted sieve residual are not included here.

## 1. Data and claim

Use the exact physical dilation graph and normalization of [Weighted Dilation Graphs, Section 02](https://raw.githubusercontent.com/openai/math/main/preprints/Weighted-Dilation-Graphs-Smooth-Shifted-Primes-and-Totient-Fibers-September-24-2026/build/sections/02-transference.tex), but with the R40 fixed polylog palette and J=H^a for fixed sufficiently large a, M=J+ell, fixed ell. Let all group primes be >=L^A (A fixed positive), and assume k is an actual nonzero integer, |k|<=x^C, coprime to all group primes. The dilation shift is Delta=kD, with D formed from shared labels and auxiliary free labels, exactly as in the physical graph. Use its pattern family with ideal norm at most epsilon for all additive phases, per fixed Mellin frequency zeta, and constant integrated absolute kernel cost, as in the fixed-Q note. More explicitly the K for each pattern is the product of the two selected probe kernels (or the raw coefficient 1) with Mellin compensation if needed; all conditional absolute integrals over the auxiliary free labels are bounded by a fixed C_epsilon, and the number of patterns is fixed. Its supremum is H^C'. The ideal family exists by the ideal alternating cancellation/Hoeffding proof of R40 using the fixed-Q single-comparison estimate. Choose epsilon first. We do not need the physical moment estimate.

Let U,Z be power scales with U²/Z>=x^c, c>0 fixed. Use both position windows contained in [Z,2Z] and both quotient windows in [U,2U]; choosing differing comparable endpoint dyads is harmless. Let v,v' be honest ordinary slot products, supported on disjoint palettes from the group primes, all ordinary primes odd and >=L^20. Ordinary profiles a(v),a'(v') may be complex, dominated by their true factorial-normalized nonnegative profiles a^+,a'^+, with harmonic masses H_h,H_h' as in R40. Assume a designated ordinary slot in each profile belongs to a fixed positive-power band with bounded positive reciprocal mass. All ordinary primes are <y=x^sigma, where sigma is a sufficiently small positive fixed power, specified below. Such a slot geometry may be chosen before applying this lemma. Do not infer that an already fixed highest ordinary slot of another argument is smaller than y.

At a position z and exact-count state with group product g (actual M distinct primes in every group), the endpoint multiplier is zero unless z=m v g, with the stated windows and P^-(m)>y; use a(v) as coefficient. Because all group and ordinary primes are <y, and their two palettes are disjoint, m,v,g are unique on such a position; its actual group-prime part is exactly g, squarefree. Thus the weights also impose the exact-count projection P at both ends. The same applies at z'=z+Delta with a'. Denote the signed physical pairing of the pattern family on these two endpoints by B. (One may also insert fixed-window indicators for the two positions or quotients.) Write B_h=C_loc H_h/L and B_h'=C_loc' H_h'/L for explicit fixed envelopes of the localized ordinary harmonic masses, as given by the designated slot argument. For every fixed eta>0, provided sigma is chosen sufficiently small depending on eta and the long-cylinder margin and the stated ordinary-slot condition holds, the claim is
\[
 |B|\le (C\epsilon+\delta+o(1)), Z\frac{H_h H_h'}{L^2}\,\mathfrak V(k;y),             \tag{1}
\]
where
\[
 \mathfrak V(k;y)=\prod_{q\le y}\left(1-\frac{2-1_{q\mid k}}{q}\right)
\]
is the genuine two-root roughness product for even k; it is zero for odd k, in which case B=0. The ideal coefficient is epsilon at this explicit envelope scale, and C_epsilon depends only on the fixed group comparison. For example choose epsilon and then eta to make their sum as small as prescribed, then choose sigma and a compatible fixed ordinary geometry. For a geometry already fixed, the displayed inequality has only its stated cutoff budget. This obtains arbitrarily small fixed coefficient at the **joint** two-endpoint envelope scale in a compatible redesign. For even k, the product is comparable to (log y)^-2 times the standard singular correction for q|k. It is important that both sides of the comparison have the actual same group labels in their defining congruences; none are resampled in the physical pairing.

The dependence of sigma and geometry is real. By measuring the estimate against B_h B_h' we need not first absorb a geometry-dependent localization constant when choosing the ideal accuracy. The envelopes themselves can worsen in a redesign, and need not be comparable with absolute constant to a separately prescribed target main. There is no uniform assertion in arbitrary growing ordinary multiplicities.

## 2. Fixed labels and fixed ordinary pins

For fixed lists at both endpoints, write g,g' for their actual products and let a0=vg, b0=v'g', h0=gcd(a0,b0). The auxiliary labels are banned from both endpoint lists. Except for overlaps of unshared source and target labels, distinctness is the physical list rule. If an additional unshared overlap q occurred, q would divide both positions but not D; since q does not divide k this is incompatible. Thus every valid endpoint pair has gcd(g,g') equal to the shared product, and this divides D. Auxiliary repetitions can occur but their total probability under the later independent reciprocal labels is o(1) even after multiplying the H^C' coefficient supremum. We will retain the actual compatibility rule and discard those repetitions when we reach that averaging.

The two congruences z=0 mod a0, z=-Delta mod b0 hold exactly when h0|Delta. Since ordinary and group palettes are disjoint, the remaining compatibility requirement is gcd(v,v')|k. For compatible labels and pins use the unique CRT class mod lcm(a0,b0). Parameter t in it gives
\[
 m=m_0+(b_0/h_0)t,\qquad m'=m'_0+(a_0/h_0)t,qquad
 (b_0/h_0)m'_0-(a_0/h_0)m_0=\Delta/h_0.
\]
The simultaneous windows are one interval I of z and its parameter interval; a full containing position interval has parameter length comparable to Z/lcm(a0,b0). Whenever the windows intersect, a0,b0<<Z/U; hence this containing length is >=constant U²/Z>=constant x^c. The actual intersection may be short or empty.

For primes q outside the fixed modulus a0 b0 and outside the group palette, the two excluded roots of m,m' modulo q coincide iff q|k. At q|a0b0 one or both roots can degenerate; they can even make the entire interval impossible if a constant form vanishes. For the unsigned upper bound, drop the conditions at these primes. The two-root product is enlarged by a factor 1+o(1), uniformly: the number of pinned prime factors is O(H)+O(H^a), all ordinary primes >=L^20 and group primes >=L^A. At group primes q not in the modulus, the exceptional one-root case for q|Delta/h0 can only come from the auxiliary labels (or k, excluded here); this changes the product by 1+o(1) as well. The upper comparison is thus uniform even with common ordinary pins.

For the **good** ordinary pins impose gcd(v,v')=1 and gcd(vv',k)=1. Now compatibility at every pinned group and ordinary prime is automatic after the physical bans; no constant form vanishes. To verify the latter, the two slopes a0/h0 and b0/h0 are coprime; at a prime dividing one slope the constant of that form is a unit unless q|Delta/h0. For unshared group primes this cannot occur by the ban and the unit k; for ordinary primes it cannot occur by the good-pin condition. At shared group primes the two slopes are units and the only possible change in root counts is harmless, at primes >=L^A. All local restrictions therefore have a nonzero product for even k, and that product is (1+o(1)) mathfrak V(k;y), uniformly for actual compatible good labels/pins, without losing an Euler constant. For odd k both odd affine endpoints would differ by the odd integer kD, which is impossible; all ordinary and group primes are odd.

For clarity an elementary block version of the fundamental lemma suffices. Handle primes up to a fixed large W_0 exactly (including q=2); divide the rest into log-half blocks with upper endpoints y^{2^{-j}}, ending at W_0. In each block the count N_j of excluded roots has a model mean sum g(q) bounded uniformly since g(q)<=2/q and Mertens. Its independent model zero probability is bounded below by an absolute constant. Use the upper Bonferroni polynomial U_j of even degree 2(m_0+j) and gap Delta_j=binom(N_j,2(m_0+j)+1). Pointwise U_j>=I_j and 0<=U_j-I_j<=Delta_j; the same positive product-gap decomposition as R26 gives upper prod U_j and lower prod U_j-sum_j Delta_j prod_{i!=j}U_i. In the independent root model the normalized gap in each block is at most an absolute constant times C_0^{2(m_0+j)+1}/(2(m_0+j)+1)!, so the upper/lower expected products differ from the exact root product by relative O(exp(-m_0)), uniformly in every fixed pin. (If a local obstruction is present the actual count is identically zero.) The complete squarefree expansion has coefficients of magnitude at most one, since a gap term has exactly one block exceeding its ordinary truncation degree; CRT realizes each pin with at most 2^omega(d) roots. Its support d<=y^{4m_0+6} times a fixed W_0-wheel follows by the geometric log-height sum. Choose m_0 first so the relative model error is <=eta. Take a divisor level x^b with b<c/4, and then sigma so small that (4m_0+6)sigma<b. The unweighted interval remainder for each squarefree divisor is O(2^{omega(d)}); summing the usual bounded block-sieve coefficients at this level is O(x^b poly(L)), negligible relative to (Z/lcm) mathfrak V(k;y), as the latter >=constant x^c/L² for even k. Apply the upper/lower polynomial estimates to the actual window intersection, including if it is short; the relative-to-containing-interval remainder is still uniform. For good pins we obtain
\[
 \#\{z\in I: z\ \text{in the real CRT class},\ m,m'\ y\text{-rough}\}
 =\frac{|I|\,\mathfrak V(k;y)}{vv'\operatorname{lcm}(g,g')}
  + O\left((\eta+o(1))\frac{Z\,\mathfrak V(k;y)}{vv'\operatorname{lcm}(g,g')}\right).        \tag{2}
\]
For all compatible pins, use only the corresponding upper with O(1) replacing eta, and lcm(v,v') in place of vv'. No true prime-pair count is used. The estimate permits bounded cutoffs that are linear combinations of interval indicators with total variation uniformly bounded, by applying the same count separately to their interval intersections.

## 3. Exceptional ordinary pins and integrated absolute graph coefficients

For fixed g,g', v and v' in any contributing window are in fixed-ratio intervals forced by z~Z and m~U. The designated-prime localization of R40 gives the reciprocal mass bounds C H_h/L and C H_h'/L on these intervals. Its pinned version says that for an ordinary divisor a, localization costs at most (H_h/L) C_0^Omega(a)/a unless a includes a designated-band prime, in which case omit the 1/L. This follows by assigning the pinned factors to their actual slots and leaving the designated prime free. All band reciprocal masses are bounded below and slot multiplicities per band are bounded.

The total joint **compatible** harmonic mass with a nontrivial common divisor or an ordinary prime dividing k, weighted by gcd(v,v'), is o(H_h H_h'/L²), uniformly in g,g'. Indeed expand gcd as sum_{a|v,v'} phi(a), and compatibility restricts a|k. The mass of a>1 in this Euler sum is O(sum_{p|k, ordinary}1/p)=o(1), since all ordinary primes >=L^20 and k polynomial. Terms in which any pin is in a designated band incur up to L² but their reciprocal tail is O(L/x^tau) for fixed tau>0. The terms a=1 with p|k in one of v,v' use the same one-end pin argument. This is the argument of R40 joint-support bound, with the nontrivial tail retained. Thus (2)'s upper counterpart pays all bad actual ordinary pins by o of the joint scale.

Later we will sum the main over **all** v,v' without compatibility. Restoring the incompatible gcd(v,v')>1 with independent product weights costs o(H_h H_h'/L²) as well: sum the two-end p pins over ordinary p>=L^20, weighted by 1/p² instead of 1/p; the designated-band exceptions are again power-small. The pins dividing k were just treated already.

Now multiply (2) by the exact physical label normalization: V_g^{-M-t_g} in each group and the reciprocal probabilities of its auxiliary free labels. Since gcd(g,g') is the shared product, the factor 1/lcm(g,g') converts this **literally** into the independent probability laws on the source, unshared target and auxiliary labels. There is no combinatorial multiplicity change: the source and target lists are the same ordered lists of the physical definition, and endpoint symmetry averages preserve the pairing. In bounding errors it suffices to use those independent probabilities, further restricting to all physical bans and distinctness. The integrated absolute mass of the pattern family is <=C_epsilon by the fixed-Q kernel bound, and the summation of all positive ordinary pin errors in (2) costs at most
\[
 C_\epsilon(\eta+o(1)) Z B_h B_h'\mathfrak V(k;y).
\]
Bad pin errors have the same formula with o(1) regardless of eta. We may make the coefficient small by choosing eta after epsilon; the small-cutoff condition just proved is required. The explicit ordinary envelopes, rather than a preassigned smaller main, are the denominator of this assertion. It does not hold automatically for every original fixed-power Rrough cutoff. Restoring all independent reciprocal-label samples disallowed by numerical collisions costs o(1) of the same scale, by the O(J²/L^A) collision probability times the H^C' pointwise kernel bound. This restoration is only for the integrated ideal main, not for the actual factorization count.

## 4. Pairing the replaced main by the ideal operator

Set, as functions of continuous z and the *full endpoint label list* of product g,
\[
 F(z,\mathbf p)=1_{z\in I_Z}\sum_v \frac{a(v)}{v}1_{z/(vg)\in I_U},
 \qquad F'(z,\mathbf p')=1_{z\in I'_Z}\sum_{v'}\frac{a'(v')}{v'}1_{z/(v'g')\in I'_U}.
\]
The position windows are fixed, quotient windows fixed-ratio, and the designated ordinary slot argument gives **pointwise**
\[
 |F|\le C_{loc}H_h/L,\quad |F'|\le C_{loc}'H_h'/L.
\]
They are symmetric within every endpoint group. The two factors vv' from (2) occur exactly in these definitions after removing all bad pin restrictions as in §3. The replaced signed main divided by mathfrak V(k;y) is now the independent-label expectation of the exact finite pattern sum
\[
 \sum_\nu \int_{\mathbb R} F(z,\mathbf p)F'(z+kD,\mathbf p')
                  K_\nu D^{i\zeta}\,dz.                              \tag{3}
\]
Conjugation of the first test is optional, absorbed by conjugating F. Each pattern has the original shared labels and auxiliary sampling law. The small groups have no freed probes; fix their shared lists (the same J slots for every pattern), so D_S is fixed. Their unshared ell labels at the two endpoints are independent and do not enter D or K. Average F and F' in these unshared variables separately, by Jensen. There is no extra small-group norm factor.

Fourier transform the continuous position variable z. The translation factor in (3) becomes e(k xi D_S D_B). Apply the ideal **big-group** operator bound at Theta=k xi D_S to the transformed endpoint functions, whose symmetry in the big groups is preserved. The factor D_S^{i zeta} is a fixed unit. Thus after averaging the small shared lists and integrating xi, Cauchy and Plancherel bound (3) by
\[
 \epsilon\|F\|_{L^2(dz\,d\mu)}\|F'\|_{L^2(dz\,d\mu)}
 \le \epsilon Z B_h B_h' .
\]
This is the **joint** ordinary-product density (not the square root of two sparse actual endpoint densities). Both roughness factors are already in the real CRT main (2). Together with §3 it proves (1). In particular we have used the ideal norm directly on a justified real main; we did not multiply a generic physical graph moment bound by an independently obtained unsigned count.

## 5. Remaining work

* The proof needs an actual long free interval of length polynomial, small enough fixed-power y, and ordinary profiles compatible with that y. It does not reach a primality-selecting roughness threshold y>sqrt(m), nor a true prime minus proxy endpoint. Its result concerns two rough **integer** endpoints.
* If the primitive fragment F_s is inserted, bare signed CRT means scale s^-2 but absolute variation costs order 1/s. A fixed fundamental-lemma error eta then no longer pays the remainder. The exact-count R40 theorem handles the group mask for fixed-power s but cannot extend (2)'s two roughness tests by taking absolute errors. A new signed roughness approximation or arithmetic cancellation is required.
* An actual n-prime placement, e-constraint, or an arithmetic coefficient depending jointly on the group labels and cofactor cannot be dropped or silently Fourier-separated. An arbitrary condition on the cofactor interval is not covered by this theorem. Any continuation must check these physical dependencies before applying (3).

Thus the small constant / relative density gap is closed for this explicitly unmasked small-power **rough-window subproblem**, not for the full original weighted shifted prime theorem, the switched Selberg test, or the twin-prime conjecture.
