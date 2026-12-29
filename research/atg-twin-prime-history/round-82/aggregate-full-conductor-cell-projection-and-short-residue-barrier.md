# R82: aggregate full-conductor cell projection and the sparse reciprocal-residue barrier

R81 controlled safe Q-cell means at sub-half individual moduli and proved that the real high-e columns need not be captured by those coarse cells. We now work with the **full actual e-congruence cells**, even when e lies beyond the individual square-root AP range. In the original fixed-log allocation slack the ordinary additive large sieve plus the genuine prime/proxy low-denominator cancellation gives an aggregate small projection onto these full-conductor means. A second rough comparison controls the denominator on the actual rough row space. This pays neither the original h-profile covariance within these cells nor the sampling of particularly few reciprocal n classes in the extreme unbalanced geometry. We give the exact scale of this remaining restriction. The R79–81 arithmetic mixed reductions need not be reproved and are not applied to a new unsupported physical mask.

## 1. Actual signed rows, complete cells, and the aggregate additive sieve

Use the original parameter x, L=log x, H=log L, W0=exp(sqrt L), row dyad U of fixed polynomial height, and its actual complete original microcells C of fixed log-width L^-S1. Let the ambient row interval be a contiguous union of complete cells of length comparable to U, as in the full dyad. (If using a shorter interval, its length in the free residue classes must be checked separately.) Write I(m) for the true prime indicator, R_W(m)=1_(m W0rough), and in each cell c_C=#actual primes_C/#actual W0rough_C. Thus B(m)=c_C R_W(m), alpha=I-B are the original proxy and discrepancy, with ||alpha||^2~U/L up to fixed positive constants. V0=prod_(p<=W0)(1-1/p) comparable to L^-1/2. These are the same rows as R81, retaining both live true primes and negative proxy support.

Let the given actual e range be split, as necessary, into dyadic blocks e~E with

                          S=U/E=L^K,                              (1)

where K here can vary in a fixed bounded interval of log-power exponents. In original §05 E~U L^-K0 up to fixed powers L^Cs, so this is the original scale, not a redesign with polynomial k. The complete enlarged range of e (including any non-palette e admitted by the original nonnegative Cauchy majorant) is allowed in the upper estimates below. When necessary we restrict to its actual positive subfamily; the bounds then only improve. The local e-progression length is comparable to S. All sums below over e are within this dyadic block; repeated blocks only cost the original fixed logarithmic factors.

For a row function f of support in the actual interval define its additive transform fhat(t)=sum_m f(m) exp(2 pi i m t), and its residue sums f_{e,r}=sum_{m=r mod 2e}f(m). Exact additive Parseval and grouping reduced fractions give

  sum_(e~E) sum_(r mod2e) |f_{e,r}|^2
   = sum_(e~E) (1/(2e)) sum_(a mod2e)|fhat(a/(2e))|^2
   <= C sum_(q<=4E) (1/q) sum_(a mod q,(a,q)=1)|fhat(a/q)|^2.       (2)

For q=1 include the zero frequency. The coefficient bound follows because one reduced a/q occurs only when q divides 2e, and the sum of 1/(2e) over these e is O(1/q), including q comparable to E. On every dyadic q range Q, the ordinary additive large sieve for actual integer support of length O(U) bounds its contribution to (2) by O((U/Q+Q)||f||_2^2). (This is the usual inequality sum of squared exponential sums at distinct reduced fractions of denominator <=2Q, upper (U+O(Q^2)) sum of squared coefficients.) Hence for a chosen cutoff q0 the part q>=q0 is bounded by

                          C (U/q0+E)||f||_2^2.                    (3)

No unproved high-modulus distribution or multiplicative primitive-conductor orthogonality is being inserted. The estimate uses the genuinely repeated fractions with their correct harmonic weight.

