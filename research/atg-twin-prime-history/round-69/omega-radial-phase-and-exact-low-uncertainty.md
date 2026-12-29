# R69: plain factor-count temperature, radial phases, and exact-low uncertainty on the physical carrier

Use R68's uniform free-largest-factor upper on the original true/model logrough populations. We obtain prime-atom isolation by a single positive ordinary completely multiplicative temperature, or by a growing finite phase average at any fixed radius, without a Selberg square or a separate hard gate in the tested statistic. We also quantify exactly what can be missed by all low-product observations, even on the same positive physical model rows. The missing true rare-atom lower is not proved.

## 1. The two actual physical measures and the uniform count envelope

Use N=2u+3 as the tested endpoint and P=N-2 as its neighbor (the other orientation is symmetric). Keep the full original a_x=A(u)Psi(u/x), fixed admissible class C, and the original fixed-log-power roughness w=L^Aw. Write

    L=log x, H=log L, V(w)=prod_(p<=w)(1-1/p),
    dT=a_x 1_C 1_(P prime) I_w(N),
    dM=a_x 1_C I_w(P) I_w(N)/(L V(w)),
    S=X_A/(phi(C)L^2),
    Pi_i=sum d i 1_(N prime),  i=T,M.

The established true-prime/logrough source and the positive ordinary logrough model give

    B_i=sum d i asy S L V(w),       Pi_M asy S.          (1)

For M, the two ordinary logrough roots are affine in the SAME u under the original full weight. The fixed-class joint low-root model of R44 gives its total mass; the original +3 prime extraction with the opposite logrough form gives the positive model prime atom. These are not an assertion about simultaneous primality of P,N.

R68 proved an actual uniform free-largest-factor upper in T, for N=Dr with D all its factors >w, r a genuine free prime of height >=exp(L/(2k)), 2<=k<=C_0 H:

    sum_(N=Dr,r prime) dT << (1+k)^C S/D.

The same proof applies to M. In its one actual free r variable the upper sieve tests r prime, P=Dr-2 only w-rough, and the original banned-u mask Dr=3. The unchanged multiplier 1/(L V(w)) cancels exactly the P logrough Euler factor V(w), introducing the same 1/L normalization. In particular the positive micro-assignment main and uniform rounding still give (1+k)^C S/D. The exponent C and constants may depend on the fixed C_0, but not on k<=C_0 H, D or x. All growing cutoff checks of R68 concern the SAME original A: the dropping of O(log k) macro band factors is an upper-majorant step only, the reciprocal loss is k^C, and log D1 plus the fixed three-root sieve support is strictly below the actual free interval exponent L/(3k). The multiplier D may be almost x; D itself is not an additional congruence modulus.

Similarly R68's uniform small-product pin upper holds on M: in the designated ordinary prime-slot progression for d|N the two shifted roots are only w-rough, and normalizing by 1/(L V(w)) gives the same relative O(B_M/d) for every d<=x^a0 with factors >w, including powers. The proofs of R68 normal order and Poisson-rate upper tails use only these uniform positive bounds, the original pointwise bound, and (1). They therefore apply to M as well as T. This supplies the model-side high-count bounds used below; no transfer of the true-prime hypothesis is hidden in them.

For particular count k>=2, N~x has a largest actual prime r>=exp(L/(2k)) for large x with k<=C_0 H. In the factorization N=rD the D has exactly k-1 prime occurrences, including repeats. Choose the numerical largest r (unique as a VALUE, also if it occurs several times). Bound using the just-described positive free-r estimate. On the full physical row D uniquely determines the free r for each N; allowing all possible D only increases the upper. Thus, for both measures,

    C_(i,k):=sum d i 1_(Omega(N)=k)
      << (1+k)^C S h_(k-1),                           (2)

where h_j is the coefficient of z^j in

    H_w(z)=prod_(w<p<=C_1 x)(1-z/p)^(-1).

Here C_1 bounds physical N/x. The reciprocal product measure counts genuine integer D, not ordered prime occurrences. The k=1 case is C_(i,1)=Pi_i<<S by the same one-dimensional upper with D=1, or the original fixed prime-neighbor bound.

Set A_w^*=sum_(w<p<=C_1 x)1/p = H-log H+O(1). A uniform useful sharper multiset bound follows by formal positive coefficients. The coefficient of z^ell in log H_w(z) is (sum p^-ell)/ell <= A_w^*/(ell w^(ell-1)). Therefore coefficientwise

    H_w(z) <= (1-z/w)^(-w A_w^*),

with nonnegative coefficients on both sides, and

    h_j <= (1/j!) prod_(r=0..j-1)(A_w^*+r/w)
         <= (1+o(1)) (A_w^*)^j/j!                    (3)

