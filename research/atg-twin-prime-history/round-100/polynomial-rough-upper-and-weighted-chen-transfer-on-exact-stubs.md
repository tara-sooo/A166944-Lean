# Moving carrier: polynomial rough upper, relative exact-stub lower-sieve target, and a weighted Chen transfer test

The moving ordinary/marked carrier of R92 and the R94/95 relative exact-low-product theorem give a genuine prime P=2u+1 with its neighboring N=2u+3 tested at a subpower rough cutoff. They do not yet give a positive lower for polynomial roughness or for a fixed almost-prime neighbor. We derive a new **unconditional upper at polynomial rough cutoff on this very same true-prime carrier** (using the approved unconditional positive carrier geometry), identify a single one-sided averaged polynomial-pin deficit sufficient for a genuine bounded-almost-prime lower, and give a sharper conditional Chen transfer with the actual numerical sieve margin. The latter reduces the required new information to a sign-sensitive combined pin average and a genuinely switched three-prime upper. We also check why the unweighted Hughes marker comparison cannot simply retain the polynomial carrier slots, and why even a successful balanced almost-prime lower does not automatically give the true endpoint.

This note uses the R92 actual moving carrier normalization and its positive free-Q0 slot upper, R94/95 exact low-stub relative extraction and largest-factor upper, and external classical upper/lower sieve theory. All positive prime carrier assertions are subject to the previously stated approved moving Type II input, not to a new proof of that input here. For the Chen combinatorial criterion and its numerical comparison we use Paweł Lewulis, *Chen primes in arithmetic progressions*, arXiv:1601.02873v4 (26 June 2018), Theorem 1.3, Lemma 1.5, sections 4--6, primary PDF https://arxiv.org/pdf/1601.02873 (checked in this round). That theorem is on ordinary primes, **not** on our moving weight; it is used to specify a conditional weighted proof, not presumed transferable.

## 1. Real moving measure and new polynomial rough upper

Write a_x(u)=A_ell(u) Psi(u/x) for the R92 actual moving weight with ell=floor((log x)^beta), L=log x, H=log L. Its total candidate mass is X_ell asy x H_Q H_P,ell/L >= x L^-C and sup a_x=x^o(1). The original designated ordered Q0 prime slot gives the actual positive decomposition by u=V r, with r in the original Q0 prime band, lying at polynomial height R~x/V>=x^tau0 for a fixed tau0>0 on every nonempty supported assignment. The residual V tuple coefficients are nonnegative and their total reciprocal mass is O(H_Q H_P,ell), by the R92/R94 exact harmonic normalization. The moving group weight is not inserted pointwise into this harmonic sum. All supported V primes are >=L^20. Optional actual squarefree 2u restriction can be retained by positivity in every upper bound.

Use P=2u+1, N=2u+3, and fix a previously allowed subpower cutoff y satisfying R95. The genuine true-prime base measure is

    mu_y= sum_{u:P prime, N y-rough} a_x(u) delta_N ,
    B_y = mu_y(all) asy X_ell/(L log y),
    S_y = B_y log y/L asy X_ell/L^2.

There is no independent prime flag replacing P. For a positive integer d supported on primes >y and a further cutoff z>=y let T_z(d) denote the actual weighted count where P is prime, d|N, and N has no prime <=z outside the distinct prime set dividing d. This definition is meaningful also for d with powers. R94 proved this upper for its subpower z range. We extend it as follows: choose fixed sufficiently small a0,alpha0>0 depending only on tau0. Uniformly for d<=x^a0 and y<=z<=x^alpha0,

    T_z(d) << X_ell/(d L log z).                             (1)

Proof: fix the actual residual tuple V. If (V,d)>1, the N pin is impossible because every prime of d exceeds 3. Otherwise d|N fixes r=-3/(2V) mod d uniquely in a reduced residue (prime base d is not assumed squarefree). At every prime l|d neither r nor P can be zero in that class for l>3. The r progression interval has polynomial length scale R/d>=x^(tau0-a0). At l>=5 outside Vd, the residues giving r=0, P=2Vr+1=0, or N=2Vr+3=0 are three distinct roots. Test r and P for primality by sieving below a sufficiently small fixed power x^c, and the N roughness below z, with alpha0<=c. Take c,a0 small relative tau0 so the fixed-dimensional upper-sieve divisor support and rounding errors fit a strict polynomial margin in R/d. All tested prime values r and P exceed this sieve cutoff. The Euler product has size O(1/(L^2 log z)). The factors omitted at primes dividing V or d have bounded correction: all V primes exceed L^20 and log V=O(L); all d primes exceed y and log d<=a0 L, so sum_{l|d}1/l=o(1); the primes 2,3 cost just a constant. The usual fixed-dimensional upper sieve therefore bounds this actual progression count by O(R/(dL^2 log z)), uniformly even at polynomial z and for a power pin. This follows with bounded dimension three and fixed sieve-support margin, not by replacing the subpower cutoff in a moving Type II theorem. Smooth localization may be enlarged by positivity for the count. Summing over the fixed V assignments with their exact reciprocal mass proves (1), since x H_Q H_P,ell/L asy X_ell. The upper still holds if some of the original positive restrictions such as predecessor-squarefree are retained.