For f=alpha choose q0=S. At every reduced denominator q<S (a fixed log power), all original alpha rows are units modulo q, since its prime factors are <=S<W0. The exact full-cell AP cancellation of R81 (1), applied with any desired fixed precision, gives

       |alphahat(a/q)| <= sum_(r unit mod q) |sum_(m=r mod q)alpha(m)|
                           <<_A U L^-A.

This also includes q=1, where the full-cell count discrepancy is zero. Summing the small q terms in (2) costs O(S U^2 L^-2A), negligible against E U/L by choosing A after the fixed original K. Using (3) for q>=S (U/S=E), we have the rigorous aggregate **full e residue sum bound**

          sum_(e~E) sum_(r mod 2e)|alpha_{e,r}|^2
                                << E U/L.                       (4)

This holds for the original polylog S with the original full-cell proxy, unlike a direct attempt to sum polynomial-height individual GRH character errors at fixed log slack. It does not assert arbitrary inverse-log smallness of each residue sum or equidistribution of the high e's selected reciprocal residues. In particular counting a small subset of residues as a fraction of (4) would be unjustified.

The analysis is exact on the given complete cells because their proxy ratio is exact; a discarded incomplete endpoint of one original cell is not automatically small enough at every requested fixed precision. If needed one pays the incomplete boundary as in R81 with the original choice of S1 after the required accuracy. In the following auxiliary sequences use the same original complete cells, not a newly normalized partition after looking at prime parents.

## 2. Aggregate genuine rough cell denominators and projection

For a further fixed log-power cutoff w=L^b, choose b large but with w<=S^delta0 for a sufficiently small fixed delta0>0 (for example choose a fixed sufficiently large K first in (1)). Let R_w=1_(P^-(m)>w) and V_w=prod_(p<=w)(1-1/p), comparable to 1/H when b fixed positive. On every original complete cell C define the exact count ratios

      lambda_C=# W0rough_C / # wrough_C,
      pi_C=# primes_C / # wrough_C,
      f_R(m)=R_W(m)-lambda_C R_w(m),
      f_P(m)=I(m)-pi_C R_w(m).

These are only analytic comparison sequences for cell-size estimates; they do not change alpha or the original physical prime proxy. All three indicators are on actual integers. On these full cells lambda_C comparable to V0/V_w, pi_C comparable to 1/(L V_w). Their squared norms satisfy

                    ||f_R||^2 << U V0,
                    ||f_P||^2 << U/L,                            (5)

by the same exact two nested-indicator count identity as for alpha. Each full-cell low-q projection for q<=w is an arbitrarily accurate relative cancellation: both rough cutoffs include all prime divisors of q, and ordinary rough AP counts are the actual full-cell rough counts divided by phi(q) with arbitrary-log relative error. This is proved by the same elementary inclusion-exclusion as R81 (1) with cutoff w or W0; the prime part is the same GRH AP count. Thus |fhat_R(a/q)|,|fhat_P(a/q)| <<_A U L^-A for all q<=w (also q=1). Applying (2)--(3) now with q0=w<=S to the two sequences proves

      sum_(e~E)sum_(r mod2e)|f_(R;e,r)|^2 << U^2 V0/w,
      sum_(e~E)sum_(r mod2e)|f_(P;e,r)|^2 << U^2/(w L).          (6)

The arbitrary-log low-q errors are paid by choosing accuracy before the fixed cutoff exponents. The nonprincipal high-q part uses only (3),(5), no distribution assumption for a real high conductor.

Consider a reduced class r mod2e. Its free integer interval length is comparable to S. Because w<=S^delta0 with fixed sufficiently small delta0, the ordinary upper/lower fundamental lemma in the free progression shows uniformly

         # wrough m in class r comparable to
                  S V_w prod_(p|2e,p<=w)(1-1/p)^(-1).            (7)

