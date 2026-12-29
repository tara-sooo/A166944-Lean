# R82: few-band omission on real terminal spines, and the warm signed Laplace comparison

Paper continuation of R66, R80--81. We use the exact real prime-history and the same actual marker populations, the R61--63 finite-root high-terminal upper, the R66 moving fourth moment and actual single-leaf comparison, standard fixed-dimensional upper sieves, external Dirichlet GRH and Hughes Theorem 36/Lemma 14. The main new argument pays insufficient marker coverage **conditional on a real high terminal in a nonterminal tree**, through the entire path; it is not a bound for arbitrary omitted low-factor classes. As a result the original zero-marker terminal atom can be separated from the accurately comparable marked pressure at substantially warmer temperatures. A different direct expansion also compares the full ordinary prime/integer pressures with an explicit first-moment term. No independent positive signed terminal supply is assumed or proved.

Write X large, L=log X, H=log L. Use P_X and A_X of R66 with uniform probability. For genuine prime p>3, e(p)=+1 or -1 is its residue sign modulo 6 and D(p)=p-2e(p). At a terminal p the tree stops; otherwise it contains all literal prime factor occurrences of D(p). The six-unit integer forest has all its prime factor occurrences as roots. Let E be the actual terminal primes, t_X=|E intersect P_X|/|P_X|. Let W be the fixed nonnegative additive observable of R66 with positive slope c_W, bounded values on terminals, logarithmic pointwise bound and bounded local nonterminal shift error.

Fix a band parameter C_b>=2 and 0<theta<1/2, and the admissible Hughes low start w_1=H^3. Define w_{i+1}=8C_b w_i and keep all bands P_i={q prime: exp(w_i)<q<=exp(C_b w_i)} with C_b w_i<=L^theta. Thus the number J_* of bands is (theta H-3 log H)/log(8C_b)+O(1). Put

    v(n)=#{i: n has a prime factor in P_i},
    B_K(n)=1_{v(n)<K},
    d_b=theta log C_b/log(8C_b).                            (1)

K is any separately fixed positive integer; later take the K0 required by Hughes at a chosen fixed precision. Every band prime precedes all primes of fixed positive logarithmic height fraction. On integers the relevant B_K will be applied to the actual integer itself, and on prime roots to its actual D(p), never to an artificial independent set of factors.

## 1. The ordinary omission upper

The elementary unweighted omission bounds are

    E_P B_K(D(p)) <= L^(-d_b+o(1)),
    E_A B_K(n)    <= L^(-d_b+o(1)),                          (2)

for each fixed choice of the parameters. More precisely the multiplicative constant may contain a fixed power of H. To prove this, for each subset of fewer than K bands omit all the other bands. Their ordinary prime reciprocal sum is J_* log C_b+O_K(1), by prime Mertens and the summable error O(1/w_i). The Euler avoidance product over them, with either divisibility probabilities 1/q or the shifted-prime probabilities 1/(q-1), is L^(-d_b+o(1)); their difference in log products is exponentially small in H^3. The number of subsets is O_K((1+H)^K). For a rigorous upper use even Bonferroni of degree a sufficiently large fixed multiple of H, with gap O(L^(-A)) for any chosen fixed A. Each composite pin is at most exp(O(H L^theta))=X^o(1), as is the number of pins. The interval integer rounding sums are negligible on A. On the two true-prime residue signs the pins specify reduced classes of modulus 6d, where the relative main is exactly 1/phi(d); the total GRH absolute prime-count error is X^(1/2+o(1)), also negligible. This verifies (2) even though the fixed K may be large.

We will need a local ordinary variant. Fix 0<alpha<min(theta,1/2), and restrict to the initial bands with C_b w_i<=L^(alpha/2). Their omission product has exponent (alpha/2)log C_b/log(8C_b)>0. For B>=exp(L^alpha), use exactly the above ordinary Bonferroni sieve on the interval [B,2B], with pins and their count exp(O(H L^(alpha/2)))=B^o(1). Thus for some fixed rho>0, uniformly for these B,

    #{B<=b<2B: v(b)<K} << B L^(-rho).                      (3)

