# Random parity average on the literal high-profile Type II matrix

R57. This is a conditional reduction under finite twins, not a bound for the remaining true prime-neighbor correlation. It transports the R56 fixed-place positive target to the same actual Cauchy geometry of R32/R45 without replacing the high ordinary profiles. Averaging signs before Cauchy removes composite-involved off-diagonal collisions by an exact common-divisor identity and power counting. The true prime-prime neighbor block is left, not discarded.

## 1. Actual gate and same weighted matrix

Use a dyadic cell X<Q<=2X+O(1), Q=mn+2=2eh+3, of the original shift +1 physical Type II model. Put B=(2X+O(1))/5<X for large X with the upper endpoint chosen to include the entire actual Q cell. All row integers and relevant neighbors are units modulo 6; e and h have the original ordinary/group prime support away from 2,3, and n is odd (retain its true prime condition where used). Let E_twin be the actual terminal prime endpoint set, and suppose for the purpose of the bound below that it is finite. This is the contradiction hypothesis, not an independently established population property.

Assign independent uniform signs epsilon_q=+/-1 to all ACTUAL nonterminal primes q<=B, and define the completely multiplicative sign on units

    chi_epsilon(N) = prod_(q<=B, q nonterminal) epsilon_q^(v_q(N)).

The terminal primes and all uncolored primes >B have value 1. Put

    K(N)=prod_(q<=B, q nonterminal, v_q(N) odd) q,
    f_B(N)=E_epsilon chi_epsilon(N)=1_(K(N)=1).

On a composite actual Q, all its prime factors are <=B because the complementary integer unit is >=5, so this is the full nonterminal parity kernel of Q. A prime in the Q cell is >B and hence f_B=1. In the **prime-source** of R56 (where the input p itself is prime and Q=D(p)), triangular inversion shows f_B(Q) is exactly the mod-2 zero-vector gate on the truncated internal occurrence carrier. No characterization of composite row inputs p=mn as twin primes is made here.

Use the actual pre-Fourier allocated matrix W_{d;m,(e,n)} of R32, polynomial-slack-physical-triangle.md, including the ordinary and group profile weights, actual slot allocation, all true cutoffs, d|Q and any retained fixed class restrictions. All sizes U,V,E',D are those of R32/R45: UV~X, d~D, e~E'~U/(DS) up to fixed log powers, S=x^epsilon fixed polynomial slack, K_0=U/E'~D S up to fixed log powers. As there, the original branch allocation is nonnegative with total one on each tuple; its total weight satisfies sum_e |W_{d;m,(e,n)}|<=L^C at fixed actual m,n,d, with exponent independent of the polynomial target change. For the estimates here it suffices that individual full weighted coefficients (including bounded phases) are X^o(1), as follows from that genuine branch bound and the original fixed divisor moments. We do not use the cardinality of arbitrary independently chosen Fourier profiles.

Let alpha be the SAME actual signed row of the original comparison, beta the true outer n coefficient, and write B_d(f) for its bilinear sum with factor f_B(Q). Then by linearity B_d(f)=E_epsilon B_d(chi_epsilon). Hence

    (sum_d |B_d(f)|)^2
       <= (E_epsilon sum_d |B_d(chi_epsilon)|)^2
       <= E_epsilon (sum_d |B_d(chi_epsilon)|)^2 .