In particular the genuine Pprime, N x^alpha-rough mass for any fixed 0<alpha<=alpha0 is at most O_alpha(S_y). A lower at that scale would have its correct magnitude. This upper is based on actual r and P prime forms, not a Cramer surrogate. It does not by itself imply the lower.

## 2. One sided collective polynomial-pin deficit suffices for bounded almost-primes

Let z=x^alpha for fixed 0<alpha<=alpha0. Choose a fixed 0<theta<a0 sufficiently small and alpha<theta/2, with s=theta/alpha in the positive lower-sieve range, for instance s=3. The standard dimension-one lower-sieve weights lambda_e^- for primes y<q<=z have squarefree support e<=x^theta, |lambda_e^-|<=1, and the pointwise lower property

    sum_{e|N} lambda_e^- <= 1_{N has no factor in (y,z]}.

Use the explicit model g(q)=1/(q-2) for q>y, multiplicatively on squarefree e. This is the expected zero density when the u unit and P prime conditions have each deleted one of the q classes, and the N bad residue is distinct from both. We use it as a **specified comparison main**, not an assertion that the actual Pprime carrier has this distribution at polynomial level. Over q>y it differs from 1/q by a uniformly summable O(q^-2) tail. Its dimension-one product is

    V_y(z)=prod_{y<q<=z}(1-g(q)) asy log y/log z,

and in fact the ratio tends to one by prime Mertens and y tending to infinity. The fundamental linear-sieve lower estimate gives sum_e lambda_e^- g(e)>=(f(s)-o(1)) V_y(z), with f(s)>0. Equivalently fix an arbitrarily small sieve-accuracy constant first; the dimension-one product condition holds with error tending to zero since the first eligible prime y tends to infinity. These are ordinary scalar model sums.

Define the genuine weighted pin counts and the signed *single* scalar deficit

    M_y(e)=mu_y(e|N),
    Delta^- = sum_e lambda_e^-[ M_y(e)-B_y g(e)].

The following one-sided aggregate assertion would suffice:

    Delta^- >= -(f(s)/2) B_y V_y(z).                        (2)

Indeed the pointwise lower weights give

    mu_y(N z-rough)
         >= sum_e lambda_e^- M_y(e)
         >= (f(s)/2-o(1)) B_y V_y(z) >> S_y.

By (1) this is the natural order on the same moving true-Pprime support. Every N in this selected actual population has at most ceil(1/alpha)+1 prime occurrences since N~x and all its prime factors exceed x^alpha. No prime flag on the complementary factor was inserted. Thus (2) is a concrete **positive conditional bounded-almost-prime result**. It is strictly weaker than needing full polynomial-level BV or arbitrary pin tests on the true-Pprime measure: only one signed lower-sieve functional must have the correct normalized one-sided value. If the selected mass were absent the same inequality shows that this particular signed functional must suffer a negative deficit of order B_y V_y(z), not just an unquantified Type II limitation.

### Collective rare actual low stubs, rather than a new base population

The same reduction can be made on the exact R95 subpower stubs, including a rare prescribed family of them. Fix admissible cutoffs y0,z0 with z0 within the R95 moving mask budget. For each allowed squarefree d0 with primes in (y0,z0], let mu_(d0) be the disjoint actual Pprime cell with complete prime-power product of N up to z0 exactly d0 (and optional predecessor-squarefree restriction). R95 gives

    B_(d0)=mu_(d0)(all) asy X_ell/[phi(d0)L log z0]

uniformly at its subpower budget. Let D be any family of these disjoint permitted exact stubs, with prescribed nonnegative coefficients w_d0<=1, and define the positive weighted measure mu_D=sum_{d0 in D} w_d0 mu_(d0), B_D=mu_D(all). It is not resampled; each row retains exactly its real low factorization. If B_D>0, apply the same lower weights, now over z0<q<=z, to the exact residual N/d0. The new e pin is coprime to d0 and e|N/d0 is exactly e|N. Thus a single combined deficit

    sum_e lambda_e^-[ mu_D(e|N)-B_D g(e)]
                       >= -(f(s)/2) B_D V_(z0)(z)           (3)

