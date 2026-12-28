# Natural off-diagonal after positive column enlargement; true n and e in the determinant

R42. This complements the R40 constant-accuracy prefix allocation and the proposed R41 ideal comparison on a joint long CRT cylinder. There are two concrete positive results: the actual prime n filter has a common ideal Fourier representation with an ordinary-prime Plancherel gain; and a different, elementary weighted Cauchy argument recovers the full natural unsigned off-diagonal scale after legally enlarging e (and optionally n) **before** the signed expansion. The latter retains the actual divisor mask. A relative positive rough model is available under explicit Dirichlet GRH and scale conditions. We do not derive the signed comparison for the actual alpha or a prime-pair conclusion.

Throughout L=log x, UV~x, d~D, d squarefree and (d,6)=1, S=x^epsilon. Fix one separated high prefix branch as in R40, with only finitely many high allocation choices, original low ordinary slots all in h, and bounded phases absorbed into the normalized coefficients a_e(e),a_h(h). Their absolute values are bounded by the corresponding factorial-normalized positive tuple coefficients. Ordinary prime supports are disjoint from group supports. All supported ordinary primes are below the rough cutoff R on the actual m, and above L^20, and the smallest selected high e-slot exponent is fixed positive. There is a designated ordinary prime in h of a fixed positive-power height.

In the low-height exact-count carrier, h has a group-squarefree part with a fixed number of primes per group, and its mark coefficient is the actual reciprocal-mass-normalized constant on that support; retain its harmonic mass H_P (a fixed positive constant in this redesign). The groups are finite and all group primes are >=L^A for some fixed A>1. The estimates below also allow differing fixed group/ordinary profiles at the two ends, with products of their respective harmonic masses. We use H_e,H_h for the actual ordinary harmonic profile masses. H_e is bounded above and below by constants after the fixed high prefix is chosen, H_e H_h~H_Q up to fixed geometric constants, and H_h is not replaced by a constant in any estimate. In particular the original growing low ordinary bands can remain for the unsigned upper bound. The GRH relative model below uses a stronger coprimality choice, for example a finite ordinary carrier with every ordinary prime above the shift range.

Fix an e-dyad E' in the original prefix range [E x^(-kappa) L^(-C_s),E], E=U/(DS), and put H=x/E', K_0=U/E'=H/V up to constants. Use H for this height only in this note (not for log L). We require positive fixed-power margins

    E'/(V D) >= x^c,      p_designated >= x^tau,      K_0 <= x^(tau-c),

for fixed c,tau>0, reducing c as needed. The first is the true long free integer interval for the divisor-masked expanded column; the second and third give the long parameter interval at the designated prime of an endpoint. These can be imposed in the unbalanced strict range with sufficiently small polynomial allocation slack and divisor level, but are not asserted for all factor ranges.

## 1. Enlarge columns while the quadratic is positive

In the fixed separated branch the actual masked bilinear expression is

    B_d = sum_(e,n) a_e(e) beta_n
                   sum_(m: mn=2eh+1, d|mn+2) alpha_m a_h(h).

Here beta is supported on true primes n~V, alpha on the true Rrough m~U, and both are bounded by one. Retain e in the actual E' dyad. For arbitrary |gamma_d|<=1 apply Cauchy to the *unexpanded* sum:

    |sum_d gamma_d B_d|^2 <= M_out Q,
    M_out = sum_(d,e,n) |a_e(e) beta_n|^2/(de),
    Q = sum_(d,e,n) de |sum_(m:mn=2eh+1,d|mn+2) alpha_m a_h(h)|^2.

The outer e support is the exact actual high branch profile. At least one high e-slot exists on this dyad because E' has positive-power height. Holding all its other labelled primes fixed, this slot is confined to a fixed-ratio interval inside its positive-power band. The harmonic prime count costs O(1/L), with all factorial normalizations as in R40. Thus

    M_out << V H_e/L^2.                                             (1)

The true prime count for n supplies the other 1/L. The d reciprocal dyad sum is bounded. This uses neither any e majorant inside the expanded signed off-diagonal nor any artificial independence.

