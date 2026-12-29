# R66: exact low-charge deletion on the actual prime-neighbor square, and the marked-comparison omission

This supplements R65's prime-exempt moving completely multiplicative function and the R66 actual composite-involved pruning. The remaining true neighboring primes are retained throughout. We remove a genuine arithmetic strip of their Type II factors, not a model profile. The full signed prime-neighbor comparison remains unproved.

## 1. All polynomial-height literal low-charge divisors

Use the R66 physical variables

    N=mn=2eh+3,   P=N-2=2eh+1,
    N'=m'n=2eh'+3, P'=N'-2,
    m'-m=2ek, h'-h=kn.

Keep the actual full A(u) and allocation weights and the fixed admissible class. In particular u=(N-3)/2 and the relevant factors are units of six. The actual nonzero shift range is |k|<=D S_slack times fixed log powers; here D is the small common sieve conductor dyad, not the graph dilation. At the true P,P' prime residual, D=1 exactly (a nontrivial sieve divisor is smaller than either prime), regardless of the contents of the other actual profiles. The original diagonal is separate.

Let F=F_23 be the nonnegative completely additive actual internal-label count on units of six. Under the finite-terminal hypothesis, or the power-sparse terminal hypothesis used in R59, fix lambda>0 and take s<1 with

    Z_s=sum_(v,6)=1 exp(-lambda F(v)) v^(-s) < infinity.

This is the actual weighted Ford result of R59 including its external primitive-root input and Euler step. Constants may depend on the fixed lambda and s. We do not infer uniformity as lambda tends to zero. Set h0=(1-s)/(2 lambda)>0. For any fixed beta>0, the whole actual set

    V_beta={x^beta<=v<=C x, (v,6)=1, F(v)<=h0 log v}

satisfies the positive bound

    sum_(v in V_beta) 1/v
       <= sum_v exp(-lambda F(v)) v^(-s) v^(-(1-s)/2)
       <= Z_s x^(-beta(1-s)/2).                         (1)

The first inequality uses exp(lambda F(v))<=v^((1-s)/2), not a prime density estimate. The set contains all unit integers, and in particular every possible actual divisor of N or u in this charge range. The same assertion with F(v)<=K=o(log x) follows for sufficiently large x, or directly gives the exponent beta(1-s)-o(1).

Let R_bad be the set of real u in the physical x-dyad for which either u or N=2u+3 has any divisor in V_beta. A particular v asserts one residue on u modulo v in either case; v is odd and at most Cx. Thus the actual number of u in either class is O(x/v), INCLUDING the integer rounding term. There is no need to know if P, N or any other form is prime. Union and (1) give

    # R_bad << Z_s x^(1-beta(1-s)/2).                   (2)

This is a simultaneous divisor exclusion on the same physical position, not separate distributions on m,n,e,h. It controls every polynomial-size factor or actual divisor subproduct of either u or N, with the same exponent. In particular it applies to m,n,e,h whenever that literal variable exceeds x^beta, and to any genuine portion of the ordinary or group factor list whose unit product exceeds x^beta. Low-charge primes and repeated powers are included.

For the actual pre-Fourier inner square, count pairs for which the first real position belongs to R_bad. For each such u there are x^o(1) possible literal factorizations N=mn, e h=u, and common divisor d|P, as well as original bounded-divisor-growth profile assignments. The actual A and associated coefficients on this position have at most x^o(1) absolute weight, as in R66's physical pruning. Each nonzero k fixes m',h'; there are O(D S_slack x^o(1)) choices. The same estimate holds with the second position bad by the literal pair reversal; all size tests and actual marks can only decrease this absolute envelope. Hence

    unweighted inner bad off-diagonal
           << D S_slack x^(1-beta(1-s)/2+o(1)).          (3)

De-weighting by at most U/S_slack times fixed log factors gives

    << D U x^(1-beta(1-s)/2+o(1)).                      (4)