uniformly for j<=C_0 H, since j^2/(w A_w^*)=o(1). This accounts for repetitions without a squarefree error or assuming repeated occurrences are independent. Combining (2),(3) gives the following one-sided coefficient budget, uniform for k<=C_0 H:

    C_(i,k) << (1+k)^C S (A_w^*)^(k-1)/(k-1)! .        (4)

It does NOT give a matching asymptotic for any k. In particular the bounded coefficient k=1 is still the rare prime atom.

## 2. A single positive scalar with no Selberg square

Let F_i(z)=sum d i z^Omega(N), a genuine finite polynomial. For any positive c the unscaled test is the ordinary completely multiplicative function c^Omega(n), with the physical cutoff already present in d i. Use the normalized statistic Z_i(c)=F_i(c)/c. Every true prime contributes exactly Pi_i; there is no history-dependent override, no U_R, no second hard roughness condition, no signed linear sieve polynomial, and no finite unit phase.

If 0<c<=t_0/H with a bounded fixed t_0, (4) gives

    0 <= Z_i(c)-Pi_i
       << S sum_(j>=1) (j+2)^C (c A_w^*)^j/j!
            + B_i c^(floor(C_0 H)-1).

For cH<=1 the series is O(cH). Even after division by cH S, the last term is bounded by (B_i/S)c^(floor(C_0 H)-2)/H, tending to zero uniformly for 0<c<=1/H by (1) and c<=1/H. Thus for all sufficiently large x

    0 <= Z_i(c)-Pi_i << S cH,    0<c<=1/H.             (5)

The bound is jointly uniform even as c tends arbitrarily quickly to zero. In particular c=epsilon/H at a sufficiently small FIXED epsilon has an arbitrarily small fixed false fraction, and c=H^-2 gives o(S) false. The true and model statements both refer to the SAME original logrough population. This is a simpler positive prime-isolating statistic than the R48 Selberg-square finite-phase test or R65 history-exempt CMF, with a different normalization budget.

There is also a mass-normalized analytic family on a fixed *scaled* complex radius:

    G_i(t) = F_i(t/H)/(S(t/H)) = sum_(k>=1)
                 [C_(i,k)/(S H^(k-1))] t^(k-1).

Define the value at t=0 by its polynomial constant coefficient Pi_i/S. For every fixed T>0 the family is uniformly bounded on |t|<=T, and its tail after k>=K is bounded by

    << sum_(k>=K) (k+1)^C T^(k-1)/(k-1)! + o(1).       (6)

The part k>C_0 H is uniformly negligible on this disk by the total mass bound (1); the remaining estimate follows from (4), since A_w^*/H=1+o(1). Thus only a finite bounded-count coefficient window matters at any desired fixed accuracy on a compact scaled disk. This is an actual uncertainty budget for small-temperature comparisons, not analyticity that identifies the unknown constant coefficient. Knowing a relative main at a FIXED positive unscaled z, or a normal-order law for counts k~H, does not evaluate this constant.

## 3. Radial finite phases and exact high-count tail costs

For integer D>=2 and a positive radius c<=1 define

    G_D(N)=1_(Omega(N) = 1 mod D),
    Z_(i,D)(c)=sum d i c^(Omega(N)-1) G_D(N)
              = (1/(c D)) sum_(ell=0..D-1) zeta^(-ell)
                              F_i(c zeta^ell),

where zeta=exp(2 pi i/D). This is a literal nonnegative statistic and the finite projection identity is exact. A true prime contributes 1, while every selected composite has Omega>=D+1. For any fixed c_*<1 and 0<c<=c_*, choose C_0 sufficiently large so that B_i c_*^(C_0 H-1)=o(S) by (1). Then (4) gives the exact positive envelope

    0 <= Z_(i,D)(c)-Pi_i
       << S sum_(j>=D) (j+2)^C (c A_w^*)^j/j! + o(S). (7)

We enlarged the selected j multiples of D to all j>=D for an upper; no signed cancellation was inferred. The constants depend on the fixed C_0, not on D or c in this range. For example:

