# R81: unused-marker-slot cancellation and an uncorrected genuine moving-weight near-full comparison

This supplements R80 lead, arbitrary-log-near-full-incidence-law.md. We keep its exact parent-candidate set, its actual prime markers, its fixed residue choices, and the full physical additive charge of each marker. The previously isolated first-moment loss at scale 1/log X disappears: for each marked summand, a different marker slot can carry the Cramér sieve. The last-slot lower bound is needed only for the total ordinary candidate normalization, not for every variable fiber. This gives an arbitrary fixed logarithmic precision result for the uncorrected actual prime root weight at every fixed power-decaying temperature, through the ordinary genuine predecessor-forest weight. It does not compare the history of an arbitrary composite parent candidate with that of a true prime parent.

Inputs: Hughes, arXiv:2612.15815v1, Theorem 36 and Corollary 37 proof, with its parameter order in Remark 39; external Dirichlet GRH; the explicit R80 lead relative candidate comparison. The primary sections of Hughes were checked. These are paper-level deductions, not a newly kernel-replayed proof of those external results.

## 1. Exact setup and the unused slot

Write L=log X, H=log L. Fix the requested logarithmic precision and exception exponents, and choose a fixed K=K0 sufficiently large in the Hughes setup. The explicit parameter order in its Remark 39 allows K to be enlarged beyond its required lower bound, before the final start constant. Its Corollary 37 uses c=2, geometric band ratio 16. Choose the admissible start w_1=H^3 and w_i=16^(i-1)w_1. Thus each prime marker q_i lies in the disjoint genuine prime band

    P_i={q prime: exp(w_i)<q<=exp(2w_i)},    1<=i<=K.

This is the same first-K band construction as R80 lead. All markers are larger than w=L^B and any prescribed M<=L^C for sufficiently large X. We use the same notation

    Y0=exp((3/2) sum_i w_i),   X/(2Y0)<h0<=X/Y0,
    h0=g h,    g=(r-2,M),     m=M/g,

where h is a six-unit integer coprime to the prescribed M, (M,6)=1, with r a unit class modulo M. The case M=1 is included. The marker product a=product_i q_i, with distinct slots determined uniquely by its prime factors, belongs to A(h) if and only if

    X<N=ah0+2<=2X,     ah0=5 mod6,      N=r mod M.

The entire ordinary candidate base is thus unchanged. Define

    A_*(h)=sum_{a in A(h)} 1/log N,
    C_w(N)=Lambda_w(N)=product_{p<=w} p/(p-1) * 1_{p does not divide N},
    K_h=3 product_{p>3}(1-1/(p-1)^2)
                          product_{p|h M,p>3}(1-1/(p-1))^(-1).

As proved in R80, A_*(h)>=c Y0/(L H^3 phi(m)), uniformly. Only the last marker is needed for that lower: for any choice of the first K-1 slots it has an actual full fixed-ratio interval inside its band. The comparison below uses this global lower after summing fibers, and does not require any lower for other individual fibers.

We prove the following stronger uniform marginal assertion. Fix any slot j, and any real or complex F(q_1,...,q_K) independent of q_j, with |F|<=1. Its other arguments may be arbitrarily correlated or selected using their actual full prime histories. F may depend on the fixed h or on X. Then for any fixed D>0, with B and the setup chosen sufficiently large as in R80,

    | sum_{a in A(h)} (C_w(N)-K_h) F(a)/log N |
                       << K_h A_*(h) L^(-D).                (1)

The constant is uniform in F and h and all prescribed residue states of the given size. In particular this is a full variation estimate for every proper subset of marker slots, for *the Cramér and ordinary candidate measures*, before the true prime comparison. Nothing about conditional distributions of the chosen marker histories in prime progressions is assumed.

## 2. Proof of the proper marginal comparison

Fix all markers except slot j, and put A'=product_{i!=j} q_i. The free q=q_j must be in the intersection

    I=(exp(w_j),exp(2w_j)] intersect
                ((X-2)/(h0 A'),(2X-2)/(h0 A')].

This interval can be very short, or empty. Skip empty fibers. If U is its upper endpoint, then U>=exp(w_j) and U<=4Y0/A'. All subsequent GRH estimates are **absolute** for this interval, including short intervals; none is normalized by its actual prime count. In particular

    sum_{nonempty fibers} U
      <= 4Y0 product_{i!=j} sum_{q in P_i}1/q
      <<_K Y0,                                              (2)

