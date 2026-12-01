# Expanded-hypothesis lane XX — relative cofactor moments and a signed two-mode sieve
2026-12-01 JST. Continues lane XIX (c69c4209f2cc83bbb009923c3a1c24525bd0ef12). Goal: twin infinitude under the five user-authorized assumptions (Dirichlet GRH, ordinary binary Chowla, corrected ordinary binary Elliott, consecutive-integer joint Dickman, specified Jacobsthal bound). No EH, GEH, higher Chowla, or additional conjecture. Paper derivations, not Lean checked, no priority claim. The new relative estimates for a marked side and opposite moderate-factor profile use GRH and standard sieve alone; the two-point Elliott input still controls only fixed affine cells, not the final signed sum. No twin proof.

## 1. Source verification and notation
Kevin Ford, Sieve Methods Lecture Notes (Spring 2023), https://ford126.web.illinois.edu/sieve2023.pdf , Theorem 3.6(a),(b), printed pp.38–39 (PDF pages 38–39, zero indices 37–38), inspected text and page images 2026-12-01. Use upper and lower sieve polynomials supported on squarefree d<=D composed of the sieve primes <=z, coefficients absolute value <=1, for dimensions 1 and 2 with fixed constants. For s=log D/log z large, their main terms differ from the Euler product by relative O(exp(-s log s+s log_3 s+O(s))) = O(exp(-c s log s)) for some c>0 and sufficiently large s. Only this weaker consequence is needed. Set g(p)=0 at excluded primes 2,3, or outside the indicated local sieve, or equivalently use the indicated set of sieving primes. Standard GRH prime AP error for theta (and partial summation for unweighted primes) as in previous lanes. Quantitative Mertens/PNT used for reciprocal sums.
Literature comparison, not a hypothesis: T. Tao, Notes on the Bombieri asymptotic sieve, July 17 2016, https://terrytao.wordpress.com/2016/07/17/notes-on-the-bombieri-asymptotic-sieve/ , introduction around eqs (7),(8) and the displayed rough Moebius correlations, inspected 2026-12-01. The discussion identifies a related relative almost-prime correlation problem under EH/GEH; it is not an inference from ordinary Chowla. We do not use the EH/GEH reductions in that article and make no claim about the current literature's full status.
Use L=log X, z=X^delta, fixed sufficiently small delta>0; take b in [X,2X], b=0 mod6. R_z consists of b with both b-1,b+1 free of prime factors <=z. Define rough(1)=true. Put
    V_1(z)=prod_{5<=p<=z}(1-1/(p-1)),
    V_2(z)=prod_{5<=p<=z}(1-2/p),
    C_2=prod_{p>2}(1-1/(p-1)^2),
    gamma_E = Euler's constant.
All limits below are X->infty with delta and other stated real parameters fixed, then optionally delta->0; no silently growing moduli m in Elliott. We use a convenient fixed sieve level exponent eta=.1, cofactor exponent beta=.25 and divisor-pin exponent xi=.1; more generally beta<.5, eta+xi<(1-beta)/2. For the fixed-dimension fundamental lemma let e_s denote a common error bound O(exp(-c s log s)) for both dimensions, s=eta/delta. Constants independent of delta for all sufficiently small delta. Rounding integer cutoffs has no effect.

## 2. Uniform cofactor rows AND opposite moderate-divisor pins at rare-event scale
For either side e in {-1,+1}, fix a<=X^beta, P^-(a)>z (or a=1). Consider b+e=aQ, Q prime, b in R_z. For X large, Q>= (X-1)/a >sqrt(2X+1)>a,z, so Q is uniquely the largest prime factor. The row counts actual members of R_z with this cofactor; a=1 is a true prime row. Fix also d<=X^xi, P^-(d)>z (or d=1). Count members of this row with d|b-e. Write N_e(a,d) for this count. If gcd(a,d)>1, it is zero: the two odd neighbors are coprime. Otherwise b=0 mod6 fixes one reduced residue for Q mod6, and aQ-2e=0 mod d fixes one reduced residue mod d since d is odd and gcd(a,d)=1. For each additional squarefree sieve divisor r with primes 5<=p<=z, r<=X^eta, require r|aQ-2e; gcd(a d,r)=1, CRT fixes one reduced residue mod6dr.
Put
    J_e(a)= integral_{(X+e)/a}^{(2X+e)/a} dt/log t ,
    B_e(a)= (1/2) V_1(z) J_e(a).
