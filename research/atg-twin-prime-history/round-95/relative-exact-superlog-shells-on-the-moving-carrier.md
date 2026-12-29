# R94: relative exact product tags and mixed shell counts on the new TRUE-prime carrier

This uses the now-approved moving-mark positive extraction of R92 and the supplied actual moving Type II precision, not the old fixed-mark carrier. The principal new result is a uniform **relative lower and upper for exact actual low-product cells** in the neighbor of a genuine prime. It gives matching-order mixed count and large-deviation LOWER bounds on a superlogarithmic log-log shell. The larger-factor count estimates are also recalibrated to the new rough cutoff. The new twin-prime atom remains unknown. We do not assume moving +3 prime extraction in this note.

## 1. Real measure and the relative-tag theorem

Use the separate moving carrier a_x(u)=A_ell(u)Psi(u/x) of R92, ell=floor(L^beta), L=log x, H=log L, with its parity and genuine ordinary-slot geometry, mass X_ell asy x H_Q H_P,ell/L. Here beta is in the approved small-parameter range, in particular beta<a (minimum group log exponent) and beta<1/2. Retain P=2u+1 and N=2u+3. The analytic input is the actual moving Type II conclusion supplied for the R92 extraction: for some fixed b_II,b_s>0, its usual centered proxy replacements on the fixed factor ranges have error O(x exp(-b_II ell H^2)) with any individual odd unit neighbor mask d|N, d<=exp(b_s ell H^2), including the required logarithmic coefficient/dyad accuracy. Fixed powers of L in the total error are harmless. This is the actual prime extraction input, not a theorem about a second true-prime flag.

Choose fixed sufficiently small delta,xi>0 after the original extraction parameters so that, with the fixed second upper polynomial degree parameter h2,

    delta+(4h2+4)xi < min(b_s,b_II)                              (1)

with fixed strict slack. Let y,z be any cutoffs satisfying

    exp(L^b0)<=y<=z<=exp(xi ell H^2),   b0>0 fixed, b0<beta.

Here y is a lower rough cutoff and z the ceiling for the exact tags; they may vary with x within these margins. In particular we may reduce the maximal moving cutoff by polynomial factors in H in its logarithm. Let d be squarefree, all its primes in (y,z], d<=exp(delta ell H^2), including d=1. Define the physical true count

    T_z(d)=sum_{u:P true prime, d|N,
                   p not|N for all p<=z with p not|d} a_x(u).

We prove uniformly in these data

    T_z(d) asy X_ell/[phi(d) L log z].                            (2)

The same order holds if 2u is required squarefree and if each p|d has valuation exactly ONE in N. Thus the product of ALL prime occurrences of the true N up to z is then exactly d. The complementary cofactor, if any, is z-rough. At d=1 this recovers positive extraction at z; for large d this is a genuinely relative estimate, not an absolute o(total mass) assertion.

### Relative Type I remainder in the fixed d section

R92 established power-saving nonprincipal mass summed over ALL moduli up to x^vartheta, vartheta<1/2, for the actual moving carrier, under external Dirichlet GRH using the free original Q0 slot and the multiplicative large sieve. The same is true with a fixed divisor-power weight by tau(m)=x^o(1). We must keep the principal unit-content correction relative to 1/phi(d), rather than use its previous absolute X_ell H L^-18 bound.

The d section is the fixed reduced residue u=-3/2 mod d. For t squarefree, coprime to d, dt<=x^vartheta, sum the unit-class errors with weight tau(t). The nonprincipal power-saving bound from R92 remains power-small, since d=x^o(1) and each dt is distinct for fixed d. For the principal correction, write phi(dt)=phi(d)phi(t). Primes p|u outside d contribute by the same union over p|t as in R92, with the relative factor 1/phi(d) retained. Indeed sum mu^2(h)tau(h)/phi(h)<<L^2 and the actual supported u has O(H) ordinary slots of primes >=L^20 and group primes >=exp(L^a). Their total reciprocal bad-prime cost is O(H L^-20)+exp(-L^a+O(H)).

