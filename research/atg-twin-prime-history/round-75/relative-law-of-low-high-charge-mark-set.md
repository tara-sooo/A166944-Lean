# R75: exact marked-set law for low-height high-charge children at relative rare precision

This upgrades the positive low-bin witness bound of R74, in the regimes where a genuine low-pin **comparison** is available. For an arbitrary event of the exact set of marked high-charge labels (not just a monotone event or the existence of a witnessing subset), the independent comparison transfers with relative 1+o(1) and arbitrary separately fixed inverse-logarithmic additive accuracy. The marked labels carry their actual history values. Thus signed and joint tests within this window are allowed, with no loss of the deviation threshold. This is not the signed prime-pair comparison or a full tail theorem: the prime charge table, the higher-height labels and the prime extraction outside the permitted low-pin range remain actual arithmetic inputs.

## 1. Parameters and sufficient comparison hypothesis

Use L=log X, H=log L and the fixed completely additive charge G of R73--74, with its actual fixed second moments and |G(q)|<=C_G log q. Fix a positive b0 and the threshold T0=b0 sqrt(L/H). Let

    Q0=exp(eta L log H/H),
    J={ q actual prime : Y<q<=Q0, |G(q)|>T0 }.

Here Y>=3, eta>0 will be chosen small fixed, and in a rough cofactor application assume log Y=o(L log H/H) or simply allow J to be empty. The set can be further restricted arbitrarily by the true label or its history. As in R74, uniformly for this set,

    Lambda=sum_(q in J) p_q << 1+log H,
                      p_q=1/(q-1).                   (1)

Indeed below exp(L/H) use the actual harmonic second moment and above that height ordinary Mertens. Every q in J also satisfies q>=exp(T0/C_G), a stretched-exponentially growing minimum. Denote by M(b)={q in J:q|b} the **actual set** of marks in one cofactor, ignoring repeated copies for now. Let B be the independent random subset of J with inclusion probabilities p_q.

For each fixed required A>0 choose k,j positive integers of sizes

        k=C H/log H+O(1), j=C' H/log H+O(1),