would produce actual positive mass >> B_D log z0/log z of the same tagged rows whose residual N/d0 has no prime <=z. Its residual has bounded factor count as above; if the chosen stubs all have at most j0 occurrences, N itself has at most j0+ceil(1/alpha)+1 occurrences. In particular with d0=1 it is the original prime/near-prime neighbor target. A combined signed average (3) does not require new relative accuracy for every individual d0; this is important for rare weighted shell cohorts. The proved free-slot upper (1) with combined pin d0 e (within the small polynomial bound) remains available where a positive pinned upper is needed, since d0=x^o(1). On either orientation this argument requires a genuine prime base measure and its actual exact stub positivity; a reverse *model* atom alone is not substituted for it.

No estimate (2) or (3) is obtained by the old exact subpower cells alone. This theorem isolates how a polynomial-pin aggregate on the actual support would produce a new positive near-prime result, not how to solve the remaining analytic estimate.

## 3. Chen P2: explicit one-sided pin and switched constant target

We now formulate a stronger genuine weighted Chen transfer target, on the unmodified mu_y (d0=1). Its target N has at most two prime factors and both at polynomial height. Let x_* be a fixed constant times x that bounds every N in the supported slab; all N~x_* and log x_*=L+O(1). Put z=x_*^(1/8), and choose a small fixed epsilon>0 with theta=1/2-epsilon for the candidate sieve level. This larger theta is required for the classical Chen margin, not provided by section 1's small-polynomial upper. Define the four genuine nonnegative quantities

    A1 = mu_y(N z-rough),
    A2 = sum_{z<=q<=x_*^(1/3), q prime}
                              mu_y(N z-rough, q|N),
    A3 = mu_y(N=q1 q2 q3, z<=q1<=x_*^(1/3)<q2<=q3,
                                      q1,q2,q3 prime),
    A4 = sum_{z<=q<=x_*^(1/3), q prime}
                              mu_y(N z-rough, q^2|N).

Lewulis's Lemma 1.5 gives the elementary positive-subtraction inequality on z-rough N, with our exact factor interpretation:

    mu_y(N z-rough, Omega(N)<=2)
                          >= A1 - A2/2 - A3/2 - A4.         (4)

For verification, if Omega>2 and there are at least two distinct prime divisors <=x_*^(1/3), or a repeated such prime, the right side's pointwise coefficient is nonpositive. If there is exactly one such divisor and no repeat, all other prime divisors exceed x_*^(1/3); since N<=x_*, at most two such others can occur, so the triple is precisely the counted A3 pattern. If no such smaller divisor occurs there can be at most two larger primes. This proves (4) including the repeated-factor case without assuming a squarefree neighbor. Moreover A4 is power-small here irrespective of the true prime flag: use sup a_x=x^o(1) and the raw count sum_{q>=z}^{x_*^(1/3)}(O(x/q^2)+1)=x^(7/8+o(1)). This is o(S_y) since X_ell>=x L^-C.

For A1 use the dimension-one lower weights at level D=x_*^theta, with g as in section 2. For each q in A2 use ordinary upper weights on the same primes (y,z), with level D/q and s_q=log(D/q)/log z. Write their two genuine signed deficits

    Delta_1 = sum_e lambda_e^- [M_y(e)-B_y g(e)],
    Delta_2 = sum_q sum_e lambda_(q,e)^+
                              [M_y(qe)-B_y g(q)g(e)].

Here q>=z is coprime to every e, and all polynomial pin products in the second sum are <=D. These are only scalar actual averages; absolute individual-mask bounds are a stronger possible input, not required. The model lower/upper linear-sieve estimates, in the limit epsilon small and sieve accuracy high, yield

    A1 >= (8 f(4)-small) S_y + Delta_1,
    A2 <= (8 J2+small) S_y + Delta_2,
    J2 = integral_{1/8}^{1/3} F(4-8t) dt/t
       = (exp(gamma_E)/2) log 6.

Here gamma_E is Euler's constant; f(4)=(exp(gamma_E)/2) log3. The integrals follow from prime Mertens over the genuine q-range: 1/(q-2) differs negligibly from 1/q in this range, and s_q has the usual fixed upper-sieve range near [4/3,3]. The factor 8 is V_y(z)~8 log y/L. For fixed small epsilon the changes from s=4 and 4-8t are continuous small errors. These are the Lewulis dimensionless constants, recomputed for the already-yrough weighted base; we have not equated the actual measure to the ordinary prime measure.