Indeed the reduced residue avoids all p|2e; other small primes each forbid one residue, and one can use a fixed positive power of S for the sieve level with ratio to w sufficiently large. The ordinary lattice remainder is then a fixed power smaller than S V_w, which itself is only reciprocal-logarithmic in this free interval scale. The union of full original microcells is a contiguous interval of length comparable to U, so the same progression estimate holds there, without requiring each original microcell separately to be long compared with S. The product correction in (7) is between 1 and O(H^C) (it is at most the complete reciprocal Mertens product up to w). It is 1+o(1) for the odd actual e part if its palette primes are >=L^20, up to the fixed factor 2 in the modulus. We keep the harmless H-power for the enlarged e ranges too.

Define genuine row counts in this reduced class N_{e,r}=sum R_W, P_{e,r}=sum I, and the just-defined auxiliary model counts N^w_{e,r}=sum lambda_C R_w, P^w_{e,r}=sum pi_C R_w, all on that interval. Formula (7) and the ordinary uniform cell ratios give

                  N^w_{e,r} >= c S V0,
                  P^w_{e,r} << S H^C/L.                          (8)

The coefficient ratios may vary from microcell to microcell, but their positive uniform lower/upper suffice for (8); we do not approximate them by one fixed value. Equation (6) is precisely the aggregate squared deviation of these actual counts from those auxiliary comparisons. Call a reduced class bad for its rough denominator if N_{e,r}<c S V0/2. The total number of such pairs (e,r) is at most

               J_bad << (U^2 V0/w)/(S^2 V0^2)
                       = E^2/(w V0).                            (9)

This is a count of actual bad classes, not an assumption that the rough factor of a particular high modulus is evenly distributed. Over these classes, (6),(8) and Cauchy give

       sum_bad P_{e,r} <= C J_bad S H^C/L
                              + sqrt(J_bad)*O(U/sqrt(wL))
          << (EU/L)[ H^C/(w V0)+ sqrt(L/V0)/w ].                 (10)

Similarly since each bad class has <c S V0/2 rough rows and B(m)<<1/(L V0),

                 sum_bad sum_(m in that class) B(m)^2
                        << (EU/L)/(w L V0^2).                   (11)

Now let P_e be the Euclidean projector onto the indicators of all nonempty **reduced, actual W0rough residue classes modulo 2e**, on the actual row interval. It acts in the original W0rough row space, taking zero on nonunit rows. Its squared projected discrepancy is exactly sum_{r reduced,N>0}|alpha_{e,r}|^2/N_{e,r}. In good classes use (4) and the lower c S V0/2. In bad classes Cauchy bounds that quotient by the sum of |alpha|^2 *in the same actual class*, which is <=P_{e,r}+sum B^2 since alpha=I-B with I,B nonnegative. Combining (10)--(11) yields the aggregate projector theorem

   sum_(e~E)||P_e alpha||^2
       << (EU/L) [ 1/(S V0) + H^C/(w V0) + sqrt(L/V0)/w
                                  + 1/(w L V0^2) ].             (12)

As V0~L^-1/2, this is arbitrarily small relative to E||alpha||^2 when w=L^b and the original S=L^K are chosen sufficiently large in the indicated order (explicit formula (12) is valid for the fixed exponents satisfying the sieve margin). In particular no new high-conductor AP claim is needed to make full e-class **aggregate** means small at fixed-log slack, even though individual e near U/S are far above sqrt U. There is no stronger residue-congruence sparsity between these full e classes and the actual columns: the cells already encode the true full e congruence. The remaining sparsity is of actual h coefficients inside them. The theorem is an average over e, not an individual P_e bound from (12), nor an average just over the actual n reciprocals. The latter distinction is decisive below.

This log-slack argument is separate from the possible power-slack physical allocation S=x^epsilon. In that variant one can alternatively use the actual polynomial-height nonprincipal character bounds of R78 on prime and rough indicators for each e. Subtract the exact unit-cell mean by replacing c_C, purely for that comparison, with #prime_(C units mod2e)/#rough_(C units mod2e); this differs pointwise relatively arbitrarily inverse log by removing only primes dividing 2e above W0 (and the exact prime unit exceptions). Character orthogonality then gives variance U x^delta for any fixed delta>0 across individual e classes, and the same bad-denominator calculation with polynomial free length S gives an individual small projection. It would be invalid to use that power-error bound at original fixed-log S instead of (2)--(12). Conversely the original R81 arithmetic shifted mixed-term removal uses a fixed-log shift range and is not imported without proof into a power-S redesign with polynomial k.