with j even. Constants C,C' will be fixed before eta. Choose eta so small that Q0^(k+j)<=X^kappa for the permitted fixed pin-height slack kappa>0 of the genuine comparison used below. Let P denote the normalized probability on a supplied actual prime population (e.g. the genuine reciprocal-prime dyad of R73 with b=D(p), or a specified weighted full rough residual population of R74). We assume the following low-pin comparison for any signed coefficients c_h of fixed logarithmic bound supported on squarefree h made of J with omega(h)<=k+j and h<=X^kappa:

    E_P sum_(h|b)c_h = sum_h c_h prod_(q|h)p_q
       + O( delta_L sum_h |c_h| prod_(q|h)p_q + L^-A' ),           (2)

where delta_L (log L)^B ->0 for each separately fixed B, and A' may be chosen arbitrarily large fixed before X. For these coefficients, it suffices to have (2) with selected logarithmic precision covering a uniformly fixed bound |c_h|<=L^J0. This is a sufficient input, not presumed on arbitrary actual subcohorts. In particular the prime-conditioned signed weights from old Type II have no automatic comparison of this strength. We record below concrete already supplied populations where (2) is valid. We also use (2) on the single positive elementary symmetric statistic of order k and note k+j=o(H). One could alternatively use R74's positive pin upper for its tail.

## 2. Exact-event comparison by a single finite divisor polynomial

For any family E of subsets of J, choose the restricted family E_k={S in E: |S|<=k}. This can describe a signed sum of actual G-values, multiple correlated tests of the selected histories, or any other event on the exact marked set. No monotonicity of E is required. For S fixed, on the actual integer b,

    1_(M(b)=S) = 1_(S subset M(b)) prod_(q in J\S)(1-1_(q|b)).

For the product use its two consecutive ordinary Bonferroni sums of orders j-1 and j; these are a pointwise lower and upper, respectively, after multiplication by 1_(S subset M). Sum over S in E_k to obtain two divisor polynomials L_-(b),L_+(b) bracketing 1_(M(b) in E_k). This remains pointwise for all b, even those with more than k marks where the exact restricted event is false; the sums may contain negative terms but their bracket is valid.

Every monomial in these polynomials is a squarefree h with at most k+j factors from J. More explicitly its coefficient is a signed sum over S subset supp(h), with S in E_k and |supp(h)\S|<=j or j-1. Thus

                  |c_h^±|<=2^omega(h)<=2^(k+j)=L^o(1).           (3)

All coefficients are legal in the *same* low-pin comparison (2), not a list of separate estimates per S. They may depend on the given true charge table or arbitrary E.

Let I=Pr(B in E_k). Write p_S=prod_(q in S)p_q and a=prod_(q in J)(1-p_q). Since all p_q are small and sum p_q^2 bounded, a^{-1}<=exp(Lambda+O(1)). The model mass of a particular exact S is p_S prod_(q notin S)(1-p_q). Therefore

    sum_(S in E_k) p_S <= a^-1 I.

In the absolute coefficient mass of each polynomial we may discard signs and extend its exclusion sets to all U subset J\S. The result is

    sum_h |c_h^±| prod_(q|h)p_q
       <= exp(Lambda) sum_(S in E_k)p_S
       <= exp(2 Lambda+O(1)) I.                                 (4)

The model expectations of L_+,L_- bracket I. Their difference is bounded by

    sum_(S in E_k) p_S sum_(U subset J\S, |U|=j)p_U
          <= exp(Lambda+O(1)) I Lambda^j/j!.                      (5)

By (1) and j=C'H/logH+O(1), Lambda^j/j! <= exp(-(C'+o(1))H). The factor exp(2Lambda+O(1)) is only a fixed power of H. Apply (2) to both polynomials, and use their pointwise bracket and (4),(5). We obtain

    Pr_P(M in E_k) = I + o(I) + O(L^-A'),                        (6)

uniformly over E, after choosing any fixed C'>0 and the desired fixed accuracy. More explicitly the relative error coefficient in o(I) is bounded by O(delta_L exp(2Lambda)+exp(Lambda)Lambda^j/j!), independent of E. This avoids magnifying the R73 relative missing-marker error by a crude count of 2^|J| or by a factor polynomial in L.

To remove the k restriction, both actual and comparison count tails are tiny. The event |M|>k implies the elementary symmetric sum of degree k in its indicator marks is >=1. Its model expectation is <=Lambda^k/k!. Use (2) (or the R74 pin upper) directly on this positive statistic: its largest tested h is <=Q0^k and its coefficients are one. The comparison count tail for B follows from the same factorial upper. Choose C sufficiently large in terms of A, so both count tails are O(L^-A), with A' chosen larger than A. Thus we have the asserted **uniform actual law**:

    Pr_P {M(b) in E} = (1+o(1)) Pr{B in E} + O_A(L^-A),            (7)

for every E, with eta chosen after the precision and constants as above. This is relative at every fixed inverse-log rare probability exceeding the stated additive precision, including arbitrary joint or signed tests. The o(1) is uniform in E for the specified eta and fixed parameters. It is not a theorem with arbitrarily increased precision at one larger previously fixed eta unless the pin budgets still permit it.

For example E can be the exact event sum_(q in M)G(q)<=-D sqrt(LH), with no replacement of G(q) by a standardized draw and no threshold reduction. The positive and negative sums of the same labels can also be prescribed simultaneously. To transfer the sum over *literal multiplicities*, note that q in J implies q>=exp(T0/C_G). On the normalized actual prime dyad, or on the R74 weighted residual population of natural relative mass X S/(L log Y), the union of q^2|b over q in J has relative mass at most O(L logY sum_(q>=exp(T0/C_G)) 1/q^2)=O_A(L^-A) for every fixed A. Indeed use ordinary integer residual counts <=O((X/d)/q^2) whenever the power is possible, sum the actual base weights and divide by their genuine lower. The unconditional prime dyad is the d=1 case without roughness. Thus repeated copies change (7) by an arbitrarily small fixed inverse-log error. The independent comparison contains a copy at each selected actual q, as appropriate outside this negligible exceptional set.

## 3. The genuine populations supplying (2)

**Unconditioned actual prime dyad (R73).** Apply equation (1) of *growing-marker-transfer-and-capped-moderate-deviation.md* directly to c_h. Its actual reciprocal-prime law is the precise one used here with b=D(p). By (3), coefficient growth is bounded by a fixed power of L. Its cutoff k0=c0 H is larger than k+j=o(H). All products h<=X^kappa with fixed kappa<1 lie below R=X exp(-2 L^alpha) there eventually. For squarefree h, 1/phi(h)=prod p_q. Thus delta_L=L^-tau for the actual fixed tau>0. This validates (7) at every fixed inverse-log rare level on that real prime dyad, with Y=3 or any optional growing lower label cutoff. No growing-accuracy invocation of Hughes was made.

**Prespecified sub-half positive d weights, full actual rough complement.** Let d<=X^theta, theta<1/2 fixed, and choose kappa with theta+kappa<1/2. Prescribe arbitrary nonnegative actual w_d (including power-sparse base mass), and require d/phi(d) bounded as in R74. Take full genuine sign incidences p=db+2epsilon, p in (X,2X], p=epsilon mod6, with P^-(b)>Y, where logY<=L^tau for fixed tau<1 or logY=H^C0, and all h made of q>Y. The fixed-sign GRH AP main for h|b and a further squarefree small-divisor e|b has local factors

              phi(d)/phi(dh e).

Because h and e have disjoint prime ranges, it equals (phi(d)/phi(dh))(phi(d)/phi(de)). Use the two Bonferroni sums for excluding primes <=Y of order nearest H^2, as in the R74 genuine rough-prime proof. The maximal e, and the number of such terms, are exp(O(H^2 log Y))=X^o(1), and their Euler model gap is exp(-c H^2 log H) (their forbidden mass is O(H)). For each d the aggregate GRH absolute error over every possible h<=X^kappa, all e, and coefficients bounded by L^J0, is at most X^(1/2+kappa+o(1)). By the fixed strict margin this is power-small relative to X/(L phi(d) log Y), uniformly in d. Keep the common logarithmic-integral prime main and the exact local d-dependent small-prime product before normalizing. The true full rough population supplies that comparison as in R74 lead (2). In the h part the ratio equals prod_(q|h) p_{d,q}, where p_{d,q}=1/q if q|d, and 1/(q-1) otherwise. Uniformly for h with <=k+j factors of J,

               prod p_{d,q}/prod p_q = 1+O((k+j) exp(-T0/C_G)).

This is an arbitrarily small fixed inverse-log relative error. Split c_h into positive and negative parts before applying the rough Bonferroni brackets, so the residual model error is bounded by the corresponding absolute Euler mass. Summing the uniform per-d bounds against w_d and normalizing by the true full rough mass proves (2), with delta_L smaller than every fixed inverse-log power apart from a harmless common normalization error also shrinking sufficiently fast. The prime count main factor is common to multipliers and cancels after normalization; one can use the actual logarithmic integral rather than introduce an O(1/L) error, which would in any case suffice. This comparison does not assume factorability of w_d or a lower bound on their absolute mass. In particular a previously rare d-selection may be retained; an arbitrary subsequent condition on the parent or b is not silently inserted into this equality.

**Beyond-half genuine R74 arithmetic rough cohort.** Fix beta in (1/2,5/8), K fixed sufficiently large, and the actual inverse-log rare tag weights lambda_d=f^{*K}/K! of *beyond-half-genuine-rough-composite-cofactor.md* (with its R72 moderate bracket and external Pascadi input). Keep the strict padded level slack beta+2beta/K<5/8 and choose kappa, optional fixed a0, and low-pin reservation so every h<=X^kappa fits that available slack and its largest factorability capacity. Concretely choose nu>0 with beta+2beta/K+2nu<5/8, nu<beta/K, and kappa<=2nu, decreasing nu if necessary to satisfy its reserved-capacity inequality. All q in J are far below the actual d tags (height X^(beta/K)), and above Y. The coefficients in (3) satisfy the fixed L^J0 bound of that note's (1). Thus its **single** weighted prime comparison applies to each entire divisor polynomial, with the same genuine lambda_d; no separate discrepancy over h is added. The actual low-e rough Bonferroni brackets for each positive and negative coefficient part give (2); their model gap relative to the absolute Euler mass is super-logarithmically small. The arbitrary fixed additive Pascadi error after division by the genuine rough mass is paid by choosing its precision larger than the predetermined inverse-log rarity exponent, rough factor and A'. The model h ratio is exactly prod p_q, since tags and any fixed a0 are all disjoint from q in J for large X. This proves (7) on this precise actual rough parent cohort above half. It does not assert the same equality for arbitrary power-sparse d arrays above half, or for a separately selected good-charge subcohort of b. The fixed-power rough cutoff Y=X^delta would eventually exceed Q0 and has no nontrivial marks in this low window; the useful scope here is stretched-exponential or smaller log Y with fixed tau<1.

In both full rough variants a prime residual b itself has polynomial height >=X^(1-theta)/C or >=X^(1-beta)/C, hence exceeds Q0, and always has M empty. Its relative mass is O(log Y/L)=o(1) by the uniform two-form sieve. For any event E excluding the empty set its numerator is therefore identical on the full and the composite-only rough cohorts; their denominator ratio is 1+o(1). Such nonempty events, including every strictly negative signed threshold, inherit (7) with no additive loss from prime b. For events including the empty set one may keep the full rough normalization; do not replace it by an exactly equal composite-law statement at inverse-log accuracy using only the o(1) deletion.

## 4. Exact scope

The independent law in (7) is computed from the **actual** low-height high-charge prime labels of G. A negative low-mark event does not by itself force the full parent deficit: higher-label and unmarked charge on the same parent must be controlled at the event's relative rarity. The next section achieves this at the moderate-deviation scale using R74's positive residual budget, and provides a concrete genuinely signed event. It proves no new twin-prime lower, full Gaussian tail, or new external formal verification.


## 5. Same-event residual control and actual extra negative charge

We now strengthen (7) by recovering the unselected literal cofactor after the **exact** mark-set event. Assume one of the three genuine populations of section 3. Let I_full=Pr(B in E)>=L^-B0 for some separately fixed B0. Use (7) at precision greater than B0 (and choose count cutoff k, pin reservation and eta at that precision). The count tail deletion leaves I=Pr(B in E_k)=(1-o(1))I_full and true event mass N_E=(1+o(1))N I_full. Here N is the original mass on actual incidences, with the corresponding convention for reciprocal normalization in the unconditioned prime dyad.

For each actual successful incidence define h_M=prod_(q in M(b))q, a=b/h_M. This is an actual residual of that parent, and includes repeated occurrences of the marked labels beyond the first if there are any. We show for every separately fixed even m>=2, in the unrestricted case or when the rough raw bound (9) below applies,

    E[ A(a)^m | M(b) in E_k ] <<_m exp(Lambda+O(1)) L^(m/2),
                   A(a)=sum_q v_q(a)|G(q)|.                       (8)

For the remaining small rough cutoffs the right side has the extra factor log Y=H^{O(1)}, as detailed below.

For S in E_k, put h_S=prod_(q in S)q. On the exact event M(b)=S we have b=h_S a and p=d h_S a+2epsilon. Drop the test of the other marks for a positive moment upper only, keeping the same h_S|b and the original roughness when present. Every new modulus d h_S has exponent below one by a fixed slack and its ratio m'/phi(m') is uniformly bounded (since d/phi(d) was bounded and the o(H) factors of h_S all exceed exp(T0/C_G)). The raw per-modulus absolute moment estimate of R74 routing, *absolute-residual-tag-budget-and-normal-near-full-composition.md* (1), gives, without requiring individual AP lower,

    sum_(p on d h_S incidence) A(a)^m
           <<_m X L^(m/2)/(L phi(d h_S))

