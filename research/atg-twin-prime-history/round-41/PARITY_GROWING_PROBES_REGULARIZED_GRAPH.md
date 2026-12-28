# R41: growing-probe ideal kernels by regularized Gram projection, and a stretched-exponential-in-H physical norm

This strengthens the new fixed-group graph lemma of R40. In particular the character-frame step need not assume Siegel-Walfisz, GRH, or independence of a product's log cell and its residue. There is an actual graph pairing saving exp(-c H^a), 0<a<1/2, at the same natural endpoint norm scale. This is still L^{-o(1)} for L=log x, H=log L, and does not pay a fixed L-power density gap of the coupled prime distribution.

Primary graph formulas used below are the exact memory and ideal identities in [Section 3](https://raw.githubusercontent.com/openai/math/main/preprints/Weighted-Dilation-Graphs-Smooth-Shifted-Primes-and-Totient-Fibers-September-24-2026/build/sections/02-transference.tex) and [Section 4](https://raw.githubusercontent.com/openai/math/main/preprints/Weighted-Dilation-Graphs-Smooth-Shifted-Primes-and-Totient-Fibers-September-24-2026/build/sections/03-ideal-kernels.tex) of the 24 September 2026 companion. The new norm estimate is proved by changed parameter budgets, not by applying the original fixed-parameter theorem verbatim.

## 1. A comparison kernel without a character equidistribution hypothesis

Here is a finite probability-space fact. Given any law of a selected product D (including a law on its entire label tuple), restrict to one log cell I of positive mass nu and use its conditional probability law. Let phi_j be a finite list of functions of modulus <=1; they may be correlated, linearly dependent, or even identical under this law. Define F:C^K -> L^2(I) by F c=sum_j c_j phi_j, Gram G=F*F. For 0<epsilon<1 use the spectral inverse G_epsilon^{-1} on eigenvalues >=epsilon and zero on smaller eigenvalues. The integral operator

    P_epsilon=F G_epsilon^{-1} F*

is the orthogonal projection onto the corresponding image singular vectors. Thus ||P_epsilon||<=1, and for each column

    ||(1-P_epsilon) phi_j||_2^2
        = <e_j, G_{<epsilon} e_j> <=epsilon.                          (1)

This does not approximate the Gram matrix by the identity. The kernel K(D,X) is

    sum_{i,j} phi_i(X) (G_epsilon^{-1})_{ij} conjugate(phi_j(D)).

It has modulus <=K/epsilon and an expansion in K^2 separable terms, each coefficient <=1/epsilon. On the original probability space put this conditional kernel on the matching pair of cells, divide by nu, and set it zero on cells of mass below a specified threshold xi. The resulting block-diagonal operator is still a contraction. For each phi_j, its global approximation error is at most sqrt(epsilon+mass(discarded cells)), by (1) and orthogonal cell decomposition. Its supremum and total separated coefficient costs are bounded by the cell count times K^2/(epsilon xi). Its integrated absolute cost for each X is <=K/epsilon. No assertion of an independent or uniform residue law was made.

Apply this to all primitive characters of conductor <=Q, including conductor 1, with phi_j(D)=chi_j(D). All selected prime labels will exceed Q, so for any denominator r<=Q the characters modulo r induce some of these functions on the product law. The rational phase on units has a multiplicative expansion

    e(u X_A X_B/r)=sum_{chi mod r} c_chi chi(X_A)chi(X_B),
    sum |c_chi|<=sqrt(phi(r))<=sqrt(Q),

by normalized character Parseval. Applying the two projection kernels to the corresponding characters of the two independent products incurs L^2 error O(sqrt(epsilon+discarded mass) sqrt(Q)). This follows from (1), contraction on each factor, the triangle inequality and the exact independence of the two tuple spaces. Therefore the same bound holds in pairing against arbitrary product tuple tests of L^2 norm product, even when those tests depend on the complete ordered labels and not just the products. It applies also after multiplication by any slow phase of modulus one evaluated at X_A,X_B.

As in R40, for a specified Mellin frequency zeta multiply the auxiliary kernel by (X_A/D_A)^{i zeta}, and correspondingly in the other block. This cancels the auxiliary-product Mellin phase exactly to the raw-product Mellin phase, so matching log cells only needs to approximate the slowly varying *additive* irrational remainder phase. The coefficients may then depend on zeta but preserve the exact unused-coordinate structure. This is a graph construction for each frequency; it is not a license to pull a varying kernel outside the original cutoff Fourier integration.

## 2. Growing selection count in the ideal family

Use fixed nonempty small and big group blocks, as in R40, with all group prime labels between fixed powers L^{A_g} and L^{B_g} and reciprocal masses bounded above/below. Keep the small group number G_s fixed and ell_s>=1 fixed with ell_s G_s>1. In the big groups set

    0<a<1/2 fixed,     m=ceil(H^a),    T=m log(m+2),
    ell_b=m.

The shared J slots will be chosen much larger below. All big groups have M_b=J+ell_b, and small have M_s=J+ell_s. The original combinatorics is groupwise: t_g=ell_g+|C_g|, joint physical list measure V_g^{-M_g-t_g}, and the damping is q_0^{sum_g(omega_g(n)-M_g)/2} at each endpoint. Thus the transfer definitions and factorial normalization are read with their own per-group M_g; no fake common M is used. The small omitted-list count remains based only on ell_s. 

For up to m selected slots per big group, the product atom bound of (eq:ideal-product-atom) becomes

    rho(n) <= exp(O(T))/n,

since the factorial and fixed reciprocal mass normalizers contribute at most exp(O(m log(m+2))). The selected product has size in [L^{A_min}, L^{m sum B_g}]. Dyadic splitting therefore has O(mH) choices per product. At any specified dyads U,V, apply the original integer bilinear lemma after collapse to actual product values. Choose Q,S of size exp(C T), with sufficiently large fixed exponents C depending on the desired comparison precision exp(-C' T). Since T=o(H), both selected products greatly exceed every fixed power of these cutoffs, and the minor-arc bound

    exp(O(T)) (1/V+1/r+log(2r)/U+r log(2r)/(UV))^{1/2}

saves exp(-C' T) for Q<r<=UV/S, after enlarging Q,S. The same bound holds for the comparison tests after moving the two projections onto them: their operator norms are <=1 and paired cells preserve the dyadic sizes up to fixed factors. This is the part of the original proof that needs the factorial atom budget.

For r<=Q the preceding regularized Gram construction applies, since L^{A_min}>Q for large x. Choose its eigenvalue cutoff epsilon=exp(-C_e T) sufficiently small after Q. Choose log-cell width h=exp(-C_h T) small after epsilon,Q,S: the derivative of the additive remainder phase is O(S), and each integrated absolute kernel mass is at most exp(O(T)) from Section 1. Thus moving this phase between matched cells costs at most exp(-C'T). The cell count is O(mH/h); choose tiny-cell cutoff xi=exp(-C_x T) after h so their total discarded mass is exponentially small at the same required precision. Formula (1) and the rational expansion now give comparison error exp(-C'T), with arbitrary fixed C'. All the supremum and separated-expansion costs of the resulting kernels are exp(O(T)). This works for arbitrary frequencies with the explicit Mellin compensation above. It uses no SW or GRH for the character part, and no assumption about product distribution in a residue class conditional on its size.

There are at most exp(O(m G_b)) probe patterns and component subset choices in the original comparison/Hoeffding inclusion-exclusion, so choosing C' large absorbs their total error. The alternating cancellations themselves depend only on the unused source probes in block one and unused target probes in block two, which are unchanged. The bound (eq:ideal-hoeffding-fraction) holds with J large enough compared to (m+ell_b)^2. With ell_b=m it yields

    theta_m <= 2 (1/2)^m (1/2)^m = 2^{1-2m}.

For each of the two fixed nonempty big blocks the surviving unit component norm is at most theta_m^{|block|/2}. Thus for some fixed c_1>0, eventually

    sup_Theta ||T(Theta)|| <= exp(-c_1 m),
    sum_patterns sup |K_nu| <= exp(O(T)).                            (2)

Neither the number nor the absolute mass of the patterns is regarded as a constant. One can also keep ell_b fixed: m=H^a gives the familiar H^{-a ell_b |block|/2} scale; by taking fixed ell_b and group count large enough this supplies any desired fixed H-power. Allowing ell_b=m produces the stronger bound (2).

## 3. True physical moment at the growing-slot parameters

Use the groupwise definitions above and require ell_s G_s B_small < A_big, so every product of omitted small labels is smaller than every eligible big prime. All group primes are coprime to the graph shift. The same long-coset treatment and harmless polylog-group thinning of shift primes of R40 apply when needed (with all prime exponents >1 for power shifts and with separate restoration of any arithmetic group weight). Choose

    J=ceil(exp(C_J T)), R=ceil(J H^2), N=2R,
    B_mem=ceil(R H^3).

All logarithms of these parameters are O(T)=o(H), so their sizes are L^{o(1)}. Choose fixed C_J sufficiently large *after* the ideal kernel and absolute bounds.

The companion identities for memory particles, factorial adjoints, shared labels/auxiliary labels and the global distinct-birth rule remain exact with a variable M_g; each uses the actual number of slots in a single group. The required analytical bounds are as follows.

* **Absolute edge and ghost bounds.** Now t_g<=2m in a big group. For the count and weighted promotion factors in (eq:physical-count-bound) and (eq:promotion-count), the maximum of (z+t)^t times a fixed exponential damping in z is at most (C(t+1))^t. Together with the fixed V_g, transfer-subset count at most 4^{t_g}, constant memory weight to the power <=t_g, fresh mass <=2 per slot, and (2), this gives an absolute physical/weighted-memory row and column bound exp(O(T)), uniform in J. Ghost operations and doubled-birth ghosts still have constant bounds by (eq:ghost-schur-ratios), since group count and V_g are fixed. The clean small-group conditioning map also has constant bound, since ell_s is fixed.
* **Root CRT.** The log modulus of all active slots along a path is O(N J H)=exp(O(T))=L^{o(1)}. Factoring deterministic damping on its compatible active congruence, the sum of expectations of remaining factors X_p is O(N) (fixed total reciprocal mass), max E X_p=o(1), product expectation >=exp(-O(N)). Bonferroni at degree of order N T, with sufficiently large fixed constant, gives relative error smaller than exp(-D N T) for any prescribed D. This follows from the factorial tail at mean O(N), whose logarithmic gain per selected factor tends to infinity. The log number and log modulus of all truncated terms are exp(O(T))=o(L). Hence interval/coset rounding at any fixed positive power root length is negligible, including relative to the active congruence. The absolute path cost exp(O(N T)) is absorbed.
* **Tilts, collisions and memory truncation.** With P_* = min big prime >=L^{A_big}, N/P_*=o(1). The tilted product densities differ from one by O(J N/P_*) in the exponent; the free/active collision comparisons number O(m J) per fixed group count. Even after multiplying by exp(O(T)), these errors are exp(-A_big H+O(T)) and negligible relative to (2). The initial boundary mass is bounded. Stores number O(m N), and B_mem dominates both m N and N T. Doubling ghost births as in the original memory-tail proof bounds the truncated-away paths by exp(-c B_mem+O(m N+N T)), smaller than exp(-D m N) for every fixed D.
* **Dirty edge.** D_omit=binom(J+ell_s,ell_s)^{G_s} has log =ell_s G_s log J+O(1). Because only ell_s marks per small group are omitted, the size separation remains independent of J and of the big ell_b=m. The exact promotion-count argument gives dirty operator norm <=exp(O(T)) sqrt(B_mem/D_omit). Here log B_mem=log J+O(log H), ell_s G_s>1. Choose C_J large so this is exp(-c T); that is far smaller than (2).
* **Clean edge.** The conditioned Fourier translation argument uses the same ideal norm (2), a fixed small-map cost and the negligible tilt/ban perturbations already accounted for. Thus the full signed truncated edge has norm <=exp(-c_2 m) for some fixed c_2>0.

For distinct births, the number A_* of all possible addresses is bounded by O((N+1)(J+m+B_mem)) times fixed group count, so log A_*=O(T). Each dependent fresh integration still saves O(P_*^{-1}); this is uniform even though the affected local absolute bound now costs exp(O(T)). The original chronological imposed-equality argument therefore gives for a fixed rank-r collection exp(O(NT)) (C/P_*)^r. Choose rank threshold

    r_0=ceil(C' N T/H)

after the absolute bounds. Summing high ranks using total rank coefficient <=A_*^{2r} is negligible, at most exp(-c N T) with sufficiently large C'. For small rank, Fourier-impose the equalities at their birth addresses as in the original proof; only <=2r edges lose the signed contraction, and the absolute cost of each affected operation is exp(O(T)). The combined coefficient count, affected-operation loss, and cost of removing their clean contractions is bounded by

    exp(O(r_0(T+m))) = exp(O(N T^2/H)) = exp(o(N)),

since a<1/2. Unaffected edges give exp(-c_2 m) and ghost factors cost constant per visit, so the small-rank sum is <=exp(-c_3 m N) for fixed c_3>0. This explicitly pays the rank count and all growing probe costs. The use of H-scale rather than L-scale moments is essential. Restoring the memory tail, CRT step and closure Fourier identity yields the actual root moment

    (1/|I|) sum_{n in I} <u_n,(A A*)^R u_n> <= exp(-2 c_4 m R)        (3)

for a fixed c_4>0, in the same position or long-coset normalization as R40. The return condition is the actual equality of positions, not equality of all lists. This is not a model moment.

Finally the mark-independent endpoint pairing uses the same localized spectral Holder from R40. Maximum step log in the index is O(JH), and R=JH^2 absorbs this and the log sup endpoint bound O(H). For natural upper norm bounds N_f,N_g with N_f>=X^{1/2}L^{-C}, and a mark-independent endpoint clipped to sup<=L^C, (3) gives

    |<f,A g>| <= exp(-c_5 H^a) N_f N_g                                (4)

for fixed c_5>0 (uniform in these scales). Coset summation proceeds by Holder on squared norms as before. For the actual divisor-bounded endpoint class, fixed high divisor moments allow clipping with any desired inverse-L-power error: each physical marked product has size x^{o(1)}, its reciprocal normalized list sum <=1, and the absolute operator cost exp(O(T))=L^{o(1)}. Thus (4) really is stronger than constant accuracy at that norm normalization. It is still much weaker than an inverse fixed positive power of L.

## 4. Compatible exact-count group masks and the unresolved density gap

The exact-count projection from R40 remains legal: set each physical group to exactly M_g distinct prime divisors and group-squarefree. The shared removal turns this into raw exact ell_g and comparison exact t_g, with negligible collision restoration because J^2/P_min=exp(O(T)-A_min H)=o(1). Complete separation of a removed small marked prime still needs the genuine square-divisor error identified in R40, not a formal assertion that orthogonality removed it.

On the actual raw exact-count group carrier, the weighted group mass, for choices of ell_g distinct primes, is

    ell_g! V_g^{-ell_g} sum_{unordered distinct ell_g labels} 1/prod p
        = Prob(all ell_g harmonic label draws distinct)=1-o(1)

uniformly in the fixed number of groups; m^2/P_min=o(1) suffices. The weight magnitude is exp(O(T))=L^{o(1)}, and the group product has log size O(mH)=o(L). One may choose small group number odd and ell_s=1, big group number even, to make the total exact group multiplicity odd; with a fixed even number of positive-power ordinary slots this retains the true squarefree integer supply of size comparable to x/L under the weight. This is not a shifted-prime lower bound. In the R39 free determinant cylinder, the growing group-list moduli and absolute number of lists have log O(mH), hence are x^{o(1)}; the exact group absence/squarefree conditions are still amenable to its adaptive local CRT expansion inside any strict power-height margin. The arbitrary ordinary coefficients are not treated by this observation.

The independent natural endpoint calculation of the tensor approach has a remaining joint-density factor of order sqrt(H_h H_h')/L^2 relative to the product of the two individual norm bounds, where H_h,H_h' are the specified ordinary-profile harmonic masses. When that factor has a negative fixed L-power (as in the stated switched setting), exp(-c H^a)=L^{-o(1)} does not pay it. The primitive determinant mask, actual shift/e support and further prime restrictions have additional costs as well. Thus (4) does not close the weighted switched upper comparison. A joint-support-sensitive signed estimate, or a true L-power (rather than H-power or exp(-H^a)) relative gain, is still needed.

## 5. Why the same proof does not give the L-power target by setting m~H

The Hoeffding upper bound with ell_b comparable to m~H would indeed reach exp(-c H)=L^{-c}, while keeping ell_s fixed would not violate the omitted small-product separation. But the other estimates cannot be left unchanged:

* The uniform selected-product atom factor and physical falling-factorial row cost used above have logarithmic bound O(m log m)=O(H log H). The crude kernel proof then needs Q,S of this larger exponential scale, no longer less than a singleton label of size L^A. This affects the minor integer-bilinear argument and the unit assumption in the rational expansion. The regularized Gram projection fixes near dependence of characters, not the unbalanced singleton-versus-many-slot minor estimate or nonunit rows.
* Even ignoring that issue, the absolute path budget exp(O(N m log m)) with polylog minimum prime P_*=exp(A H) makes the high-rank threshold N m log m/H no longer a small fraction of N. The low-rank affected-operator and address-count losses in the above proof are not absorbable. With growing J chosen to suppress dirty terms at that absolute cost, the CRT height budget may also cease to be subpower. 
* These are explicit limitations of the proof bounds, not a proof that all growing-slot families must fail. A better product distribution estimate for high-factor tuples paired with singleton tuples, a new factorized operator bound at large denominators, or a redesigned absolute memory normalization would be needed. A stronger prime-character input alone is insufficient to justify all of them. In particular no GRH claim about the true determinant-weighted comparison is being made.

The new regularized comparison and stretched physical saving are unconditional within the defined synthetic graph, with genuine prime labels and actual integer motion. They expose the additional arithmetic density gap rather than solving it. Twin-prime infinitude remains open.