It is enough to use just those initial bands when testing few-band occupancy. No statement of equidistribution on a short multiplier interval is being used; [B,2B] is a containing dyad.

## 2. Few bands in a real high-terminal spine

Fix any 0<a<1. We prove some fixed power saving delta_a>0 such that

    P_X{p nonterminal, v(D(p))<K,
                      some actual terminal leaf t>X^a}
           << L^(-1-delta_a),                              (4)
    A_X{v(n)<K, some actual terminal leaf t>X^a}
           << L^(-1-delta_a).                              (5)

In (5) prime factor roots that are themselves terminals are part of the actual integer forest. In (4) the originating prime terminal roots are explicitly excluded. The restriction on the actual leaf has polynomial height, not merely a tail of a randomly chosen path.

### 2a. The true child set and an ordinary fixed-moment prime-form upper

Let R_Q be the actual primes q in a containing fixed-ratio interval of scale Q which have a terminal leaf t>X^a. For all contributing Q in [X^a/O(1),O(X)] we have

    #R_Q <<_a Q/L^2.                                       (6)

Indeed R63 (4), or the summed R62 local law with its top-collar upper as in R66 (7),(12), gives E_q literal N_{>X^a}(q) <<1/L uniformly for these polynomial log-height ratios. One can use the paired cutoff X^a-2 for an upper. The bound covers Q very close to the cutoff: above it the terminal-root upper is O(1/L), and the collar estimate is retained. Convert to the uniform prime count by the bounded density factor and PNT. Thus (6) is an actual rare child set; no lower or independence of its elements is assumed.

Any genuine path from p to such a leaf has a sequence of genuine prime ancestors, with

    p_i=b_i p_(i+1)+2 e_i,    b_i>=5,    e_i in {+1,-1},

whenever it traverses a nonterminal edge. This follows because the shifted predecessor is composite and a six-unit prime factor has a six-unit complementary product at least 5. Along a selected path all subsequent labels are at least X^a. There may be more than one eligible path; overcounting all such paths in the upper estimates below is harmless. In particular we do not require a unique largest child when a<1/2.

For a fixed short prefix of k edges, let B_* be its product of cofactors. All its cofactors will be <=L^C, with C a fixed large constant chosen below. For the next long cofactor b in [B,2B], let F(q) count the allowed b for which all k+1 successive ancestor forms starting from p_k=bq+2e_k and traveling up that prefix are prime in their actual ranges. For this upper we may ignore any additional sign or range restrictions. A contributing q lies in an interval with Q comparable to X/(B_* B), and Q>=X^a/O(1); it can be placed in finitely many ratio-two dyads. The forms, as functions of q, have positive linear coefficients. Their respective normalized intercepts are c_i/b with fixed nonzero distinct rational c_i, i=0,...,k. To verify distinctness, compose the signed equations of any nonempty portion of the prefix: the constant is a sum of signed shifts times products of multipliers, with the largest term exceeding the sum of all smaller ones since every multiplier is at least 5. Hence the constant is nonzero. The actual q form with intercept zero is distinct. Across two different long b or b', a normalized intercept collision can occur only when b'=(c_j/c_i)b for one of finitely many ratios. Color the integer b graph with O((k+1)^2+1) colors; within any color no such collision occurs between distinct b. This uses no probabilistic selection of a multiplier.

Fix a positive integer r. Suppose the allowed b set has cardinality at most M_B and M_B>=L^(k+1) (M_B is an upper, not a lower on the actual set). Expanding the r-th power on a color, a tuple with j distinct b tests q together with j(k+1) pairwise nonproportional true prime forms. The elementary fixed-dimensional upper sieve, uniformly for these genuine forms on the Q-long q interval, is

    <<_{a,k,r} Q H^C1 / L^(1+j(k+1)).

