# R74: opposite roughness up to W, exact residual and a separation-cost lower bound

This revisits the positive true-prime extraction of #011 and its R44 fixed-class/logrough extension on the unchanged full A. There is a genuine non-effective moving-cutoff lower, but no explicit superpolylogarithmic cutoff such as exp(H^3) from the printed Type II alone. We locate the only remaining subtraction, and prove a quantitative obstruction to replacing it by a log-cost generic separable upper or lower sieve. The obstruction is on actual ordinary prime pairs, not a counterexample to the desired signed comparison on A.

## 1. Common full-A normalization and all the nonbilinear steps

Use the orientation P=2u+1 extracted prime, N=P+2=2u+3, and the fixed admissible class C of R44 (or exchange the two forms by the already audited shift adaptation). Retain the actual a_x(u)=A(u)Psi(u/x) without replacing any of its factors. Put L=log x, H=log L, W=exp(sqrt L), and let L^Aw <= z <= W. Set

    J_z=1_(P^-(N)>z),    S_z=X_A/(phi(C) L log z).
    V1_C(t)=prod_(p<=t,p outside C)(1-1/(p-1)),
    K_C(z)=prod_(p<=z,p outside C)(1-1/(p-2)).

Products here are over non-fixed odd primes >=5; the finitely many fixed primes and all unit/progression constants remain in the same R44 class convention. In particular V1_C(t)~c_C/log t and K_C(z)~c'_C/log z with positive constants. The two zero-root conditions on u are distinct unit roots for each non-fixed p>=5. Their conditional density after excluding P=0 is 1/(p-2).

