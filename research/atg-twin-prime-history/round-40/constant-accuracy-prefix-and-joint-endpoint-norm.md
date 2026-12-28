# Constant-accuracy physical allocation and joint endpoint normalization

R40. There are three positive results: a finite-prefix version of the original ordinary allocation (with bounded Fourier total variation rather than a log power), a constant-accuracy removal of the close row-pair diagonal in the original naturally weighted Gram matrix, and sharp natural one-endpoint / unsigned joint-endpoint density bounds for the genuine rough proxy and exact-count graph states. These do not establish a signed relative comparison of the two endpoints.

## 1. Stop the auxiliary allocation, not the actual prime slots

In the notation of #011 [§05, allocation invariant and separation](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Prime-Predecessors-with-an-Even-Number-of-Prime-Factors-September-17-2026/build/sections/05-type-ii.tex), retain the original labelled ordinary primes and entire group part. Put S=x^epsilon, E=U/(DS) as in R32, and choose a sufficiently small fixed kappa>0 relative to epsilon and all strict power margins. Fix a band cutoff J0 (independent of x) so late that the product of **all** ordinary slots in bands j>=J0 is <=x^kappa. The geometric sum of the band logarithms gives this pointwise bound.

Run exactly the original smooth allocation on the available high slots j<J0, withholding the designated prime and all group primes. Stop before the low slots, and put every low slot in h. The sum over prefix weights is exactly one on each surviving original tuple. The original argument using the available total logarithms and the next-band capacity shows that any positive prefix extends to a positive full branch, whose final selected product lies in [E L^(-C_s),E]. The product of its additional selected low primes is <=x^kappa. Thus the actual prefix e satisfies

    E x^(-kappa) L^(-C_s) <= e <= E.                              (1)

The original compactly supported complementary transition functions f_0,f_1 still have sum at most one everywhere, and are unchanged on the real positive prefix tree. The same large-group tail deletion can be applied before the allocation; reinserting any previously discarded tuples with multipliers of modulus <=1 costs the same tail. No actual candidate, sign, ordinary slot count, or group part is changed by this choice of auxiliary divisor e.

There are now only a fixed number N0 of transition slots. Their Fourier inversions in the original argument have total variation <=(2 C_F)^N0 = O_kappa(1). For an arbitrary fixed tolerance, all transition Fourier frequencies can be truncated at a sufficiently large fixed T0. The transition phases on a high prime have frequency O_{J0}(T0/L) because the retained bands all have scale proportional to L. The fixed smooth Psi cutoff has bounded integral norm too. If necessary for constant-accuracy estimates of the original bilinear sum, absolute Fourier tails are bounded by the genuine R36 unsigned estimate below, with the same harmonic envelopes, rather than by the crude divisor moment x L^C. There is no summation of the late transition Fourier phases.

For a fixed high branch let r_{e,j},r_{h,j} be the selected and unselected slot counts in band j (including the designated slot in h). Factorial normalizations can be distributed exactly by

    1/r0! = binom(r0,r_{e,j})^(-1) /(r_{e,j}! r_{h,j}!).

The separated factor coefficients have absolute value bounded by the corresponding normalized positive tuple coefficients a_e^+(e),a_h^+(v), each <=1: for any actual prime multiset the number of distinct permutations of the predetermined slots is at most that slot count factorial. The designated prime can be a separate labelled variable in the sum; this does not enlarge that bound after it is summed. All low slots are in v, so their coefficients are the full original low factorial-normalized coefficients, no split entropy. In particular their reciprocal products have masses

    H_e = prod_j V_j^(r_{e,j})/r_{e,j}!,
    H_h = prod_j V_j^(r_{h,j})/r_{h,j}!,

and H_e H_h is a fixed multiple (depending on the finitely many upper bands) of H_Q, since all other r_{e,j}=0. Thus H_e is bounded above and below by fixed positive constants and H_h is comparable to H_Q for any fixed admissible high branch. The separable high-branch scalar from the binomial factors is <=1. The constants need not be close to one.