It remains an upper A3 on the **actual same Pprime moving carrier**. The sharp ordinary switched target expressed in this normalization is

    A3 <= (4 exp(gamma_E) I + small) S_y,
    I= integral_{1/8<=t<=1/3<s<1-t-s}
                               dt ds/[t s (1-t-s)] <=0.364.     (5)

The numerical integral upper here is the one in Lewulis section 6, whose switched distribution is for ordinary triple-prime products. We use (5) as a specific **new required inequality** on the moving carrier, not as a consequence of that ordinary theorem. The R95 weighted largest-factor upper with fixed k gives A3=O(S_y): fix the two smaller actual prime labels and count the third prime and true P; their harmonic product sum is bounded over these polynomial bands. This supplies the correct order but no sharp constant sufficient for (5).

The exact margin is positive:

    8 f(4) - 4 J2 - 2 exp(gamma_E) I
             = 2 exp(gamma_E)[log(3/2)-I] >0.

Thus for sufficiently small fixed epsilon and sieve inaccuracies, (5) and the **single combined signed inequality**

    Delta_1 - Delta_2/2 >= -delta_0 S_y                    (6)

for a sufficiently small fixed delta_0>0 would imply, by (4) and the power-small square term, a true weighted Chen lower >> S_y on exactly the new Pprime carrier, with N either prime or a product of two actual primes each >=x_*^(1/8). The margin also permits combining the A3 excess with (6) into one signed composite test. This is a narrower target than full polynomial-pin absolute discrepancy: only one combined weighted pin average and one sharp switched upper are needed. It is stronger than (2) because it would give the balanced genuine P2 alternative, not just bounded factor count.

### What switched input would actually suffice for (5)

A completely explicit sufficient form uses the actual candidate weight BEFORE testing P primality, on the real triple products in A3:

    B_3(n)=a_x((n-3)/2) 1_{supported u, u==2 mod3}
             * 1_{n=q1 q2 q3 in the above true prime ranges},
    U_3(e)=sum_n B_3(n) 1_{e|n-2},
    B_3,total=sum_n B_3(n).

The u==2 mod3 restriction is necessary for large Pprime=2u+1 and is retained in every comparison. The true Pprime gate is now P=n-2. For l>=5 the model density on unit n classes excluding n==3 mod l is g_3(l)=1/(l-2); factors of n in the triple range must be handled by the actual remainder (and not by pretending all n are units at every modulus). Write

    K_3 = lim_{w->infty} log w * prod_{5<=l<w}(1-1/(l-2)) >0.

Take ordinary upper-sieve weights lambda_e^(sw) at polynomial cutoff w=x_*^(1/2-2epsilon) and level D=x_*^(1/2-epsilon), so s=(1/2-epsilon)/(1/2-2epsilon)>1 tends to 1 when epsilon->0. Every genuine Pprime row in A3 avoids all these factors, so the actual upper weights majorize A3. It would suffice to have a true candidate total bound and a one-sided switched scalar estimate

    B_3,total <= (I+small) S_y L/K_3,
    sum_e lambda_e^(sw) [U_3(e)-B_3,total g_3(e)]
                                             <= small*S_y.

Indeed the model product is K_3/log w, upper factor F(s) near 2 exp(gamma_E), and hence its main bound is (4 exp(gamma_E) I+small) S_y. This gives (5) with the correct constant. A sharp reverse-orientation triple-product candidate model could address the first bound; it would still need the latter polynomial-mask **signed average** on the genuine B_3 carrier. There is no legitimacy in importing the original ordinary triple-product BV theorem on b(n) into B_3: the latter has the original moving weight of (n-3)/2, including its selected ordinary prime slots and group parity. Likewise the pre-P true Type I theorem for A_ell(u) is not a polynomial distribution of either M_y or this triple-product restriction. This describes exactly what new switched input would suffice.

## 4. Why a direct switched R91 marker insertion does not supply the missing average

The low-product stubs in R95 concern divisors of N; they may be held fixed while choosing a high residual q. In the unweighted Hughes Theorem 36 used for R91, an occupied low marker product a of N can be removed, leaving N=a h and true P=a h-2. A polynomial prime q|N lies outside all such marker bands and can be included in the bounded cofactor test of h. This is precisely why the ordinary unweighted R91 one-step high-label comparison was valid. But on the present moving carrier the weight is a_x((a h-3)/2), so it depends jointly on the marker and cofactor, not just on h nor as a specified multiplicative coefficient on a.

