# Recovering the opposite ordinary profile and raw group factor in the tagged norm

R51 continuation of joint-prime-tagged-endpoint-norm.md; the R50 result stands unchanged. In a restricted free-common-product range this supplies precisely the previously missing opposite harmonic/rough-localization factor, and the opposite group-list harmonic cost cancels the raw matching coefficient. It reaches the natural **logarithmic exponents** of the unsigned two-neighbor graph scale, up to a fixed power of log log x. It is not a strict signed comparison.

## 1. Same actual raw rows, plus the opposite profile

Retain the R50 exact-count near-disjoint lift, with a,b in [U,2U) Rrough, coprime, z=a g t, z'=z+kD, D a genuine raw shared anchor on each endpoint, h=z/(aD), h'=(a h+k)/b, a-b=2ek, e>0. The two actual neighboring integers Q=2eh+3, Q'=2eh'+3 are both polynomial-height primes in the support being counted. Use the same equal separated ordinary/rough profile at both endpoints. In addition to the real source coefficient b_h(t)^2, now require the opposite endpoint z'=b g' t' to have the actual ordinary/rough support of that profile, as well as exactly M=J+ell distinct group primes per group. We estimate existence of an opposite support witness, not its weighted coefficient. Thus we never insert a factorial coefficient smaller than 1 to cover a support point.

The sparse extra factor labels and numerical high whole-prime tag matching hypotheses are those separately proved in R50. The present arithmetic upper needs the stronger dyad

    X>=U^3 x^c,    U>=x^c0,

with c,c0>0 fixed. Choose a fixed ordinary band cutoff: all low-band slots together have total logarithmic height <=kappa log x, while all high-band primes exceed x^zeta for a fixed zeta>0, and every low-band prime is smaller than every high-band prime. This is possible from the growing geometric bands by keeping sufficiently many (fixed number of) high bands. Choose the actual special slot top eta and kappa so small relative to c that, even after the source fixed parts and opposite low pin, the error margin in §5 below is positive (e.g. 3 eta+2 kappa<c/4 and kappa<c/16 suffice with suitably tiny sieve level). This is a hypothesis on the chosen carrier parameters and dyad, not all original Type II cells. All nongroup and group actual slot primes are >=L^20 for large x (as in the original palette). The special slot avoids S_x, with S_x and V_S=prod_(p in S_x)(1-1/p) as in R47; in particular its maximum forbidden prime is Y_c=x^o(1)<x^zeta and V_S ~asymp H_r/L. Write H_h=H_ord H_r, L=log x and Hlog=log L.

There are exactly A=prod_g binom(M,ell) source anchors at an exact-count group position. Let

    G_raw=prod_groups V_g^ell/ell!,

so the exact-count raw Schur bound, with its original normalized target-list factor and no extra coefficient, is C_raw/A, C_raw=G_raw^-1 under the separate numerical matching lemma.

## 2. The genuine opposite pin and one extra rough root

An opposite support witness t' has the full prescribed low ordinary product P' (including repetitions), the remaining high ordinary slots, and its actual rough slot r'. Let G' be the product of the ell distinct group primes per group in g' which are NOT in D. This is the actual unshared prime set, disjoint from D. Its product is subpower, and it need not include powers or the further powers of primes in D. All such powers may remain unpinned. The low ordinary P' is <=x^kappa, and the target pin is

    T'=G' P'<=x^(kappa+o(1)).

Since h'=(g'/D)t', T' divides h'. If p in S_x does not divide D T', then p cannot divide h': the group prime support is exactly D G', all low ordinary primes with their multiplicities are in P', the remaining high-band primes exceed Y_c, and r' avoids S_x. This observation keeps the actual target restriction without enumerating the large possible target group integer g' or its powers. We will use only this necessary condition, not insist on the complete remaining opposite factorization.

Use the source paired ordinary expansion of R50. Fix its mismatch products A1,B1, common integer rough quotient s, low common ordinary slots and group factor g<=x^kappa and anchor D. Then h=C W where C=(g/D) C_t, C_t=A1 B1 s v_low<=x^(3 eta+kappa). The remaining common high ordinary slots give the free actual integer product W, all their primes exceeding x^zeta. It is a product of a fixed number of prime slots. Their prime heights are below the Rrough row cutoff and above all low-band and group primes. Consequently W is coprime to b T' and to every sieve divisor whose prime factors are <=y, for fixed y=x^zeta1<x^zeta.