For the **unseparated** positive prefix allocation, the R36 column harmonic weight is simply B_e=H_Q^lo on the permitted high-product e support, because no low slot is allocated to e. Hence sum_e B_e/e << H_Q, as before. The original row/column pin proof uses e<=E and U/(deP) of positive-power length, so it remains valid with this larger lower e-range. Cutoff (1) costs x^kappa in the maximum shift and in arguments using the minimum e. A spectral or conductor estimate that used e>=E L^-C_s must have that extra power absorbed separately in its strict margin; no unchanged log-scale holonomy bound is asserted.

For separated branch terms the unsigned envelope obeys the same R36 proof: pin the full low ordinary product and one mark per group, and sieve the remaining residual, which has no small prime outside the actual pins and allowed group labels. High branch coefficients have the pointwise bound one and reciprocal mass O_{J0}(1), while the low factorial-normalized mass is H_Q^lo. This gives the same natural unsigned scale with a fixed branch-dependent constant. There are only finitely many branches, so a fixed Fourier-tail tolerance on all their terms suffices to obtain any prescribed constant times that scale. This argument does not justify replacing an arithmetic column test or primitive mask by a smooth Fourier cutoff.

## 2. Actual small relative-shift part costs an arbitrarily small constant

Apply the R36 construction [branch-weighted-macro-localization.md] to either the full or prefix allocation. Write K=2, or K=3 if the actual additional positive-power roughness restriction on mn+2 has been retained. Its physical row and column envelopes can be taken as

    sum_(e,n) |W_{d;m,(e,n)}| <= C V H_Q H_P/L^K * d^(-1)(d/phi(d))^C,
    sum_m |W_{d;m,(e,n)}| <= C U H_P/L^K * c_{d,e},
    c_{d,e}=(B_e/(de))(d/phi(d))^C.

The outer Cauchy factor M_out <= C V H_Q/L, the rough row norm ||alpha||^2<=C U/L, and the weighted Gram T=sum W W*/c has norm <= C T_*, where T_*=UV H_Q H_P^2/L^(2K).

Fix any constant 0<eta<1/10. For every actual column and every row position m, restrict the column sieve for m' to |m'-m|<=eta U. After fixing the compatible prime pins P the parameter interval has length at most a constant times eta U/(deP)+1. For sufficiently large x (threshold may depend on eta), it remains at the same fixed-power sieve level: its length is majorized by a uniform interval of size comparable to eta U/(deP). The R36 upper-sieve proof, including the averaging over allowed group labels and the low-branch harmonic coefficients, gives

    sum_(|m'-m|<=eta U) |W_{d;m',(e,n)}|
       <= C eta U H_P/L^K * c_{d,e}.                            (2)

The constant C does not depend on this fixed eta: choose a slightly lower common fixed-power sieve level first, then take x large enough for any fixed eta. This is important; merely applying a full-column bound would not give (2).

Let T_close = T with entries set to zero for |m'-m|>eta U; include the diagonal. Bounding the entries in absolute value and summing m', then using (2) and the original row bounds, gives

    ||T_close|| <= max_m sum_m' |(T_close)_{mm'}|
              <= C eta T_*.

The same argument works for a smooth symmetric cutoff of close pairs bounded by one, supported on |m'-m|<=2 eta U, with modified fixed C. In weighted Cauchy the absolute contribution is therefore

    M_out * |alpha* T_close alpha|
        <= C eta (x H_Q H_P/L^(K+1))^2.                         (3)

No cancellation, rank of the high space, or arithmetic equidistribution of alpha has been assumed. A desired fixed accuracy in the bilinear sum can be enforced by choosing eta a sufficiently small fixed constant after the geometric data. This is a true physical Gram estimate; T_close need not itself be PSD.

