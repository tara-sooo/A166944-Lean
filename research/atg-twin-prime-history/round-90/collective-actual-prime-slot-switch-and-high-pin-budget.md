# R90: collective genuine prime-slot switch, complete source profile and enlarged joint high-pin budget

This strengthens R89's one-free-prime comparison to a fixed finite product of original genuine prime slots. It gives the complete actual ordinary profile on one endpoint throughout the R85 strict small-row regime, with room for a fixed positive-power product of genuine additional high pins on the other endpoint, as well as its growing exact low profile. It also sharpens the low exact absence cutoff. It does not compare two complete high ordinary profiles or true opposite primals. The proof is independent of the moving-probe unlabelled graph argument of arithmetic R86--R87; it uses the same earlier actual R85 centered-row premise and external Dirichlet GRH.

## 1. Original branch and collective free-product geometry

Retain the R89 actual raw occurrence, physical shared product D_g, high common label lambda modulo Q and root residue v modulo Q_s:

    N'=N+K D_g,
    N/D_g=m_0 h, N'/D_g=m_1 h',    e=(m_0-m_1)/(2k),
    K=3k,  high pin and exact inverse n as in R85.

All original high-pin and group-pruning hypotheses are those of R85, including superlog Q when invoking its actual matching pruning and the fixed-power rough row support. The physical height X=x^{1+o(1)}, log x=L, H=log L, and

    U^4<=X x^-eta,    m_0,m_1~U=x^u,    eta>0 fixed.              (1)

The real centered row alpha satisfies R85 (5) on reduced classes modulo polynomially bounded M, uniformly in subintervals,

    |sum alpha_m/m| <= x^-c L^C                                 (2)

for some fixed c>0. Use the original retained branch Mellin phases and fixed-log smooth row/root cutoffs. As in R89, the source coefficient is the actual original separated labelled-slot coefficient, not an arbitrary bounded function of the free high prime values. We do not use a conjectural full untruncated high-pin Fourier tail.

For clarity the prime geometry from #011 build/sections/04-weights.tex (wt:geometry) is

    s'=1/[r0(c1+c2)], c1=1,c2=6/5,
    log p in [c1 s' 2^-j L,c2 s' 2^-j L] for the r0 slots of Q_j.

Re-expand the actual source h ordinary coefficient as its original labelled slot sum, including the factorial normalizations and the fixed-phase designated slot (05-type-ii.tex, ti:slot-frequencies and ti:separated-bilinear). Repetitions are permitted. Choose a FIXED integer J>=2 and leave free **all source h slots in bands Q_0,...,Q_J**. Fix all other actual source ordinary factors and its exact source group-supported part, writing

    h=A R,       R=r_1 ... r_ell,

where the r_i are genuine primes in their own prescribed original bands, with their original separated factors r_i^{it_i}, |t_i|<=L^C. The arity ell depends on the fixed allocation branch, but is at most the fixed r0(J+1). A designated slot in this set is simply one of these free slots with its given prime interval and phase; it is not deleted. A includes all the remaining actual labelled source factors, including the other designation if outside the set, and the whole source group part. The actual e coefficient was removed by the original Cauchy majorant; as in R88--R89, an exact low e-profile is an additional test only.

The total MINIMUM log height of all original top J+1 bands, divided by L, is

    A_J = r0 c1 s' sum_{j=0}^J 2^-j
        = [2c1/(c1+c2)](1-2^(-J-1)).                         (3)

It tends to 10/11=.90909... . For a branch with nonempty original e support, the sum of the minimum logarithmic heights of its top-band slots assigned to e is at most log e <= log U+o(L). (A branch unable to have such an e contributes zero before Cauchy.) Thus every free source product in the branch has log height at least (A_J-u-o(1))L. Split the prime slots into their fixed-ratio dyadic intervals I_i, with heights R_i. The number of tuples of such intervals is at most O(L^ell), a fixed log power; none of the subsequent estimates require a moving arity. Set R_*=prod_i R_i. On the actual smooth physical support,

    R_* asymp X/(D_g A U),     R_*>=x^(A_J-u-o(1)).               (4)

Each R_i is polynomially large with fixed lower exponent c1 s' 2^-J>0. The lower bound in (4) uses the genuine original allocation and holds also when some of the top slots were assigned to e; we do not require the entire Q_0 band to sit in h.

The opposite endpoint is the genuine reconstructed integer

    h'=(m_0 A R+K)/m_1.                                        (5)