Q is a sum of nonnegative squares. Hence one may enlarge e from its exact high ordinary profile to *all* integers in this same dyad with P^-(e)>y_e, for any fixed-power y_e below the smallest actual selected high ordinary slot. One may also enlarge n from true primes to all integers n~V with P^-(n)>y_n, for any fixed-power y_n below V. These are enlargements only of the inner column index set after (1); the outer true prime factor and actual e profile remain unchanged. The new columns retain the exact equation mn=2eh+1, the actual h coefficient and all d masks. In particular this enlargement does NOT change alpha to a positive rough proxy. The enlarged Q bounds the original Q from above by PSD, even with arbitrary signed alpha and phases. We use the n rough version for the later two-sided model, and either n prime or n rough for the upper bound.

The new diagonal is power-small here. Pointwise the normalized h coefficient is at most a fixed log power (in the fixed exact-count group carrier it is bounded). Counting v=mn~x, possible factorizations m,n, possible e| (v-1)/2, and possible d|v+2 gives, by fixed divisor moments,

    Q_diag << D E' x L^C.

Relative to Ux times any fixed inverse log power the ratio is at most (DE'/U)L^C<=S^-1 L^C. There is no Fourier enlargement of the true weights in this diagonal estimate.

## 2. Exact free e variable and the third small-prime exclusion

For an actual off-diagonal pair in Q, the same n,e,d occur, and

    m' - m = 2 e k,          h' - h = k n,      k!=0, d|k,
    m n = 2 e h + 1,        m' n = 2 e h' + 1.                      (2)

In particular |k|<<K_0, h,h'~H. Both equations force (n,2hh')=1, even when n is composite after the legal enlargement. Also d|mn+2 forces (d,n)=1 and (d,e h)=1 because (d,6)=1. Therefore, for fixed actual h,h',n satisfying h'-h=kn, compatible possibilities for e are a single class mod n given by 2eh=-1 mod n, with the additional class

    2eh = -3 mod d.

The two classes are compatible iff the corresponding unit conditions hold. If compatible, write e=e_0+nd t, and put

    m=m_0+2hd t,             m'=m'_0+2h'd t.

The starting constants are integers satisfying both equations in (2); the second follows from h'-h=kn and the first. Conversely every t meeting the dyadic size windows gives the integer equations and both d masks. This is an exact integer parametrization, not a smooth replacement of the e or n tests.

The determinants of the three affine forms (e,m,m') are, up to signs, d, d and 2kd. For example n m_0-2h e_0=1 and n m'_0-2h' e_0=1, while 2h m'_0-2h' m_0=-2k. Their common free t interval is contained in one of length O(E'/(nd)), power-long by assumption. Sieve the three genuine necessary roughness tests on e,m,m', with a common sufficiently small positive-power cutoff y<=min(y_e,R,y_n) (the last restriction is harmless for prime n). At any prime ell>=5 outside d k h h' n the three forbidden roots are distinct. At ell|k but not the other factors the m and m' roots coincide; e is a distinct root. At ell|d all forms are nonzero since d|mn+2, (d,6)=1 and e,h,n are units. We may omit the conditions at all slope/determinant exceptions for an upper bound with the usual fixed power of |k|/phi(|k|), since d|k and h,h' have O(log L) ordinary slots and a bounded number of group primes, all at least a fixed arbitrarily large log power. The n factors do not occur at the sieving primes when n is y_n-rough. Any fixed small primes can simply be handled separately in the upper bound.

The uniform elementary dimension-three upper sieve on this actual long interval gives

    #e << E'/(d V L^3) * (|k|/phi(|k|))^C.                         (3)

For a compatible subinterval we can bound by the full containing interval of this length, so no lower-length assertion is being made at short cutoffs. The weight de in Q is <=C d E', giving a per-(h,h',n,d) unsigned bound E'^2/(V L^3) times the singular factor. This third sieve root is legitimate precisely because e was enlarged to a genuine rough integer in the nonnegative column sum. It would be illegitimate to assume it after dropping the outer e coefficient in a signed expansion.