## 3. The same actual column mean energy and missing reciprocal-class selection

Keep the original physical +3 column indexed by e,n, with actual row support mn=2eh+3 and the true h-slot coefficient and retained positive masks/phases, and any original column scalars. All eventual m,n in a nonempty column satisfy (m,2e)=(n,2e)=1 (odd row factors, six-unit e, and the actual equation), hence are precisely in the one possible row class

                         r_e(n)=3 n^-1 mod 2e.                    (13)

This congruence is valid on the original physical positive norm, including its Cauchy enlargement in e. Some possible integer e are not original slot products after enlargement; the sieve bound above applies to all such e, while the actual column coefficient is still the genuine h-profile. We do not put a new factorability requirement on it. If one retains an extra d mask or scales a column, its row support is a subset of this class and the following inequalities remain valid for that same column.

For a true column w_c in this row space define its full e-class-mean part P_e w_c, and the literal remaining column (I-P_e)w_c. Since the projection is on the actual reduced rough class containing the entire support of w_c,

     |<alpha,P_e w_c>| <= |alpha_{e,r_e(n)}| max_m |w_c(m)|.       (14)

The mean in (14) is the actual mean of the real column over the full rough class; we have not replaced the h-coefficient by an independent distribution. It includes its sparsity. This simple inequality avoids charging a set of tiny residue cells separately in the mean energy estimate. All retained arbitrary phases have modulus one and positive cutoff upper bounds are harmless.

For the original physical norm with the unscaled full h coefficients, their nonzero support has only O(H) ordinary prime slots (the actual labelled ordinary slots of §04). The original bound |a_h(h)|<=L^C tau(h_*) is therefore L^O(1) on that genuine support, since Omega(h_*)=O(H) and tau(h_*)<=2^Omega(h_*). This uses the *actual* all-slot coefficient bound, not a uniform L^C estimate for tau(n) on arbitrary integers. The actual group weights and marked residual coefficients are already in that original bound. Thus (14) costs at most a fixed log power times |alpha_{e,r}|, including the analogous positive bounded masks used earlier. For n in its actual dyadic V range the multiplicity of the same residue r_e(n) is at most O(1+V/E), since inversion is injective on unit n mod2e; this holds even after dropping the condition that n is prime. Consequently (4) proves for the original unscaled physical norm

    sum_(e~E,n actual) |<alpha,P_e w_(e,n)>|^2
                     << L^C (1+V/E) E U/L
                     << U(E+V)L^C.                              (15)

If one uses the earlier natural weighted-column normalization or multiple actual d subcolumns, keep them exactly: write |w_c(m)|<=L^C omega_c with its genuine nonnegative column scalar omega_c (or the actual indicated maximum). Then the corresponding equally rigorous estimate is

   sum_(columns c) |<alpha,P_e w_c>|^2
    <= L^C sum_(e~E) [ max_r sum_(d,n with r_e(n)=r) omega_c^2 ]
                                   sum_r |alpha_{e,r}|^2.         (16)

Thus any use of the weighted harmonic branch normalization must bound this actual scalar multiplicity at the required scale; it is not silently set equal to one. Equation (15) is the original exact unweighted e,n Cauchy sector for which the log-power coefficient bound is already available.

For orientation compare (15) with the bare physical inner scale x S=UV S, since a typical column has length at most O(S) and there are O(EV) original columns. The signed mean-energy upper has relative bound

                     L^C [ U/(V S^2)+1/S ].                     (17)