On the complementary rows split e into smooth ordinary dyadic ranges e~E' within (1), and z=m'h into z~Z as usual. The exact determinant shift k=(m'-m)/(2e) satisfies |k|~_eta U/E', and Z~Ux/E'. Hence the geometric ratios U/(k E') and Z/(k UV) in the original pulled-back cutoff formulas are bounded by constants depending on eta. On the fixed logarithmic-coordinate boxes, every derivative of the smooth dyadic e,n majorants and the smooth row-separation cutoff is accordingly bounded by a corresponding constant, not a power of L. Their ordinary fixed-dimensional Fourier separation has total variation O_eta(1), and its tail has any fixed desired tolerance at a fixed cutoff.

This is a per-dyad geometric statement, not permission to discard the actual e support, n primality, divisor compatibility, or primitive CRT masks. The actual c_{d,e} and all arithmetic restrictions remain in the true Gram estimate (3). In particular summing separately enlarged dyads can still lose a logarithmic factor. The all-dyad trim (3) itself has no such loss.

## 3. Exact-count endpoint norm with no divisor or ordinary allocation loss

Use the true fixed-power rough proxy of R30: all prime factors of supported m~U exceed R=x^sigma; every ordinary and group prime is strictly below R. The group palette here can be the proposed finite disjoint groups at polylogarithmic heights, with bounded positive reciprocal masses V_g and artificial list length M=J+ell, J growing as a fixed power of log L. At a graph position z restrict by the **actual** mark-independent projection P imposing that its group part is squarefree and has exactly M distinct primes from each group. This is a diagonal orthogonal projection on the original physical state space of the companion [§3, physical-state and endpoint pairing definitions](https://raw.githubusercontent.com/openai/math/main/preprints/Weighted-Dilation-Graphs-Smooth-Shifted-Primes-and-Totient-Fibers-September-24-2026/build/sections/02-transference.tex), not a resampling of marks.

For a separated endpoint core and z in its support, write z=m v g, where v comes from the specified h ordinary slots and g is the group part. This factorization is unique: the >R prime part gives m, the disjoint ordinary and group palettes give v and g, and primes outside these palettes cannot occur in a contributing z. Thus, even with arbitrary unit-modulus individual slot phases, characters, and Mellin phases, the mark-independent endpoint coefficient satisfies

    |f_z| <= |alpha_m| a_h^+(v),       a_h^+(v)<=1.

At the exact-count squarefree positions the mass of the mark fiber is C_M=prod_g M! V_g^(-M). In particular

    ||Pf||^2 = C_M sum_(z~Z, exact group support) |f_z|^2.

The normalized reciprocal group mass is bounded by one:

    C_M sum_(g squarefree, omega_g=M all groups) 1/g
       = prod_g Prob(M independent mu_g draws are distinct) <= 1.       (4)

It is 1+o(1) when min group prime >=L^A (A>0 fixed) and M is a fixed power of log L, by the union bound on repeated draws.

The designated ordinary prime remains in v at every branch and is of fixed positive-power height. For any fixed ratio interval [Y,cY] the actual reciprocal ordinary mass localized there is

    sum_(v in [Y,cY]) a_h^+(v)/v << H_h/L.                       (5)

Indeed expand all ordinary labelled primes except the designated one, then the designated prime lies in a fixed ratio interval within its own band. Its reciprocal prime sum is O(1/L) uniformly by the ordinary upper prime count; the remaining normalized harmonic masses give (5), since the designated band's mass is bounded below. Prime repetition cannot increase the sum by this ordered-tuple argument.

For fixed v,g with z~Z and m~U, rough count gives at most C U/L integers m. Use a_h^+(v)^2<=a_h^+(v), then U<=O(Z/(vg)) because of the actual dyads, and v in the fixed-ratio interval forced by z~Z and m~U. Equations (4),(5) prove

    ||Pf||^2 << Z H_h/L^2.                                       (6)

This bound is uniform in all the endpoint phases and in J= (log L)^a for fixed a. It uses no divisor-square moments and loses no factor from exact-count scarcity; the physical state normalization has already compensated that scarcity. It applies to actual endpoint cores and their mark-independent exact-count projection, not to arbitrary extra multipliers with large sup norm.

There is also a sharpness statement for the ordinary separated core itself (not a signed correlation). Take zero phases and the normalized positive h coefficient. Restrict ordinary tuples to squarefree products within every band: their reciprocal mass is (1-o(1)) H_h, because all ordinary primes are >=L^20, each band has bounded slot count and positive bounded reciprocal mass, and there are O(log L) bands. For these v, a_h^+(v)=1 by counting permutations with the exact slot factorial. Take actual prime m in the dyad, on which the R30 proxy has |alpha_m|>=c>0 after choosing its fixed sigma small enough (the exact cell ratios in R30 give this uniformly on full cells). Thus the genuine prime harmonic mass with |alpha_m|^2 is >>1/L. Combine with the 1+o(1) reciprocal group mass in (4), sum over polynomial-height dyads of z=mvg, and note that each such z contributes comparable 1/Z on its dyad. One obtains

    sum_Z ||Pf_Z||^2/Z >> H_h/L.

There are O(L) dyads, so some actual endpoint dyad attains ||Pf_Z||^2 >> Z H_h/L^2. This is an endpoint norm for a genuine normalized separated core; it does not assert that the dyad achieves every original e-target condition or that the integrated signed determinant correlation is large. It explains why the generic constant graph estimate delta ||Pf||||Pg|| cannot by itself recover the product of two rare arithmetic densities.

## 4. A joint two-endpoint upper bound on the same actual pins

Here retain actual group products g,g' (for example from two compatible exact-count states) and a genuine nonzero shift Delta, with |Delta|<=x^C for fixed C. All group primes are disjoint from the ordinary bands and are >=L^A. Assume g,g' are the actual exact-count group products above, hence squarefree and with O(H^a) factors in each of the fixed groups. The bounded Euler-cost upper estimate below also works for compatible pins with merely bounded total reciprocal group-prime cost; subpower height alone is not used to claim an o(1) cost. Consider actual endpoints

    z=m v g,     z+Delta=m' v' g',       m,m'~U,
    P^-(m),P^-(m')>R,

with z,z+Delta in fixed-ratio intervals of size Z, and v,v' coming from their genuine ordinary h profiles. Require the actual fixed-power long-cylinder condition

    U^2/Z >= x^c

for fixed c>0, as in the large-row/small-complement orientation. It implies the CRT interval for both actual products is still power-long: v g,v'g' << Z/U, so the common modulus lcm(vg,v'g') is << (Z/U)^2, and its free interval has length << Z/lcm but at least a constant-power scale when using a full containing dyad.

Compatibility implies gcd(v,v')|Delta and gcd(g,g')|Delta; on compatible choices CRT gives one class modulo lcm(vg,v'g') = lcm(v,v') lcm(g,g'). Choose a common sufficiently small fixed-power sieve level. For primes <=that cutoff outside the modulus and Delta, the two actual quotient roughness conditions on m=z/(vg) and m'=(z+Delta)/(v'g') forbid two distinct classes in the free coordinate. At primes dividing Delta there may be only one, and we pay the standard factor (|Delta|/phi(|Delta|))^C; at primes dividing the modulus both restrictions can be omitted with bounded cost. Indeed the ordinary slots have O(log L) labels each >=L^20, and the exact-count group slots have O((log L)^a) labels each >=L^A, so the total reciprocal cost of all these omitted primes is o(1). The elementary dimension-two upper sieve from R36 therefore yields, for each fixed compatible v,v',g,g',

    #z << [Z/(lcm(v,v') lcm(g,g') L^2)] (|Delta|/phi(|Delta|))^C.       (7)

Now use the genuine positive ordinary tuple weights. Their joint compatible harmonic mass is bounded by the product of their localized masses up to constants, **including the common factor**:
    
    sum_(v,v', gcd(v,v')|Delta) a_h^+(v) a_h'^+(v') gcd(v,v')/(v v')
         << H_h H_h'/L^2,                                            (8)

