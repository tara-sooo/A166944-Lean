# R76: power-precision exact rare mark law in individual sub-half GRH progressions

R75 transfers arbitrary events of the exact low-height marked set at inverse-log precision. This note obtains a stronger relative theorem specifically in the strict *individual* GRH progression range. It treats exact growing marked sets with subpower rarity, including weighted signed tests on the same actual parents, and gives a sharply specified extra deep negative source on any supplied sub-half rare modulus family. The low product and the remaining literal cofactor both retain their actual arithmetic meanings. This is not an extrapolation of the above-half fixed-log Pascadi or Hughes discrepancy, and it gives no new twin endpoint.

## 1. Strict sub-half genuine rough populations and a power absolute error

Write L=log X, H=log L. Fix theta,kappa>0 with

                       theta+kappa<1/2,
                 g=1/2-theta-kappa>0.                     (1)

Use arbitrary nonnegative weights w_d on actual six-unit d<=X^theta, with d/phi(d)<=D0, not all zero. They may already encode a power-sparse or deeper rare source, and no absolute lower on their sum is imposed. Take a fixed B>1 and Y=L^B. The actual incidences have

       X<p<=2X, p prime, p=epsilon mod6,
       p=d b+2epsilon, epsilon in {-1,1}, P^-(b)>Y.

Fix one sign, or include both with their original weights. A fixed extra six-unit a0 can be absorbed in d by decreasing the fixed margin in (1) slightly. There is no later parent-dependent selection in the population for the equality below. Denote its true weighted mass by N and normalized law by P. The known Dirichlet GRH input is exactly the one of R74 lead and R75; we use its uniform prime AP estimate with square-root error times a fixed log power and the same ordinary main logarithmic integral.

Let U satisfy A H<=U<=H^C0 for a fixed A>B (and a fixed C0, e.g. 3); constants A,C0 are allowed but do not grow. Select any subset J of the actual primes in (Y,e^U]. All q in J are fixed by a genuine label table before selecting the parent. Put

        p_q=1/(q-1), Lambda=sum_(q in J)p_q,
        M(b)={q in J:q|b};

then Lambda<=log(U/log Y)+O(1)=O(log H). Let I denote the independent random subset of J with inclusion probabilities p_q, and write p_h=prod_(q|h)p_q on squarefree h from J. Define integers k,j with j positive even,

       k=floor(alpha L/U), j=2 floor(beta L/(2U)),
       alpha,beta>0 fixed, alpha+beta<kappa.              (2)

For all h with <=k+j factors from J the product lies below X^kappa; furthermore k+j=O(L/H)=o(L). We prove a uniform comparison for every coefficient family supported on these h with |c_h|<=exp(o(L)) (uniform o(L) on the family):

   E_P sum_(h|b)c_h = sum_h c_h p_h
       + O( delta_L sum_h |c_h| p_h + X^(-g+o(1)) ),      (3)

where delta_L H^D->0 for every fixed D. The last error is exponentially small in L; its o(1) absorbs the given subexponential coefficient bound. All original w_d are retained. In particular no minimum inverse-logarithmic density of the d-family is needed.

Proof: for one fixed d and h, h|b and a small squarefree e|b with all its primes <=Y give the genuine reduced progression p=2epsilon mod dhe with the fixed sign mod6. Use two consecutive ordinary Bonferroni sums of orders near H^2 to enforce that b is Yrough. The maximal e, total number of e tested, and absolute coefficient masses in this calculation are exp(O(H^2 log Y))=exp(O_B(H^3))=X^o(1). The main local ratio for e is phi(d)/phi(de), since e and h are disjoint. Write

       V_d(Y)=prod_(5<=ell<=Y)(1-g_d(ell)),
       g_d(ell)=1/ell if ell|d, 1/(ell-1) otherwise.

Its size is uniformly comparable to 1/log Y (the ratio of local products to ordinary Mertens is a uniformly bounded positive convergent correction). The forbidden mass of the e-model is O(log logY)=O(log H), so the two Bonferroni model main sums differ by exp(-c H^2 log H), relatively smaller than any inverse power of H. Their common logarithmic integral factor must be kept through the sums, not replaced termwise by an imprecise approximation.

For a single h the nonnegative bracketing estimates give the main X/(2L phi(d)) V_d(Y) times

         p_{d,h}=phi(d)/phi(dh)=prod_(q|h)p_{d,q},
         p_{d,q}=1/q if q|d; 1/(q-1) otherwise,