The actual positive harmonic proxy energy can have further polylog factors; none changes the key power ratio. In a balanced or sufficiently near-balanced dyad with U/V at most the permitted log powers (or in a separate power-slack allocation with S^2 larger than U/V by a fixed power), this is a genuine small mean term after choosing the already allowed slack to pay the fixed logs. For an extreme unbalanced dyad U/V=x^c and S fixed log-power, the first term in (17) does not give a saving. This is not a failure of the exact local projection estimate (12). The high e range has about E possible reduced residue classes but only the actual reciprocal n range of cardinality about V is sampled at each e. The full average (4),(12) cannot be converted to a V/E factor merely by counting these classes. The small-class selection is an arithmetic issue for the true physical rows, not a request for a sharper bound on arbitrary independent test vectors.

The mean/centered split w_c=P_e w_c+(I-P_e)w_c retains the same full h-profile in the original physical column. Unlike the coarse Q/e support obstruction in R81, no congruence-support loss is necessary at this full e resolution. But the centered coefficients within the exact progression can vary as the actual remaining h product on the progression, and are not determined by its residue mean. If (15) or its same-weight version (16) is small at the appropriate natural positive energy, triangle/Cauchy transfers the original squared norm to the centered-column squared norm with the corresponding small cross error. This never makes the centered weights into a new prime proxy. In particular it does not establish a signed correlation of two actual live prime indicators with those nonperiodic coefficients.

## 4. Precise improvement target for local higher moments and reciprocal selection

In the difficult high e and small n sector V<E, define the genuine full-progression signed local moment

              M_{2t}(e)=sum_(r reduced mod2e)|alpha_{e,r}|^(2t),

for fixed t>=2, using the same alpha with complete full cells. An example of a genuinely new input that would improve the mean threshold is an actual bound, uniformly in the retained e's,

                  M_{2t}(e) << e (S/L)^t L^C.                    (18)

The expression models centered count fluctuations in each progression, not the raw positive prime count. We do not assert (18) from GRH/discrepancy or from the unsigned fixed-dimensional sieve. Indeed the expansion of M_{2t} contains genuine multiple live correlations of the prime/proxy pattern in the same arithmetic progression. The signed cancellations of the leading positive prime-count powers are exactly what such an upper would require. The elementary large-sieve bound (4) supplies its aggregate t=1 counterpart, at the right order, but provides no such fourth or higher moment for the high e's.

If (18) were proved, Holder on the **actual** r_e(n) distinct selection gives

     sum_(n actual)|alpha_{e,r_e(n)}|^2
                <= V^(1-1/t) M_{2t}(e)^(1/t)
                << V^(1-1/t) e^(1/t) (S/L) L^C.

After summing e and comparing with the genuine x S inner scale of (17), the mean energy ratio becomes, up to fixed logs,

                      (U/V)^(1/t) / S^(1+1/t).                  (19)

Thus a fourth centered local moment would move the square threshold S^2≫U/V in (17) to S^3≫U/V, and a 2t-th moment to S^(t+1)≫U/V, within their valid fixed orders. In the original fixed-log S and fixed-power imbalance even arbitrary separately fixed t would still not yield the latter inequality; one would need a differently localized reciprocal-residue estimate or truly growing-order uniform information. This is a precise limitation of such a moment strategy, not a conditional proof of (18). It illustrates why fixed-order all-class rank or variance inputs alone do not give the required signed sparse-row comparison.

The R81 arithmetic exact opposite-rough gap removal is on its stated unbalanced mixed live/prime-proxy raw sector, with all actual slot weights and fixed-log shifts. On that already covered sector the mixed corrections can continue to be removed in the original expansion; nothing here requires reproving them. The projection calculation above instead isolates a physical full-column mean and the selective averaging barrier which remains for its genuine live component. It does not apply the mixed comparison to arbitrary newly centered h-weights, nor claim that a new dictionary projection commutes with the older class compression. Before using such a compression the original column split must be tracked; no cancellation is inferred by replacing its support with an artificial whole cell. In particular the live/live centered covariance with the full actual h-profile, and the needed true signed adjacent-prime comparison, remain independent unresolved inputs. The new aggregate projection and scale (17) pay some of the real mean structure at high e, but yield no new twin-prime lower.