For a two-sided positive rough model (not true alpha), impose fixed small positive-power roughness cutoffs on all three forms, and choose them sufficiently small relative to the fixed free-interval margin and the desired fixed sieve accuracy. The elementary fundamental lemma then gives the true relative local product, on intervals of comparable full length or with smooth cutoffs. Small primes need to be treated exactly. With h,h',n units at 2,3, e odd is an extra half-density; at 3 there is no solution if 3 does not divide k, since the three roots exhaust the field. Odd n and h,h' also imply 2|k in (2). For k divisible by 6, the allowed densities at 2,3 are positive. For ell>=5 outside h h' n d, the root count is 3 if ell does not divide k, and 2 if ell divides k. The effect of omitting the exceptional h,h' primes can be evaluated as 1+o(1) when the reciprocal mass of their labels is o(1). The remaining singular product depends on k,d and the fixed roughness cutoffs; it is not silently set equal to one. This gives a relative mean for positive affine-roughness indicators in t, not for the actual alpha signed discrepancy or a prime m.

## 3. Count the actual h,h',n relation without losing a macro logarithm

Retain n prime or y_n-rough. In the rough case the cutoff y_n is a fixed power of x. Write h=A p, h'=A' p', isolating the predetermined designated accurate ordinary prime at each end. All remaining actual labelled factors, including the actual group part, are in A,A'. Their harmonic masses are those of the h profiles with the designated prime removed (a fixed bounded factor), and any phase is thrown away only in this unsigned estimate. The designated primes p,p' are true primes of polynomial height >=x^tau.