using the common logarithmic integral in place of X/L if desired. Split signed c_h into positive and negative parts before summing these brackets. Their relative rough-model error is bounded by the same tiny factor times the absolute Euler mass. The aggregate GRH rounding error before division is bounded by X^(1/2+kappa+o(1)) for each d: there are at most X^kappa tested integers h, the e and coefficient counts cost X^o(1), and all moduli are within fixed polynomial height. The same sign modulus 6 only changes constants. Divide by the genuine per-d rough mass, comparable to X/(L phi(d) logY)>=X^(1-theta-o(1)). The normalized additive error is thus X^(-g+o(1)) uniformly in d. The full rough mass main at h=1 is itself given by this calculation, so normalization preserves this precision for the relative comparison. Also

        p_{d,h}/p_h=1+O((k+j)/Y)=1+O(L^(1-B)/H),

uniformly, since h has <=k+j factors, q>Y and common d factors merely replace 1/(q-1) by 1/q. This error is exponentially small in H, hence beats every fixed power of H. It can instead be avoided entirely by using the exact p_{d,q} and the corresponding d-weighted mixture of independent laws. The tiny rough-model and these common-palette errors have the required delta_L behavior. Sum the uniform relative comparison with weights w_d and divide by N, which is comparable to X sum w_d/phi(d)/(L logY). This proves (3) even for arbitrarily tiny positive total base weight. No relative distribution for moduli beyond (1), or for an arbitrary further actual parent restriction, has been assumed.

## 2. Exact-set law at subpower rarity, with nonnegative rewards

Let F(S)>=0 be any real function of the exact subset S of J, identically zero when |S|>k and uniformly bounded by exp(o(L)). In particular it can impose signed conditions and then weight the surviving sets by actual charge exponentials. Write

                 I_F=E[F(I)].

For any fixed 0<g'<g, if I_F>=X^-g' then

                  E_P F(M(b))=(1+o(1))I_F.             (4)

The relative error is uniform over such functions at the stated coefficient and mass bounds. More precisely, with no lower on I_F, the equality has relative error o(1) times I_F plus X^(-g+o(1)) additive error. Unlike the R75 inverse-log setting, this includes arbitrary subpower-small model mass on this count-restricted family, and a range of genuine fixed-power-small mass.

For the proof use the exact subset indicators

     1_(M=S) = 1_(S subset M) prod_(q in J\S)(1-1_(q|b)).

Expand the consecutive Bonferroni sums through j-1 and j for the product, multiply by F(S), then sum over |S|<=k. The resulting two signed divisor polynomials bracket the desired nonnegative reward pointwise. Each coefficient is bounded by 2^(k+j) sup F=X^o(1), and all h products satisfy (2). The common model main is I_F, bracketed by the same two model polynomials. Let a=prod_(q in J)(1-p_q); then a^-1<=exp(Lambda+O(1)). The absolute Euler sum of either polynomial is at most

            exp(Lambda) sum_S F(S) p_S
                 <= exp(2 Lambda+O(1)) I_F.            (5)

The model bracket width is at most exp(Lambda+O(1)) I_F Lambda^j/j!, by the same positive elementary symmetric estimate as in R75. Since j~beta L/U, U<=H^C0 and Lambda=O(log H), the quotient Lambda^j/j! goes to zero faster than every inverse power of H. Relative errors in (3) thus cost o(I_F) by (5) even for extremely small I_F. Its additive error has the power slack in (4). This proves the statement. It is an exact nonmonotone set law, not a comparison for just a selected witnessing subset. For rewards bounded by X^a with fixed a>0 the identical proof pays a in the additive exponent, leaving the requirement I_F>=X^-g' with a+g'<g; we will use only the subexponential reward case.

**When can the support restriction |S|<=k be removed?** Model and actual probability of |M|>k is bounded using the positive degree-k elementary symmetric polynomial in the marks, and (3). Its size is at most Lambda^k/k!+X^(-g+o(1)). As k=floor(alpha L/U), with H<=U<=H^C0,

        Lambda^k/k! <= exp(-(alpha+o(1)) L H/U)          (6)

(an empty palette is trivial). For U=A H with fixed A>B, this gives a genuine power X^(-alpha/A+o(1)); in this regime (4) applies to *arbitrary events* E, regardless of their set cardinalities, whenever Pr(I in E)>=X^-rho with fixed rho<min(g,alpha/A). In particular every arbitrary subpower event transfers. If U/H tends to infinity, (6) need not pay an arbitrary exp(-o(L)) rarity. For U~H^2 it costs exp(-Theta(L/H)), much *larger* than the deep-event probability used below. One must not conclude an unrestricted law at that accuracy. The theorem (4) on rewards explicitly supported on <=k, however, has no such count-tail loss. This distinction is essential in the deep rare source; its event has exactly m prescribed marks and does not require discarding higher-cardinality events at its rarity.

