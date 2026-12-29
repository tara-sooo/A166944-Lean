# An actual strict switched-sieve saving on the positive odd tail of S0

This is a partial payment in the new fixed-shift signed Chen scorecard S0, not a new detector or a parity theorem. All true-root estimates below retain the same real p, N=p+2, squarefreedom, hard rough cutoff, and coefficients in the signed quantity D_x of the scorecard. Classical switched sifting alone gives a numerical upper on its entire positive high-odd tail. In one explicitly defined genuine five-prime portion, Pascadi's **arbitrary triple convolution** theorem (not a prime-distribution theorem on an inappropriate sieve support) raises the switched root-sieve level from 1/2 to .55, giving a strict positive saving on that very portion. The latter uses the project's external Dirichlet GRH input for the small-character correction. The entire complementary portion retains its old unconditional upper. We also compute the actual small-cutoff Cramer-model value of the same signed scorecard, solely as a diagnostic; it is NOT a signed upper on the true primes.

## 1. Exact S0 coefficients by actual factor count

Use x/2<=p<=x-2, p true prime; N=p+2, L=log x, w_p=log p/L, z=x^(1/8), y=x^(1/3), and define J, I3, W exactly as in `/tmp/atg117-lead/signed-chen-scorecard.md`:

    J=# {r prime : r|N, r<=y},
    I3=1_{N=r1 r2 r3, r1<=y<r2<=r3},
    W=mu(N)^2 1_{P^-(N)>=z}(1-J/2-I3/2),
    D_x=sum w_p mu(N)W(N),  C_x=sum w_p W(N),
    S_*=Pi_2 x/L², Pi_2=prod_{r>2 prime}(1-1/(r-1)²).

This is Lewulis v4, Lemma 1.5 and proof §4–6 after harmless square/power deletion; the S0 scorecard's normalization S_* is used, not the inconsistent printed factor two in the opening coefficient summary. Source https://arxiv.org/html/1601.02873v4 . Every count below is taken from this true S0, unless explicitly marked model.

On the nonzero squarefree rough support, N has 1 through 7 distinct prime factors. Eight factors would force product >=z^8=x, with strict inequality from distinct factors, impossible. The following exhaustive sign decomposition is useful.

* k=1: mu W=-1, exactly the true twin contribution. Do not use its unknown positive count as an input.
* k=2: mu W=1-J/2, positive. At most one factor is <=y because N>x/2, so weight is 1/2 when the least factor <=y and 1 otherwise.
* k=3: at least one factor <=y; J=1 gives I3=1, J=2 gives zero directly, so both contribute zero. If J=3, mu W=+1/2, and all three factors lie in [y/2,y] because their product >=x/2. Even before sifting the root prime, the number of such products is O(x/L³) by the ordinary prime upper in this dyad. This whole contribution is o(S_*). (Endpoints of the half slab cause no change.)
* k=4,6: mu W=1-J/2<=0. There cannot be three factors >y, since their product alone exceeds x. These terms may be discarded for an upper but not replaced with model lower bounds.
* k=5: at most one factor >y, since two such factors and three >=z would exceed x (2/3+3/8>1). Hence mu W=g_5=3/2-(1/2)#{factors>y}, which is 1 or 3/2.
* k=7: no factor >y, since 1/3+6/8>1; mu W=g_7=5/2.

In what follows D_k denotes the actual sub-sum of D_x over k actual distinct factors. In particular D_5,D_7 are nonnegative and are the only possible positive contributions beyond k=2 apart from the negligible D_3. All W signs and their original normalization are retained.

## 2. Unconditional exact switched upper for the whole two positive tails