Take the original fixed b_1,kappa, finite mesh (gamma,gamma'] in (b_1,1/2-kappa], with the strict factor-height margin b_*=b_1/3. Constants for the balanced upper can be fixed independently of z,b_1 and of the eventual proxy precision. The R29/R44 maximal unit-class congruence remainder, with the existing divisor weight to sum the two-root expansions and the fixed class C, applies to the following operations:

* Initial positive presieve: ban P=0 up to x^b1 and N=0 up to z. At a prime <=z the bad union has density 2/(p-1); otherwise density 1/(p-1). Apply the original §07 block lower sieve with h an even integer ~c/b1 and level x^(b1(4h+2)), chosen inside the strict <1/2 margin. The sum of root multiplicities is covered by the divisor-weighted remainder. The product factors exactly as V1_C(x^b1) K_C(z). Thus the initial mass is at least

    (X_A/phi(C)) V1_C(x^b1) K_C(z) (1-O(exp(-c/b1))-o(1)).

  The error is relative also to the smaller z-product: the existing absolute congruence remainder is smaller than X_A L^-3, whereas the main here is of order X_A/(b1 L log z).

* Conditional compact least-prime pin: n actual prime in a mesh bin, n|P, and impose P W-rough and N z-rough. Since n>W, all small CRT conditions are disjoint from n. Use the same joint local root count and grow h~H^2, support W^O(H^2)=x^o. The exact main summed over n is

    (X_A/phi(C)) V1_C(W) K_C(z) (log(gamma'/gamma)+o(1)).

  Every congruence modulus apart from C is n multiplied by a squarefree W-smooth divisor, its unique prime above W is n. It lies below x^(1/2-kappa+o(1)) inside the fixed congruence margin; multiple allowed residues only cost the retained divisor weight. The summed principal correction and the nonprincipal remainder are negligible relative to this main. This is an exact true count on the *not-yet-prime-extracted* full A. No conditioning on Pprime has been used.

* Final balanced composites, P with least factor >x^(1/2-kappa): both literal factors are true primes. Use the R64 direct positive two-factor boxes, now retaining N rough to z. For each original micro assignment D1 and its random group mask, the two-factor sieve bans the two coordinate zeros up to x^theta, the old banned-u unit product (mn=1), and the different product mn=-2 up to z. At non-fixed primes the two unit products are distinct and disjoint from coordinate zeros. Choose the fixed positive theta as in the balanced box proof, reduced if needed to pay the fixed dimension-four upper-sieve support and CRT rounding. For z<=W<x^theta the local product gives V(x^theta)^2 V(x^theta) V(z) up to a convergent correction and the original group-mask/assignment factors; primes in D1 have bounded product corrections as before. Thus each balanced dyad costs O(X_A/(L^2 log z)) including the assignment sum, with power-saving rounding. Summing O(kappa L+1) dyads gives a uniform O((kappa+1/L)S_z). Fix kappa sufficiently small after the fixed box constants and before b1. There is no Type II replacement needed for these balanced pairs. This is the earlier direct R64 method with its true opposite cutoff retained, not an extra prime-density factor after prime extraction.

The conditional compact formula times the ordinary rough proxy B_gamma(m) of original §07 gives the unbalanced MODEL upper with coefficient D_b1(1)-1+1/10, relative to (X_A/phi(C)) c_C K_C(z)/L. The initial coefficient is e^-gamma_E/b1 up to the small fundamental-lemma error, with exactly the same c_C K_C(z) factor. The original Buchstab inequality and fixed mesh therefore leave a fixed positive multiple of S_z, provided the following ONE-SIDED compact replacement error is smaller than that margin:

    E_z = sum_bins sum_(mn=P,n true prime in bin)
          a_x(u) 1_C [ I_gamma(m)-B_gamma(m) ] J_z(u).       (1)

It is enough to show E_z <= eps S_z for one sufficiently small positive fixed eps (or o(S_z)). The unbalanced upper counts all allowed divisors, including a repeated least prime, as in original §07. All dyadic cutoffs and full-cell definitions are unchanged. No need to prove an absolute relative law for all opposite pins, or to replace the tested n by a proxy. The initial and conditional CRT budgets and the balanced direct subtraction already allow z=W on the same full A. The signed residual (1) is on the strict FIXED polynomial factor range, unlike the unit endpoint of R73. This gives a concrete and narrower prerequisite for a W-rough true-neighbor lower B_T H/sqrt L; even that lower would not itself evaluate the R73 missing-prime boundary.

## 2. Uniform absolute pinned replacement, not a relative sum

Use the published Dirichlet GRH specialization of #384 as an external theorem. For a squarefree d with all prime divisors <=W, d<=exp(o(L)) on a prescribed subpower envelope, the opposite pin d|N is mn=-2 (mod d) in (1). Exclude the fixed incompatible primes; on the other primes this is a unit congruence. Both m,n in (1) with nonzero row/companion coefficient are W-rough (n is a genuine polynomial-height prime). Thus character orthogonality expresses it exactly by the normalized sum of factors chi(m)chi(n), with total coefficient mass 1 per d. The fixed class similarly gives a fixed number or bounded normalized sum of twists.

The sequence alpha_m=(I_gamma-B_gamma)(m) chi(m), restricted to its actual dyad, still satisfies the ordinary discrepancy hypothesis (ti:actual-discrepancy) of #011 §05 for every prescribed FIXED B and sufficiently fine fixed full-cell precision. To see this, multiply by the logarithmic-modulus test character. If the resulting primitive character is principal, its coprime exclusions are inert on the W-rough support, so the exact cell centering and the original Mellin estimate apply. In the nonprincipal case all moduli and analytic conductors are subpower (the Mellin frequency is logarithmic); the GRH prime AP character bound is uniform O(sqrt R L^C) on ordinary intervals of height R. For W-rough composite counts decompose by the genuine largest prime, allowing multiplicities elsewhere, uniquely choosing that prime's value and the remaining integer. The final prime has height >=W, and its admissible interval (including the lower bound by the next largest factor and the upper/lower cell endpoints) is literal. The GRH error summed over the complementary integer is at most O(M W^-1/2 L^C): indeed for complementary a<=CM/W, sum sqrt(M/a) << M/sqrt W. The harmonic and logarithmic Mellin versions follow by partial summation; the bounded cell ratio is constant on each full cell, and summing the fixed logarithmic number of cells still gives arbitrary-log saving. A rough cutoff x^gamma only shortens the allowable factor/prime range. A factor of 2 from endpoints is harmless. This proves the twisted ordinary discrepancy uniformly, without imposing a new true-prime estimate.

The original fixed Type II theorem therefore gives, for each such d, an absolute O_D(x L^-D), for every fixed D, for the corresponding compact replacement (accounting for the O(L) dyads by increasing D). It does not contain 1/d. The fact that the character modulus itself can be subpower here does NOT enlarge the original graph's shift range: it is inserted on the ordinary row and companion before invoking the fixed theorem.

A block sieve majorizing J_z can use coefficients bounded by one and support z^O(H^2); model omission and conditional CRT errors are already handled as above. But the sum of these absolute Type II errors is not paid for z=exp(H^3) or W. Even the first-order ordinary expansion contains a number of prime pins larger than every fixed power of L. This is a failure of the quoted bound to certify the combined error, not a lower bound on that actual error.

Alternatively retaining a single d-pin throughout the original Cauchy gives a useful exact observation but not a remedy. Both endpoints m,n and m',n satisfy opposite pins; since d is coprime to 6, e,n are units mod d (d|N gives u nonzero), and the determinant relation m'-m=2ek implies d|k. At the original E=U L^-K0, |k|<=O(L^(K0+Cs)); hence if d is larger there are no offdiagonals for the SAME pin. The diagonal, even with its natural actual divisor-count harmonic saving O(x L^C/d), gives only a square-root 1/sqrt(d) after the original Cauchy. Here the pin version of (ti:diagonal) is justified by Cauchy on P=-2 mod d followed by the classical Shiu upper bound for fixed moments of tau(P) and tau(P-1) in their respective reduced progression classes: both classes are units since (d,6)=1, and the interval has height x with d=x^o, so its fixed polynomial length and modulus margins hold. Equivalently one may use the earlier R27 divisor-moment pin bound. This is a positive upper and not an asymptotic. It does not pay the required absolute sum. Cross terms from DIFFERENT pins need not have d|k. Adapting E to d restores those high shifts, precisely the previous R27 issue. The diagonal observation alone is not a subpower-level extraction.

For any nonnegative or signed family of pins with bounded fixed log-power total coefficient mass, the previous uniform absolute replacement legitimately still sums. That includes a fixed log cutoff L^A, with A chosen first, and permits the known R44/R73 true lower of order S_z there. A diagonalization gives a genuine, albeit non-effective, new moving-cutoff lower: for each integer j>=Aw perform the fixed L^j extraction with relative error <=1/j in all the small-error estimates, retaining the same fixed A/geometry/kappa/b1 and fixed positive margin. Choose x_j increasing so all estimates hold for x>=x_j, and also (log x)^j<=W and j/loglog x<=1/j. On x_j<=x<x_(j+1), put z=L^j. Then z is larger than every fixed log power and

    sum a_x 1_C 1_(P prime) J_z >> S_z

with a uniform positive constant from the same initial-minus-Buchstab margin. The fixed b1,kappa and the positive constants do not deteriorate with j; only the congruence/Type II accuracies, cell precision, and thresholds are chosen stage by stage. This is NOT a prescribed rate for j(x). In particular it does not give log z>=H^(1+eps), let alone log z=sqrt L. It only uses the fixed-cutoff theorem's quantifiers.

## 3. New quantitative separation barrier on actual ordinary prime boxes

Here is a stronger obstruction than the raw count of block-sieve coefficients. It addresses whether an ingenious alternate bounded separable expansion of ONE extra roughness block can be paid by the original fixed-log-cost Type II. Dirichlet GRH is again the external input.

Fix polynomial-height dyads [U,2U], [V,2V] with U,V>=x^beta for fixed beta>0, and take independent uniform distributions of their ACTUAL primes m,n. The following argument works also for fixed smaller comparable intervals. These are ordinary prime inputs, not the joint product=2u+1 with A. Fix a nonzero integer c (c=-2 in the application), a fixed 0<theta<1, and a cutoff

    exp(H^3)<=z<=W,   y=z^theta,
    K(m,n)=1_(mn not congruent c mod p for all y<p<=z),
    mu=prod_(y<p<=z)(1-1/(p-1)) -> theta.

All primes in the new block exceed |c| and are less than m,n. The local labels are units. For any bounded complex functions a(m),b(n) on the actual prime boxes, we claim

    | E a(m)b(n)(K(m,n)-mu) | <<_theta 1/y
                                 + O(x^-c_beta) .    (2)

Proof. Let J be even, J=ceil(C log z/loglog z) up to rounding, with C sufficiently large fixed. The upper and lower ordinary Bonferroni polynomials for K have support on squarefree d from the block with at most J+1 factors (the polynomial of odd depth below the even one if desired). Their level is D=z^(J+1); log D=O((log z)^2/loglog z)=o(L), INCLUDING z=W. Since the block has sum 1/(p-1)=O_theta(1), the independent-model Bonferroni gap is at most (C_theta e/J)^J << z^-3 for large C. The unit probabilities are precisely 1/phi(d), not 1/d.

For every d in these expansions all m,n are units. A pin mn=c mod d has the exact character expansion

    1_(mn=c mod d) = (1/phi(d)) sum_(chi mod d)
                         chi(m) chi(n) conj(chi(c)).

Replace induced characters by their primitive characters: their additional exclusions are inert here. The list of distinct primitive characters of squarefree conductor f|d<=D has at most O(D^2)=x^o elements. On either actual prime box its normalized Gram matrix is I+O_op(x^-c_beta). Indeed two distinct primitive characters yield a nonprincipal product character on modulus dividing the product of conductors <=D^2=x^o, and GRH gives its average over true primes O(U^-1/2 L^C) or O(V^-1/2 L^C) uniformly. The diagonal is exactly one. Bounding the operator norm of the entrywise error by number of columns times its maximum proves the claim. Thus the sum of squared ordinary correlations with the primitive list is <=(1+o(1)) E|a|^2 on the m-side, likewise b on the n-side. This is ordinary prime-box Gram control, not physical shifted graph control.

In either Bonferroni polynomial, collect the coefficients of the same primitive chi_f. The principal coefficient is mu+O(z^-3). For f>1 the absolute coefficient is at most

    (1/phi(f)) sum_(e squarefree from block,(e,f)=1) 1/phi(e)
       <= C_theta/phi(f) <= C_theta/(y-1),

since f contains at least one prime from the block; the reciprocal Euler product is bounded by Mertens. The conjugate phase at c has absolute value one. Cauchy and the above Gram bound therefore prove (2) with the polynomial in place of K, with additional O(z^-3). To pass to K itself, its absolute pointwise difference from the even upper polynomial is at most the nonnegative Bonferroni gap. Its expectation on the actual prime boxes equals the independent-model gap plus O(x^-c_beta): each term is a single unit product congruence, and the same GRH prime class estimate (or character triangle) gives power-small absolute error uniformly for d<=D, with only x^o terms. This is also valid for the expectation of its product with |a b|<=1. This proves (2).

In particular K has mean mu+O(1/y), and (2) is uniform for all bounded choices of the two functions, with no ordinary smoothness restriction. It is possible to get uniform independence for this EXTRA block on ordinary independent prime boxes at tiny error. The fact that the target Type II weight A couples these boxes is not part of (2).

Now suppose a general proposed separated-sieve majorant on these actual boxes is

    U(m,n) = sum_j c_j a_j(m)b_j(n),     |a_j|,|b_j|<=1,
    Lambda=sum_j |c_j|,

or the analogous absolutely convergent integral, and U is real pointwise >=K. Suppose also E U <=(1+eps)mu, with fixed eps>=0 satisfying (1+eps)theta<1. The majorant is necessarily nonnegative. Thus E UK>=E K and

    E U(K-mu) >= mu-(1+eps)mu^2 + O(1/y) >>_[theta,eps] 1.

But (2) bounds the absolute left side by O(Lambda/y) (the power-small term is smaller than 1/y). Consequently

    Lambda >>_[theta,eps] y .                         (3)

There is an analogous lower-minorant statement, including signed minorants: if real V<=K pointwise and E V>=c0 mu for fixed c0>0, then V<=0 on K=0, so E VK>=EV and E V(K-mu)>=(1-mu) EV>>1. Hence (3) applies to any such separated representation of V.

This is a quantitative generic obstruction to paying even ONE fixed reciprocal-mass extra subpower roughness block with polylog total variation of bounded separated coefficients. It applies to an arbitrary separated representation, not merely the canonical character expansion or a particular sieve polynomial. In particular both clever upper and lower approximations with genuinely useful ordinary average are covered. It does not require imposing pointwise bounds on the signed factor functions beyond the stated uniform norm after normalization. The analogous assertion on the entire finite residue group also follows directly from its character singular values, but (2)-(3) are on real ordinary polynomial-height prime boxes, with exact CRT and finite interval errors paid.

There are important limits. On the full physical A, the pair product is tied to u, and the ordinary independent measure here is not the actual weighted product distribution. A comparison tailored specifically to actual A, using signed cancellation or a new joint operator estimate, need not have a pointwise majorant valid on every ordinary pair. Nor does (3) rule out high-cost expansions paired with correspondingly stronger Type II errors. It only prevents bypassing the fixed-log error budget by a generic log-cost, pointwise, normalized separated sieve on these ordinary inputs. For z=exp(H^3), y=exp(theta H^3) already exceeds every fixed log power; the same barrier applies at W. Thus the remaining obstacle is not a lack of ordinary prime AP or ordinary joint-roughness estimates. It is genuinely a coupled compact comparison of (1) on the full source. No explicit positive superpolylog roughness rate and no twin-prime lower are claimed.

Primary #011 source: openai/math commit 0364b3e06d1c3b91010358658966a9ae79491f15, preprints/Prime-Predecessors-with-an-Even-Number-of-Prime-Factors-September-17-2026/build/sections/05-type-ii.tex (blob 49ee57b34c5a9e6c03f5d0b5675554d2e1bb58dd, ti:distribution, ti:actual-discrepancy, ti:E, ti:k-range), 06-congruences.tex (blob c6ec62011352eea453f35a1928dff7bdf6eb9e44, cg:distribution/cg:characters), 07-extraction.tex (blob c502440dc9e099bcd1483700e7deb06e00cc1de9, ex:presieve, ex:conditional, ex:unbalanced and ex:balanced). The fixed-class rooted/divisor-weighted extensions of §06 and the direct joint-cutoff box upper are the already established R29/R44/R64 results. The above is a paper argument, not a fresh Lean verification.