## 3. Same-event residual moments at subpower precision

For G satisfying the actual R55 fixed prime moment bounds and pointwise |G(q)|<=C_G log q, put A(a)=sum_q v_q(a)|G(q)|. Assume F meets (4); no bound on the rarity beyond that stated there is needed. On a successful actual row with M=S set h_S=prod_(q in S) q, a=b/h_S, the complete literal residual. For every separately fixed even m>=2 we have the F-weighted conditional upper

     E_P[ F(M(b)) A(b/h_M)^m ] / E_P F(M(b))
                      <<_m exp(Lambda+O(1)) L^(m/2).    (7)

The proof is the same positive per-pin budget that gave R75 (8), now at the true power precision. For each S drop only the exact exclusion of other marks, retaining h_S|b and the original Yrough restriction. The new modulus d h_S is <=X^(theta+kappa) and has uniformly bounded ratio to its Euler totient since sum_(q|h_S)1/q<=k/Y=o(1). The raw per-modulus R74 positive rough-cofactor absolute moment bound is

   sum_(p on d h_S incidence, a Yrough) A(a)^m
                <<_m X L^(m/2)/(L logY phi(dh_S)).       (8)

Its requirements hold: Y=L^B, B>1 gives Y/(L logY)->infinity; also logY=B H is below every fixed power of L, including the upper needed for the prime-only residual sector. The entire proof of R74 (13) is raw per modulus before normalization, employing only positive low pins and the fixed-dimensional rough large-factor upper. It still applies if d shares a tested prime with h_S. The reserve for its low moment pins uses the remaining fixed slack below one, not the square-root margin for extraction. Divide after summing (8) with w_d F(S), using phi(dh_S)>=phi(d)phi(h_S), and use the actual lower (4) and sum_S F(S)p_S<=exp(Lambda+O(1))I_F. This proves (7). No lower for individual enlarged d h_S AP after further rare selection was assumed for this upper.

Since exp(Lambda)=H^O(1) independently of m, for any fixed gamma>0 choose m sufficiently large fixed. Then A(a)<=sqrt L H^gamma on a relative 1-o(1) part of the true F-weighted event. In particular gamma<1/2 gives o(sqrt(LH)); the requested weaker L^(3/4) cutoff is automatic. The selected marks' exact signed sum and this control occur on the **same** true parent. This handles weights e^(-lambda sum_S G(q)) without assuming that an unweighted good cohort captures the weighted mass. A repeated mark remains in a if it occurs more than once; its cost is already included in (7). We do not separately delete repetitions at subpower accuracy using the ordinary square-divisor bound (that would generally be too weak at these smaller label heights).

## 4. An actual deep negative palette, sharply priced exact count, and extra pressure

Apply R67's *relative-many-child-deficits-and-conditional-cofactor-variance.md*, section 4, to the fixed compensated charge G at any fixed depth i>=1 and fixed positive lambda. Its actual negative label families on large log-height v have bracket -C_i v/ell_i(v)<=G(q)<=-c_i v/ell_i(v), ordinary harmonic supply and lambda-tilted harmonic supply as in its equation (15). Here ell_i is the i-fold logarithm; all constants and i are fixed, not growing. We use both of those supplies on the same true two-sided rare palette, with the original external dependencies of that theorem. In particular this is not a Gaussian extrapolation for rare tags.