For fixed A,A',p, let g_0=(k,A'). Necessarily g_0|A p. The relation h'-h=kn gives

    n = n_0 + (A'/g_0) t,        p' = p'_0 + (k/g_0) t,

with integer starting values when compatible. The length for n~V is O(Vg_0/A'), and since p' is in its designated band and h'~H, a containing interval has length >=c V x^tau/H >= x^(fixed margin). The determinant of these two forms up to sign is A p/g_0. Thus at primes outside k A A' p they have distinct forbidden roots, and primes dividing these factors may be omitted with the explicit singular factor of k and a bounded cost from actual ordinary/group labels. For any fixed cutoff below both the n rough cutoff (or n prime height) and the designated p' prime height, the dimension-two upper sieve gives

    # (n,p') << V g_0/(A' L^2) * (|k|/phi(|k|))^C.

On the actual h' dyad every p' here is >=c H/A', so

    sum_(n,p' valid) 1/p' << (V/H) g_0/L^2 * (|k|/phi(|k|))^C.       (4)

This includes both the true prime p' requirement and true n prime (or rough) requirement. It is an actual progression sieve, not a consequence of an independent pair model. Negative k is allowed by reversing the linear progression.

To sum over the remaining true labelled factors, expand

    g_0 = sum_(a|g_0) phi(a).

On each compatible term a|k, a|A', a|Ap. Pin the required prime powers to their actual ordinary/group slots. As in R40(8), a pin contributes at most C_0^Omega(a)/a times the unpinned normalized harmonic mass; this follows by assigning its copies to actual labelled slots, with every band's reciprocal mass bounded below and the group counts fixed. At the Ap end the designated p is still within the fixed-ratio interval forced by h~H. If no pin uses a prime in its designated band, its localized harmonic mass obtains an additional 1/L; otherwise we may lose that factor. The exceptional a then contains a prime >=x^tau, whose divisor-sum tail is power-small. More explicitly the total common-pin factor is bounded by

    prod_(ell|k, ordinary or group ell) (1+sum_(j>=1) C_0^(2j)/ell^j)
       = 1+o(1),

since |k| is polynomially bounded, the smallest group prime is >=L^A with A>1, and ordinary primes are >=L^20. The subproduct tail for ell>=x^tau is O(L/x^tau), still negligible after the designated localization loss. The estimate also handles repeated ordinary slots by the labelled falling-factorial bound. For exact-count group-squarefree labels, the same pin estimate is simpler; no competing labels are sampled or reassigned.

Combining (4) with this positive pin sum gives

    sum_(h,h',n: h'-h=kn) |a_h(h) a_h'(h')|/(h h')
       << (V/H) (H_h H_h' H_P H_P')/L^3 * (|k|/phi(|k|))^C.

Inserting h,h'~H,

    sum_(h,h',n: h'-h=kn) |a_h(h) a_h'(h')|
       << H V H_h H_h' H_P H_P'/L^3 * (|k|/phi(|k|))^C.            (5)

All group and ordinary end profiles are the fixed actual ones. We may drop compatibility requirements such as gcd(n,hh'd)=1 here because (5) is only an unsigned upper count used inside (3). Unlike an estimate of separate endpoint L2 norms, (5) retains the product of both ordinary harmonic masses.

## 4. Natural weighted aggregate, no residual log loss from the enlargement

Use (3) and its de weight, then (5), with the same h profile at the two ends (or their indicated separate products). For each real d and k with d|k, the unsigned sum is

    << (E'^2/(V L^3)) (H V H_h^2 H_P^2/L^3)
                          (|k|/phi(|k|))^C
     = x E' H_h^2 H_P^2/L^6 * (|k|/phi(|k|))^C.

The standard elementary divisor expansion gives sum_(r<=Y) (r/phi(r))^C <<_C Y. Thus

    sum_(d~D) sum_(0<|k|<<K_0, d|k) (|k|/phi(|k|))^C
       << K_0 sum_(d~D) (d/phi(d))^C/d << K_0.

Since K_0=U/E', the enlarged quadratic's unsigned off-diagonal obeys

    Q_off^abs(E') << U x H_h^2 H_P^2/L^6.                          (6)

With (1) and the negligible diagonal, the resulting true bilinear upper per e-dyad is

    sum_(d~D) |B_d(E')| << x sqrt(H_e) H_h H_P/L^4.                (7)

The original prefix range has O(L) ordinary e-dyads. Since H_e is bounded above/below by fixed branch-dependent constants and H_e H_h comparable to H_Q, summing (7) gives x H_Q H_P/L^3, the original R36 natural scale for the case K=2. There is only a fixed number of high prefix branches. Thus **dropping e's arithmetic profile is legal before expansion and does not lose a logarithmic factor overall**, provided the extra roughness condition on e is kept in the same true free integer t and the actual n,h,h' relation is counted as in (5). This closes a normalization issue for separated terms. It is an unsigned estimate with geometric constants, not a small signed relative error.

The same proof for |m'-m|<=eta U restricts |k|<=C eta K_0; for any fixed eta>0 (K_0/d is power-large) the k sum gains eta. Hence the actual expanded-and-enlarged off-diagonal close part is <=C eta times the right side of (6). Together with the diagonal this gives a constant-accuracy removal of the close strip even after the legal enlargement. Phases in a_e,a_h and alpha have modulus bounds throughout. This assertion does not extend to arbitrarily modified polynomial primitive masks or to the extra N2 roughness in both endpoints (whose additional sieve-root collisions would have to be accounted for).

## 5. A two-sided positive rough n model on the same h relation

For this section only assume the stronger coprimality design: the finite ordinary carrier's smallest prime exceeds the full polynomial shift range K_0 and the low group prime lists have been restricted to coprime k. Thus (k,hh')=1. If a true n can be reconstructed by (2), its necessary (n,hh')=1 is then equivalent to (h,h')=1. Hold h=A p and A' fixed with (h,A')=1. The finitely many p' dividing h can be excluded as exceptions; the remaining actual n=(A'p'-h)/k is automatically coprime to hh'. Crucially y_n need NOT exceed every prime factor of hh': the genuine row equations themselves already impose (n,hh')=1. Requiring that larger y_n would prevent using the long-prime progression at p', since p' is itself an ordinary prime.

Under Dirichlet GRH take |k| <= x^theta_k and p'~P' >= x^tau, with theta_k<tau/2 by fixed margin. Choose fixed sieve accuracy first and a sufficiently large fixed fundamental-lemma ratio s, then a small fixed exponent b for y_n=x^b such that theta_k+s b < tau/2 by margin. The progression for p' is p' = h (A')^(-1) mod |k|, a unit class. For any squarefree sieve modulus a supported on primes <=y_n excluding h A', the additional a|n condition gives one unit progression modulo |k| a. Relative to the base prime progression its local divisor density is exactly

    omega_ell = 1/ell       if ell|k,
                1/(ell-1)  otherwise,
                0          if ell|h A'.

This is the ratio of totients of |k| and |k|ell; at ell|A' the n-divisibility is impossible, and at ell|h it would require the true prime p' to equal ell, impossible since ell<=y_n<p'. If 2 does not divide k there is no odd n, and we treat this as zero rather than as a nonzero sieve product. At even k the complete local product is positive and of order 1/L (with the explicit bounded prime progression singular corrections). The omissions from h A' have reciprocal mass o(1).

For a p' interval of length comparable to P' imposed by the original size windows, or a smooth such window, the usual GRH prime-in-progression estimate has error O(P'^(1/2) L^C) per progression (one may first apply the von Mangoldt estimate and partially sum). The fundamental-lemma level a<=y_n^s costs at most that many moduli times a fixed log power, which is power-small relative to P'/(phi(|k|) L^2) by the chosen inequality. Hence the count of true p' with genuine small-power rough n, using the actual equation h'-h=kn, is the base prime progression count times the explicit product of (1-omega_ell), to any prescribed fixed relative sieve accuracy plus o(1). This is a two-sided positive model, not a primality count of n. It is legitimate in the enlarged Q because beta was already paid in the true prime outer norm.

The extra gcd(n,d)=1 needed for the actual d mask is automatic at primes <=y_n. For q|d with q>y_n one can remove exceptions by ordinary integer counting in the p' progression: they occupy either no class or one in each q steps (since q|k and (k,A')=1). Their total <=sum_(q|d,q>y_n) O(P'/(|k|q)+1) is power-small relative to the same main P'/(phi(|k|) L^2). No additional GRH modulus bound is needed for this removal. The finitely many p'|h exceptions are power-small too.

Inserting the (positive) three-form roughness mean from section 2 yields a relative evaluation of positive rough column submodels, with the true k,d local conditions and fixed h and other designated-prime pins. This requires sufficiently long cutoffs for both free parameters, and if further smooth n-dependent windows are used they must be handled by a fixed partition or partial summation as appropriate. The same argument has not evaluated the actual alpha, which is a signed prime/proxy arithmetic sequence. Nor does it identify different graph comparison patterns as having the same main constant.

## 6. Exact n mask under the ideal Fourier comparison, and the comparison tradeoff

Use the actual graph shared-removal notation: physical position z=D_R w, target z'=D_R w', with w=m'h, w'=m h', w'-w=k D_F. The shared group product is D_R, the auxiliary free group product is D_F, and D=D_R D_F. Let g,g' be the full group products at the two physical endpoints, v,v' their ordinary complement products, so that h=vg/D_R and h'=v'g'/D_R. For the raw pattern D_F=1. The naturally reconstructed n is exactly

    N = (h'-h)/(k D_F) = (v'g'-vg)/(k D).

This identity is independent of the free position z. For an exact integer N, insert the single additive identity

    1_(v'g'-vg=kDN) = integral_0^1 exp(2 pi i t (v'g'-vg-kDN)) dt.   (8)

The first two phases can be put into the separate endpoint harmonic functions F_t(z,g), G_t(z,g'), and the last is exactly the uniform ideal phase in D. Fourier transformation of the free z integral adds exp(2 pi i xi kD), hence the total ideal frequency is still just (xi-tN)k D. In the original fixed-small-label conditioning, the small product in D is fixed and becomes part of theta; Jensen for the fresh small labels does not enlarge the endpoint L2 norms. Therefore the fixed-N filter is compatible with the same ideal operator bound, without introducing a new group-label Fourier norm. The same argument applies to a congruence of N with compatible integer interpretation, using finite additive characters.

More is available for the sum over true prime values N~V. The endpoint harmonic function at fixed z and integer full group product g has the form

    F_t(z,g) = sum_v b(v)/v * 1_(actual fixed-ratio window) * exp(2 pi i t v g),

with analogous functions for smooth windows and G. Suppose a common lower bound v_min applies to the participating v across all comparison patterns. Distinct integer v give exact additive orthogonality in t, and the designated prime localization gives

    integral_0^1 |F_t(z,g)|^2 dt
       <= C H_h/(L v_min).

With the z Fourier integral this gives, by Plancherel in z and t and Cauchy, the ideal signed main bound for each fixed N

    C delta Z sqrt(H_h H_h')/(L sqrt(v_min v'_min)),

where Z is the physical position height and delta is the common ideal norm accuracy. It also holds with C instead of delta if the ideal integrated absolute row/column bound is C. Summing the true prime values N~V (at most CV/L) yields

    C delta Z V sqrt(H_h H_h')/(L^2 sqrt(v_min v'_min)).             (9)

The unshared group products contain at most a fixed number of polylog prime labels per group, even with growing auxiliary J; consequently, if h,h'~H are actually retained, v_min,v'_min >= H/L^C with a fixed C across patterns. The factor V/sqrt(v_min v'_min) is then <=L^C/K_0, a positive-power-small factor. Equation (9) is an improvement over simply charging the number of prime N to the unconditioned ideal bound. The exact-N test remains on the common arithmetic labels and the same ideal phase. It is a statement about the ideal main on those harmonic endpoints, conditioned on the availability of the common absolute/ideal norm and the actual factorized windows; it does not estimate errors of the CRT fundamental lemma with this filter unless they retain its actual conditional support.

There is an important limitation. If a comparison pattern frees any big probe, D_F contains a group prime tending to infinity. Keeping the actual h,h'~H, |k|~H/V and insisting that the reconstructed N stay in [V,2V] makes that comparison identically empty by size. Thus the permitted ideal inequality then bounds the raw subset directly, not a relative comparison between two nonempty arithmetic populations. Equation (9) alone is one macro logarithm too weak per e-dyad against the full joint scale recovered in (5)--(7) (even when H_h is fixed), and may incur the polylog range factors as well. It is not legitimate to conclude a relative delta saving on the actual positive count merely from this Fourier representation.

One can broaden reconstructed N to primes between V/L^C and CV to retain the smaller N~V/D_F of the comparison patterns. The Fourier sum and bound (9) still apply at high end; retaining the exact raw n dyad needs separate size cutoffs. Alternatively try to keep the *raw denominator* n_raw=(h'-h)/k even on comparison patterns; then its Fourier correction involves D_R, not D, and the factor exp(-2 pi i t k D_R N) is not the allowed uniform ideal phase. It cannot be absorbed for free, since D_R depends on the shared source labels and on the pattern. In addition a genuine polynomial-rough n_raw mask kills every nonraw comparison by the small auxiliary prime dividing n_raw=D_F N. The reconstructed n rough mask avoids this divisibility obstruction, but its prime progression has modulus |k|D_F; its density and all comparison normalizations must be accounted for. No equal-main statement for those comparison patterns follows from the relative model in section 5.

The analogous e equality is more dependent. For the reconstructed determinant its e is (m'-m)/(2k D_F), equivalently

    e = D_R (N z-vg)/(2 v g v' g').

At fixed N and complete endpoint products an exact e fixes z, not a label-independent sieve event. A phase for exact raw-denominator e extended to every pattern as m'-m=2k E_0 can be split between endpoint functions; it is not the equality for reconstructed e on nonraw patterns. The legal pre-Cauchy e enlargement and the three-form free t sieve are a different way to retain its true necessary arithmetic restriction. No claim that this e test is a free ideal multiplier is made.

**Status.** The true separated off-diagonal has a natural unsigned normalized upper at the full factor-dyad scale, even after the explicitly legal e/n enlargement. The exact n prime filter admits a genuine shared ideal Fourier representation with an additional ordinary-prime Plancherel bound. A positive two-sided rough-column model is available with the stated long-cylinder and prime progression GRH margins. The relative signed comparison for the actual alpha, the primitive s>1 condition and comparison-pattern normalization, and the final twin-prime inference remain open.