* If cH is bounded, choose a sufficiently large FIXED D after its upper bound and the desired accuracy. The error in (7) is an arbitrarily small fixed fraction of S. This permits cH fixed (not necessarily tiny).
* For fixed 0<c<1, choose D=ceil(a H), where a>e c is any fixed number; enlarge C_0 if needed. Then the series in (7) is o(1), by j!>=(j/e)^j, since e c A_w^*/D<1 by a fixed margin. A geometric tail dominates its polynomial factor. Thus these O(H) phases at a FIXED positive radius give o(S) false error without the H-loss of c~1/H. More generally if c=c_x<=c_* and cH tends to infinity, D>=a_1 cH with any fixed a_1>e also suffices: the same tail is O((D+2)^C exp(-c_1 D)) using the ratio bound, and tends to zero. If cH remains bounded, use the first choice.
* There is even a plain unit-radius version with c=1, using R68's actual large-deviation upper for the TOTAL occurrence count (section 6), on BOTH measures as checked in section 1. Choose D=ceil(a H), any fixed a>e. Since I(a|1)=1+a log a-a>1, the false count is bounded by
      B_i Pr_(di/B_i)(Omega(N)>=D+1)
           <= B_i L^(-I(a|1)+o(1)) = o(S).
  Hence the simple indicator of Omega(N)=1 mod D, at O(log log x) ordinary unit phases, already isolates Pi_i on the original full logrough measure. For c=1 this LD estimate, not the crude high-k term in (7), pays the tail above C_0 H. No hard gate is used in the tested statistic.

The condition a>e (or a>e c with fixed radius c<1) is sufficient from the present upper envelopes, not claimed as an optimal cutoff or a lower bound for the false tail. R48 used the existing square plus a proof-only hard gate to reduce the phase count to O(log(1/delta)) at fixed delta. R69 trades the different phase/radius budget for completely removing that square/hard gate. It is not an improvement of R48's fixed-parameter phase cardinality under its hypotheses.

The corresponding required SIGNED comparison is now just the projected scalar at unscaled size cS (or S when c=1), with a fixed positive model atom and the above independently paid false terms. One need not demand every phase to arbitrary accuracy if the signed projection can be controlled directly. No such positive lower on the true projection has been proved. In particular an upper bound for the number of required phases does not give cancellation of their comparison errors.

## 4. Exact deterministic uncertainty on the d=1 slice

For comparison with R52 keep its fixed sufficiently small power radius R=x^b, and define the exact low product d(N) from actual primes <=R. On the particular slice d=1 (so N has NO factor at most R), every prime passes and all counts satisfy 1<=Omega(N)<=K_b, where K_b=floor(log(C_1 x)/log R) is a fixed bounded integer for large x. Let

    B_1=sum_(d(N)=1) d i,
    M_1(c)=sum_(d(N)=1) d i c^(Omega(N)-1).

The old hard pin upper R45/R52 gives B_1<<_b S in T and M, with all exact class and full A conditions. Hence at 0<c<1 the following deterministic interval is exact given only B_1, M_1(c), and the count range (K_b>=2):

    max(0,(M_1(c)-c B_1)/(1-c)) <= Pi_i
           <= min(B_1,(M_1(c)-c^(K_b-1) B_1)/
                                 (1-c^(K_b-1))).      (8)

Indeed every composite contributes a per-row multiplier between c^(K_b-1) and c, and the prime multiplier is 1. These endpoints are sharp with only a prescribed count range and nonnegative abstract counts, not a claim that the actual physical population can attain both extrema. It follows in particular that M_1(c)-Pi_i<=c B_1, an O_b(c S) rather than O(cH S) uncertainty on this hard slice. Without the extra near-birth or temperature/phase information, the exact-low product alone does not split B_1 into its prime and composite pieces. Both pieces occur within the same allowed d=1 model slice.

## 5. A precise physical model reweighting with all low statistics unchanged

Here we demonstrate quantitatively the remaining uncertainty. This is deliberately a reweighting of the actual full-A MODEL rows; it is NOT an alternative true-prime law and is not claimed to respect any unproved signed comparisons or to replace the fixed carrier in a proof.

Let R=x^b as above. On dM consider the following two DISJOINT sets of genuine physical rows:

* A_1: N is a true prime (all N>R). Its model mass is Pi_M asy S by (1).
* A_2: N has exactly two DISTINCT true prime factors both >R, so d(N)=1. Its model mass M_2 is asy_b S and positive.

For the latter choose, for example, the least prime n in a fixed power interval x^a<n<=x^a' with b<a<a'<1/3 within the original positive pin margin, and the other factor m=N/n true prime. The R52 fixed-count full model law and its original prime-complement Type II proof apply with the +3 analogue of R44 (both endpoints are units in the fixed class and the other form P is ONLY logrough). The count model on that interval is the positive integral of 1/(t(1-t)) against the positive class constant times S. Equivalently use R52's d=1,k=2 model convolution with fixed positive b. The distinct condition here is automatic on the indicated unbalanced interval; repeated high factors in the full k=2 count are in any case power-small by raw square counting. This is the same model prime-partition input used earlier, not a two-prime assertion on T.