Choose u=H^2, U=2u (larger than Y on the log scale) and J all actual primes Y<q<=exp(2u). Use T subset J of the genuine rare negative tags in the broad log-height band [u,2u] of R67. Thus

       -C u/ell_i(u)<=G(q)<=-c u/ell_i(u)   (q in T),
       S=sum_(q in T) 1/q >= exp(-C' u/ell_i(u)),
       S_lambda=sum_(q in T)e^(-lambda G(q))/q
                            >=exp(c' u/ell_i(u)).       (9)

Here S and S_lambda refer to precisely the same actual label families. Fix m0=floor(mu L/u) with 0<2mu<alpha (the k in (2) is floor(alpha L/(2u))). Consider the exact marked-set event E: exactly m0 distinct marks, all in T, and no other J labels. It is supported on <=k, with full marked-product height between m0 u and 2m0 u. Thus its product fits below X^kappa while consuming a fixed positive fraction of log-height. Define

       F_0(S')=1_(S' in E),
       F_lambda(S')=1_(S' in E) exp(-lambda sum_(q in S')G(q)).

These rewards are subexponentially bounded by (9). Let a_J=prod_(q in J)(1-p_q). The two model expectations have the **asymptotically exact** factorial formulas

   I_0=(1+o(1)) a_J M_0^m0/m0!,
   I_lambda=(1+o(1)) a_J M_lambda^m0/m0!,
      M_0=sum_(q in T)1/(q-2),
      M_lambda=sum_(q in T)e^(-lambda G(q))/(q-2).       (10)

Indeed odds p_q/(1-p_q)=1/(q-2), so the exact probabilities are the elementary symmetric sums in these positive weights times a_J. Their ordered-draw to distinct-draw loss is at most m0^2 max atom/M, for M either total odds mass. By (9) and the two-sided bracket each max is <=exp(-u+o(u)), and each ratio to M is <=exp(-u+o(u)). Since log m0=O(H)=o(u), the relative loss tends to zero in both formulas. The ordinary reciprocal masses can be used for their leading logs, as the 1/(q-2) difference is negligible uniformly in the palette. Also -log a_J=O(log H).

Now m0 log m0=O(L/H)=o(L/ell_i(u)) for every fixed i, while (9) gives m0 log M_0>=-O(L/ell_i(u)) and m0 log M_lambda>=c'' L/ell_i(u). Consequently

     I_0>=exp(-O(L/ell_i(u)))=X^-o(1),
     I_lambda>=exp(c''' L/ell_i(u))                       (11)

for large X with a fixed positive constant in the latter exponent. All rewards and masses therefore lie inside (4), despite the exponentially smaller than inverse-log rarity of the exact marked event. Transfer both model moments with relative 1+o(1), using the same underlying population and exact mark mask, not separate generic source weights. Next apply (7) to each of the two nonnegative rewards: on relative 1-o(1) of the unweighted and, separately, weighted event masses, the same residual's absolute charge is at most sqrt L H^gamma for any fixed gamma>0. Intersect these good sets when stating the positive weighted estimate (the deterministic same cutoff works for both). This bound is o(L/ell_i(u)). By the actual history recurrence G(p)=G(d)+G(b)+O(1), all retained rows obey

     G(p)-G(d)=sum_(q in M)G(q)+G(a)+O(1)
          in [-C'' L/ell_i(u), -c'' L/ell_i(u)]          (12)

(with fixed positive c'',C''). In particular this additional deep negative bracket is on the real prime parent, with **exactly** m0 marked low-height negative labels and all other J marks absent. It holds on a relative exp(-O(L/ell_i(u))) fraction of the original true cohort. On their weighted version the extra pressure satisfies

   E_P[1_(E and good residual) exp(-lambda(G(p)-G(d)))]
                    >=exp(c'''' L/ell_i(u)).            (13)

Indeed the F_lambda weighted expectation of the good set is (1-o(1))I_lambda, and the missing exp(-lambda G(a)+O(1)) is bounded below by exp(-O(sqrt L H^gamma)), negligible on the logarithmic scale (11). One may absorb exp(-lambda G(d)) into the original arbitrary nonnegative weights w_d if the desired weighted parent population already has that tilt; then the same calculation measures the genuine extra parent pressure on top of it. In particular no unweighted residual good event has been substituted for the weighted one. Weighted incidences are the original notion of population; obtaining distinct-root counts from them still requires the original multiplicity bound.

The rate in (10) is more precise than just the lower in (11): its log is m0 log M-m0 log m0 + m0 + log a_J + O(log m0)+o(1), for the indicated actual odds mass. Thus this gives the exact model rarity and pressure on the genuine parent population for this fixed whole marked-set test. If a previously known bracket of d already has depth-i comparable cost, the new contribution can increase its deficit by a fixed additional amount without post-selecting a different base. If d is a much deeper or fixed-linear rare source, it preserves the main bracket and adds this smaller negative cost. Its base rarity is not improved. We make only the conditional assertions within the reserved d and pin slack (1).

One can take u=H omega(H) with omega tending to infinity slowly, instead of H^2, provided omega/ell_i(u) tends to infinity and u<=H^C0: the factorial entropy is then O(L/omega), the collision bound still holds, and all estimates above remain valid. For fixed omega (u=A H) the model count entropy is of fixed linear order; subpower rarity in (11) then does not follow. Optimizing the count-cutoff precision for arbitrary events in section 2 cannot be silently combined with this low-entropy rare-source construction. In either allowed growing regime ell_i(u) is of the same order as ell_(i+1)(L) for fixed i (with the stated slowly growing choices), the earlier R67 fixed-depth scale. The improvement is relative exact-set and pressure transfer on the same arbitrary preceding sub-half rare source, not a new depth scale from this argument. In particular the result supplies neither an above-half relative discrepancy on a deep source, a fixed-linear negative deficit at subpower rarity, nor a signed true adjacent-prime comparison or twin-prime lower.
