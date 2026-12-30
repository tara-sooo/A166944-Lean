# A two-ended null transport with genuine high eligibility, exact low rows, and all half-kernel tests

This is a finite-profile obstruction to identifying the high signed correlation from the one-kernel probes, not a purported second solution of the actual fixed-shift law. Unlike the independent high copy excluded in R138, every integer used at either high endpoint here is an **actual eligible** high endpoint: its literal fixed-shift neighbour is also high. Each high marginal entry is retained exactly, and every true low pair is copied literally. The two constructed nonliteral couplings have the same tested data as EACH OTHER; we do not show that either has the unknown literal high cut values. This last distinction is essential.

Use one orientation m in the half-dyad I, y in I+eps, eps=±2, and its transpose. Write L=log x, M=Pi_2 x/L^2, H=M L. Fix h=.02 (the R138 rough gate), or any sufficiently small fixed h>0 in the same strict ordinary BV range. Put

    E = {m in I : P^-(m)>x^h, P^-(m+eps)>x^h},
    E' = E+eps.

These are genuine sets, even though no joint primality is assumed. We use the R138 parameters u=.38,v=.025 for its raw comparison, and separately the R140 half polynomials. No old numerical signed upper is transported.

## 1. Exact affine dependence on interior degree profiles

Let a,b,c be distinct logarithmic factor coordinates, a+b+c=1, all in a small compact interior region of (.30,.37) near (.31,.33,.36). In particular every pair sum exceeds one half. Write P for the one-prime profile, T for the genuine three-factor profile (a,b,c), and S_t for the genuine two-factor profile (t,1-t).

For the signed measure of subset-log heights below one half, there is the exact identity

    D_P=delta_0,
    D_T=delta_0-delta_a-delta_b-delta_c,
    D_{S_t}=delta_0-delta_t,
    D_T+2 D_P=D_{S_a}+D_{S_b}+D_{S_c}.                       (1)

Both sides contain three parent profiles, and this works on an open positive-volume region, not only on a critical boundary or repeated-prime configuration. Thus the signed profile measure

    v=delta_T+2 delta_P-delta_{S_a}-delta_{S_b}-delta_{S_c}