We keep all of R88's growing exact low profile on h', optionally the low e-test, and allow fixed actual additional polynomial-height ordinary prime marks of h' whose total positive-power pin product is P_high<=x^theta. Their prescribed valuation powers count in this product. Each such additional high target prime is, as in R89, below the fixed row roughness threshold and disjoint from the original high-pin/group primes, the optional extra e-prime modulus and other fixed periodic masks; thus it is a unit relative to both rows, and its CRT modulus does not duplicate those other pins. Moderate extra e marks have the R85 row-centering budget. The strict free-product margin is

    3u+2theta < A_J - epsilon                                  (6)

with a fixed epsilon>0. For theta=0 and J=2, A_J=(10/11)(7/8)=35/44=.79545...>3/4, so the margin is available throughout (1). In contrast R89 needed u<tau0/2 with a fixed slack for one free slot. At u approaching 1/4, taking fixed J larger permits any theta< (10/11-3/4)/2=7/88=.07954..., with slack. These are actual target marked-prime products, not a hypothetical positive-power AP comparison of arbitrary two-prime indicators.

## 2. Collective one-product progression theorem from GRH

We state explicitly the new analytic input and its elementary proof from individual GRH prime-character bounds. Fix actual dyadic prime intervals I_i at heights R_i with fixed positive polynomial lower exponents, ell fixed, and actual frequencies |t_i|<=L^C. Let M be a polynomially bounded modulus and a a unit class. Let b(s) be a smooth compactly supported function of s=log((prod r_i)/R_*), possibly depending on the two rows and other retained smooth parameters, with each fixed derivative bounded by a fixed power of L as in R85. Then

    sum_{r_i in I_i true primes, prod r_i=a mod M}
                (prod r_i^{it_i}) b(log(prod r_i/R_*))
       = (1/phi(M)) sum_{r_i in I_i true primes, (prod r_i,M)=1}
                (prod r_i^{it_i}) b(log(prod r_i/R_*))
                        + O(R_*^(1/2) L^C).                    (7)

The principal term keeps the EXACT product tuple law with all individual genuine primes and repetitions; replacing it by independent integer factors is unnecessary and not done.

Proof: expand the reduced residue indicator by the normalized characters modulo M, and write b by Fourier inversion on the real log coordinate. For every nonprincipal character, under external Dirichlet GRH the standard explicit formula for the ordinary prime character sum, followed by partial summation, gives

    |sum_{r_i in I_i} chi(r_i) r_i^{i(t_i+t)}|
                      <= C sqrt(R_i) L^C (1+|t|).

The formula is valid for imprimitive nonprincipal characters as well (remove primes dividing the modulus; the extra logarithmic cost is harmless). This estimate for arbitrary real t uses only the derivative of the power phase, not a uniform high-t cancellation claim. Independence of the TUPLE indexing gives a product of these individual character sums, bounded by sqrt(R_*) L^C (1+|t|)^ell. Because ell is fixed, sufficiently many FIXED integrations by parts in the smooth compactly supported b give

    integral |bhat(t)|(1+|t|)^ell dt <= L^C.

Thus the t integral is bounded at sqrt(R_*) L^C, without a moving-frequency truncation or its tail. The normalized character coefficients have total mass one. The principal character gives exactly the unit-product sum in (7). This proves (7) under the same GRH external specialization used in R89.

The positive reference total in the principal sum is O(R_*/L^ell) by the ordinary prime upper bound on the fixed dyadic intervals. We compare the error to the full reference scale R_*/(phi(M)L^ell), not to an arbitrarily tiny or sign-canceling individual main. Whenever M<=sqrt(R_*) x^-delta with fixed delta>0, the error is fixed-power-small relative to this reference. This is the collective gain: even if M exceeds every single free slot's square-root height, the product has sufficient character cancellation. We never ask for a simultaneous two-prime affine count.

## 3. Literal target masks and relative summation

For fixed A,D_g and actual rows, integrality in (5) forces

    R=-K(m_0 A)^(-1) mod m_1.

If A or the other row shares a prime with m_1, the actual relation is incompatible: that shared row prime (>x^sigma) would divide K=x^o(1). Otherwise this is a reduced class. The original common-label root residue v gives the additional reduced class modulo Q_s when the source is a unit at s. On the other endpoint, each R88 low literal or chosen moderate high mark p^a|h' outside the exceptional/group primes forces R=-K(m_0 A)^(-1) mod p^a if p does not divide A. At primes dividing A the target is forced unit because K is a unit there; incompatible positive target valuations are zero and their absence is automatic. The optional e literal p^b|e remains a separate row condition on m_0-m_1. All exceptional p|2k Q_s lifts are read using the exact same finite periodic cap of R88--R89 and merged root/row residues. Product-unit classes require every free slot unit at the modulus; this is exactly enforced by (7), including when a genuine target high pin equals one of the possible source free primes. No spurious nonunit contribution is retained.