Relative to the original inner natural x S_slack or x U scale with its fixed log factors this is power-small whenever D<x^(beta(1-s)/2-epsilon). In the remaining true prime-neighbor block D=1, so every fixed beta>0 is allowed. Cauchy and summation over the original log-number of dyads preserve a power saving. The strict power margin also permits a polynomial slack in the same literal allocation if that allocation is valid; no new allocation is asserted here.

Consequently R66 may also DELETE all such actual true-prime-neighbor pairs with some sufficiently low-charge polynomial-size divisor of either N,N' or u,u'. This holds for signed coefficients as well since (3) is an absolute estimate. It is a conditional result on the very same full physical square. It does not suppress the retained true prime P atom by choosing a new weight based on F(P).

The remaining true-prime pairs can have all their polynomial-size divisor charges larger than h0 log v. This assertion is compatible with the known normal-order results and gives no small fixed bound on that bulk. In particular the prime-exempt weight there is literally 1 at both neighbor primes. The existence of a positive model prime atom does not require any of its actual factor tags to be in V_beta. No lower for the surviving signed comparison follows from (3).

## 2. A cheaper unconditional relative deletion of sparse shared-prime tags

In a strict R42/R45 free-e cell where n is a genuine prime in [V,2V], V has polynomial height, and the original separated outer factors are valid, let T be any set of such n with

    #T <= eta V/log V.

Use the original prime n normalization. Specifically the full outer squared norm used in the reverse +3 five-root estimate is O(V H_e/L^2), from the original e-profile norm and one actual n-prime counting factor. The bounded normalized beta_n may be restricted to T: the same calculation yields O(eta V H_e/L^2). The original e-profile bound is unchanged and the n counting factor is replaced, not multiplied by a second prime density. The inner five-root upper can be enlarged to the entirely unrestricted same true P,P' neighbor block. Thus the true restricted signed linear contribution in these cells has absolute bound

    O(sqrt(eta) * original natural bound).             (5)

The physical diagonal is paid as before. This argument only concerns the legal outer separation with actual prime n; it does not insert an arbitrary moving n-dependent coefficient into alpha or into the h/h' group comparison. A dyadic restriction T, or an absolute <=1 tag with sum of its squared values <=eta V/log V, is sufficient.

For example the actual R58 low-history bound quoted and used in R65 gives #T=O(V/log^2 V) for T={n prime:F(n)<=L/(log L)^A}, for sufficiently large fixed A on compact polynomial dyads. Equally the R59 fixed positive soft weight has sum over such n O(V/log^2 V), so the squared weight has that upper. These instances give eta=O(1/L) and a genuine o(1) relative bound in (5), even without a finite-terminal assumption. Under the power-sparse hypothesis section 1 is much stronger and also deletes nonprime divisor tags and tags in the opposite inner factors.

For a fixed thin exponent strip of n with o(L) participating factor dyads (or a suitably sparse actual prime subset in every cell), the same bound sums with the original per-dyad natural costs. None of these statements estimates the full n-prime family, nor allows a second saving by counting n prime again in the inner sieve.

In particular the R66 five-root bound on the remaining bulk still has its actual natural normalization

    inner de-weighted O(X U H_h^2 H_P^2/(C^2 L^8)),
    outer O(V H_e/L^2), and overall O(X_A/(phi(C)L^2)).

Dropping either actual high h/h' ordinary profile is not an improvement of this normalized bound; its harmonic mass and the corresponding natural scale must be changed. An extra factor from imposing the primality of P,P' has already been used in reaching the display. The class restrictions give the same admissible fixed root exceptions. These positive deletions do not give an arbitrarily small coefficient of the remaining O(S).

## 3. Why the Hughes marked error cannot cancel under fixed-band subtraction