in the unrestricted-residual case. If the actual original cohort is full Yrough, its divided residual a is still Yrough. The per-modulus raw bound of the R74 tensor *relative-positive-witness-and-high-charge-tail.md*, proof of (13), gives here

    sum_(p on d h_S incidence, a Yrough) A(a)^m
          <<_m X L^(m/2)/(L logY phi(d h_S)).                     (9)

Indeed every part of that proof before its aggregate normalization is a per-modulus upper: the low prime-power lcm uses the two-root pin upper (2), high repeated powers use ordinary residual counts, and high distinct factors use the rough pair sieve bound, with the c=1 (prime a) sector paid by a fixed larger Holder moment since logY<=L^tau, tau<1. The present h_S modulus may use a smaller fixed small-factor cutoff to maintain the slack. For the tiny-log rough cutoffs covered by R74 lead one can alternatively use the unrestricted raw moment with its extra logY=H^C0, also harmless at the cost of a larger fixed m below. In the nontrivial stretched-exponential rough case Y/(L logY)->infinity and (9) applies directly. For fixed/sufficiently small Y, use the unrestricted raw moment with bounded/poly-H normalization if wanted. No individual prime asymptotic for d h_S is used above half.

Sum the appropriate bound over S in E_k with the original weights w_d. The inequality phi(d h_S)>=phi(d)phi(h_S) holds even if the prime supports overlap. The sum over S of 1/phi(h_S)=p_S is at most exp(Lambda+O(1)) I. Divide by the actual N_E. This proves (8), using comparability of the original natural mass to X sum w_d/phi(d)/(L log Y) in the rough case, and the analogous prime-dyad normalization in the unrestricted case. Thus the cost from ignoring the exact lack of additional marked labels in the positive upper is only a fixed power of H, not the inverse-log rarity penalty. This is the legitimate way to recover the same-event conditional budget; it does not multiply separately supplied positive events.