by ordinary prime Mertens on the fixed log-ratio bands. Since every U>=exp(H^3),

    sum_{nonempty fibers} sqrt(U) << Y0 exp(-H^3/2).          (3)

These are the bounds which allow a slot other than the last one to be used freely.

The two base sign/state constraints on q are one reduced congruence class modulo 3m. Indeed modulo m the class is ((r-2)/g)(h A')^(-1), since h and A' are units there and (r-2)/g is a unit modulo m. The sign fixes the class modulo 3 and all markers are odd. Primes dividing h0 or M, and 2,3, cannot divide N in this candidate state (for M use N=r mod M). For each other prime ell<=w, the excluded parent-divisibility condition on q removes exactly one reduced class modulo ell. This uses every factor of A' being above w, and the coefficient h0 A' invertible at these ell. The relevant set of ell is therefore determined by h,M alone, not by the fixed marker prefix or by the choice of free slot.

For each fiber use the positive test 1/log(h0 A' q+2). It has supremum and total variation O(1/L) on I, since N is in the specified parent dyad. Put

    I_0 = 1/phi(3m) integral_I dt/[log t log(h0 A' t+2)].

The base unsifted prime sum differs from I_0 by O(sqrt(U) polylog(U*3m)/L), by the uniform reduced-class prime progression estimate from Dirichlet GRH and partial summation. For the sieve intersections with squarefree d supported on the excluded primes, the congruence is one reduced class modulo 3md with (d,3m)=1. The main integral is exactly I_0/phi(d). No residue-dependent first moment is involved.

Use two Bonferroni truncations at adjacent degrees of order H. The reciprocal excluded-prime intensity is O(log H). The gap relative to the integral I_0 between the truncated scalar sums and their full survivor product S is at most

    (C log H)^(J+1)/(J+1)! = exp(-H log H+O(H loglog H)),    (4)

where J is an integer of order H. This bound is smaller than L^(-D) for every fixed D. All used d are at most exp(O_B(H^2)), and their number is at most this as well. The sums of GRH errors on the fiber are at most

    sqrt(U) exp(O(H^2))/L.                                 (5)

The same upper holds for the unsifted error. Multiplication by the model normalizer c_w=product_{p<=w}p/(p-1)=O(H) does not change their scale. The finite main c_w S is exactly the R80 local product: it differs from K_h by relative O(1/w+L/(w log w)) as in that proof, bounded by any requested L^(-D) on choosing B. Thus for every fiber, the error between its Cramér sum and K_h times its ordinary weighted candidate sum is bounded by the sum of:

* O(I_0 (c_w times the gap (4) + K_h L^(-D0))), with fixed D0 as large as required;
* O((K_h+c_w) sqrt(U) exp(O(H^2))/L).

Here the main estimate compares corresponding integrals instead of claiming a relative estimate in a fiber with too few primes. Since sum I_0 <= C Y0/(L H^3 phi(m)) by (2) and log q>=H^3, and sum sqrt(U) satisfies (3), division of the total error by K_h A_*(h), using its global positive lower, gives O(L^(-D)) for each chosen fixed D. In this division phi(m)<=L^C, K_h is bounded below by a positive constant, and exp(-H^3/2+O(H^2)) dominates all fixed powers in L, including the residue-size factor.

Finally F is constant within each free-slot fiber, of magnitude at most one. Multiply each fiber error by F and use the same absolute summed bound. This proves (1) for real or complex F, with no positivity requirement on it. In particular choosing F as the sign of the difference of the two projected measures on any proper subset proves the stated marginal variation estimate. Rescaling allows bounded F with a fixed extra logarithmic-power sup norm.

## 3. The full marker charge and the all-slot remainder

Let G be the fixed completely additive compensated observable of R67, or any actual completely additive real weight with |G(q)|<=C_G log q. Its value at a marker prime may depend arbitrarily on that prime's entire true history. Since the actual marker slots are disjoint, G(a)=sum_i G(q_i) holds exactly.

In particular each term of the first moment has a spare slot: with j different from i, apply (1) to F=G(q_i)/O(H^3). For any requested fixed D this yields, after absorbing the fixed power of H^3,

    sum C_w(N) G(a)/log N
       =K_h sum G(a)/log N + O(K_h A_*(h) L^(-D)).           (6)

This is an arbitrary-log normalized *absolute* first-moment comparison, not a relative estimate of a possibly vanishing signed mean. It is much smaller than the required o(1/H) mean bias at lambda approximately H/L. The same applies to all fixed moments of degree less than K, since every monomial of such degree uses at most that many distinct slots; some other slot remains free. The constants may depend on the fixed degree.

There is a cleaner full-weight argument which identifies exactly the remaining interaction. Fix any epsilon>0 and 0<=lambda<=L^(-epsilon), and write

    exp(-lambda G(a))=product_{i<=K} (1+u_i(q_i)),
    u_i(q)=exp(-lambda G(q))-1.

Uniformly in the markers,

    max_i ||u_i||_infty <<_K lambda H^3
                              <= O_K(L^(-epsilon) H^3)=o(1),

since w_i=16^(i-1)H^3 and K is fixed. Expand the product over all subsets J of the slots. For every proper subset J, some unused slot exists, so (1) applies to its entire product of u_i (by scaling, or simply |u_i|<=1 eventually). The only term with no spare slot is J={1,...,K}. Its difference between the two positive finite measures is bounded by its supremum times their combined mass:

    << K_h A_*(h) (C_K lambda H^3)^K.                      (7)

Here the unweighted Cramér total is (1) with F=1, or the original R80 estimate. Given any requested fixed D, take K>(D+2)/epsilon at the start, enlarging the admissible fixed K in the Hughes parameter order. Then (7) is O(K_h A_*(h) L^(-D)). The finitely many proper terms are also O(K_h A_* L^(-D)) by requesting a sufficiently larger fixed accuracy. We conclude, uniformly in h and lambda,

    sum_{a in A(h)} C_w(N) exp(-lambda G(a))/log N
       = K_h sum_{a in A(h)} exp(-lambda G(a))/log N
                                      (1+O(L^(-D))).        (8)

On the ordinary candidate set exp(-lambda G(a))=1+o(1) uniformly, so the normalized absolute estimate is indeed relative. The same argument applies to signed temperatures of magnitude at most L^(-epsilon) and to the original nonnegative raw additive marker costs. In particular it includes lambda of order H/L and of order sqrt(H/L).

A structural variant of (8) is worth recording: for a test product of arbitrary fixed bounded marker-slot functions on r<K specified slots times the moving full weight, leave those functions untouched and expand the remaining near-one factors. The only unhandled term uses all the remaining K-r slots, of size O((C_K lambda H^3)^(K-r)); all the other terms compare by (1). Choose K-r>(D+2)/epsilon for the same relative-scale absolute error. This gives joint comparisons for the genuine weighted marginals on any fixed number of designated marker slots on the model side, without assuming that G is independent of its own residue. It does not give a full marginal comparison when every slot bears an arbitrary fixed-amplitude nontrivial function, nor at temperatures where lambda H^3 fails to be small.

## 4. Actual prime-parent comparison with the original marker weight

For clarity retain the precise R80 reciprocal-log trick on the true-prime side. For each band choose

    T_i=max(1, sup_{q in P_i} exp(-lambda G(q))),
    xi(q)=exp(-lambda G(q))/T_i for q in P_i,

and xi(q)=1 on the other primes, extending completely multiplicatively. Then |xi|<=1, and on all allowed a, xi(a)=exp(-lambda G(a))/T, where T=product_i T_i=1+o(1) uniformly in the stated power-decaying range. The allowed coefficients for Hughes Theorem 36 include xi times a^(-t) for t>=0 and the Dirichlet marker characters for the fixed sign/state, as in R80. They can depend on X,lambda because the theorem is uniform for the bounded multiplicative coefficients. Integrate the absolute-cofactor discrepancy with h0^(-t) as in R80 to insert the exact weight 1/log(ah0), then replace by 1/log(ah0+2) at a power-small error. Multiply back by T=1+o(1). All proper prime powers again contribute only X^(1/2+o(1)), since the extra marker weight is uniformly bounded. The resulting absolute error over the h0 dyad is O(X L^(-A-1)) for any chosen fixed A, exactly as in R80.

Combining this with (8), the uniform ordinary candidate lower and Markov gives for every fixed pair D,E>0, outside O(V L^(-E)) h of the R80 setup,

    sum_{a in A(h), N prime} exp(-lambda G(a))
       =K_h sum_{a in A(h)} exp(-lambda G(a))/log N
                                           (1+O(L^(-D))).  (9)

This assertion is uniform in the choice of moving lambda in the stated range. The exceptional h set is for each prescribed lambda; it may depend on lambda. Simultaneous statements for any fixed polynomial-in-L number of specified temperatures/tests follow by union after paying that number in A. The conclusion for arbitrary real h-dependent choices of the true-prime coefficient is not claimed. The ordinary Cramér estimate (8), by contrast, is pointwise uniform in h and lambda. The prescribed finite residue-state union of R80 is equally available. For products of fixed polynomial-height high-prime endpoints use the same exact high-factor decoding as R80; for general h these remain genuine labelled incidences, not necessarily different parent root labels.

Take specifically the R67 compensation G=W-a_0(log-B_{Y_0}), with W=F_23 or the stated analogous observable whose high nonterminal shift discrepancy is O(1/p). At a large actual prime p=ah0+2 here, D(p)=ah0 is composite and the true recursion gives

    G(p)=G(ah0)+O(1/p)
        =G(h0)+G(a)+O(1/p).

For the displayed F_23 this follows because the local root reward is zero at p>23, B_{Y_0} is exactly additive through the children, and log(p-2)-log p=O(1/p). Consequently (9) multiplied by exp(-lambda G(h0)) yields a comparison of the **uncorrected true prime root weight** with the ordinary genuine shifted-predecessor forest weight:

    sum_{a in A(h), N prime} exp(-lambda G(N))
       = K_h sum_{a in A(h)} exp(-lambda G(ah0))/log N
                                          (1+O(L^(-D))).   (10)

There is no deletion of marker charge from either side. For W=F_23 one likewise has the uncorrected W version, even with no local O(1/p) error on the enumerated large nonterminal roots. A general additive G with merely bounded nonzero local shift discrepancy would need to retain that actual local reward for arbitrary-log precision; we do not silently set it to zero. On the right of (10) the arguments ah0=N-2 are actual integers and their complete additive histories, not claimed to equal G(N) when N is composite.

For a nonnegative extra weight on h, the comparison (10) may be normalized on the R80 weighted incidence population using the following explicit relative condition. Give the ordinary h law mass proportional to the right-hand side of (10) times the chosen external h weight and divide by A_*(h) if using the R80 normalized h projection. If this resulting h law has likelihood ratio bounded by a fixed power L^C relative to the ordinary uniform six-unit reference, the exceptional h mass is O(L^(C-E)). On every h, the corresponding true and ordinary weighted sums have ratio O(L), using the trivial prime count <=number of candidate markers, log N comparable to L, K_h bounded below, the marker weight 1+o(1) uniformly, and the local shift correction. The potentially huge outer factor exp(-lambda G(h0)) cancels from this pointwise ratio. With E chosen sufficiently large after C,D, and using the pointwise relative comparison on good h, the total weighted mass and normalized h projection compare to arbitrary fixed inverse-log precision. Similarly the comparison can be used on a supplied h subset with polynomial relative mass and controlled weights, rather than requiring a global smooth prime source. The very rare untruncated compensated full-Gibbs cases of R79/R80 have no known such retention condition.

Thus the R80 marker first-moment gap is resolved on its specified genuine marker-carrier population, including temperatures at which the naive O(lambda H^3) deterministic marker error greatly exceeds 1/L. The reason is an unused slot, not any new 1/H-accurate theorem for the shifted history of a single marker prime. Every proper marker marginal is accurately handled by the same existing GRH small-residue input; only the simultaneous all-slot interaction survives, and the moving small temperature makes it negligible at arbitrary fixed logarithmic precision. This is not an estimate on the full ordinary adjacent-prime carrier. For h>1 all the enumerated actual prime roots have composite shifted predecessor ah0; the proof therefore supplies neither a prime-pair extraction nor an independent positive signed terminal main term.