For primes p|d, no spurious 1/p may be obtained by summing t: instead bound the ACTUAL carrier mass with p|u. All such p<=d are superlog-subpower and BELOW all group primes and the original Q0 band (beta<a). If not in an ordinary band, they cannot divide u at all. In an eligible ordinary band, under the exact original harmonic tuple sampling the probability of a specified p occupying any of its r0 slots is O(1/p). Retain the free Q0 prime for the height localization: conditional on the other slots its required interval has harmonic mass O(1/L), independently of the event p|u, since p is not a Q0 prime. The moving group factor and parity can only decrease this upper. Combining with the true normalization X_ell asy x H_Q H_P,ell/L gives

    sum_{u:p|u} a_x(u) <= C X_ell/p      for each p|d.              (3)

Consequently the entire principal contribution of primes dividing d is at most X_ell L^2 sum_{p|d}1/p divided by phi(d). That reciprocal sum is superlog-small uniformly since p>=y and log d=O(ell H^2). We obtain the precise relative weighted remainder

    sum_{t<=x^vartheta/d,(t,d)=1} tau(t) max_unit |r(dt,c)|
       << x^(1-epsilon0)
          + (X_ell/phi(d)) [H L^-18 + L^2 sum_{p|d}1/p].         (4)

The first term is negligible relative to any needed natural positive mass in the fixed d section because d=x^o(1). The second is also negligible at X_ell/[phi(d)L log z], since log z<=O(ell H^2) and beta<1/2. We use (4) only with the fixed low unit multiplicity tau(t), not arbitrary divisor powers on its principal term.

### Initial and unbalanced sieve on this same true section

Run the actual R92/R27 extraction with the additional positive pin d|N, and set the second cutoff to z with all primes of d SKIPPED. At those primes N=P+2 forces P=-2 mod p, so the initial P forbidden-zero condition is also absent. All primes of d exceed 3 and are below the initial fixed-power cutoff x^b1 and below W=exp(sqrt L) for large x. At p outside d the original two unit zero classes of u for P,N are distinct except the already handled p=3.

The initial true sifted mass therefore has main

    (X_ell/phi(d)) V1(x^b1) K2(z) * (1+o(1))
                         * (1-O(exp(-c/b1))),

where K2(z)=prod_{5<=p<=z}(1-1/(p-2)) asy 1/log z. Skipping the pinned primes changes either local product by a factor 1+o(1) uniformly in d. The original fixed-depth lower sieve has level x^vartheta with margin even after adjoining d=x^o(1), and (4) pays all relative remainders; nonzero local expansions cost only tau(t).