Here all coefficient and nonzero determinant heights are polynomial in X, all tested actual values are polynomially large, and the exceptional-prime inflation is at worst a fixed power of loglog X. This follows by the usual positive fixed-dimensional Selberg upper on a small fixed power of Q: away from primes dividing coefficients or pair determinants one has the full distinct-root density, and omitting the exceptional primes costs at most a product of (1+O_{k,r}(1/ell)), bounded by H^C1 using the elementary maximal order of the reciprocal-totient product. The rounding error at that fixed sieve level is power-small uniformly in the forms. No lower-bound prime-pair input occurs. When a local form is identically zero modulo a small prime, either there are no admissible genuinely large prime values or that local test may simply be omitted for this upper. This is the same fixed-form upper used in R62/R66.

Summing over the at most O_r(M_B^j) b-tuples, the largest j=r term dominates by M_B>=L^(k+1). Summing colors by the finite positive power inequality proves

    sum_{q prime} F(q)^r
       << Q M_B^r H^C2/L^(1+r(k+1)).                       (7)

Consequently Hölder with the actual rare label count (6) gives

    sum_{q in R_Q} F(q)
          << Q M_B H^C2 / L^(k+3-1/r).

Normalize by |P_X| comparable to X/L. The root probability contribution for this fixed prefix and this long b dyad is at most

    H^C3/(B_*) * (M_B/B) * L^(-k-2+1/r).                 (8)

This proof is uniform even for the restricted actual b subsets below, since the omission bound is used only to bound their cardinality. For moderate or small B the diagonal terms in (7) are the reason for keeping a separate short-prefix treatment.

### 2b. Covering every possible first long cofactor

Choose r so large that 1/r<min(rho/2,(1-alpha)/2), and a fixed prefix cutoff k0>=3. Choose C>k0+4 so that every long b>=L^C has the margin needed in (7) with M_B=B. For the exponentially larger restricted b dyads we may use M_B=B L^(-rho) times a harmless fixed constant, which still satisfies that margin.