The true integrality h' and opposite pin yield

    a C W+k=0 mod (b T').

Here a,b are coprime and both coprime to C,T'. Set d0=gcd(C,T'). The necessary condition d0|k is exact. If it fails, no row. If gcd(C,b) or gcd(k,b) fails to give a unit W class modulo b there is likewise no row (in our geometry gcd(C,b)=1). After dividing the T' condition by d0, obtain one class modulo B=T'/d0. This class must be reduced since W is a unit there. Since b and T' are coprime, all compatible conditions combine into one reduced class of W modulo b B. This is the genuine arithmetic pin: we do not use a factor 1/T' when gcd(C,T') is nontrivial.

At primes p<=y outside the exceptional primes dividing 6 a b C e k (a+2b)(2a+b) D T', the two prime exclusions and the necessary residual rough exclusion are respectively the nonzero W roots

    Q:       -3/(2 e C),
    Q':      -(a+2b)/(2 e a C),
    h'=0:    -k/(a C).

The first two are distinct by a-b=2ek; the last is distinct from the first unless p|(2a+b), and from the second unless p|3b. All exceptional integer factors are nonzero and of polynomial height; hence omitting their prime divisors costs at most Hlog^C in the sieve product. For the h' root, impose it only when p is in the actual S_x. The omitted primes in D and T' are exactly where the necessary rough condition was not asserted. Omitting even more exceptional primes is a legitimate positive upper. The actual roots are counted on unit W residues, so the local densities are 2/(p-1) or 3/(p-1), not 2/p or 3/p.

Use the same GRH free-common-product AP estimate (R50 eq. (2)) with b B d in place of b d, for sieve modulus d with p≤y not dividing b B. All free slots are units modulo this larger modulus since the pin uses only low slots and group primes. Its conductor and time height remain polynomial. Choose y and the upper-bound sieve level as sufficiently tiny fixed positive powers after the dyad margin. A dimension-three upper sieve gives the following uniform upper for fixed source data, a,b and target pin:

    weighted count W in J_W obeying true divisibility
           and both prime plus necessary rough conditions
       << M_W(J_W) Hlog^C V_S / [phi(b) phi(B) L^2]
                         + x^epsilon T_W^(1/2),             (1)

where T=X/(ag), T_W=T/C_t, M_W is the true principal free-slot count before arithmetic conditions, and epsilon can be as small a fixed positive number as required by the margin. Indeed its Euler product has the ordinary two-root factor O(L^-2), and at primes in S_x the ratio of the three-root to two-root factor is 1-1/(p-3), comparable to 1-1/p up to a convergent product (discard p<=3). Since Y_c<y, this buys all of V_S. The sum of sieve remainders is paid by the tiny polynomial level, using the same absolute GRH error and at most 3^omega(d) root classes. No estimate of the true simultaneous-prime density is assumed. All extra retained arithmetic conditions can only restrict this positive count further.

## 3. Target support pin harmonic laws (no normalization trick)

For one low ordinary band let r be its prescribed slot count, <=r0 fixed. The unweighted support harmonic sum over distinct integers obtained from unordered r-multisets of primes in that band is the complete homogeneous symmetric polynomial

    Z_r=sum_(alpha:sum alpha=r) prod_p p^(-alpha_p).

If V=sum 1/p, then Z_r=V^r/r!+O_r((1+V)^r sum p^-2). The difference is only from repeated-prime tuples; the fixed r and uniform bounded positive V_j of the bands give this bound by choosing at least one repeated pair. Since all ordinary primes exceed L^20 and there are O(log L) bands,

    sum_(actual possible P') 1/P' <= (1+o(1)) H_low,

where H_low is the original low ordinary prime-slot harmonic product with factorial normalization. This uses support counting, not falsely weighting an allowed repeated product by its coefficient. For a pin u|P', forcing prime exponents subtracts those exponents from the multiset degree, so

    sum_(P': u|P') 1/P' <= C^Omega(u)/u * O(H_low)

uniformly in u, by the bounded ratios Z_(r-a)/Z_r<=C^a. A pin outside the actual palette gives zero. High-band count and dimensions are fixed, so H_low is comparable to the full H_ord, with fixed-profile constants.

Similarly for one group, the actual possible unshared ell-subset disjoint from D has reciprocal sum <= V_g^ell/ell!, and requiring a fixed set of a actual distinct primes costs at most C^a times their reciprocal product times this bound. The estimates are uniform in D because J,ell are fixed and V_g is bounded above and below. Group supports are disjoint from all ordinary prime slots. Combining these two pin laws, for every D and integer u,

    sum_(T': u|T') 1/T' <= C^Omega(u)/u * O(H_low G_raw).    (2)

Here T' uniquely determines its low ordinary multiset and its group subset, so no additional label multiplicity is charged. If a group prime exponent exceeds one, its contribution is zero. We used the entire target low/profile harmonic and exactly the original unshared group harmonic product, not a second anchor average. Note that the group factor G_raw is the reciprocal of the same raw list coefficient C_raw.

## 4. Source fixed-part pin law and the common divisor

We detail why the gcd(C,T') loss in (1) can be averaged without assuming source/target independence. For the source group part, condition on its actual selected anchor D and sum the source group integers g with exact distinct counts. The group reciprocal weight factors, for each group, as

    (M! V_g^-M)/D_g
       * prod_(p|D_g) (1-1/p)^(-1)
       * E_ell({1/(p-1): p in group not dividing D_g}),

where D_g is its J-prime anchor and E_ell is the elementary symmetric polynomial. The first product accounts for additional powers of the selected primes, the elementary polynomial for the ell unshared distinct primes with their powers. Divisibility u|g/D costs C^Omega(u)/u in this sum relative to its unpinned value: for p dividing D the powers are geometric, and for p outside D force its unshared occurrence and power, then bound the remaining fixed-degree elementary polynomial ratio. Removing D from the group changes its V_g only by o(1), so these ratios are uniform for large x. Summing D and g with the source normalized group weight w(g) gives unpinned mass <=(1+o(1)) A; the same divisibility upper is valid with the indicated pin factor. This is consistent with the exact A anchors at each state, not a second A.

For the source nongroup fixed part C_t, retain the relaxed paired factorial decomposition from R47/R50. For a fixed mismatch profile, its weights factor into exclusive prime lists, the common low prime lists, and the ordinary common high free lists. Prescribing a prime power in any of the fixed prime lists costs C^a/p^a as above; the normalized factorial lists have the identical simple bound from their degree reduction. The common rough s is summed with reciprocal weight over its positive range avoiding S_x. A divisor pin d|s costs an upper (1/d) times its full positive harmonic upper, by writing s=d u, dropping size restrictions on u only in the positive direction, and retaining its necessary forbidden-prime avoidance. The unrestricted upper for that common rough variable is O(H_r) by the R47 Euler sum. Split a divisor's multiplicity among common low, the two exclusive products and s; the number of splits is at most a fixed constant to its Omega. The per-profile relative pin estimates are with respect to their positive H_j factorial harmonic bounds (and H_r for s), so summing profiles recovers H_h Hlog^C exactly as in R47 eq. (5): mismatches are permitted in only O(log Hlog) bands, all others have coincident multiplicities.

For the source free high W interval, localization by one of its high common prime slots gives uniformly

    M_W(J_W) << T_W H_high_profile / L.                       (3)

Indeed fixing the other slots confines that prime to a fixed-ratio interval in its genuine polynomial-height band, where its reciprocal mass is O(1/L); dividing by the profile factorial denominators and summing the others gives (3) with a fixed factor, since there are only a fixed number of high slots. There must be a nonempty high product W in every nonempty cell under the chosen margin. This preserves the entire source fixed-part pin law because it localizes a free high variable, not a previously pinned one.

Combining the group and nongroup source laws, including their H_high_profile weights in (3), gives an unpinned source C=(g/D) C_t reciprocal upper A H_h Hlog^C; imposing u|C costs at most C^Omega(u)/u by another splitting of multiplicities. More explicitly the source weight in this statement is w(g)/g times the relaxed nongroup fixed-part coefficient divided by C_t, times H_high_profile, summed over source anchors and profiles. No extra source ordinary harmonic factor is asserted beyond the original paired H_h Hlog^C.

Return to the gcd loss. All prime factors of T' are >=L^20, so 1/phi(B)=(1+o(1)) gcd(C,T')/T', uniformly at these polynomial heights. On compatible rows gcd(C,T')|k. Use the exact positive divisor identity for the gcd to obtain

    gcd(C,T') 1_(gcd(C,T')|k)
           <= sum_(u|k, u|C, u|T') phi(u).

The sum over source fixed parts and target support pins, using both pin laws (uniformly for the conditioned D), is therefore at most their above unpinned bounds times

    sum_(u|k, all primes of u >=L^20) phi(u) C^Omega(u)/u^2
       <= prod_(p|k, p>=L^20) (1-C/p)^(-1) = 1+o(1).       (4)

The last equality follows from the polynomial height of k and the large minimum prime. Different source and target low-factor labels are not assumed independent in the real tuple: actual shared labels are paid by the gcd identity and the two upper harmonic sums. The estimates need only upper bound their genuine joint absolute contribution.

## 5. Full normalization and actual error summation

The main term (1), summed over b in its true Rrough dyad, pays the additional reciprocal phi factor O(1/L), just as in R50. In (3), T_W=X/(ag C_t). Sum the a Rrough factor reciprocally at O(1/L) too; its bounded row coefficients can only decrease the upper (or be included as their actual envelope). Combining the factor from (3), the two row-factor reciprocals, the two-prime L^-2 from (1), and the source/target pin sums with (4), gives the summed squared support norm

    sum_tags ||F_tag||^2
      << X A H_h H_low G_raw V_S Hlog^C / L^5
      << X A G_raw H_h^2 Hlog^C / L^6 .                    (5)

The extra target factor relative to R50 is precisely H_low G_raw V_S, comparable to G_raw H_h/L. We counted the number of possible support witnesses (D,b,T'); distinct whole-prime tags are at most that number. Both source and target support are genuine exact-count physical rows, not independent endpoint samples. The target norm has the same estimate by reversal.

For clarity the error in (1) is also summable before any desired relative comparison. For each fixed source C_t,g and a, the number of b is O(U); the number of distinct T' products is at most x^(kappa+o(1)), since their low ordinary height is <=x^kappa and their group height subpower. They determine the actual pinned profile uniquely. Hence the absolute errors are bounded by

    U x^(kappa+epsilon+o(1)) T_W^(1/2) <= T_W x^-c'

for a fixed c'>0 by the stated small-parameter choices and T_W>=U^2 x^(c-3 eta-2 kappa+o(1)). Sum the source fixed-part harmonic weights without localization, and the actual source group/anchor weights; all their remaining costs are fixed log powers (including A). This error is negligible relative to (5). We may restrict g<=x^kappa as in R50. The omitted source group tail has a super-log-small harmonic bound from Rankin with exponent O(L^-d); even bounding b_h(t)^2 by exp(O((log L)^2)) via its O(log L) ordinary slots and the determined residual rough slot, and counting all A anchors and the bounded number of actual row factors, leaves a negligible tail. No truncation of the target group power size was necessary, since only its genuine ell unshared distinct primes were pinned.

## 6. Natural unsigned exponents recovered; strict comparison remains

Under the separately established whole-prime numerical matching assumptions, the exact-count raw tagged operator has row/column bound C_raw/A, with C_raw=G_raw^-1 and the raw coefficient retained. Insert the two same-support endpoint norm bounds (5):

    |raw both-prime-tagged pairing|
          << X H_h^2 Hlog^C / L^6                         (6)

for bounded separated row coefficients and the unaltered list normalization. The cancellation of A and G_raw is literal. The factor G_raw was paid as the harmonic sum of the opposite unshared support in each norm; it is not also inserted in the raw operator. Likewise the two prime conditions were each imposed once per counted endpoint witness in (1), not counted as an additional gain after (5). With unequal source/target ordinary profiles one would need the corresponding two mixed harmonic bounds; here the equal-profile setting matches the Cauchy square under discussion.

This reaches the logarithmic exponents of the natural two-neighbor unsigned physical graph scale X H_h^2/L^6, up to Hlog^C (overlap and local singular factors). There is still no strict signed gain, no o(1) relative error, and no proof that false modeled atoms are distributed with the required signs. In particular, the whole-prime-tag matching itself is close to a deterministic transition on numerical labels, so cannot be treated as a random orthogonalizing average without an independent arithmetic argument. The actual opposite high-profile constraints were relaxed to low pins and their necessary residual rough predicate, so (6) is only an upper. It does not imply the desired signed comparator or twin-prime infinitude. It is also restricted by the fixed positive free-product margin and the exact-count lift; extending to the larger U ranges or the fully coupled signed model would be new work.