Apply the actual R32 Cauchy bound to each sign family, with the same outer prefactor O(X/S * L^C). Alternatively in the R45 weighted Cauchy form keep its same outer norm and de weight in the inner. The expectation is taken on the resulting NONNEGATIVE quadratic, not termwise after arbitrary absolute truncation. In its expansion one obtains exactly

    E_epsilon chi_epsilon(Q) conj(chi_epsilon(Q'))
          = 1_(K(Q)=K(Q')),

for two actual rows m,m' at the same true column e,n,d. This is an identity on the original Q,Q', not a new model of tag sharing. The signs of alpha and of every original coefficient are otherwise unchanged.

## 2. Composite parity collisions have a genuine short common divisor

Take distinct rows m,m'. The actual determinant arithmetic (mn=2eh+1, m'n=2eh'+1) yields the unique nonzero integer k with

    m'-m=2e k,      h'-h=k n,       |k|<=O(K_0),
    Q'-Q=2e k n.

On the true 3-unit geometry gcd(Q,2 e n)=1: Q is odd, Q=2eh+3 is coprime to e since 3 does not divide e, and Q=mn+2 is coprime to odd n. Thus

    gcd(Q,Q') | k.                                           (1)

In particular if the common parity kernel c=K(Q)=K(Q'), then c is squarefree and divides k. The common divisor statement only uses actual positive arithmetic; comparison-pattern homogeneous Q values are not substituted here. A corresponding reverse +3 determinant with neighboring Q=mn-2=2eh+1 has the same coprimality conclusion on its true fixed-unit-class support, but no different shift theorem is asserted.

Suppose at least one of Q,Q' is composite, say Q. Every prime divisor of its actual Q value is <=B, so the nonterminal parity kernel condition is exact. By (1) it has the arithmetic form

    Q = c s r^2,

where c|k, s is the squarefree residual part of the terminal-prime support and uses only primes in E_twin. This is just separation of prime exponent parities; r may contain any actual primes and can share primes with c or s at higher even exponents. Under the finite terminal hypothesis, there are finitely many s, with sum_s s^(-1/2) bounded by a constant depending only on E_twin. For each fixed c|k the number of Q in the actual cell is O_E(sqrt(X/c)), and thus for each fixed nonzero k it is O_E(sqrt X tau(|k|)). The same upper applies when Q' is composite. If the other row is a prime >B then c=1, a special case already included. No estimate for the number of true prime-prime collisions is asserted by this argument.

For completeness count actual ALL-column multiplicity from fixed Q,k. There are at most tau(Q-2) factorizations Q-2=mn, at most tau((Q-3)/2) choices of the allocated e since u=eh=(Q-3)/2, and then h, m'=m+2ek, h' are determined. All actual range/roughness, n-prime, common d and profile restrictions can only reduce this positive count. The possible d divisors of Q (and automatically of Q') cost at most tau(Q). The fixed class costs no additional multiplicity. The original coefficient W is the already-summed physical branch weight, not a collection of missing free factorization choices. The standard divisor bound on these polynomial-height integers gives total counting and absolute coefficient cost X^o(1), uniform in k. It follows that

    sum_(actual offdiag, composite involved, collision) |alpha alpha' W W'|
       <<_E K_0 sqrt X * X^o(1).                              (2)

This counts both orientations and alpha signs only in a permitted positive upper on the discarded part. It holds for the FULL actual ordinary h/h' profiles and their actual group weights, not merely the R53 low-pin residual model.

In the R32 unweighted Cauchy inner the natural power scale is X S (per earlier normalization, with fixed profile log factors), and K_0~D S times fixed log factors. Thus (2) has ratio D/sqrt X times X^o(1) to that scale. In the R45 de-weighted inner multiply (2) by O(U/S) times fixed log powers, obtaining

    <<_E U D sqrt X * X^o(1)

against the natural X U scale, with the SAME ratio. With D<=X^(1/2-c) by a fixed margin and the source's fixed log-power normalization, this is power-small. No additional 1/d or 1/k gain is asserted for the surviving prime-prime rows.

## 3. The exact remaining signed block

The diagonal m=m' survives the random character average for EVERY Q (K(Q)=K(Q)). It is NOT covered by (2); use the original physical diagonal estimate from R32, O(X L^C) in the unweighted inner, from the branch total and fixed divisor moments. With S polynomial this is small relative to X S, or after the de weight it is O(X U/S * L^C) relative to X U. The same original diagonal payment, not a new sign cancellation, is used here.

Therefore in this averaged Cauchy upper the actual off-diagonal outside both Q,Q' prime contributes only the negligible power error (2); the remaining quadratic is exactly the original signed off-diagonal with BOTH neighbors true primes in the Q dyad, with every actual e,n,d and allocation coefficient retained. For those primes K(Q)=K(Q')=1 identically and the sign average gives one, not an extra contraction. On a pre-existing weighted matrix already conditioned on Q prime, random signs give no new effect on this residual. Its signed value (or a sufficiently small positive part) remains the hard comparison.

These are true neighboring primes of composite Type II row products mn and m'n. Their existence does not mean that mn or m'n is also prime; they are not automatically twin primes. In particular the known R51 raw high-tag matching and R56 detector bounds cannot be treated as if the prime-prime residual were already zero under finite twins. The argument is a conditional pruning of the full actual parity-twisted energy, not a proof that this residual has low rank or that the actual signed alpha is orthogonal to it.

## 4. What transfers to the prime-source positive goal

On the actual p-prime source of full-internal-diagonal-and-adelic-rank.md the same f_B(D(p)) represents the finite-place zero gate exactly. The hypothetical positive target is its prime-weighted mass at the natural twin scale (or an independent positive lower above its proved false-composite remainder).

One could in principle compare the true p-prime weight against a logrough model on that SAME raw target. The model can have a positive mass from a true prime D(p) with its shifted p merely logrough: these are the ordinary two-form small-prime sieve main on a prime progression, not a proof of both primes. But the Hughes marked transfer of R55 has a specific support limitation on this gate. Under finite E_twin, every sufficiently large marker prime is nonterminal. A distinct marker dividing D(p) once gives a nonzero parity kernel and kills f_B; a repeated marker lies in the usual negligible power-square exceptional set. Thus the hard zero gate is disjoint from the nonempty marked components on which that theorem supplies its comparison. Estimating those components more accurately does not give a lower of the zero support.

The present sign-average reduction respects the full real R32/R45 weighted Type II allocation if that is the chosen comparison route: it prunes the composite-involved correlations, leaving the true neighbor-prime block of §3. An application to the entire unweighted p-prime population would require a genuine corresponding decomposition (or a proven positive weighted subset) and control of precisely that residual. The smooth allocated e/h structure is not automatically available on every p. No free transfer from a relaxed high-profile or long-n prime model is made. In particular the R53/R54 exact low-d model keeps prime n with low ordinary pins, not the unrestricted whole Q-prime condition. This manuscript separates the remaining arithmetic correlation rather than solving it. Twin-prime infinitude remains unproved.