For an independent check consider Hughes, *Two-point Chowla and multiplicative functions at shifted primes*, arXiv:2612.15815v1 (9 Dec 2026), primary HTML https://arxiv.org/html/2612.15815v1 : Theorem 7, section 2 Lemma 14 and the proof of Theorem 7. This is a diagnosis of the ordinary shifted-prime comparison, not an application to the full original A carrier.

On the physical odd P band [c1 x,c2 x] with c2/c1<3, take the fixed base g_c(P)=c^N_leaf(P) and let f_x be its completely multiplicative prime-label override from R65: change only the prime labels in that same fixed-ratio band to 1. Then EXACTLY on every odd P in that band

    f_x(P)-g_c(P)=(1-g_c(P)) 1_(P prime).              (6)

Indeed every composite has largest prime factor <=P/3<c1 x; this includes prime powers. The prime harmonic perturbation is O(1/L). The base need not have finitely many actual terminals for (6).

The first-mark amplifier in Hughes takes a fixed number K0>=1 of occupied subpower prime bands; Lemma 14 partitions the marked part using divisors which include one prime in each chosen band (and the same formula with weights when squares are removed). All actual primes in the physical band exceed every such prime band for large x, by the original band parameters. Thus on the support of the difference (6) the actual number varpi(P) of occupied amplifier bands is ZERO. Conversely on every marked row of the physical interval the two functions agree. All first-mark contributions, and all first-mark square corrections, of the two functions therefore cancel IDENTICALLY under subtraction, even before applying a bilinear estimate. This assertion is pointwise for the actual full difference, not a uniform bound on a difference of multiplicative functions (which need not be multiplicative).

For the ordinary shifted comparison, set N=P+2 and use the actual odd physical band and fixed admissible residue class if desired. Its remaining discrepancy after the subtraction is exactly

    sum_(P prime in band) (1-g_c(P))
            [ (log N) 1_(N prime) - Lambda_w(N) ],      (7)

where Lambda_w is the original Cramer weight from Hughes. This is entirely in the UNMARKED sector varpi=0. The first part, if the terminal set is finite, vanishes on all sufficiently large bands. The second has negative contribution of size at least a constant times x/L on a full physical interval of compatible positive fixed length. To check the latter with no assumed pair density, use BV and the dimension-one fundamental lemma for P prime and N=P+2 w-rough, where w is a fixed logarithmic power of x and the class is fixed and admissible. There are asy x/(L log w) such P on a full fixed-ratio interval; the common Lambda_w normalizer is asy log w, and 1-g_c(P)>=1-c. The log-weighted discrepancy has size >=const x/L (unweighted after dividing by L, the natural x/L^2 scale). For larger subpower w the same particular statement is not needed here.

A bound on the two total errors separately from Theorem 7 with delta=0 has an x L^(-1+eta) scale times the stated Euler factor, when the majorant has bounded prime harmonic mass. Even if that factor is bounded, this does not pay (7) at the needed scale. More importantly, the entire comparison of the first-mark terms already cancels in the literal signed subtraction. The remaining omitted term (7) has exactly the desired prime-pair information. Therefore a putative improved subtraction estimate o(x/L) would itself establish the missing supply here; it does not follow by identifying two leading amplifier error terms as the same term. Theorem 7's arbitrary-log comparison on its MARKED subpopulation does not extend a positive relative transfer to this prime-band difference.

Equation (7) refers to the ordinary Hughes comparison only. On the original full A weighted true/model measures, R65 separately established the exact model functional difference >=(1-c) Pi_M gg S. No ordinary shifted-prime theorem for an additional simultaneous full A(u) weight is being inferred from Hughes. In the genuine R66 physical Type II square the corresponding remaining arithmetic issue is precisely the true P,P' neighbor correlation with the original full marks and actual factorable row discrepancy. Its most favorable known positive bound is of the natural order, not little-o or an arbitrarily small fixed fraction. Neither (1)--(5) nor the exact omission diagnosis solves that remaining sign problem.