First suppose the first edge of a selected path to a high terminal has b>=L^C, so k=0. Its actual child q>=X^a is outside all marker bands. Thus v(D(p))=v(b), including if another occurrence of that same high q were in the cofactor: every such q is outside the bands. If b<=exp(L^alpha), use the unrestricted M_B=B in (8). There are O(L^alpha) contributing b dyads, so their sum is O(H^C3 L^(-2+1/r+alpha))=O(L^(-1-delta)) with a fixed delta>0. If b>=exp(L^alpha), use (3) and M_B=B L^(-rho) in (8). There are O(L) dyads, and their sum is O(H^C3 L^(-1+1/r-rho))=O(L^(-1-delta')).

Next suppose the chosen path first has k>=1 short cofactors b_i<=L^C and then a long one before reaching its terminal, with k<k0. Ignore the omission constraint on these paths. Use M_B=B in (8); sum over O(L) b dyads and all fixed prefixes of length k, with their at most 2^(k+1) sign choices. The sum of 1/B_* over the permitted prefixes is at most (C' H)^k by the simple integer harmonic bound. The resulting probability is

    O(H^C4 L^(-k-1+1/r))=O(L^(-1-delta'')).

This bounds all long exits before the prefix cutoff, even if their first cofactor is too small to host any band prime.

If a path reaches its genuine high terminal after 1<=j<k0 short edges, fix the short cofactors and signs and count the j+2 actual prime forms in the terminal t: all ancestors, t itself, and its actual prime partner t+/-2. The ancestors have distinct normalized intercepts of magnitude at most 1/2 by the same affine growth argument; the partner intercept +/-2 is distinct. For each fixed tuple the q-scale is X/B_* with B_*<=L^(C k0). The fixed-form upper, harmonic sum over tuples and root normalization give O(H^C5 L^(-j-1))=O(L^(-1-delta''')). If the path has at least k0 initial short edges without a terminal, ignore all later continuation and test just the k0+1 actual prime forms; the same proof gives O(H^C6 L^(-k0)). One can include a terminal at exactly the cutoff in this last upper. All signs, including the partner sign, cost only fixed finite factors.

Every genuine path from a nonterminal p to a terminal leaf above X^a falls into one of these alternatives. Counting the paths only increases the bound for root existence. This proves (4), with a fixed positive exponent from the minimum of the finitely many savings. The argument does not truncate away unknown deeper terminal paths; after the short-prefix cutoff every continuation is overcounted.

For the integer forest, write n=bq with q a genuine prime factor whose tree contains the selected high terminal. Again q is outside all bands, so v(n)=v(b). Use (6) and sum ordinary b counts on the containing b dyads, normalizing now by |A_X| comparable to X. For B<=exp(L^alpha) the contribution per dyad is O(L^-2) by unrestricted b counting, including b=1; for larger B it is O(L^(-2-rho)) by (3). Summing O(L^alpha) and O(L) dyads respectively proves (5), with no parent-prime approximation. This proof also covers extra copies of q or t: the existence count simply overcounts them.

## 3. An original zero-marker atom at warm temperature and the accurately matched marked complement

Take lambda=bH/L, b>0 fixed. Suppose

    b c_W + d_b > 1.                                      (9)

Choose a small fixed a>0 so that b c_W(1-a)+d_b>1. For all sufficiently large X, use the R66 good event of its single high-leaf law with U=L^(1-gamma), and the fixed tolerance L^(-zeta). Its bad probability is O(L^(-1-delta0)) on both populations. On the good event, if there is no terminal leaf above X^a, then

    W(n)/(c_W L) >= 1-a-O(L^(-zeta)).

Indeed the unique leaf above exp(U), if it exists, has log fraction at most a. Now apply (2) to the original few-band event and this deterministic bound on the raw nonnegative weight. Their product bounds the total contribution of these rows by L^(-b c_W(1-a)-d_b+o(1)), which is power-small beyond 1/L by (9). On the remaining high-terminal rows the actual nonterminal/ordinary omission bounds (4),(5) give the same type of saving directly. Prime terminal roots all have v(D(p))=0, since their prime shifted neighbors are polynomially large; their actual raw weight is 1+O(H/L) by bounded W(t). We have proved

    E_P[e^(-lambda W(p)) B_K(D(p))]
                     =t_X+O(L^(-1-delta)),
    E_A[e^(-lambda W(n)) B_K(n)]
                     =    O(L^(-1-delta)).                  (10)

The constants depend on fixed b and the band/observable choices, not on actual terminal supply. In particular the same formulas hold with B_K replaced by 1_{v=0}; each genuine terminal belongs to that sector and its other rows are a subset of the displayed upper. All intermediate small positive band-count sectors therefore have power-small weighted mass, not just the aggregate of low marker counts. By taking theta close to 1/2 from below and C_b sufficiently large, d_b approaches 1/2 from below. Thus (9) is possible for every fixed b with b c_W>1/2. This is an actual low-marker atom at a temperature at which the total ordinary central pressure can be much larger than 1/L.

There is also an exact comparison against the explicit Cramér shifted-predecessor model on the full raw weight, including the accurately matched high-marker component. Define e(n)=+/-1 for six-unit integer n as for primes, and put

    Z_C(lambda)=1/|P_X| sum_{X<n<=2X,(n,6)=1}
               Lambda_w(n)/log n * exp[-lambda W(n-2e(n))],

where w=L^B is the Hughes model with fixed sufficiently large B. This is the finite actual integer model with the real additive predecessor cost, not an independent prime-history approximation.

For the part v(N)>=K, N=n-2e(n), choose K=K0 from Hughes Theorem 36 at sufficiently large fixed accuracy. Its Lemma 14 gives the exact partition on the first K marked bands by T and the coefficient rho_T(h) on h. On rows with no repeated band prime, the completely multiplicative f(N)=exp(-lambda W(N)) carries through exactly:

    f(N) 1_{v(N)>=K}
       =sum_{|T|=K} sum_{a h=N,a in A_T} f(a) f(h) rho_T(h).

Here f<=1 and 0<=rho_T<=1. On repeated-band-factor rows the same weighted decomposition is bounded and its error is at most a constant (each occupied T must be the first K, and the divisor weights sum to at most one by Lemma 14). The total exceptional shifted integers are O(X exp(-H^3)) by ordinary prime-square multiples, negligible even after the fixed-log Cramér or true prime weights and normalization.

For each T apply Theorem 36's absolute cofactor estimate to the bounded multiplicative coefficient f(a), with the sign modulus 3 detected by its character and h restricted to six-units, as in R80. Insert the reciprocal log by the exact integral of a^(-t) h^(-t) used there. Uniformly on the present all-band supports a<=exp(O_K(L^theta))=X^o(1), so h>=X^(1-o(1)), and integration of the absolute discrepancy costs O(1/L). The replacement log(ah) by log(ah+2e) costs an exponentially small relative error. Prime powers and the O(H^K) choices of T are negligible after the chosen arbitrary fixed accuracy. This gives the arbitrary-log normalized comparison for the marked component between true prime predecessor weights and Z_C.

For W with exact high nonterminal additivity, such as F_23, the true prime weight in the marked component is already the actual W(p). For the stated general W with bounded shift defect, the replacement costs at most O(lambda) times the entire raw prime pressure. This is power-small beyond 1/L for each fixed b>0, because the R66 good-event estimate at high leaf cutoff X^(1/2) gives Z_P<=O(L^(-bc_W/2)+L^-1)+a power-small error. The predecessor pressure differs by a factor 1+O(lambda) since the shift defect is bounded. Thus this replacement is legitimate at the precision of (10).

For the omitted component of Z_C use (10) on A: shifting to N by the two fixed signs changes only the exact six-unit classes and O(1) boundary rows; the Cramér weight is at most O(H) and |P_X| comparable to X/L. Hence its weighted contribution is O(H) times the ordinary omitted bound, still power-small beyond 1/L. Combining the accurately matched marked component and (10) proves, for every fixed b with b c_W>1/2 after the above choices,

    E_P exp(-b H W(p)/L)-Z_C(bH/L)
                      =t_X+O(L^(-1-delta)).                 (11)

There is no equality of the Cramér model and uniform A pressure asserted in this step. This result uses the marker counts to calibrate a potentially much larger central term on the accurately matched component and then isolate the original zero-marker atom with an arithmetic conditional-spine upper. It requires neither analytic continuation from high powers of a marker fugacity to its zero value, nor inference of a zero coefficient from missing low moments. Those manoeuvres would not justify (10).

## 4. A direct warm full-population comparison with the actual centered mean retained

There is an independent direct expansion using the same real single-jump law. This clarifies the signed precision on the original two populations even when a marker partition is not used. Let b>0 be any separately fixed number, lambda=bH/L, and choose the R66 fixed gamma>0 sufficiently small in terms of b c_W. Put U=L^(1-gamma), use its moving compensated G_U and slope a_U=c_W/(1-b_U), where b_U=O(U^-1). Let

    C_X(bH)=L sum_{t in E, X^(1/2)<t<=X}
                       exp[-b c_W H(1-log t/L)]/(t log t).

For z=P_X or A_X there is a fixed delta_b>0 such that

    Z_z(lambda)
      = L^(-b c_W) [1-lambda (E_z G_U+(a_U-c_W)L)]
           + C_X(bH) + 1_{z=P_X} t_X + O(L^(-1-delta_b)).
                                                                    (12)

The displayed centered mean is that of the same actual population and same moving compensation; it has not been silently put equal to zero. In particular the original signed readout has the exact mean calibration

    Z_P-Z_A + lambda L^(-b c_W)(E_P G_U-E_A G_U)
                      = t_X+O(L^(-1-delta_b))              (13)

for every fixed b>0. This comparison retains a known potential nuisance term rather than claiming it is automatically small at all temperatures.

Here are the estimates. On the R66 good event with no high literal leaf above the paired cutoff exp(U), set Delta=W(n)-c_W L. Then B_U(n)=0 and

    Delta=G_U+(a_U-c_W)L+a_U(log n-L),   |Delta|=O(L^(1-zeta)).

So lambda |Delta|=o(1) on this entire event. Expand exp(-lambda W)=L^(-bc_W)(1-lambda Delta+O(lambda^2 Delta^2)), with its genuine Taylor bound. R66 (2) gives E_P |G_U|^2<<_eta L^(1+eta) for every fixed eta>0; the same integer bound follows by the positive distinct-divisor expansion, the harmonic bounds sum |G_U(q)|^2/q << L^(1+eta) and sum |G_U(q)|/q << L^((1+eta)/2), and the convergent repeated-prime-power contribution as in R66. Hence the summed quadratic error is

    << L^(-bc_W) lambda^2 (L^(1+eta)+L^(2gamma)+1)
       =O(L^(-1-delta_b))

on choosing eta>0 small relative to b c_W and shrinking gamma.

The entire high-leaf population has probability O(L/U^2)=O(L^(-1+2gamma)) on both populations, by the actual terminal law and its additive integer counterpart (R66 (7), (10)). The exception probability of the good event is O(L^(-1-delta0)). Omitting these rows changes the central baseline by O(L^(-bc_W-1+2gamma)). To restore the centered linear moment, retain the **actual** moving fourth moment of R66 (1): by Hölder the omitted high-leaf part of |G_U| has expectation at most

    (L U^2)^(1/4) (L/U^2)^(3/4) = L/U = L^gamma.

The omitted bad rows can instead use the uniform log pointwise bound, costing O(L^-delta0), or the same fourth estimate. The deterministic (a_U-c_W)L=O(L^gamma) and the bounded log dyad difference introduce only O(L^gamma+1) further error when allowing all rows in the linear term. Multiplied by lambda L^(-bc_W) this is power-small beyond 1/L. Thus the no-high-leaf good contribution is precisely the central term of (12) at the asserted error.

On the good event with a high leaf t of log fraction at most 1/2, the raw weight is O(L^(-bc_W/2)), times a probability O(L^(-1+2gamma)); choose gamma<bc_W/8. This is also power-small beyond 1/L. If its fraction exceeds 1/2, the R66 actual terminal-leaf law and its weight quadrature apply to the mark exp[-bc_W H(1-log t/L)] of Lipschitz norm O(H), with perturbation cost O(H L^(-zeta)/L). This gives the identical common C_X(bH) in the two populations; the prime-root terminal term is t_X+O(H/L^2). Bad rows and the multiple-leaf correction have the original R66 power-saving errors since the weight is <=1. These arguments prove (12).

If b c_W>1/2, the mean term in (12) is itself power-small beyond 1/L by the same second-moment bound and a_U-c_W=O(1/U), on choosing eta small relative to b c_W-1/2. Then (12) simplifies to

    Z_P = L^(-bc_W)+C_X(bH)+t_X+O(L^(-1-delta_b)),
    Z_A = L^(-bc_W)+C_X(bH)+    O(L^(-1-delta_b)),           (14)
    Z_P-Z_A=t_X+O(L^(-1-delta_b)).

For the specific R56/R60 pair F_23,B_U, its already proved uniform centered mean estimate E_z G_U=O(L^(1/2-delta_1)) on both populations (terminal-penalty-joint-law-and-signed-transfer.md, Section 1), with fixed delta_1>0, allows the threshold b c_W>1/2-delta_1 after shrinking gamma. The same strengthened threshold applies to any other W for which that uniform moving centered mean bound is established. Equation (13) itself only uses the moments proved above and retains the mean even at smaller b. We do not assert an uncanceled difference of the means smaller than its supplied bound.

Thus these are actual comparisons at warmer temperatures than R66 Section 7 / R80 large-b pressure; for b c_W between 1/2 and 1 the central pressure L^(-bc_W) remains larger than the natural terminal probability but is canceled or calibrated explicitly. The common term still involves only genuine terminal labels and is O(1/(L H)) by the upper sieve. Neither (11) nor (13),(14) provides an independent positive signed excess. In particular the finite-terminal alternative has no contradiction with any of these strict comparison errors, and an arbitrary fixed moment or an already supplied marked cohort cannot be turned into a positive new terminal without a further input.