has total mass zero, and kills every single half-divisor polynomial W_b and every sub-half trapezoid kernel used in R137--138. For the R138 retuned F=log(m)(P+A')-B' it also kills its normalized log coefficient: T gives -1, P gives 1, S_t gives t, all T2 terms are absent. The raw B'/log m is 1 on T (the sum over paired prime factors in the high Vaughan term is exactly log m), and zero on P and S_t. In particular

    v(P)=2, v(A')=-1, v(B'/log m)=1.                         (2)

For any fixed critical-half polynomial b with b(0)=1 and A_b(t)=1-b(t), put A_sum=A_b(a)+A_b(b)+A_b(c) (use the argument t_i, not a polynomial name, at these three entries). For E_b=W_b-P-A_b, the same identity gives

    v(W_b)=0, v(A_b)=-A_sum, v(E_b)=A_sum-2.
    v(P)*v(P)=4,
    v(E_b)*v(P-A_b)-v(A_b)^2=-4.                           (3)

The last value is independent of the polynomial. Thus a tensor v at each endpoint annihilates the entire two-ended half-kernel matrix and the tested single-ended columns, yet changes the PP atom and the *same signed residual* by opposite nonzero amounts. The next section pays actual labels and capacity rather than treating a profile as an integer.

## 2. Lift to actual high eligible parents at arbitrarily fine log resolution

Fix a large constant B, put Delta=L^-B, and partition I into comparable position blocks J of length x L^-B, using J+eps at the other endpoint. Their representative log height is nu_J=log(center(J))/L=1+O(1/L). Work on (a,b) in a fixed small rectangle around (.31,.33), with c=nu_J-a-b near .36. Use a bounded positive probability density on this rectangle, independent of x (the third marginal also has bounded density). All three coordinates range in disjoint bands in (.30,.37); every pair sum exceeds .5 by fixed slack. Their values divided by nu_J give the relative log coordinates in (1). Divide the two free coordinate ranges into Delta-size bins, and assign each bin mass equal to its probability. The last coordinate is determined to O(Delta); its projection has O(Delta) mass in any interval of that size.

For each bin choose the following probability measures on **actual E∩J**:

* the uniform true prime profile;
* the uniform squarefree triple with its first two primes in the prescribed log-height bins, the last prime determined by the remaining actual dyad interval;
* the uniform squarefree semiprime with its smaller prime in each of the indicated three Delta-height intervals.

Use the original true shift and its rough mask in these three selections, not a synthetic factor count. All the sets used have positive uniform lower size. More precisely, with M_J=Pi_2 |J|/L^2, their counts are respectively at least c_0 M_J, c_0 Delta^2 M_J, and c_0 Delta M_J, with c_0>0 depending on the fixed compact region and h, not B (for every fixed B, x sufficiently large). Here are the arithmetic inputs. The bare source counts in the genuine prime, two-prime and three-prime boxes follow from ordinary PNT in their actual free product interval (even the smallest slot is above a fixed power). Their orders are |J|/L, Delta |J|/L, Delta^2 |J|/L. In the triple case, fix the first two primes and extract the largest in J/(p_1 p_2); the reciprocal prime masses of the two independent small slots supply the two Delta factors. Opposite roughness is imposed with the ordinary one-dimensional lower linear sieve at level x^.49, so .49/h>2 with strict slack and its leading factor is positive. The residue is the fixed ±2; the genuine product-source ordinary BV holds here exactly as in R121 on independent compact prime boxes: for the triple split one true prime slot from the independent two-prime divisor-bounded product, use the ordinary primitive large sieve in the two long rows and small-conductor SW in the genuine prime slot, and separate the dyad/box cutoffs. The modulus level, both slot heights, and rough threshold have fixed gaps. All these log-width boxes and position blocks number only log powers for fixed B; initial arbitrary-log precision absorbs their entire count and ensures every stated lower bound relative to its smaller main. Repeated factors are absent because the chosen bands are disjoint; a common source factor in a low sieve modulus is impossible since source factors exceed .30. This is the same positive actual rough-source extraction as the earlier product-BV and linear-sieve inputs, not a lower bound for a simultaneous prime root. The identical proof applies to E'∩(J+eps).

For each bin replace the four profile types in v by these probability measures, and integrate (sum with bin probability) to obtain a signed measure v_J on actual E∩J. Its total is zero. For an individual genuine triple its support belongs to at most a bounded number of two-coordinate bins; their weights are O(Delta^2), divided by the lower count c_0 Delta^2 M_J. The same holds for each semiprime: the total marginal weight of its Delta factor bin is O(Delta), divided by c_0 Delta M_J. The true prime component is the single uniform measure times two. Thus uniformly

    |v_J(n)| <= C_0/M_J,     sum_n |v_J(n)|<=6.                (4)

The three semiprime bands have bounded overlap under bin refinement, and the third marginal bound does not incur a second free-coordinate factor. Construct v'_J analogously at the opposite endpoint. All actual integer names are retained.

The lifted null identities have uniform errors:

    v_J(1)=0, v_J(P)=2,
    v_J(W_b)=O_b(Delta),
    v_J(F)=O(Delta L),  v_J(A')=-1+O(Delta),
    v_J(B')=nu_J L+O(Delta L).                              (5)

They follow from (1)--(3) and the fact that the block fixes log m up to O(Delta) in absolute log scale, hence even smaller relative error. Half polynomials are Lipschitz on the fixed profile ranges. The largest factor of each semiprime lies strictly above one half, every triple factor below one half; no boundary error in those gates is used.

There is a stronger uniform estimate for the explicit R137 kernel, allowing every integer cutoff z<=sqrt x:

    sup_{z<=sqrt x}|v_J(G_z)| << Delta L + x^-c_1 L^C          (6)

for fixed c_1>0. To prove it, put Gamma(Z)=2Pi_2 sum_{t<=Z, odd sf} prod_{p|t}(p-2)^-1, zero for Z<1. It is nondecreasing with Gamma(x)=O(L). Expanding G_z by its parent divisors on our profiles, no product of two parent primes is <=sqrt x. Thus

    G_z(n)=Gamma(z)-sum_{p|n,p<=z} Gamma(z/p)+O(x^-c_1 L^C).

Indeed the exact individual coefficient includes (p-1)/(p-2) and excludes p from the remaining Euler sum; both modifications cost O(L/p) since p exceeds a fixed power. Prime P has no such p below sqrt x; S_t has the one smaller prime; T has its three singletons. The base term cancels in v. Couple all these singleton exponents to the same parameter t of the original rectangle; the error between an actual selected log prime and t is O(Delta). For each of the three marginals the total integral difference is bounded by a constant times

    int [Gamma(x^(sigma-t+C Delta))-Gamma(x^(sigma-t-C Delta))] dt
       <= O(Delta) O(L),    sigma=log z/L.

The inequality is simply the integral of a translate difference of a monotone bounded-variation function. It includes every jump at the cutoff, even at z/p near one. Thus (6) does not discard a critical threshold or rely on a pointwise smooth Euler approximation. This is the reason for keeping the continuous bounded parameter density before assigning bins.

## 3. Nonnegative transport with exact high marginals and identical tested data

The elementary two-root upper sieve on each position block gives N_J=|E∩J|=|E'∩(J+eps)|<=C_1 M_J (fix a small admissible sieve level; raw progressions on a log-width block have the usual rounding margin). A positive lower follows already from the genuine prime-and-opposite-rough source above. Let the baseline high coupling on the actual eligible Cartesian block be

    U_J(m,y)=1/N_J  for m in E∩J, y in E'∩(J+eps).

All its row and column marginal entries are exactly one, equal to the genuine high supply; unlike the old copy, it NEVER uses an ineligible y with a low literal predecessor. Choose a sufficiently small fixed alpha>0 using (4) and C_1, and define two nonnegative high measures

    U_J^{+,-}(m,y)=U_J(m,y) ± alpha M_J v_J(m)v'_J(y).         (7)

For example alpha C_0^2 < 1/(2C_1) suffices for both signs. Their two exact marginal lists are unchanged because each signed vector has zero total. They use only actual high integer labels and stay inside matching near-position blocks. Outside the high sets keep ALL literal low pairs unchanged, and on the reverse orientation use the transpose.

For either orientation, for every bounded function H_0 of the opposing actual integer (so in particular for arbitrary h(q)g(s) on A' with arbitrary source/cell labels),

    |sum_{m,y} alpha M_J v_J(m)v'_J(y) W_b(m) H_0(y)|
             <= C_b alpha Delta M_J.

The same applies to the raw F or G_z with error O(alpha Delta H_J) plus the power term from (6), H_J=M_J L. The analogous reverse contractions hold. Thus both couplings pass exactly the same single-ended kernel tests to this precision, and all their two-ended W_b W_c or mixed kernel/ordinary-source tests agree as well; arbitrary bounded selected factors on the opposite endpoint are already included. The old copied-low contributions are identical. The entire unweighted source marginals agree exactly, and all tiny factor incidence information on the high parent is vacuous since every such parent is h-rough. No claim is made about an extra selected high-prime identity on that parent independent of these kernels.

The estimates are for each fixed B, with alpha uniform. If desired choose B(x) to tend to infinity sufficiently slowly by diagonalization over the above uniform finite-B estimates and constants. The two constructed finite measures then agree at every fixed inverse-log precision on these kernel/rectangle tests simultaneously (for each fixed polynomial test, and uniformly in the G cutoff). This is an existence construction with no effective modulus-rate claim.

Yet their actual source-type correlations differ at natural scale. Relative to U_J, the plus measure changes PP by exactly +4 alpha M_J and the R140 residual E_b(P-A_b)-A_b A_b by

    -4 alpha M_J + O_b(alpha Delta M_J)

(up to the convention of counting the reverse as another orientation). This is (3) on the lifted vectors; the exact half identity ensures the opposite changes in the twin term and its residual. For the retuned R138 raw high comparison the change in B'(m)(A'(y)-a'P(y)) equals

    -alpha (1+2a') nu_J H_J + O(alpha Delta H_J).              (8)

The minus measure gives the opposite changes. Summing over the two orientations, sum M_J=M+o(M), and nu_J=1+O(1/L), so these are fixed nonzero natural-scale differences, not a vanishing label refinement effect. The two measures therefore differ on the very signed upper in question, while their tested first-order contractions and full half matrices do not distinguish them.

One explicit nonlinear test that breaks this particular null direction is the **same-parent** squared half coefficient: at the profile level

    v(W_b^2)=2 sum_{i<j} b(t_i)b(t_j).

For the actual R140 choice f=F(1-2t) with F increasing and positive on the selected positive arguments, this is strictly positive. Measuring such a conditional second moment would be genuinely different from a two-ended product W_f(m) W_g(y), which is annihilated by (1). This calculation identifies a missing kind of correlation; no actual mean of this nonlinear test is assumed or proved here.

## 4. Exact scope of the obstruction and the still unpaid actual feasibility

The old independent C* high copy failed the mod 3 rectangle because it allowed ineligible y. Our construction fixes that specific defect, and shows that even TRUE high eligibility, exact per-y and per-m supply, full half-kernel contractions and all cutoff kernels of R137 cannot *by themselves as identifying probes* determine the signed high residual. All integer labels and source factors used in (7) do come from actual fixed-shift rough eligibility, and the low part is literally correct.

However the baseline U_J is a diffuse high coupling, not a proof of feasibility for the unknown actual high cut values. Equations (5)--(7) show the difference between the two proposed high measures is negligible on the probes. They do NOT show that U_J matches T there. The actual whole R138 relation (after exact low copy) fixes particular high cut contractions inherited from the real shift. A model that must match those values, every earlier high named arithmetic identity, and the complete true signed comparisons would need an independent feasibility argument. The literal T itself is supported on a single row per y, so one cannot subtract this nonliteral tensor from T using the diffuse positivity argument. In particular no zero-PP countermodel for ALL those simultaneous numerical tests, no proof of a strictly favorable true upper, and no claim that the real conditional moment data are algebraically insufficient in every possible manner is made.

What is proved is an open, positive-capacity null direction among actually eligible high couplings, with explicit modification of the desired numerical residual. The remaining meaningful step is either to locate a real conditional covariance that rules out that direction, or to establish that the concrete actual high contractions lie on a boundary excluding the diffuse replacement. Merely adding more first half-polynomials, larger fixed cutoff shells, or exact marginal eligibility will not distinguish the two couplings in (7). All old external arithmetic inputs are the ordinary positive product-BV / rough lower and ordinary PNT; none evaluates the missing simultaneous true-prime correlation.

## 5. The packed combined half-kernel is also null

The R143 combined weight on N=my does not break this particular tensor direction. Indeed the FULL (not truncated) signed subset-log measure of v in (1) is exactly

    Delta_v = 2( delta_(1-a)+delta_(1-b)+delta_(1-c)-3 delta_1 ).

Its support is strictly above one half, with fixed positive slack. Thus the convolution Delta_v * Delta_v' is supported at s+t>1. With the two equal-log endpoints, the combined N-subset normalized log height is (s+t)/2, and the entire convolution is outside its combined half cutoff. This proves exact ideal nullity for every combined midpoint-zero half kernel, including R143's F; antisymmetry is unnecessary for this finite-profile identity. Minor unequal log ratios within the actual microblocks have no effect on that strict support gap in the ideal formula.

On the actual lifted integer labels each axis has at most three factors in the perturbation. Its finite subset-log coordinates differ from the corresponding ideal combinations by O(Delta); the continuous midpoint-zero half extension is Lipschitz, so the perturbation's combined-kernel test differs from zero by O_b(alpha Delta M) after aggregating. Unlike the actual shift or the pure C*, the two artificial Cartesian couplings in (7) do not enforce coprime labels everywhere. This does not spoil the *difference* estimate: every prime in v_J's support exceeds x^.30 and there are at most three per integer. By (4) the total |v'_J|-weight on labels sharing such a prime p is O((|J|/p+1)/M_J). Hence the raw perturbation mass of all common-factor pairs is O(alpha(|J|x^(-.30)+1)) per block, power-small in total. The combined weight is bounded on these at most six-factor profiles. Thus the exact distinction between squarefree my and separately squarefree endpoints costs only a power-small error in the perturbation.

It follows that the very same two actual-eligibility/marginal-preserving couplings are indistinguishable from ONE ANOTHER in every such new packed half test too, at every prescribed fixed inverse-log precision. This does not assert an actual literal-shift upper or that either high coupling realizes the unknown actual numerical cut constraints. The separate R143 pure-model note computes the full combined main and mixed/higher budgets for C* without importing this eligibility construction.