There is a sharp literal slot issue. The carrier has its designated ordinary prime slot r in Q0 at polynomial height r>=x^tau0, whereas every Hughes marker product a lies at subpower height. Fix h and insist on preserving one particular actual r dividing u=(a h-3)/2. Then its exact congruence is

    a h == 3 mod r.

If r divides h this is impossible (r>3); otherwise it fixes a uniquely modulo r. Every a in the entire fixed marker band product set is <r for large x, so there is at most one possible a for this fixed h and r. In particular two distinct marker values cannot share that same actual polynomial r slot on the same h-row. This freezes the marker-sum amplifier when the genuine polynomial slot is held fixed, whatever additional low N stubs were selected. A bare uniform Hughes signed estimate in a multiplicative character of a does not give the fine relative bound on this singleton weighted row. One could expand a carrier divisor mask by normalized unit characters (which do separate a,h), but doing that individually for its many possible polynomial slot choices incurs a large absolute term sum, whereas the existing Hughes error is an unweighted arbitrary fixed logarithmic absolute error. An average over those choices with actual harmonic relative precision would be a new analytic estimate, not a consequence of this congruence identity or of the R95 exact N stubs.

This is not a proof that all sophisticated switched averages are impossible: the carrier has many different r choices across a, and a truly joint weighted transfer might exploit them. It is a concrete reason the known *independent marker/cofactor* comparison does not supply (3),(6) or the switched upper. The needed sign acts after retaining the actual carrier, not after replacing it by a generic set of almost-primes.

## 5. If the Chen alternative were supplied, the true endpoint would still be separate

The genuine P2 outcome of (4)--(6) is a major strengthening over the currently proved subpower roughness, but by itself it does not isolate the prime half. R95's cold scalar on the actual true Pprime measure uses c^Omega(N) with false terms O(c^2 H S_y) in its stated range. A fixed positive near-prime mass comprised entirely of semiprimes contributes only O(c^2 S_y) on this lower-bound scale, not the needed c S_y. An independent true prime gate or a further signed parity/atom comparison remains necessary even after bounded P2 extraction.

There is also a direct genealogy-specific check on the same weighted carrier, without importing an unweighted Chen-root pressure conclusion. Let C be the actual balanced P2 rows, N=a b with each genuine prime factor >=x^alpha for a fixed alpha>0 (e.g. alpha just below 1/8 if the conditional Chen bound is obtained). On the supported true Pprime rows p=P>3 one has p==5 mod6, because u is a unit mod6 and Pprime forces u==2 mod3, so D(p)=N. Therefore its genuine small-z lifetime satisfies

    ||F_z^E(P)|| <= z [||F_z^E(a)||+||F_z^E(b)||],

where F_z^E is the unchanged actual true-terminal observable from R94/R95. The repeated-child case is included. R95's largest-prime switched upper (its formula (9)) in its stated form is a bound for any actual prime complementary label r with r>=exp(L/(2k)), with fixed k allowed. Choose k sufficiently large depending on alpha so **either** factor in this balanced cell can be the free prime in that upper. The pinned other factor a is a single genuine prime >y. Consequently for either continuation label the same (9) gives weighted count <<_alpha S/a, S=X_ell/L^2 asy S_y, with no Pprime independence assumption. Summing its actual continuation mass over that polynomial-height a range, use the R95 uniform true-root dyad bound ||M_z^E(u)||<<u^-1/2 for real 0<z<=1/2. The prime harmonic sum over the polynomial range is O_alpha(L^-1/2). Hence

    sum_{u in C} a_x(u) ||F_z^E(P)||
                             <<_alpha z S_y L^-1/2.        (7)

This is on the unmodified moving carrier, and is stronger than simply bounding all continuations by z on the P2 alternative. It shows that the genuine large-factor Chen alternatives would contribute negligible true-terminal lifetime at the short-clock natural mass scale there; they cannot substitute for the immediate true terminal. This is the weighted analogue of the relaxed-root continuation separation in the earlier Chen stopping note, not an inference of genuine twins from that unweighted result.

The concrete work remaining is a truly new sign-sensitive polynomial-pin average such as (3) or (6) on the actual moving Pprime base, and, for (6), a sharp switched upper rather than the magnitude-only bound, followed by an independent prime-atom extraction. The proved polynomial rough upper, exact subpower tags and bare-prime Hughes comparison do not establish these. We give a positive conditional bounded-almost-prime/Chen step with explicit physical support and constants; neither the missing signed estimate nor the true endpoint lower is claimed here.