For each original unbalanced bin and actual prime factor n of P, n>x^b1>d, so n is coprime to d. The pin class for n is appended to the actual d section and the upper W-avoidance sieve on P skips the primes dividing d. The second upper polynomial U2 also skips p|d and has support <=z^(4h2+4). Each nonzero combined divisor term is accounted for once up to tau(t), as in R27: n is uniquely the prime above W, while primes in the two zero conditions are disjoint or the term is zero. The actual products n t d stay within x^vartheta. Take the W block depth C(log z+H^2) so its relative omission gap beats the supremum of U2, exactly as R92; its log level is L^(1/2+beta+o(1))=o(L). Conditional on the old W avoidance, the second zero probability at p outside d is 1/(p-2); inside d its density is zero. Thus the model main is bounded by

    (X_ell/phi(d)) V1(W) K2(z) *
             [(1+O(exp(-h2))) log(gamma'/gamma)+o(1)]

with a uniform negligible relative error by (4). The ordinary rough-factor proxy density and finite-bin integral remain the original ones.

Each signed test replacement with U2 and d is covered by the actual moving Type II estimate. Indeed the positive pin and every U2 term together have modulus <=d z^(4h2+4). Bound each term absolutely, then use (1); the resulting x exp(-fixed ell H^2) beats the target relative size X_ell/[phi(d)L log z]. This does not follow from a fixed-logarithmic Type II statement: it is exactly the new room in the moving precision. All coefficients are those of the original separated test and the ordinary bounded proxy, with the combined mask inserted by its normalized unit-character expansion.

### Relative balanced box and positive subtraction

For the genuine balanced upper keep R92's actual micro/ell-mark assignment D1 and mask. The additional pin forces mn=-2 mod d, while D1|u gives mn=1 mod D1. If d and D1 share any prime p>=5 the assignment is incompatible. On the compatible assignments the base modulus is D1 d, with exactly phi(D1 d) pairs of residue classes. Relative to the original box main this contributes phi(d)/d^2 <= 1/phi(d), in fact asymptotic to it uniformly since sum_{p|d}1/p=o(1). At p|d the old product-zero and banned-u product-one events are both absent, and the new second zero condition is omitted. These exclusions change the original Mertens correction by at most 1+o(1). The target U2 product is K2(z) with the same negligible skipped-prime correction. The group mask expectation remains <=(1+o(1)) H_P,ell, independently of d, by R92's actual normalization.

The moving low-box sieve has level exp(O((log z)^2+H^2 log z))=x^o(1); the high-box fixed upper sieve retains its old x^small level. Thus the literal CRT rounding estimate of R92 with D1 replaced by D1 d, summed over the same assignments of total weight <=x^.05 H_Q, remains power-small relative to X_ell V(W)^2 K2(z)/phi(d). The extra d=x^o(1) in rounding and the divided natural scale are both covered by the original strict power margins. No pointwise moving W_ell bound is paid on this box main. Consequently the balanced composite upper with U2 plus the two legitimate proxy replacements is at most

    C_bal(kappa+1/L) X_ell K2(z)/[phi(d)L] + o(X_ell/[phi(d)L log z]),

with the same fixed constant independent of d and the moving parameters. The original fixed choice of kappa, b1, gamma mesh and then h2 preserves its positive subtraction margin. The initial and unbalanced main coefficients have the same V1 and D_b terms as R92; the additional factor 1/phi(d) is everywhere the same. This proves the lower in (2).

### Uniform actual upper and exact multiplicity

For later use there is a direct one-free-slot upper, allowing d with powers, not requiring Type II. Fix every original ordinary/group factor except one designated ordered Q0 prime r, and write u=V0 r. For a nonempty assignment r has a polynomial height Y~x/V0 with a fixed lower exponent tau0>0. If a prime of d divides V0 the N pin is incompatible (all these primes exceed 3). Otherwise d|N gives the one reduced class r=-3/(2V0) mod d. For d<=x^a0 with sufficiently small fixed a0, the progression is polynomial long. Upper sieve r and P=2V0r+1 primality to a small fixed-power cutoff, and N=2V0r+3 roughness up to z EXCEPT primes dividing d. At every good prime >=5 these are the three distinct roots; factors of V0 and d give only bounded correction because V0's actual primes are >=L^20 and d's primes exceed y. In particular the reciprocal of primes dividing d is uniformly o(1) even if d has powers. The original fixed-depth upper polynomial with sufficiently small power support has rounding power-small relative to Y/(d L^2 log z). Its main is bounded by this same expression via Mertens. Now sum the actual fixed V0 tuples harmonically, with mass at most C H_Q H_P,ell, to obtain

    T_z(d) << X_ell/(d L log z)          (d<=x^a0, possibly powers). (5)

Here for d with powers and any allowed positive primes, the definition of T_z(d) just skips its distinct prime set in the rough test. We require all its factors >y (superlog). The d section's fixed positive-power support and the very small fixed sieve level are chosen before x. Every actual r interval used in this upper can be enlarged by positivity; no assertion of relative prime AP asymptotics is needed. On the superlog d range, (5) agrees with the upper in (2).

For squarefree 2u in the extraction LOWER, the old unconditioned squareful deletion cannot simply be used because d is superlog. Retain the same designated Q0 prime r. If V0 is not squarefree, the harmonic bad mass of the other factors is O(H L^-20+(ell+1)H exp(-L^a)) of their total, by the exact harmonic sampling of moving A_ell. On each fixed V0 the actual r satisfying d|N lies in the one reduced class; Brun--Titchmarsh in its polynomial interval gives O(x/(V0 phi(d)L)), since d=x^o(1). Thus this bad source mass in the d section is at most C(X_ell/phi(d))(H L^-20+(ell+1)H exp(-L^a)). If r repeats a remaining Q0 slot, there are at most r0 exceptional r per fixed V0; the sum of those unweighted V0 coefficients is O((x/x^tau0) H_Q H_P,ell), power-small even relative to the d-section mass. No group factor can equal a Q0 prime. This proves a genuine relative deletion of nonsquarefree predecessors.

Finally, to force every p|d to have valuation exactly one in N, bound the additional p occurrence by (5) at the integer dp, with THE SAME skipped-prime set and the z test. This is legal even though dp is not squarefree: its pin modulus is x^o(1) and the positive free-slot upper includes powers. The total relative cost is at most B_z/d times C sum_{p|d}1/p=o(B_z/d), where B_z=X_ell/(L log z). This proves the full exact-cell assertion following (2).

## 2. Actual mixed count lower AND upper, on a superlog shell

Let mu_y be the true positive measure a_x on P prime and N y-rough (including squarefree 2u if desired); its total mass B_y is asy X_ell/(L log y) by (2) for d=1 at cutoff y and the upper (5). Let J_1,...,J_s be disjoint sets of primes in (y,z], with reciprocal masses

    A_i=sum_{p in J_i}1/p,       A_total=sum_{y<p<=z}1/p.

For any nonnegative prescribed counts j_i with sum_i j_i log z<=delta ell H^2, the exact low-product cells corresponding to d that contains j_i distinct primes of J_i, and no other prime <=z, are DISJOINT actual sets of rows. Sum the uniform two bounds (2),(5) for these exact d. This gives the genuine mixed mass, excluding repeated primes in the whole shell,

    asy B_z product_i e_{j_i}({1/p:p in J_i}),                    (6)

where e_j denotes the elementary symmetric polynomial (sum of actual distinct unordered prime products of reciprocals). The implicit constants are uniform in all the counts and sets within the product budget. If the sets partition the shell this is the joint exact count event with squarefree shell. If they do not partition it, the event also requires no primes in the omitted shell portion. There is no probabilistic independence hypothesis in (6).

If each relevant A_i>0 and sum_i j_i^2/(y A_i)=o(1), the elementary symmetric products are uniformly (1+o(1)) A_i^{j_i}/j_i!: sample j_i primes from the reciprocal law and omit collisions by the union bound. Since B_z/B_y asy log y/log z asy exp(-A_total), under the normalized true lower-cutoff cohort the probability of this exact squarefree-shell event is

    asy exp(-A_total) product_i A_i^{j_i}/j_i!.                    (7)

These are matching-order count and mixed-count conclusions on actual genuine prime rows, for growing total counts allowed by the budget. They do not follow just from the earlier upper moment method of R68.

For example fix 0<b0<beta and take y=exp(L^b0). Choose any fixed C0 and

    z=exp(xi' ell H^2/(C0 H)),              xi'<min(xi,delta),

so that every total count <=C0 H is within the product budget. Then

    A_total=(beta-b0)H+O(log H).

For the entire shell and count j=floor(alpha H), 0<alpha<C0 fixed, (7) gives BOTH upper and lower on that exact squarefree-shell count of order

    L^[-I(alpha|beta-b0)+o(1)],
    I(alpha|lambda)=lambda-alpha+alpha log(alpha/lambda).

The same holds jointly with the additive rate for finitely many disjoint log-log subbands of positive limiting widths. This is an actual lower-tail and upper-tail exponent for the INTERMEDIATE superlog shell of the new carrier, not for the total Omega. The rough floor y in this example is a smaller allowed cutoff on the identical moving A_ell, not the maximal cutoff of R92. At the maximal rough floor, choosing z with bounded log-ratio instead gives A_total of order one and the corresponding finite Poisson-order mixed counts. In either case the unobserved complement beyond z remains arbitrary z-rough; no bounded total factor number follows.

These exact cells are also a direct positive many-tag supply: all cells with j>=2 contain actual composite N, and the d=1 cell is the positive z-rough cohort, not necessarily a prime neighbor. Nothing about the unknown set of terminal pairs was used.

## 3. Recalibration of actual global high counts and LD upper on the moving carrier

For reference we give the uniform positive tools needed to adapt R68--70 rather than assume them unchanged. For y as above and loglog y/H -> b in (0,beta], let

    S=X_ell/L^2,
    B_y asy X_ell/(L log y)=S L^(1-b+o(1)),
    A_y=sum_{y<p<=C x}1/p=(1-b)H+o(H).

By (5) at z=y the actual uniform small pin upper is

    mu_y(d|N) << B_y/d       (d<=x^a0, all factors>y, powers allowed). (8)

Its proof explicitly used the actual moving group's harmonic normalization, not its pointwise maximum. Large square divisibility with p^2>x^a0 costs x^(1-c+o(1)) by raw multiples and the true bound sup W_ell=x^o(1); small squares are bounded by (8) and sum_{p>y}p^-2. Thus nonsquarefree N has superlog-small normalized mass.

For a stronger free-largest-factor upper let r be a true prime, N=D r on the physical slab, D any genuine integer supported above y, and r>=exp(L/(2k)) with 2<=k<=C H. We have, uniformly,

    sum_{N=D r, r prime, P prime} a_x(u) << (k+1)^C S/D.         (9)

Proof as in the actual R68 micro assignment, but the moving checks matter. Choose i0=O(log(k+1)) so its micro gap cutoff theta is a sufficiently small constant times 1/k. The full micro ordinary product log is <=L/(200k); the ell group marks in O(H) groups cost O(ell H L^d)=o(L/k) because beta+d<1. Thus D1<=exp(L/(100k)), and all group primes lie below the cutoff. The harmonic assignment cost compared to H_Q is (k+1)^C, since only O(log k) fixed band factors were omitted; group mark harmonic mass<=1 and the expected allowed-group product<=C H_P,ell by R92. On D r=2u+3, the actual D1 pin fixes r in one reduced class, or is incompatible. D itself is a multiplier, NOT an AP modulus. Good-sieve roots r=0, Dr=2, Dr=3 (the latter banned-u test) are three distinct roots. Dropped primes dividing D cost uniformly bounded correction (all its factors>y), and the D1 correction is bounded. The fixed-depth positive upper product gives O((k/L)^3) with the actual harmonic H_P,ell. The fixed-margin rounding sum, even after all assignments, costs exp(O(L/(50k))) H_Q(k+1)^C L^C, negligible relative to the true free interval Y=x/D>=exp(L/(3k)). Substitution of (4) of R92 proves (9). The moving pointwise group maximum was not multiplied into that rounding cost. In fact one may extend k to any fixed-power range k<=L^eta with eta<1-beta-d, retaining these same positive margins; we only need O(H).

The R68 high-factor-count proof now works with the changed normalized harmonic length. We spell out its rates. For 0<kappa<1-b, count factors q>exp(L^(1-kappa)). Their ordinary reciprocal mass is kappa H+O(1). The low log mass M(N)=sum_{y<q<=exp(L^(1-kappa)),q|N} log q on squarefree rows satisfies, for every fixed r,

    E_(mu_y/B_y) (M/L^(1-kappa))^r <<_r 1,

by (8) on the selected distinct prime products (their log heights are o(L)); treat repeated tuple indices by the trivial individual logarithm bound. Discarding M>L^(1-kappa+zeta) has probability O_r(L^-r zeta). On the rest, if the high count is <=alpha H, alpha<kappa, write N=a D' r with a the entire low product <=exp(L^(1-kappa+zeta)), r its actual largest high factor. Formula (9) yields, divided by B_y, upper

    L^o(1) (L^-kappa+zeta + log y/L)
                     sum_{j<=alpha H+O(1)}(kappa H+O(1))^j/j!.

Here the rough harmonic sum of possible a is <<1+L^(1-kappa+zeta)/log y: for a>=y the ordinary upper sieve at min(y,a^c) bounds rough numbers by O(a/log y), and integrate; a=1 is separate. Because kappa<1-b, for small fixed zeta the second summand is no larger than the first. With Stirling and then r large and zeta->0 after x, this gives the LD lower-TAIL UPPER L^[-I(alpha|kappa)+o(1)] on that actual high range.

For the upper count direction, truncate top primes at x^(a0/(C H)). If at least tau H factors lie above this cutoff, their deterministic total log budget forces at least tau H/2 in an interval of log-heights [const L/H,3L/(tau H)] with bounded reciprocal mass. A factorial subset of size c_tau H has product <=x^a0, so (8) gives probability exp(-c_tau' H log H). Below the cutoff, for any chosen order r=O(H) its r-subset product is within x^a0 by enlarging fixed C; hence E binom(Z,r)<=C A^r/r!, where A=kappa H+O(log H) on the high range. For alpha>kappa choose r approximately (alpha-kappa)H and apply Stirling to the falling factorial denominator. This gives the upper-TAIL UPPER L^[-I(alpha|kappa)+o(1)] (first allow a small tau for the discarded top factors, then tau->0). Starting the small-prime range at y instead gives A=(1-b)H+o(H) and the same upper rate for total count at alpha>1-b. For large repeated occurrences use the identical actual pin certificate with d=prod q^(s_q+1), sum s_q~H, as in R68: its reciprocal sum is O(y^-c H) by generating the extra powers with radius sqrt(y), and (8) includes powers. This is negligible. The matching normal-order lower for total Omega follows by taking kappa arbitrarily close to 1-b in the preceding high-range lower estimate. We obtain on this SAME genuine Pprime cohort

    Omega(N)/H -> 1-b  in probability,
    # {q|N:q>exp(L^(1-kappa))}/H -> kappa, 0<kappa<1-b.

These global results still give LD UPPERS, not rare total-count lower estimates. The new true LD LOWER of section 2 concerns a different intermediate shell inside the moving mask budget and must not be extrapolated to the high complement.

## 4. Cold scalar and the precise missing prime atom input

For any integer 2<=k<=C H, write N=rD using its numerical largest true prime (value unique even if repeated). Then r>=exp(L/(2k)) and D has k-1 actual prime occurrences >y. By (9),

    C_k=sum mu_y 1_{Omega(N)=k} << (k+1)^C S h_(k-1),

where h_j is the coefficient of z^j in prod_{y<p<=C x}(1-z/p)^-1. Its exact positive multiset bound is

    h_j <= prod_{i<j}(A_y+i/y)/j! <= (1+o(1)) A_y^j/j!,

uniformly for j=O(H), by comparing logarithmic coefficients with -y A_y log(1-z/y). This handles repeats without assuming independence. The k=1 atom Pi_T is bounded above by C S (the R92 actual twin upper). Thus for the same moving physical measure and 0<c<=1/H,

    F_T(c)=sum mu_y c^Omega(N),
    0 <= F_T(c)/c-Pi_T << S c H.                                (10)

The proof sums the factorial envelope for k<=C H; its complement costs B_y c^(C H-1)=o(S cH) uniformly in this range for fixed sufficiently large C. Taking c=H^-2 leaves o(S) false weight (unscaled O(c^2 H S)); therefore a genuine lower F_T(c)>>c S on the real carrier would suffice to give a positive new twin-prime lower. We have not proved that lower. Alternatively use the exact unit-phase selector Omega(N)=1 mod D with D=ceil(alpha H), alpha>e(1-b). The just-proved total-count upper at alpha has I(alpha|1-b)>1-b, so all its false high-count mass is o(S), and it tests precisely the unknown prime atom up to this positive error. This improves the sufficient phase count constant relative to the original logrough R69 value e. It is again a selector, not the missing sign.

On the moving masked range the new exact-shell cell d=1 has T_z(1) of order B_z=X_ell/(L log z), much larger than S for subpower z. Its unobserved HIGH complementary product can carry all the remaining prime factors. Even the matching mixed count lower of section 2 does not force that complement to be prime. Typical global count near (1-b)H contributes negligible cold mass at c=H^-2 relative to c S. The missing bound is on a truly rare bounded-count/prime sector, not a more precise normal order. We do not assume the positive reverse model atom (moving N2 prime with N1 rough): that +3 actual extraction requires its own signed-transfer and extraction audit. A comparison to such an atom, if independently obtained, would require absolute error strictly smaller than c S in the cold case (or S in the projected unit-phase case), not just o(B_y).

For the Chen-style alternative, the proved relative tag comparison is restricted to total pin log-height O(ell H^2)=o(L). Even exhausting it as a rough cutoff leaves the deterministic possible count bound L/log z tending to infinity. A fixed-dimensional lower sieve at that level cannot force bounded Omega, since a fixed-power high-rough cutoff would exceed the entire relative mask budget. The original carrier Type I level below x^1/2 is on all candidates BEFORE the true Pprime restriction; it is not a polynomial-level distribution of the genuine Pprime cohort. Chen switching on ordinary primes cannot simply be used after inserting this actual moving-slot weight and the simultaneous parity predecessor. To prove a bounded-almost-prime lower by that route one needs actual new polynomial-size pin or switched composite estimates with this true Pprime mask (and then a further parity/atom argument to reach true twin), not just the present uniform d=x^o(1) relative bounds. No such input is proved here.

## 5. Exact low-factor nullspace on the same real moving carrier

There is a concrete control that explains why even (2)--(7) together do not yield the prime atom. Fix a permitted y,z and the actual positive measure mu_y on true Pprime rows (including the same predecessor-squarefree restriction if desired). Partition the rows by their COMPLETE prime-power product up to z in N, not just its count or squarefree radical. Each true Nprime, since N~x>z, belongs to the identity cell d=1. By (2), that cell has true mass M0>>B_z. The total true-prime-neighbor atom in it has mass Pi_T<<S by the actual R92 two-prime upper, so Pi_T/M0 << log z/L=o(1). Its composite complement is nonempty and has mass M0-Pi_T. Define a new NONNEGATIVE weighted measure on these very same physical rows: set the weight to zero on the true Nprime rows, multiply the remaining identity-cell weights by M0/(M0-Pi_T)=1+o(1), and leave every other weight unchanged. This preserves EXACT total mass in every complete low-factorization cell simultaneously, hence every bounded joint test of all those low powers, exact products and shell counts, including the new relative lower/upper and LD shell observations. Yet it has no prime atom. This is a nullspace of the low-factor readout on real source support; it is NOT a statement that the unmodified A_ell law has zero prime atom, nor a counterexample to that law. Extra conditioning partitions (such as residue classes) could be preserved in this construction only if separate positive composite remainder holds in each relevant cell; we make no such unsupported assertion. The construction confirms that the additional rare signed/high-complement input of section 4 cannot be inferred merely from an exact law of all low-factor cells.

Thus R94 supplies genuine relative product-tag extraction, exact moving-shell mixed counts with matching lower orders, a real-support low-factor nullspace, and improved quantified cold/phase control on the REAL new carrier. It does not yield the remaining true adjacent-prime lower. Both major conjectures remain unsolved.