Define a new positive measure mu' on the very same physical model positions: set their weights to zero on A_1, multiply them by 1+Pi_M/M_2 on A_2, and leave all others unchanged. The multiplier is bounded by a constant depending on fixed b and the chosen interval. Then the following assertions hold EXACTLY:

* Total mass is unchanged. Every exact-low d(N) marginal is unchanged, including d=1, since both modified sets are wholly inside d=1 and their transferred masses are equal.
* All divisor statistics depending only on primes <=R (including powers, the entire low indicator vector, ordinary divisor polynomials of support on those primes, and the unchanged U_R(N)) have the same integrals. Both modified sectors have their low content identically empty. In particular this preserves even the whole power-level low-product law on the physical model, not only its logarithmic marginals or selected small-tag upper bounds.
* The true-N-prime mass drops from Pi_M to ZERO. The unscaled ordinary generating polynomial changes by the EXACT expression
      F_mu'(z)-F_M(z) = Pi_M (z^2-z).
  At z=t/H with fixed t>0 this is of order S/H; after normalization by z the difference is of order S. At unit radius the phase distinguishing count 1 from 2 has this same missing information. Total mass (z=1) cannot see it.

More generally, for any given finite collection of phase orders with common multiple J and fixed K=J+1 satisfying K b<1, choose as compensating sector squarefree d=1 rows with Omega(N)=K. R52's ordinary fixed-count model integral is positive for K b<1: it integrates over the nonempty open simplex of K exponent coordinates >b with sum 1. The +3 model version uses the same ordinary product-pin/cell input; constants may depend on fixed K,b. Dropping repeated high factors is negligible at this model scale. The same bounded transfer then preserves all the indicated unit-phase histograms EXACTLY as well as the whole low-product law, since K is 1 modulo each order. It changes the prime atom by Pi_M and the polynomial by Pi_M(z^K-z). This control does NOT apply to phase orders so large that no such compensating count fits in d=1, or to R69's full D growing beyond eH. Those tests were deliberately chosen to isolate primes.

The normalized total transferred mass is O(S/B_M)=O(1/(L V(w)))=L^(-1+o(1)). Consequently:

* The R68 normal-order and empirical loglog-scale conclusions hold also for this reweighted model, since the normalized total variation change tends to zero.
* Every R68 Poisson-rate upper for a fixed positive lower-tail alpha<kappa (including kappa=1 for total count) remains valid: the added mass is at fixed count K, and I(alpha|kappa)<kappa<=1 for alpha>0, so L^(-1+o(1)) is smaller than the permitted upper deviation. Upper tails with alpha>kappa are exactly unaffected for all sufficiently large x, since none of the moved fixed-count rows lies in them. The repeat-excess tail is also unchanged if the compensating sector is squarefree.
* Positive uniform d-pin upper bounds stay valid with an enlarged fixed constant by boundedness of the reweighting.

These statements do not claim any matching fixed-count model law or additional signed phase comparisons are preserved: their change is the whole point. Nor is the new measure required to equal the actual true Pprime cohort. They show on the SAME physical model support that all the low-product information and the actual typical/large-deviation upper information established so far leave an uncertainty of order precisely the target prime-atom scale S. For an independent true-side lower one needs information that sees these count/phase differences. The uncertainty cannot be dismissed by invoking low-prime CRT, the normal order, or a positive marginal of the same square.

## 6. Transfer scope and the small-temperature error

The remaining ordinary CMF families in sections 2--3 are simple: z^Omega with |z|<=1. This does not make their needed TRUE comparison follow from the ordinary Hughes theorem. For example the original Hughes Theorem 7 on bare shifted primes has a log-weighted error x L^(-1-delta/2+eta) exp(sum F(p)/p). For F(p)=c, delta=c fixed, this is x L^(-1+c/2+eta); for the small moving radius c of section 2 using delta=0 certainly gives no improvement to the needed x c/L scale (the same bare unweighted statement divided by L). The fixed-phase signed projection cannot automatically cancel these errors, and an ordinary theorem does not insert the simultaneous original A weight.

In the full #011 extraction, c^Omega(N) is factorable when extracting N=mn itself, but in the true P-prime extraction N=P+2 is the neighboring affine form, not its extracted product. It is therefore not one of the original allowed separate Type II coefficients merely because it is multiplicative on integers. The earlier R65-R66 exact-band and five-root residuals illustrate this issue. Equations (5),(7) and the exact uncertainty controls tell precisely how little additional *rare-atom* comparison would be enough, but establish no positive true-prime lower there and no new twin endpoints.