The same target group-law treatment as in R89 applies. The source group part is entirely known from A_P and D_g, and its raw marks and signed damping are exact. Target additional group hits on available primes force reduced product residues; fresh target primes have conditional reciprocal cost 1/(p-1) and a higher lift costs 1/p. Group primes dividing D_g are the forced shared marks, not new density factors; their additional valuations are treated by the genuine inner congruence. The target group hit list, damping and parity expectations can be handled by the conditional CRT Bonferroni expansion of R85/R89, summing under the fixed-log harmonic normalizer. Its extra modulus remains x^o(1). The low profile of R88 uses actual positive partial prime-power lists and forbidden one-step higher powers/nonchosen primes; adding degree O(H^2) has subpower modulus and arbitrary-log relative positive gap, as in that proof. Here the positive reference densities are the reduced-unit factors of (7), rather than an integer uniform root count; 1/(p-1) has the same harmonic bound and coincides with the actual residue-progression requirement.

For every retained expansion term the combined product residue modulus has

    M <= U P_high x^o(1) <= x^(u+theta+o(1)).

Equations (4),(6) imply M<=sqrt(R_*) x^-delta with fixed delta>0. Thus (7) is uniformly relative to the full positive reference for every literal. The selected high positive marks need only satisfy the product budget, not a separate free-prime AP bound for each individual source slot. The relative error estimate absorbs the actual low/group expansions: their absolute harmonic sums are at most fixed log powers and their modulus in this step is already included in the strict margin. No polynomial number of high factor choices multiplies an unnormalized error.