Endpoint inclusions affect at most O(1) primes and are absorbed. The GRH prime AP main for the additional r is J_e(a)/(2 phi(d) phi(r)); partial summation of the prime AP estimate gives error O(sqrt(X/a) L^C), uniformly in a,d,r in the stated range, since moduli polynomial and prime arguments >=X^(1-beta)/2. Summing the errors with the sieve weights costs O(X^eta sqrt(X/a) L^C). Relative to B_e(a)/phi(d), this is O(X^(eta+xi-(1-beta)/2) L^C)=o(1) uniformly. The fundamental lemma for the local function g(p)=1/(p-1) therefore gives
    N_e(a,d) = [1+O(e_s)+o(1)] B_e(a)/phi(d)         (20.1)
uniformly in a,d with gcd(a,d)=1. All dependence on the cofactor is explicit; because a is rough there are no collisions with the small sieve primes. No conjecture about a pair of primes is used. For d=1 this proves the row marginal. In particular row counts for a=1 satisfy N_e(1,1)=[1+O(e_s)+o(1)] X V_1(z)/(2L).

Here is an aggregate version, useful for divisor-bilinear tests. For arbitrary complex weights |u(a)|,|v(d)|<=1 on these cofactors and opposite divisors, the sum of u(a)v(d)N_e(a,d) over gcd(a,d)=1 differs from the corresponding explicit main using B_e(a)/phi(d) by at most [O(e_s)+o(1)] sum |u(a)|B_e(a) sum_{d rough<=X^xi}|v(d)|/phi(d). This also permits joint bounded weights u(a,d). Uniform relative error in each term proves the aggregate without any unproved correlation. The rough harmonic sums over a<=X^beta and over d<=X^xi are O(1+beta/delta), O(1+xi/delta): bound by Euler products of primes z<p<=X^beta or X^xi, using Mertens (for 1/phi(d), the local factor differs from 1/(1-1/p) by O(p^-2)). Thus with these fixed exponents the absolute error of the aggregate is O(e_s delta^-3 X/L²)+o_delta(X/L²), arbitrarily small compared to X/L² by choosing delta small. For d=1 only it is O(e_s delta^-2 X/L²)+o_delta(X/L²). If the weight v is supported on prime d with v(d)=log d/L, its harmonic sum is O(xi), independent of delta, and the latter error scale also suffices. These are actual relative Type I estimates, including cofactor weights depending on Omega(a), lambda(a), or its factorization. They do not assert two-prime AP asymptotics at fixed a,c.

## 3. Relative Poisson law for opposite medium factors, uniform over all cofactor rows
Set gamma=sqrt(delta), K_e(b)=#{distinct primes p|b-e: X^delta<p<=X^gamma}, k=floor(xi/gamma) (delta small so k>=2). On the true row with fixed e,a normalize by N_e(a,1)>0. By (20.1), for any set of j<=k different primes in this band whose product is coprime to a,
    Pr(all j primes divide b-e | row a)
      = [1+O(e_s)+o(1)] prod_p 1/(p-1).
For sets containing a prime dividing a the probability is zero. The product <=X^(j gamma)<=X^xi so the error is uniform. Compare K_e to K^0, the sum of independent Bernoulli variables of probabilities 1/(p-1) in the same band, excluding p|a. This is a comparison measure, not an independence assumption on real factors. For j<=k the factorial moments satisfy
    E binom(K_e,j) = [1+O(e_s)+o(1)] E binom(K^0,j),
    E binom(K^0,j) <= Lambda^j/j!,
    Lambda=sum_{band,p not|a} 1/(p-1)
            = log(gamma/delta)+o(1).
For the last equality the loss from p|a is <=(beta/delta)/(z-1)=o(1) uniformly.

A finite inclusion-exclusion inequality converts this into total variation. For any integer n>=0 and 0<=t<=J, truncate
    1_{n=t} = sum_{j=t}^n (-1)^(j-t) binom(j,t) binom(n,j)
at j=J. The pointwise error in absolute value is bounded by binom(J+1,t) binom(n,J+1): if n<=J exact; otherwise use the alternating binomial identity after factoring binom(n,t). Sum over t<=J; probability of n>J <=E binom(n,J+1). With J=k-1, the l1 distance between the laws of K_e and K^0 is therefore
    << [e_s+o(1)] exp(2 Lambda) + (2^k+1) (2+O(e_s)) Lambda^k/k!.