where each v,v' is localized in its actual fixed-ratio interval forced by U,Z,g or g'. To verify (8), expand gcd(v,v')=sum_(a|v,a|v') phi(a) and retain a|Delta. A pin a dividing an ordinary product can be assigned to its labelled slots in at most r0^(Omega(a)) ways; each pin replaces one reciprocal-prime harmonic draw by its specified value 1/p and its reciprocal normalizer. Because every band's harmonic mass is bounded below, the pinned mass is <=H_h C_0^Omega(a)/a. If no prime of a lies in the designated band, the designated prime remains available for localization and the mass is <=(H_h/L) C_0^Omega(a)/a. The same holds at the other end. Only ordinary primes >=L^20 can occur in a. The full pin divisor sum is bounded by

    prod_(p|Delta, ordinary p) (1 + sum_(j>=1) C_0^(2j)/p^j) = 1+o(1),

since |Delta| is polynomial and each p>=L^20. The terms involving a prime in either designated band lose up to L^2 in the localized estimate, but their Euler tail is O(L/x^tau0) for a fixed tau0>0 (the smaller designated band exponent), hence power-small even after that loss. This proves (8), uniformly for the fixed compatible group products and real shift. There is no independence assumption on v and v': their common divisor was explicitly charged.

Combining (7),(8), the actual weighted two-endpoint support, with both Rrough quotient restrictions and the two ordinary product localizations, obeys

    sum_z a_h^+(v(z)) a_h'^+(v'(z))
            1_(g,g' fixed actual, both quotient rough, both ordinary profiles)
       << [Z/lcm(g,g')] (H_h H_h'/L^4)
                       (|Delta|/phi(|Delta|))^C.                       (9)

This is an unsigned upper bound at the joint product-density scale. The two group products and any group state normalizations can be kept explicitly. Conditional on fixed compatible group pins no artificial group prime is inserted into an actual core. The singular factor of Delta is explicit; an average over any proposed signed graph kernels still needs its corresponding weighted estimate. If one adds more genuine residue conditions, dropping them is legitimate only for this unsigned upper.

## 5. Remaining comparison

The graph endpoint contraction of the proposed constant-group/large-list redesign, if proved, bounds a signed pairing by delta ||Pf||||Pg||, which by (6) is of order delta Z sqrt(H_h H_h')/L^2. The scale in (9) has the product of the two small ordinary/rough densities, not their geometric mean. Even with arbitrarily small fixed delta, the one-endpoint norm bound does not supply the factor sqrt(H_h H_h')/L^2 between these scales. The sharpness check in section 3 shows that improving the separate endpoint norms alone cannot generally supply that factor.

Equation (9) recovers the missing density in an unsigned true joint count in the long-cylinder orientation. It is not legitimate to multiply (9) by the signed graph contraction delta: both ordinary pin conditions have now entered the same CRT cylinder, and there is no demonstrated conditional signed operator estimate on it for the actual alpha. The common group constraints, primitive fragment factors, actual e-support and n-primality restrictions must also remain common. In the opposite orientation U^2/Z without power margin, (7) has not been proved by this argument.

Thus the prefix allocation eliminates the earlier O(log L) transition Fourier loss, (3) eliminates the near-diagonal geometric time loss at controlled fixed error, (6) evaluates the exact-count endpoint L2 scale, and (9) provides its genuine unsigned joint-density counterpart. A relative signed comparison on that joint arithmetic support, or another independent cancellation mechanism of the same natural scale, remains outstanding. No factor-two extraction or twin-prime conclusion is asserted.