By (1), exp(Lambda+O(1))<=H^C1 with fixed C1 independent of the moment order. Fix any 0<gamma<1/2 (say 1/4) and choose m a sufficiently large fixed even integer with m gamma>C1+1. Markov gives A(a)<=sqrt(L) H^gamma=o(sqrt(LH)) on a relative 1-o(1) portion of the actual exact event. For optional extra poly-H cost in (9), increase the fixed m. Consequently if the model exact event prescribes

                -C2 sqrt(LH)<=sum_(q in M)G(q)<=-c2 sqrt(LH)      (10)

for fixed C2>=c2>0, then the same actual cofactor has G(b)=sum G(q)+G(a)=-Theta(sqrt(LH)) on that relative 1-o(1) portion, with the same real h_M product, and G(p)-G(d)=G(b)+O(1) by the actual local recurrence. This is an extra signed deficit on top of the already selected d, not just a new unconditioned lower. An already much deeper negative d source retains its leading bracket, while a moderate base can receive an extra comparable negative term. If d weights count multiple incidences, that convention is unchanged; distinct-root estimates must separately pay the same original multiplicity bound.

**Concrete negative palette from the smaller binary R58 source.** Suppose G is the fixed observable with positive genuine Gaussian variance in the R58 deep binary macro-branching theorem (including its specified R55 and Hughes inputs). Its proof in *deep-binary-genealogy-moderate-deficit.md*, equations (7),(8) and the retained-height calculation, works with any power-of-two bottom multiplicity K'<=gamma0 log v at a prime dyad of log-height v, not just the endpoint K'~log v. Specifically, the same b_j=c_3 delta_j^2 b_(j-1)^2 induction gives fraction >=exp(-C_G K'), and the complete actual residual cost/height estimate gives G(q) in [-C_G sqrt(v K'),-c_G sqrt(v K')]. All transfer precisions may be held fixed uniformly over these smaller depths, since the worst inverse-log rarity and the smallest relative residual height occur at the already proved larger depth. The depth-window summation proof uses sum_j delta_j<infinity, K'<=gamma0 log v, and bottom height v/K'>>1, all still valid. No growing-depth beyond that original range is asserted.

Take a complete collection of ratio-two dyads with their log-heights v in [u,2u], where u=eta L log H/(3H) and Q0 is as above. Take K'=2^floor(log_2(log H))~log H. Then log v~H, safely within that smaller depth scope, and (for the useful rough cutoffs log Y<=L^tau or H^C0) all these prime labels exceed Y. The negative-tag sets on these dyads form one actual palette T subset J: the negative charges satisfy

          -C3 sqrt(L) logH/sqrt(H) <= G(q)
               <= -c3 sqrt(L) logH/sqrt(H),

with fixed positive constants depending on eta and G, and thus exceed T0 in absolute magnitude for large X. Its harmonic intensity S_T=sum_(q in T)p_q is >= H^-C4. Indeed each dyad contributes a fixed constant times exp(-C_G K')/v, and summing the complete dyads across [u,2u] gives a fixed positive constant in that reciprocal log-height integral. The power exponent C4 may be chosen independent of the subsequently small fixed eta, since the R58 bound in K' is uniform on these large v dyads. Every p_q in this palette is O(exp(-u)).

Let m0=floor(mu H/logH), with mu>0 any suitably fixed small constant, and define E by exactly m0 distinct marks, all in T, and no other marks in J. The independent exact-set probability is at least

     prod_(q in J)(1-p_q) * sum_(S subset T, |S|=m0) prod_(q in S)p_q
       >= exp(-Lambda-O(1)) (S_T^m0/m0!)(1-o(1))
       >= L^-B0.                                                 (11)

For the middle lower, compare ordered independent draws of T weighted by p_q to distinct ones: the relative collision probability is at most O(m0^2 max p_q/S_T)=o(1), since u>>H. The exponent in the last bound is fixed (m0 log m0<= (mu+o(1))H and -log S_T<=C4 logH); its choice can be independent of the small eta. First choose that B0, then the constants C,C' for (7) at accuracy greater than B0, then eta within the fixed available pin reservation. As m0<=k and 2u m0<=X's log budget kappa L by this choice, the selected full literal mark product is within the reserved height. The same event prescribes (10) because m0 times the displayed negative tag size is a fixed multiple of sqrt(LH). All other high-charge low-height marks are explicitly absent, not discarded on the model side after identifying the true root.

Combining (11), (7) and (8)-(10) proves actual additional negative deficit of order sqrt(LH) at a relative fixed inverse-log cost on the same supplied prime population, including the strict prescribed sub-half deep/power-sparse d source and the R74 actual inverse-log beyond-half rough source within the stated margins. It is stronger in structure, not order of deficit, than the previous unconditioned R58 binary source: the root has a growing set of prescribed low-height genuine negative labels, the exact absence of all its other high-charge marks in that window, and its remaining literal cofactor has small absolute charge on that same rare event. All branches of this construction are actual prime labels from the fixed charge table. It does not reach a fixed-linear deficit at inverse-log rarity or improve the super-log rarity exponent of a preexisting deep source. Nor does it supply the signed adjacent-prime comparison or a new twin endpoint. A model event below every fixed inverse-log power would require a stronger actual relative low-pin comparison for the signed exact-set polynomial, which has not been established here.