For example each truncation coefficient contributes sum_{t<=j}binom(j,t)=2^j; the two tail moments give the latter bound. K^0 differs in total variation from Poisson(Lambda) by O(sum_p 1/(p-1)^2)=o(1), by coupling each Bernoulli with a Poisson of matching mean and using a union bound. The Poisson mean differs from Lambda_0=log(gamma/delta)=.5 log(1/delta) by o(1) uniformly. Thus, defining E(delta) with constants sufficiently large,
    sup_{e,a} d_TV(law(K_e|row a), Poi(Lambda_0))
       <= E(delta)+o_delta(1),
    E(delta) << e_s exp(2 Lambda_0) + (C Lambda_0/k)^k.       (20.2)
For every fixed A>0, E(delta)=o(delta^A) as delta->0: s~eta/delta, k~xi/sqrt(delta), Lambda_0~.5 log(1/delta). This is NOT o_X(1) at arbitrary fixed delta; it is a two-parameter relative accuracy estimate. It is much more precise than the absolute unweighted log Elliott error on this rare row.

Consequently for any bounded functions u(a),v(K), and the sum over marked rows (each unique for that side),
    sum_{b in marked R_z} u(a(b)) v(K_e(b))
      = E_Poi v * sum_{b in marked R_z} u(a(b))
        + O((E(delta)+o_delta(1)) #marked R_z).            (20.3)
In particular choose u(a)=f_j(a) zeta^j times any bounded cofactor weight and v(K)=zeta^(ell K) for fixed zeta=e^(2pi i/m). Since b+e=aQ, f_j(b+e)=u(a) without the optional weight. The medium-factor Fourier expectation is exp(Lambda_0(zeta^ell-1)). This evaluates a genuinely mixed two-side Fourier test at the rough-event scale, not merely individual marginals. It is uniform over all a including the prime row. For m=2 the medium parity expectation is exp(-2 Lambda_0)=delta. One may also count multiplicities rather than distinct primes at a negligible aggregate error on R_z: numbers with a squared factor p², p>z, on either side are O(X/z+sqrt X), which is o(X/L²); no per-row claim about that error is needed. This law is for a moderate band, not full Omega of the opposite side. The remaining larger factors can be correlated with K_e and a; multiplying by their unobserved parity is not licensed by (20.3). In particular there is no proof of the full conditional Chowla/Elliott assertion from this Poisson law.

## 4. Calibrate the rare pair and isolate one signed two-point sum
Ordinary dimension-two sieve at level X^eta gives
    R=|R_z|=[1+O(e_s)+o(1)] X V_2(z)/6.
Let P_e count the true primes on side e inside R_z. From (20.1), P_e=N_e(1,1)=[1+O(e_s)+o(1)] X V_1(z)/(2L).
Mertens and the convergent twin constant give
    V_2(z)~12 C_2 exp(-2gamma_E)/(delta L)^2,
    V_1(z)~4 C_2 exp(-gamma_E)/(delta L).
Thus P_e/R=[1+O(e_s)+o(1)] exp(gamma_E) delta. This explains why full conditional uniformity of Omega mod m on R_z is not the correct target. Choose m=ceil(1/delta)+1 FIXED after choosing delta. Then delta(m+1)>1, so on R_z
    G(n)=1_{Omega(n)=1 mod m}=1_{n prime} for n=b+/-1.
But 1/m~delta whereas the actual one-sided prime proportion is ~exp(gamma_E)delta as delta->0 after X->infty. A proposed vanishing of ALL nonconstant Fourier modes of Omega on R_z would contradict these already known marginals for sufficiently small fixed delta (also some residues may be absent because Omega is bounded). No such uniform law is assumed.
Instead define h(n)=G(n)-1/m, which consists ONLY of nontrivial modes:
    h(n)= (1/m) sum_{j=1}^{m-1} zeta^{-j} f_j(n).
Let H=sum_{b in R_z} h(b-1)h(b+1), T actual number of twins centered in [X,2X]. Exact identity
    T = H + (P_-+P_+)/m - R/m².                         (20.4)
The last two terms are calibrated by GRH and the ordinary sieve. At fixed delta,
    (P_-+P_+)/m - R/m²
      = [c_delta + O(e_s)+o_delta(1)] X/L²,
    c_delta=2 C_2 [2 exp(-gamma_E)/(m delta)
                          -exp(-2gamma_E)/(m delta)^2].
As delta->0, c_delta->c_*=2 C_2(2 exp(-gamma_E)-exp(-2gamma_E))>0. In particular a nonnegative H along unbounded X is already sufficient, and even a limited negative value is permitted. This is weaker than requiring the conditional connected covariance to vanish. The actual sign of H is not obtained.

Let lambda_d^+ be dimension-two fundamental-lemma upper weights for primes 5<=p<=z, supported d<=D=X^eta, and put
    U(b)=sum_{d|b²-1}lambda_d^+,   S^+=sum_{b=0 mod6, X<=b<=2X} U(b) h(b-1)h(b+1).
Since U>=1_R pointwise, and the mean of the upper-minus-lower sieve gap is O(e_s X V_2)+O(D log^C X), boundedness of h gives
    |S^+-H| << e_s delta^-2 X/L² + o_delta(X/L²).
Indeed the ordinary divisibility count for squarefree d is X 2^omega(d)/(6d)+O(2^omega(d)); sum over d<=D is absorbed. Combining,
    T = S^+ + [c_delta + O(e_s delta^-2)+o_delta(1)] X/L².   (20.5)
Choose delta fixed sufficiently small so c_delta>3c_*/4 and the total fixed error <c_*/4. A lower bound S^+ >= -c_*/4 * X/L² on unbounded scales (even without cancellation of each summand) would give T >=(c_*/4-o(1)) X/L² there. Finite twins instead force S^+ <=-(c_*/2-o(1))X/L². This is the explicit signed sum target; no such lower bound has been established.

## 5. Exact bilinear expansion and the fixed-determinant family
For each squarefree d in U, all its primes divide exactly one of b-1,b+1, since b is a multiple of 6. Split d=a c, gcd(a,c)=1. CRT determines b=b0+6ac t where b0 is 0 mod6, 1 mod a, -1 mod c. The quotient forms are
    A_-(t)=6c t+(b0-1)/a,
    A_+(t)=6a t+(b0+1)/c.
Their determinant is exactly 12, independent of a,c,d. (Change the t starting point if offsets need to be nonnegative.) The number of t in the slab is X/(6ac)+O(1), at least a fixed power of X since ac<=D. Complete multiplicativity of f_j gives the exact formula
    S^+ = (1/m²) sum_{j,l=1}^{m-1} zeta^(-j-l)
            sum_{ac<=D} lambda^+_{ac} f_j(a)f_l(c)
                   sum_{t in the slab} f_j(A_-(t)) f_l(A_+(t)),   (20.6)
where a,c range over coprime squarefree z-smooth integers with prime factors>=5 (and 1). No terms with j=0 or l=0 occur; the large positive contribution from the prime marginal calibration is handled separately in (20.5). This formula does not approximate the sieve by nonnegative independent Fourier components. The lambda^+ weights have signs, and the outer phase factors also have signs/phases.

For EACH FIXED a,c and each nontrivial j,l, the authorized ordinary affine corrected Elliott, with strong aperiodicity verified in lane XVIII, gives o(X/(ac)) for the inner sum; for m=2 ordinary affine binary Chowla also applies. However the coefficient family in (20.6) varies with X, including slopes up to X^eta, and the target is X/L². In absolute value the harmonic weight of the divisor assignments satisfies sum_{d<=D} 2^omega(d)/d << log²(2D). A hypothetical uniform bound of O(X/(ac L^A)) for A>4 would make the whole weighted error o(X/L²); the actual target is only the signed lower (20.5), not this unnecessarily strong hypothetical uniform bound. Even fixed-modulus qualitative cancellation does not supply a log² saving, and arbitrary ordinary Elliott for fixed functions does not supply a growing-form uniform estimate. Do not impose the hypothetical uniform bound as an extra assumption. The new GRH moments (20.2)-(20.3) handle certain mixed factors at the required relative scale but do not estimate the residual containing the remaining large factors of the opposite form. The joint Dickman hypothesis is not a rare conditional two-point law for the two odd neighbors, and Jacobsthal existence of one suitable residue cannot supply a weighted lower bound of this kind. This is why these two hypotheses have not yet completed (20.6).

## 6. A separate narrow-cofactor endpoint criterion without parity weights
For fixed beta<1/2 define M(a,c) as the actual count of pairs b-1=aQ, b+1=cR with b=0 mod6 in the slab, Q,R prime, both cofactors rough (1 allowed), a,c<=X^beta. Prime uniqueness is automatic. If gcd(a,c)>1, M=0. Otherwise the same CRT affine pair with determinant 12 has free interval length >>X^(1-2beta). For beta<=1/4 an ordinary fixed-dimensional upper sieve on the two prime forms through X^kappa for small fixed kappa, with polynomial level in the free interval, gives
    M(a,c) << X/(ac L²)                                  (20.7)
with absolute uniform constant for all sufficiently large X at fixed delta. Outside 2,3 and primes dividing ac there are exactly two excluded classes (determinant 12). At primes dividing ac the singular loss is bounded by prod_{p|ac,p>=5}(1+O(1/p))=1+o(1) uniformly, since all such primes>z and #prime factors of ac<=2beta/delta. No GRH or two-prime asymptotic needed.
Hence for arbitrary cofactor sets A,B in this range, M(A,B)<<X/L² (sum_{a in A}1/a)(sum_{c in B}1/c). This gives a usable rare-scale upper capacity for the entire matrix, including any sparse bins. Its one-sided rows *with opposite roughness instead of opposite mark* are evaluated by (20.1); do not conflate them.
Take beta=(1+nu)delta, 0<nu<1 fixed and small delta. Then each cofactor is either 1 or a prime in (z,X^beta]. Let D_nu be the number of b in R_z with both largest-factor cofactors <=X^beta. Summing (20.7) over all pairs except (1,1) and Mertens gives
    0<=D_nu-T << X/L² [2 log(1+nu)+log²(1+nu)+o(1)].     (20.8)
Here the sieve constant is uniform as nu decreases; fix delta first. Thus false composite candidates have arbitrarily small capacity at the TWIN count scale when the cofactor band is narrowed towards z. In particular a lower bound D_nu >=c X/L² with c>0 independent of arbitrarily small fixed nu, on unbounded scales (for some sufficiently narrow fixed nu), would prove twins. In the R_z probability measure this is a lower of order delta². This is a targeted *unweighted* largest-factor endpoint test, not a consequence of the permitted EP law: that law concerns consecutive integers at fixed exponents and ordinary density, not odd gap-two pairs conditioned on polynomial roughness with precision L^-2. Under finite twins (20.8) only gives D_nu=O(nu X/L²), compatible with all unconditional upper bounds; no lower is proved. One-side mark counts from (20.1) remain positive at the rough scale but do not by themselves force their intersection.

## 7. Verification
[relative-cofactor-bilinear-audit.mjs](relative-cofactor-bilinear-audit.mjs), final commit 662cab6e441be7bd54ef6d31bc98c63fb85d5b95, blob f3a7413e0b2e3f3a49d775c359008d1781e600c7, exact remote readback. Run node research/grh-prime-leaves/relative-cofactor-bilinear-audit.mjs. Executed source in chat ECMAScript runtime, not Node/Lean. X=300k,1M,3M; finite delta=.2,beta=.3,m=5 and complete small-prime inclusion-exclusion (not truncated asymptotic sieve). 368216 individual rough-gate checks; 201456 actual marked sides,270539 opposite divisor pins; 78 reconstructed cofactor rows,1050 row/divisor cells,525 two-prime cofactor cells,489 nonzero-coprime determinant checks; 837 signed CRT sieve assignments,2031492 quotient evaluations,90000 Fourier mode reconstructions; exact signed identity agrees with rough-pair enumeration and true twin counts (2337,6702,16984). The finite narrow-cofactor boxes contained 29,075 false composite candidates (2987+8020+18068), subtracted exactly; no use of these proportions as asymptotic estimates. 11781 exact BigInt alternating factorial-moment truncation inequalities. No numerical test of the GRH row formula or convergence of the Poisson law; finite parameters deliberately different from the small fixed delta in the proof. All final finite tests passed. No Lean verification or twin theorem, no main/unconditional branch changes.

Current next target: pursue the signed fixed-determinant sum (20.6) with a decomposition separating the opposite moderate-prime portion now controlled by GRH from the remaining large-factor correlation, or seek a direct relative endpoint lower bound in (20.8). Both are still open. Do not repeatedly demand unconditional or full uniform distribution results; the permitted hypotheses may all be used without any dependence minimization.