For details of the same X/phi(Q) normalization, fix A,D_g and the additional target-active group prime-power product A_t, as in R89. For fixed root residue v and common lambda, the m_1 class has count O(U/Q) up to log factors, while m_0 has O(U/(Q P_e)) given the extra genuine e pins. The full reference product progression main is bounded by R_*/(phi(m_1) phi(Q_s) times its extra reciprocal pin moduli times L^ell). With (4), summing v,lambda and both rows gives upper

    C X L^C/[phi(Q) D_g A P_e P_h' P_high A_t]                 (8)

for the selected actual literal configurations; here P_h' denotes the other target low positive powers, with the same appropriate enlargement on adding positive forbidden literals. Euler corrections p/(p-1) are included in the fixed log factors. Summing periodic residue partitions in a positive bound recovers the total reference density. Any compatibility failure is zero. In particular (8) is a relative harmonic normalization at the physical pin scale; we do not multiply each discarded prime test by a generic endpoint mass X.

For the signed principal term of (7), fix A,D_g, m_1, the exact compatible CRT residue classes and group configurations. The modulus M and all its unit-product conditions are independent of the variable m_0 within that partition. The unit-product tuple support, fixed dyadic intervals and its phase coefficients do not move with m_0. Dependence on m_0 in the principal sum is only in the retained smooth cutoffs and explicit row phases. Thus its derivatives in log m_0 are bounded by R_* L^C/L^ell. The m_0 factor in the reference density remains R_*~X/(D_g A U); multiply the smooth weight by m_0/U when using the harmonic discrepancy (2) by partial summation. This gives a fixed-power saving relative to its positive row class. A noncoprime m_0,m_1 term is incompatible; excluding all such m_0 from the signed progression costs a power-small fraction, as in R89, using the finitely many row primes >x^sigma and that the actual extra e row-class modulus has the original strict centering margin. Subpower residue splits are absorbed by the signed power saving. The other row's actual bounded coefficient has not been replaced by a centered test.

After this main and error bound, sum over the fixed actual source tuples in A with reciprocal weights and their actual phase/factorial coefficients. Their total is at most L^C by the genuine per-band harmonic masses and count of fixed labelled slots. The source group-supported part in A has Euler divisor-power harmonic mass L^C; the shared D_g and additional target group-mark choices have the original reciprocal masses, as detailed in R89. This retains the entire original source high ordinary support, not just a prefix. The extra dyadic cells for the fixed number of free slots also cost a fixed log power. Target marked-prime and low-list absolute sums are exactly their reciprocal products in (8), including multipowers and literal subsets. Thus the signed raw sum is O_D(X L^-D/phi(Q)) for every fixed D. The actual weighted branching/ambiguity deletion of R85 still applies, since the complete original source slot coefficient and added bounded profile tests satisfy its physical divisor-power bounds. We have obtained the same relative signed result on the isolated actual matching.

## 4. A stronger exact low absence cutoff (independent of the fixed arity gain)

For completeness we can enlarge R88's exact low-profile cutoff without leaving subpower modulus. This also applies to the elementary long-cylinder proof of R88. Let f_0(H)->infinity be a slowly growing fixed function, for example log log H, and take a gap-aligned ordinary-band cutoff with

    log z = asymp L log H/[H f_0(H)].

As before, its whole actual selected ordinary product has log height O(log z), since each band has bounded arity and the band log heights are geometric. Split all unwanted prime literals up to z into disjoint log-geometric blocks, with interval for log p between e^-j log z and e^(-j-1) log z; each block has bounded reciprocal hazard, including the finitely many literal types per prime. Ignore the original group palette and keep exceptional primes in their periodic cap as in R88. With the even Bonferroni polynomial U_j and preceding odd L_j of each block, use the pointwise inequalities

    0<=prod U_j - I(no unwanted hits)
            <= sum_j (U_j-L_j) prod_{i!=j} U_i.

The other factors U_i are nonnegative. Expand this positive gap only against absolute errors. Take the even rank in every block to be R0 asymp C_D H/log H for a fixed sufficiently large C_D chosen after the desired log saving. The relative literal cost in any block is at most C, so its gap contributes C^R0/R0!, exponentially small in C_D H; choosing C_D large beats all fixed-log harmonic and coefficient sums (there are O(H) blocks). The absolute sum of the other degree-truncated block weights is bounded by exp(O(H))=L^C as before, because each extra literal is paid in its actual reciprocal product. The combined log modulus of any term of the product/gap is bounded by

    O(log z)+ R0 sum_{j>=0} e^-j log z
                         = O(C_D L/f_0(H))=o(L).

Thus all moduli are subpower for every fixed desired log precision. This is a sharper exact ordinary low cutoff than exp(L/H^B), without new assumptions on high coefficients. For the collective switch of sections 1--3 it stays within the same fixed strict margin (6). It does not pay a genuinely fixed-positive-power exact absence cutoff; for such a cutoff a growing Bonferroni rank would consume the polynomial margin unless another actual comparison supplied the negative tests.

## 5. What is enlarged, and the actual remaining capacity limit

In R89 the entire source profile could be retained only at U smaller than half the exponent of one Q_0 slot. The collective switch above pays that full profile for every strict R85 small-row cell (1), and **simultaneously** retains an additional genuine positive-power target pin product (6), plus the enlarged complete low factorization/absence conditions. Source top ordinary arity is fixed before x, despite its larger combined height. This is a relative actual high-mark joint improvement, not the independent moving-probe superlog graph proof.

It does not amount to retaining every target high profile. In particular:

* a common polynomial-height ordinary free prime on both stripped endpoints is impossible: gcd(h,h') divides the nonzero K in the determinant equation, whereas K is subpower. Physical shared group marks are different and already accounted for;
* even allowing all source slots to be free, their product is <=X/U times subpower factors. If one pins the entire target ordinary product P_h' with log height log(X/U)+o(L), the modulus m_1 P_h' is X^{1+o(1)}, while the collective square-root progression range in (7) is at most (X/U)^{1/2+o(1)}. Thus simply extending the same conditioning to the entire target destroys its relative prime-product comparison. This is the collective counterpart of R88's root CRT obstruction;
* if one leaves free substantial products R,S on both sides, the actual determinant becomes m_1 B S-m_0 A R=K with BOTH independent prime-slot products now required in a coupled affine equality. Integer solution length for R after fixing other products and rows is of order RS/X; it can be genuinely long if RS>X x^delta. This avoids the at-most-one-integer obstruction for two SINGLE ordinary slots of R89. But (7) is only a progression distribution of one product, not a correlation of two actual supported product weights at that equality. It does not transfer the other target product weight or its sign after the conditioning. If instead one fixes the exact target product S as well, the equality determines the source integer R and there is no free progression.

Therefore a true high joint signed correlation of two collective product variables, or a replacement that removes the free target product with controlled actual error, is still required. The new relative source-complete and enlarged target-mark comparison makes that residual smaller in genuine arithmetic; it makes no assertion of a both-complete relative theorem at general superlog Q. The unlabelled moving-profile result of arithmetic R86--R87 may supply another route in its own audited superlog range, but is not invoked here. No new adjacent true-prime lower or conjecture resolution follows.