For a bare squarefree k-prime product N in [x/2+2,x], write a_i=log r_i/L for the actual factor exponents. In the normalized exponent hyperplane sum a_i=1 put

    J_k=(1/k!) integral_{a_i>=1/8, sum a_i=1}
             ((k-2-#{i:a_i>1/3})/2) prod_i a_i^(-1)
             da_1 ... da_(k-1)                                  (1)

for k=4,5,6,7. The k! converts ordered distinct labels to the genuine unordered integer product. The function in (1) is g_k=J(N)/2-1, not the mis-signed triple term. Ordinary PNT and prime Mertens give the bare weighted total (x/(2L))(J_k+o(1)). For completeness, fix the first k-1 actual prime factors, integrate their reciprocal log-exponent measures da_i/a_i by partial summation, and count the last factor prime in the exact slab. All prime exponents are polynomially bounded away from zero; boundary strips of vanishing exponent width have vanishing normalized mass. Replacing the slab's log-product interval [L-log2+o(1),L] by sum a_i=1 is only in this limiting bare coefficient, not in the actual integer predicate. Squarefree removal has negligible raw count O(x^{7/8+o(1)}). The indicator of labels above/below y splits the bounded weight into finitely many product coefficients.

We apply the exactly same **ordinary** product-distribution argument as R110 §3 (which treated sorted triples): in each actual dyad cell group a first true prime and the convolution of the remaining fixed number of true primes. Both blocks have polynomial-length support, divisor-bounded second moments and the requisite small-conductor Siegel--Walfisz estimates; the usual convolution large-sieve/Bombieri--Vinogradov calculation applies at x^.5 L^(-B). One may use arbitrary fixed exponent rectangles and dyadic refinement, separating the physical slab by the ordinary truncated Mellin cutoff (half-integer endpoints). Any repeated-prime inclusions/overcounts are negligible even summed over the tested moduli, since for an affected actual N their congruence multiplicity is at most tau(N-2)=x^o and their totient-density correction costs only log powers. Thus for each of k=5,7 these are actual nonnegative bare product coefficients and their congruence-error sum in the fixed residue 2 is O_A(x/L^A) up to the ordinary level. Here both block weights may be true convolution weights, and no distribution of true **shifted** prime pairs is assumed.

Switch only to upper-sift N-2: a true p=N-2 in the slab survives every sieve prime below any chosen cutoff <x/2. In the bare product sequence the bad class for an odd prime ell is N=2 mod ell. Its density on the unit class is exactly 1/(ell-1). Replacing the principal coprime product count by the bare count incurs O(x^{7/8}L^C): if a product factor r>=z divides a squarefree modulus d, sum the harmonic totient weight 1/phi(d) over d divisible by r, which is O(L^C/r), and the bare multiple count O(x/r+1). Summing over r gives the assertion. All odd moduli apply; N is automatically odd. The root-sieve local product over ell>=3 is

    V(Z)~2 exp(-gamma) Pi_2/log Z.

For any available level D=x^(rho-o(1)) use the standard upper linear sieve with Z a slightly smaller fixed power and 1<s=log D/log Z<3. Its F(s)=2 exp(gamma)/s, so the upper factor is (4 Pi_2+o(1))/log D. Since w_p<=1, this yields, for the true S0 sub-sum on the positive bare weighted region,

    actual switched upper <= ((2/rho) J_region+o(1)) S_*.        (2)

In particular rho=.5 gives

                D_5+D_7 <= (4 J_5+4 J_7+o(1)) S_*.

The exact rational certificate `verify_s0_sign_integrals.py` gives

    J_5 <= 0.037066740026874,
    J_7 <= 0.000002252298627,
    4(J_5+J_7) < 0.148277.                                       (3)

The displayed decimal upper endpoints are rounded upwards; the actual inequalities used by the script are exact rational ones. This already pays the entire positive high tail of D at its natural scale, rather than assuming parity cancellation for it. It cannot suffice by itself for the D_2 positive contribution.

## 3. A strict new beyond-half switch on one fully actual portion

The following **actual** five-factor region B is fixed before x tends to infinity. Let r_1<...<r_5 be its true primes. Put M=r_4 r_5, V=r_3, H=r_1 r_2 (in this section lower-case exponents m,n,l denote log_x M,V,H). Require

    m in [.438,.444],          l in [.354,.358],
    log_x r_1 in [.166,.174],  log_x r_4 in [.216,.218],
    x/2+2 <= M V H <= x.                                        (4)

The third exponent n=log_x V is then in [.198-o(1),.208+o(1)]; include n in [.1975,.2085] as an explicit redundant support for all large x. Accordingly r_2 has exponent .180.. .192, and r_5 .220.. .228. The five prime windows are disjoint in the indicated sorted order. Every factor is >=z and <=y, so g_5=3/2 **exactly** on this actual B. The product blocks M and H each have coefficient either 0 or 1: their prime factors are uniquely ordered by their disjoint windows. The restriction on their combined log-height in (4) is a legitimate individual block restriction, not a cubic independence assumption. V has a true single prime coefficient. The physical product slab is the only remaining cross restriction. Thus B is a positive-weight portion of exactly D_5, not R110's prescribed-least source, and no prime labels have been changed.

Use A. Pascadi, arXiv:2505.00653v2, primary full text https://arxiv.org/html/2505.00653v2 , **Proposition 6.3**, not his Proposition 4.4 for a triply-well-factorable modulus weight. His arbitrary 1-bounded triple-convolution estimate at fixed residue a=2 has an absolute sum of progression errors after subtracting low-conductor characters. In the notation of (4), on a dyad with moduli R=x^rho, its required inequalities (6.9) with vartheta=7/32 are, at the exponent level with strict slack,

    n>epsilon, n+l<2/3-5epsilon, l<m-epsilon,
    m<=rho<n+l-epsilon,
    2n+3l<1+rho-epsilon,
    (7-4vartheta)n+(4-vartheta)l<2-2vartheta+(2+vartheta)rho-epsilon.

The actual chosen ranges satisfy these simultaneously for EVERY rho in [.499,.55]: n+l>=.5515, m<=.444, l<=.358, 2n+3l<=2*.2085+3*.358=1.491<1.499, and

    (49/8)*.2085+(121/32)*.358 < 2.631
    < 2-2*(7/32)+(2+7/32)*.499.

One can take a sufficiently small fixed epsilon (e.g. .0001, decreasing if required by the source theorem) before x tends to infinity. The theorem's ambient size is the product of the three block dyad scales, comparable with x on every occupied cell, so the exponents change only by O(1/L). The root slab, including its actual endpoints, is separated by a standard truncated Mellin integral after half-integer endpoint adjustment, with log-power total measure. All phases multiply the **same** three bounded block coefficients; their dependence on Mellin frequency does not change the 1-bounded triple theorem. By taking a polynomially large truncation height, errors are power-small. Dyadic subdivisions cost only log powers. We have verified the whole interval of modulus exponents, not merely the last modulus D. The ordinary BV already handles all moduli below x^.499 (with slack).

There is an essential extra step before using a sieve: Pascadi subtracts

    1_{(N,r)=1}/phi(r) * sum_{chi primitive, cond chi<=x^epsilon,
                             cond chi|r} chi(N*2^(-1)).

The principal character is the wanted coprime density main. To remove the other characters we use the stated external Dirichlet GRH. Freeze the two actual product blocks M,H, and the twisted third true prime V runs in its actual interval intersected with the slab. For nonprincipal primitive chi the GRH bound is sqrt(V) log^C x (uniform conductor <=x^epsilon), still valid on any cut subinterval; excluding primes dividing the whole modulus r costs only O(log x) values. Hence the actual complete twisted sum is O(x^(1-n/2+o(1))), since the other two block sizes multiply to at most O(x/V). One can do this directly on the physical slab without the Mellin phases. The number of small-conductor primitive characters with conductor dividing r is <=x^epsilon tau(r). Summation after dividing by phi(r), using sum 1/phi(r)=O(log x), thus costs O(x^(1-.1975/2+epsilon+o(1))) across the relevant moduli. This is genuinely power-small. It pays the otherwise unremoved nonprincipal correction. No GRH estimate for two simultaneous true prime forms has been asserted. Consequently the actual bare B sequence has the required progression error estimate to level x^.55, under this external input, with all lower moduli included. The high-prime coprime-total correction is the same as §2.

Let J_B be the weighted bare coefficient of this sector, that is the integral with g_5=3/2 and exactly the restrictions (4) on the exponent simplex. Here the order is fixed by disjoint ranges, so use the sorted integral with no 1/5! (equivalently its symmetric union divided by 5!). The proof of the bare coefficient in §2 applies. The coordinate chart (m,l,a_1,a_4), with a_2=l-a_1, a_3=1-m-l, a_5=m-a_4, has Jacobian of absolute value one relative to da_1...da_4. Its rectangle has volume .006*.004*.008*.002. Every a_i<1/4, therefore

    J_B >= (3/2) 4^5 (.006)(.004)(.008)(.002) = 5.89824e-7 > 0. (5)

We can now actually apply (2) on B with rho=.55. On the complement of B in the genuine positive five-factor region use only the ordinary BV level .5 (that complement has the requisite ordinary estimate by the difference of the two ordinary estimates). Both bare weights are nonnegative; the bare coefficients are J_B and J_5-J_B, respectively. On the genuine seven-factor region keep the unconditional upper. These regions are disjoint and together exhaust the nonnegligible positive high tail of the true signed scorecard. It follows that

   D_5+D_7 <= [4(J_5+J_7) - (4-2/.55) J_B + o(1)] S_*.         (6)

The displayed difference is an independently paid **strict improvement** over the same ordinary switched upper on the same physical positive tail. From (5), its coefficient is >=(4/11)*5.89824e-7 > 2.1e-7. The script certifies the numerical upper and the strict positive saving in exactly the same S_* units. This modest fixed constant does not come from changing the source, assuming a rare high-profile amplitude, factoring a joint sign weight falsely, or summing fixed-q absolute errors. No magnitude improvement for D_2, D_4 or D_6 follows. Equation (6) is not a lower for C_x-D_x: using just C_x>=.082 S_* and D_2 unestimated, it plainly does not settle the main sign. Ordinary (3) is unconditional; the strict improvement (6) includes the external Dirichlet GRH used above.

## 4. Rigorous Cramer-model diagnostic for exactly the S0 coefficient

Separately consider a root surrogate which is NOT the true prime condition: replace 1_{p prime} by r_w(N-2)/L, p=N-2 in the same interval, with w=L^B, B fixed positive, and r_w=1_{(N-2,P(w))=1} prod_{ell<w}(1-1/ell)^(-1). Keep the same actual squarefree rough integer N, W, mu and log weight. This gives actual finite sums over integer N but a different source measure. For each fixed k actual product sequence all its factors exceed w. Finite Bonferroni to degree C log L uses only moduli <=w^(C log L)=x^o. The ordinary product BV (ordinary prime BV for k=1) gives arbitrary-log summed errors for the congruence terms; the omission main is bounded by the factorial tail with mean O(log log w), which is smaller than any fixed inverse-log power on choosing C. At ell>=3 the conditional root-bad residue has probability 1/(ell-1), and N-2 is automatically odd. Hence the normalized root model has local factor

     prod_{3<=ell<w}(1-1/(ell-1)) / prod_{ell<w}(1-1/ell)
                          ->2 Pi_2.

For k>=2 using the same bare coefficient calculation, this gives signed model coefficient ±J_k in units S_*. For k=1 the true N-prime bare count has coefficient -1. The k=2 weight integral is explicitly

    J2=(1/2) integral_(1/8)^(1/3) dt/[t(1-t)]
            + integral_(1/3)^(1/2) dt/[t(1-t)]
       =(1/2) log 14.

The exceptional k=3 is o(S_*) in this model as well (even a raw O(x/L³) bound costs at most O(log w/L)). Consequently

    D_model/S_* -> -1 + (log14)/2 - J_4 + J_5 - J_6 + J_7.     (7)

The same exact grid certificate proves that (7) is strictly between .180 and .183. In particular it is **larger** than the currently guaranteed C_x coefficient .082 in S0. Even an actual proof that D_x agrees with this model up to o(S_*) would therefore not by itself, combined with that conservative lower of C_x, prove a positive C_x-D_x. Simultaneously the model C has the opposite signs on the high odd terms, and the model difference would be 2(1-J_5-J_7) S_*: this is why a joint comparison or a stronger actual C_x lower is the right threshold. No claim of the actual asymptotic (7) is made. This explicitly checks the anticipated sign target on the original coefficients instead of copying an unweighted Chen model.

The exact integration certificate is short. For dimension k write a_i=z+delta u_i+delta v_i where delta=(1-kz)/M, u_i nonnegative integer, 0<=v_i<1, and d=M-sum u_i=sum v_i in {1,...,k-1} except boundaries. For each composition the chart volume equals delta^(k-1) times the exact rational fraction

    B_d=1/(k-1)! sum_(j=0)^d (-1)^j binom(k,j)(d-j)^(k-1),

obtained as the volume of the slice where the sum of the first k-1 residual coordinates is in (d-1,d]. Reciprocal weights are rounded up at lower cell corners and down at upper corners. The count of guaranteed factors >1/3 gives an upper on g_k, and the count of possible such factors gives a lower. All cell weights in the upper estimate are nonnegative; a hypothetical negative lower on g is still a valid lower since actual g>=0. Sum all compositions using integer polynomial convolution, then multiply by delta^(k-1)/(k! B^k) for reciprocal-rounding denominator B. There is no floating quadrature; decimal previews are not used in the proof. The log14 bracket uses the ordinary positive atanh series and its geometric tail bound.

## 5. Scope of the genuine analytic transfer

The R48/R111 live determinant methods free a product in an actual two-row RAW incidence while retaining a true congruence and sometimes mixed pins. They do not automatically estimate this actual first-moment true p=N-2 prime-weighted sign: their retained complete source free products and the centered row's periodic law do not supply the second simultaneous prime gate. In particular simply identifying a grouped rough cofactor here with an R111 freely varying generic rough residual deletes the exact number of factors and changes mu W. Conversely multiplying the general product comparison by 1_{N-2 true prime} introduces exactly the missing shifted correlation; it is not a bounded external endpoint phase within the proved comparison. That mismatch is why the present actual strict improvement uses the available **bare true triple-product AP estimate**, with prime p imposed by a legitimate upper sieve afterwards. It proves only the direction needed for these nonnegative S0 contributions. An actual relative signed estimate on D_2, or a combined improvement leveraging the negative D_4/D_6 and the same C_x, remains needed. No change to S0 and no twin-prime theorem is claimed.
